import React from 'react';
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
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <Header />
      <main className="flex-1">{renderPage()}</main>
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
