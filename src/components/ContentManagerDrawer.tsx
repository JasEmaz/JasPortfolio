import React, {useState} from 'react';
import {X, Download, RotateCcw, Check} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';

type CmsTab = 'profile' | 'projects' | 'case-studies' | 'insights' | 'contact';

export function ContentManagerDrawer() {
  const {data, updateData, resetData, cmsOpen, setCmsOpen} = usePortfolio();
  const [activeTab, setActiveTab] = useState<CmsTab>('profile');
  const [exported, setExported] = useState(false);

  if (!cmsOpen) return null;

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jas-portfolio-content.json';
    link.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2000);
  };

  const tabs: {id: CmsTab; label: string}[] = [
    {id: 'profile', label: 'Profile & Bio'},
    {id: 'projects', label: 'Projects'},
    {id: 'case-studies', label: 'Case Studies'},
    {id: 'insights', label: 'Insights'},
    {id: 'contact', label: 'Contact & Links'},
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="JAS Portfolio Content Manager"
    >
      <div className="flex h-full w-full max-w-2xl flex-col bg-[#FAF9F6] dark:bg-[#070D1A] border-l border-[#E5E3DB] dark:border-[#1E293B] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E3DB] dark:border-[#1E293B] px-6 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0B1221] dark:text-[#F8FAFC]">
              Portfolio Content Manager
            </h2>
            <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
              Edits save automatically in this browser and can be exported as JSON for future Supabase/CMS sync.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCmsOpen(false)}
            aria-label="Close Content Manager"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1 overflow-x-auto border-b border-[#E5E3DB] dark:border-[#1E293B] px-6 py-2.5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#0B1221] dark:bg-[#2563EB] text-white'
                  : 'text-[#475569] dark:text-[#94A3B8] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Scrollable Editor Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                  Hero Headline
                </label>
                <input
                  type="text"
                  value={data.profile.heroHeadline}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: {...prev.profile, heroHeadline: e.target.value},
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] px-3 py-2 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                  Hero Description
                </label>
                <textarea
                  rows={3}
                  value={data.profile.heroDescription}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: {
                        ...prev.profile,
                        heroDescription: e.target.value,
                      },
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] px-3 py-2 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                  Portrait Image URL (optional)
                </label>
                <input
                  type="url"
                  value={data.profile.portraitUrl}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: {...prev.profile, portraitUrl: e.target.value},
                    }))
                  }
                  placeholder="https://... or upload directly on the homepage portrait frame"
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] px-3 py-2 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                  Mission Statement
                </label>
                <textarea
                  rows={3}
                  value={data.profile.mission}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: {...prev.profile, mission: e.target.value},
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] px-3 py-2 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                  Professional Philosophy
                </label>
                <textarea
                  rows={2}
                  value={data.profile.philosophy}
                  onChange={(e) =>
                    updateData((prev) => ({
                      ...prev,
                      profile: {...prev.profile, philosophy: e.target.value},
                    }))
                  }
                  className="mt-1.5 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] px-3 py-2 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                />
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-4">
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Update project statuses, summaries, or attach custom screenshot URLs for all featured and exploratory initiatives.
              </p>
              {data.projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                      {project.title}
                    </h3>
                    <span className="text-[11px] text-[#64748B]">
                      {project.featured ? 'Featured' : 'Exploratory'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-[11px] font-medium text-[#64748B]">
                        Development Status
                      </label>
                      <input
                        type="text"
                        value={project.status}
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === project.id
                                ? {...p, status: e.target.value}
                                : p,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium text-[#64748B]">
                        Screenshot / Mockup Image URL (optional)
                      </label>
                      <input
                        type="url"
                        value={project.imageUrl || ''}
                        placeholder="Leave blank for built-in schematic"
                        onChange={(e) =>
                          updateData((prev) => ({
                            ...prev,
                            projects: prev.projects.map((p) =>
                              p.id === project.id
                                ? {...p, imageUrl: e.target.value}
                                : p,
                            ),
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B]">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={project.shortDescription}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          projects: prev.projects.map((p) =>
                            p.id === project.id
                              ? {...p, shortDescription: e.target.value}
                              : p,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'case-studies' && (
            <div className="space-y-6">
              {data.caseStudies.map((cs) => (
                <div
                  key={cs.slug}
                  className="rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] p-4 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-base font-bold text-[#0B1221] dark:text-[#F8FAFC]">
                      {cs.projectTitle} Case Study
                    </h3>
                    <input
                      type="text"
                      value={cs.status}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          caseStudies: prev.caseStudies.map((item) =>
                            item.slug === cs.slug
                              ? {...item, status: e.target.value}
                              : item,
                          ),
                        }))
                      }
                      className="rounded-md border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                    />
                  </div>

                  {cs.sections
                    .filter((s) => s.placeholderNote !== undefined)
                    .map((sec) => (
                      <div key={sec.key} className="space-y-1.5">
                        <label className="block text-xs font-medium text-[#475569] dark:text-[#94A3B8]">
                          {sec.number}. {sec.title} — Evidence / Placeholder Note
                        </label>
                        <textarea
                          rows={2}
                          value={sec.placeholderNote || ''}
                          onChange={(e) =>
                            updateData((prev) => ({
                              ...prev,
                              caseStudies: prev.caseStudies.map((item) =>
                                item.slug === cs.slug
                                  ? {
                                      ...item,
                                      sections: item.sections.map((s) =>
                                        s.key === sec.key
                                          ? {
                                              ...s,
                                              placeholderNote: e.target.value,
                                            }
                                          : s,
                                      ),
                                    }
                                  : item,
                              ),
                            }))
                          }
                          className="w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                        />
                      </div>
                    ))}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'insights' && (
            <div className="space-y-4">
              {data.insights.map((article) => (
                <div
                  key={article.id}
                  className="rounded-xl border border-[#E5E3DB] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] p-4 space-y-3"
                >
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B]">
                      Article Title ({article.category})
                    </label>
                    <input
                      type="text"
                      value={article.title}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          insights: prev.insights.map((a) =>
                            a.id === article.id
                              ? {...a, title: e.target.value}
                              : a,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs font-medium text-[#0B1221] dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B]">
                      Summary
                    </label>
                    <textarea
                      rows={2}
                      value={article.summary}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          insights: prev.insights.map((a) =>
                            a.id === article.id
                              ? {...a, summary: e.target.value}
                              : a,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#64748B]">
                      Status Label
                    </label>
                    <input
                      type="text"
                      value={article.statusNote}
                      onChange={(e) =>
                        updateData((prev) => ({
                          ...prev,
                          insights: prev.insights.map((a) =>
                            a.id === article.id
                              ? {...a, statusNote: e.target.value}
                              : a,
                          ),
                        }))
                      }
                      className="mt-1 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A] px-2.5 py-1.5 text-xs text-[#0B1221] dark:text-[#F8FAFC]"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="space-y-4">
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Supply confirmed contact details here. Adding a WhatsApp number activates the floating WhatsApp contact button automatically.
              </p>

              {[
                {
                  key: 'professionalEmail' as const,
                  label: 'Professional Email',
                  placeholder: 'name@domain.com',
                },
                {
                  key: 'whatsappNumber' as const,
                  label: 'WhatsApp Number (international format, e.g. +233...)',
                  placeholder: 'Leave blank to keep floating WhatsApp hidden',
                },
                {
                  key: 'linkedinUrl' as const,
                  label: 'LinkedIn Profile URL',
                  placeholder: 'https://linkedin.com/in/...',
                },
                {
                  key: 'githubUrl' as const,
                  label: 'GitHub Profile URL',
                  placeholder: 'https://github.com/...',
                },
                {
                  key: 'otherPlatforms' as const,
                  label: 'Other Professional Platforms',
                  placeholder: 'YouTube, X, or studio links',
                },
                {
                  key: 'webhookEndpoint' as const,
                  label: 'Contact Form Webhook / Supabase Edge Function URL',
                  placeholder: 'https://... (leave blank for transparent local capture)',
                },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-xs font-semibold text-[#0B1221] dark:text-[#F8FAFC]">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={data.contact[field.key]}
                    placeholder={field.placeholder}
                    onChange={(e) =>
                      updateData((prev) => ({
                        ...prev,
                        contact: {
                          ...prev.contact,
                          [field.key]: e.target.value,
                        },
                      }))
                    }
                    className="mt-1.5 w-full rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] bg-white dark:bg-[#0D1526] px-3 py-2 text-sm text-[#0B1221] dark:text-[#F8FAFC]"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E3DB] dark:border-[#1E293B] px-6 py-4">
          <button
            type="button"
            onClick={resetData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-3.5 py-2 text-xs font-medium text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Defaults</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#D6D3C9] dark:border-[#1E293B] px-3.5 py-2 text-xs font-medium text-[#0B1221] dark:text-[#F8FAFC] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]"
            >
              {exported ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  <span>Exported JSON</span>
                </>
              ) : (
                <>
                  <Download className="h-3.5 w-3.5" />
                  <span>Export JSON</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setCmsOpen(false)}
              className="rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8]"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
