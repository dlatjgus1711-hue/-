export function PsychologyGuideSection() {
  const stages = [
    {
      stage: '01',
      label: 'STAGE 01 · PROJECTION',
      title: '동전 던지기 투사 효과',
      color: 'text-warmGold',
      borderHover: 'hover:border-warmGold/45',
      iconBg: 'bg-warmGold/10 border-warmGold/35 text-warmGold',
      keyword: '#무의식의_투사효과',
      source: '출처: S. Freud 투사 개념(1894) · Piet Hein, Grooks(1966)',
      description: (
        <>
          동전을 공중에 던지는 순간, 결과는 중요하지 않습니다. 동전이 떨어지기 직전{' '}
          <span className="text-warmGold font-medium">"제발 앞면이 나와라!"</span>라고 내
          마음이 간절히 바라는 쪽이 이미 당신의 진짜 답이기 때문입니다.
        </>
      ),
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v10M9.5 9.5C9.5 8.5 10.6 8 12 8s2.5.5 2.5 1.5S13.4 11 12 11s-2.5.5-2.5 1.5S10.6 14 12 14s2.5-.5 2.5-1.5" />
        </svg>
      ),
    },
    {
      stage: '02',
      label: 'STAGE 02 · 10-10-10 RULE',
      title: '10-10-10 법칙',
      color: 'text-roseGold',
      borderHover: 'hover:border-roseGold/45',
      iconBg: 'bg-roseGold/10 border-roseGold/35 text-roseGold',
      keyword: '#시간_원근법',
      source: '출처: Suzy Welch, 10-10-10 (Scribner, 2009)',
      description: (
        <>
          지금의 선택이{' '}
          <span className="text-roseGold font-medium">10분 뒤, 10개월 뒤, 그리고 10년 뒤</span>
          의 나에게 어떤 영향을 줄지 질문해 보세요. 10개월 뒤에도 기억나지 않을 사소한 고민이라면
          지금 에너지를 아껴야 합니다.
        </>
      ),
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M5 3h14M5 21h14M7 3v4.5a5 5 0 0 0 2.2 4.1L12 13.5l2.8-1.9A5 5 0 0 0 17 7.5V3M7 21v-4.5a5 5 0 0 1 2.2-4.1L12 10.5l2.8 1.9a5 5 0 0 1 2.2 4.1V21" />
        </svg>
      ),
    },
    {
      stage: '03',
      label: 'STAGE 03 · 2-MINUTE CUT',
      title: '2분 컷 규칙',
      color: 'text-emeraldGlow',
      borderHover: 'hover:border-emeraldGlow/45',
      iconBg: 'bg-emeraldGlow/10 border-emeraldGlow/35 text-emeraldGlow',
      keyword: '#완벽주의_내려놓기',
      source:
        '출처: Jeff Bezos, 2015 Amazon 주주서한(Type 2 가역 결정 · ‘약 90%’는 경험적 비유) · David Allen, GTD(2001)',
      description: (
        <>
          일상의 대부분(경험적 비유로 약 90%)의 결정은 나중에 다시 바꿀 수 있는{' '}
          <span className="text-emeraldGlow font-medium">'가역적 선택(Type 2)'</span>입니다. 점심
          메뉴나 옷차림처럼 되돌릴 수 있는 선택은 타이머 2분 안에 결정하고 즉시 행동으로 옮기세요.
        </>
      ),
      icon: (
        <svg
          className="w-6 h-6"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <circle cx="12" cy="13" r="8" />
          <path d="M12 9v4l2.5 2.5M9 2h6M12 2v3" />
        </svg>
      ),
    },
  ];

  return (
    <section id="section-guide" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <p className="font-serif text-xs tracking-[0.22em] text-emeraldGlow uppercase mb-2">
            Psychology · Decision Fatigue Guide
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            결정 피로를 줄이는 3단계 심리 가이드
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          일상 속에서도 스스로 단호해지는 3가지 심리학 원칙 ·{' '}
          <a
            href="#section-credits"
            className="text-emeraldGlow/90 hover:underline underline-offset-4"
          >
            전체 출처 보기
          </a>
        </p>
      </div>

      <div className="features-responsive-grid">
        {stages.map((item) => (
          <article
            key={item.stage}
            className={`glass-panel rounded-3xl p-7 border border-white/10 ${item.borderHover} transition-all duration-200 flex flex-col justify-between group`}
          >
            <div>
              <div
                className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-5 group-hover:scale-105 transition-transform ${item.iconBg}`}
              >
                {item.icon}
              </div>
              <span className={`font-serif text-xs tracking-widest tabular-nums ${item.color}`}>
                {item.label}
              </span>
              <h3 className="text-xl font-bold text-white mt-1 mb-3">{item.title}</h3>
              <p className="text-sm text-slate-300/85 leading-relaxed">{item.description}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs">
              <div className="text-slate-400 flex items-center justify-between gap-2">
                <span>핵심 키워드</span>
                <span className={item.color}>{item.keyword}</span>
              </div>
              <p className="text-[11px] text-slate-400/90 leading-relaxed break-keep">
                {item.source}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
