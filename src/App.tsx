import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, ToastProvider } from './hooks';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Toast from './components/common/Toast';
import { lazy, Suspense } from 'react';

// Lazy load pages for better performance
const LandingPage = lazy(() => import('./pages/LandingPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const EmailWriterPage = lazy(() => import('./pages/EmailWriterPage'));
const GrammarCorrectorPage = lazy(() => import('./pages/GrammarCorrectorPage'));
const BlogWriterPage = lazy(() => import('./pages/BlogWriterPage'));
const HistoryPage = lazy(() => import('./pages/HistoryPage'));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        <p className="text-text-secondary text-sm">Loading...</p>
      </div>
    </div>
  );
}

function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/email-writer" element={<EmailWriterPage />} />
            <Route path="/grammar-corrector" element={<GrammarCorrectorPage />} />
            <Route path="/blog-writer" element={<BlogWriterPage />} />
            <Route path="/history" element={<HistoryPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <Router>
          <AppLayout />
        </Router>
      </ToastProvider>
    </ThemeProvider>
  );
}
