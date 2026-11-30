import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  activeSection: string;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: "What You'll Learn" },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'portfolio', label: 'Our Work' },
  { id: 'faqs', label: 'FAQs' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header className="fixed top-2.5 sm:top-3.5 left-0 right-0 z-50 px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1160px] items-center justify-between gap-2 sm:gap-4 rounded-full border transition-all duration-300 px-3.5 sm:px-6 ${
            scrolled
              ? 'border-[#F3C5D8] bg-white/94 py-1.5 sm:py-2 shadow-[0_16px_44px_rgba(38,7,24,0.18)] backdrop-blur-xl'
              : 'border-white/25 bg-[#260718]/75 py-2 sm:py-2.5 shadow-[0_14px_38px_rgba(12,2,8,0.4)] backdrop-blur-xl'
          }`}
        >
          {/* Zone 1: Picture 3 Wide-Tracked Editorial Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className={`flex items-center gap-2 pl-1.5 sm:pl-2 font-display text-lg font-normal tracking-[0.22em] sm:tracking-[0.26em] whitespace-nowrap shrink-0 transition-colors sm:text-2xl ${
              scrolled
                ? 'text-[#260718] hover:text-[#E81B72]'
                : 'text-white hover:text-[#FF78B4]'
            }`}
            aria-label="OUJ Online Beautician Academy Home"
          >
            <span>OUJ</span>
          </a>

          {/* Zone 2: Clean single-line cylindrical pill links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-0.5 lg:gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`rounded-full px-1.5 py-1 text-[10.5px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all duration-200 min-[720px]:px-2.5 min-[720px]:py-1.5 min-[720px]:text-[12px] lg:px-3.5 lg:text-[13px] ${
                    scrolled
                      ? isActive
                        ? 'bg-[#FCE7F0] text-[#D81868] font-semibold'
                        : 'text-[#3F1D2E] hover:bg-[#FFF5F8] hover:text-[#D81868]'
                      : isActive
                      ? 'bg-[#F01E76] text-white font-semibold shadow-[0_6px_16px_rgba(240,30,118,0.4)]'
                      : 'text-white/85 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Promotional Hot-Pink Cylindrical CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('enroll')}
              className="rounded-full bg-gradient-to-r from-[#FF4797] to-[#E2176D] px-3 py-1.5 text-[10.5px] min-[720px]:px-4 min-[720px]:py-2 min-[720px]:text-xs lg:px-5 lg:py-2.5 lg:text-[12.5px] font-semibold tracking-wide text-white whitespace-nowrap shrink-0 shadow-[0_8px_22px_rgba(240,30,118,0.38)] transition-all duration-300 hover:brightness-110 cursor-pointer"
            >
              Enroll Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`md:hidden flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? 'border-[#F3D5E1] bg-[#FFF5F8] text-[#260718] hover:bg-[#FCE7EF]'
                  : 'border-white/25 bg-white/12 text-white hover:bg-white/20'
              }`}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Soft Rose Editorial Drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-all duration-400 ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#FFF5F8]/98 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pt-24 pb-10 text-[#260718] sm:px-8 sm:pt-28">
          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D81868] uppercase">
              OUJ — Online Beautician Academy
            </p>
            <nav className="flex flex-col space-y-3">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="group flex min-h-[48px] items-baseline gap-4 border-b border-[#F3D5E1] pb-3 transition-colors hover:border-[#F01E76]"
                >
                  <span className="text-xs font-semibold tabular-nums text-[#D81868]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-2xl font-medium tracking-tight text-[#260718] group-hover:text-[#D81868]">
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-4 pt-8">
            <button
              type="button"
              onClick={() => handleLinkClick('enroll')}
              className="w-full rounded-full bg-gradient-to-r from-[#FF4797] to-[#E2176D] py-4 text-sm font-semibold tracking-wider text-white uppercase shadow-lg transition-all hover:brightness-110"
            >
              Start Your Journey
            </button>
            <p className="text-center text-xs text-[#5E3B4D]">
              28 Structured Classes · Learn From Home · Certificate Eligibility
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
