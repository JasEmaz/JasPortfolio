import React, {useState, useEffect} from 'react';
import {Menu, X, Sun, Moon, SlidersHorizontal} from 'lucide-react';
import {usePortfolio} from '../context/PortfolioContext';
import {JAS_LOGO_PATH} from '../data/defaultContent';
import {RoutePath} from '../types/portfolio';

const PRIMARY_NAV_LINKS: {label: string; path: RoutePath}[] = [
  {label: 'About', path: '/about'},
  {label: 'Projects', path: '/projects'},
  {label: 'Case Studies', path: '/case-studies'},
  {label: 'Services', path: '/services'},
  {label: 'Insights', path: '/insights'},
];

const MOBILE_ALL_LINKS: {label: string; path: RoutePath}[] = [
  {label: 'Home', path: '/'},
  {label: 'About Me', path: '/about'},
  {label: 'Expertise & Capabilities', path: '/expertise'},
  {label: 'Projects & Innovations', path: '/projects'},
  {label: 'Case Studies', path: '/case-studies'},
  {label: 'Services', path: '/services'},
  {label: 'Insights', path: '/insights'},
  {label: 'Contact', path: '/contact'},
];

export function Navbar() {
  const {
    route,
    navigate,
    theme,
    toggleTheme,
    setCmsOpen,
    openQuickContact,
    data,
  } = usePortfolio();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [route.path, route.caseStudySlug]);

  const handleLinkClick = (e: React.MouseEvent, path: RoutePath) => {
    e.preventDefault();
    navigate(path);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E5E3DB] dark:border-[#1E293B] bg-[#FAF9F6]/92 dark:bg-[#070D1A]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark + Attached JAS Logo */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex items-center gap-3 whitespace-nowrap shrink-0 group"
          aria-label={`${data.profile.brandName} — ${data.profile.fullName} Home`}
        >
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-[#030A1C] border border-[#1E293B]/60 shrink-0">
            <img
              src={JAS_LOGO_PATH}
              alt="JAS brand logo"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center scale-[1.28] transition-transform duration-200 group-hover:scale-[1.34]"
            />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#0B1221] dark:text-[#F8FAFC] whitespace-nowrap shrink-0">
            {data.profile.brandName}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {PRIMARY_NAV_LINKS.map((item) => {
            const isActive =
              route.path === item.path ||
              (item.path === '/about' && route.path === '/expertise');
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-[#1D4ED8] dark:text-[#60A5FA]'
                    : 'text-[#475569] dark:text-[#94A3B8] hover:text-[#0B1221] dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1.25rem] h-[2px] bg-[#1D4ED8] dark:bg-[#3B82F6]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action (Desktop) / Menu Toggle (Mobile) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => openQuickContact()}
            className="hidden lg:inline-flex items-center justify-center rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-4 py-2 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Let&apos;s Work Together
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] text-[#0B1221] dark:text-[#F8FAFC] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E5E3DB] dark:border-[#1E293B] bg-[#FAF9F6] dark:bg-[#070D1A]">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto max-w-7xl px-4 py-4 sm:px-6 space-y-1"
          >
            {MOBILE_ALL_LINKS.map((item) => {
              const isActive = route.path === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EFF6FF] dark:bg-[#172554]/50 text-[#1D4ED8] dark:text-[#93C5FD]'
                      : 'text-[#1E293B] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openQuickContact();
                }}
                className="w-full rounded-lg bg-[#0B1221] dark:bg-[#2563EB] px-4 py-3 text-sm font-medium text-white hover:bg-[#1E293B] dark:hover:bg-[#1D4ED8] transition-colors"
              >
                Quick Client Inquiry
              </button>
            </div>

            <div className="pt-4 mt-3 border-t border-[#E5E3DB] dark:border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] px-3.5 py-2.5 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]"
              >
                {theme === 'light' ? (
                  <>
                    <Moon className="h-4 w-4" />
                    <span>Dark theme</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-4 w-4" />
                    <span>Light theme</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setCmsOpen(true);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E3DB] dark:border-[#1E293B] px-3.5 py-2.5 text-sm font-medium text-[#334155] dark:text-[#CBD5E1] hover:bg-[#F1EFE9] dark:hover:bg-[#111A2E]"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Manage Content</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
