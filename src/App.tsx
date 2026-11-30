import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import {
  EnrollmentSection,
  type SubmissionResult,
} from './components/EnrollmentSection';
import { ThankYouView } from './components/ThankYouView';
import { CurriculumAndSkills } from './components/CurriculumAndSkills';
import { JourneyAndShowcase } from './components/JourneyAndShowcase';
import { CertificatePricingFaqFooter } from './components/CertificatePricingFaqFooter';
import { RosePetalBackdrop } from './components/RosePetalBackdrop';

gsap.registerPlugin(ScrollTrigger);

const OBSERVED_SECTIONS = [
  'home',
  'enroll',
  'about',
  'skills',
  'curriculum',
  'portfolio',
  'faqs',
];

export function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [submission, setSubmission] = useState<SubmissionResult | null>(null);
  const [officialWhatsApp, setOfficialWhatsApp] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Fetch public integration status (no secrets exposed)
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data?.integrations?.officialWhatsAppDisplay) {
          setOfficialWhatsApp(data.integrations.officialWhatsAppDisplay);
        }
      })
      .catch(() => {
        // Non-blocking health check
      });
  }, []);

  // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
  useEffect(() => {
    if (submission) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    let refreshTimer: number | undefined;
    const scheduleRefresh = () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const resizeObserver = new ResizeObserver(scheduleRefresh);
    resizeObserver.observe(document.body);
    window.addEventListener('load', scheduleRefresh);

    return () => {
      if (refreshTimer) window.clearTimeout(refreshTimer);
      resizeObserver.disconnect();
      window.removeEventListener('load', scheduleRefresh);
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [submission]);

  // Track active navigation section via IntersectionObserver
  useEffect(() => {
    if (submission) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    OBSERVED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [submission]);

  const scrollToSection = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -72 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleEnrollmentSuccess = (result: SubmissionResult) => {
    setSubmission(result);
    window.history.replaceState(null, '', '#thank-you');
  };

  const handleReturnToWebsite = () => {
    setSubmission(null);
    window.history.replaceState(null, '', '#home');
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      ScrollTrigger.refresh();
    }, 50);
  };

  if (submission) {
    return (
      <ThankYouView
        submission={submission}
        onReturnHome={handleReturnToWebsite}
        onUpdateSubmission={setSubmission}
      />
    );
  }

  return (
    <div className="relative min-h-screen bg-[#FFF5F8] text-[#351C2A]">
      <RosePetalBackdrop />
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main>
        <HeroSection
          onExploreCurriculum={() => scrollToSection('curriculum')}
          onStartJourney={() => scrollToSection('enroll')}
        />

        <EnrollmentSection onSuccess={handleEnrollmentSuccess} />

        <CurriculumAndSkills
          onEnrollClick={() => scrollToSection('enroll')}
        />

        <JourneyAndShowcase />

        <CertificatePricingFaqFooter
          onEnrollClick={() => scrollToSection('enroll')}
          onExploreCurriculum={() => scrollToSection('curriculum')}
          officialWhatsApp={officialWhatsApp}
        />
      </main>
    </div>
  );
}

export default App;
