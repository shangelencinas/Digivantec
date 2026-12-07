import React, { useEffect, useRef } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { QuoteEngine, QuoteEngineModal } from './components/QuoteEngine';
import { MangoPopups } from './components/MangoPopups';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { HomePage } from './pages/HomePage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { AboutPage } from './pages/AboutPage';
import {
  AdminCrmPage,
  ContactPage,
  EventsPage,
  InsightsPage,
  LegalPage,
  ProjectsPage,
} from './pages/SecondaryPages';

const AppShell: React.FC = () => {
  const { route, lang } = useApp();
  const shellRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const isEmbedded = typeof window !== 'undefined' && window.self !== window.top;

  useEffect(() => {
    if (!isEmbedded) return;

    let lastHeight = 0;
    const headerEl = shellRef.current?.querySelector('header') ?? null;
    const footerEl = shellRef.current?.querySelector('footer') ?? null;

    const postHeight = () => {
      const h1 = headerEl ? headerEl.getBoundingClientRect().height : 0;
      const h2 = contentRef.current ? contentRef.current.getBoundingClientRect().height : 0;
      const h3 = footerEl ? footerEl.getBoundingClientRect().height : 0;
      const height = Math.ceil(h1 + h2 + h3);
      if (height > 0 && height !== lastHeight) {
        lastHeight = height;
        window.parent.postMessage({ type: 'digivantec-resize', height }, '*');
      }
    };

    postHeight();
    const rafId = requestAnimationFrame(postHeight);

    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => postHeight()) : null;
    if (observer) {
      if (headerEl) observer.observe(headerEl);
      if (contentRef.current) observer.observe(contentRef.current);
      if (footerEl) observer.observe(footerEl);
    }

    window.addEventListener('resize', postHeight);
    window.addEventListener('load', postHeight);

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('resize', postHeight);
      window.removeEventListener('load', postHeight);
    };
  }, [isEmbedded, route.key, route.serviceId, route.articleSlug, lang]);

  useEffect(() => {
    if (!isEmbedded) return;
    window.parent.postMessage({ type: 'digivantec-scroll-top' }, '*');
  }, [isEmbedded, route.key, route.serviceId, route.articleSlug]);

  const renderPage = () => {
    switch (route.key) {
      case 'home':
        return <HomePage />;
      case 'about':
        return <AboutPage />;
      case 'service':
        return <ServiceDetailPage serviceId={route.serviceId ?? 'web-ecommerce'} />;
      case 'projects':
        return <ProjectsPage />;
      case 'insights':
        return <InsightsPage />;
      case 'insight-detail':
        return <InsightsPage articleSlug={route.articleSlug} />;
      case 'events':
        return <EventsPage />;
      case 'contact':
        return <ContactPage />;
      case 'quote':
        return (
          <div className="bg-white py-14">
            <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-6">
              <h1 className="font-display text-3xl font-bold text-[#111111]">
                {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
              </h1>
              <QuoteEngine />
            </div>
          </div>
        );
      case 'privacy':
        return <LegalPage mode="privacy" />;
      case 'terms':
        return <LegalPage mode="terms" />;
      case 'admin':
        return <AdminCrmPage />;
    }
  };

  return (
    <div ref={shellRef} className="relative min-h-screen flex flex-col bg-white text-[#111111] pt-16 lg:pt-[72px]">
      <Header />
      <main className="flex-1">
        <div ref={contentRef}>{renderPage()}</div>
      </main>
      <Footer />
      <QuoteEngineModal />
      <MangoPopups />
      <WhatsAppWidget />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
