import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Eye,
  Heart,
  Home,
  Palette,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { ASSETS } from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreCurriculum: () => void;
  onStartJourney: () => void;
}

const HERO_SKILL_STRIP = [
  { label: 'Skincare & Prep', icon: <Sparkles className="h-5 w-5" /> },
  { label: 'Base & Color', icon: <Palette className="h-5 w-5" /> },
  { label: 'Bridal & Glam', icon: <Heart className="h-5 w-5" /> },
  { label: 'Eyes & Brows', icon: <Eye className="h-5 w-5" /> },
  { label: 'Hygiene & Kit', icon: <ShieldCheck className="h-5 w-5" /> },
  { label: 'Home Studio', icon: <Briefcase className="h-5 w-5" /> },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCurriculum,
  onStartJourney,
}) => {
  const heroRootRef = useRef<HTMLElement>(null);
  const artistRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);
  const noteCardRef = useRef<HTMLDivElement>(null);
  const floatingBrushRef = useRef<HTMLDivElement>(null);
  const floatingCosmeticRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = heroRootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .from(haloRef.current, {
            scale: 0.88,
            opacity: 0,
            duration: 0.95,
          })
          .from(
            artistRef.current,
            {
              y: 36,
              opacity: 0,
              duration: 0.95,
            },
            '-=0.68'
          )
          .from(
            '.hero-mask-line',
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.78,
              stagger: 0.1,
            },
            '-=0.72'
          )
          .from(
            '.hero-stagger-fade',
            {
              y: 20,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
            },
            '-=0.45'
          )
          .from(
            [noteCardRef.current, floatingBrushRef.current, floatingCosmeticRef.current],
            {
              scale: 0.84,
              y: 26,
              opacity: 0,
              duration: 0.8,
              stagger: 0.1,
              ease: 'back.out(1.2)',
            },
            '-=0.55'
          )
          .from(
            '.hero-strip-item',
            {
              y: 20,
              opacity: 0,
              duration: 0.6,
              stagger: 0.06,
            },
            '-=0.45'
          );

        // Gentle ambient motion
        gsap.to(noteCardRef.current, {
          y: -6,
          rotation: 1.2,
          duration: 3.8,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        gsap.to(floatingCosmeticRef.current, {
          y: 8,
          rotation: -2,
          duration: 4.1,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Scroll-controlled storytelling parallax (active on tablet & desktop)
        if (window.innerWidth >= 600) {
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.1,
            },
          });

          scrollTl
            .to(haloRef.current, { scale: 1.1, y: 36, ease: 'none' }, 0)
            .to(artistRef.current, { y: 30, scale: 1.03, ease: 'none' }, 0)
            .to(floatingBrushRef.current, { x: -34, y: 60, rotation: -8, ease: 'none' }, 0)
            .to(floatingCosmeticRef.current, { x: 28, y: 74, rotation: 8, ease: 'none' }, 0)
            .to(noteCardRef.current, { y: -32, rotation: 5, ease: 'none' }, 0);
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const scrollToSkills = () => {
    const el = document.getElementById('skills');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const tickerText =
    'Beauty Education  ✦  Makeup Artistry  ✦  Skin Preparation  ✦  Bridal Makeup  ✦  Professional Beauty  ✦  ';

  return (
    <section id="home" ref={heroRootRef} className="relative overflow-hidden">
      {/* UPPER CINEMATIC STAGE (Picture 2 Dark Plum + Luminous Hot-Pink Studio Spotlight) */}
      <div className="relative bg-gradient-to-br from-[#2B0719] via-[#1C0411] to-[#11020A] pt-24 pb-16 text-white sm:pt-28 sm:pb-20 md:pt-32 md:pb-24">
        {/* Subtle Radial Clock/Compass Watermark Lines (Picture 2 Signature Detail) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-[22%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#F01E76]/12 sm:h-[540px] sm:w-[540px]"
        >
          <div className="absolute inset-6 rounded-full border border-dashed border-[#F01E76]/14 sm:inset-8" />
          <div className="absolute inset-14 rounded-full border border-[#F01E76]/10 sm:inset-20" />
        </div>

        {/* Vibrant Magenta Studio Spotlight Behind Portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-[6%] h-[340px] w-[340px] rounded-full bg-gradient-to-br from-[#FF4C9B]/35 via-[#E81B72]/28 to-transparent blur-[80px] sm:h-[520px] sm:w-[520px] sm:blur-[90px]"
        />

        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          {/* Picture 1 Top Metadata Strip */}
          <div className="hero-stagger-fade mb-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-white/10 pb-3.5 text-[10.5px] font-semibold tracking-[0.16em] text-white/75 uppercase sm:mb-6 sm:gap-x-8 sm:pb-4 sm:text-[11px] sm:tracking-[0.2em]">
            <span>28 Structured Classes</span>
            <span className="text-[#FF5DA3]">·</span>
            <span>Online From Home</span>
            <span className="hidden text-[#FF5DA3] sm:inline">·</span>
            <span className="hidden sm:inline">OUJ — Online Beautician Academy</span>
          </div>

          <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-4 lg:gap-8">
            {/* LEFT COLUMN: Picture 3 Serif + Picture 2 Hot-Pink Promotional Accent + CTAs */}
            <div className="relative z-20 md:col-span-6">
              <div className="hero-stagger-fade mb-2.5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#FFB6D4] uppercase sm:mb-3 sm:text-xs sm:tracking-[0.26em]">
                <span>Online Beautician Course</span>
              </div>

              <h1 className="font-display text-[clamp(1.85rem,4.1vw,4.65rem)] leading-[1.04] font-semibold tracking-[-0.015em] text-white">
                <span className="block overflow-hidden">
                  <span className="hero-mask-line block">Turn Your Love</span>
                </span>
                <span className="block overflow-hidden">
                  <span className="hero-mask-line block italic text-[#FF3C91]">
                    For Beauty Into Art
                  </span>
                </span>
              </h1>

              <p className="hero-stagger-fade mt-4 max-w-lg text-[15px] leading-[1.68] text-white/82 sm:mt-5 md:text-[0.95rem] lg:text-[17px]">
                Discover the art of professional beauty and makeup through
                structured online learning, practical techniques, and
                expert-guided lessons — all from the comfort of your home.
              </p>

              {/* High-Converting Promotional CTAs (Picture 2 Hot-Pink + Picture 3 Ivory Cream) */}
              <div className="hero-stagger-fade mt-7 flex flex-col items-stretch gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center md:flex-nowrap md:gap-2 lg:gap-4">
                <button
                  type="button"
                  onClick={onExploreCurriculum}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF4797] to-[#E2176D] px-6 py-3.5 text-xs font-bold tracking-wide text-white uppercase shadow-[0_16px_38px_rgba(240,30,118,0.45)] transition-all duration-300 hover:brightness-110 hover:scale-[1.01] sm:w-auto md:px-3.5 md:py-2.5 md:text-[0.68rem] lg:gap-2.5 lg:px-8 lg:py-4 lg:text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Explore the Course</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 lg:h-4 lg:w-4" />
                </button>

                <button
                  type="button"
                  onClick={onStartJourney}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3.5 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#FF5DA3] hover:bg-white/18 sm:w-auto md:px-3.5 md:py-2.5 md:text-[0.68rem] lg:px-7 lg:py-4 lg:text-sm cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Start Your Journey</span>
                </button>
              </div>
            </div>

            {/* RIGHT COLUMN: Picture 1 Luminous Pink Spotlight Arch + Makeup Artist + Floating Artist Nameplate Card */}
            <div className="relative flex flex-col items-center justify-end md:col-span-6 md:h-[24rem] lg:h-[500px]">
              <div className="relative flex w-full items-end justify-center">
                {/* Luminous Pink Spotlight Circle (Picture 1 + Picture 2 Fusion) */}
                <div
                  ref={haloRef}
                  aria-hidden="true"
                  className="absolute bottom-0 left-1/2 h-[260px] w-[260px] -translate-x-1/2 overflow-hidden rounded-full bg-gradient-to-br from-[#FF6CB0] via-[#EE287C] to-[#980F4D] shadow-[0_0_90px_rgba(240,30,118,0.45)] md:h-[20rem] md:w-[20rem] lg:h-[450px] lg:w-[450px]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.28),transparent_60%)]" />
                </div>

                {/* Floating Cosmetic Accent Top-Left */}
                <div
                  ref={floatingBrushRef}
                  className="pointer-events-none absolute top-4 left-0 z-30 hidden md:block md:top-2 md:-left-2 md:origin-top-left md:scale-[0.75] min-[768px]:scale-[0.85] lg:top-8 lg:left-4 lg:scale-100"
                >
                  <div className="flex items-center gap-2.5 rounded-2xl border border-white/25 bg-[#2A091B]/80 p-2 pr-3 text-white shadow-[0_18px_38px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:gap-3 lg:p-2.5 lg:pr-4">
                    <img
                      src={ASSETS.luxuryCosmeticsPink}
                      alt=""
                      className="h-10 w-10 rounded-xl object-cover lg:h-12 lg:w-12"
                    />
                    <div className="text-left">
                      <p className="text-[10.5px] font-bold tracking-wider text-[#FF66A8] uppercase lg:text-[11px]">
                        6 Modules
                      </p>
                      <p className="text-[11px] font-semibold text-white lg:text-xs">
                        Step-by-Step
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating Highlight Top-Right */}
                <div
                  ref={floatingCosmeticRef}
                  className="pointer-events-none absolute top-10 right-0 z-30 hidden md:block md:top-6 md:-right-2 md:origin-top-right md:scale-[0.75] min-[768px]:scale-[0.85] lg:top-14 lg:right-0 lg:scale-100"
                >
                  <div className="flex items-center gap-2 rounded-2xl border border-white/25 bg-[#2A091B]/80 px-3 py-2 text-white shadow-[0_18px_38px_rgba(0,0,0,0.4)] backdrop-blur-xl lg:gap-2.5 lg:px-4 lg:py-2.5">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5DA3] to-[#E2176D] text-white lg:h-7 lg:w-7">
                      <Sparkles className="h-3.5 w-3.5" />
                    </span>
                    <div className="text-left">
                      <p className="text-[11px] font-bold tabular-nums text-white lg:text-xs">
                        PKR 14,999
                      </p>
                      <p className="text-[10px] text-white/75 lg:text-[10.5px]">
                        Complete Course
                      </p>
                    </div>
                  </div>
                </div>

                {/* Makeup Artist Cutout */}
                <div
                  ref={artistRef}
                  className="relative z-20 flex max-w-[280px] items-end justify-center md:max-w-[20.5rem] lg:max-w-[430px]"
                >
                  <img
                    src={ASSETS.makeupArtistPng}
                    alt="Confident OUJ makeup artist holding rose-gold makeup brushes"
                    className="h-auto max-h-[340px] w-full object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)] md:max-h-[24rem] lg:max-h-[505px]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Picture 1 Signature Floating White Artist Nameplate Card */}
                <div
                  ref={noteCardRef}
                  className="relative z-30 hidden md:block md:absolute md:-right-1 md:bottom-2 md:origin-bottom-right md:scale-[0.75] min-[768px]:scale-[0.86] lg:right-2 lg:bottom-6 lg:scale-100"
                >
                  <div className="w-48 rounded-2xl border border-[#F4DCE6] bg-white p-3.5 text-left text-[#260718] shadow-[0_22px_50px_rgba(0,0,0,0.35)] lg:w-56 lg:p-4">
                    <p className="font-display text-xs font-semibold text-[#260718] lg:text-sm">
                      OUJ Beauty Academy
                    </p>
                    <p className="text-[10.5px] font-semibold tracking-wider text-[#E2176D] lg:text-[11px]">
                      @oujacademy
                    </p>
                    <p className="mt-1.5 text-[11px] leading-snug text-[#5E3B4D] lg:mt-2 lg:text-xs">
                      Structured online beauty training from skin prep to bridal
                      artistry.
                    </p>
                  </div>
                </div>
              </div>

              {/* Compact Mobile Summary Row (< md) */}
              <div className="mt-4 grid w-full grid-cols-2 gap-2.5 md:hidden">
                <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
                  <p className="text-[10px] font-bold tracking-wider text-[#FF78B4] uppercase">
                    6 Modules
                  </p>
                  <p className="text-xs font-semibold text-white">
                    28 Guided Classes
                  </p>
                </div>
                <div className="rounded-xl border border-white/15 bg-white/10 px-3.5 py-2.5 backdrop-blur-md">
                  <p className="text-[10px] font-bold tracking-wider text-[#FF78B4] uppercase">
                    Program Fee
                  </p>
                  <p className="text-xs font-semibold tabular-nums text-white">
                    PKR 14,999
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER VIBRANT HOT-PINK PROMOTIONAL BAND WITH PICTURE 2 SEAM-STRADDLING GLASS BAR */}
      <div className="relative z-30 bg-gradient-to-b from-[#F01E76] via-[#E81B72] to-[#D91568] pt-4 pb-10 text-white sm:pt-0">
        <div className="mx-auto max-w-[1220px] px-4 sm:px-8 lg:px-12">
          {/* Seam-Straddling Frosted Glass 3-Pillar Trust Bar (Picture 2 Signature Element!) */}
          <div className="relative -mt-10 rounded-2xl border border-white/25 bg-[#3A0C24]/65 p-5 shadow-[0_24px_60px_rgba(16,2,9,0.45)] backdrop-blur-xl sm:-mt-12 sm:p-6 lg:p-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-6 lg:gap-8">
              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F01E76] text-white shadow-[0_8px_18px_rgba(240,30,118,0.4)]">
                  <BookOpen className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                    28 Structured Classes
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">
                    Six progressive modules taking you step-by-step from skin
                    prep to full bridal artistry.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F01E76] text-white shadow-[0_8px_18px_rgba(240,30,118,0.4)]">
                  <Home className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                    Learn From Home
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">
                    Practical online classes paced comfortably around your home
                    and personal routine.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F01E76] text-white shadow-[0_8px_18px_rgba(240,30,118,0.4)]">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-xs font-bold tracking-[0.16em] text-white uppercase">
                    Certificate Eligibility
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/85">
                    Eligible for an OUJ completion certificate upon fulfilling
                    all course requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Picture 1 Crisp White Floating 6-Icon Skill Strip on Pink */}
          <div className="mt-6 rounded-[22px] bg-white px-3 py-4 text-[#260718] shadow-[0_20px_50px_rgba(70,5,32,0.22)] sm:mt-8 sm:rounded-[26px] sm:px-6 sm:py-5 lg:px-8">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6 md:gap-1.5 lg:gap-4">
              {HERO_SKILL_STRIP.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={scrollToSkills}
                  className="hero-strip-item group flex min-h-[72px] flex-col items-center justify-center gap-2 rounded-2xl p-2 text-center transition-colors hover:bg-[#FFF5F8] cursor-pointer lg:min-h-[76px] lg:p-2.5"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FCE7F0] text-[#D81868] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#F01E76] group-hover:text-white lg:h-11 lg:w-11">
                    {item.icon}
                  </span>
                  <span className="text-[11px] font-semibold leading-tight text-[#260718] group-hover:text-[#D81868] lg:text-xs">
                    {item.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Continuous Luxury Ticker */}
        <div className="mt-8 overflow-hidden border-t border-white/20 pt-3.5 text-white/95">
          <div className="animate-ouj-marquee flex items-center">
            <span className="font-display text-base tracking-[0.18em] uppercase sm:text-lg">
              {tickerText}
              {tickerText}
            </span>
            <span
              aria-hidden="true"
              className="font-display text-base tracking-[0.18em] uppercase sm:text-lg"
            >
              {tickerText}
              {tickerText}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
