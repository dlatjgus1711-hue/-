export function CreditsSection() {
  return (
    <section id="section-credits" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <p className="font-serif text-xs tracking-[0.22em] text-warmGold uppercase mb-2">
            Credits · AI Usage &amp; Sources
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            Credits · AI 사용 고지 및 출처
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          공개 전 AI 사용량 보호 점검 내역과 심리 가이드·디자인 출처를 투명하게 표기합니다
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-6 sm:p-8 md:p-10 border border-white/10 space-y-8">
        {/* 1. AI 사용 및 공개 전 점검 */}
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-12 gap-4 min-[1025px]:gap-8 pb-8 border-b border-white/10">
          <div className="min-[1025px]:col-span-4">
            <span className="font-serif text-xs tracking-widest text-warmGold uppercase block mb-1">
              01. AI Usage &amp; Pre-Launch Check
            </span>
            <h3 className="text-lg font-bold text-white">AI 사용 범위 및 방문자 사용량 보호</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed break-keep">
              공개 배포 시 방문자의 질문·사진 분석으로 Gemini API 사용량이 발생하므로 서버 측 보호
              장치를 적용했습니다.
            </p>
          </div>
          <div className="min-[1025px]:col-span-8 space-y-3 text-sm text-slate-300 leading-relaxed break-keep">
            <p>
              <strong className="text-white font-semibold">AI 호출 기능:</strong> 통합 AI 카드
              오라클의 리딩 및 선택적 사진 분석은 서버에서 Google Gemini API (
              <span className="text-warmGold">gemini-3.1-flash-lite</span> 우선, 장애 시{' '}
              <span className="text-warmGold">gemini-4-hydrogen</span> 폴백)를 호출합니다. API 키는
              서버 환경 변수에만 보관되며 브라우저에 노출되지 않습니다.
            </p>
            <p>
              <strong className="text-white font-semibold">방문자 사용량 보호(Rate Limit):</strong>{' '}
              과도한 호출 및 비용 급증을 막기 위해 서버에서 방문자 IP별 호출 한도(분당 6회 · 시간당
              20회, 사진 첨부 분석 시간당 10회)와 일일 총 호출 상한(기본 300회, 환경 변수 조정
              가능)을 적용합니다.
            </p>
            <p>
              <strong className="text-white font-semibold">사진 처리 및 비AI 기능:</strong> 첨부
              사진은 브라우저에서 최대 768px JPEG로 경량화되고 서버에서 형식·용량(약 2MB 이하)을
              검증한 뒤 분석에만 일시 사용되며 별도 저장되지 않습니다.{' '}
              <span className="text-cyanAurora">5초 선택지 룰렛</span>,{' '}
              <span className="text-emeraldGlow">3단계 심리 가이드</span>,{' '}
              <span className="text-warmGold">실시간 질문 의도 자동감지</span>는 AI API를 호출하지
              않고 브라우저에서 무제한 동작합니다.
            </p>
          </div>
        </div>

        {/* 2. 수치 및 심리학 출처 */}
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-12 gap-4 min-[1025px]:gap-8 pb-8 border-b border-white/10">
          <div className="min-[1025px]:col-span-4">
            <span className="font-serif text-xs tracking-widest text-emeraldGlow uppercase block mb-1">
              02. References &amp; Citations
            </span>
            <h3 className="text-lg font-bold text-white">심리 가이드 및 수치 출처</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed break-keep">
              페이지에 인용된 심리학 개념과 비율 표현의 근거 문헌입니다.
            </p>
          </div>
          <ul className="min-[1025px]:col-span-8 space-y-2.5 text-sm text-slate-300 leading-relaxed break-keep">
            <li>
              <strong className="text-white font-semibold">결정 피로 (Decision Fatigue):</strong>{' '}
              Roy F. Baumeister &amp; John Tierney,{' '}
              <em>Willpower: Rediscovering the Greatest Human Strength</em> (Penguin Press, 2011).
            </li>
            <li>
              <strong className="text-white font-semibold">동전 던지기 투사 효과:</strong> Sigmund
              Freud의 심리 투사(Projection) 개념(1894) 및 Piet Hein의 <em>Grooks</em> (1966) 중 동전
              던지기 직전 마음의 기울기를 통해 진심을 확인하는 격언 참고.
            </li>
            <li>
              <strong className="text-white font-semibold">10-10-10 법칙:</strong> Suzy Welch,{' '}
              <em>10-10-10: A Life-Transforming Idea</em> (Scribner, 2009).
            </li>
            <li>
              <strong className="text-white font-semibold">
                가역적 선택(약 90% 비유) &amp; 2분 규칙:
              </strong>{' '}
              Jeff Bezos, <em>2015 Amazon Shareholder Letter</em> (2016.04)의 Type 1(비가역) ·
              Type 2(가역, 대부분의 일상 결정) 의사결정 프레임워크(‘약 90%’는 통계 측정치가 아닌
              직관적 이해를 돕는 경험적 비유) 및 David Allen, <em>Getting Things Done</em> (Viking,
              2001)의 2-Minute Rule.
            </li>
          </ul>
        </div>

        {/* 3. 창작물 및 오픈소스 크레딧 */}
        <div className="grid grid-cols-1 min-[1025px]:grid-cols-12 gap-4 min-[1025px]:gap-8">
          <div className="min-[1025px]:col-span-4">
            <span className="font-serif text-xs tracking-widest text-roseGold uppercase block mb-1">
              03. Creator &amp; Open Source
            </span>
            <h3 className="text-lg font-bold text-white">제작 및 에셋 크레딧</h3>
          </div>
          <div className="min-[1025px]:col-span-8 space-y-2 text-sm text-slate-300 leading-relaxed break-keep">
            <p>
              <strong className="text-white font-semibold">오리지널 창작물:</strong> DECIDE ART
              기획, 반응형 UI 디자인, 통합 오라클 카드 뒷면 문양 및 24종(미식 14종 · 일상 10종) SVG
              카드 일러스트 직접 제작.
            </p>
            <p>
              <strong className="text-white font-semibold">서체 및 UI 아이콘:</strong> Pretendard
              (SIL OFL), Cinzel &amp; Cormorant Garamond (Google Fonts, SIL OFL), Lucide Icons (ISC
              License).
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
