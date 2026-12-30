import React from 'react';
import {ArrowRight} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {JAS_LOGO_PATH} from '../data/defaultContent';

export function AboutPage() {
  const {data, navigate} = usePortfolio();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Sub-navigation Switch between About Me & Expertise */}
      <div className="mb-10 flex items-center gap-1 p-1 rounded-lg bg-[#F1EFE9] dark:bg-[#0F172A] w-fit border border-[#E5E3DB] dark:border-[#1E293B]">
        <button
          type="button"
          onClick={() => navigate('/about')}
          className="px-4 py-2 text-xs font-medium rounded-md bg-white dark:bg-[#1E293B] text-[#0B1221] dark:text-white shadow-xs whitespace-nowrap"
        >
          About Me
        </button>
        <button
          type="button"
          onClick={() => navigate('/expertise')}
          className="px-4 py-2 text-xs font-medium rounded-md text-[#475569] dark:text-[#94A3B8] hover:text-[#0B1221] dark:hover:text-white transition-colors whitespace-nowrap"
        >
          Expertise &amp; Capabilities
        </button>
      </div>

      {/* Editorial Header */}
      <header className="max-w-4xl">
        <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          About {data.profile.fullName} ({data.profile.brandName})
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl lg:leading-[1.1] [text-wrap:balance]">
          {data.profile.aboutHeadline}
        </h1>
      </header>

      {/* Main Story + Side Context */}
      <section className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6 text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
          {data.profile.aboutStory.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <aside className="lg:col-span-5 space-y-6">
          {/* Portrait / Brand Card */}
          <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6">
            <div className="flex items-center gap-4">
              <img
                src={JAS_LOGO_PATH}
                alt="JAS brand emblem"
                referrerPolicy="no-referrer"
                className="h-14 w-14 rounded-xl object-cover border border-[#1E293B] shrink-0"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                  {data.profile.fullName}
                </h2>
                <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                  Professionally known as {data.profile.brandName} · Ghana
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 border-t border-[#E5E3DB] dark:border-[#1E293B] pt-5 text-sm">
              {data.profile.snapshot.map((item) => (
                <div key={item.id}>
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[#0B1221] dark:text-[#E2E8F0]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Philosophy Card */}
          <div className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#F7F6F2] dark:bg-[#0B1221] p-6">
            <p className="text-xs font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
              Professional Philosophy
            </p>
            <p className="mt-3 font-display text-lg font-semibold leading-snug text-[#0B1221] dark:text-[#F8FAFC]">
              &ldquo;{data.profile.philosophy}&rdquo;
            </p>
          </div>
        </aside>
      </section>

      {/* Beyond Job Titles */}
      <section className="mt-20 pt-16 border-t border-[#E5E3DB] dark:border-[#1E293B] grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC] sm:text-3xl">
            {data.profile.beyondTitlesTitle}
          </h2>
        </div>
        <div className="lg:col-span-8">
          <p className="text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1] sm:text-lg">
            {data.profile.beyondTitlesBody}
          </p>
        </div>
      </section>

      {/* My Mission */}
      <section className="mt-16 rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#0B1221] dark:bg-[#0F1B33] px-6 py-12 sm:px-12">
        <p className="text-sm font-medium text-[#93C5FD]">My Mission</p>
        <blockquote className="mt-4 max-w-4xl font-display text-2xl font-semibold leading-snug text-white sm:text-3xl [text-wrap:balance]">
          &ldquo;{data.profile.mission}&rdquo;
        </blockquote>
      </section>

      {/* My Working Principles */}
      <section className="mt-20 pt-16 border-t border-[#E5E3DB] dark:border-[#1E293B]">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
            How I Work
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC]">
            My Working Principles
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {data.profile.workingPrinciples.map((principle, idx) => (
            <div
              key={principle}
              className="rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6"
            >
              <span className="font-mono text-xs tabular-nums text-[#64748B] dark:text-[#94A3B8]">
                0{idx + 1}.
              </span>
              <p className="mt-3 font-display text-lg font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                {principle}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/expertise')}
            className="inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-6 py-3 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
          >
            <span>Explore Expertise &amp; Capabilities</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-6 py-3 text-sm font-medium text-[#0B1221] dark:text-[#F8FAFC] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors whitespace-nowrap"
          >
            <span>Contact Me</span>
          </button>
        </div>
      </section>
    </div>
  );
}
