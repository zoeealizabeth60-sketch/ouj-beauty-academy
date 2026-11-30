import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Award,
  Check,
  ChevronDown,
  Laptop,
  ListChecks,
  Users,
  X,
} from 'lucide-react';
import { ASSETS, FAQS } from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

interface CertificatePricingFaqFooterProps {
  onEnrollClick: () => void;
  onExploreCurriculum: () => void;
  officialWhatsApp: string | null;
}

type LegalDocKey = 'privacy' | 'refund' | 'terms' | null;

const COURSE_FEATURES = [
  {
    icon: <Laptop className="h-5 w-5" />,
    title: 'Online Course Access',
    description:
      'Access all 28 structured lessons online so you can learn comfortably from home.',
  },
  {
    icon: <Award className="h-5 w-5" />,
    title: 'Certificate Eligibility',
    description:
      'Eligible for an OUJ completion certificate upon fulfilling course requirements.',
  },
  {
    icon: <ListChecks className="h-5 w-5" />,
    title: 'Brush & Product Checklist',
    description:
      'Guided essentials list helping you build a practical kit without overspending.',
  },
  {
    icon: <Users className="h-5 w-5" />,
    title: 'Community Access',
    description:
      'Connect with fellow OUJ students in the dedicated academy learning space.',
  },
];

export const CertificatePricingFaqFooter: React.FC<
  CertificatePricingFaqFooterProps
