import React, {useState} from 'react';
import {ChevronDown, ChevronUp, SlidersHorizontal, ArrowRight} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {InsightCategory} from '../types/portfolio';

const INSIGHT_CATEGORIES: InsightCategory[] = [
  'All',
  'Artificial Intelligence',
  'Education & Technology',
  'Entrepreneurship',
  'Digital Innovation',
  'Youth Empowerment',
  'Research & Data',
  'Creative Technology',
];

export function InsightsPage() {
  const {data, setCmsOpen, navigate} = usePortfolio();
  const [selectedCategory, setSelectedCategory] =
    useState<InsightCategory>('All');
  const [openId, setOpenId] = useState<string | null>(
    data.insights[0]?.id ?? null,
  );

  const visibleArticles = data.insights.filter(
    (item) =>
      selectedCategory === 'All' || item.category === selectedCategory,
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            Insights &amp; Thought Leadership
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
            Notes on technology, education, entrepreneurship, and building with purpose.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            This editorial space is prepared for upcoming essays, research reflections, and build journals. All entries below are clearly labelled editable placeholders—no fabricated publications or findings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCmsOpen(true)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-4 py-2.5 text-xs font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap self-start lg:self-auto"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" />
          <span>Edit Articles in Content Manager</span>
        </button>
      </header>

      {/* Category Filter */}
      <div
        role="tablist"
        aria-label="Filter insights by category"
        className="mt-10 flex flex-wrap items-center gap-1.5 rounded-xl bg-[#F1EFE9] dark:bg-[#0F172A] p-1.5 border border-[#E5E3DB] dark:border-[#1E293B]"
      >
        {INSIGHT_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                active
                  ? 'bg-white dark:bg-[#1E293B] text-[#0B1221] dark:text-white shadow-xs'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B1221] dark:hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Editorial Article Placeholders */}
      <div className="mt-12 divide-y divide-[#E5E3DB] dark:divide-[#1E293B] border-y border-[#E5E3DB] dark:border-[#1E293B]">
        {visibleArticles.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              No draft placeholders are currently filed under &ldquo;{selectedCategory}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className="mt-3 text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA] hover:underline"
            >
              View all categories
            </button>
          </div>
        ) : (
          visibleArticles.map((article, idx) => {
            const isOpen = openId === article.id;
            return (
              <article key={article.id} className="py-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B] dark:text-[#94A3B8]">
                      <span className="font-mono tabular-nums">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.category}</span>
                    </div>
                    <p className="mt-2 text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                      {article.statusNote}
                    </p>
                  </div>

                  <div className="lg:col-span-9">
                    <h2 className="font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                      {article.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenId(isOpen ? null : article.id)
                        }
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1221] dark:text-[#E2E8F0] hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                      >
                        <span>
                          {isOpen
                            ? 'Hide draft outline'
                            : 'Read outline & placeholder note'}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-3.5 w-3.5" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    {isOpen && (
                      <div className="mt-6 rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 space-y-4">
                        <div>
                          <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                            Planned Themes
                          </p>
                          <ul className="mt-2 space-y-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
                            {article.outlinePoints.map((point) => (
                              <li key={point} className="flex items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] shrink-0"
                                />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="pt-4 border-t border-[#E5E3DB] dark:border-[#1E293B]">
                          <p className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                            Editable Draft Body
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                            {article.editableDraftBody}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Collaboration Prompt */}
      <section className="mt-16 rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
            Interested in speaking, research collaboration, or co-authoring?
          </h2>
          <p className="mt-1.5 text-sm text-[#475569] dark:text-[#94A3B8]">
            I welcome thoughtful dialogues with educators, researchers, founders, and technology communities.
          </p>
        </div>
        <button
          type="button"
          onClick={() =>
            navigate('/contact', {
              enquiryType: 'Speaking or professional opportunity',
            })
          }
          className="inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap self-start sm:self-auto"
        >
          <span>Get in Touch</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </div>
  );
}
