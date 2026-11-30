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
    if (!el || window.innerWidth < 1024) return;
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
        className={`group relative w-full cursor-pointer overflow-hidden rounded-[26px] border border-[#351C2A]/10 bg-white transition-all duration-300 ease-out hover:border-[#F16B9B]/55 hover:shadow-[0_26px_60px_rgba(53,28,42,0.1)] ${
          isSplit
            ? 'grid grid-cols-1 sm:grid-cols-12 items-center'
            : 'flex flex-col justify-between'
        }`}
      >
        {/* Clean Unobscured Visual Window Matching Photo Orientation */}
        <div
          className={`relative overflow-hidden bg-[#FCE7EF]/45 ${
            isSplit
              ? 'sm:col-span-5 sm:h-full'
              : 'w-full border-b border-[#351C2A]/8'
          }`}
        >
          <div
            className={`skill-img-mask ${skill.imageAspectClass} w-full overflow-hidden ${
              isSplit ? 'sm:h-full' : ''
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
          className={`flex h-full flex-col justify-between p-6 sm:p-7 ${
            isSplit ? 'sm:col-span-7' : 'flex-1'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-semibold tracking-[0.18em] tabular-nums text-[#D83F7D] uppercase">
                {skill.index} · {skill.subtitle}
              </span>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#351C2A]/12 bg-[#FFF5F8] text-[#351C2A] transition-all duration-300 group-hover:border-[#D83F7D] group-hover:bg-[#D83F7D] group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl leading-tight font-medium text-[#351C2A]">
              {skill.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5B3B4C]">
              {skill.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-[#351C2A]/10 pt-4 text-xs font-medium text-[#6D4E5E]">
            {skill.details.map((detail, idx) => (
              <React.Fragment key={detail}>
                <span>{detail}</span>
                {idx < skill.details.length - 1 && (
                  <span aria-hidden="true" className="text-[#D4AD79]">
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
      {/* SECTION 11: OUJ ACADEMY INTRODUCTION (Soft Blush Background) */}
      <section
        id="about"
        className="overflow-hidden bg-[#FFF5F8] py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Asymmetric Layered Editorial Photography */}
            <div className="relative lg:col-span-6">
              <div className="about-mask-reveal relative overflow-hidden rounded-[28px] border border-[#351C2A]/10">
                <img
                  src={ASSETS.studioVanityBrushes}
                  alt="Makeup artist selecting precision brush over vanity cosmetics"
                  className="aspect-[4/3] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="about-mask-reveal about-float-parallax relative z-10 -mt-14 ml-auto w-[72%] overflow-hidden rounded-[22px] border-4 border-white shadow-[0_24px_60px_rgba(53,28,42,0.16)] sm:w-[62%]">
                <img
                  src={ASSETS.floatingCosmeticsPowder}
                  alt="Floating luxury beauty powders, serum foundation, and lip color"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Editorial Copy */}
            <div className="lg:col-span-6">
              <p className="about-copy-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                About OUJ Academy
              </p>
              <h2 className="about-copy-reveal mt-4 font-display text-[clamp(2.1rem,3.8vw,3.4rem)] leading-[1.08] font-medium text-[#351C2A]">
                Beauty Is an Art. Learn to Master It.
              </h2>
              <p className="about-copy-reveal mt-6 text-base leading-[1.75] text-[#4B2E3E]">
                OUJ — Online Beautician Academy was created to replace scattered,
                confusing beauty videos with a calm, structured online learning
                path. Every technique is broken down in clear sequence so you
                understand <em>why</em> a product works, not just where to place
                it.
              </p>
              <p className="about-copy-reveal mt-4 text-base leading-[1.75] text-[#5B3B4C]">
                From preparing skin types properly to mastering base color
                theory, soft glam, bridal artistry, sanitation, and studio
                presentation, OUJ helps you build genuine confidence from the
                comfort of home.
              </p>

              <div className="about-copy-reveal mt-9 grid grid-cols-1 gap-6 border-t border-[#351C2A]/10 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-lg font-medium text-[#351C2A]">
                    Structured Sequence
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6D4E5E]">
                    Six progressive modules move deliberately from skin
                    foundations to full artistry practice.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium text-[#351C2A]">
                    Practical From Day One
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#6D4E5E]">
                    Guided application habits designed for beginners, homemakers,
                    and future professionals.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: BEAUTY SKILLS — SIX INTERACTIVE LEARNING AREAS (Light Rose Background) */}
      <section
        id="skills"
        className="bg-[#FCE7EF]/65 py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[#351C2A]/10 pb-8 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="skills-heading-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Six Core Learning Areas
              </p>
              <h2 className="skills-heading-reveal mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-medium text-[#351C2A]">
                Essential Skills Taught Across the Academy
              </h2>
            </div>
            <p className="skills-heading-reveal max-w-md text-sm leading-relaxed text-[#5B3B4C]">
              Every module strengthens a distinct pillar of modern beauty work —
              hover or select any focus area to view the full syllabus below.
            </p>
          </div>

          {/* Varied Asymmetric 12-Column Editorial Grid */}
          <div className="skills-grid-trigger grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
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

      {/* SECTION 13 & 14: COURSE INTRODUCTION + COMPLETE 28-CLASS CURRICULUM (Crisp White Background) */}
      <section
        id="curriculum"
        className="bg-white py-24 md:py-32"
      >
        <div className="relative z-20 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          {/* Course Intro Split */}
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="curriculum-left-reveal text-xs font-semibold tracking-[0.24em] text-[#D83F7D] uppercase">
                Course Introduction
              </p>
              <h2 className="curriculum-left-reveal mt-3 font-display text-[clamp(2.1rem,3.6vw,3.3rem)] leading-[1.08] font-medium text-[#351C2A]">
                Your Beauty Journey, Step by Step.
              </h2>
              <p className="curriculum-left-reveal mt-5 text-base leading-[1.75] text-[#4B2E3E]">
                OUJ offers 28 structured online classes across six modules
                designed to introduce learners to professional beauty and makeup
                skills in an approachable, methodical format.
              </p>

              <div className="curriculum-img-mask mt-7 overflow-hidden rounded-[24px] border border-[#F16B9B]/20">
                <img
                  src={ASSETS.overheadPowderBurst}
                  alt="Overhead arrangement of makeup brushes, lipsticks, compacts, and foundation bottles"
                  className="aspect-[16/10] w-full object-cover"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="curriculum-left-reveal mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#351C2A]/10 pt-5">
                <div>
                  <p className="font-display text-2xl font-medium tabular-nums text-[#351C2A]">
                    28 Classes
                  </p>
                  <p className="text-xs text-[#6D4E5E]">
                    Proposed curriculum structure (editable to official syllabus)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onEnrollClick}
                  className="rounded-full bg-[#351C2A] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:bg-[#D83F7D] cursor-pointer whitespace-nowrap"
                >
                  Enroll Now
                </button>
              </div>
            </div>

            {/* Interactive 28-Class Curriculum Explorer */}
            <div className="lg:col-span-7">
              {/* Search & Controls */}
              <div className="rounded-2xl border border-[#351C2A]/10 bg-[#FFF5F8]/70 p-4 sm:p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6D4E5E]" />
                    <input
                      type="search"
                      aria-label="Search curriculum lessons"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search classes (e.g. bridal, foundation, blending)..."
                      className="w-full rounded-xl border border-[#351C2A]/15 bg-white py-2.5 pr-9 pl-10 text-sm text-[#351C2A] placeholder-[#A78B98] focus:border-[#D83F7D] focus:outline-none"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        aria-label="Clear search"
                        onClick={() => setSearchQuery('')}
                        className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#6D4E5E] hover:text-[#351C2A]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={expandAll}
                      className="rounded-xl border border-[#351C2A]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#351C2A] transition-colors hover:border-[#D83F7D] hover:text-[#D83F7D] cursor-pointer whitespace-nowrap"
                    >
                      Expand All
                    </button>
                    <button
                      type="button"
                      onClick={collapseAll}
                      className="rounded-xl border border-[#351C2A]/15 bg-white px-3.5 py-2 text-xs font-semibold text-[#351C2A] transition-colors hover:border-[#D83F7D] hover:text-[#D83F7D] cursor-pointer whitespace-nowrap"
                    >
                      Collapse All
                    </button>
                  </div>
                </div>

                {/* Module Filter Tabs */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setSelectedModuleFilter('all')}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      selectedModuleFilter === 'all'
                        ? 'bg-[#351C2A] text-white'
                        : 'bg-white text-[#5B3B4C] hover:bg-[#FCE7EF]'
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
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        selectedModuleFilter === mod.id
                          ? 'bg-[#D83F7D] text-white'
                          : 'bg-white text-[#5B3B4C] hover:bg-[#FCE7EF]'
                      }`}
                    >
                      {mod.moduleNumber}
                    </button>
                  ))}
                </div>
              </div>

              {/* Accordions */}
              <div className="curriculum-list-trigger mt-5 space-y-3.5">
                {filteredModules.length === 0 ? (
                  <div className="rounded-2xl border border-[#351C2A]/10 bg-[#FFF5F8]/40 p-8 text-center">
                    <p className="font-display text-lg text-[#351C2A]">
                      No matching classes found
                    </p>
                    <p className="mt-1 text-sm text-[#6D4E5E]">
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
                        className="curriculum-module-item overflow-hidden rounded-2xl border border-[#351C2A]/12 bg-white transition-colors hover:border-[#F16B9B]/45"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => toggleModule(mod.id)}
                          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#D83F7D] uppercase">
                              <span>{mod.moduleNumber}</span>
                              <span aria-hidden="true" className="text-[#D4AD79]">
                                ·
                              </span>
                              <span className="tabular-nums text-[#6D4E5E]">
                                {mod.lessons.length} Classes
                              </span>
                            </div>
                            <h3 className="mt-1 font-display text-xl font-medium text-[#351C2A]">
                              {mod.title}
                            </h3>
                            <p className="mt-1 text-xs text-[#6D4E5E]">
                              {mod.focus}
                            </p>
                          </div>

                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#351C2A]/12 text-[#351C2A] transition-transform duration-300 ${
                              isOpen ? 'rotate-180 bg-[#FCE7EF] text-[#D83F7D]' : ''
                            }`}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#351C2A]/10 bg-[#FFF5F8]/45 px-6 py-4">
                            <ul className="divide-y divide-[#351C2A]/8">
                              {mod.lessons.map((lesson) => (
                                <li
                                  key={lesson.number}
                                  className="flex items-center gap-4 py-3 text-sm"
                                >
                                  <span className="font-mono text-xs font-semibold tabular-nums text-[#D83F7D]">
                                    {lesson.number}
                                  </span>
                                  <span className="font-medium text-[#351C2A]">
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
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
