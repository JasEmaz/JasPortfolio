import React, {useState} from 'react';
import {AnimatePresence, LayoutGroup, motion} from 'motion/react';
import {
  ChevronDown,
  ChevronUp,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {ProjectFilterCategory, ProjectItem} from '../types/portfolio';
import {ProjectVisual} from '../components/ProjectVisual';

const FILTERS: ProjectFilterCategory[] = [
  'All',
  'Technology',
  'Education',
  'Entrepreneurship',
  'Research',
  'Creative',
];

const CARD_TRANSITION = {
  layout: {duration: 0.34, ease: [0.16, 1, 0.3, 1] as const},
  opacity: {duration: 0.22, ease: 'easeOut' as const},
  scale: {duration: 0.26, ease: [0.16, 1, 0.3, 1] as const},
};

export function ProjectsPage() {
  const {
    data,
    activeProjectFilter,
    setActiveProjectFilter,
    navigate,
    setCmsOpen,
  } = usePortfolio();

  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    youthear: true,
  });

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({...prev, [id]: !prev[id]}));
  };

  const countForCategory = (category: ProjectFilterCategory) =>
    category === 'All'
      ? data.projects.length
      : data.projects.filter((p) => p.filterTags.includes(category)).length;

  const matchesFilter = (project: ProjectItem) =>
    activeProjectFilter === 'All' ||
    project.filterTags.includes(activeProjectFilter);

  const featuredProjects = data.projects.filter(
    (p) => p.featured && matchesFilter(p),
  );
  const additionalProjects = data.projects.filter(
    (p) => !p.featured && matchesFilter(p),
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            Projects &amp; Innovations
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
            Exploring real problems and building practical digital solutions.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Each initiative below reflects its current, honest stage of development—from ongoing classroom practice and active creative production to MVP builds and early-stage venture concepts.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCmsOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-4 py-2.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap self-start lg:self-auto"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Edit Project Statuses</span>
        </button>
      </header>

      <LayoutGroup id="jas-projects-layout">
        {/* Interactive Filter Controls with Shared Sliding Active Indicator */}
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="mt-10 flex flex-wrap items-center gap-1 rounded-xl bg-[#F1EFE9] dark:bg-[#0F172A] p-1.5 border border-[#E5E3DB] dark:border-[#1E293B] w-fit max-w-full"
        >
          {FILTERS.map((category) => {
            const active = activeProjectFilter === category;
            const count = countForCategory(category);
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveProjectFilter(category)}
                className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'text-[#0B1221] dark:text-white'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B1221] dark:hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeProjectFilterIndicator"
                    transition={{
                      type: 'spring',
                      stiffness: 420,
                      damping: 34,
                    }}
                    className="absolute inset-0 rounded-lg bg-white dark:bg-[#1E293B] shadow-xs"
                  />
                )}
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[10.5px] tabular-nums ${
                      active
                        ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                        : 'text-[#64748B] dark:text-[#64748B]'
                    }`}
                  >
                    {count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Projects with Smooth Layout & Enter/Exit Transitions */}
        <section className="mt-12 space-y-8">
          <div className="flex items-baseline justify-between border-b border-[#E5E3DB] dark:border-[#1E293B] pb-4">
            <h2 className="font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
              Featured Initiatives
            </h2>
            <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
              {featuredProjects.length} shown
            </span>
          </div>

          <motion.div layout className="space-y-8">
            <AnimatePresence mode="popLayout" initial={false}>
              {featuredProjects.length === 0 ? (
                <motion.div
                  key="featured-empty"
                  layout
                  initial={{opacity: 0, y: 10}}
                  animate={{opacity: 1, y: 0}}
                  exit={{opacity: 0, y: -10}}
                  transition={{duration: 0.22}}
                  className="rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-10 text-center"
                >
                  <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
                    No featured initiatives match the selected filter.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveProjectFilter('All')}
                    className="mt-4 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
                  >
                    Show all projects
                  </button>
                </motion.div>
              ) : (
                featuredProjects.map((project, index) => {
                  const isOpen = Boolean(expandedIds[project.id]);
                  return (
                    <motion.article
                      key={project.id}
                      layout
                      initial={{opacity: 0, y: 14, scale: 0.985}}
                      animate={{opacity: 1, y: 0, scale: 1}}
                      exit={{opacity: 0, y: -10, scale: 0.985}}
                      transition={CARD_TRANSITION}
                      className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 sm:p-8"
                    >
                      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                        {/* Visual Mockup Column */}
                        <div className="lg:col-span-5">
                          <ProjectVisual
                            visualKey={project.visualKey}
                            title={project.title}
                            imageUrl={project.imageUrl}
                          />
                        </div>

                        {/* Core Project Summary */}
                        <div className="lg:col-span-7 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                              <span className="font-mono tabular-nums">
                                0{index + 1}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span>{project.categoryLabel}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                                {project.status}
                              </span>
                            </div>

                            <h3 className="mt-2.5 font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC] sm:text-3xl">
                              {project.title}
                            </h3>

                            <p className="mt-3 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                              {project.shortDescription}
                            </p>

                            {/* Key Focus Highlights — Unboxed Editorial List */}
                            <div className="mt-5">
                              <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                                Core Focus Areas
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.highlights.join(' · ')}
                              </p>
                            </div>

                            {/* Role & Confirmed Stack */}
                            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 border-t border-[#E5E3DB] dark:border-[#1E293B] pt-4 text-sm">
                              <div>
                                <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                                  My Role
                                </p>
                                <p className="mt-1 text-[#0B1221] dark:text-[#E2E8F0]">
                                  {project.role}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                                  Confirmed Tools &amp; Technology
                                </p>
                                <p className="mt-1 text-[#0B1221] dark:text-[#E2E8F0]">
                                  {project.technologies.join(', ')}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Controls */}
                          <div className="mt-6 flex flex-wrap items-center gap-4">
                            <button
                              type="button"
                              onClick={() => toggleExpand(project.id)}
                              aria-expanded={isOpen}
                              className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-4 py-2 text-xs font-medium text-[#0B1221] dark:text-[#F8FAFC] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap"
                            >
                              <span>
                                {isOpen
                                  ? 'Hide full breakdown'
                                  : 'Inspect problem, solution & lessons'}
                              </span>
                              {isOpen ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            {project.caseStudySlug && (
                              <button
                                type="button"
                                onClick={() =>
                                  navigate('/case-studies', {
                                    caseStudySlug: project.caseStudySlug,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                              >
                                <span>Read Full Case Study</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Smoothly Animated Expandable Detailed Breakdown */}
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`${project.id}-details`}
                            initial={{opacity: 0, y: -6}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -6}}
                            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                            className="mt-8 pt-6 border-t border-[#E5E3DB] dark:border-[#1E293B] grid grid-cols-1 gap-6 md:grid-cols-2"
                          >
                            <div>
                              <h4 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Problem Being Addressed
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.problem}
                              </p>
                            </div>

                            <div>
                              <h4 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Proposed Solution
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.solution}
                              </p>
                            </div>

                            <div>
                              <h4 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Target Audience
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.targetAudience}
                              </p>
                            </div>

                            <div>
                              <h4 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Lessons &amp; Future Direction
                              </h4>
                              <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.lessonsAndDirection}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.article>
                  );
                })
              )}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* Additional / Exploratory Projects with Smooth Layout Reflow */}
        <motion.section layout className="mt-20">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-[#E5E3DB] dark:border-[#1E293B] pb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                Additional &amp; Exploratory Concepts
              </h2>
              <p className="mt-1 text-sm text-[#475569] dark:text-[#94A3B8]">
                Early-stage concepts and research explorations—not presented as completed products. Individual development statuses can be updated anytime in the Content Manager.
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8] shrink-0">
              {additionalProjects.length} concepts
            </span>
          </div>

          <motion.div
            layout
            className="mt-6 divide-y divide-[#E5E3DB] dark:divide-[#1E293B] border-b border-[#E5E3DB] dark:border-[#1E293B]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {additionalProjects.length === 0 ? (
                <motion.p
                  key="additional-empty"
                  layout
                  initial={{opacity: 0}}
                  animate={{opacity: 1}}
                  exit={{opacity: 0}}
                  transition={{duration: 0.2}}
                  className="py-6 text-sm text-[#64748B] dark:text-[#94A3B8]"
                >
                  No exploratory concepts match this filter.
                </motion.p>
              ) : (
                additionalProjects.map((project) => {
                  const isOpen = Boolean(expandedIds[project.id]);
                  return (
                    <motion.div
                      key={project.id}
                      layout
                      initial={{opacity: 0, y: 10}}
                      animate={{opacity: 1, y: 0}}
                      exit={{opacity: 0, y: -8}}
                      transition={CARD_TRANSITION}
                      className="py-5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleExpand(project.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 text-left group"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                            <span>{project.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                              {project.status}
                            </span>
                          </div>
                          <h3 className="mt-1 font-display text-xl font-bold text-[#0B1221] dark:text-[#F8FAFC] group-hover:text-[#1D4ED8] dark:group-hover:text-[#60A5FA] transition-colors">
                            {project.title}
                          </h3>
                        </div>

                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] text-[#475569] dark:text-[#94A3B8] shrink-0">
                          {isOpen ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={`${project.id}-extra-details`}
                            initial={{opacity: 0, y: -6}}
                            animate={{opacity: 1, y: 0}}
                            exit={{opacity: 0, y: -6}}
                            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
                            className="mt-5 grid grid-cols-1 gap-6 rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 md:grid-cols-2"
                          >
                            <div className="md:col-span-2">
                              <p className="text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                                {project.shortDescription}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Problem &amp; Context
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.problem}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Proposed Direction
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.solution}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Target Audience &amp; Role
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.targetAudience} — Role: {project.role}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                                Lessons &amp; Next Exploration
                              </p>
                              <p className="mt-1.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                                {project.lessonsAndDirection}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  );
                })
              )}
            </AnimatePresence>
          </motion.div>
        </motion.section>
      </LayoutGroup>
    </div>
  );
}
