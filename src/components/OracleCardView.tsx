import type { MouseEvent } from 'react';
import type { OracleCard } from '../types/oracle';

export function UnifiedCardBack({ compact = false }: { compact?: boolean }) {
  return (
    <div className="w-full h-full p-2 sm:p-2.5 flex flex-col justify-between relative">
      <div className="w-full h-full border border-warmGold/55 rounded-xl flex flex-col items-center justify-between p-2.5 sm:p-3.5 relative overflow-hidden bg-gradient-to-b from-warmGold/[0.07] via-transparent to-roseGold/[0.07]">
        <span className="font-serif text-[8px] sm:text-[10px] tracking-[0.24em] text-warmGold/90">
          DECIDE ART
        </span>

        <svg
          className={`${compact ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-32 h-32'} text-warmGold my-1`}
          viewBox="0 0 140 140"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="70"
            cy="70"
            r="60"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="2.5 2.5"
          />
          <circle
            cx="70"
            cy="70"
            r="47"
            stroke="#F4A28C"
            strokeWidth="0.9"
            strokeOpacity="0.75"
          />
          <polygon
            points="70,12 75,34 97,39 75,44 70,66 65,44 43,39 65,34"
            fill="rgba(244,162,140,0.16)"
            stroke="#F4A28C"
            strokeWidth="1.2"
          />
          <path
            d="M34 86C34 65 50 51 70 51C90 51 106 65 106 86H34Z"
            fill="rgba(244,201,93,0.16)"
            stroke="#F4C95D"
            strokeWidth="1.4"
          />
          <circle cx="70" cy="46" r="4" fill="#F4C95D" />
          <line
            x1="26"
            y1="91"
            x2="114"
            y2="91"
            stroke="#F4C95D"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <polygon points="70,126 66,102 74,102" fill="#F4A28C" />
        </svg>

        <span className="font-serif text-[8px] sm:text-[9px] tracking-[0.2em] text-roseGold/85 uppercase">
          Unified Oracle
        </span>
      </div>
    </div>
  );
}

export function UnifiedCardFront({ card }: { card: OracleCard }) {
  const isFood = card.category === 'food';
  const borderClass = isFood ? 'border-warmGold/55' : 'border-roseGold/55';
  const headerColor = isFood ? 'text-warmGold' : 'text-roseGold';
  const gradBg = isFood
    ? 'from-warmGold/[0.07] to-transparent'
    : 'from-roseGold/[0.07] to-transparent';

  return (
    <div className="w-full h-full p-3 flex flex-col justify-between relative">
      <div
        className={`w-full h-full border ${borderClass} rounded-xl p-4 sm:p-5 flex flex-col items-center justify-between text-center relative bg-gradient-to-b ${gradBg}`}
      >
        <div
          className={`w-full flex items-center justify-between text-[11px] font-serif tracking-widest ${headerColor}`}
        >
          <span>{card.badgeLabel}</span>
          <span className="font-bold tabular-nums">{card.numeral}</span>
        </div>

        <div className="my-2 transform scale-95 sm:scale-105">{card.renderArtwork()}</div>

        <div>
          <p
            className={`font-serif text-xs sm:text-sm tracking-[0.14em] ${card.accentClass} font-bold uppercase`}
          >
            {card.enName}
          </p>
          <h4 className="text-xl sm:text-2xl font-bold text-white mt-0.5">{card.koName}</h4>
          <p className="text-[11px] text-slate-300/85 mt-2 pt-2 border-t border-white/10">
            {card.keywords}
          </p>
        </div>
      </div>
      <div className="holo-sheen" />
    </div>
  );
}

export function handleCardSheenMove(e: MouseEvent<HTMLElement>, applyTilt = false) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  el.style.setProperty('--mouse-x', `${(x / rect.width) * 100}%`);
  el.style.setProperty('--mouse-y', `${(y / rect.height) * 100}%`);
  if (applyTilt) {
    const rotY = (x / rect.width - 0.5) * 22;
    const rotX = (y / rect.height - 0.5) * -22;
    el.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
  }
}

export function resetCardTilt(e: MouseEvent<HTMLElement>) {
  e.currentTarget.style.transform = 'rotateX(0deg) rotateY(0deg)';
}
