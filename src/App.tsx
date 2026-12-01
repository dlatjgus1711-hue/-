import { useState } from 'react';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { ChoiceRouletteSection } from './components/ChoiceRouletteSection';
import { CreatorShowcaseSection } from './components/CreatorShowcaseSection';
import { CreditsSection } from './components/CreditsSection';
import { Header } from './components/Header';
import { UnifiedCardBack, UnifiedCardFront } from './components/OracleCardView';
import { PsychologyGuideSection } from './components/PsychologyGuideSection';
import { PurchaseModal } from './components/PurchaseModal';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { UnifiedOracleSection } from './components/UnifiedOracleSection';
import { FOOD_CARDS, LIFE_CARDS } from './data/oracleCards';

const HERO_FOOD_CARD = FOOD_CARDS[2];
const HERO_LIFE_CARD = LIFE_CARDS[2];

export default function App() {
  const [isPurchaseOpen, setIsPurchaseOpen] = useState(false);

  return (
    <div className="min-h-screen relative text-slate-100">
      <StarfieldCanvas />
      <Header />

      <main className="relative z-10 layout-container pt-8 sm:pt-12 pb-20">
        {/* 히어로: 휴대폰(<=600px) 제목->사진->버튼 1열 / 태블릿(601~1024px) & PC(1025px+) 2열 */}
        <section className="hero-responsive-grid mb-12 sm:mb-16">
          <div className="hero-title">
            <div className="flex flex-wrap items-center justify-center min-[601px]:justify-start gap-2 text-xs text-warmGold/90 mb-3.5 font-medium">
              <span>14종의 미식 카드</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>10종의 일상·무드 카드</span>
              <span aria-hidden="true" className="text-white/25">
                ·
              </span>
              <span>멀티모달 AI 분석</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-[42px] font-bold tracking-tight text-white leading-tight mb-3.5 text-balance">
              오늘 뭐 먹을지, 뭘 선택할지
              <br className="hidden sm:inline" />{' '}
              <span className="text-art-gradient">한 번의 질문과 사진으로</span> 결정하세요
            </h1>
            <p className="text-sm sm:text-base text-slate-300/85 leading-relaxed break-keep">
              메뉴 고민부터 쇼핑, 약속, 휴식, 복합 고민까지 나누지 말고 한 번에 물어보세요.
              <br className="hidden min-[1025px]:inline" /> AI가 24종의 아티스틱 카드를 섞고 사진과
              질문을 함께 읽어 명쾌한 해답을 제안합니다.
            </p>
          </div>

          <div
            className="hero-media flex items-center justify-center py-2"
            aria-label="DECIDE ART 24종 오라클 카드 대표 비주얼"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[340px] h-[250px] sm:h-[290px] flex items-center justify-center">
              <div
                className="absolute left-2 sm:left-3 w-[132px] h-[196px] sm:w-[148px] sm:h-[220px] rounded-[1.15rem] overflow-hidden border border-warmGold/55 bg-gradient-to-br from-[#222742] to-[#101526] shadow-2xl -rotate-12 -translate-y-1 opacity-85 pointer-events-none"
                aria-hidden="true"
              >
                <div className="w-[139%] h-[139%] scale-[0.72] origin-top-left">
                  <UnifiedCardFront card={HERO_FOOD_CARD} />
                </div>
              </div>

              <div
                className="absolute right-2 sm:right-3 w-[132px] h-[196px] sm:w-[148px] sm:h-[220px] rounded-[1.15rem] overflow-hidden border border-roseGold/55 bg-gradient-to-br from-[#241f42] to-[#111326] shadow-2xl rotate-12 translate-y-1 opacity-85 pointer-events-none"
                aria-hidden="true"
              >
                <div className="w-[139%] h-[139%] scale-[0.72] origin-top-left">
                  <UnifiedCardFront card={HERO_LIFE_CARD} />
                </div>
              </div>

              <div className="relative z-10 w-[148px] h-[220px] sm:w-[168px] sm:h-[250px] rounded-[1.15rem] overflow-hidden card-back-unified shadow-[0_20px_48px_rgba(0,0,0,0.75)]">
                <UnifiedCardBack compact />
              </div>
            </div>
          </div>

          <div className="hero-cta">
            <a
              href="#section-oracle"
              className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-warmGold via-amber-200 to-roseGold text-midnight font-bold text-sm sm:text-base shadow-lg shadow-warmGold/25 hover:brightness-105 active:scale-95 transition whitespace-nowrap shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              <span>카드 뽑기</span>
            </a>
          </div>
        </section>

        <UnifiedOracleSection />

        <div className="section-divider my-16" />

        <ChoiceRouletteSection />

        <div className="section-divider my-16" />

        <PsychologyGuideSection />

        <div className="section-divider my-16" />

        <CreatorShowcaseSection />

        <div className="section-divider my-16" />

        <CreditsSection />
      </main>

      <footer className="relative z-10 border-t border-white/10 pt-8 mobile-footer-spacer text-center text-xs text-slate-500">
        <div className="layout-container">
          <p className="font-serif tracking-widest text-warmGold/80 mb-1">
            DECIDE ART · UNIFIED AI DECISION ORACLE
          </p>
          <p>
            통합 AI 카드 오라클 · 5초 선택지 룰렛 · 3단계 심리 가이드 · 오리지널 창작물 3점 ·{' '}
            <a
              href="#section-credits"
              className="text-slate-400 hover:text-warmGold underline underline-offset-4 transition-colors"
            >
              Credits &amp; 출처
            </a>
          </p>
        </div>
      </footer>

      {/* 휴대폰(600px 이하) 하단 고정 '구매하기' 버튼 */}
      <div className="mobile-fixed-buy-bar fixed bottom-0 left-0 right-0 z-40 px-4 py-1.5 bg-midnight/95 backdrop-blur-xl border-t border-warmGold/25">
        <button
          type="button"
          onClick={() => setIsPurchaseOpen(true)}
          className="w-full min-h-[44px] rounded-full bg-gradient-to-r from-warmGold via-amber-200 to-roseGold text-midnight font-bold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-warmGold/25 active:scale-[0.98] transition cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>구매하기</span>
        </button>
      </div>

      <PurchaseModal
        isOpen={isPurchaseOpen}
        onClose={() => setIsPurchaseOpen(false)}
      />
    </div>
  );
}
