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
        // Course features: staggered upward reveal
        gsap.from('.feature-card-reveal', {
          y: 44,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.features-grid-trigger',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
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
      {/* SECTION 21 & 22: COURSE FEATURES + INTERACTIVE CERTIFICATE PREVIEW (Crisp White Background) */}
      <section className="bg-white py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Course Features */}
          <div className="features-grid-trigger mb-20 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {COURSE_FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="feature-card-reveal rounded-2xl border border-[#351C2A]/10 bg-[#FFF5F8]/70 p-6 transition-colors hover:border-[#F16B9B]/50"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#D83F7D] shadow-sm">
                  {feat.icon}
                </div>
                <h3 className="mt-5 font-display text-xl font-medium text-[#351C2A]">
                  {feat.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5B3B4C]">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

          {/* Interactive Certificate Preview */}
          <div className="cert-box-trigger grid grid-cols-1 items-center gap-12 rounded-[32px] border border-[#351C2A]/10 bg-[#FFF5F8] p-7 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="cert-left-reveal lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Certificate Design Preview
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.1] font-medium text-[#351C2A]">
                Preview Your Name on the OUJ Certificate
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5B3B4C]">
                Type your name below to preview how the OUJ certificate layout
                displays graduate names once course completion requirements are
                met.
              </p>

              <div className="mt-7">
                <label
                  htmlFor="ouj-cert-name"
                  className="mb-2 block text-xs font-semibold tracking-[0.16em] text-[#351C2A] uppercase"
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
                  className="w-full rounded-xl border border-[#351C2A]/20 bg-white px-4 py-3.5 text-sm font-medium text-[#351C2A] placeholder-[#A78B98] focus:border-[#D83F7D] focus:outline-none"
                />
              </div>

              <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-[#6D4E5E] uppercase">
                DESIGN PREVIEW — NOT AN OFFICIALLY ISSUED CERTIFICATE.
              </p>
            </div>

            {/* Ivory & Champagne Gold Certificate Canvas */}
            <div className="cert-right-reveal lg:col-span-7">
              <div className="relative rounded-2xl bg-[#FCF8F2] p-4 shadow-[0_24px_60px_rgba(53,28,42,0.12)] sm:p-6">
                <div className="border-2 border-[#D4AD79] p-2">
                  <div className="border border-[#D4AD79]/55 px-6 py-10 text-center sm:px-12 sm:py-14">
                    <p className="text-[10px] font-semibold tracking-[0.32em] text-[#6D4E5E] uppercase">
                      OUJ — Online Beautician Academy
                    </p>
                    <p className="mt-3 font-display text-xs tracking-[0.22em] text-[#D83F7D] uppercase">
                      Certificate of Completion Preview
                    </p>

                    <p className="mt-7 text-xs tracking-widest text-[#6D4E5E] uppercase">
                      This certifies that
                    </p>

                    <p className="mt-3 min-h-[2.75rem] border-b border-[#D4AD79]/60 pb-2 font-display text-[clamp(1.65rem,3.2vw,2.6rem)] font-medium italic text-[#351C2A]">
                      {displayName}
                    </p>

                    <p className="mx-auto mt-5 max-w-md text-xs leading-relaxed text-[#5B3B4C]">
                      Has fulfilled the structured 28-class curriculum in
                      Beauty Foundations, Base &amp; Complexion, Eye Artistry,
                      Bridal &amp; Soft Glam, and Professional Practice.
                    </p>

                    <div className="mt-9 flex flex-wrap items-end justify-between gap-6 border-t border-[#D4AD79]/35 pt-6 text-left text-[11px] text-[#6D4E5E]">
                      <div>
                        <span className="block font-display text-sm italic text-[#351C2A]">
                          OUJ Academy Faculty
                        </span>
                        <span>Academic Oversight</span>
                      </div>

                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AD79] text-[#D4AD79]">
                        <Award className="h-5 w-5" />
                      </div>

                      <div className="text-right">
                        <span className="block font-semibold tracking-wider text-[#351C2A] uppercase">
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

      {/* SECTION 23: PRICING SECTION (Deep Plum Contrast) */}
      <section
        id="pricing"
        className="relative z-20 overflow-hidden bg-[#351C2A] py-24 text-white md:py-32"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E84D8A]/15 blur-[130px]"
        />
        <div className="relative mx-auto max-w-[1120px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-10 rounded-[32px] border border-[#D4AD79]/35 bg-white/[0.04] p-8 backdrop-blur-md sm:p-12 lg:grid-cols-12">
            <div className="pricing-left-reveal lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.24em] text-[#D4AD79] uppercase">
                Course Investment
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.08] font-medium text-white">
                Complete Online Beautician Course
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/78">
                One transparent tuition fee gives you structured access to the
                entire 28-class learning path from home.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3.5 text-sm text-white/90 sm:grid-cols-2">
                {[
                  '28 structured online classes',
                  '6 progressive beauty modules',
                  'Online access from home',
                  'Brush & product checklist',
                  'Learning community access',
                  'Certificate eligibility upon completion',
                ].map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E84D8A]/25 text-[#FCE7EF]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pricing-card-reveal rounded-2xl border border-white/15 bg-white p-8 text-[#351C2A] lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D83F7D] uppercase">
                Full Program Fee
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-4xl font-semibold tabular-nums text-[#351C2A] sm:text-5xl">
                  PKR 14,999
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#5B3B4C]">
                Submit your enrollment inquiry to receive confirmed payment
                instructions and onboarding support from our team.
              </p>

              <button
                type="button"
                onClick={onEnrollClick}
                className="mt-7 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#D83F7D] px-6 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-[0_14px_30px_rgba(216,63,125,0.3)] transition-colors hover:bg-[#351C2A] cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 24: FAQ SECTION (Light Rose Background) */}
      <section id="faqs" className="bg-[#FCE7EF]/60 py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[920px] px-5 sm:px-8">
          <div className="mb-12 text-center">
            <p className="faq-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
              Questions &amp; Clarity
            </p>
            <h2 className="faq-heading-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-medium text-[#351C2A]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="faq-list-trigger space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="faq-item-reveal overflow-hidden rounded-2xl border border-[#351C2A]/12 bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      setOpenFaqId(isOpen ? null : faq.id);
                      setTimeout(() => ScrollTrigger.refresh(), 60);
                    }}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-lg font-medium text-[#351C2A] sm:text-xl">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#D83F7D] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#351C2A]/10 px-6 py-4 text-sm leading-relaxed text-[#5B3B4C]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 25: FINAL CINEMATIC CTA (Soft Blush Framing Deep Plum Campaign Card) */}
      <section className="final-cta-trigger overflow-hidden bg-[#FFF5F8] py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="relative grid grid-cols-1 items-center gap-10 overflow-hidden rounded-[36px] border border-[#D4AD79]/40 bg-[#351C2A] px-7 py-14 text-white sm:px-12 lg:grid-cols-12 lg:py-0">
            <div className="relative z-10 lg:col-span-7 lg:py-20">
              <p className="final-cta-copy text-xs font-semibold tracking-[0.26em] text-[#D4AD79] uppercase">
                Begin With OUJ
              </p>
              <h2 className="final-cta-copy mt-4 font-display text-[clamp(2.2rem,4.2vw,3.8rem)] leading-[1.05] font-medium tracking-wide text-white">
                Your Passion for Beauty Deserves a Beginning.
              </h2>
              <p className="final-cta-copy mt-5 max-w-xl text-base leading-relaxed text-white/80">
                Take your first step into structured beauty education today.
                Share your enrollment inquiry and let our team guide you
                forward.
              </p>

              <div className="final-cta-copy mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onEnrollClick}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#E84D8A] px-8 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-[0_14px_34px_rgba(232,77,138,0.4)] transition-colors hover:bg-[#F16B9B] cursor-pointer whitespace-nowrap"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onExploreCurriculum}
                  className="rounded-full border border-white/30 px-7 py-4 text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-[#D4AD79] hover:text-[#FCE7EF] cursor-pointer whitespace-nowrap"
                >
                  Explore the Curriculum
                </button>
              </div>
            </div>

            <div className="final-cta-artist relative flex items-end justify-center lg:col-span-5 lg:h-full">
              <div
                aria-hidden="true"
                className="absolute bottom-0 h-80 w-80 rounded-full bg-[#F16B9B]/25 blur-3xl"
              />
              <img
                src={ASSETS.makeupArtistPng}
                alt="OUJ beauty artist portrait"
                className="relative z-10 max-h-[460px] w-auto object-contain object-bottom"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 26: FOOTER */}
      <footer className="relative z-20 border-t border-[#D4AD79]/30 bg-[#351C2A] pt-16 pb-10 text-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="font-display text-3xl font-semibold tracking-[0.14em] text-white">
                OUJ
              </span>
              <p className="mt-1 text-xs tracking-[0.2em] text-[#D4AD79] uppercase">
                Online Beautician Academy
              </p>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
                Structured online beauty and makeup education designed to help
                learners build practical skills and confidence from home.
              </p>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AD79] uppercase">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#home" className="hover:text-[#FCE7EF]">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#FCE7EF]">
                    About Academy
                  </a>
                </li>
                <li>
                  <a href="#curriculum" className="hover:text-[#FCE7EF]">
                    28-Class Curriculum
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="hover:text-[#FCE7EF]">
                    Beauty Lookbook
                  </a>
                </li>
                <li>
                  <a href="#enroll" className="hover:text-[#FCE7EF]">
                    Enrollment Inquiry
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-xs font-semibold tracking-[0.2em] text-[#D4AD79] uppercase">
                Official Contact &amp; Community
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  WhatsApp:{' '}
                  <span className="text-white">
                    {officialWhatsApp || '[OFFICIAL WHATSAPP BUSINESS NUMBER]'}
                  </span>
                </li>
                <li>
                  Email:{' '}
                  <span className="text-white">admissions@oujacademy.com</span>
                </li>
                <li>Community: [Official OUJ Student Community Link]</li>
                <li>Social: [Official Instagram / YouTube / Facebook Links]</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/60 sm:flex-row sm:items-center">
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#351C2A]/75 p-4 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-w-lg rounded-3xl border border-[#D4AD79]/40 bg-white p-7 text-[#351C2A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#351C2A]/10 pb-4">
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
                className="rounded-full p-1.5 text-[#5B3B4C] hover:bg-[#FCE7EF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#5B3B4C]">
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
