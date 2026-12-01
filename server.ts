import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;
const REQUEST_TIMEOUT_MS = 20_000;

// 공개 전 안전장치: 방문자별 / 일일 총 AI 호출 한도 (환경변수로 조정 가능)
const PER_IP_MINUTE_LIMIT = Math.max(1, Number(process.env.PER_IP_MINUTE_LIMIT || 6));
const PER_IP_HOURLY_LIMIT = Math.max(1, Number(process.env.PER_IP_HOURLY_LIMIT || 20));
const PER_IP_PHOTO_HOURLY_LIMIT = Math.max(
  1,
  Number(process.env.PER_IP_PHOTO_HOURLY_LIMIT || 10)
);
const DAILY_AI_REQUEST_LIMIT = Math.max(
  10,
  Number(process.env.DAILY_AI_REQUEST_LIMIT || 300)
);
const ALLOWED_IMAGE_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_IMAGE_BASE64_LENGTH = 2_800_000; // 약 2MB 바이너리 상한
const MAX_QUESTION_LENGTH = 200;

interface AnalyzeOracleBody {
  question: string;
  deckMode: 'all' | 'food' | 'life';
  card: {
    category: 'food' | 'life';
    badgeLabel: string;
    numeral: string;
    enName: string;
    koName: string;
    keywords: string;
  };
  image?: {
    base64Data: string;
    mimeType: string;
  } | null;
}

interface OracleReadingResponse {
  detectedDomain: 'food' | 'life' | 'all';
  verdictBadge: string;
  oracleStory: string;
  actionAndPairingTip: string;
}

interface IpUsageBucket {
  requests: number[];
  photoRequests: number[];
}

const ipUsageStore = new Map<string, IpUsageBucket>();
let dailyCounter = {
  dateKey: new Date().toISOString().slice(0, 10),
  count: 0,
};

function getClientIp(req: express.Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim().length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

function checkAndRecordVisitorQuota(
  ip: string,
  hasImage: boolean
):
  | { allowed: true; hourlyRemaining: number; photoHourlyRemaining: number }
  | { allowed: false; retryAfterSec: number; message: string } {
  const now = Date.now();
  const oneMinuteAgo = now - 60_000;
  const oneHourAgo = now - 3_600_000;
  const todayKey = new Date(now).toISOString().slice(0, 10);

  if (dailyCounter.dateKey !== todayKey) {
    dailyCounter = { dateKey: todayKey, count: 0 };
  }

  if (dailyCounter.count >= DAILY_AI_REQUEST_LIMIT) {
    return {
      allowed: false,
      retryAfterSec: 3600,
      message:
        '오늘의 전체 AI 분석 이용 한도에 도달했습니다. 내일 다시 이용해 주시거나 아래의 5초 선택지 룰렛(무제한)을 이용해 보세요.',
    };
  }

  // 오래된 IP 버킷 주기적 정리
  if (ipUsageStore.size > 500) {
    for (const [key, value] of ipUsageStore.entries()) {
      if (value.requests.every((ts) => ts < oneHourAgo)) {
        ipUsageStore.delete(key);
      }
    }
  }

  const bucket = ipUsageStore.get(ip) ?? { requests: [], photoRequests: [] };
  bucket.requests = bucket.requests.filter((ts) => ts > oneHourAgo);
  bucket.photoRequests = bucket.photoRequests.filter((ts) => ts > oneHourAgo);

  const recentMinuteCount = bucket.requests.filter((ts) => ts > oneMinuteAgo).length;
  if (recentMinuteCount >= PER_IP_MINUTE_LIMIT) {
    return {
      allowed: false,
      retryAfterSec: 60,
      message: `짧은 시간에 요청이 많습니다(분당 최대 ${PER_IP_MINUTE_LIMIT}회). 약 1분 뒤에 다시 시도해 주세요.`,
    };
  }

  if (bucket.requests.length >= PER_IP_HOURLY_LIMIT) {
    return {
      allowed: false,
      retryAfterSec: 600,
      message: `시간당 AI 분석 한도(${PER_IP_HOURLY_LIMIT}회)에 도달했습니다. 잠시 후 다시 시도하거나 5초 선택지 룰렛을 이용해 보세요.`,
    };
  }

  if (hasImage && bucket.photoRequests.length >= PER_IP_PHOTO_HOURLY_LIMIT) {
    return {
      allowed: false,
      retryAfterSec: 600,
      message: `사진 첨부 AI 분석은 시간당 최대 ${PER_IP_PHOTO_HOURLY_LIMIT}회까지 이용할 수 있습니다. 사진을 빼고 텍스트 질문으로 시도해 보세요.`,
    };
  }

  bucket.requests.push(now);
  if (hasImage) {
    bucket.photoRequests.push(now);
  }
  ipUsageStore.set(ip, bucket);
  dailyCounter.count += 1;

  return {
    allowed: true,
    hourlyRemaining: Math.max(0, PER_IP_HOURLY_LIMIT - bucket.requests.length),
    photoHourlyRemaining: Math.max(
      0,
      PER_IP_PHOTO_HOURLY_LIMIT - bucket.photoRequests.length
    ),
  };
}

let cachedClient: { apiKey: string; ai: GoogleGenAI } | null = null;

function getGenAIClient(apiKey: string): GoogleGenAI {
  if (cachedClient && cachedClient.apiKey === apiKey) {
    return cachedClient.ai;
  }
  const ai = new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
  cachedClient = { apiKey, ai };
  return ai;
}

function parseModelJson(rawText: string): Partial<OracleReadingResponse> {
  const cleaned = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned) as Partial<OracleReadingResponse>;
  } catch {
    const start = cleaned.indexOf('{');
    const end = cleaned.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as Partial<OracleReadingResponse>;
    }
    throw new Error('AI 응답 JSON 파싱에 실패했습니다.');
  }
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | null = null;
  const timeoutPromise = new Promise<never>((_resolve, reject) => {
    timer = setTimeout(() => {
      reject(new Error('TIMEOUT: AI 응답 시간이 초과되었습니다.'));
    }, timeoutMs);
  });
  return Promise.race([promise, timeoutPromise]).finally(() => {
    if (timer) clearTimeout(timer);
  });
}

