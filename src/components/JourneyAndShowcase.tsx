import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AUDIENCE_SEGMENTS,
  ASSETS,
  PORTFOLIO_ITEMS,
  type PortfolioItem,
} from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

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
    title: 'Learn From Home',
    description:
      'Access structured beauty lessons without commuting or disrupting family commitments.',
  },
  {
    index: '02',
    title: 'Structured Lessons',
    description:
      'Follow a logical 6-module sequence instead of piecing together disconnected clips.',
  },
  {
    index: '03',
    title: 'Practical Learning',
    description:
      'Focus on real skin preparation, brush control, undertone accuracy, and look execution.',
  },
  {
    index: '04',
    title: 'Flexible Pacing',
    description:
      'Revisit foundational techniques and practice complex looks at a pace that suits your routine.',
  },
  {
    index: '05',
    title: 'Budget-Conscious Access',
    description:
      'Transparent PKR 14,999 program fee with a sensible brush and product checklist.',
  },
  {
    index: '06',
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
  const [portfolioFilter, setPortfolioFilter] = useState<
    'All' | PortfolioItem['category']
  >('All');

  useLayoutEffect(() => {
    const root = rootRef.current;
    const pathEl = pathRef.current;
    if (!root || !pathEl) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Why Choose OUJ: heading + staggered upward pillars
        gsap.from('.why-heading-reveal', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#why-choose-ouj',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.why-item-reveal', {
          y: 44,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-grid-trigger',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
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

        // Student Feedback: staggered quote blocks
        gsap.from('.feedback-card-reveal', {
          y: 44,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.feedback-grid-trigger',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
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

  const handleFilterChange = (cat: 'All' | PortfolioItem['category']) => {
    setPortfolioFilter(cat);
    setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  return (
    <div ref={rootRef}>
      {/* SECTION 15: WHY CHOOSE OUJ? (Deep Plum Contrast) */}
      <section
        id="why-choose-ouj"
        className="relative z-20 overflow-hidden bg-[#351C2A] py-24 text-white md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#E84D8A]/18 blur-[120px]"
        />
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-6">
              <p className="why-heading-reveal text-xs font-semibold tracking-[0.26em] text-[#D4AD79] uppercase">
                Why Choose OUJ
              </p>
              <h2 className="why-heading-reveal mt-4 font-display text-[clamp(2.3rem,4.2vw,3.8rem)] leading-[1.06] font-medium tracking-wide text-white">
                Learn Beauty Your Way.
              </h2>
            </div>
            <div className="lg:col-span-6">
              <p className="why-heading-reveal max-w-xl text-base leading-relaxed text-white/78">
                Thoughtfully structured around clarity, calm pacing, and real
                home-friendly practicality so your learning turns into lasting
                ability.
              </p>
            </div>
          </div>

          <div className="why-grid-trigger mt-16 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-white/15 pt-12 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.index}
                className="why-item-reveal group border-b border-white/10 pb-8 transition-colors hover:border-[#F16B9B]/60"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.2em] tabular-nums text-[#D4AD79]">
                  {item.index}
                </span>
                <h3 className="mt-3 font-display text-2xl font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 16: WHO SHOULD JOIN? (Soft Blush Background) */}
      <section id="who-should-join" className="bg-[#FFF5F8] py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 max-w-2xl">
            <p className="audience-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
              Who Should Join
            </p>
            <h2 className="audience-heading-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#351C2A]">
              Designed for Women Ready to Learn With Purpose
            </h2>
          </div>

          <div className="audience-grid-trigger grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_SEGMENTS.map((segment, index) => {
              const objPos =
                index === 0
                  ? 'object-[50%_26%]'
                  : index === 3
                  ? 'object-[50%_18%]'
                  : 'object-[50%_14%]';

              return (
                <article
                  key={segment.title}
                  className="audience-card-reveal group flex flex-col overflow-hidden rounded-[24px] border border-[#351C2A]/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_50px_rgba(53,28,42,0.09)]"
                >
                  <div className="audience-img-mask aspect-[3/4] w-full overflow-hidden bg-[#FCE7EF]/35">
                    <img
                      src={segment.image}
                      alt={`${segment.title} — ${segment.subtitle}`}
                      onLoad={() => ScrollTrigger.refresh()}
                      className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${objPos}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-semibold tracking-[0.18em] text-[#D83F7D] uppercase">
                        {segment.subtitle}
                      </p>
                      <h3 className="mt-1.5 font-display text-xl font-medium text-[#351C2A]">
                        {segment.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#5B3B4C]">
                        {segment.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 17: HOW LEARNING WORKS (Crisp White Background + Scroll-Drawing Connecting Line) */}
      <section
        id="how-learning-works"
        className="overflow-hidden bg-white py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-16 text-center">
            <p className="steps-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
              Learning Flow
            </p>
            <h2 className="steps-heading-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#351C2A]">
              How Learning Works at OUJ
            </h2>
          </div>

          <div className="relative">
            {/* Scroll-driven SVG connecting path on desktop */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-11 left-0 hidden h-20 w-full lg:block"
              viewBox="0 0 1200 80"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M 100 40 C 300 5, 450 75, 600 40 C 750 5, 900 75, 1100 40"
                stroke="#FCE7EF"
                strokeWidth="3"
              />
              <path
                ref={pathRef}
                d="M 100 40 C 300 5, 450 75, 600 40 C 750 5, 900 75, 1100 40"
                stroke="#D83F7D"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>

            <div className="steps-grid-trigger relative z-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {LEARNING_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="step-card-reveal flex flex-col items-start rounded-2xl border border-[#351C2A]/10 bg-[#FFF5F8]/70 p-7 lg:items-center lg:text-center"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D4AD79]/60 bg-white font-display text-xl font-medium tabular-nums text-[#D83F7D] shadow-sm">
                    {item.step}
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-[#351C2A]">
                    {item.label}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5B3B4C]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 18: INSTRUCTOR SECTION (Light Rose Background) */}
      <section
        id="instructor-section"
        className="bg-[#FCE7EF]/65 py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="instructor-portrait-reveal lg:col-span-5">
              <div className="relative overflow-hidden rounded-[28px] border border-[#D4AD79]/35 bg-gradient-to-b from-[#FCE7EF] to-white pt-6">
                <img
                  src={ASSETS.makeupArtistPng}
                  alt="OUJ Lead Instructor portrait placeholder"
                  className="mx-auto h-[440px] w-full object-contain object-bottom"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="border-t border-[#351C2A]/10 bg-white/90 px-6 py-3.5 text-center text-xs text-[#6D4E5E]">
                  Instructor Portrait Slot — Update with verified instructor photograph
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="instructor-info-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Meet Your Instructor
              </p>
              <h2 className="instructor-info-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#351C2A]">
                [Verified Instructor Name]
              </h2>
              <p className="instructor-info-reveal mt-2 text-sm font-medium text-[#6D4E5E]">
                Lead Beauty Educator · OUJ — Online Beautician Academy
              </p>

              <p className="instructor-info-reveal mt-5 text-sm leading-relaxed text-[#5B3B4C]">
                This editorial profile reserves verified space for the official
                OUJ instructor biography. Credentials, years of studio practice,
                and verified qualifications are displayed here once confirmed by
                the academy.
              </p>

              <dl className="instructor-info-reveal mt-8 grid grid-cols-1 gap-5 border-t border-[#351C2A]/10 pt-7 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#351C2A]/10 bg-white p-5">
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#D83F7D] uppercase">
                    Qualifications
                  </dt>
                  <dd className="mt-2 text-sm text-[#351C2A]">
                    [Add verified certifications &amp; formal beauty training]
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#351C2A]/10 bg-white p-5">
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#D83F7D] uppercase">
                    Experience
                  </dt>
                  <dd className="mt-2 text-sm text-[#351C2A]">
                    [Add confirmed bridal, studio &amp; teaching background]
                  </dd>
                </div>
                <div className="rounded-2xl border border-[#351C2A]/10 bg-white p-5">
                  <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#D83F7D] uppercase">
                    Teaching Approach
                  </dt>
                  <dd className="mt-2 text-sm text-[#351C2A]">
                    Clear, step-by-step demonstrations tailored for home learners.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 19: PAKISTANI BEAUTY PORTFOLIO (Crisp White Background) */}
      <section id="portfolio" className="bg-white py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#351C2A]/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="portfolio-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Pakistani Beauty Lookbook
              </p>
              <h2 className="portfolio-heading-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#351C2A]">
                Signature Bridal, Nikkah &amp; Soft Glam Artistry
              </h2>
              <p className="portfolio-heading-reveal mt-2 text-xs font-medium text-[#6D4E5E]">
                Style Inspiration Showcase — Illustrative lookbook representing
                aesthetic styles taught in the curriculum (not verified student
                work).
              </p>
            </div>

            {/* Working Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter beauty portfolio by category"
              className="portfolio-heading-reveal flex flex-wrap gap-1.5"
            >
              {PORTFOLIO_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={portfolioFilter === cat}
                  onClick={() => handleFilterChange(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    portfolioFilter === cat
                      ? 'bg-[#351C2A] text-white'
                      : 'border border-[#351C2A]/12 bg-[#FFF5F8] text-[#5B3B4C] hover:border-[#D83F7D] hover:text-[#D83F7D]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="portfolio-grid-trigger mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePortfolio.map((item) => (
              <figure
                key={item.id}
                className="portfolio-card-reveal group overflow-hidden rounded-[24px] border border-[#351C2A]/10 bg-[#FFF5F8]/50"
              >
                <div className={`portfolio-img-mask ${item.aspectClass} overflow-hidden`}>
                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.category}`}
                    className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <figcaption className="p-5">
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.16em] text-[#D83F7D] uppercase">
                    <span>{item.category}</span>
                    <span className="text-[#6D4E5E]">Lookbook Inspiration</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-medium text-[#351C2A]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5B3B4C]">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 20: STUDENT FEEDBACK (Soft Blush Background) */}
      <section className="border-t border-[#351C2A]/10 bg-[#FFF5F8] py-20 md:py-24">
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Student Perspectives
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#351C2A]">
                Verified Learner Feedback Showcase
              </h2>
            </div>
            <p className="text-xs font-medium text-[#6D4E5E]">
              Sample Testimonial Layout — Placeholder awaiting verified student
              reviews
            </p>
          </div>

          <div className="feedback-grid-trigger grid grid-cols-1 gap-6 md:grid-cols-3">
            {[1, 2, 3].map((slot) => (
              <blockquote
                key={slot}
                className="feedback-card-reveal flex flex-col justify-between rounded-[22px] border border-[#351C2A]/10 bg-white p-7"
              >
                <p className="font-display text-lg leading-relaxed italic text-[#4B2E3E]">
                  &ldquo;[Verified student quote placeholder #{slot} — reserved
                  for authentic learner feedback once published by OUJ.]&rdquo;
                </p>
                <footer className="mt-6 border-t border-[#351C2A]/10 pt-4 text-xs text-[#6D4E5E]">
                  <span className="font-semibold text-[#351C2A]">
                    [Verified Student Name]
                  </span>{' '}
                  · <span>[Batch / Location]</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
