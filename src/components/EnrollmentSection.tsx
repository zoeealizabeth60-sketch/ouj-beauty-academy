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
      className="relative overflow-hidden bg-white py-20 md:py-28"
    >
      <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column — Conversion Context & Photography */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="enroll-left-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Enrollment Inquiry
              </p>
              <h2 className="enroll-left-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#351C2A]">
                Your Beauty Journey Starts Here.
              </h2>
              <p className="enroll-left-reveal mt-5 text-base leading-[1.7] text-[#5B3B4C]">
                Take the first step towards learning professional beauty and
                makeup skills. Share your details and our team will guide you
                through the enrollment process.
              </p>

              {/* Editorial Summary Rows */}
              <dl className="enroll-left-reveal mt-8 divide-y divide-[#351C2A]/10 border-y border-[#351C2A]/10">
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <dt className="text-[#6D4E5E]">Program Structure</dt>
                  <dd className="font-semibold tabular-nums text-[#351C2A]">
                    28 Online Classes · 6 Modules
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <dt className="text-[#6D4E5E]">Complete Course Fee</dt>
                  <dd className="font-semibold tabular-nums text-[#D83F7D]">
                    PKR 14,999
                  </dd>
                </div>
                <div className="flex items-center justify-between py-3.5 text-sm">
                  <dt className="text-[#6D4E5E]">Guidance Channel</dt>
                  <dd className="font-semibold text-[#351C2A]">
                    WhatsApp &amp; Email Confirmation
                  </dd>
                </div>
              </dl>
            </div>

            {/* Luxury Editorial Cosmetic Photography */}
            <div className="enroll-img-mask relative mt-8 hidden overflow-hidden rounded-3xl border border-[#F16B9B]/20 lg:block">
              <img
                src={ASSETS.luxuryCosmeticsPink}
                alt="Luxury rose-gold beauty and complexion essentials"
                className="h-64 w-full object-cover"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#351C2A]/80 via-[#351C2A]/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 text-white">
                <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D4AD79] uppercase">
                  Direct Admissions Support
                </p>
                <p className="mt-1 text-sm text-white/90">
                  Receive course guidance, payment instructions, and onboarding
                  steps directly on WhatsApp and email.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Conversion-Focused Editorial Lead Form */}
          <div className="enroll-form-card lg:col-span-7">
            <div className="relative h-full rounded-[28px] border border-[#F16B9B]/25 bg-[#FFF5F8]/55 p-7 shadow-[0_28px_70px_rgba(53,28,42,0.08)] sm:p-10 lg:p-12">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-b border-[#351C2A]/10 pb-5">
                <div>
                  <h3 className="font-display text-2xl font-medium text-[#351C2A]">
                    Request Enrollment Guidance
                  </h3>
                  <p className="mt-1 text-sm text-[#6D4E5E]">
                    Complete all required details below to register your inquiry.
                  </p>
                </div>
                <span className="font-display text-lg font-medium italic text-[#D83F7D]">
                  OUJ Admissions
                </span>
              </div>

              {serverError && (
                <div
                  role="alert"
                  className="mb-6 rounded-2xl border border-[#D83F7D]/40 bg-[#FCE7EF] px-4 py-3.5 text-sm font-medium text-[#351C2A]"
                >
                  {serverError}
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* 1. Full Name */}
                <div>
                  <label
                    htmlFor="ouj-full-name"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#351C2A] uppercase"
                  >
                    Full Name <span className="text-[#D83F7D]">*</span>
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
                    className={`w-full rounded-xl border bg-[#FFF5F8]/50 px-4 py-3.5 text-sm text-[#351C2A] placeholder-[#A78B98] transition-colors focus:bg-white focus:outline-none ${
                      fieldErrors.fullName
                        ? 'border-[#D83F7D] ring-1 ring-[#D83F7D]'
                        : 'border-[#351C2A]/15 focus:border-[#D83F7D]'
                    }`}
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs font-medium text-[#D83F7D]">
                      {fieldErrors.fullName}
                    </p>
                  )}
                </div>

                {/* 2. WhatsApp Number with Country Code + 3. Email Address */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ouj-whatsapp"
                      className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#351C2A] uppercase"
                    >
                      WhatsApp Number <span className="text-[#D83F7D]">*</span>
                    </label>
                    <div className="flex gap-2">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="w-28 shrink-0 rounded-xl border border-[#351C2A]/15 bg-[#FFF5F8]/50 px-2.5 py-3.5 text-sm font-medium text-[#351C2A] focus:border-[#D83F7D] focus:bg-white focus:outline-none"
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
                        className={`min-w-0 flex-1 rounded-xl border bg-[#FFF5F8]/50 px-4 py-3.5 text-sm tabular-nums text-[#351C2A] placeholder-[#A78B98] transition-colors focus:bg-white focus:outline-none ${
                          fieldErrors.whatsappNumber
                            ? 'border-[#D83F7D] ring-1 ring-[#D83F7D]'
                            : 'border-[#351C2A]/15 focus:border-[#D83F7D]'
                        }`}
                      />
                    </div>
                    {fieldErrors.whatsappNumber && (
                      <p className="mt-1.5 text-xs font-medium text-[#D83F7D]">
                        {fieldErrors.whatsappNumber}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="ouj-email"
                      className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#351C2A] uppercase"
                    >
                      Email Address <span className="text-[#D83F7D]">*</span>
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
                      className={`w-full rounded-xl border bg-[#FFF5F8]/50 px-4 py-3.5 text-sm text-[#351C2A] placeholder-[#A78B98] transition-colors focus:bg-white focus:outline-none ${
                        fieldErrors.email
                          ? 'border-[#D83F7D] ring-1 ring-[#D83F7D]'
                          : 'border-[#351C2A]/15 focus:border-[#D83F7D]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs font-medium text-[#D83F7D]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* 4. Preferred Learning Goal */}
                <div>
                  <label
                    htmlFor="ouj-goal"
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#351C2A] uppercase"
                  >
                    Preferred Learning Goal{' '}
                    <span className="text-[#D83F7D]">*</span>
                  </label>
                  <select
                    id="ouj-goal"
                    value={learningGoal}
                    onChange={(e) => setLearningGoal(e.target.value)}
                    className="w-full rounded-xl border border-[#351C2A]/15 bg-[#FFF5F8]/50 px-4 py-3.5 text-sm text-[#351C2A] focus:border-[#D83F7D] focus:bg-white focus:outline-none"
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
                    className="mb-2 block text-xs font-semibold tracking-[0.14em] text-[#351C2A] uppercase"
                  >
                    Additional Message{' '}
                    <span className="font-normal text-[#6D4E5E] normal-case">
                      (Optional)
                    </span>
                  </label>
                  <textarea
                    id="ouj-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your questions or preferred learning schedule..."
                    className="w-full resize-none rounded-xl border border-[#351C2A]/15 bg-[#FFF5F8]/50 px-4 py-3 text-sm text-[#351C2A] placeholder-[#A78B98] transition-colors focus:border-[#D83F7D] focus:bg-white focus:outline-none"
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
                          ? 'border-[#D83F7D] bg-[#D83F7D] text-white'
                          : 'border-[#351C2A]/30 bg-white'
                      }`}
                    >
                      {consentAccepted && <Check className="h-3.5 w-3.5" />}
                    </button>
                    <span className="text-xs leading-relaxed text-[#5B3B4C]">
                      I consent to OUJ — Online Beautician Academy sending my
                      enrollment confirmation and admissions guidance via WhatsApp
                      and email.
                    </span>
                  </label>
                  {fieldErrors.consentAccepted && (
                    <p className="mt-1.5 text-xs font-medium text-[#D83F7D]">
                      {fieldErrors.consentAccepted}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#D83F7D] via-[#E84D8A] to-[#D83F7D] px-8 py-4.5 text-xs font-semibold tracking-[0.18em] text-white uppercase shadow-[0_16px_36px_rgba(216,63,125,0.3)] transition-all duration-300 hover:shadow-[0_20px_42px_rgba(216,63,125,0.4)] disabled:cursor-not-allowed disabled:opacity-70 cursor-pointer"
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
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#D4AD79]" />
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
