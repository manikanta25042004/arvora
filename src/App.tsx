import React from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { AuthProvider } from './context/AuthContext';
import { AdminPage } from './pages/AdminPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { CommunityPage } from './pages/CommunityPage';
import { DashboardPage } from './pages/DashboardPage';
import { DiscoverPage } from './pages/DiscoverPage';
import { HomePage } from './pages/HomePage';
import { AboutPage, ContactPage, PrivacyPage, TermsPage } from './pages/InfoPages';
import { InterestsPage } from './pages/InterestsPage';
import { MentorsPage } from './pages/MentorsPage';
import { OpportunitiesPage } from './pages/OpportunitiesPage';
import { PathDetailPage } from './pages/PathDetailPage';
import { PathsPage } from './pages/PathsPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/interests" element={<InterestsPage />} />
              <Route path="/interests/:slug" element={<CategoryDetailPage />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/paths" element={<PathsPage />} />
              <Route path="/paths/:slug" element={<PathDetailPage />} />
              <Route path="/opportunities" element={<OpportunitiesPage />} />
              <Route path="/mentors" element={<MentorsPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}
