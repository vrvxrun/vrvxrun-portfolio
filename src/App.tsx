import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Custom404 } from './components/Custom404';
import { ErrorBoundary } from './components/ErrorBoundary';
import { PreferencesProvider } from './hooks/PreferencesProvider';
import { MainLayout } from './layouts/MainLayout';

const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProjectsPage = lazy(() =>
  import('./pages/ProjectsPage').then((m) => ({ default: m.ProjectsPage }))
);
const SkillsCertsPage = lazy(() =>
  import('./pages/SkillsCertsPage').then((m) => ({ default: m.SkillsCertsPage }))
);
const EducationPage = lazy(() =>
  import('./pages/EducationPage').then((m) => ({ default: m.EducationPage }))
);
const ResumePage = lazy(() =>
  import('./pages/ResumePage').then((m) => ({ default: m.ResumePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
// Unlinked internal data-export route (excluded from Navbar, Footer, CommandPalette, and sitemap.xml)
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));

const PageLoader: React.FC = () => (
  <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-24 flex items-center gap-3">
    <span
      className="w-2.5 h-2.5 rounded-full animate-pulse"
      style={{ backgroundColor: 'var(--accent)' }}
      aria-hidden="true"
    />
    <span className="font-mono-meta text-xs" style={{ color: 'var(--muted)' }}>
      Loading view…
    </span>
  </div>
);

export function App() {
  return (
    <ErrorBoundary>
      <PreferencesProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/products" element={<ProductsPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/skills-certs" element={<SkillsCertsPage />} />
                <Route path="/education" element={<EducationPage />} />
                <Route path="/resume" element={<ResumePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<Custom404 />} />
              </Route>
            </Routes>
          </Suspense>
        </BrowserRouter>
      </PreferencesProvider>
    </ErrorBoundary>
  );
}

export default App;
