import React, { useLayoutEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ChevronDown, Search, X } from 'lucide-react';
import {
  ASSETS,
  CURRICULUM_MODULES,
  SKILL_AREAS,
  type SkillArea,
} from '../data/academyData';

gsap.registerPlugin(ScrollTrigger);

interface TiltCardProps {
  skill: SkillArea;
  index: number;
  onExploreSkill: () => void;
}

const InteractiveSkillCard: React.FC<TiltCardProps> = ({
  skill,
  index,
  onExploreSkill,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || window.innerWidth < 600) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(1000px) rotateX(${(-y * 4.5).toFixed(
      2
    )}deg) rotateY(${(x * 4.5).toFixed(2)}deg) translateY(-4px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform =
      'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  };

  const isSplit = skill.layout === 'split';
  const imgPositionClass =
    skill.id === 'freelancing-home-studio'
      ? 'object-[50%_18%]'
      : isSplit
      ? 'object-[50%_15%]'
      : 'object-center';

  return (
    <div
      data-stagger={index % 2}
      className={`skill-card-animate ${skill.spanClass} flex`}
    >
      <article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={onExploreSkill}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onExploreSkill();
          }
        }}
        className={`group relative w-full cursor-pointer overflow-hidden rounded-[26px] border border-[#F4DCE6] bg-white shadow-[0_12px_32px_rgba(216,72,126,0.05)] transition-all duration-300 ease-out hover:border-[#DF5388]/60 hover:shadow-[0_24px_54px_rgba(216,72,126,0.12)] ${
          isSplit
            ? 'grid grid-cols-1 sm:grid-cols-12 items-center'
            : 'flex flex-col justify-between'
        }`}
      >
        {/* Clean Unobscured Visual Window Matching Photo Orientation */}
        <div
          className={`relative overflow-hidden bg-[#FDF2F6] ${
            isSplit
              ? 'sm:col-span-5 sm:h-full'
              : 'w-full border-b border-[#F4DCE6]'
          }`}
        >
          <div
            className={`skill-img-mask w-full overflow-hidden ${
              isSplit ? 'aspect-[4/3] sm:aspect-[3/4] sm:h-full' : skill.imageAspectClass
            }`}
          >
            <img
              src={skill.image}
              alt={skill.imageAlt}
              loading="lazy"
              referrerPolicy="no-referrer"
              onLoad={() => ScrollTrigger.refresh()}
              className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imgPositionClass}`}
            />
          </div>
        </div>

        {/* Crisp Editorial Content Column */}
        <div
          className={`flex h-full flex-col justify-between p-5 md:p-4 lg:p-7 ${
            isSplit ? 'sm:col-span-7' : 'flex-1'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2 lg:gap-3">
              <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] tabular-nums text-[#D8487E] uppercase lg:text-[11px] lg:tracking-[0.18em]">
                {skill.index} · {skill.subtitle}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F4DCE6] bg-[#FFF5F8] text-[#D8487E] transition-all duration-300 group-hover:border-[#DF5388] group-hover:bg-[#DF5388] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 lg:h-9 lg:w-9">
                <ArrowUpRight className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              </span>
            </div>

            <h3 className="mt-3 font-display text-xl leading-tight font-medium text-[#2F1A24] lg:mt-4 lg:text-2xl">
              {skill.title}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[#5C3D4C] lg:mt-2.5 lg:text-sm">
              {skill.description}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 border-t border-[#F4DCE6] pt-3 text-[11px] font-medium text-[#6D4E5E] lg:mt-6 lg:gap-x-3 lg:pt-4 lg:text-xs">
            {skill.details.map((detail, idx) => (
              <React.Fragment key={detail}>
                <span>{detail}</span>
                {idx < skill.details.length - 1 && (
                  <span aria-hidden="true" className="text-[#DF5388]/60">
                    /
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </article>
    </div>
  );
};

interface CurriculumAndSkillsProps {
  onEnrollClick: () => void;
}

export const CurriculumAndSkills: React.FC<CurriculumAndSkillsProps> = ({
  onEnrollClick,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Curriculum interactive state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedModuleFilter, setSelectedModuleFilter] = useState<string>('all');
  const [openModuleIds, setOpenModuleIds] = useState<string[]>(['module-01']);

  useLayoutEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // About section: clipping-mask images + right editorial text + scrub parallax
        gsap.from('.about-mask-reveal', {
          clipPath: 'inset(18% 0% 0% 0% round 28px)',
          y: 44,
          opacity: 0,
          duration: 1.0,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 84%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.to('.about-float-parallax', {
          y: -26,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });

        gsap.from('.about-copy-reveal', {
          x: 48,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#about',
            start: 'top 82%',
            toggleActions: 'play none none reverse',
          },
        });

        // Six Core Learning Areas: heading + per-card staggered upward reveal
        gsap.from('.skills-heading-reveal', {
          y: 34,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#skills',
            start: 'top 86%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.utils.toArray<HTMLElement>('.skill-card-animate').forEach((card) => {
          const staggerCol = Number(card.dataset.stagger || 0);
          gsap.from(card, {
            y: 46,
            opacity: 0,
            duration: 0.8,
            delay: staggerCol * 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          });

          const mask = card.querySelector('.skill-img-mask');
          if (mask) {
            gsap.from(mask, {
              clipPath: 'inset(10% 0% 0% 0%)',
              duration: 0.9,
              delay: staggerCol * 0.12,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                toggleActions: 'play none none reverse',
              },
            });
          }
        });

        // Curriculum section: left intro slides from left, right explorer rises & accordion modules stagger
        gsap.from('.curriculum-left-reveal', {
          x: -44,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#curriculum',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.curriculum-img-mask', {
          clipPath: 'inset(0% 14% 0% 0% round 24px)',
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '#curriculum',
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.from('.curriculum-module-item', {
          y: 36,
          opacity: 0,
          duration: 0.7,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.curriculum-list-trigger',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      }, root);
      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CURRICULUM_MODULES.filter((mod) => {
      if (selectedModuleFilter !== 'all' && mod.id !== selectedModuleFilter) {
        return false;
      }
      if (!query) return true;
      const inModule =
        mod.title.toLowerCase().includes(query) ||
        mod.focus.toLowerCase().includes(query);
      const inLessons = mod.lessons.some(
        (l) =>
          l.title.toLowerCase().includes(query) ||
          l.number.includes(query)
      );
      return inModule || inLessons;
    }).map((mod) => {
      if (!query) return mod;
      const moduleMatches =
        mod.title.toLowerCase().includes(query) ||
        mod.focus.toLowerCase().includes(query);
      return {
        ...mod,
        lessons: moduleMatches
          ? mod.lessons
          : mod.lessons.filter(
              (l) =>
                l.title.toLowerCase().includes(query) ||
                l.number.includes(query)
            ),
      };
    });
  }, [searchQuery, selectedModuleFilter]);

  const toggleModule = (id: string) => {
    setOpenModuleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  const expandAll = () => {
    setOpenModuleIds(filteredModules.map((m) => m.id));
    setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  const collapseAll = () => {
    setOpenModuleIds([]);
    setTimeout(() => ScrollTrigger.refresh(), 60);
  };

  return (
    <div ref={sectionRef}>
      {/* SECTION 11: OUJ ACADEMY INTRODUCTION (Picture 1 Vibrant Pink Promotional Spotlight Banner) */}
      <section
        id="about"
        className="relative overflow-hidden bg-gradient-to-br from-[#FF6CB0] via-[#F02A7E] to-[#DC166B] py-16 text-white sm:py-24 md:py-32"
      >
        {/* Subtle Radial Spotlight Rays */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full bg-white/18 blur-[120px]"
        />
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 md:grid-cols-12 md:gap-10 lg:gap-16">
            {/* Asymmetric Layered Editorial Photography */}
            <div className="relative md:col-span-6">
              <div className="about-mask-reveal relative overflow-hidden rounded-[24px] border-4 border-white/85 bg-white shadow-[0_24px_60px_rgba(88,6,40,0.28)] sm:rounded-[28px]">
                <img
                  src={ASSETS.studioVanityBrushes}
                  alt="Makeup artist selecting precision brush over vanity cosmetics"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="about-mask-reveal about-float-parallax relative z-10 -mt-8 ml-auto w-[80%] overflow-hidden rounded-[20px] border-4 border-white shadow-[0_24px_60px_rgba(88,6,40,0.3)] sm:-mt-14 sm:w-[62%] sm:rounded-[22px]">
                <img
                  src={ASSETS.floatingCosmeticsPowder}
                  alt="Floating luxury beauty powders, serum foundation, and lip color"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Promotional Editorial Copy */}
            <div className="md:col-span-6">
              <p className="about-copy-reveal text-xs font-semibold tracking-[0.26em] text-white/90 uppercase">
                About OUJ Academy
              </p>
              <h2 className="about-copy-reveal mt-4 font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.06] font-semibold text-white">
                Beauty Is an Art.{' '}
                <span className="italic text-[#FFE3EF]">
                  Learn to Master It.
                </span>
              </h2>
              <p className="about-copy-reveal mt-6 text-base leading-[1.75] text-white/92">
                OUJ — Online Beautician Academy was created to replace scattered,
                confusing beauty videos with a calm, structured online learning
                path. Every technique is broken down in clear sequence so you
                understand <em>why</em> a product works, not just where to place
                it.
              </p>
              <p className="about-copy-reveal mt-4 text-base leading-[1.75] text-white/88">
                From preparing skin types properly to mastering base color
                theory, soft glam, bridal artistry, sanitation, and studio
                presentation, OUJ helps you build genuine confidence from the
                comfort of home.
              </p>

              <div className="about-copy-reveal mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/25 bg-white/14 p-5 backdrop-blur-md">
                  <h3 className="font-display text-lg font-medium text-white">
                    Structured Sequence
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    Six progressive modules move deliberately from skin
                    foundations to full artistry practice.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/25 bg-white/14 p-5 backdrop-blur-md">
                  <h3 className="font-display text-lg font-medium text-white">
                    Practical From Day One
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">
                    Guided application habits designed for beginners, homemakers,
                    and future professionals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: BEAUTY SKILLS — SIX INTERACTIVE LEARNING AREAS (Pearl White + Soft Pink Photo Mounts — Picture 1 & 3 Fusion) */}
      <section id="skills" className="relative bg-white py-16 sm:py-24 md:py-32">
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-col justify-between gap-6 border-b border-[#F4DCE6] pb-8 sm:mb-14 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="skills-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Six Core Learning Areas
              </p>
              <h2 className="skills-heading-reveal mt-3 font-display text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.08] font-medium text-[#260718]">
                Essential Skills Taught{' '}
                <span className="italic text-[#F01E76]">Across the Academy</span>
              </h2>
            </div>
            <p className="skills-heading-reveal max-w-md text-sm leading-relaxed text-[#5E3B4D]">
              Every module strengthens a distinct pillar of modern beauty work —
              select any focus area to view the full syllabus below.
            </p>
          </div>

          {/* Varied Asymmetric 12-Column Editorial Grid */}
          <div className="skills-grid-trigger grid grid-cols-1 items-stretch gap-5 sm:gap-6 md:grid-cols-12">
            {SKILL_AREAS.map((skill, idx) => (
              <InteractiveSkillCard
                key={skill.id}
                skill={skill}
                index={idx}
                onExploreSkill={() => {
                  const el = document.getElementById('curriculum');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 13 & 14: COURSE INTRODUCTION + COMPLETE 28-CLASS CURRICULUM (Picture 1 Tabbed White Card + Hot-Pink Result Highlight) */}
      <section
        id="curriculum"
        className="ouj-blush-swirl py-16 sm:py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-8 lg:px-12">
          {/* Course Intro Header */}
          <div className="mb-10 grid grid-cols-1 items-center gap-8 sm:mb-14 md:grid-cols-12 md:gap-6 lg:gap-10">
            <div className="md:col-span-6 lg:col-span-7">
              <p className="curriculum-left-reveal text-xs font-semibold tracking-[0.24em] text-[#D81868] uppercase">
                Course Introduction
              </p>
              <h2 className="curriculum-left-reveal mt-3 font-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.06] font-medium text-[#260718]">
                Your Beauty Journey,{' '}
                <span className="italic text-[#F01E76]">Step by Step.</span>
              </h2>
              <p className="curriculum-left-reveal mt-4 max-w-2xl text-[15px] leading-[1.7] text-[#5E3B4D] sm:text-base">
                OUJ offers 28 structured online classes across six modules
                designed to introduce learners to professional beauty and makeup
                skills in an approachable, methodical format.
              </p>
            </div>

            <div className="curriculum-img-mask flex flex-col gap-4 rounded-3xl border border-[#F4DCE6] bg-white p-4 shadow-[0_16px_44px_rgba(38,7,24,0.08)] sm:flex-row sm:items-center sm:gap-4 md:col-span-6 lg:col-span-5 lg:gap-5">
              <img
                src={ASSETS.overheadPowderBurst}
                alt="Overhead arrangement of makeup brushes, lipsticks, compacts, and foundation bottles"
                className="h-44 w-full shrink-0 rounded-2xl object-cover sm:h-28 sm:w-28 lg:w-36"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <p className="font-display text-2xl font-semibold tabular-nums text-[#260718]">
                  28 Classes
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#5E3B4D]">
                  Proposed curriculum structure (editable to official syllabus)
                </p>
                <button
                  type="button"
                  onClick={onEnrollClick}
                  className="mt-3 w-full rounded-full bg-gradient-to-r from-[#FF4797] to-[#E2176D] px-5 py-2.5 text-[11px] font-bold tracking-wider text-white uppercase shadow-[0_8px_18px_rgba(240,30,118,0.28)] transition-all hover:brightness-110 sm:w-auto cursor-pointer whitespace-nowrap"
                >
                  Enroll Now
                </button>
              </div>
            </div>
          </div>

          {/* Picture 1 Signature Elevated White Program Card + Result Box */}
          <div className="rounded-[24px] border border-[#F4DCE6] bg-white p-4 shadow-[0_26px_70px_rgba(38,7,24,0.1)] sm:rounded-[32px] sm:p-6 lg:p-10">
            {/* Search & Module Filter Bar */}
            <div className="rounded-2xl border border-[#F4DCE6] bg-[#FFF8FA] p-3.5 sm:p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8F687B]" />
                  <input
                    type="search"
                    aria-label="Search curriculum lessons"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search classes (e.g. bridal, foundation, blending)..."
                    className="w-full rounded-xl border border-[#F4DCE6] bg-white py-2.5 pr-9 pl-10 text-base text-[#260718] placeholder-[#A78B98] focus:border-[#F01E76] focus:outline-none sm:text-sm"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setSearchQuery('')}
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 p-1 text-[#6D4E5E] hover:text-[#260718]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-2 shrink-0 sm:flex sm:items-center">
                  <button
                    type="button"
                    onClick={expandAll}
                    className="min-h-[40px] rounded-xl border border-[#F4DCE6] bg-white px-3.5 py-2 text-xs font-semibold text-[#260718] transition-colors hover:border-[#F01E76] hover:text-[#D81868] cursor-pointer whitespace-nowrap"
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    onClick={collapseAll}
                    className="min-h-[40px] rounded-xl border border-[#F4DCE6] bg-white px-3.5 py-2 text-xs font-semibold text-[#260718] transition-colors hover:border-[#F01E76] hover:text-[#D81868] cursor-pointer whitespace-nowrap"
                  >
                    Collapse All
                  </button>
                </div>
              </div>

              {/* Module Filter Tabs */}
              <div className="mt-3.5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedModuleFilter('all')}
                  className={`min-h-[38px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedModuleFilter === 'all'
                      ? 'bg-[#F01E76] text-white shadow-sm'
                      : 'bg-white text-[#5E3B4D] hover:bg-[#FCE7F0]'
                  }`}
                >
                  All Modules
                </button>
                {CURRICULUM_MODULES.map((mod) => (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setSelectedModuleFilter(mod.id);
                      setOpenModuleIds([mod.id]);
                    }}
                    className={`min-h-[38px] rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      selectedModuleFilter === mod.id
                        ? 'bg-[#F01E76] text-white shadow-sm'
                        : 'bg-white text-[#5E3B4D] hover:bg-[#FCE7F0]'
                    }`}
                  >
                    {mod.moduleNumber}
                  </button>
                ))}
              </div>
            </div>

            {/* Inner 12-Column Split: Curriculum Accordions + Picture 1 Signature Hot-Pink Result Card */}
            <div className="mt-7 grid grid-cols-1 items-start gap-8 md:grid-cols-12 md:gap-6 lg:gap-8">
              <div className="curriculum-list-trigger space-y-3.5 md:col-span-8">
                {filteredModules.length === 0 ? (
                  <div className="rounded-2xl border border-[#F4DCE6] bg-[#FFF8FA] p-8 text-center">
                    <p className="font-display text-lg text-[#260718]">
                      No matching classes found
                    </p>
                    <p className="mt-1 text-sm text-[#5E3B4D]">
                      Try clearing your search or selecting &ldquo;All Modules&rdquo;.
                    </p>
                  </div>
                ) : (
                  filteredModules.map((mod) => {
                    const isOpen =
                      openModuleIds.includes(mod.id) || searchQuery.trim().length > 0;
                    return (
                      <div
                        key={mod.id}
                        className="curriculum-module-item overflow-hidden rounded-2xl border border-[#F4DCE6] bg-white transition-colors hover:border-[#F01E76]/55"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleModule(mod.id)}
                          className="flex w-full items-center justify-between gap-3 px-4 py-4 text-left sm:gap-4 sm:px-6 sm:py-5 cursor-pointer"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D81868] uppercase">
                              <span>{mod.moduleNumber}</span>
                              <span aria-hidden="true" className="text-[#F01E76]/45">
                                ·
                              </span>
                              <span className="tabular-nums text-[#5E3B4D]">
                                {mod.lessons.length} Classes
                              </span>
                            </div>
                            <h3 className="mt-1 font-display text-lg font-medium text-[#260718] sm:text-xl">
                              {mod.title}
                            </h3>
                            <p className="mt-1 text-xs text-[#5E3B4D]">
                              {mod.focus}
                            </p>
                          </div>

                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#F4DCE6] text-[#260718] transition-transform duration-300 ${
                              isOpen ? 'rotate-180 bg-[#FCE7F0] text-[#D81868]' : ''
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#F4DCE6] bg-[#FFF8FA] px-4 py-3 sm:px-6 sm:py-4">
                            <ul className="divide-y divide-[#F4DCE6]/80">
                              {mod.lessons.map((lesson) => (
                                <li
                                  key={lesson.number}
                                  className="flex items-center gap-3.5 py-3 text-sm sm:gap-4"
                                >
                                  <span className="font-mono text-xs font-semibold tabular-nums text-[#D81868]">
                                    {lesson.number}
                                  </span>
                                  <span className="font-medium text-[#260718]">
                                    {lesson.title}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Right Column: Picture 1 Signature Hot-Pink "COURSE OUTCOME / RESULT" Card */}
              <aside className="md:sticky md:top-28 md:col-span-4 space-y-4 lg:space-y-5">
                <div className="rounded-2xl border border-[#F4DCE6] bg-[#FFF8FA] p-4 lg:p-6">
                  <p className="text-xs font-bold tracking-[0.18em] text-[#D81868] uppercase">
                    Included Support
                  </p>
                  <ul className="mt-3.5 space-y-2 text-xs leading-relaxed text-[#3F1D2E] lg:mt-4 lg:space-y-2.5 lg:text-sm">
                    <li>· Step-by-step skin prep &amp; undertone matching</li>
                    <li>· Complete brush &amp; essentials checklist</li>
                    <li>· Certificate eligibility upon completion</li>
                  </ul>
                </div>

                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#FF549D] via-[#EE267A] to-[#D61466] p-5 text-white shadow-[0_20px_48px_rgba(238,38,122,0.3)] lg:p-7">
                  <p className="text-xs font-bold tracking-[0.22em] text-white/90 uppercase">
                    Course Outcome
                  </p>
                  <h3 className="mt-2 font-display text-xl font-semibold text-white lg:text-2xl">
                    What You Walk Away With
                  </h3>
                  <ul className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-white/95 lg:mt-4 lg:space-y-3 lg:text-sm">
                    <li>
                      • Apply clean, balanced everyday, soft glam, and bridal
                      makeup with steady brush control.
                    </li>
                    <li>
                      • Choose the right products for Pakistani &amp; South
                      Asian skin tones without wasting money.
                    </li>
                    <li>
                      • Build professional hygiene habits and confidence to
                      practice from home.
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={onEnrollClick}
                    className="mt-5 w-full rounded-full bg-white py-3 text-[11px] font-bold tracking-[0.14em] text-[#D81868] uppercase shadow-md transition-transform hover:scale-[1.01] lg:mt-6 lg:py-3.5 lg:text-xs lg:tracking-[0.16em] cursor-pointer whitespace-nowrap"
                  >
                    Reserve Your Seat
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
