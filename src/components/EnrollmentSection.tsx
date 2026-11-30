import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Loader2, ShieldCheck } from 'lucide-react';
import { ASSETS, COUNTRY_CODES, LEARNING_GOALS } from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

export interface SubmissionResult {
  saved: boolean;
  lead: {
    referenceCode: string;
    fullName: string;
    whatsappFormatted: string;
    email: string;
    learningGoal: string;
    createdAt: string;
    leadStatus: string;
  };
  notifications: {
    whatsapp: {
      status: 'sent' | 'failed' | 'not_configured';
      messageId: string | null;
      error: string | null;
    };
    email: {
      status: 'sent' | 'failed' | 'not_configured';
      messageId: string | null;
      error: string | null;
    };
    adminNotification: {
      status: 'sent' | 'failed' | 'not_configured';
      messageId: string | null;
      error: string | null;
    };
  };
  officialWhatsAppNumber: string | null;
}

interface EnrollmentSectionProps {
  onSuccess: (result: SubmissionResult) => void;
}

export const EnrollmentSection: React.FC<EnrollmentSectionProps> = ({ onSuccess }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+92');
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');
  const [learningGoal, setLearningGoal] = useState<string>(LEARNING_GOALS[0]);
  const [message, setMessage] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState<string | null>(null);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.enroll-left-reveal', {
          x: -44,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.enroll-img-mask', {
          clipPath: 'inset(14% 0% 0% 0% round 24px)',
          opacity: 0,
          y: 28,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.enroll-img-mask',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.enroll-form-card', {
          x: 44,
          y: 24,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: root,
            start: 'top 76%',
            toggleActions: 'play none none reverse',
          },
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const validateClient = (): boolean => {
    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    const digits = whatsappNumber.replace(/\D/g, '').replace(/^0+/, '');
    if (digits.length < 7 || digits.length > 14) {
      errors.whatsappNumber = 'Please enter a valid WhatsApp number (7–14 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!learningGoal) {
      errors.learningGoal = 'Please select your preferred learning goal.';
    }
    if (!consentAccepted) {
      errors.consentAccepted =
        'Please confirm permission for OUJ to contact you regarding enrollment.';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError(null);

    if (!validateClient()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          countryCode,
          whatsappNumber: whatsappNumber.trim(),
          email: email.trim(),
          learningGoal,
          message: message.trim(),
          consentAccepted,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setServerError(data.error || 'Could not submit your enrollment inquiry.');
        return;
      }

      onSuccess(data as SubmissionResult);
    } catch {
      setServerError(
        'Network error while connecting to OUJ admissions server. Please check your connection and try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="enroll"
      ref={sectionRef}
      className="ouj-blush-swirl relative overflow-hidden py-16 sm:py-20 md:py-28"
    >
      <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-8 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Left Editorial Column — Conversion Context & Blush Highlights Panel */}
          <div className="flex flex-col justify-between md:col-span-5">
            <div>
              <p className="enroll-left-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Enrollment Inquiry
              </p>
              <h2 className="enroll-left-reveal mt-3 font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.08] font-semibold text-[#260718]">
                Your Beauty Journey Starts Here.
              </h2>
              <p className="enroll-left-reveal mt-4 text-[15px] leading-[1.7] text-[#5E3B4D] sm:text-base">
                Take the first step towards learning professional beauty and
                makeup skills. Share your details and our team will guide you
                through the enrollment process.
              </p>

              {/* Champagne-Blush Summary Panel */}
              <dl className="enroll-left-reveal mt-7 space-y-3 rounded-2xl border border-[#EAD0B8] bg-gradient-to-br from-[#FDF2F6] via-[#FFF9FA] to-[#F9EADA]/65 p-5 shadow-[0_10px_28px_rgba(220,59,118,0.06)] sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#F4DCE6] pb-3 text-sm">
                  <dt className="text-[#5E3B4D]">Program Structure</dt>
                  <dd className="font-semibold tabular-nums text-[#260718]">
                    28 Online Classes · 6 Modules
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#F4DCE6] pb-3 text-sm">
                  <dt className="text-[#5E3B4D]">Complete Course Fee</dt>
                  <dd className="font-semibold tabular-nums text-[#D81868]">
                    PKR 14,999
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm">
                  <dt className="text-[#5E3B4D]">Guidance Channel</dt>
                  <dd className="font-semibold text-[#260718]">
                    WhatsApp &amp; Email Confirmation
                  </dd>
                </div>
              </dl>
            </div>

            {/* Luxury Editorial Cosmetic Photography */}
            <div className="enroll-img-mask relative mt-8 hidden overflow-hidden rounded-3xl border border-[#F4DCE6] md:block">
              <img
                src={ASSETS.luxuryCosmeticsPink}
                alt="Luxury rose-gold beauty and complexion essentials"
                className="h-64 w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#260718]/75 via-[#260718]/15 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#FCE0EB] uppercase">
                  Direct Admissions Support
                </p>
                <p className="mt-1 text-sm text-white/95">
                  Receive course guidance, payment instructions, and onboarding
                  steps directly on WhatsApp and email.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Conversion-Focused Editorial Lead Form */}
          <div className="enroll-form-card md:col-span-7">
            <div className="relative h-full rounded-[24px] border border-[#F4DCE6] bg-[#FFF8FA] p-5 shadow-[0_24px_60px_rgba(216,72,126,0.08)] sm:rounded-[28px] sm:p-7 lg:p-12">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#F4DCE6] pb-5">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#2F1A24]">
                    Request Enrollment Guidance
                  </h3>
                  <p className="mt-1 text-sm text-[#6D4E5E]">
                    Complete all required details below to register your inquiry.
                  </p>
                </div>
                <span className="font-display text-lg font-medium italic text-[#D8487E]">
                  OUJ Admissions
                </span>
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="mb-6 rounded-2xl border border-[#DF5388]/40 bg-[#FCEAF0] px-4 py-3.5 text-sm font-medium text-[#2F1A24]"
                >
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="ouj-full-name"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#2F1A24] uppercase"
                  >
                    Full Name <span className="text-[#D8487E]">*</span>
                  </label>
                  <input
                    id="ouj-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (fieldErrors.fullName) {
                        setFieldErrors((prev) => ({ ...prev, fullName: '' }));
                      }
                    }}
                    placeholder="Enter your full name"
                    className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base text-[#260718] placeholder-[#A78B98] transition-colors focus:outline-none sm:text-sm ${
                      fieldErrors.fullName
                        ? 'border-[#D81868] ring-1 ring-[#D81868]'
                        : 'border-[#F4DCE6] focus:border-[#F01E76]'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#D81868]">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. WhatsApp Number with Country Code + 3. Email Address */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-12 md:gap-4 lg:gap-5">
                  <div className="md:col-span-7 lg:col-span-6">
                    <label
                      htmlFor="ouj-whatsapp"
                      className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#260718] uppercase"
                    >
                      WhatsApp Number <span className="text-[#D81868]">*</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-20 shrink-0 rounded-xl border border-[#F4DCE6] bg-white px-2 py-3.5 text-base font-medium text-[#260718] focus:border-[#F01E76] focus:outline-none min-[720px]:w-24 lg:w-28 sm:px-2.5 sm:text-sm"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        id="ouj-whatsapp"
                        type="tel"
                        inputMode="tel"
                        required
                        value={whatsappNumber}
                        onChange={(e) => {
                          setWhatsappNumber(e.target.value);
                          if (fieldErrors.whatsappNumber) {
                            setFieldErrors((prev) => ({
                              ...prev,
                              whatsappNumber: '',
                            }));
                          }
                        }}
                        placeholder="300 1234567"
                        className={`min-w-0 flex-1 rounded-xl border bg-white px-3.5 py-3.5 text-base tabular-nums text-[#260718] placeholder-[#A78B98] transition-colors focus:outline-none sm:text-sm lg:px-4 ${
                          fieldErrors.whatsappNumber
                            ? 'border-[#D81868] ring-1 ring-[#D81868]'
                            : 'border-[#F4DCE6] focus:border-[#F01E76]'
                        }`}
                      />
                    </div>
                    {fieldErrors.whatsappNumber && (
                      <p className="mt-1.5 text-xs font-medium text-[#D81868]">
                        {fieldErrors.whatsappNumber}
                      </p>
                    )}
                  </div>

                  <div className="md:col-span-5 lg:col-span-6">
                    <label
                      htmlFor="ouj-email"
                      className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#260718] uppercase"
                    >
                      Email Address <span className="text-[#D81868]">*</span>
                    </label>
                    <input
                      id="ouj-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: '' }));
                        }
                      }}
                      placeholder="you@example.com"
                      className={`w-full rounded-xl border bg-white px-4 py-3.5 text-base text-[#260718] placeholder-[#A78B98] transition-colors focus:outline-none sm:text-sm ${
                        fieldErrors.email
                          ? 'border-[#D81868] ring-1 ring-[#D81868]'
                          : 'border-[#F4DCE6] focus:border-[#F01E76]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#D81868]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. Preferred Learning Goal */}
                <div>
                  <label
                    htmlFor="ouj-goal"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#260718] uppercase"
                  >
                    Preferred Learning Goal{' '}
                    <span className="text-[#D81868]">*</span>
                  </label>
                  <select
                    id="ouj-goal"
                    value={learningGoal}
                    onChange={(e) => setLearningGoal(e.target.value)}
                    className="w-full rounded-xl border border-[#F4DCE6] bg-white px-4 py-3.5 text-base text-[#260718] focus:border-[#F01E76] focus:outline-none sm:text-sm"
                  >
                    {LEARNING_GOALS.map((goal) => (
                      <option key={goal} value={goal}>
                        {goal}
                      </option>
                    ))}
                  </select>
                </div>

                {/* 5. Optional Additional Message */}
                <div>
                  <label
                    htmlFor="ouj-message"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#260718] uppercase"
                  >
                    Additional Message{' '}
                    <span className="font-normal text-[#5E3B4D] normal-case">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="ouj-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your questions or preferred learning schedule..."
                    className="w-full resize-none rounded-xl border border-[#F4DCE6] bg-white px-4 py-3 text-base text-[#260718] placeholder-[#A78B98] transition-colors focus:border-[#F01E76] focus:outline-none sm:text-sm"
                  />
                </div>

                {/* Consent Checkbox */}
                <div>
                  <label className="flex cursor-pointer items-start gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={consentAccepted}
                      onClick={() => {
                        setConsentAccepted((v) => !v);
                        if (fieldErrors.consentAccepted) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            consentAccepted: '',
                          }));
                        }
                      }}
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                        consentAccepted
                          ? 'border-[#DF5388] bg-[#DF5388] text-white'
                          : 'border-[#EBC7D6] bg-white'
                      }`}
                    >
                      {consentAccepted && <Check className="h-3.5 w-3.5" />}
                    </button>
                    <span className="text-xs leading-relaxed text-[#5C3D4C]">
                      I consent to OUJ — Online Beautician Academy sending my
                      enrollment confirmation and admissions guidance via WhatsApp
                      and email.
                    </span>
                  </label>
                  {fieldErrors.consentAccepted && (
                    <p className="mt-1.5 text-xs font-medium text-[#D8487E]">
                      {fieldErrors.consentAccepted}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#F6669A] to-[#DC3B76] px-8 py-4.5 text-xs font-semibold tracking-[0.16em] text-white uppercase shadow-[0_14px_30px_rgba(220,59,118,0.3)] transition-all duration-300 hover:brightness-105 hover:shadow-[0_18px_36px_rgba(220,59,118,0.4)] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting Your Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit My Details</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-2 pt-1 text-center text-xs text-[#6D4E5E]">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#DF5388]" />
                  <span>
                    Your information will only be used to contact you regarding
                    OUJ enrollment.
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
