import React, {useEffect, useState} from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Sun,
  Moon,
  SlidersHorizontal,
  MessageCircle,
} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {JAS_LOGO_PATH} from '../data/defaultContent';
import {RoutePath} from '../types/portfolio';

const EXPLORE_LINKS: {label: string; path: RoutePath}[] = [
  {label: 'Home', path: '/'},
  {label: 'About Me', path: '/about'},
  {label: 'Expertise & Capabilities', path: '/expertise'},
  {label: 'Projects & Innovations', path: '/projects'},
];

const WORK_LINKS: {label: string; path: RoutePath}[] = [
  {label: 'Case Studies', path: '/case-studies'},
  {label: 'Services', path: '/services'},
  {label: 'Insights & Reflections', path: '/insights'},
  {label: 'Contact', path: '/contact'},
];

export function Footer() {
  const {data, navigate, theme, toggleTheme, setCmsOpen, openQuickContact} =
    usePortfolio();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    navigate(path);
  };

  const scrollToTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const cleanWhatsapp = data.contact.whatsappNumber.replace(/[^\d]/g, '');

  return (
    <>
      <footer className="border-t border-[#E5E3DB] dark:border-[#1E293B] bg-[#0B1221] text-[#E2E8F0]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Brand Column with Attached Logo */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 overflow-hidden rounded-xl border border-[#1E293B] bg-[#030A1C] shrink-0">
                  <img
                    src={JAS_LOGO_PATH}
                    alt="JAS Creative Studio official logo"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-white tracking-tight">
                    {data.profile.brandName} · {data.profile.fullName}
                  </p>
                  <p className="text-sm text-[#94A3B8] mt-0.5">
                    {data.profile.tagline}
                  </p>
                </div>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-[#94A3B8]">
                {data.profile.positioning}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => openQuickContact()}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                >
                  <span>Quick Inquiry</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <a
                  href="/contact"
                  onClick={(e) => handleNav(e, '/contact')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8] hover:text-white transition-colors whitespace-nowrap"
                >
                  <span>Full contact page</span>
                </a>
              </div>
            </div>

            {/* Navigation Column 1 */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-display text-sm font-semibold text-white">
                Platform
              </h2>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {EXPLORE_LINKS.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNav(e, item.path)}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Navigation Column 2 */}
            <div className="lg:col-span-2 space-y-4">
              <h2 className="font-display text-sm font-semibold text-white">
                Collaboration
              </h2>
              <ul className="space-y-2.5 text-sm text-[#94A3B8]">
                {WORK_LINKS.map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => handleNav(e, item.path)}
                      className="hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Channels & Site Controls */}
            <div className="lg:col-span-3 space-y-4">
              <h2 className="font-display text-sm font-semibold text-white">
                Direct Channels
              </h2>
              <div className="space-y-2 text-sm text-[#94A3B8]">
                <p>
                  Email:{' '}
                  {data.contact.professionalEmail ? (
                    <a
                      href={`mailto:${data.contact.professionalEmail}`}
                      className="text-[#93C5FD] hover:underline"
                    >
                      {data.contact.professionalEmail}
                    </a>
                  ) : (
                    <span className="text-[#64748B]">Editable placeholder</span>
                  )}
                </p>
                <p>
                  LinkedIn:{' '}
                  {data.contact.linkedinUrl ? (
                    <a
                      href={data.contact.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#93C5FD] hover:underline"
                    >
                      Profile link
                    </a>
                  ) : (
                    <span className="text-[#64748B]">Editable placeholder</span>
                  )}
                </p>
                <p>
                  GitHub:{' '}
                  {data.contact.githubUrl ? (
                    <a
                      href={data.contact.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#93C5FD] hover:underline"
                    >
                      Repository profile
                    </a>
                  ) : (
                    <span className="text-[#64748B]">Editable placeholder</span>
                  )}
                </p>
                <p className="text-xs text-[#64748B] pt-1">
                  {data.contact.locationLabel}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-14 pt-8 border-t border-[#1E293B] flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-[#94A3B8]">
            <p>
              © {new Date().getFullYear()} {data.profile.fullName} ({data.profile.brandName}). All rights reserved.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-3.5 w-3.5" />
                    <span>Dark Mode</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5" />
                    <span>Light Mode</span>
                  </>
                )}
              </button>

              <span aria-hidden="true" className="text-[#334155]">
                ·
              </span>

              <button
                type="button"
                onClick={() => setCmsOpen(true)}
                className="inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>Content Manager</span>
              </button>

              <span aria-hidden="true" className="text-[#334155]">
                ·
              </span>

              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Back-to-Top & Conditional WhatsApp Control (WhatsApp renders ONLY after actual number is supplied) */}
      <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        {cleanWhatsapp.length >= 8 && (
          <a
            href={`https://wa.me/${cleanWhatsapp}`}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0F766E] px-4 text-sm font-medium text-white shadow-md hover:bg-[#115E59] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        )}
        {showTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] bg-[#FFFFFF] dark:bg-[#0F172A] text-[#0B1221] dark:text-[#F8FAFC] shadow-sm hover:border-[#1D4ED8] dark:hover:border-[#3B82F6] transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
      </div>
    </>
  );
}
