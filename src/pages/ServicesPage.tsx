import React from 'react';
import {ArrowRight} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';

export function ServicesPage() {
  const {data, navigate} = usePortfolio();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <header className="max-w-3xl">
        <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
          Services &amp; Engagement Packages
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] sm:text-5xl [text-wrap:balance]">
          Let&apos;s turn your next idea into something valuable.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          Every engagement is scoped honestly around your goals, constraints, and stage of work. Pricing is tailored after an initial conversation so you only invest in what actually moves your project forward.
        </p>
      </header>

      {/* 5 Structured Service Packages */}
      <div className="mt-14 space-y-8">
        {data.services.map((service) => (
          <article
            key={service.id}
            className="rounded-2xl border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0D1526] p-6 sm:p-8 lg:p-10"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              {/* Left Summary & CTA */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs tabular-nums text-[#1D4ED8] dark:text-[#60A5FA]">
                    {service.number}.
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#E5E3DB] dark:border-[#1E293B]">
                  <p className="text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
                    Who it serves
                  </p>
                  <p className="mt-1 text-sm text-[#0B1221] dark:text-[#E2E8F0]">
                    {service.whoItServes}
                  </p>

                  <button
                    type="button"
                    onClick={() =>
                      navigate('/contact', {
                        enquiryType: service.defaultEnquiryType,
                      })
                    }
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Details: Problems Addressed & Deliverables */}
              <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:border-l lg:border-[#E5E3DB] dark:lg:border-[#1E293B] lg:pl-8">
                <div>
                  <h3 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                    Problems It Addresses
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {service.problemsAddressed.map((problem) => (
                      <li key={problem} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 rounded-full bg-[#64748B] shrink-0"
                        />
                        <span>{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                    Expected Deliverables
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA] shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Custom Scope Invitation */}
      <section className="mt-16 rounded-2xl bg-[#0B1221] dark:bg-[#0F1B33] border border-[#1E293B] p-8 sm:p-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Not sure which package fits your needs?
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
            Share a brief summary of what you are exploring. We can clarify scope together before deciding on the best next step.
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/contact', {enquiryType: 'Consulting'})}
          className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap self-start lg:self-auto"
        >
          <span>Request a Consultation</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </div>
  );
}
