import { useEffect, useMemo, useRef, useState } from 'react';
import type { DragEvent } from 'react';
import { Camera, RefreshCw, RotateCcw, Search, Sparkles, X, Zap } from 'lucide-react';
import { ALL_UNIFIED_CARDS, FOOD_CARDS, LIFE_CARDS } from '../data/oracleCards';
import type {
  DeckMode,
  ImageAttachment,
  OracleCard,
  OracleReadingResult,
} from '../types/oracle';
import { processImageFile } from '../utils/imageProcessor';
import { classifyQuestionIntent } from '../utils/intentClassifier';
import {
  UnifiedCardBack,
  UnifiedCardFront,
  handleCardSheenMove,
  resetCardTilt,
} from './OracleCardView';

type OracleStage = 'input' | 'shuffling' | 'spread' | 'reading';

const MODE_META: Record<
  DeckMode,
  {
    label: string;
    shortTag: string;
    buttonLabel: string;
    shuffleText: string;
    deck: OracleCard[];
    accentText: string;
  }
> = {
  all: {
    label: '전체 통합 덱 (24종)',
    shortTag: '음식 + 일상 통합',
    buttonLabel: '전체 통합 (음식 + 일상)',
    shuffleText: 'AI 오라클이 24종의 미식·일상 카드를 한데 섞고 있습니다...',
    deck: ALL_UNIFIED_CARDS,
    accentText: 'text-warmGold',
  },
  food: {
    label: '음식·메뉴 덱 (14종)',
    shortTag: '음식·메뉴',
    buttonLabel: '음식·메뉴만',
    shuffleText: 'AI 셰프가 14종의 아티스틱 미식 카드를 셔플하고 있습니다...',
    deck: FOOD_CARDS,
    accentText: 'text-warmGold',
  },
  life: {
    label: '일상·약속·휴식 덱 (10종)',
    shortTag: '일상·약속·선택',
    buttonLabel: '일상·소비·휴식만',
    shuffleText: 'AI 카운슬러가 10종의 일상 무드 카드를 배열하고 있습니다...',
    deck: LIFE_CARDS,
    accentText: 'text-roseGold',
  },
};

const QUICK_EXAMPLES: Array<{ text: string }> = [
  { text: '오늘 저녁 뭐 먹지? 매콤한 거 땡기는데' },
  { text: '친구들이랑 오늘 만날까 말까?' },
  { text: '냉장고 속 재료로 뭐 해 먹을까?' },
  { text: '이 아이템 살까 말까?' },
  { text: '오늘 저녁 메뉴 + 힐링 코스 추천' },
];

const ARCH_ANGLES = [-12, -8, -4, 0, 4, 8, 12];
const ARCH_OFFSETS = [22, 11, 3, 0, 3, 11, 22];

function drawSevenFromPool(pool: OracleCard[]): OracleCard[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, 7);
}

function drawOneFromPool(pool: OracleCard[]): OracleCard {
  return pool[Math.floor(Math.random() * pool.length)];
}

