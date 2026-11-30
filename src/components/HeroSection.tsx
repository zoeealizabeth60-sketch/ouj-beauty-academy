import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  onExploreCurriculum: () => void;
  onStartJourney: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreCurriculum,
  onStartJourney,
}) => {
  const heroRootRef = useRef<HTMLElement>(null);
  const artistRef = useRef<HTMLDivElement>(null);
  const organicBackdropRef = useRef<HTMLDivElement>(null);
  const leftTextRef = useRef<HTMLDivElement>(null);
  const rightStatsRef = useRef<HTMLDivElement>(null);

  // Dimensional cosmetic object refs for entrance & scroll choreography
  const objLipstickRef = useRef<HTMLDivElement>(null);
  const objFoundationRef = useRef<HTMLDivElement>(null);
  const objPaletteRef = useRef<HTMLDivElement>(null);
  const objBrushRef = useRef<HTMLDivElement>(null);
  const objCompactRef = useRef<HTMLDivElement>(null);
  const objSparkleRingRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = heroRootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Opening Beauty Commercial Entrance Timeline
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });

        intro
          .from(organicBackdropRef.current, {
            scale: 0.86,
            opacity: 0,
            duration: 1.0,
          })
          .from(
            artistRef.current,
            {
              y: 44,
              scale: 0.96,
              opacity: 0,
              duration: 1.05,
            },
            '-=0.72'
          )
          .from(
            '.hero-mask-line',
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.8,
              stagger: 0.1,
            },
            '-=0.78'
          )
          .from(
            '.hero-stagger-fade',
            {
              y: 22,
              opacity: 0,
              duration: 0.65,
              stagger: 0.08,
            },
            '-=0.45'
          )
          .from(
            [
              objLipstickRef.current,
              objFoundationRef.current,
              objPaletteRef.current,
              objBrushRef.current,
              objCompactRef.current,
            ],
            {
              scale: 0.72,
              y: 35,
              opacity: 0,
              duration: 0.85,
              stagger: 0.09,
              ease: 'back.out(1.25)',
            },
            '-=0.65'
          );

        // Subtle continuous ambient levitation on cosmetic objects
        gsap.to(objLipstickRef.current, {
          y: -12,
          rotation: 3,
          duration: 3.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(objFoundationRef.current, {
          y: 10,
          rotation: -2.5,
          duration: 3.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(objBrushRef.current, {
          y: -14,
          rotation: -4,
          duration: 4.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // 2. Scroll-Controlled Cinematic Storytelling (Desktop & Tablet)
        if (window.innerWidth >= 1024) {
          const scrollTl = gsap.timeline({
            scrollTrigger: {
              trigger: root,
              start: 'top top',
              end: 'bottom top',
              scrub: 1.15,
            },
          });

          scrollTl
            .to(
              organicBackdropRef.current,
              {
                scale: 1.14,
                rotation: 6,
                y: 45,
                ease: 'none',
              },
              0
            )
            .to(
              artistRef.current,
              {
                y: 40,
                scale: 1.03,
                ease: 'none',
              },
              0
            )
            .to(
              objLipstickRef.current,
              {
                x: -60,
                y: 110,
                rotation: -18,
                scale: 1.08,
                ease: 'none',
              },
              0
            )
            .to(
              objFoundationRef.current,
              {
                x: 50,
                y: 95,
                rotation: 16,
                scale: 0.94,
                ease: 'none',
              },
              0
            )
            .to(
              objPaletteRef.current,
              {
                x: -35,
                y: 140,
                rotation: 12,
                ease: 'none',
              },
              0
            )
            .to(
              objBrushRef.current,
              {
                x: 68,
                y: 130,
                rotation: -24,
                ease: 'none',
              },
              0
            )
            .to(
              objCompactRef.current,
              {
                y: 160,
                rotation: -15,
                opacity: 0.25,
                ease: 'none',
              },
              0
            )
            .to(
              objSparkleRingRef.current,
              {
                rotation: 45,
                scale: 1.12,
                ease: 'none',
              },
              0
            )
            .to(
              leftTextRef.current,
              {
                y: -36,
                opacity: 0.45,
                ease: 'none',
              },
              0
            )
            .to(
              rightStatsRef.current,
              {
                y: -28,
                opacity: 0.45,
                ease: 'none',
              },
              0
            );
        }
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const tickerText =
    'Beauty Education  ✦  Makeup Artistry  ✦  Skin Preparation  ✦  Bridal Makeup  ✦  Professional Beauty  ✦  ';

  return (
    <section
      id="home"
      ref={heroRootRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#FFF5F8] via-[#FCE7EF]/65 to-[#FFF5F8] pt-24 md:pt-28"
    >
      {/* Ambient architectural lighting gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-[#F16B9B]/14 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 right-0 h-[440px] w-[440px] rounded-full bg-[#D4AD79]/14 blur-[110px]"
      />

      <div className="relative z-20 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        {/* Sajeya-inspired Asymmetric Multi-Column Hero Composition */}
        <div className="relative grid grid-cols-1 items-center gap-10 pb-12 lg:min-h-[calc(100vh-180px)] lg:grid-cols-12 lg:gap-6 lg:pb-10">
          {/* LEFT COLUMN: Editorial Headline + CTAs + Verified Metadata */}
          <div
            ref={leftTextRef}
            className="relative z-20 order-1 lg:col-span-5 lg:pr-4"
          >
            <p className="hero-stagger-fade mb-5 text-xs font-semibold tracking-[0.26em] text-[#D83F7D] uppercase">
              Online Beautician Academy
            </p>

            <h1 className="font-display text-[clamp(2.5rem,4.5vw,4.35rem)] leading-[1.04] font-medium tracking-[-0.02em] text-[#351C2A]">
              <span className="block overflow-hidden">
                <span className="hero-mask-line block">Turn Your Love</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-mask-line block">
                  for <em className="font-normal italic text-[#D83F7D]">Beauty</em>
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-mask-line block">Into an Art.</span>
              </span>
            </h1>

            <p className="hero-stagger-fade mt-6 max-w-lg text-base leading-[1.7] text-[#5B3B4C] md:text-[17px]">
              Discover the art of professional beauty and makeup through
              structured online learning, practical techniques and expert-guided
              lessons — all from the comfort of your home.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="hero-stagger-fade mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreCurriculum}
                className="group inline-flex items-center gap-3 rounded-full bg-[#351C2A] px-7 py-4 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_14px_30px_rgba(53,28,42,0.22)] transition-all duration-300 hover:bg-[#D83F7D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Explore the Course</span>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>

              <button
                type="button"
                onClick={onStartJourney}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#351C2A]/25 bg-white/80 px-7 py-4 text-xs font-semibold tracking-[0.16em] text-[#351C2A] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#D83F7D] hover:bg-white hover:text-[#D83F7D] cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Start Your Journey</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>

            {/* Verified Supporting Information — Unboxed editorial separators */}
            <div className="hero-stagger-fade mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#351C2A]/10 pt-5 text-xs font-medium tracking-wide text-[#6D4E5E]">
              <span>28 Structured Classes</span>
              <span aria-hidden="true" className="text-[#D4AD79]">
                ·
              </span>
              <span>Learn From Home</span>
              <span aria-hidden="true" className="text-[#D4AD79]">
                ·
              </span>
              <span>Certificate Eligibility</span>
            </div>
          </div>

          {/* CENTER / RIGHT DOMINANT VISUAL SUBJECT + 3D LAYERED COSMETIC OBJECTS */}
          <div className="relative order-2 flex items-end justify-center lg:col-span-5 lg:h-[640px] ouj-perspective">
            {/* Organic Sculpted Rose Backdrop Behind Artist */}
            <div
              ref={organicBackdropRef}
              aria-hidden="true"
              className="absolute bottom-4 left-1/2 h-[420px] w-[340px] -translate-x-1/2 sm:h-[520px] sm:w-[440px] lg:h-[570px] lg:w-[460px]"
            >
              <div className="h-full w-full rounded-[52%_48%_44%_56%/42%_46%_54%_58%] bg-gradient-to-br from-[#F16B9B]/35 via-[#FCE7EF] to-[#E84D8A]/28 shadow-[inset_0_0_60px_rgba(255,255,255,0.85)]" />
              <div
                ref={objSparkleRingRef}
                className="absolute -inset-5 rounded-[56%_44%_50%_50%/48%_52%_48%_52%] border border-[#D4AD79]/45"
              />
            </div>

            {/* BEHIND LAYER: Floating Eyeshadow / Blush Compact */}
            <div
              ref={objPaletteRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-10 left-2 z-10 hidden sm:block md:left-0 lg:-left-6"
            >
              <div className="w-32 overflow-hidden rounded-2xl border border-white/80 bg-white/85 p-2 shadow-[0_18px_40px_rgba(53,28,42,0.12)] backdrop-blur-md">
                <img
                  src={ASSETS.overheadPowderBurst}
                  alt=""
                  className="h-24 w-full rounded-xl object-cover"
                />
                <p className="mt-1.5 text-center text-[10px] font-medium tracking-[0.14em] text-[#6D4E5E] uppercase">
                  Pigment &amp; Blend
                </p>
              </div>
            </div>

            {/* BEHIND LAYER: Rose-Gold Serum Foundation Bottle */}
            <div
              ref={objFoundationRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-14 right-0 z-10 sm:right-4 lg:-right-2"
            >
              <div className="w-28 overflow-hidden rounded-2xl border border-[#D4AD79]/45 bg-white/88 p-2 shadow-[0_20px_42px_rgba(53,28,42,0.14)] backdrop-blur-md">
                <img
                  src={ASSETS.floatingCosmeticsPowder}
                  alt=""
                  className="h-28 w-full rounded-xl object-cover"
                />
                <p className="mt-1.5 text-center text-[10px] font-medium tracking-[0.14em] text-[#351C2A] uppercase">
                  Base Mastery
                </p>
              </div>
            </div>

            {/* DOMINANT SUBJECT: Provided Makeup Artist PNG */}
            <div
              ref={artistRef}
              className="relative z-20 mx-auto flex max-w-[380px] items-end justify-center sm:max-w-[440px] lg:max-w-[490px]"
            >
              <img
                src={ASSETS.makeupArtistPng}
                alt="Confident OUJ makeup artist holding rose-gold makeup brushes"
                className="h-auto max-h-[540px] w-full object-contain drop-shadow-[0_24px_38px_rgba(53,28,42,0.18)] lg:max-h-[625px]"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* IN-FRONT OVERLAPPING LAYER: Sculpted Luxury Lipstick + Rose Cosmetics */}
            <div
              ref={objLipstickRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 -left-2 z-30 sm:left-2 lg:-left-10"
            >
              <div className="flex items-center gap-3 rounded-2xl border border-white/90 bg-white/92 p-2.5 pr-4 shadow-[0_22px_45px_rgba(53,28,42,0.16)] backdrop-blur-md">
                <img
                  src={ASSETS.luxuryCosmeticsPink}
                  alt=""
                  className="h-16 w-14 rounded-xl object-cover"
                />
                <div>
                  <span className="block text-[10px] font-semibold tracking-[0.18em] text-[#D83F7D] uppercase">
                    Kit Essentials
                  </span>
                  <span className="font-display text-sm font-medium text-[#351C2A]">
                    Complexion &amp; Lip
                  </span>
                </div>
              </div>
            </div>

            {/* IN-FRONT OVERLAPPING LAYER: Precision Brush Technique */}
            <div
              ref={objBrushRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-16 right-0 z-30 hidden sm:block lg:-right-6"
            >
              <div className="w-36 overflow-hidden rounded-2xl border border-white/90 bg-white/92 p-2 shadow-[0_20px_44px_rgba(53,28,42,0.16)] backdrop-blur-md">
                <img
                  src={ASSETS.studioVanityBrushes}
                  alt=""
                  className="h-20 w-full rounded-xl object-cover"
                />
                <p className="mt-1.5 px-1 text-[10px] font-semibold tracking-[0.14em] text-[#351C2A] uppercase">
                  Brush Precision
                </p>
              </div>
            </div>

            {/* Subtle Dimensional Compact SVG Accent */}
            <div
              ref={objCompactRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2"
            >
              <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
                <path
                  d="M21 2L24.2 17.8L40 21L24.2 24.2L21 40L17.8 24.2L2 21L17.8 17.8L21 2Z"
                  stroke="#D4AD79"
                  strokeWidth="1.1"
                  fill="rgba(212,173,121,0.16)"
                />
              </svg>
            </div>
          </div>

          {/* RIGHT EDITORIAL INFORMATION COLUMN (Sajeya-inspired, verified info only) */}
          <div
            ref={rightStatsRef}
            className="hero-stagger-fade relative z-20 order-3 flex flex-col justify-between gap-6 border-t border-[#351C2A]/10 pt-6 lg:col-span-2 lg:border-t-0 lg:border-l lg:border-[#351C2A]/10 lg:pt-0 lg:pl-6"
          >
            <div className="space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D83F7D] uppercase">
                Academy Format
              </p>
              <p className="text-sm leading-relaxed text-[#4B2E3E]">
                Structured 6-module curriculum crafted for beginners,
                homemakers, and aspiring makeup artists.
              </p>
            </div>

            <div className="space-y-5 border-y border-[#351C2A]/10 py-5">
              <div>
                <p className="font-display text-4xl font-medium tabular-nums text-[#351C2A]">
                  28
                </p>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#6D4E5E]">
                  Structured Online Classes
                </p>
              </div>

              <div>
                <p className="font-display text-2xl font-medium tabular-nums text-[#D83F7D]">
                  PKR 14,999
                </p>
                <p className="mt-1 text-xs font-medium tracking-wide text-[#6D4E5E]">
                  Complete Program Access
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#351C2A] uppercase">
                Certification
              </p>
              <p className="text-xs leading-relaxed text-[#6D4E5E]">
                Eligible upon completing applicable lessons and final practice.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Continuous Editorial Typography Ticker */}
      <div className="relative z-20 overflow-hidden border-y border-[#F16B9B]/25 bg-[#351C2A] py-4 text-[#FCE7EF]">
        <div className="animate-ouj-marquee flex items-center">
          <span className="font-display text-xl tracking-[0.14em] uppercase sm:text-2xl">
            {tickerText}
            {tickerText}
          </span>
          <span
            aria-hidden="true"
            className="font-display text-xl tracking-[0.14em] uppercase sm:text-2xl"
          >
            {tickerText}
            {tickerText}
          </span>
        </div>
      </div>
    </section>
  );
};
