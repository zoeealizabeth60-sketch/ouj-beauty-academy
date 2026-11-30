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
      setScrolled(window.scrollY > 48);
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

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'px-4 pt-3 md:px-8 md:pt-3' : 'px-4 pt-4 md:px-10 md:pt-5'
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between gap-6 rounded-full border transition-all duration-300 ${
            scrolled
              ? 'max-w-[1160px] bg-white/88 px-5 py-2.5 shadow-[0_14px_40px_rgba(53,28,42,0.09)] backdrop-blur-xl border-[#F16B9B]/20'
              : 'max-w-[1320px] bg-white/70 px-6 py-3 shadow-[0_8px_30px_rgba(53,28,42,0.05)] backdrop-blur-md border-white/80'
          }`}
        >
          {/* Zone 1: Brand Wordmark (single clean element) */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="font-display text-2xl font-semibold tracking-[0.14em] text-[#351C2A] whitespace-nowrap shrink-0 transition-colors hover:text-[#D83F7D]"
            aria-label="OUJ Online Beautician Academy Home"
          >
            OUJ
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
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
                  className={`relative py-1 text-[13.5px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive
                      ? 'text-[#D83F7D]'
                      : 'text-[#351C2A]/80 hover:text-[#351C2A]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#D83F7D] transition-all duration-300 ${
                      isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleLinkClick('enroll')}
              className={`rounded-full px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white whitespace-nowrap shrink-0 transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'bg-[#D83F7D] shadow-[0_8px_22px_rgba(216,63,125,0.34)] hover:bg-[#351C2A]'
                  : 'bg-[#351C2A] hover:bg-[#D83F7D]'
              }`}
            >
              Enroll Now
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-[#351C2A]/15 bg-white/80 text-[#351C2A] transition-colors hover:bg-[#FCE7EF]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Editorial Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-400 ${
          mobileOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div
          className="absolute inset-0 bg-[#351C2A]/95 backdrop-blur-xl"
          onClick={() => setMobileOpen(false)}
        />
        <div className="relative flex h-full flex-col justify-between px-8 pt-28 pb-12 text-white">
          <div className="space-y-6">
            <p className="text-xs font-medium tracking-[0.22em] text-[#D4AD79] uppercase">
              OUJ — Online Beautician Academy
            </p>
            <nav className="flex flex-col space-y-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className="group flex items-baseline gap-4 border-b border-white/10 pb-3 transition-colors hover:border-[#F16B9B]"
                >
                  <span className="text-xs font-medium tabular-nums text-[#D4AD79]">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-2xl font-medium tracking-tight text-white group-hover:text-[#FCE7EF]">
                    {link.label}
                  </span>
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-5 pt-6">
            <button
              type="button"
              onClick={() => handleLinkClick('enroll')}
              className="w-full rounded-full bg-[#E84D8A] py-4 text-sm font-semibold tracking-wider text-white uppercase shadow-lg transition-colors hover:bg-[#F16B9B]"
            >
              Start Your Journey
            </button>
            <p className="text-center text-xs text-white/65">
              28 Structured Classes · Learn From Home · Certificate Eligibility
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
