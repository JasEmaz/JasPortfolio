import React, {createContext, useContext, useEffect, useState, useCallback} from 'react';
import {
  EnquiryRecord,
  PortfolioData,
  ProjectFilterCategory,
  RoutePath,
} from '../types/portfolio';
import {DEFAULT_PORTFOLIO_DATA} from '../data/defaultContent';

const CONTENT_STORAGE_KEY = 'jas_portfolio_content_v1';
const ENQUIRIES_STORAGE_KEY = 'jas_portfolio_enquiries_v1';
const THEME_STORAGE_KEY = 'jas_portfolio_theme_v1';

export type ThemeMode = 'light' | 'dark';

interface RouteState {
  path: RoutePath;
  caseStudySlug?: string;
}

function parsePathname(pathname: string): RouteState {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean.startsWith('/case-studies/')) {
    const slug = clean.replace('/case-studies/', '');
    return {path: '/case-studies', caseStudySlug: slug};
  }
  const validRoutes: RoutePath[] = [
    '/',
    '/about',
    '/expertise',
    '/projects',
    '/case-studies',
    '/services',
    '/insights',
    '/contact',
  ];
  if (validRoutes.includes(clean as RoutePath)) {
    return {path: clean as RoutePath};
  }
  return {path: '/'};
}

