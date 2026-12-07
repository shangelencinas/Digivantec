import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { NewsletterForm } from './NewsletterSection';
import { assetUrl } from '../lib/assets';

export const MangoPopups: React.FC = () => {
  const {
    lang,
    config,
    route,
    quoteModalOpen,
    openQuoteModal,
    newsletterSubscribed,
    activePopup,
    setActivePopup,
    dismissedPopups,
    dismissPopup,
    parentViewport,
  } = useApp();

  // Trigger newsletter popup only after meaningful dwell (45s) or 60% scroll on insights
  useEffect(() => {
    if (!config.popupsEnabled || quoteModalOpen || newsletterSubscribed) return;
    if (route.key === 'quote' || route.key === 'admin') return;
    if (dismissedPopups.has('newsletter') || activePopup !== 'none') return;

    const dwellMs = (config.newsletterDwellSeconds || 45) * 1000;
    const timer = window.setTimeout(() => {
      if (!quoteModalOpen && !newsletterSubscribed && !dismissedPopups.has('newsletter')) {
        setActivePopup('newsletter');
      }
    }, dwellMs);

    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = (window.scrollY / docHeight) * 100;
      if (
        (route.key === 'insights' || route.key === 'insight-detail') &&
        pct >= (config.newsletterScrollTriggerPercent || 60) &&
        !dismissedPopups.has('newsletter') &&
        activePopup === 'none'
      ) {
        setActivePopup('newsletter');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [
    config.popupsEnabled,
    config.newsletterDwellSeconds,
    config.newsletterScrollTriggerPercent,
    quoteModalOpen,
    newsletterSubscribed,
    route.key,
    dismissedPopups,
    activePopup,
    setActivePopup,
  ]);

  useEffect(() => {
    if (activePopup === 'none') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissPopup(activePopup);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [activePopup, dismissPopup]);

  if (activePopup === 'none' || quoteModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={parentViewport ? { paddingTop: `${parentViewport.offsetTop + 32}px` } : undefined}
      className={`fixed inset-0 z-50 bg-black/45 flex ${
        parentViewport ? 'items-start' : 'items-center'
      } justify-center p-4`}
    >
      <div className="bg-white border border-neutral-200 rounded-lg max-w-lg w-full p-6 sm:p-8 relative shadow-xl space-y-5">
        <button
          type="button"
          onClick={() => dismissPopup(activePopup)}
          aria-label={lang === 'en' ? 'Close popup' : 'Cerrar ventana'}
          className="absolute right-4 top-4 p-2 rounded border border-neutral-200 hover:border-[#D6006D] text-[#111111] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {activePopup === 'newsletter' && (
          <>
            <div className="flex items-center gap-4 pr-8">
              <img
                src={assetUrl('/assets/mango/mango-consulting.png')}
                alt="Mango leyendo DIGI INSIGHTS"
                className="w-16 h-16 rounded-lg object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-semibold text-[#D6006D]">DIGI INSIGHTS</div>
                <h3 className="font-display text-xl font-bold text-[#111111]">
                  {lang === 'en' ? 'Less spam. More strategy.' : 'Menos spam. Más estrategia.'}
                </h3>
              </div>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'Receive curious insights, market trends, practical recommendations, promotions, and upcoming events.'
                : 'Recibe datos curiosos, tendencias, recomendaciones, noticias relevantes, promociones y eventos que podrían interesarte.'}
            </p>
            <NewsletterForm source="smart_popup" compact />
          </>
        )}

        {activePopup === 'orientation' && (
          <>
            <div className="flex items-center gap-4 pr-8">
              <img
                src={assetUrl('/assets/mango/mango-thinking.png')}
                alt="Mango pensativo"
                className="w-16 h-16 rounded-lg object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-semibold text-[#D6006D]">
                  {lang === 'en' ? 'Mango orientation' : 'Orientación estratégica'}
                </div>
                <h3 className="font-display text-xl font-bold text-[#111111]">
                  {lang === 'en'
                    ? 'Still unsure what your business needs?'
                    : '¿Todavía no sabes qué necesita tu negocio?'}
                </h3>
              </div>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'You do not have to choose a service blindly. We can help you identify which strategy makes sense for your company.'
                : 'No tienes que elegir un servicio a ciegas. Podemos ayudarte a identificar qué estrategia tiene sentido para tu empresa.'}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  dismissPopup('orientation');
                  openQuoteModal();
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
              >
                {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
              </button>
              <button
                type="button"
                onClick={() => dismissPopup('orientation')}
                className="px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#111111] cursor-pointer"
              >
                {lang === 'en' ? 'No thanks' : 'Continuar explorando'}
              </button>
            </div>
          </>
        )}

        {activePopup === 'pending_quote' && (
          <>
            <div className="flex items-center gap-4 pr-8">
              <img
                src={assetUrl('/assets/mango/mango-laptop.png')}
                alt="Mango con laptop"
                className="w-16 h-16 rounded-lg object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-semibold text-[#D6006D]">DIGIVANTEC</div>
                <h3 className="font-display text-xl font-bold text-[#111111]">
                  {lang === 'en' ? 'Did we leave your project unfinished?' : '¿Dejamos tu proyecto a medias?'}
                </h3>
              </div>
            </div>
            <p className="text-sm text-[#52525B]">
              {lang === 'en'
                ? 'Your previous quote selections are saved so you can resume right where you left off.'
                : 'Conservamos tus selecciones previas para que puedas retomar tu estimación sin volver a empezar.'}
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => {
                  dismissPopup('pending_quote');
                  openQuoteModal();
                }}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
              >
                {lang === 'en' ? 'Resume quote' : 'Continuar cotización'}
              </button>
              <button
                type="button"
                onClick={() => dismissPopup('pending_quote')}
                className="px-4 py-2.5 text-sm font-medium text-[#52525B] hover:text-[#111111] cursor-pointer"
              >
                {lang === 'en' ? 'Dismiss' : 'Cerrar'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
