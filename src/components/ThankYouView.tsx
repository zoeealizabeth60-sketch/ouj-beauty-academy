import React, { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  Mail,
  MessageSquare,
  RefreshCw,
} from 'lucide-react';
import type { SubmissionResult } from './EnrollmentSection';

interface ThankYouViewProps {
  submission: SubmissionResult;
  onReturnHome: () => void;
  onUpdateSubmission: (updated: SubmissionResult) => void;
}

export const ThankYouView: React.FC<ThankYouViewProps> = ({
  submission,
  onReturnHome,
  onUpdateSubmission,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [retrying, setRetrying] = useState(false);
  const [retryFeedback, setRetryFeedback] = useState<string | null>(null);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const ctx = gsap.context(() => {
      gsap.from('.ty-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const { lead, notifications, officialWhatsAppNumber } = submission;

  const hasRetryableFailure =
    notifications.whatsapp.status === 'failed' ||
    notifications.email.status === 'failed';

  const handleRetry = async () => {
    setRetrying(true);
    setRetryFeedback(null);
    try {
      const res = await fetch(
        `/api/leads/${encodeURIComponent(lead.referenceCode)}/retry`,
        { method: 'POST' }
      );
      const data = await res.json();
      if (!res.ok) {
        setRetryFeedback(data.error || 'Could not retry automated delivery.');
        return;
      }
      onUpdateSubmission({
        ...submission,
        notifications: {
          ...submission.notifications,
          whatsapp: data.notifications.whatsapp,
          email: data.notifications.email,
        },
      });
      setRetryFeedback('Delivery status refreshed.');
    } catch {
      setRetryFeedback('Network error while retrying delivery.');
    } finally {
      setRetrying(false);
    }
  };

  const renderChannelStatus = (
    title: string,
    icon: React.ReactNode,
    channel: { status: 'sent' | 'failed' | 'not_configured'; messageId: string | null; error: string | null },
    targetValue: string
  ) => {
    const isSent = channel.status === 'sent';
    const isFailed = channel.status === 'failed';

    return (
      <div className="rounded-2xl border border-[#351C2A]/12 bg-white/90 p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE7EF] text-[#D83F7D]">
              {icon}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-[#351C2A]">{title}</h3>
              <p className="break-all text-xs text-[#6D4E5E]">{targetValue}</p>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
              isSent
                ? 'text-[#1F6F54]'
                : isFailed
                ? 'text-[#B42318]'
                : 'text-[#6D4E5E]'
            }`}
          >
            {isSent ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Sent
              </>
            ) : isFailed ? (
              <>
                <AlertCircle className="h-4 w-4" />
                Delivery Failed
              </>
            ) : (
              <>
                <Clock className="h-4 w-4 text-[#D4AD79]" />
                Awaiting API Setup
              </>
            )}
          </span>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#5B3B4C]">
          {isSent
            ? `Delivered successfully${
                channel.messageId ? ` (ID: ${channel.messageId})` : ''
              }.`
            : isFailed
            ? `Provider error: ${channel.error || 'Unable to deliver message.'}`
            : channel.error ||
              'Server credentials for this automated channel are not configured yet; your inquiry is safely stored for direct follow-up.'}
        </p>
      </div>
    );
  };

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-hidden bg-gradient-to-b from-[#FFF5F8] via-[#FCE7EF]/60 to-white px-4 py-12 sm:px-8 sm:py-20"
    >
      {/* Delicate luxury cosmetic vector flourish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#F16B9B]/16 blur-[120px]"
      />

      <div className="relative mx-auto max-w-3xl">
        <div className="ty-reveal mb-8 flex items-center justify-between border-b border-[#F4DCE6] pb-5">
          <span className="font-display text-2xl font-semibold tracking-[0.14em] text-[#2F1A24]">
            OUJ
          </span>
          <span className="text-xs font-semibold tracking-[0.18em] text-[#D8487E] uppercase">
            Inquiry Confirmed
          </span>
        </div>

        {/* Main Editorial Confirmation Card */}
        <div className="ty-reveal rounded-[24px] border border-[#F4DCE6] bg-white/95 p-5 shadow-[0_24px_64px_rgba(216,72,126,0.09)] sm:rounded-[32px] sm:p-12">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#F4DCE6] bg-[#FDF2F6] text-[#DF5388]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-[#D8487E] uppercase">
                Reference Number
              </p>
              <p className="font-mono text-base font-semibold tabular-nums text-[#2F1A24]">
                {lead.referenceCode}
              </p>
            </div>
          </div>

          <h1 className="font-display text-[clamp(2.2rem,4.5vw,3.5rem)] leading-[1.08] font-medium text-[#2F1A24]">
            You&apos;ve Taken the First Step!
          </h1>

          <p className="mt-5 text-base leading-[1.7] text-[#5C3D4C] md:text-lg">
            Thank you, <strong className="text-[#2F1A24]">{lead.fullName}</strong>.
            Your inquiry has been successfully received and saved in our
            admissions system. We&apos;re excited to be part of your beauty
            learning journey.
          </p>

          {/* Persisted Inquiry Summary */}
          <dl className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#F4DCE6] bg-[#FDF2F6] p-6 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#6D4E5E] uppercase">
                Preferred Learning Goal
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#2F1A24]">
                {lead.learningGoal}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.16em] text-[#6D4E5E] uppercase">
                Submitted At
              </dt>
              <dd className="mt-1 text-sm font-medium tabular-nums text-[#2F1A24]">
                {new Date(lead.createdAt).toLocaleString()}
              </dd>
            </div>
          </dl>

          {/* Honest Automated Communication Status */}
          <div className="mt-8 space-y-4">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#2F1A24] uppercase">
              Automated Communication Status
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {renderChannelStatus(
                'WhatsApp Confirmation',
                <MessageSquare className="h-4 w-4" />,
                notifications.whatsapp,
                lead.whatsappFormatted
              )}
              {renderChannelStatus(
                'Email Confirmation',
                <Mail className="h-4 w-4" />,
                notifications.email,
                lead.email
              )}
            </div>
          </div>

          {hasRetryableFailure && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#F4DCE6] bg-[#FCEAF0]/70 px-5 py-4">
              <p className="text-xs text-[#2F1A24]">
                One of the automated notifications failed to send. You can retry
                delivery now without resubmitting your details.
              </p>
              <button
                type="button"
                onClick={handleRetry}
                disabled={retrying}
                className="inline-flex items-center gap-2 rounded-full bg-[#DF5388] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C2366B] disabled:opacity-60 cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${retrying ? 'animate-spin' : ''}`}
                />
                <span>{retrying ? 'Retrying...' : 'Retry Delivery'}</span>
              </button>
            </div>
          )}

          {retryFeedback && (
            <p className="mt-3 text-xs font-medium text-[#D8487E]">
              {retryFeedback}
            </p>
          )}

          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#F4DCE6] pt-7">
            <button
              type="button"
              onClick={onReturnHome}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#DF5388] px-7 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#C2366B] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Return to Website</span>
            </button>

            <p className="text-xs text-[#6D4E5E]">
              Official WhatsApp Support:{' '}
              <span className="font-semibold text-[#2F1A24]">
                {officialWhatsAppNumber || 'Pending server configuration'}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
