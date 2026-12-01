import type { OracleCard } from '../types/oracle';

export const FOOD_CARDS: OracleCard[] = [
  {
    id: 'food-1',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'I',
    enName: 'SPICY TTEOKBOKKI',
    koName: '매콤달콤 떡볶이',
    keywords: '화끈한 매콤함 · 스트레스 해소 · 강렬한 에너지',
    accentClass: 'text-rose-400',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M22 66H98C96 86 80 96 60 96C40 96 24 86 22 66Z" fill="rgba(244,63,94,0.2)" stroke="#F4C95D" />
        <path d="M28 66C38 60 50 70 60 64C70 58 82 70 92 66" stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="36" y="48" width="22" height="9" rx="4.5" transform="rotate(-14 36 48)" fill="rgba(255,255,255,0.16)" stroke="#fda4af" />
        <rect x="60" y="44" width="24" height="9" rx="4.5" transform="rotate(12 60 44)" fill="rgba(255,255,255,0.16)" stroke="#fda4af" />
        <path d="M44 34C42 28 47 24 45 18M62 32C60 26 65 22 63 16M78 35C76 29 81 25 79 19" stroke="#F4C95D" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'food-2',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'II',
    enName: 'RICH TONKOTSU RAMEN',
    koName: '진한 돈코츠 라멘',
    keywords: '깊고 진한 온기 · 든든한 포만감 · 집중의 미학',
    accentClass: 'text-amber-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M24 62H96C94 84 78 96 60 96C42 96 26 84 24 62Z" fill="rgba(245,158,11,0.18)" stroke="#F4C95D" />
        <line x1="20" y1="36" x2="98" y2="28" stroke="#F4C95D" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="20" y1="42" x2="98" y2="36" stroke="#F4C95D" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M42 40V62M50 39V62M58 38V62" stroke="#fde68a" strokeLinecap="round" />
        <ellipse cx="74" cy="56" rx="10" ry="6" fill="rgba(251,191,36,0.28)" stroke="#fbbf24" />
        <circle cx="74" cy="56" r="3" fill="#f59e0b" />
      </svg>
    ),
  },
  {
    id: 'food-3',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'III',
    enName: 'GOLDEN CRISPY CHICKEN',
    koName: '바삭한 황금 치킨',
    keywords: '모두를 웃게 하는 정답 · 바삭한 축제 · 최고의 보상',
    accentClass: 'text-warmGold',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M44 52C44 38 56 30 68 34C80 38 84 52 76 64C70 72 58 72 50 66L36 80C33 83 28 81 30 77L44 52Z" fill="rgba(244,201,93,0.28)" stroke="#F4C95D" strokeWidth="1.8" />
        <circle cx="29" cy="82" r="4" stroke="#fde68a" />
        <path d="M84 26L86 32L92 34L86 36L84 42L82 36L76 34L82 32L84 26Z" fill="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'food-4',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'IV',
    enName: 'FRESH SALMON POKE',
    koName: '신선한 연어 포케',
    keywords: '산뜻한 밸런스 · 가벼운 리프레시 · 맑은 컨디션',
    accentClass: 'text-emerald-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M24 64H96C94 84 78 96 60 96C42 96 26 84 24 64Z" fill="rgba(52,211,153,0.16)" stroke="#F4C95D" />
        <path d="M34 62C36 48 48 44 56 54C48 62 40 64 34 62Z" fill="rgba(244,162,140,0.4)" stroke="#F4A28C" />
        <path d="M60 60C64 46 78 44 86 56C78 64 66 64 60 60Z" fill="rgba(52,211,153,0.3)" stroke="#34d399" />
        <circle cx="58" cy="44" r="6" fill="rgba(244,201,93,0.3)" stroke="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'food-5',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'V',
    enName: 'TRUFFLE CREAM PASTA',
    koName: '트러플 크림 파스타',
    keywords: '꾸덕한 풍미 · 우아한 기분 전환 · 진한 여운',
    accentClass: 'text-amber-100',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M22 68H98C94 86 78 94 60 94C42 94 26 86 22 68Z" fill="rgba(254,243,199,0.18)" stroke="#F4C95D" />
        <path d="M36 66C42 48 78 48 84 66" stroke="#fef3c7" strokeWidth="2" />
        <path d="M45 66C50 55 70 55 75 66" stroke="#fde68a" strokeWidth="1.8" />
        <circle cx="52" cy="52" r="3" fill="#F4C95D" />
        <circle cx="68" cy="50" r="2.5" fill="#F4A28C" />
        <line x1="60" y1="22" x2="60" y2="48" stroke="#F4C95D" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'food-6',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'VI',
    enName: 'SPICY KIMCHI STEW',
    koName: '얼큰한 김치찌개 정식',
    keywords: '속 뚫리는 칼칼함 · 든든한 집밥 온기 · 실패 없는 정석',
    accentClass: 'text-red-400',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <rect x="26" y="56" width="68" height="32" rx="12" fill="rgba(239,68,68,0.22)" stroke="#F4C95D" />
        <line x1="18" y1="62" x2="26" y2="62" stroke="#F4C95D" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="94" y1="62" x2="102" y2="62" stroke="#F4C95D" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M36 66C46 60 54 70 62 64C70 58 78 68 86 64" stroke="#f87171" strokeWidth="2" strokeLinecap="round" />
        <path d="M46 44C44 37 49 32 47 26M60 41C58 34 63 29 61 23M74 44C72 37 77 32 75 26" stroke="#F4C95D" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'food-7',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'VII',
    enName: 'JUICY CRAFT BURGER',
    koName: '육즙 가득 수제버거',
    keywords: '풍성한 한 입 · 즉각적인 행복 · 확실한 포만감',
    accentClass: 'text-amber-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M32 54C32 38 44 30 60 30C76 30 88 38 88 54H32Z" fill="rgba(244,201,93,0.28)" stroke="#F4C95D" />
        <path d="M28 60C36 57 44 63 52 60C60 57 68 63 76 60C84 57 88 61 92 60" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="30" y="65" width="60" height="9" rx="4.5" fill="rgba(244,162,140,0.35)" stroke="#F4A28C" />
        <path d="M33 78H87V84C87 88 83 91 79 91H41C37 91 33 88 33 84V78Z" fill="rgba(244,201,93,0.22)" stroke="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'food-8',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'VIII',
    enName: 'CROFFLE & CAFE LATTE',
    koName: '달콤바삭 크로플 & 라떼',
    keywords: '고소한 버터향 · 달콤한 브레이크 · 여유로운 티타임',
    accentClass: 'text-amber-200',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <ellipse cx="48" cy="72" rx="24" ry="13" fill="rgba(244,201,93,0.24)" stroke="#F4C95D" />
        <line x1="36" y1="66" x2="54" y2="79" stroke="#fde68a" />
        <line x1="44" y1="62" x2="62" y2="75" stroke="#fde68a" />
        <path d="M72 48H94V68C94 76 89 82 83 82C77 82 72 76 72 68V48Z" fill="rgba(244,162,140,0.22)" stroke="#F4A28C" />
        <path d="M94 54H99C102 54 104 57 104 60C104 63 102 66 99 66H94" stroke="#F4A28C" />
      </svg>
    ),
  },
  {
    id: 'food-9',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'IX',
    enName: 'CHARCOAL SPICY PORK',
    koName: '불향 가득 직화 제육',
    keywords: '강렬한 불향 · 묵직한 한 방 · 활력 100% 충전',
    accentClass: 'text-orange-400',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <ellipse cx="60" cy="72" rx="42" ry="20" fill="rgba(251,146,60,0.16)" stroke="#F4C95D" />
        <path d="M44 64C44 52 52 46 56 36C62 44 68 48 66 64C62 68 48 68 44 64Z" fill="rgba(244,63,94,0.3)" stroke="#fb923c" />
        <path d="M64 66C66 56 72 52 75 44C80 50 82 56 78 66" stroke="#fbbf24" strokeLinecap="round" />
        <path d="M38 34L40 39L45 41L40 43L38 48L36 43L31 41L36 39L38 34Z" fill="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'food-10',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'X',
    enName: 'SOBA & SUSHI SET',
    koName: '담백한 메밀소바 & 초밥',
    keywords: '깔끔한 정갈함 · 산뜻한 목넘김 · 감각적인 한 끼',
    accentClass: 'text-sky-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <rect x="24" y="64" width="42" height="22" rx="6" fill="rgba(56,189,248,0.16)" stroke="#F4C95D" />
        <path d="M32 64C36 52 54 52 58 64" stroke="#93c5fd" strokeWidth="1.8" />
        <rect x="72" y="68" width="24" height="12" rx="5" fill="rgba(255,255,255,0.18)" stroke="#F4C95D" />
        <path d="M70 67C74 61 94 61 98 67" stroke="#F4A28C" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'food-11',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'XI',
    enName: 'SAVORY SPICY MALATANG',
    koName: '고소한 마라탕',
    keywords: '다채로운 커스텀 · 중독적인 얼얼함 · 개성 만점 선택',
    accentClass: 'text-rose-400',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M24 62H96C94 84 78 96 60 96C42 96 26 84 24 62Z" fill="rgba(225,29,72,0.22)" stroke="#F4C95D" />
        <circle cx="44" cy="54" r="5" fill="rgba(251,113,133,0.4)" stroke="#fda4af" />
        <circle cx="60" cy="50" r="6" fill="rgba(52,211,153,0.3)" stroke="#6ee7b7" />
        <circle cx="76" cy="54" r="5" fill="rgba(251,191,36,0.35)" stroke="#fde047" />
        <path d="M52 34C50 28 55 24 53 18M68 34C66 28 71 24 69 18" stroke="#F4A28C" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'food-12',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'XII',
    enName: 'WARM BEEF PHO',
    koName: '따뜻한 쌀국수',
    keywords: '부드러운 위안 · 속 편한 따뜻함 · 차분한 힐링',
    accentClass: 'text-teal-200',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M24 62H96C94 84 78 96 60 96C42 96 26 84 24 62Z" fill="rgba(45,212,191,0.14)" stroke="#F4C95D" />
        <path d="M36 58C44 50 54 62 62 54C70 46 78 60 86 54" stroke="#99f6e4" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M46 38C44 32 49 27 47 21M60 35C58 29 63 24 61 18M74 38C72 32 77 27 75 21" stroke="#F4C95D" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'food-13',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'XIII',
    enName: 'WAFFLE & GELATO',
    koName: '바삭달콤 와플 & 젤라또',
    keywords: '달콤한 기분 전환 · 설레는 디저트 · 작은 사치',
    accentClass: 'text-roseGold',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <polygon points="30,84 90,84 78,60 42,60" fill="rgba(244,201,93,0.24)" stroke="#F4C95D" />
        <line x1="50" y1="60" x2="45" y2="84" stroke="#fde68a" />
        <line x1="60" y1="60" x2="60" y2="84" stroke="#fde68a" />
        <line x1="70" y1="60" x2="75" y2="84" stroke="#fde68a" />
        <path d="M46 60C46 47 52 38 60 38C68 38 74 47 74 60H46Z" fill="rgba(244,162,140,0.32)" stroke="#F4A28C" />
        <circle cx="60" cy="33" r="4" fill="#fb7185" />
      </svg>
    ),
  },
  {
    id: 'food-14',
    category: 'food',
    badgeLabel: 'FOOD ORACLE',
    numeral: 'XIV',
    enName: 'RICH MATCHA TIRAMISU',
    koName: '진한 말차 티라미수',
    keywords: '쌉싸름한 깊이 · 감성적인 휴식 · 여운 있는 달콤함',
    accentClass: 'text-emerald-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <rect x="30" y="48" width="60" height="36" rx="8" fill="rgba(16,185,129,0.2)" stroke="#F4C95D" />
        <line x1="30" y1="60" x2="90" y2="60" stroke="#6ee7b7" strokeWidth="2" />
        <line x1="30" y1="72" x2="90" y2="72" stroke="#fde68a" strokeWidth="1.6" />
        <path d="M48 38C52 32 60 32 60 40C60 32 68 32 72 38" stroke="#34d399" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

export const LIFE_CARDS: OracleCard[] = [
  {
    id: 'life-1',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'I',
    enName: 'SERENE MOONLIGHT REST',
    koName: '고요한 달빛 휴식',
    keywords: '충분한 쉼표 · 내면의 충전 · 무리하지 않는 밤',
    accentClass: 'text-indigo-200',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M68 28C50 32 40 50 44 68C48 86 66 96 84 92C72 86 64 74 64 60C64 46 72 34 84 28C79 27 73 27 68 28Z" fill="rgba(167,139,250,0.25)" stroke="#F4C95D" />
        <circle cx="40" cy="36" r="2.5" fill="#F4A28C" />
        <circle cx="86" cy="48" r="2" fill="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'life-2',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'II',
    enName: 'LIGHTHEARTED FOOTSTEPS',
    koName: '경쾌한 발걸음',
    keywords: '가벼운 외출 · 기분 좋은 움직임 · 바람 쐬기',
    accentClass: 'text-emerald-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M26 78C44 64 64 64 94 42" stroke="#34D399" strokeWidth="2" strokeLinecap="round" />
        <polyline points="74,40 94,42 90,62" stroke="#F4C95D" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="42" cy="54" r="7" fill="rgba(52,211,153,0.22)" stroke="#34D399" />
        <circle cx="64" cy="44" r="5" fill="rgba(244,201,93,0.25)" stroke="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'life-3',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'III',
    enName: 'GOLDEN INTUITION',
    koName: '황금빛 직관',
    keywords: '첫 느낌 신뢰 · 과감한 선택 · 지금이 타이밍',
    accentClass: 'text-warmGold',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <circle cx="60" cy="60" r="30" stroke="#F4C95D" strokeDasharray="3 3" />
        <polygon points="60,20 68,52 100,60 68,68 60,100 52,68 20,60 52,52" fill="rgba(244,201,93,0.24)" stroke="#F4C95D" />
        <circle cx="60" cy="60" r="6" fill="#F4A28C" />
      </svg>
    ),
  },
  {
    id: 'life-4',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'IV',
    enName: 'BLADE OF DECISIVE CLARITY',
    koName: '단호한 정리의 칼',
    keywords: '불필요한 고민 컷 · 비움의 미학 · 깔끔한 보류',
    accentClass: 'text-cyanAurora',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <line x1="60" y1="20" x2="60" y2="86" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="42" y1="74" x2="78" y2="74" stroke="#F4C95D" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="60" cy="94" r="4" fill="#F4C95D" />
        <path d="M36 44L84 44" stroke="rgba(244,162,140,0.6)" strokeDasharray="3 3" />
      </svg>
    ),
  },
  {
    id: 'life-5',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'V',
    enName: 'FLUTTERING LITTLE LUXURY',
    koName: '설레는 작은 사치',
    keywords: '나를 위한 선물 · 기분 좋은 소비 · 확실한 만족',
    accentClass: 'text-roseGold',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <rect x="32" y="50" width="56" height="42" rx="6" fill="rgba(244,201,93,0.18)" stroke="#F4C95D" />
        <line x1="60" y1="50" x2="60" y2="92" stroke="#F4A28C" strokeWidth="2" />
        <line x1="32" y1="68" x2="88" y2="68" stroke="#F4A28C" strokeWidth="2" />
        <path d="M60 50C50 40 42 42 46 50M60 50C70 40 78 42 74 50" stroke="#F4C95D" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    id: 'life-6',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'VI',
    enName: 'TABLE OF WARM DIALOGUE',
    koName: '따뜻한 대화의 테이블',
    keywords: '함께하는 즐거움 · 진심 어린 소통 · 기분 좋은 만남',
    accentClass: 'text-roseGold',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <circle cx="48" cy="58" r="22" fill="rgba(244,162,140,0.2)" stroke="#F4A28C" />
        <circle cx="72" cy="58" r="22" fill="rgba(244,201,93,0.2)" stroke="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'life-7',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'VII',
    enName: 'FLAME OF DEEP FOCUS',
    koName: '집중의 불꽃',
    keywords: '지금 당장 착수 · 미루기 종료 · 압축적인 몰입',
    accentClass: 'text-amber-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M60 24C74 42 84 54 84 70C84 84 73 94 60 94C47 94 36 84 36 70C36 58 44 48 50 42C50 50 56 54 60 50C62 42 60 32 60 24Z" fill="rgba(244,162,140,0.28)" stroke="#F4A28C" />
        <circle cx="60" cy="74" r="8" fill="rgba(244,201,93,0.4)" stroke="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'life-8',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'VIII',
    enName: 'EASE ABOVE THE CLOUDS',
    koName: '구름 위의 여유',
    keywords: '느슨한 템포 · 마음의 여백 · 하루쯤 천천히',
    accentClass: 'text-sky-200',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <path d="M34 74H86C93 74 98 69 98 62C98 56 93 51 87 51C85 41 76 34 65 34C55 34 46 40 44 49C37 50 32 56 32 63C32 69 33 74 34 74Z" fill="rgba(56,189,248,0.18)" stroke="#38BDF8" />
        <circle cx="76" cy="34" r="6" fill="rgba(244,201,93,0.35)" stroke="#F4C95D" />
      </svg>
    ),
  },
  {
    id: 'life-9',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'IX',
    enName: 'WINDOW OF NEW INSPIRATION',
    koName: '새로운 영감의 창',
    keywords: '시선 전환 · 색다른 관점 · 창의적인 리프레시',
    accentClass: 'text-emeraldGlow',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <rect x="34" y="28" width="52" height="64" rx="26" fill="rgba(52,211,153,0.14)" stroke="#F4C95D" />
        <line x1="60" y1="28" x2="60" y2="92" stroke="#F4C95D" />
        <line x1="34" y1="62" x2="86" y2="62" stroke="#F4C95D" />
        <path d="M60 40L62 46L68 48L62 50L60 56L58 50L52 48L58 46L60 40Z" fill="#34D399" />
      </svg>
    ),
  },
  {
    id: 'life-10',
    category: 'life',
    badgeLabel: 'LIFE ORACLE',
    numeral: 'X',
    enName: 'UNFAMILIAR ALLEY ADVENTURE',
    koName: '낯선 골목의 모험',
    keywords: '안 가본 곳 탐험 · 호기심 따르기 · 뜻밖의 발견',
    accentClass: 'text-violet-300',
    renderArtwork: () => (
      <svg className="w-28 h-28 mx-auto" viewBox="0 0 120 120" fill="none" strokeWidth="1.7">
        <polygon points="60,22 70,50 98,60 70,70 60,98 50,70 22,60 50,50" fill="rgba(167,139,250,0.22)" stroke="#A78BFA" />
        <circle cx="60" cy="60" r="6" fill="#F4C95D" />
      </svg>
    ),
  },
];

export const ALL_UNIFIED_CARDS: OracleCard[] = [...FOOD_CARDS, ...LIFE_CARDS];
