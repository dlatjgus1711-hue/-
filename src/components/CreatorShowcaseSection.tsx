import { useState } from 'react';
import { FOOD_CARDS, LIFE_CARDS } from '../data/oracleCards';
import {
  UnifiedCardBack,
  UnifiedCardFront,
  handleCardSheenMove,
} from './OracleCardView';

interface ShowcaseWork {
  id: string;
  number: string;
  title: string;
  medium: string;
  caption: string;
  accentClass: string;
  kind: 'back' | 'food' | 'life';
}

const SHOWCASE_WORKS: ShowcaseWork[] = [
  {
    id: 'work-01',
    number: '01',
    title: '통합 오라클 카드 뒷면',
    medium: '직접 제작 SVG 벡터 · 아르누보 문양',
    caption:
      '미식을 상징하는 황금 클로슈(음식 덮개)와 일상의 방향을 뜻하는 천체 나침반을 하나의 대칭 문양으로 결합했습니다.',
    accentClass: 'text-warmGold',
    kind: 'back',
  },
  {
    id: 'work-02',
    number: '02',
    title: '미식 카드 III · 바삭한 황금 치킨',
    medium: '직접 제작 SVG 일러스트 · 미식 14종 대표작',
    caption:
      '딥 미드나잇 네이비 배경 위에 웜 골드 선화와 별빛 하이라이트를 얹어 식욕과 축제의 에너지를 표현했습니다.',
    accentClass: 'text-warmGold',
    kind: 'food',
  },
  {
    id: 'work-03',
    number: '03',
    title: '일상 카드 III · 황금빛 직관',
    medium: '직접 제작 SVG 일러스트 · 일상 10종 대표작',
    caption:
      '망설임의 순간 첫 느낌을 믿도록 이끄는 팔각별 나침반과 로즈 골드 포인트를 미니멀한 기하선으로 구성했습니다.',
    accentClass: 'text-roseGold',
    kind: 'life',
  },
];

const FEATURED_FOOD_CARD = FOOD_CARDS[2];
const FEATURED_LIFE_CARD = LIFE_CARDS[2];

export function CreatorShowcaseSection() {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="section-works" className="scroll-mt-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <p className="font-serif text-xs tracking-[0.22em] text-warmGold uppercase mb-2">
            Original Works · 3 Selected Creations
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            직접 만든 창작물 3점
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-400">
          DECIDE ART를 위해 직접 설계·드로잉한 오라클 카드 아트워크 (클릭해 앞·뒷면 확인)
        </p>
      </div>

      <div className="features-responsive-grid">
        {SHOWCASE_WORKS.map((work) => {
          const isBackOnly = work.kind === 'back';
          const isFlipped = Boolean(flippedMap[work.id]);
          const cardObj = work.kind === 'food' ? FEATURED_FOOD_CARD : FEATURED_LIFE_CARD;

          return (
            <article
              key={work.id}
              className="glass-panel rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-warmGold/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-5">
                  <span className={`font-serif tracking-widest tabular-nums ${work.accentClass}`}>
                    WORK {work.number}
                  </span>
                  <span className="text-slate-400">{work.medium}</span>
                </div>

                {/* 카드 아트워크 실물 프리뷰 */}
                <div className="flex justify-center mb-6">
                  <div className="w-48 h-72 [perspective:1200px]">
                    {isBackOnly ? (
                      <div
                        onMouseMove={(e) => handleCardSheenMove(e, false)}
                        className="oracle-card-inner w-full h-full rounded-[1.15rem]"
                      >
                        <div className="card-face card-back-unified">
                          <UnifiedCardBack />
                          <div className="holo-sheen" />
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleFlip(work.id)}
                        onMouseMove={(e) => handleCardSheenMove(e, false)}
                        aria-label={`${work.title} 카드 앞·뒷면 전환`}
                        className={`oracle-card-inner w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-warmGold rounded-[1.15rem] ${
                          isFlipped ? '' : 'is-flipped'
                        }`}
                      >
                        <div className="card-face card-back-unified">
                          <UnifiedCardBack />
                        </div>
                        <div
                          className={`card-face ${
                            work.kind === 'food' ? 'card-front-food' : 'card-front-life'
                          }`}
                        >
                          <UnifiedCardFront card={cardObj} />
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{work.title}</h3>
                <p className="text-sm text-slate-300/85 leading-relaxed break-keep">
                  {work.caption}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
                <span>제작 형태</span>
                <span className="text-slate-200">
                  {isBackOnly ? '오리지널 SVG 카드 백' : '클릭하여 뒷면과 비교'}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
