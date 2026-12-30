import React from 'react';
import {ArrowRight, FileEdit} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {ProjectVisual} from '../components/ProjectVisual';

export function CaseStudiesPage() {
  const {data, route, navigate, setCmsOpen} = usePortfolio();

  const activeSlug = route.caseStudySlug || data.caseStudies[0]?.slug;
  const activeStudy =
    data.caseStudies.find((c) => c.slug === activeSlug) ?? data.caseStudies[0];

  if (!activeStudy) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header & Reusable Framework Intro */}
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          Case Studies · Problem-Solving Architecture
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
          How I frame problems, test assumptions, and build practical products.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Each case study follows a consistent ten-part research and product strategy template. Where field evidence, screenshots, or pilot outcomes are not yet collected, editable placeholders are marked transparently.
        </p>
      </header>

      {/* Case Study Switcher */}
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E3DB] dark:border-[#1E293B] pb-6">
        <div
          role="tablist"
          aria-label="Select case study"
          className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F1EFE9] dark:bg-[#0F172A] p-1.5 border border-[#E5E3DB] dark:border-[#1E293B]"
        >
          {data.caseStudies.map((study) => {
            const isSelected = study.slug === activeStudy.slug;
            return (
              <button
                key={study.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() =>
                  navigate('/case-studies', {caseStudySlug: study.slug})
                }
                className={`rounded-lg px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'bg-white dark:bg-[#1E293B] text-[#0B1221] dark:text-white shadow-xs'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B1221] dark:hover:text-white'
                }`}
              >
                {study.projectTitle}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setCmsOpen(true)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] dark:text-[#94A3B8] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] whitespace-nowrap"
        >
          <FileEdit className="h-3.5 w-3.5" />
          <span>Update Case Study Placeholders</span>
        </button>
      </div>

      {/* Case Study Hero Banner */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
            <span>{activeStudy.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              {activeStudy.status}
            </span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#0B1221] dark:text-[#F8FAFC] sm:text-4xl">
            {activeStudy.projectTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
            {activeStudy.subtitle}
          </p>
          <p className="mt-4 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8] rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] bg-[#F7F6F2] dark:bg-[#0B1221] px-4 py-3">
            {activeStudy.lastUpdatedNote}
          </p>
        </div>

        <div className="lg:col-span-6">
          <ProjectVisual
            visualKey={activeStudy.visualKey}
            title={activeStudy.projectTitle}
          />
        </div>
      </section>

      {/* 10-Section Reusable Case Study Body with Sticky Index */}
      <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Left Sticky Section Navigation */}
        <aside className="hidden lg:block lg:col-span-4">
          <div className="sticky top-24 rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6">
            <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
              Case Study Structure
            </p>
            <nav
              aria-label="Case study sections"
              className="mt-4 space-y-2 text-sm"
            >
              {activeStudy.sections.map((section) => (
                <a
                  key={section.key}
                  href={`#cs-${section.key}`}
                  className="flex items-baseline gap-2.5 text-[#475569] dark:text-[#94A3B8] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA] transition-colors py-0.5"
                >
                  <span className="font-mono text-xs tabular-nums text-[#64748B]">
                    {section.number}
                  </span>
                  <span>{section.title}</span>
                </a>
              ))}
            </nav>
          </div>
        </aside>

        {/* Right Content Sections */}
        <div className="lg:col-span-8 divide-y divide-[#E5E3DB] dark:divide-[#1E293B] border-y border-[#E5E3DB] dark:border-[#1E293B]">
          {activeStudy.sections.map((section) => (
            <section
              key={section.key}
              id={`cs-${section.key}`}
              className="scroll-mt-24 py-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                  {section.number}.
                </span>
                <h3 className="font-display text-xl font-bold text-[#0B1221] dark:text-[#F8FAFC] sm:text-2xl">
                  {section.title}
                </h3>
              </div>

              <p className="mt-4 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                {section.content}
              </p>

              {section.placeholderNote && (
                <div className="mt-5 rounded-xl border border-dashed border-[#CBD5E1] dark:border-[#334155] bg-[#F7F6F2] dark:bg-[#0B1221] px-4 py-3.5 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                  <span className="font-semibold text-[#0B1221] dark:text-[#E2E8F0]">
                    Evidence &amp; Asset Slot:{' '}
                  </span>
                  {section.placeholderNote}
                </div>
              )}
            </section>
          ))}
        </div>
      </div>

      {/* Bottom Navigation Between Case Studies & Contact CTA */}
      <section className="mt-16 rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            Interested in this work?
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
            Discuss {activeStudy.projectTitle} or collaborate on a similar initiative.
          </h3>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() =>
              navigate('/contact', {enquiryType: 'Business collaboration'})
            }
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            <span>Discuss an Idea</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