export function UnifiedOracleSection() {
  const [stage, setStage] = useState<OracleStage>('input');
  const [deckMode, setDeckMode] = useState<DeckMode>('all');
  const [isManualDeckOverride, setIsManualDeckOverride] = useState(false);
  const [questionInput, setQuestionInput] = useState('');
  const [activeQuestion, setActiveQuestion] = useState('');
  const [imageAttachment, setImageAttachment] = useState<ImageAttachment | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [inputAlert, setInputAlert] = useState<string | null>(null);

  const [spreadCards, setSpreadCards] = useState<OracleCard[]>([]);
  const [selectedCard, setSelectedCard] = useState<OracleCard | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const [isLoadingAI, setIsLoadingAI] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [isStaticHostUnavailable, setIsStaticHostUnavailable] = useState(false);
  const [readingResult, setReadingResult] = useState<OracleReadingResult | null>(null);
  const [typedStory, setTypedStory] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1025 : true
  );

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const questionInputRef = useRef<HTMLInputElement | null>(null);
  const shuffleTimeoutRef = useRef<number | null>(null);
  const flipTimeoutRef = useRef<number | null>(null);
  const typingTimeoutRef = useRef<number | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const liveIntent = useMemo(() => classifyQuestionIntent(questionInput), [questionInput]);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1025);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
      if (shuffleTimeoutRef.current !== null) window.clearTimeout(shuffleTimeoutRef.current);
      if (flipTimeoutRef.current !== null) window.clearTimeout(flipTimeoutRef.current);
      if (typingTimeoutRef.current !== null) window.clearTimeout(typingTimeoutRef.current);
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleQuestionChange = (nextValue: string) => {
    setQuestionInput(nextValue);
    if (inputAlert) setInputAlert(null);

    if (nextValue.trim().length === 0) {
      setIsManualDeckOverride(false);
      setDeckMode('all');
      return;
    }

    if (!isManualDeckOverride) {
      const detected = classifyQuestionIntent(nextValue);
      setDeckMode(detected.mode);
    }
  };

  const handleManualModeSelect = (mode: DeckMode) => {
    setDeckMode(mode);
    setIsManualDeckOverride(true);
  };

  const handleRestoreAutoDetect = () => {
    setIsManualDeckOverride(false);
    setDeckMode(liveIntent.mode);
  };

  const handleAttachFile = async (file: File) => {
    try {
      const processed = await processImageFile(file, 768);
      setImageAttachment(processed);
      setInputAlert(null);
    } catch (err) {
      setInputAlert(
        err instanceof Error ? err.message : '이미지를 처리하는 중 문제가 발생했습니다.'
      );
    }
  };

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (stage !== 'input') return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            void handleAttachFile(file);
            break;
          }
        }
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [stage]);

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) void handleAttachFile(file);
  };

  const resolveEffectiveQueryAndMode = (): { query: string; effectiveMode: DeckMode } | null => {
    let q = questionInput.trim();
    const effectiveMode = isManualDeckOverride
      ? deckMode
      : q
        ? classifyQuestionIntent(q).mode
        : deckMode;

    if (!q && imageAttachment) {
      if (effectiveMode === 'food') {
        q = '첨부한 사진을 보고 오늘 먹을 메뉴나 요리를 추천해 주세요';
      } else if (effectiveMode === 'life') {
        q = '첨부한 사진을 보고 어떤 선택을 하는 게 좋을지 조언해 주세요';
      } else {
        q = '첨부한 사진 속 상황을 분석해 오늘 가장 좋은 선택을 추천해 주세요';
      }
    }

    if (!q && !imageAttachment) {
      setInputAlert('고민 질문을 검색창에 입력하거나 사진을 첨부해 주세요!');
      questionInputRef.current?.focus();
      return null;
    }

    setInputAlert(null);
    if (!isManualDeckOverride) {
      setDeckMode(effectiveMode);
    }
    return { query: q, effectiveMode };
  };

  const startShuffle = (questionText: string, modeToUse: DeckMode) => {
    if (shuffleTimeoutRef.current !== null) window.clearTimeout(shuffleTimeoutRef.current);
    setActiveQuestion(questionText);
    setStage('shuffling');

    shuffleTimeoutRef.current = window.setTimeout(() => {
      const drawn = drawSevenFromPool(MODE_META[modeToUse].deck);
      setSpreadCards(drawn);
      setStage('spread');
    }, 1300);
  };

  const handleStartSpreadClick = () => {
    const resolved = resolveEffectiveQueryAndMode();
    if (!resolved) return;
    startShuffle(resolved.query, resolved.effectiveMode);
  };

  const handleInstantDecisionClick = () => {
    const resolved = resolveEffectiveQueryAndMode();
    if (!resolved) return;
    const instantCard = drawOneFromPool(MODE_META[resolved.effectiveMode].deck);
    setActiveQuestion(resolved.query);
    handleRevealCard(instantCard, resolved.query, resolved.effectiveMode);
  };

  const startTypewriter = (fullText: string) => {
    if (typingTimeoutRef.current !== null) {
      window.clearTimeout(typingTimeoutRef.current);
    }
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTypedStory(fullText);
      setIsTyping(false);
      return;
    }

    setTypedStory('');
    setIsTyping(true);
    let idx = 0;

    const tick = () => {
      idx += 1;
      setTypedStory(fullText.slice(0, idx));
      if (idx < fullText.length) {
        typingTimeoutRef.current = window.setTimeout(tick, 12);
      } else {
        setIsTyping(false);
      }
    };
    typingTimeoutRef.current = window.setTimeout(tick, 12);
  };

  const requestOracleAnalysis = async (
    card: OracleCard,
    questionText: string,
    modeToUse: DeckMode
  ) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 28_000);

    setIsLoadingAI(true);
    setAiError(null);
    setIsStaticHostUnavailable(false);
    setReadingResult(null);
    setTypedStory('');
    setIsTyping(false);

    try {
      const rawApiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
      let validatedApiBase = '';
      if (rawApiBase) {
        try {
          const parsedBase = new URL(rawApiBase);
          if (parsedBase.protocol === 'http:' || parsedBase.protocol === 'https:') {
            validatedApiBase = parsedBase.toString().replace(/\/+$/, '');
          }
        } catch {
          validatedApiBase = '';
        }
      }

      const apiEndpoint = validatedApiBase
        ? `${validatedApiBase}/api/oracle/analyze`
        : `${import.meta.env.BASE_URL}api/oracle/analyze`;

      const response = await fetch(apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: validatedApiBase ? 'omit' : 'same-origin',
        signal: controller.signal,
        body: JSON.stringify({
          question: questionText,
          deckMode: modeToUse,
          card: {
            category: card.category,
            badgeLabel: card.badgeLabel,
            numeral: card.numeral,
            enName: card.enName,
            koName: card.koName,
            keywords: card.keywords,
          },
          image: imageAttachment
            ? {
                base64Data: imageAttachment.base64Data,
                mimeType: imageAttachment.mimeType,
              }
            : null,
        }),
      });

      const contentType = (response.headers.get('content-type') || '').toLowerCase();
      const rawText = await response.text();
      let payload: (Partial<OracleReadingResult> & { error?: string }) | null = null;
      try {
        payload = rawText
          ? (JSON.parse(rawText) as Partial<OracleReadingResult> & { error?: string })
          : null;
      } catch {
        payload = null;
      }

      const isGithubPagesHost =
        typeof window !== 'undefined' && window.location.hostname.endsWith('.github.io');
      const isStaticHostResponse =
        !validatedApiBase &&
        (response.status === 404 ||
          response.status === 405 ||
          (isGithubPagesHost && !contentType.includes('application/json')));

      if (isStaticHostResponse) {
        setIsStaticHostUnavailable(true);
        setIsLoadingAI(false);
        setAiError(
          '현재 접속한 GitHub Pages는 정적 웹 호스팅이라 서버 AI 분석(/api/oracle/analyze)이 실행되지 않습니다.'
        );
        return;
      }

      if (!contentType.includes('application/json') && (response.redirected || response.status === 401 || response.status === 403)) {
        throw new Error(
          '모바일 인앱 브라우저 또는 쿠키 제한으로 서버 인증이 차단되었습니다. 기본 브라우저(Chrome·Safari)로 열어 다시 시도해 주세요.'
        );
      }

      if (!response.ok) {
        throw new Error(
          payload?.error ||
            (response.status === 413
              ? '첨부한 사진 용량이 너무 큽니다. 다른 사진으로 다시 시도해 주세요.'
              : response.status === 504
                ? 'AI 분석 시간이 초과되었습니다. 다시 시도해 주세요.'
                : 'AI 분석에 실패했습니다. 잠시 후 다시 시도해 주세요.')
        );
      }

      if (!payload?.verdictBadge || !payload?.oracleStory || !payload?.actionAndPairingTip) {
        throw new Error('AI 응답 형식이 완전하지 않습니다. 다시 시도해 주세요.');
      }

      const finalResult: OracleReadingResult = {
        detectedDomain: payload.detectedDomain || modeToUse,
        verdictBadge: payload.verdictBadge,
        oracleStory: payload.oracleStory,
        actionAndPairingTip: payload.actionAndPairingTip,
      };
      setReadingResult(finalResult);
      setIsLoadingAI(false);
      startTypewriter(finalResult.oracleStory);
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        if (timedOut) {
          setIsLoadingAI(false);
          setAiError('AI 응답 시간이 초과되었습니다. 다시 분석 요청하기를 눌러주세요.');
        }
        return;
      }
      setIsLoadingAI(false);
      if (err instanceof TypeError) {
        setAiError(
          '네트워크 연결 또는 서버 통신에 실패했습니다. Wi-Fi/모바일 데이터 상태를 확인한 뒤 다시 시도해 주세요.'
        );
        return;
      }
      setAiError(
        err instanceof Error
          ? err.message
          : 'AI 오라클 서버와 통신하는 중 오류가 발생했습니다.'
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleRevealCard = (
    card: OracleCard,
    questionOverride?: string,
    modeOverride?: DeckMode
  ) => {
    if (flipTimeoutRef.current !== null) window.clearTimeout(flipTimeoutRef.current);
    const q = questionOverride ?? activeQuestion;
    const m = modeOverride ?? deckMode;
    setSelectedCard(card);
    setIsFlipped(false);
    setStage('reading');

    flipTimeoutRef.current = window.setTimeout(() => {
      setIsFlipped(true);
    }, 240);

    void requestOracleAnalysis(card, q, m);
  };

  const handleResetToInput = () => {
    abortControllerRef.current?.abort();
    if (shuffleTimeoutRef.current !== null) window.clearTimeout(shuffleTimeoutRef.current);
    if (flipTimeoutRef.current !== null) window.clearTimeout(flipTimeoutRef.current);
    if (typingTimeoutRef.current !== null) window.clearTimeout(typingTimeoutRef.current);
    setStage('input');
    setSelectedCard(null);
    setIsFlipped(false);
    setReadingResult(null);
    setAiError(null);
    setIsStaticHostUnavailable(false);
    window.setTimeout(() => questionInputRef.current?.focus(), 50);
  };

  const resolvedDomain = readingResult?.detectedDomain || deckMode;

  return (
    <section id="section-oracle" className="scroll-mt-24 mb-20">
      <div className="glass-panel rounded-3xl p-6 sm:p-8 md:p-11 shadow-2xl border border-warmGold/30 relative overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-warmGold/12 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-roseGold/12 rounded-full blur-3xl pointer-events-none" />

        {/* STEP 1: 통합 검색 & 사진 첨부 패널 */}
        {stage === 'input' && (
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <span className="font-serif text-xs tracking-[0.26em] text-warmGold uppercase block mb-2">
              Step 01 · Instant Domain Detection &amp; Oracle
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-2.5 text-balance">
              어떤 메뉴나 일상의 선택이 고민되시나요?
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mb-6 break-keep">
              검색창에 고민을 적으면{' '}
              <span className="text-warmGold font-medium">음식·메뉴</span>인지{' '}
              <span className="text-roseGold font-medium">일상·약속</span>인지 즉시 파악해 전용
              덱을 적용합니다.
            </p>

            {/* 덱 모드 선택 세그먼트 버튼 */}
            <div
              className="flex flex-wrap items-center justify-center gap-2 mb-5"
              role="group"
              aria-label="카드 덱 모드 선택"
            >
              {(['all', 'food', 'life'] as DeckMode[]).map((mode) => {
                const isActive = deckMode === mode;
                const activeClasses =
                  mode === 'life'
                    ? 'bg-gradient-to-r from-roseGold/25 to-warmGold/20 border-roseGold text-roseGold font-semibold shadow-md shadow-roseGold/15'
                    : 'bg-gradient-to-r from-warmGold/25 to-roseGold/25 border-warmGold text-warmGold font-semibold shadow-md shadow-warmGold/15';
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => handleManualModeSelect(mode)}
                    aria-pressed={isActive}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? activeClasses
                        : 'bg-white/[0.04] border-white/15 text-slate-300 hover:border-warmGold/50 hover:text-warmGold'
                    }`}
                  >
                    {MODE_META[mode].buttonLabel}
                  </button>
                );
              })}
            </div>

            {/* 단일 통합 검색창 + 사진 첨부 */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragOver(true);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setIsDragOver(false);
                }
              }}
              onDrop={handleDrop}
              className={`rounded-2xl bg-midnight/90 border border-warmGold/45 focus-within:border-warmGold focus-within:ring-2 focus-within:ring-warmGold/25 transition-all p-2.5 sm:p-3 mb-3 shadow-inner ${
                isDragOver ? 'drop-zone-active' : ''
              }`}
            >
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="relative flex-1 flex items-center">
                  <Search
                    className="w-4 h-4 text-slate-400 ml-3 shrink-0 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    ref={questionInputRef}
                    type="text"
                    value={questionInput}
                    onChange={(e) => handleQuestionChange(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleInstantDecisionClick();
                    }}
                    maxLength={120}
                    aria-label="고민 검색 및 질문 입력"
                    placeholder="예: 오늘 점심 뭐 먹지? / 친구들이랑 만날까 말까?"
                    className="w-full pl-2.5 pr-9 py-2.5 sm:py-3 bg-transparent text-white placeholder-slate-500 text-sm sm:text-base focus:outline-none"
                  />
                  {questionInput.trim().length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        handleQuestionChange('');
                        questionInputRef.current?.focus();
                      }}
                      aria-label="질문 지우기"
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-100 p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2 shrink-0 border-t sm:border-t-0 sm:border-l border-white/10 pt-2 sm:pt-0 sm:pl-2.5">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) void handleAttachFile(file);
                      e.target.value = '';
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-warmGold/15 text-slate-200 hover:text-warmGold border border-white/15 hover:border-warmGold/40 text-xs sm:text-sm font-medium transition active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Camera className="w-4 h-4" />
                    <span>사진 첨부</span>
                  </button>
                </div>
              </div>

              {imageAttachment && (
                <div className="mt-3 pt-3 border-t border-white/10 flex items-center justify-between gap-3 px-2 text-left">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={imageAttachment.previewUrl}
                      alt="첨부한 사진 미리보기"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 rounded-full object-cover border-2 border-warmGold/65 shrink-0 shadow-md"
                    />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm text-white font-medium truncate">
                        {imageAttachment.fileName}
                      </p>
                      <span className="text-[11px] text-emeraldGlow mt-0.5 font-medium block">
                        사진 분석 준비 완료 · 서버 저장 없이 Gemini 분석에만 일시 사용
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setImageAttachment(null)}
                    aria-label="첨부 사진 삭제"
                    title="첨부 사진 삭제"
                    className="w-8 h-8 rounded-full bg-white/10 hover:bg-roseGold/25 text-slate-300 hover:text-rose-200 flex items-center justify-center transition shrink-0 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* 실시간 자동 의도 파악 상태 안내 */}
            <div className="min-h-[24px] mb-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs">
              {questionInput.trim().length > 0 ? (
                <>
                  <span
                    className={`font-semibold ${
                      (isManualDeckOverride ? deckMode : liveIntent.mode) === 'life'
                        ? 'text-roseGold'
                        : 'text-warmGold'
                    }`}
                  >
                    {isManualDeckOverride
                      ? `수동 선택: ${MODE_META[deckMode].shortTag}`
                      : `자동 감지: ${MODE_META[liveIntent.mode].shortTag}`}
                  </span>
                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>
                  <span className="text-slate-300">
                    {isManualDeckOverride
                      ? `${MODE_META[deckMode].label} 적용 중`
                      : liveIntent.summary}
                  </span>
                  {liveIntent.matchedHints.length > 0 && !isManualDeckOverride && (
                    <>
                      <span aria-hidden="true" className="text-white/25">
                        ·
                      </span>
                      <span className="text-slate-400">
                        키워드: {liveIntent.matchedHints.join(', ')}
                      </span>
                    </>
                  )}
                  {isManualDeckOverride && (
                    <button
                      type="button"
                      onClick={handleRestoreAutoDetect}
                      className="text-cyanAurora hover:underline underline-offset-4 ml-1 cursor-pointer"
                    >
                      자동 감지로 되돌리기
                    </button>
                  )}
                </>
              ) : (
                <span className="text-slate-400">
                  {liveIntent.summary} (Enter 키를 누르면 바로 결정됩니다)
                </span>
              )}
            </div>

            {inputAlert && (
              <div
                role="alert"
                className="mb-4 px-4 py-2 rounded-xl bg-roseGold/15 border border-roseGold/40 text-rose-200 text-xs sm:text-sm"
              >
                {inputAlert}
              </div>
            )}

            {/* 빠른 예시 버튼 */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
              <span className="text-xs text-slate-400 mr-1">빠른 예시:</span>
              {QUICK_EXAMPLES.map((example) => (
                <button
                  key={example.text}
                  type="button"
                  onClick={() => {
                    setIsManualDeckOverride(false);
                    const detected = classifyQuestionIntent(example.text);
                    setQuestionInput(example.text);
                    setDeckMode(detected.mode);
                    setInputAlert(null);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-warmGold/15 text-slate-300 hover:text-warmGold border border-white/10 hover:border-warmGold/40 text-xs transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {example.text}
                </button>
              ))}
            </div>

            {/* 액션 버튼: 바로 AI 결정 보기 (Primary) + 7장 카드 직접 고르기 (Secondary) */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleInstantDecisionClick}
                className="inline-flex items-center justify-center gap-2 px-8 sm:px-9 py-4 rounded-full bg-gradient-to-r from-warmGold via-amber-200 to-roseGold text-midnight font-bold text-sm sm:text-base shadow-lg shadow-warmGold/25 hover:shadow-warmGold/45 hover:scale-[1.03] active:scale-95 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Zap className="w-4 h-4" />
                <span>바로 파악하고 결정 받기</span>
              </button>

              <button
                type="button"
                onClick={handleStartSpreadClick}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-slate-100 border border-white/15 hover:border-warmGold/45 font-medium text-xs sm:text-sm transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-warmGold" />
                <span>카드 섞고 7장 중 고르기</span>
              </button>
            </div>

            <p className="mt-5 text-[11px] sm:text-xs text-slate-400 leading-relaxed break-keep">
              질문·사진 분석 시 서버에서 Gemini AI를 호출합니다(방문자별 시간당 20회 · 사진 분석
              10회 제한, 첨부 사진 미저장).{' '}
              <a
                href="#section-credits"
                className="text-warmGold/90 hover:underline underline-offset-4"
              >
                AI 사용·출처 안내
              </a>
            </p>
          </div>
        )}

        {/* STEP 2: 셔플 애니메이션 스테이지 */}
        {stage === 'shuffling' && (
          <div className="py-12 text-center relative z-10">
            <div className="flex flex-wrap items-center justify-center gap-2 mb-8 text-xs sm:text-sm text-slate-300">
              <span className={`${MODE_META[deckMode].accentText} font-medium`}>
                {MODE_META[deckMode].label}
              </span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span className="text-slate-200 max-w-lg truncate">
                {imageAttachment ? `[사진 포함] “ ${activeQuestion} ”` : `“ ${activeQuestion} ”`}
              </span>
            </div>

            <div className="relative w-40 h-60 mx-auto mb-8 flex items-center justify-center">
              <div className="shuffle-left absolute inset-0 rounded-2xl bg-gradient-to-br from-[#1f2440] to-[#0b0e17] border border-warmGold/55 shadow-xl" />
              <div className="shuffle-right absolute inset-0 rounded-2xl bg-gradient-to-br from-[#1f2440] to-[#0b0e17] border border-roseGold/55 shadow-xl" />
              <div className="shuffle-center relative w-full h-full rounded-2xl bg-gradient-to-br from-[#252b4a] to-[#0d1120] border-2 border-warmGold shadow-2xl flex items-center justify-center p-3">
                <svg
                  className="w-24 h-24 text-warmGold"
                  viewBox="0 0 120 120"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  aria-hidden="true"
                >
                  <circle cx="60" cy="60" r="48" strokeDasharray="2.5 2.5" strokeOpacity="0.7" />
                  <polygon
                    points="60,14 66,46 98,52 66,58 60,90 54,58 22,52 54,46"
                    stroke="#F4A28C"
                    strokeWidth="1.1"
                    fill="rgba(244,162,140,0.08)"
                  />
                  <path
                    d="M30 72C30 55 43 43 60 43C77 43 90 55 90 72H30Z"
                    fill="rgba(244,201,93,0.16)"
                    stroke="#F4C95D"
                  />
                  <circle cx="60" cy="38" r="4" fill="#F4C95D" />
                  <line
                    x1="24"
                    y1="77"
                    x2="96"
                    y2="77"
                    stroke="#F4C95D"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-white mb-1.5">
              {MODE_META[deckMode].shuffleText}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              잠시 숨을 고르며 직감이 이끄는 한 장을 떠올려 보세요.
            </p>
          </div>
        )}

        {/* STEP 3: 7장 아치형 스프레드 선택 스테이지 */}
        {stage === 'spread' && (
          <div className="relative z-10">
            <div className="text-center mb-6 sm:mb-10">
              <span className="font-serif text-xs tracking-[0.25em] text-warmGold uppercase block mb-1.5">
                Step 02 · Choose One Card By Intuition
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5">
                지금 가장 시선이 머무는 카드 1장을 직감으로 고르세요
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
                <span className={`${MODE_META[deckMode].accentText} font-medium`}>
                  {MODE_META[deckMode].label}
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-slate-200 max-w-xl truncate">
                  {imageAttachment ? `[사진 포함] Q. ${activeQuestion}` : `Q. ${activeQuestion}`}
                </span>
              </div>
            </div>

            <div className="oracle-spread-row py-4 md:py-8 min-h-[260px] sm:min-h-[300px]">
              {spreadCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="oracle-spread-slot w-24 h-36 sm:w-28 sm:h-44 md:w-28 md:h-44 lg:w-32 lg:h-48 shrink-0"
                  style={
                    {
                      animationDelay: `${idx * 0.06}s`,
                      '--spread-transform': isDesktop
                        ? `translateY(${ARCH_OFFSETS[idx]}px) rotate(${ARCH_ANGLES[idx]}deg)`
                        : 'translateY(0px) rotate(0deg)',
                    } as React.CSSProperties
                  }
                >
                  <button
                    type="button"
                    onClick={() => handleRevealCard(card)}
                    onMouseMove={(e) => handleCardSheenMove(e, true)}
                    onMouseLeave={resetCardTilt}
                    aria-label={`오라클 카드 ${idx + 1} 선택`}
                    className="oracle-card-inner w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-warmGold rounded-[1.15rem]"
                  >
                    <div className="card-face card-back-unified">
                      <UnifiedCardBack compact />
                      <div className="holo-sheen" />
                    </div>
                  </button>
                </div>
              ))}
            </div>

            <div className="text-center mt-6">
              <button
                type="button"
                onClick={handleResetToInput}
                className="text-xs text-slate-400 hover:text-warmGold underline underline-offset-4 transition cursor-pointer"
              >
                ← 질문·사진·덱 모드 다시 설정하기
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: 선택된 카드 3D 플립 공개 & 멀티모달 AI 풀이 */}
        {stage === 'reading' && selectedCard && (
          <div className="relative z-10">
            <div className="text-center mb-8 space-y-2">
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-serif tracking-[0.22em] uppercase">
                <span className={MODE_META[resolvedDomain].accentText}>
                  {MODE_META[resolvedDomain].shortTag} 분석 결과
                </span>
                <span aria-hidden="true" className="text-white/25">
                  ·
                </span>
                <span className="text-slate-400">Unified Multimodal Revelation</span>
              </div>
              <p className="text-sm sm:text-base text-slate-200 font-medium">
                “ {activeQuestion} ”
              </p>

              {imageAttachment && (
                <div className="inline-flex items-center gap-2.5 text-xs text-emeraldGlow">
                  <img
                    src={imageAttachment.previewUrl}
                    alt="함께 분석한 사진"
                    referrerPolicy="no-referrer"
                    className="w-7 h-7 rounded-full object-cover border border-emeraldGlow/60"
                  />
                  <span>첨부한 사진이 리딩에 함께 반영됩니다</span>
                </div>
              )}
            </div>

            <div className="oracle-reading-grid max-w-5xl mx-auto">
              {/* 좌측: 3D 카드 플립 */}
              <div className="flex flex-col items-center">
                <div className="w-56 h-80 sm:w-64 sm:h-96 [perspective:1400px]">
                  <button
                    type="button"
                    onClick={() => setIsFlipped((prev) => !prev)}
                    onMouseMove={(e) => handleCardSheenMove(e, false)}
                    aria-label={`${selectedCard.koName} 카드 뒤집기`}
                    className={`oracle-card-inner w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-warmGold rounded-[1.15rem] ${
                      isFlipped ? 'is-flipped' : ''
                    }`}
                  >
                    <div className="card-face card-back-unified">
                      <UnifiedCardBack />
                    </div>
                    <div
                      className={`card-face ${
                        selectedCard.category === 'food' ? 'card-front-food' : 'card-front-life'
                      }`}
                    >
                      <UnifiedCardFront card={selectedCard} />
                    </div>
                  </button>
                </div>
                <span className="mt-3 text-[11px] text-slate-400">
                  카드를 클릭하면 앞·뒷면을 다시 뒤집어 볼 수 있습니다
                </span>
              </div>

              {/* 우측: Gemini 멀티모달 AI 풀이 카드 */}
              <div>
                <div className="rounded-2xl bg-midnight/85 border border-warmGold/35 p-6 sm:p-8 shadow-xl relative overflow-hidden">
                  {isLoadingAI && (
                    <div className="py-10 text-center">
                      <div className="inline-flex items-center gap-2 mb-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-warmGold animate-bounce" />
                        <span className="w-2.5 h-2.5 rounded-full bg-roseGold animate-bounce [animation-delay:0.15s]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emeraldGlow animate-bounce [animation-delay:0.3s]" />
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                        {deckMode === 'food'
                          ? '음식·메뉴 고민으로 파악해 맛과 취향을 분석하고 있습니다...'
                          : deckMode === 'life'
                            ? '일상·약속 고민으로 파악해 가장 현명한 선택을 읽고 있습니다...'
                            : 'AI 오라클이 질문과 카드의 상징을 깊이 읽어내고 있습니다...'}
                      </h4>
                      <p className="text-xs text-slate-400">
                        잠시만 기다려 주세요. 명쾌한 결정과 실천 팁을 정리 중입니다.
                      </p>
                    </div>
                  )}

                  {!isLoadingAI && aiError && (
                    <div className="py-5 space-y-4">
                      {isStaticHostUnavailable ? (
                        <div className="space-y-4 text-left">
                          <div className="rounded-xl bg-roseGold/10 border border-roseGold/35 p-4 space-y-1.5">
                            <span className="text-[11px] font-serif tracking-widest text-roseGold uppercase block">
                              Static Hosting Notice · AI 서버 미연결
                            </span>
                            <p className="text-xs sm:text-sm text-rose-100 leading-relaxed break-keep">
                              {aiError}
                            </p>
                            <p className="text-[11px] sm:text-xs text-slate-300 leading-relaxed break-keep">
                              모바일에서 실시간 Gemini AI 풀이를 사용하려면 백엔드 서버(
                              <code className="text-warmGold">server.ts</code>)가 함께 실행되는
                              주소로 접속하거나, GitHub 저장소 변수{' '}
                              <code className="text-warmGold">VITE_API_BASE_URL</code>에 별도 배포한
                              API 서버 주소를 연결해 주세요.
                            </p>
                          </div>

                          <div className="rounded-xl bg-white/[0.04] border border-warmGold/30 p-4 space-y-2">
                            <span className="text-[11px] font-serif tracking-widest text-warmGold uppercase block">
                              Card Symbolism Guide (오프라인 카드 기본 정보)
                            </span>
                            <p className="text-sm sm:text-base font-bold text-white">
                              {selectedCard.numeral}. {selectedCard.koName}{' '}
                              <span className="text-xs font-normal text-slate-400">
                                ({selectedCard.enName})
                              </span>
                            </p>
                            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed break-keep">
                              핵심 키워드: <span className="text-warmGold">{selectedCard.keywords}</span>
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-2.5 pt-1">
                            <a
                              href="#section-roulette"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-warmGold text-midnight text-xs sm:text-sm font-bold hover:brightness-105 transition"
                            >
                              <span>서버 없이 바로 쓰는 5초 룰렛 보기</span>
                            </a>
                            <button
                              type="button"
                              onClick={() =>
                                void requestOracleAnalysis(selectedCard, activeQuestion, deckMode)
                              }
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 text-xs sm:text-sm transition cursor-pointer"
                            >
                              <RefreshCw className="w-3.5 h-3.5" />
                              <span>다시 시도</span>
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center space-y-4">
                          <p className="text-sm text-rose-200 leading-relaxed break-keep">
                            {aiError}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              void requestOracleAnalysis(selectedCard, activeQuestion, deckMode)
                            }
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-warmGold text-midnight text-xs sm:text-sm font-bold hover:brightness-105 transition cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>다시 분석 요청하기</span>
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {!isLoadingAI && !aiError && readingResult && (
                    <div className="space-y-5">
                      <div>
                        <span className="text-[11px] font-serif tracking-widest text-warmGold uppercase block mb-1.5">
                          Final Decision Verdict
                        </span>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-warmGold/25 via-roseGold/20 to-emeraldGlow/15 border border-warmGold/55 text-warmGold font-bold text-base sm:text-lg shadow-md">
                          {readingResult.verdictBadge}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-white/10">
                        <span className="text-[11px] font-serif tracking-widest text-roseGold uppercase block mb-2">
                          AI Oracle Interpretation
                        </span>
                        <p
                          className={`text-sm sm:text-base text-slate-200 leading-relaxed break-keep ${
                            isTyping ? 'typing-cursor' : ''
                          }`}
                        >
                          {typedStory}
                        </p>
                      </div>

                      <div className="rounded-xl bg-white/[0.04] border border-emeraldGlow/30 p-4">
                        <span className="text-xs font-bold text-emeraldGlow block mb-1">
                          오늘 바로 실행할 1줄 행동 팁 &amp; 행운의 페어링 추천
                        </span>
                        <p className="text-xs sm:text-sm text-slate-200 leading-snug break-keep">
                          {readingResult.actionAndPairingTip}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                  <button
                    type="button"
                    onClick={() => startShuffle(activeQuestion, deckMode)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-warmGold to-roseGold text-midnight font-bold text-xs sm:text-sm shadow-lg shadow-warmGold/20 hover:scale-[1.02] active:scale-95 transition whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>다른 카드로 다시 뽑기</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleResetToInput}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 hover:bg-white/10 text-slate-200 border border-white/15 text-xs sm:text-sm transition whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>새 질문·사진으로 시작하기</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
