import React from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {PortfolioProvider, usePortfolio} from './context/PortfolioContext';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {ContentManagerDrawer} from './components/ContentManagerDrawer';
import {QuickContactModal} from './components/QuickContactModal';
import {HomePage} from './pages/HomePage';
import {AboutPage} from './pages/AboutPage';
import {ExpertisePage} from './pages/ExpertisePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {CaseStudiesPage} from './pages/CaseStudiesPage';
import {ServicesPage} from './pages/ServicesPage';
import {InsightsPage} from './pages/InsightsPage';
import {ContactPage} from './pages/ContactPage';

function PageView() {
  const {route} = usePortfolio();

  const renderPage = () => {
    switch (route.path) {
      case '/':
        return <HomePage />;
      case '/about':
        return <AboutPage />;
      case '/expertise':
        return <ExpertisePage />;
      case '/projects':
        return <ProjectsPage />;
      case '/case-studies':
        return <CaseStudiesPage />;
      case '/services':
        return <ServicesPage />;
      case '/insights':
        return <InsightsPage />;
      case '/contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#0B1221] dark:bg-[#070D1A] dark:text-[#F1F5F9] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0B1221] focus:px-4 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${route.path}-${route.caseStudySlug ?? ''}`}
            initial={{opacity: 0, y: 6}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -4}}
            transition={{duration: 0.18, ease: [0.16, 1, 0.3, 1]}}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <QuickContactModal />
      <ContentManagerDrawer />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PageView />
    </PortfolioProvider>
  );
}
