import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AdminDrawer } from '../components/AdminDrawer';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { CommandPalette } from '../components/CommandPalette';
import { Footer } from '../components/Footer';
import { MobileMenu } from '../components/MobileMenu';
import { Navbar } from '../components/Navbar';
import { ScrollProgress } from '../components/ScrollProgress';
import { Toast } from '../components/Toast';

export const MainLayout: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Scroll to top when navigating between pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col editorial-grain arch-grid-bg">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:text-sm focus:font-medium"
        style={{ backgroundColor: 'var(--text)', color: 'var(--bg)' }}
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <Navbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />

      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <CommandPalette />
      <CaseStudyModal />
      <AdminDrawer />
      <Toast />
    </div>
  );
};
