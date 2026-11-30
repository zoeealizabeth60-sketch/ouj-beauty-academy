import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  BookOpenCheck,
  Clock,
  Home,
  Palette,
  Quote,
  Sparkles,
  Star,
  Users,
} from 'lucide-react';
import {
  AUDIENCE_SEGMENTS,
  ASSETS,
  PORTFOLIO_ITEMS,
  STUDENT_TESTIMONIALS,
  type PortfolioItem,
  type StudentTestimonial,
} from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIAL_FILTERS: Array<'All' | StudentTestimonial['track']> = [
  'All',
  'Beginners',
  'Homemakers',
  'Bridal & Freelance',
];

const PORTFOLIO_FILTERS: Array<'All' | PortfolioItem['category']> = [
  'All',
  'Bridal Makeup',
  'Nikkah Looks',
  'Soft Glam',
  'Party Makeup',
  'Natural Makeup',
  'Eye Makeup',
];

const WHY_CHOOSE_ITEMS = [
  {
    index: '01',
    icon: <Home className="h-5 w-5" />,
    title: 'Learn From Home',
    description:
      'Access structured beauty lessons without commuting or disrupting family commitments.',
  },
  {
    index: '02',
    icon: <BookOpenCheck className="h-5 w-5" />,
    title: 'Structured Lessons',
    description:
      'Follow a logical 6-module sequence instead of piecing together disconnected clips.',
  },
  {
    index: '03',
    icon: <Palette className="h-5 w-5" />,
    title: 'Practical Learning',
    description:
      'Focus on real skin preparation, brush control, undertone accuracy, and look execution.',
  },
  {
    index: '04',
    icon: <Clock className="h-5 w-5" />,
    title: 'Flexible Pacing',
    description:
      'Revisit foundational techniques and practice complex looks at a pace that suits your routine.',
  },
  {
    index: '05',
    icon: <Sparkles className="h-5 w-5" />,
    title: 'Budget-Conscious Access',
    description:
      'Transparent PKR 14,999 program fee with a sensible brush and product checklist.',
  },
  {
    index: '06',
    icon: <Users className="h-5 w-5" />,
    title: 'Learning Community',
    description:
      'Stay encouraged alongside fellow learners within the academy community environment.',
  },
];

const LEARNING_STEPS = [
  {
    step: '01',
    label: 'Learn',
    description: 'Follow structured online lessons across all six progressive modules.',
  },
  {
    step: '02',
    label: 'Practice',
    description: 'Apply techniques step by step to build steady hand control and confidence.',
  },
  {
    step: '03',
    label: 'Guidance',
    description:
      'Complete assignments and receive guidance according to the confirmed academy support arrangement.',
  },
  {
    step: '04',
    label: 'Complete',
    description:
      'Complete applicable course requirements and check certificate eligibility.',
  },
];