function classifyApiError(err: unknown): {
  status: number;
  retryable: boolean;
  userMessage: string;
  rawMessage: string;
} {
  const rawMessage = err instanceof Error ? err.message : String(err);

  if (
    rawMessage.includes('API_KEY_INVALID') ||
    rawMessage.includes('PERMISSION_DENIED') ||
    rawMessage.includes('403')
  ) {
    return {
      status: 403,
      retryable: false,
      userMessage:
        'API 키 인증에 실패했습니다. Settings > Secrets 패널에서 GEMINI_API_KEY 설정을 확인해 주세요.',
      rawMessage,
    };
  }

  if (rawMessage.includes('RESOURCE_EXHAUSTED') || rawMessage.includes('429')) {
    return {
      status: 429,
      retryable: false,
      userMessage:
        '무료 티어 API 일일 사용량 한도를 초과했습니다. Settings > Secrets 패널에서 결제가 활성화된 API 키를 선택하면 더 넉넉한 한도로 이용할 수 있습니다.',
      rawMessage,
    };
  }

  if (rawMessage.includes('TIMEOUT')) {
    return {
      status: 504,
      retryable: true,
      userMessage:
        'AI 분석 응답이 지연되고 있습니다. 잠시 후 다시 시도해 주세요.',
      rawMessage,
    };
  }

  return {
    status: 502,
    retryable: true,
    userMessage:
      'AI 오라클 분석 중 일시적인 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
    rawMessage,
  };
}

const RESPONSE_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    detectedDomain: {
      type: Type.STRING,
      enum: ['food', 'life', 'all'],
      description: '질문과 사진의 실제 분류 (food, life, all 중 하나)',
    },
    verdictBadge: {
      type: Type.STRING,
      description: '망설임을 끝내는 32자 이내의 최종 결정 결론 배지',
    },
    oracleStory: {
      type: Type.STRING,
      description: '질문, 사진, 카드 상징을 엮은 3~4문장 풀이',
    },
    actionAndPairingTip: {
      type: Type.STRING,
      description: '오늘 바로 실행할 1줄 행동 팁 및 행운의 페어링 추천',
    },
  },
  required: [
    'detectedDomain',
    'verdictBadge',
    'oracleStory',
    'actionAndPairingTip',
  ],
};