> = ({ onEnrollClick, onExploreCurriculum, officialWhatsApp }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [certificateName, setCertificateName] = useState('Ayesha Siddiqui');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [legalModal, setLegalModal] = useState<LegalDocKey>(null);

  const displayName = certificateName.trim() || 'Your Full Name';

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // Course features: staggered upward reveal without CSS transition conflict
        gsap.from('.feature-card-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.features-grid-trigger',
            start: 'top 96%',
            fastScrollEnd: true,
            once: true,
          },
        });

        // Interactive certificate: left controls from left, certificate mockup from right
        gsap.from('.cert-left-reveal', {
          x: -44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cert-box-trigger',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.cert-right-reveal', {
          x: 44,
          scale: 0.96,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.cert-box-trigger',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        // Pricing section: left details from left, tuition card rising from below
        gsap.from('.pricing-left-reveal', {
          x: -44,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#pricing',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.pricing-card-reveal', {
          y: 48,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#pricing',
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        });

        // FAQ heading + staggered accordion items
        gsap.from('.faq-heading-reveal', {
          y: 28,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#faqs',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.faq-item-reveal', {
          y: 32,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.faq-list-trigger',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });

        // Final CTA: text from left, artist from bottom/right with parallax
        gsap.from('.final-cta-copy', {
          x: -44,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.final-cta-trigger',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.final-cta-artist', {
          y: 52,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.final-cta-trigger',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* SECTION 21 & 22: COURSE FEATURES + INTERACTIVE CERTIFICATE PREVIEW (Blush Swirl Alternating Backdrop) */}
      <section className="ouj-blush-swirl border-t border-[#F4DCE6] py-12 sm:py-16 md:py-18 lg:py-20">
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          {/* Course Features */}
          <div className="features-grid-trigger mb-10 grid grid-cols-1 gap-5 sm:mb-14 sm:grid-cols-2 md:grid-cols-4 md:gap-3 lg:gap-6">
            {COURSE_FEATURES.map((feat) => (
              <div key={feat.title} className="feature-card-reveal flex">
                <div className="group flex w-full flex-col rounded-[24px] border border-[#F4DCE6] bg-white p-5 text-center shadow-[0_12px_32px_rgba(220,59,118,0.07)] transition-all duration-300 hover:-translate-y-1 hover:border-[#DF467D]/60 hover:shadow-[0_20px_48px_rgba(220,59,118,0.14)] md:p-4 lg:p-7">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#FA84AF] via-[#EE518A] to-[#D83B74] text-white shadow-[0_10px_24px_rgba(220,59,118,0.28)] transition-transform duration-300 group-hover:scale-105 lg:h-14 lg:w-14">
                    {feat.icon}
                  </div>
                  <h3 className="mt-4 font-display text-base font-medium text-[#2F1A24] lg:mt-5 lg:text-xl">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-[11.5px] leading-relaxed text-[#5C3D4C] lg:text-sm">
                    {feat.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Certificate Preview */}
          <div className="cert-box-trigger grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[#F4DCE6] bg-white p-5 shadow-[0_18px_50px_rgba(216,72,126,0.08)] sm:rounded-[32px] sm:p-6 md:grid-cols-12 md:gap-6 lg:gap-12 lg:p-14">
            <div className="cert-left-reveal md:col-span-5">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Certificate Design Preview
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.1] font-medium text-[#260718]">
                Preview Your Name on the OUJ Certificate
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E3B4D]">
                Type your name below to preview how the OUJ certificate layout
                displays graduate names once course completion requirements are
                met.
              </p>

              <div className="mt-6 sm:mt-7">
                <label
                  htmlFor="ouj-cert-name"
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#260718] uppercase"
                >
                  Enter Your Name
                </label>
                <input
                  id="ouj-cert-name"
                  type="text"
                  maxLength={42}
                  value={certificateName}
                  onChange={(e) => setCertificateName(e.target.value)}
                  placeholder="Type your full name..."
                  className="w-full rounded-xl border border-[#F4DCE6] bg-white px-4 py-3.5 text-base font-medium text-[#260718] placeholder-[#A78B98] focus:border-[#F01E76] focus:outline-none sm:text-sm"
                />
              </div>

              <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-[#5E3B4D] uppercase">
                DESIGN PREVIEW — NOT AN OFFICIALLY ISSUED CERTIFICATE.
              </p>
            </div>

            {/* Ivory & Champagne Gold Certificate Canvas */}
            <div className="cert-right-reveal md:col-span-7">
              <div className="relative rounded-2xl bg-[#FCF8F2] p-3 shadow-[0_24px_60px_rgba(47,26,36,0.1)] sm:p-4 lg:p-6">
                <div className="border-2 border-[#D4AD79] p-1.5 sm:p-2">
                  <div className="border border-[#D4AD79]/55 px-4 py-7 text-center sm:px-6 sm:py-9 lg:px-12 lg:py-14">
                    <p className="text-[10px] font-semibold tracking-[0.22em] text-[#5E3B4D] uppercase lg:tracking-[0.32em]">
                      OUJ — Online Beautician Academy
                    </p>
                    <p className="mt-3 font-display text-xs tracking-[0.16em] text-[#D81868] uppercase lg:tracking-[0.22em]">
                      Certificate of Completion Preview
                    </p>

                    <p className="mt-6 text-xs tracking-widest text-[#5E3B4D] uppercase sm:mt-7">
                      This certifies that
                    </p>

                    <p className="mt-3 min-h-[2.5rem] break-words border-b border-[#D4AD79]/60 pb-2 font-display text-[clamp(1.35rem,3.4vw,2.6rem)] font-medium italic text-[#260718]">
                      {displayName}
                    </p>

                    <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#5E3B4D]">
                      Has fulfilled the structured 28-class curriculum in
                      Beauty Foundations, Base &amp; Complexion, Eye Artistry,
                      Bridal &amp; Soft Glam, and Professional Practice.
                    </p>

                    <div className="mt-7 grid grid-cols-1 items-center gap-4 border-t border-[#D4AD79]/35 pt-6 text-center text-[11px] text-[#5E3B4D] sm:mt-8 sm:grid-cols-3 sm:gap-3 sm:text-left lg:mt-9 lg:gap-6">
                      <div>
                        <span className="block font-display text-sm italic text-[#260718]">
                          OUJ Academy Faculty
                        </span>
                        <span>Academic Oversight</span>
                      </div>

                      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AD79] text-[#D4AD79]">
                        <Award className="h-5 w-5" />
                      </div>

                      <div className="sm:text-right">
                        <span className="block font-semibold tracking-wider text-[#260718] uppercase">
                          Design Preview
                        </span>
                        <span>Not Officially Issued</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 23: PRICING SECTION (Picture 2 Cinematic Dark Plum Backdrop + Hot-Pink Tuition Highlight Card) */}
      <section
        id="pricing"
        className="relative z-20 overflow-hidden bg-gradient-to-br from-[#2B0719] via-[#1C0411] to-[#11020A] py-16 text-white sm:py-24 md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F01E76]/22 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.24em] text-[#FF69AA] uppercase">
                Course Investment
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.9rem,3.6vw,3.2rem)] leading-[1.08] font-medium text-white">
                Complete Program{' '}
                <span className="italic text-[#FF3C91]">Enrollment</span>
              </h2>
            </div>
            <p className="text-sm font-medium text-white/75">
              One transparent tuition fee for the full 28-class syllabus
            </p>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-6 rounded-[24px] border border-white/15 bg-white p-5 text-[#260718] shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:rounded-[32px] sm:p-6 md:grid-cols-12 md:gap-6 lg:gap-8 lg:p-10">
            {/* Left Details & Syllabus Inclusions */}
            <div className="pricing-left-reveal flex flex-col justify-between md:col-span-7">
              <div>
                <h3 className="font-display text-2xl font-medium text-[#260718] lg:text-3xl">
                  Complete Online Beautician Course
                </h3>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-[#5E3B4D]">
                  Structured access to all six progressive modules from home —
                  covering skin care preparation, base color theory, soft glam,
                  bridal looks, hygiene, and home studio guidance.
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-3 text-xs text-[#260718] sm:grid-cols-2 lg:gap-3.5 lg:text-sm">
                  {[
                    '28 structured online classes',
                    '6 progressive beauty modules',
                    'Online access from home',
                    'Brush & product checklist',
                    'Learning community access',
                    'Certificate eligibility upon completion',
                  ].map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FCE7F0] text-[#D81868]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Vibrant Hot-Pink Tuition Panel */}
            <div className="pricing-card-reveal flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#FF549D] via-[#EE267A] to-[#D61466] p-6 text-white shadow-[0_20px_48px_rgba(238,38,122,0.34)] md:p-5 lg:p-7 md:col-span-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.2em] text-white/90 uppercase">
                  Full Program Fee
                </p>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-semibold tabular-nums whitespace-nowrap text-white md:text-[1.75rem] min-[740px]:text-[2.15rem] lg:text-5xl">
                    PKR 14,999
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-white/90">
                  Submit your enrollment inquiry to receive confirmed payment
                  instructions and onboarding support from our team.
                </p>
              </div>

              <button
                type="button"
                onClick={onEnrollClick}
                className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-white px-5 py-3.5 text-xs font-bold tracking-[0.16em] text-[#D81868] uppercase shadow-[0_14px_30px_rgba(38,7,24,0.22)] transition-all hover:bg-[#FFF5F8] hover:scale-[1.01] lg:px-6 lg:py-4 cursor-pointer whitespace-nowrap"
              >
                <span>Enroll Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 24: FAQ SECTION (Picture 3 Blush Swirl Elegance) */}
      <section id="faqs" className="ouj-blush-swirl py-16 sm:py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[920px] px-4 sm:px-8">
          <div className="mb-10 text-center sm:mb-12">
            <p className="faq-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
              Questions &amp; Clarity
            </p>
            <h2 className="faq-heading-reveal mt-3 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium text-[#260718]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="faq-list-trigger space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="faq-item-reveal overflow-hidden rounded-2xl border border-[#F4DCE6] bg-white shadow-[0_6px_20px_rgba(38,7,24,0.05)]"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      setOpenFaqId(isOpen ? null : faq.id);
                      setTimeout(() => ScrollTrigger.refresh(), 60);
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5 cursor-pointer"
                  >
                    <span className="font-display text-base font-medium text-[#260718] sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F01E76] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#F4DCE6] bg-[#FFF8FA] px-4 py-4 text-sm leading-relaxed text-[#5E3B4D] sm:px-6">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 25: FINAL CINEMATIC CTA (Picture 1 Luminous Pink Promotional Spotlight) */}
      <section className="final-cta-trigger overflow-hidden bg-gradient-to-br from-[#FF6CB0] via-[#F02A7E] to-[#DC166B] py-16 text-white sm:py-20 md:py-24">
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="relative grid grid-cols-1 items-center gap-8 overflow-hidden rounded-[26px] bg-white px-5 pt-8 pb-0 text-[#260718] shadow-[0_28px_72px_rgba(88,6,40,0.3)] sm:rounded-[36px] sm:px-7 sm:pt-10 md:grid-cols-12 md:gap-6 md:py-0 lg:gap-10 lg:px-12">
            <div className="relative z-10 md:col-span-7 md:py-10 lg:py-16">
              <p className="final-cta-copy text-xs font-semibold tracking-[0.26em] text-[#D81868] uppercase">
                Begin With OUJ
              </p>
              <h2 className="final-cta-copy mt-4 font-display text-[clamp(1.9rem,3.8vw,3.6rem)] leading-[1.06] font-medium tracking-wide text-[#260718]">
                Your Passion for Beauty{' '}
                <span className="italic text-[#F01E76]">
                  Deserves a Beginning.
                </span>
              </h2>
              <p className="final-cta-copy mt-4 max-w-xl text-[15px] leading-relaxed text-[#5E3B4D] sm:mt-5 sm:text-base">
                Take your first step into structured beauty education today.
                Share your enrollment inquiry and let our team guide you
                forward.
              </p>

              <div className="final-cta-copy mt-7 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center md:flex-nowrap md:gap-2 lg:gap-4">
                <button
                  type="button"
                  onClick={onEnrollClick}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FF4797] to-[#E2176D] px-7 py-4 text-xs font-bold tracking-[0.14em] text-white uppercase shadow-[0_14px_30px_rgba(240,30,118,0.36)] transition-all hover:brightness-110 sm:w-auto md:px-4 md:py-3 md:text-[10.5px] min-[740px]:px-5 min-[740px]:py-3.5 min-[740px]:text-[11px] lg:gap-2.5 lg:px-8 lg:py-4 lg:text-xs lg:tracking-[0.16em] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreCurriculum}
                  className="w-full rounded-full border border-[#F4DCE6] bg-[#FFF8FA] px-6 py-4 text-center text-xs font-semibold tracking-[0.14em] text-[#260718] uppercase transition-colors hover:border-[#F01E76] hover:text-[#D81868] sm:w-auto md:px-4 md:py-3 md:text-[10.5px] min-[740px]:px-5 min-[740px]:py-3.5 min-[740px]:text-[11px] lg:px-7 lg:py-4 lg:text-xs lg:tracking-[0.16em] cursor-pointer whitespace-nowrap shrink-0"
                >
                  Explore the Curriculum
                </button>
              </div>
            </div>

            <div className="final-cta-artist relative flex items-end justify-center md:col-span-5 md:h-full">
              <div
                aria-hidden="true"
                className="absolute bottom-2 h-56 w-56 rounded-full bg-gradient-to-br from-[#FF84BA] to-[#F01E76]/75 blur-2xl sm:h-72 sm:w-72"
              />
              <img
                src={ASSETS.makeupArtistPng}
                alt="OUJ beauty artist portrait"
                className="relative z-10 max-h-[300px] w-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(38,7,24,0.22)] sm:max-h-[360px] lg:max-h-[430px]"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 26: FOOTER (Picture 3 Sleek Dark Luxury Espresso-Plum Editorial Footer) */}
      <footer className="relative z-20 border-t border-white/15 bg-[#1B0410] pt-16 pb-10 text-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border-b border-white/15 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="font-display text-3xl font-normal tracking-[0.26em] text-white">
                OUJ
              </span>
              <p className="mt-1.5 text-xs tracking-[0.2em] text-[#FF69AA] uppercase">
                Online Beautician Academy
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                Structured online beauty and makeup education designed to help
                learners build practical skills and confidence from home.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#FF69AA] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  <a href="#home" className="hover:text-[#FF78B4]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#FF78B4]">
                    About Academy
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:text-[#FF78B4]">
                    28-Class Curriculum
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#FF78B4]">
                    Beauty Lookbook
                  </a>
                </li>
                <li>
                  <a href="#enroll" className="hover:text-[#FF78B4]">
                    Enrollment Inquiry
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#FF69AA] uppercase">
                Official Contact &amp; Community
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                <li>
                  WhatsApp:{' '}
                  <span className="font-medium text-white">
                    {officialWhatsApp || '[OFFICIAL WHATSAPP BUSINESS NUMBER]'}
                  </span>
                </li>
                <li>
                  Email:{' '}
                  <span className="font-medium text-white">
                    admissions@oujacademy.com
                  </span>
                </li>
                <li>Community: [Official OUJ Student Community Link]</li>
                <li>Social: [Official Instagram / YouTube / Facebook Links]</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/70 sm:flex-row sm:items-center">
            <p>
              &copy; {new Date().getFullYear()} OUJ — Online Beautician Academy.
              All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('refund')}
                className="hover:text-white cursor-pointer"
              >
                Refund Policy
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="hover:text-white cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Information Modal */}
      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2F1A24]/60 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-[#F4DCE6] bg-white p-5 text-[#260718] shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#F4DCE6] pb-4">
              <h3 className="font-display text-2xl font-medium">
                {legalModal === 'privacy'
                  ? 'Privacy Policy'
                  : legalModal === 'refund'
                  ? 'Refund Policy'
                  : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setLegalModal(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full text-[#5E3B4D] hover:bg-[#FCEAF0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5C3D4C]">
              {legalModal === 'privacy' && (
                <p>
                  Personal information submitted through the OUJ enrollment
                  inquiry form (name, WhatsApp number, email address, and
                  learning goals) is used solely to communicate enrollment
                  guidance and admissions updates. OUJ does not sell or share
                  applicant details with unrelated third parties.
                </p>
              )}
              {legalModal === 'refund' && (
                <p>
                  Official tuition refund and deferral terms are governed by
                  OUJ&apos;s published enrollment agreement. Prospective
                  students receive full written confirmation of applicable
                  terms prior to completing fee payment.
                </p>
              )}
              {legalModal === 'terms' && (
                <p>
                  Enrollment provides personal, non-transferable access to the
                  OUJ online curriculum. Certificate eligibility requires
                  completing applicable course requirements as defined by the
                  academy.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
