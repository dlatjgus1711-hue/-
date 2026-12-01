import { useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag, X } from 'lucide-react';

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DECK_OPTIONS = [
  {
    id: 'full-edition',
    name: 'DECIDE ART 24종 통합 오라클 덱',
    desc: '미식 카드 14종 + 일상·무드 카드 10종 + 가이드북',
    price: '29,000원',
  },
  {
    id: 'digital-pass',
    name: '통합 AI 오라클 프리미엄 패스',
    desc: '무제한 멀티모달 사진 분석 + 커스텀 덱 저장',
    price: '9,900원',
  },
];

export function PurchaseModal({ isOpen, onClose }: PurchaseModalProps) {
  const [selectedId, setSelectedId] = useState(DECK_OPTIONS[0].id);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectedOption =
    DECK_OPTIONS.find((item) => item.id === selectedId) ?? DECK_OPTIONS[0];

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="purchase-modal-title"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-md glass-panel rounded-3xl p-6 border border-warmGold/40 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2 text-warmGold">
            <ShoppingBag className="w-5 h-5" />
            <h2 id="purchase-modal-title" className="text-lg font-bold text-white">
              DECIDE ART 구매하기
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="구매 창 닫기"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-emeraldGlow mx-auto" />
            <div>
              <p className="text-base font-bold text-white mb-1">
                선택하신 구성이 장바구니에 담겼습니다
              </p>
              <p className="text-xs text-slate-300">
                {selectedOption.name} · {selectedOption.price}
              </p>
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="w-full min-h-[48px] rounded-full bg-gradient-to-r from-warmGold to-roseGold text-midnight font-bold text-sm cursor-pointer"
            >
              계속 둘러보기
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-2.5">
              {DECK_OPTIONS.map((option) => {
                const isSelected = option.id === selectedId;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedId(option.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-2xl border transition cursor-pointer ${
                      isSelected
                        ? 'bg-warmGold/15 border-warmGold text-white'
                        : 'bg-midnight/75 border-white/10 text-slate-300 hover:border-warmGold/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-bold">{option.name}</span>
                      <span className="text-sm font-bold text-warmGold tabular-nums shrink-0">
                        {option.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400">{option.desc}</p>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSubmitted(true)}
              className="w-full min-h-[48px] rounded-full bg-gradient-to-r from-warmGold via-amber-200 to-roseGold text-midnight font-bold text-sm shadow-lg shadow-warmGold/25 hover:brightness-105 active:scale-[0.98] transition cursor-pointer"
            >
              {selectedOption.price} 구매하기
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
