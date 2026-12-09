import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from '../shared/components/Navbar';
import CustomCursor from '../shared/components/CustomCursor';
import Footer from '../shared/components/Footer';
import useProductRedirector from '../modules/products/hooks/useProductRedirector';
import PageTransition from '../shared/components/PageTransition';
import PageLoader from '../shared/components/PageLoader';
import '../shared/styles/index.css';

// Route-level code-splitting (lazy loading) for all pages to reduce main bundle size
const Home = lazy(() => import('../modules/home/pages/Home'));
const About = lazy(() => import('../modules/about/pages/About'));
const Contact = lazy(() => import('../modules/contact/pages/Contact'));
const Career = lazy(() => import('../modules/Carrer/Career'));
const IndustryTemplate = lazy(() => import('../modules/industries/pages/IndustryTemplate'));
const ProductTemplate = lazy(() => import('../modules/products/pages/ProductTemplate'));
const BlogListingPage = lazy(() => import('../modules/blog/pages/BlogListingPage'));
const BlogDetailsPage = lazy(() => import('../modules/blog/pages/BlogDetailsPage'));

function AppContent() {
  // Intercept and redirect legacy navigation anchor tags to correct SPA routes
  useProductRedirector();
  const location = useLocation();

  return (
    <div className="app-container">
      <CustomCursor />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        {/* AnimatePresence mode="wait" ensures the outgoing route finishes exiting before the new one mounts */}
        <AnimatePresence mode="wait">
          {/* Supplying location and key=location.pathname to Routes triggers transitions even for same-route param changes (e.g. products/ts101 -> products/bharat101) */}
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Home /></PageTransition>} />
            <Route path="/about" element={<PageTransition><About /></PageTransition>} />
            <Route path="/career" element={<PageTransition><Career /></PageTransition>} />
            <Route path="/careers" element={<Navigate to="/career" replace />} />
            <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
            <Route path="/industries" element={<Navigate to="/industries/logistics" replace />} />
            <Route path="/industries/:slug" element={<PageTransition><IndustryTemplate /></PageTransition>} />
            <Route path="/products" element={<Navigate to="/products/ts101basic-4g" replace />} />
            <Route path="/products/:slug" element={<PageTransition><ProductTemplate /></PageTransition>} />
            <Route path="/blog" element={<PageTransition><BlogListingPage /></PageTransition>} />
            <Route path="/blog/:slug" element={<PageTransition><BlogDetailsPage /></PageTransition>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </Suspense>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;


