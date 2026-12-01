import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Zap } from 'lucide-react';

const PRESETS = [
  { label: '짜장면 vs 짬뽕', choices: ['짜장면', '짬뽕'] },
  { label: '카페 A vs 카페 B', choices: ['감성 로스터리 카페 A', '조용한 북카페 B'] },
  {
    label: '저녁 루틴 3파전',
    choices: ['오늘 헬스장 가기', '집에서 푹 쉬기', '동네 한 바퀴 산책'],
  },
];

const WITTY_SUBTEXTS = [
  '더 이상 뒤돌아보지 마세요. 지금 이 선택이 가장 완벽한 타이밍입니다!',
  '5초 룰렛이 멈춘 곳에서 바로 실행에 옮겨보세요.',
  '만약 결과를 보고 살짝 아쉬웠다면, 사실 당신의 진짜 마음은 반대쪽에 있었다는 뜻이에요!',
  '고민은 끝났습니다. 이제 선택한 결과를 최고로 만드는 일만 남았어요.',
];

export function ChoiceRouletteSection() {
  const [choices, setChoices] = useState<string[]>(['', '', '', '']);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);
  const [isRolling, setIsRolling] = useState(false);
  const [highlightedSlot, setHighlightedSlot] = useState<number | null>(null);
  const [winnerSlot, setWinnerSlot] = useState<number | null>(null);
  const [winnerText, setWinnerText] = useState<string | null>(null);
  const [winnerSubtext, setWinnerSubtext] = useState<string>('');
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current !== null) {
        window.clearInterval(intervalRef.current);
      }
    };
  }, []);

  const resetVisuals = () => {
    setAlertMsg(null);
    setHighlightedSlot(null);
    setWinnerSlot(null);
    setWinnerText(null);
    setWinnerSubtext('');
  };

  const handlePreset = (items: string[]) => {
    if (isRolling) return;
    setChoices([items[0] || '', items[1] || '', items[2] || '', items[3] || '']);
    resetVisuals();
  };

  const handleInputChange = (index: number, value: string) => {
    const next = [...choices];
    next[index] = value;
    setChoices(next);
    if (alertMsg) setAlertMsg(null);
  };

  const handleClear = () => {
    if (isRolling) return;
    setChoices(['', '', '', '']);
    resetVisuals();
  };

  const startRoulette = () => {
    if (isRolling) return;

    const validEntries = choices
      .map((text, index) => ({ text: text.trim(), index }))
      .filter((entry) => entry.text.length > 0);

    if (validEntries.length < 2) {
      setAlertMsg('최소 2개 이상의 선택지를 입력해 주세요!');
      return;
    }

    resetVisuals();
    setIsRolling(true);

    let step = 0;
    const totalSteps = 18;
    const finalWinnerIdx = Math.floor(Math.random() * validEntries.length);

    intervalRef.current = window.setInterval(() => {
      const currentEntry = validEntries[step % validEntries.length];
      setHighlightedSlot(currentEntry.index);
      step += 1;

      if (step > totalSteps) {
        if (intervalRef.current !== null) {
          window.clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
        setHighlightedSlot(null);
        const winner = validEntries[finalWinnerIdx];
        setWinnerSlot(winner.index);
        setWinnerText(winner.text);
        setWinnerSubtext(
          WITTY_SUBTEXTS[Math.floor(Math.random() * WITTY_SUBTEXTS.length)]
        );
        setIsRolling(false);
      }
    }, 90);
  };

  const placeholders = [
    '첫 번째 선택지 (예: 짜장면)',
    '두 번째 선택지 (예: 짬뽕)',
    '세 번째 선택지 (선택 사항)',
    '네 번째 선택지 (선택 사항)',
  ];

  return (
    <section id="section-roulette" className="scroll-mt-24 mb-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <p className="font-serif text-xs tracking-[0.22em] text-cyanAurora uppercase mb-2">
            Sub Tool · 5-Second Choice Roulette
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            직접 선택지 5초 결정기{' '}
            <span className="text-cyanAurora font-normal text-lg sm:text-xl">
              | 2~4지선다 룰렛
            </span>
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          후보 2~4개를 이미 정해두었을 때 순차 점등으로 5초 만에 단 1개를 확정하는 도구
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-8 md:p-10 border border-cyanAurora/25 relative overflow-hidden">
        <div className="max-w-3xl mx-auto relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6 text-xs">
            <span className="text-slate-400 mr-1">빠른 예시 채우기:</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => handlePreset(preset.choices)}
                disabled={isRolling}
                className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-cyanAurora/15 text-slate-300 hover:text-cyanAurora border border-white/10 transition whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="roulette-choices-grid mb-6">
            {choices.map((val, idx) => {
              const isHighlighted = highlightedSlot === idx;
              const isWinner = winnerSlot === idx;
              return (
                <div
                  key={idx}
                  className={`relative flex items-center bg-midnight/85 border border-white/15 rounded-2xl px-4 py-3.5 transition-all duration-150 ${
                    isHighlighted ? 'choice-highlight' : ''
                  } ${isWinner ? 'choice-winner' : ''}`}
                >
                  <span
                    className={`font-serif text-sm font-bold mr-3 tabular-nums ${
                      idx < 2 ? 'text-warmGold' : 'text-slate-400'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => handleInputChange(idx, e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') startRoulette();
                    }}
                    disabled={isRolling}
                    placeholder={placeholders[idx]}
                    maxLength={30}
                    aria-label={`선택지 ${idx + 1}`}
                    className="w-full bg-transparent text-white placeholder-slate-500 text-sm focus:outline-none"
                  />
                </div>
              );
            })}
          </div>

          {alertMsg && (
            <div
              role="alert"
              className="mb-4 px-4 py-2.5 rounded-xl bg-roseGold/15 border border-roseGold/40 text-rose-200 text-xs sm:text-sm text-center"
            >
              {alertMsg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startRoulette}
              disabled={isRolling}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-cyanAurora via-sky-300 to-warmGold text-midnight font-bold text-sm sm:text-base shadow-lg shadow-cyanAurora/25 hover:shadow-cyanAurora/40 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
            >
              <Zap className="w-4 h-4" />
              <span>{isRolling ? '운명 선택 중...' : '5초 운명 결정 시작'}</span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              disabled={isRolling}
              className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white border border-white/10 text-xs sm:text-sm transition whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>비우기</span>
            </button>
          </div>

          {winnerText && (
            <div className="mt-8 pt-8 border-t border-white/10 text-center">
              <p className="font-serif text-xs uppercase tracking-[0.22em] text-cyanAurora mb-2">
                Destiny Has Spoken
              </p>
              <div className="inline-block px-7 py-5 rounded-2xl bg-gradient-to-br from-cyanAurora/15 via-midnight to-roseGold/15 border border-roseGold/50 shadow-xl">
                <p className="text-xs text-slate-300 mb-1">
                  망설임 끝! 지금 당신이 선택할 최종 후보는
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-art-gradient my-1.5">
                  “ {winnerText} ”
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/90 mt-2">{winnerSubtext}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