function buildAllowedOrigins(): Set<string> {
  const origins = new Set<string>([
    'https://dlatjgus1711-hue.github.io',
    'http://localhost:3000',
    'http://127.0.0.1:3000',
  ]);

  const rawEnvOrigins = [process.env.APP_URL, process.env.ALLOWED_ORIGINS]
    .filter((v): v is string => typeof v === 'string' && v.trim().length > 0)
    .join(',');

  for (const entry of rawEnvOrigins.split(',')) {
    const trimmed = entry.trim();
    if (!trimmed) continue;
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        origins.add(parsed.origin);
      }
    } catch {
      // ignore malformed origin entries
    }
  }
  return origins;
}

async function createServer() {
  const app = express();
  const allowedOrigins = buildAllowedOrigins();

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '4mb' }));

  app.use('/api', (req, res, next) => {
    const origin = req.headers.origin;
    if (typeof origin === 'string' && allowedOrigins.has(origin)) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Vary', 'Origin');
      res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    }
    if (req.method === 'OPTIONS') {
      res.status(204).end();
      return;
    }
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/oracle/analyze', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'GEMINI_API_KEY가 설정되어 있지 않습니다. Settings > Secrets 패널에서 API 키를 확인해 주세요.',
      });
      return;
    }

    const body = req.body as AnalyzeOracleBody | undefined;
    if (
      !body ||
      typeof body.question !== 'string' ||
      body.question.trim().length === 0 ||
      !body.card?.koName
    ) {
      res.status(400).json({ error: '질문과 카드 정보가 필요합니다.' });
      return;
    }

    const trimmedQuestion = body.question.trim().slice(0, MAX_QUESTION_LENGTH);
    const deckMode: 'all' | 'food' | 'life' =
      body.deckMode === 'food' || body.deckMode === 'life' ? body.deckMode : 'all';
    const { card, image } = body;

    const hasImage = Boolean(image?.base64Data);
    if (hasImage && image) {
      if (!ALLOWED_IMAGE_MIME_TYPES.has(image.mimeType)) {
        res.status(400).json({
          error: '지원하지 않는 이미지 형식입니다. JPG, PNG, WEBP 파일만 첨부해 주세요.',
        });
        return;
      }
      if (image.base64Data.length > MAX_IMAGE_BASE64_LENGTH) {
        res.status(413).json({
          error: '첨부한 사진 용량이 허용 한도(약 2MB)를 초과했습니다. 더 작은 사진으로 시도해 주세요.',
        });
        return;
      }
    }

    // 방문자별·일일 AI 호출량 제한 검사
    const quota = checkAndRecordVisitorQuota(getClientIp(req), hasImage);
    if (!quota.allowed) {
      res.setHeader('Retry-After', String(quota.retryAfterSec));
      res.status(429).json({ error: quota.message });
      return;
    }
    res.setHeader('X-RateLimit-Limit', String(PER_IP_HOURLY_LIMIT));
    res.setHeader('X-RateLimit-Remaining', String(quota.hourlyRemaining));

    const cardTypeLabel =
      card.category === 'food'
        ? '음식·미식 카드(FOOD ORACLE)'
        : '일상·무드 카드(LIFE ORACLE)';

    const domainGuidance =
      deckMode === 'food'
        ? '이 질문은 음식·메뉴·식사 고민입니다. 메뉴 선정, 맛과 온도의 균형, 식욕 만족에 초점을 맞춰 단호하고 군침 도는 결론을 내려주세요.'
        : deckMode === 'life'
          ? '이 질문은 일상·약속·만남·소비·휴식 고민입니다. 예를 들어 "친구들이랑 만날까 말까" 같은 질문에는 만날지 쉴지 등 명확한 한쪽 편을 들어주고, 감정·에너지·관계·시간 관점에서 왜 그 결정이 맞는지 명쾌하게 짚어주세요.'
          : '이 질문은 음식과 일상 선택이 어우러진 복합 고민 또는 열린 질문입니다. 질문과 사진의 맥락을 파악해 food / life / all 중 가장 알맞은 성격으로 명쾌하게 결론지어 주세요.';

    const systemInstruction = `당신은 음식 메뉴부터 친구 약속, 쇼핑, 휴식, 복합 고민까지 즉시 파악해 명쾌하게 풀어주는 'DECIDE ART 통합 AI 오라클'입니다.
${domainGuidance}
사용자의 질문, 첨부된 사진(있는 경우 사진 속 식재료, 메뉴판, 쇼핑 아이템 비교, 공간 분위기 등), 그리고 직감으로 뽑힌 카드(${cardTypeLabel})의 상징을 입체적으로 연결해 따뜻하고 위트 있는 결정을 내려주세요. 자연스러운 한국어(해요체)로 간결하고 몰입감 있게 작성하세요.`;

    const photoInstruction = hasImage
      ? `\n[첨부 사진 분석]: 사진 속 대상(식재료, 메뉴판, 아이템 후보, 공간 분위기 등)을 구체적으로 언급하며 '${card.koName}' 카드의 상징과 결합해 최종 선택을 내려주세요.`
      : '';

    const userPrompt = `사용자 질문: "${trimmedQuestion}"
감지된 덱 모드: ${deckMode}
선택된 카드: ${cardTypeLabel} / ${card.numeral}. ${card.koName} (${card.enName})
카드 키워드: ${card.keywords}${photoInstruction}

다음 4가지를 JSON으로 간결하게 작성해 주세요:
1. detectedDomain: 'food' | 'life' | 'all'
2. verdictBadge: 32자 이내의 명쾌한 최종 결론 배지
3. oracleStory: 질문(및 사진)과 카드 상징을 엮은 따뜻하고 위트 있는 3문장 풀이
4. actionAndPairingTip: 오늘 바로 실행할 1줄 행동 팁 + 어울리는 페어링 추천 (1~2문장)`;

    const parts: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [{ text: userPrompt }];

    if (hasImage && image?.base64Data && image?.mimeType) {
      parts.push({
        inlineData: {
          mimeType: image.mimeType,
          data: image.base64Data,
        },
      });
    }

    const ai = getGenAIClient(apiKey);

    const modelCandidates: Array<{ model: string; thinkingLevel?: ThinkingLevel }> = [
      { model: 'gemini-3.1-flash-lite' },
      { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
    ];

    let lastClassified = {
      status: 502,
      retryable: false,
      userMessage: 'AI 오라클 분석 요청 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.',
      rawMessage: 'Unknown error',
    };

    for (const candidate of modelCandidates) {
      const startedAt = Date.now();
      try {
        const response = await withTimeout(
          ai.models.generateContent({
            model: candidate.model,
            contents: { parts },
            config: {
              systemInstruction,
              responseMimeType: 'application/json',
              responseSchema: RESPONSE_SCHEMA,
              ...(candidate.thinkingLevel
                ? { thinkingConfig: { thinkingLevel: candidate.thinkingLevel } }
                : {}),
            },
          }),
          REQUEST_TIMEOUT_MS
        );

        const rawText = (response.text ?? '').trim();
        if (!rawText) {
          throw new Error('AI 응답이 비어 있습니다.');
        }

        const parsed = parseModelJson(rawText);
        if (!parsed.verdictBadge || !parsed.oracleStory || !parsed.actionAndPairingTip) {
          throw new Error('AI 응답 형식이 올바르지 않습니다.');
        }

        res.json({
          detectedDomain: parsed.detectedDomain || deckMode,
          verdictBadge: parsed.verdictBadge,
          oracleStory: parsed.oracleStory,
          actionAndPairingTip: parsed.actionAndPairingTip,
        });
        return;
      } catch (err) {
        const elapsedMs = Date.now() - startedAt;
        lastClassified = classifyApiError(err);
        console.error(
          `[Oracle AI] ${candidate.model} failed in ${elapsedMs}ms (${lastClassified.status}):`,
          lastClassified.rawMessage
        );
        if (lastClassified.status === 403) {
          break;
        }
      }
    }

    res.status(lastClassified.status).json({
      error: lastClassified.userMessage,
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DECIDE ART server running on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
