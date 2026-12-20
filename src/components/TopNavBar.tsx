import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { UserProfile, WebPageId } from '../types/workout';
import { PushUpLogo } from './AbstractVisuals';

interface TopNavBarProps {
  activePage: WebPageId;
  user: UserProfile;
  onNavigate: (page: WebPageId, sectionId?: string) => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  activePage,
  user,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOverHero = activePage === 'home' && !scrolled;
  const displayName = user.name.trim() || 'Chiến Binh';

  const navLinks: { label: string; page: WebPageId; sectionId?: string }[] = [
    { label: 'Trang chủ', page: 'home', sectionId: 'hero-banner' },
    { label: 'Move Your Way', page: 'home', sectionId: 'move-your-way' },
    { label: 'Lộ trình', page: 'roadmaps' },
    { label: 'Nhật ký', page: 'history' },
  ];

  const handleLinkClick = (page: WebPageId, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-[1160px] z-40">
      <div
        className={`rounded-2xl border px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 transition-all duration-300 ${
          isOverHero
            ? 'bg-transparent border-[#BAB9C5]/45 backdrop-blur-sm'
            : 'bg-[#3F284A]/70 border-[#BAB9C5]/40 backdrop-blur-md shadow-editorial'
        }`}
      >
        {/* Brand: Logo hít đất không nền + Tên thương hiệu PUMP HUB in nghiêng ấn tượng */}
        <button
          type="button"
          onClick={() => handleLinkClick('home', 'hero-banner')}
          className="flex items-center gap-2.5 text-left shrink-0 group"
        >
          <PushUpLogo className="w-11 h-8 transition-transform group-hover:scale-105" />
          <span className="font-brand italic font-black text-2xl sm:text-[28px] leading-none tracking-wider uppercase text-white">
            PUMP HUB
          </span>
        </button>

        {/* Desktop Links */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((item) => {
            const isActive = activePage === item.page && !item.sectionId;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleLinkClick(item.page, item.sectionId)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold tracking-wide transition-colors ${
                  isActive
                    ? 'bg-[#7F50DE] text-white'
                    : 'text-[#BAB9C5] hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Chiến Binh chip + Mobile toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('profile')}
            className="hidden sm:flex h-9 px-3.5 rounded-xl bg-white/10 hover:bg-[#7F50DE] border border-[#BAB9C5]/35 text-white text-xs font-bold items-center transition-colors max-w-[140px] truncate"
          >
            {displayName}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Mở menu"
            className="lg:hidden w-9 h-9 rounded-xl bg-white/10 border border-[#BAB9C5]/35 text-white flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden mt-2 rounded-2xl bg-[#3F284A]/90 backdrop-blur-md border border-[#BAB9C5]/35 px-4 py-3 space-y-1.5 shadow-editorial">
          {navLinks.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleLinkClick(item.page, item.sectionId)}
              className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-bold text-[#BAB9C5] hover:bg-[#7F50DE] hover:text-white transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