export const JourneyAndShowcase: React.FC = () => {
  const rootRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const testimonialGridRef = useRef<HTMLDivElement>(null);
  const portfolioGridRef = useRef<HTMLDivElement>(null);
  const [portfolioFilter, setPortfolioFilter] = useState<
    'All' | PortfolioItem['category']
  >('All');
  const [testimonialFilter, setTestimonialFilter] = useState<
    'All' | StudentTestimonial['track']
  >('All');

  useLayoutEffect(() => {
    const root = rootRef.current;
    const pathEl = pathRef.current;
    if (!root || !pathEl) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Why Choose OUJ: heading + asymmetric spotlight + per-card staggered reveal
        gsap.from('.why-heading-reveal', {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#why-choose-ouj',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.why-spotlight-reveal', {
          x: -36,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid-trigger',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.utils
          .toArray<HTMLElement>('.why-item-reveal')
          .forEach((card, idx) => {
            gsap.from(card, {
              y: 34,
              opacity: 0,
              duration: 0.7,
              delay: (idx % 2) * 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            });
          });

        // Who Should Join: heading + per-card staggered upward reveal + clip-mask photos
        gsap.from('.audience-heading-reveal', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#who-should-join',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.utils
          .toArray<HTMLElement>('.audience-card-reveal')
          .forEach((card, idx) => {
            gsap.from(card, {
              y: 48,
              opacity: 0,
              duration: 0.8,
              delay: (idx % 4) * 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            });

            const mask = card.querySelector('.audience-img-mask');
            if (mask) {
              gsap.from(mask, {
                clipPath: 'inset(12% 0% 0% 0%)',
                duration: 0.9,
                delay: (idx % 4) * 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 92%',
                  toggleActions: 'play none none reverse',
                },
              });
            }
          });

        // How Learning Works: SVG line draw + staggered steps
        const length = pathEl.getTotalLength();
        gsap.set(pathEl, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(pathEl, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#how-learning-works',
            start: 'top 72%',
            end: 'bottom 65%',
            scrub: 0.9,
          },
        });

        gsap.from('.steps-heading-reveal', {
          y: 30,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#how-learning-works',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.step-card-reveal', {
          y: 48,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.steps-grid-trigger',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        });

        // Instructor section: portrait from left + details from right
        gsap.from('.instructor-portrait-reveal', {
          x: -50,
          clipPath: 'inset(12% 0% 0% 0% round 28px)',
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#instructor-section',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.instructor-info-reveal', {
          x: 48,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#instructor-section',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        // Pakistani Beauty Portfolio: heading + staggered masonry cards + clip-masks
        gsap.from('.portfolio-heading-reveal', {
          y: 32,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#portfolio',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.portfolio-card-reveal', {
          y: 54,
          opacity: 0,
          duration: 0.85,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-grid-trigger',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.portfolio-img-mask', {
          clipPath: 'inset(15% 0% 0% 0%)',
          duration: 0.95,
          stagger: 0.11,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.portfolio-grid-trigger',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        });

        // Student Feedback: heading + per-card staggered reveal
        gsap.from('.feedback-heading-reveal', {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#student-perspectives',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.utils
          .toArray<HTMLElement>('.feedback-card-reveal')
          .forEach((card, idx) => {
            gsap.from(card, {
              y: 36,
              opacity: 0,
              duration: 0.72,
              delay: (idx % 3) * 0.08,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            });
          });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const visiblePortfolio =
    portfolioFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === portfolioFilter);

  const visibleTestimonials =
    testimonialFilter === 'All'
      ? STUDENT_TESTIMONIALS
      : STUDENT_TESTIMONIALS.filter((item) => item.track === testimonialFilter);

  const handleFilterChange = (cat: 'All' | PortfolioItem['category']) => {
    setPortfolioFilter(cat);
    requestAnimationFrame(() => {
      if (portfolioGridRef.current) {
        gsap.fromTo(
          portfolioGridRef.current.querySelectorAll('.portfolio-card-reveal'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
      ScrollTrigger.refresh();
    });
  };

  const handleTestimonialFilterChange = (
    track: 'All' | StudentTestimonial['track']
  ) => {
    setTestimonialFilter(track);
    requestAnimationFrame(() => {
      if (testimonialGridRef.current) {
        gsap.fromTo(
          testimonialGridRef.current.querySelectorAll('.feedback-card-reveal'),
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
      ScrollTrigger.refresh();
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={rootRef}>
      {/* SECTION 15: WHY CHOOSE OUJ? (Picture 2 Dark Cinematic Plum + Asymmetric Studio Spotlight) */}
      <section
        id="why-choose-ouj"
        className="relative z-20 overflow-hidden bg-gradient-to-br from-[#2B0719] via-[#1C0411] to-[#11020A] py-16 text-white sm:py-24 md:py-32"
      >
        {/* Glowing Hot Pink Aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-[#F01E76]/22 blur-[120px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 h-[360px] w-[360px] rounded-full bg-[#FF4D99]/14 blur-[110px]"
        />

        <div className="relative z-10 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="why-heading-reveal text-xs font-semibold tracking-[0.26em] text-[#FF7AB4] uppercase">
                Why Choose OUJ
              </p>
              <h2 className="why-heading-reveal mt-3 max-w-2xl font-display text-[clamp(1.95rem,4vw,3.5rem)] leading-[1.06] font-semibold tracking-wide text-white text-balance">
                Why Learners Trust{' '}
                <span className="italic text-[#FF4797]">OUJ Academy</span>
              </h2>
            </div>
            <div className="md:col-span-5">
              <p className="why-heading-reveal max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">
                Thoughtfully structured around clarity, calm pacing, and real
                home-friendly practicality so your practice builds lasting
                confidence.
              </p>
            </div>
          </div>

          {/* Asymmetric 12-Column Split: Studio Spotlight + 2x3 High-Contrast Glass Grid */}
          <div className="why-grid-trigger mt-10 grid grid-cols-1 items-stretch gap-6 sm:mt-14 md:grid-cols-12 md:gap-5 lg:gap-7">
            {/* Left Focal Highlight Card (md:col-span-5) */}
            <div className="why-spotlight-reveal md:col-span-5 flex">
              <article className="relative flex w-full flex-col justify-between overflow-hidden rounded-[24px] border border-white/18 bg-[#240615] shadow-[0_24px_60px_rgba(0,0,0,0.45)] sm:rounded-[28px]">
                <div className="relative h-56 w-full overflow-hidden sm:h-64 md:h-56 lg:h-[310px]">
                  <img
                    src={ASSETS.luxuryCosmeticsPink}
                    alt="Luxury pink cosmetics and brush essentials arranged on reflective vanity"
                    onLoad={() => ScrollTrigger.refresh()}
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#240615] via-[#240615]/35 to-transparent"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 pt-2 sm:p-6 sm:pt-3 lg:p-8 lg:pt-3">
                  <div>
                    <p className="text-[11px] font-semibold tracking-[0.22em] text-[#FF7AB4] uppercase">
                      Studio Standards From Home
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug font-medium text-white lg:text-[1.75rem]">
                      No Random Tutorials. One Clear Sequence.
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/80 lg:mt-3 lg:text-sm">
                      Every lesson moves logically from skin preparation and
                      undertone matching to bridal artistry, client hygiene, and
                      building a real home portfolio.
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/12 pt-4 lg:mt-7 lg:pt-5">
                    <div className="grid grid-cols-3 gap-2 text-left sm:gap-3">
                      <div>
                        <p className="font-mono text-base font-semibold tabular-nums text-white lg:text-lg">
                          06
                        </p>
                        <p className="text-[10.5px] text-white/70 lg:text-[11px]">
                          Core Modules
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-base font-semibold tabular-nums text-white lg:text-lg">
                          28
                        </p>
                        <p className="text-[10.5px] text-white/70 lg:text-[11px]">
                          Guided Classes
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-base font-semibold tabular-nums text-[#FF7AB4] lg:text-lg">
                          14,999
                        </p>
                        <p className="text-[10.5px] text-white/70 lg:text-[11px]">
                          PKR Total Fee
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => scrollToSection('curriculum')}
                      className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF4797] to-[#D81868] px-4 py-3 text-[11px] font-semibold tracking-[0.12em] text-white uppercase shadow-[0_12px_28px_rgba(240,30,118,0.38)] transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(240,30,118,0.5)] lg:mt-6 lg:px-6 lg:py-3.5 lg:text-xs lg:tracking-[0.14em] whitespace-nowrap"
                    >
                      Explore 28-Class Syllabus
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Right 2x3 Pillar Cards (md:col-span-7) — Separate GSAP wrapper from CSS hover */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7 md:gap-3 lg:gap-4">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div key={item.index} className="why-item-reveal flex">
                  <article className="group flex w-full flex-col justify-between rounded-[22px] border border-white/15 bg-white/[0.06] p-5 text-white backdrop-blur-xl transition-all duration-200 hover:-translate-y-1 hover:border-[#FF5DA3]/65 hover:bg-white/[0.11] md:p-4 lg:p-6">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5DA3] to-[#DF1B70] text-white shadow-[0_8px_20px_rgba(240,30,118,0.35)] lg:h-11 lg:w-11">
                          {item.icon}
                        </div>
                        <span className="font-mono text-xs font-bold tracking-[0.2em] tabular-nums text-[#FF85BB]">
                          {item.index}
                        </span>
                      </div>
                      <h3 className="mt-4 font-display text-lg font-medium text-white lg:mt-5 lg:text-xl">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-white/80 lg:mt-2 lg:text-sm">
                        {item.description}
                      </p>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 16: WHO SHOULD JOIN? (Picture 1 Pearl-White Cards + Pink Inner Portrait Frames) */}
      <section
        id="who-should-join"
        className="relative z-20 overflow-hidden bg-white py-16 sm:py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 text-center sm:mb-14">
            <p className="audience-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
              Who Should Join
            </p>
            <h2 className="audience-heading-reveal mt-3 font-display text-[clamp(1.95rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#260718]">
              This Course Is{' '}
              <span className="italic text-[#F01E76]">For You If</span>
            </h2>
          </div>

          <div className="audience-grid-trigger grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-3 lg:gap-6">
            {AUDIENCE_SEGMENTS.map((segment, index) => {
              const objPos =
                index === 0
                  ? 'object-[50%_26%]'
                  : index === 3
                  ? 'object-[50%_18%]'
                  : 'object-[50%_14%]';

              return (
                <div key={segment.title} className="audience-card-reveal flex">
                  <article className="group flex w-full flex-col rounded-[24px] border border-[#F4DCE6] bg-white p-3 md:p-2.5 lg:p-3 shadow-[0_14px_38px_rgba(38,7,24,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F01E76]/55 hover:shadow-[0_22px_50px_rgba(240,30,118,0.14)]">
                    {/* Picture 1 Soft Pink Portrait Frame */}
                    <div className="audience-img-mask aspect-[4/5] w-full overflow-hidden rounded-[18px] bg-[#FADCE9] sm:aspect-[3/4]">
                      <img
                        src={segment.image}
                        alt={`${segment.title} — ${segment.subtitle}`}
                        onLoad={() => ScrollTrigger.refresh()}
                        className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${objPos}`}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between px-2 pt-3.5 pb-2.5 text-center md:px-1.5 lg:px-3 lg:pt-4 lg:pb-3">
                      <div>
                        <p className="text-[10.5px] font-semibold tracking-[0.16em] text-[#D81868] uppercase lg:text-[11px] lg:tracking-[0.18em]">
                          {segment.subtitle}
                        </p>
                        <h3 className="mt-1.5 font-display text-base font-medium leading-snug text-[#260718] lg:text-xl">
                          {segment.title}
                        </h3>
                        <p className="mt-1.5 text-[11.5px] leading-relaxed text-[#5E3B4D] lg:mt-2 lg:text-sm">
                          {segment.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 17: HOW LEARNING WORKS (Picture 3 Blush Swirl + Picture 2 Pink Crests) */}
      <section
        id="how-learning-works"
        className="ouj-blush-swirl overflow-hidden py-16 sm:py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 text-center sm:mb-14">
            <p className="steps-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
              Learning Flow
            </p>
            <h2 className="steps-heading-reveal mt-3 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#260718]">
              Step-by-Step Beauty Mastery{' '}
              <span className="italic text-[#F01E76]">From Home</span>
            </h2>
          </div>

          <div className="relative">
            {/* Scroll-driven SVG connecting path on tablet & desktop */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-11 left-0 hidden h-20 w-full md:block"
              viewBox="0 0 1200 80"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 100 40 C 300 5, 450 75, 600 40 C 750 5, 900 75, 1100 40"
                stroke="#F6D5E3"
                strokeWidth="3"
              />
              <path
                ref={pathRef}
                d="M 100 40 C 300 5, 450 75, 600 40 C 750 5, 900 75, 1100 40"
                stroke="#F01E76"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="steps-grid-trigger relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4 md:gap-3 lg:gap-8">
              {LEARNING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="step-card-reveal flex flex-col items-start rounded-2xl border border-[#F4DCE6] bg-white p-5 shadow-[0_14px_34px_rgba(38,7,24,0.06)] md:items-center md:p-4 md:text-center lg:p-7"
                >
                  <div className="flex h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5DA3] to-[#DC166B] font-display text-lg font-semibold tabular-nums text-white shadow-[0_10px_24px_rgba(240,30,118,0.3)] lg:h-16 lg:w-16 lg:text-xl">
                    {item.step}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-medium text-[#260718] lg:mt-5 lg:text-2xl">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-[#5E3B4D] lg:mt-2.5 lg:text-sm">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18: INSTRUCTOR SECTION (Crisp White + Pink Studio Backdrop) */}
      <section id="instructor-section" className="bg-white py-16 sm:py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-16">
            <div className="instructor-portrait-reveal md:col-span-5">
              <div className="relative overflow-hidden rounded-[24px] border border-[#F4DCE6] bg-gradient-to-b from-[#FF78B4] via-[#F23787] to-[#DC166B] pt-6 shadow-[0_20px_54px_rgba(240,30,118,0.22)] sm:rounded-[28px]">
                <img
                  src={ASSETS.makeupArtistPng}
                  alt="OUJ Lead Instructor portrait placeholder"
                  className="mx-auto h-[320px] w-full object-contain object-bottom drop-shadow-[0_16px_28px_rgba(0,0,0,0.3)] sm:h-[380px] lg:h-[440px]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="border-t border-white/25 bg-white/95 px-4 py-3 text-center text-xs text-[#5E3B4D] sm:px-6 sm:py-3.5">
                  Instructor Portrait Slot — Update with verified instructor photograph
                </div>
              </div>
            </div>

            <div className="md:col-span-7">
              <p className="instructor-info-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Meet Your Instructor
              </p>
              <h2 className="instructor-info-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#260718]">
                [Verified Instructor Name]
              </h2>
              <p className="instructor-info-reveal mt-2 text-sm font-medium text-[#5E3B4D]">
                Lead Beauty Educator · OUJ — Online Beautician Academy
              </p>

              <p className="instructor-info-reveal mt-5 text-sm leading-relaxed text-[#5E3B4D]">
                This editorial profile reserves verified space for the official
                OUJ instructor biography. Credentials, years of studio practice,
                and verified qualifications are displayed here once confirmed by
                the academy.
              </p>

              <dl className="instructor-info-reveal mt-8 grid grid-cols-1 gap-4 border-t border-[#F4DCE6] pt-7 sm:grid-cols-3 md:gap-3 lg:gap-5">
                <div className="rounded-2xl border border-[#F4DCE6] bg-[#FFF8FA] p-4 md:p-3.5 lg:p-5">
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-[#D81868] uppercase lg:text-[11px] lg:tracking-[0.16em]">
                    Qualifications
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[#260718] lg:mt-2 lg:text-sm">
                    [Add verified certifications &amp; formal beauty training]
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#F4DCE6] bg-[#FFF8FA] p-4 md:p-3.5 lg:p-5">
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-[#D81868] uppercase lg:text-[11px] lg:tracking-[0.16em]">
                    Experience
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[#260718] lg:mt-2 lg:text-sm">
                    [Add confirmed bridal, studio &amp; teaching background]
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#F4DCE6] bg-[#FFF8FA] p-4 md:p-3.5 lg:p-5">
                  <dt className="text-[10.5px] font-semibold tracking-[0.14em] text-[#D81868] uppercase lg:text-[11px] lg:tracking-[0.16em]">
                    Teaching Approach
                  </dt>
                  <dd className="mt-1.5 text-xs leading-relaxed text-[#260718] lg:mt-2 lg:text-sm">
                    Clear, step-by-step demonstrations tailored for home learners.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 19: PAKISTANI BEAUTY PORTFOLIO (Picture 3 Editorial Swirl Elegance) */}
      <section id="portfolio" className="ouj-blush-swirl py-16 sm:py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#ECBFD2] pb-8 md:flex-row md:items-end">
            <div>
              <p className="portfolio-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Pakistani Beauty Lookbook
              </p>
              <h2 className="portfolio-heading-reveal mt-3 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#260718]">
                Signature Bridal, Nikkah &amp; Soft Glam Artistry
              </h2>
              <p className="portfolio-heading-reveal mt-2 text-xs font-medium text-[#5E3B4D]">
                Style Inspiration Showcase — Illustrative lookbook representing
                aesthetic styles taught in the curriculum (not verified student
                work).
              </p>
            </div>

            {/* Working Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter beauty portfolio by category"
              className="portfolio-heading-reveal flex flex-wrap gap-2"
            >
              {PORTFOLIO_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={portfolioFilter === cat}
                  onClick={() => handleFilterChange(cat)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    portfolioFilter === cat
                      ? 'bg-[#260718] text-white shadow-sm'
                      : 'border border-[#F4DCE6] bg-white text-[#5E3B4D] hover:border-[#F01E76] hover:text-[#D81868]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={portfolioGridRef}
            className="portfolio-grid-trigger mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 md:grid-cols-3 lg:gap-6"
          >
            {visiblePortfolio.map((item) => (
              <figure
                key={item.id}
                className="portfolio-card-reveal group overflow-hidden rounded-[24px] border border-[#F4DCE6] bg-white shadow-[0_12px_32px_rgba(38,7,24,0.06)]"
              >
                <div className={`portfolio-img-mask ${item.aspectClass} overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    onLoad={() => ScrollTrigger.refresh()}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold tracking-[0.16em] text-[#D81868] uppercase">
                    <span>{item.category}</span>
                    <span className="text-[#5E3B4D]">Lookbook Inspiration</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-[#260718]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E3B4D]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 20: STUDENT PERSPECTIVES (Crisp Pearl White + Blush Editorial Testimonials) */}
      <section
        id="student-perspectives"
        className="relative z-20 border-t border-[#F4DCE6] bg-white py-12 sm:py-16 md:py-18 lg:py-20"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#F4DCE6] pb-8 md:flex-row md:items-end">
            <div>
              <p className="feedback-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Student Perspectives
              </p>
              <h2 className="feedback-heading-reveal mt-3 font-display text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#260718] text-balance">
                Stories From Women Learning{' '}
                <span className="italic text-[#F01E76]">At Their Own Pace</span>
              </h2>
              <p className="feedback-heading-reveal mt-2 text-xs font-medium text-[#5E3B4D]">
                Sample Student Testimonials — Illustrative learner journeys
                reflecting the academy tracks
              </p>
            </div>

            {/* Interactive Track Filter */}
            <div
              role="tablist"
              aria-label="Filter student testimonials by learning track"
              className="feedback-heading-reveal flex flex-wrap gap-2"
            >
              {TESTIMONIAL_FILTERS.map((track) => (
                <button
                  key={track}
                  type="button"
                  role="tab"
                  aria-selected={testimonialFilter === track}
                  onClick={() => handleTestimonialFilterChange(track)}
                  className={`min-h-[40px] cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    testimonialFilter === track
                      ? 'bg-[#260718] text-white shadow-sm'
                      : 'border border-[#F4DCE6] bg-[#FFF8FA] text-[#5E3B4D] hover:border-[#F01E76] hover:text-[#D81868]'
                  }`}
                >
                  {track === 'All' ? 'All Stories' : track}
                </button>
              ))}
            </div>
          </div>

          <div
            ref={testimonialGridRef}
            className="feedback-grid-trigger mt-8 grid grid-cols-1 items-stretch gap-5 sm:mt-10 sm:grid-cols-2 md:grid-cols-3 md:gap-4 lg:gap-6"
          >
            {visibleTestimonials.map((testimonial) => (
              <div key={testimonial.id} className="feedback-card-reveal flex">
                <blockquote className="flex w-full flex-col justify-between rounded-[24px] border border-[#F4DCE6] bg-[#FFF8FB] p-5 shadow-[0_12px_32px_rgba(38,7,24,0.05)] transition-all duration-200 hover:-translate-y-1 hover:border-[#F01E76]/45 hover:shadow-[0_20px_44px_rgba(240,30,118,0.1)] md:p-4 lg:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="flex items-center gap-0.5 text-[#F01E76]"
                        aria-label="5 out of 5 rating"
                      >
                        {[0, 1, 2, 3, 4].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className="h-3.5 w-3.5 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <Quote
                        className="h-5 w-5 text-[#F01E76]/35"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-[#D81868] uppercase">
                      {testimonial.moduleHighlight}
                    </p>

                    <p className="mt-2.5 font-display text-base leading-relaxed text-[#260718] lg:mt-3 lg:text-[1.18rem]">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6">
                    <p className="rounded-xl border border-[#F4DCE6] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#5E3B4D]">
                      <span className="font-semibold text-[#D81868]">
                        Outcome:
                      </span>{' '}
                      {testimonial.outcome}
                    </p>

                    <footer className="mt-5 flex items-center gap-3.5 border-t border-[#F4DCE6] pt-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#FF5DA3] to-[#D81868] font-display text-sm font-semibold text-white shadow-sm">
                        {testimonial.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#260718]">
                          {testimonial.name}
                        </p>
                        <p className="truncate text-xs text-[#5E3B4D]">
                          {testimonial.location} · {testimonial.track}
                        </p>
                      </div>
                    </footer>
                  </div>
                </blockquote>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
