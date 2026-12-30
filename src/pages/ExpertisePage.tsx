import React from 'react';
import {ArrowRight} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';

export function ExpertisePage() {
  const {data, navigate} = usePortfolio();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Sub-navigation Switch between About Me & Expertise */}
      <div className="mb-10 flex items-center gap-1 p-1 rounded-lg bg-[#F1EFE9] dark:bg-[#0F172A] w-fit border border-[#E5E3DB] dark:border-[#1E293B]">
        <button
          type="button"
          onClick={() => navigate('/about')}
          className="px-4 py-2 text-xs font-medium rounded-md text-[#475569] dark:text-[#94A3B8] hover:text-[#0B1221] dark:hover:text-white transition-colors whitespace-nowrap"
        >
          About Me
        </button>
        <button
          type="button"
          onClick={() => navigate('/expertise')}
          className="px-4 py-2 text-xs font-medium rounded-md bg-white dark:bg-[#1E293B] text-[#0B1221] dark:text-white shadow-xs whitespace-nowrap"
        >
          Expertise &amp; Capabilities
        </button>
      </div>

      {/* Header */}
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          Expertise &amp; Capabilities
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
          Practical capabilities across technology, education, strategy, research, and creative production.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          These represent my active areas of capability, hands-on practice, and focused exploration—not overstated claims of mastery in every field. My strength lies in connecting these disciplines to shape practical, grounded solutions.
        </p>
      </header>

      {/* 5 Organised Categories */}
      <div className="mt-14 divide-y divide-[#E5E3DB] dark:divide-[#1E293B] border-y border-[#E5E3DB] dark:border-[#1E293B]">
        {data.capabilities.map((cat) => (
          <section
            key={cat.id}
            className="py-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="lg:col-span-5">
              <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                Category {cat.number}
              </span>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                {cat.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {cat.summary}
              </p>
            </div>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] px-4 py-3.5 text-sm font-medium text-[#1E293B] dark:text-[#E2E8F0]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* Conversion Strip */}
      <section className="mt-16 rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-8 sm:p-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
            Looking to collaborate on a project or initiative?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            Review how these capabilities translate into structured service engagements or get in touch to discuss your goals.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/services')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-5 py-2.5 text-sm font-medium text-[#0B1221] dark:text-[#F8FAFC] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap"
          >
            <span>Discuss an Idea</span>
          </button>
        </div>
      </section>
    </div>
  );
}
