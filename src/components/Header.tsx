import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#section-oracle', label: 'AI 오라클', hoverClass: 'hover:text-warmGold' },
    { href: '#section-roulette', label: '5초 룰렛', hoverClass: 'hover:text-cyanAurora' },
    { href: '#section-guide', label: '심리 가이드', hoverClass: 'hover:text-emeraldGlow' },
    { href: '#section-works', label: '창작물', hoverClass: 'hover:text-warmGold' },
    { href: '#section-credits', label: 'Credits', hoverClass: 'hover:text-roseGold' },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-midnight/85 backdrop-blur-xl">
      <div className="layout-container header-bar-inner">
        <a
          href="#"
          onClick={closeMenu}
          className="font-serif font-bold tracking-wider text-base sm:text-lg text-white whitespace-nowrap shrink-0 hover:text-warmGold transition-colors"
        >
          DECIDE ART
        </a>

        {/* 태블릿(601px+) / PC(1025px+): 한 줄 메뉴 */}
        <nav
          aria-label="주요 섹션 이동"
          className="nav-desktop-menu text-sm font-medium text-slate-300"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap shrink-0 transition-colors ${item.hoverClass}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#section-oracle"
          className="nav-desktop-cta px-4 py-2 rounded-full bg-gradient-to-r from-warmGold to-roseGold text-midnight text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 shadow-md shadow-warmGold/20 hover:brightness-105 transition"
        >
          카드 뽑기
        </a>

        {/* 휴대폰(600px 이하): 햄버거 메뉴 버튼 */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="nav-hamburger-btn rounded-xl text-slate-200 hover:text-warmGold hover:bg-white/5 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* 휴대폰(600px 이하): 햄버거 드롭다운 메뉴 */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="모바일 메뉴"
          className="nav-mobile-drawer border-t border-white/10 bg-midnight/95 backdrop-blur-xl px-4 py-3"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`min-h-[44px] flex items-center px-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/5 transition-colors ${item.hoverClass}`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#section-oracle"
              onClick={closeMenu}
              className="mt-2 min-h-[44px] flex items-center justify-center rounded-full bg-gradient-to-r from-warmGold to-roseGold text-midnight text-sm font-bold shadow-md shadow-warmGold/20"
            >
              카드 뽑기
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