interface PortfolioContextValue {
  data: PortfolioData;
  updateData: (updater: (prev: PortfolioData) => PortfolioData) => void;
  resetData: () => void;
  route: RouteState;
  navigate: (
    path: RoutePath,
    options?: {
      caseStudySlug?: string;
      projectFilter?: ProjectFilterCategory;
      enquiryType?: string;
    },
  ) => void;
  activeProjectFilter: ProjectFilterCategory;
  setActiveProjectFilter: (filter: ProjectFilterCategory) => void;
  prefilledEnquiryType: string;
  setPrefilledEnquiryType: (type: string) => void;
  theme: ThemeMode;
  toggleTheme: () => void;
  cmsOpen: boolean;
  setCmsOpen: (open: boolean) => void;
  quickContactOpen: boolean;
  openQuickContact: (defaultCategory?: string) => void;
  closeQuickContact: () => void;
  enquiries: EnquiryRecord[];
  saveEnquiryRecord: (record: EnquiryRecord) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const ROUTE_META: Record<RoutePath, {title: string; description: string}> = {
  '/': {
    title: 'JAS (Emmanuel Asare) — Technologist, Educator & Entrepreneur',
    description:
      'Turning ideas into practical solutions through technology, education, research, and creativity. Think. Build. Innovate. Impact.',
  },
  '/about': {
    title: 'About Emmanuel Asare (JAS) — Philosophy, Mission & Story',
    description:
      'Discover the story, Actuarial Science foundation, computing education work, mission, and working principles of Emmanuel Asare (JAS).',
  },
  '/expertise': {
    title: 'Expertise & Capabilities — JAS (Emmanuel Asare)',
    description:
      'Explore JAS capabilities across Technology & Digital Solutions, Education & Learning, Entrepreneurship, Research & Data, and Creative Technology.',
  },
  '/projects': {
    title: 'Projects & Innovations — JAS (Emmanuel Asare)',
    description:
      'Explore YouthEar, ConnectiYen, Jas SHIELD, Pay 2 Read, JAS Micro-Drama Studio, Computing Education Portfolio, and emerging concepts.',
  },
  '/case-studies': {
    title: 'Case Studies — Strategic Problem Solving by JAS',
    description:
      'Deep-dive case studies for YouthEar and ConnectiYen demonstrating research, strategy, implementation approach, and honest progress.',
  },
  '/services': {
    title: 'Services — Digital Consulting, AI Development & Education | JAS',
    description:
      'Partner with Emmanuel Asare (JAS) for digital product consulting, AI-assisted development, business research, computing education, and creative production.',
  },
  '/insights': {
    title: 'Insights & Thought Leadership — JAS (Emmanuel Asare)',
    description:
      'Editorial reflections and thought leadership on AI-assisted development, digital literacy, startup execution, youth empowerment, and creative technology.',
  },
  '/contact': {
    title: 'Contact JAS (Emmanuel Asare) — Start a Conversation',
    description:
      'Get in touch with Emmanuel Asare (JAS) for technology projects, consulting, education partnerships, research, or creative collaborations.',
  },
};

export function PortfolioProvider({children}: {children: React.ReactNode}) {
  const [data, setData] = useState<PortfolioData>(() => {
    try {
      const saved = localStorage.getItem(CONTENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<PortfolioData>;
        return {
          ...DEFAULT_PORTFOLIO_DATA,
          ...parsed,
          profile: {
            ...DEFAULT_PORTFOLIO_DATA.profile,
            ...(parsed.profile ?? {}),
          },
          contact: {
            ...DEFAULT_PORTFOLIO_DATA.contact,
            ...(parsed.contact ?? {}),
          },
        };
      }
    } catch {
      // Fall back to default content if local storage is unavailable or corrupted
    }
    return DEFAULT_PORTFOLIO_DATA;
  });

  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as EnquiryRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  const [route, setRoute] = useState<RouteState>(() =>
    parsePathname(window.location.pathname),
  );
  const [activeProjectFilter, setActiveProjectFilter] =
    useState<ProjectFilterCategory>('All');
  const [prefilledEnquiryType, setPrefilledEnquiryType] = useState<string>(
    'Technology project',
  );
  const [cmsOpen, setCmsOpen] = useState(false);
  const [quickContactOpen, setQuickContactOpen] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  // Persist content changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors
    }
  }, [data]);

  // Persist local enquiry records
  useEffect(() => {
    try {
      localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(enquiries));
    } catch {
      // Ignore quota errors
    }
  }, [enquiries]);

  // Handle browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
      window.scrollTo({top: 0, behavior: 'smooth'});
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Update SEO document title and meta description per route
  useEffect(() => {
    const meta = ROUTE_META[route.path] ?? ROUTE_META['/'];
    let title = meta.title;
    if (route.path === '/case-studies' && route.caseStudySlug) {
      const cs = data.caseStudies.find((c) => c.slug === route.caseStudySlug);
      if (cs) {
        title = `${cs.projectTitle} Case Study — JAS (Emmanuel Asare)`;
      }
    }
    document.title = title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
  }, [route, data.caseStudies]);

  const navigate = useCallback(
    (
      path: RoutePath,
      options?: {
        caseStudySlug?: string;
        projectFilter?: ProjectFilterCategory;
        enquiryType?: string;
      },
    ) => {
      if (options?.projectFilter) {
        setActiveProjectFilter(options.projectFilter);
      }
      if (options?.enquiryType) {
        setPrefilledEnquiryType(options.enquiryType);
      }
      const nextUrl =
        path === '/case-studies' && options?.caseStudySlug
          ? `/case-studies/${options.caseStudySlug}`
          : path;

      if (window.location.pathname !== nextUrl) {
        window.history.pushState({}, '', nextUrl);
      }
      setRoute({path, caseStudySlug: options?.caseStudySlug});
      window.scrollTo({top: 0, behavior: 'smooth'});
    },
    [],
  );

  const updateData = useCallback(
    (updater: (prev: PortfolioData) => PortfolioData) => {
      setData((prev) => updater(prev));
    },
    [],
  );

  const resetData = useCallback(() => {
    setData(DEFAULT_PORTFOLIO_DATA);
    try {
      localStorage.removeItem(CONTENT_STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const saveEnquiryRecord = useCallback((record: EnquiryRecord) => {
    setEnquiries((prev) => [record, ...prev]);
  }, []);

  const openQuickContact = useCallback((defaultCategory?: string) => {
    if (defaultCategory) {
      setPrefilledEnquiryType(defaultCategory);
    }
    setQuickContactOpen(true);
  }, []);

  const closeQuickContact = useCallback(() => {
    setQuickContactOpen(false);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        updateData,
        resetData,
        route,
        navigate,
        activeProjectFilter,
        setActiveProjectFilter,
        prefilledEnquiryType,
        setPrefilledEnquiryType,
        theme,
        toggleTheme,
        cmsOpen,
        setCmsOpen,
        quickContactOpen,
        openQuickContact,
        closeQuickContact,
        enquiries,
        saveEnquiryRecord,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
