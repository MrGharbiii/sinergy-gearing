/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ApplicationsPage from './pages/ApplicationsPage';
import ServicePage from './pages/ServicePage';
import AboutPage from './pages/AboutPage';
import NewsPage from './pages/NewsPage';
import ArticlePage from './pages/ArticlePage';
import LocationsPage from './pages/LocationsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfUsePage from './pages/TermsOfUsePage';

function AppContent() {
  const { language, setLanguage, t } = useLanguage();

  // Handle RTL layout for Arabic
  React.useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  return (
    <Layout currentLang={language} onLangChange={setLanguage} t={t}>
      <Routes>
        {/* Main Pages */}
        <Route path="/" element={<HomePage t={t} />} />
        <Route path="/products" element={<ProductsPage t={t} />} />
        <Route path="/products/:category" element={<ProductsPage t={t} />} />
        <Route path="/applications" element={<ApplicationsPage t={t} />} />
        <Route path="/applications/:industry" element={<ApplicationsPage t={t} />} />
        <Route path="/service" element={<ServicePage t={t} />} />
        <Route path="/about" element={<AboutPage t={t} />} />
        <Route path="/news" element={<NewsPage t={t} />} />
        <Route path="/news/:slug" element={<ArticlePage t={t} />} />
        <Route path="/locations" element={<LocationsPage t={t} />} />
        <Route path="/contact" element={<ContactPage t={t} />} />
        <Route path="/privacy" element={<PrivacyPolicyPage t={t} />} />
        <Route path="/terms" element={<TermsOfUsePage t={t} />} />
      </Routes>
    </Layout>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <AppContent />
      </Router>
    </LanguageProvider>
  );
}
