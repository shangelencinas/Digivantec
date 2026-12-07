import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getServiceById } from '../data/services';
import { assetUrl } from '../lib/assets';

const INQUIRY_INTENTS = [
  { id: 'service_question', es: 'Tengo dudas sobre un servicio.', en: 'I have a question about a service.' },
  { id: 'request_quote', es: 'Quiero solicitar una cotización.', en: 'I want to request a custom quote.' },
  { id: 'consulting_info', es: 'Necesito información sobre consultoría.', en: 'I need information about consulting.' },
  { id: 'request_help', es: 'Necesito ayuda con mi solicitud.', en: 'I need help with my request.' },
  { id: 'human_chat', es: 'Quiero hablar con una persona.', en: 'I would like to speak with an advisor.' },
];

export const WhatsAppWidget: React.FC = () => {
  const { lang, config, route, navigate, openQuoteModal, trackEvent, parentViewport } = useApp();
  const [open, setOpen] = useState(false);

  const currentServiceName =
    route.key === 'service' && route.serviceId
      ? lang === 'en'
        ? getServiceById(route.serviceId).nameEn
        : getServiceById(route.serviceId).nameEs
      : '';

  const cleanPhone = config.whatsappNumber.replace(/[^\d]/g, '');

  const handleIntentAction = (intentId: string) => {
    trackEvent('whatsapp_intent_selected', { intentId, service: route.serviceId });
    if (intentId === 'request_quote') {
      setOpen(false);
      openQuoteModal(route.serviceId);
      return;
    }
    if (!cleanPhone) {
      // No WhatsApp number configured yet in admin -> route gracefully to Contact page without inventing fake numbers
      setOpen(false);
      navigate('contact');
    } else {
      setOpen(false);
    }
  };

  return (
    <div
      style={parentViewport ? { bottom: `${parentViewport.bottomInset + 16}px` } : undefined}
      className={
        parentViewport
          ? 'fixed right-3 sm:right-4 z-40'
          : 'fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40'
      }
    >
      {open && (
        <div
          role="dialog"
          aria-label={lang === 'en' ? 'Direct advisor options' : 'Opciones de contacto directo'}
          className="mb-3 w-80 bg-white border border-neutral-200 rounded-lg shadow-xl p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-neutral-100">
            <div className="flex items-center gap-2.5">
              <img
                src={assetUrl('/assets/mango/mango-expr-cool.png')}
                alt="Mango — Contacto rápido"
                className="w-9 h-9 rounded-full object-cover border border-[#D6006D]"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-bold text-[#111111]">DIGIVANTEC</div>
                <div className="text-[11px] text-[#52525B]">
                  {lang === 'en' ? 'How can we help today?' : '¿Cómo podemos ayudarte hoy?'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={lang === 'en' ? 'Close' : 'Cerrar'}
              className="p-1 text-[#52525B] hover:text-[#111111] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1.5">
            {INQUIRY_INTENTS.map((item) => {
              const label = lang === 'en' ? item.en : item.es;
              if (cleanPhone && item.id !== 'request_quote') {
                const serviceContext = currentServiceName ? ` (${currentServiceName})` : '';
                const msg = encodeURIComponent(`Hola DIGIVANTEC${serviceContext}: ${label}`);
                return (
                  <a
                    key={item.id}
                    href={`https://wa.me/${cleanPhone}?text=${msg}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleIntentAction(item.id)}
                    className="block w-full text-left px-3 py-2 text-xs font-medium text-[#111111] bg-[#F7F7F8] hover:bg-[#D6006D]/10 hover:text-[#D6006D] rounded transition-colors"
                  >
                    {label}
                  </a>
                );
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleIntentAction(item.id)}
                  className="w-full text-left px-3 py-2 text-xs font-medium text-[#111111] bg-[#F7F7F8] hover:bg-[#D6006D]/10 hover:text-[#D6006D] rounded transition-colors cursor-pointer"
                >
                  {label}
                </button>
              );
            })}
          </div>

          {!config.whatsappNumber && (
            <p className="text-[11px] text-[#52525B] leading-snug pt-1">
              {lang === 'en'
                ? 'WhatsApp number is configurable in WordPress Admin. Selecting an inquiry opens our contact desk.'
                : 'El número de WhatsApp se configura en el administrador de WordPress. Al elegir una opción te llevamos a contacto directo.'}
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={lang === 'en' ? 'Contact via WhatsApp or advisor' : 'Contacto por WhatsApp o asesoría'}
        className="flex items-center gap-2 bg-white border border-neutral-300 hover:border-[#D6006D] shadow-md rounded-full pl-1.5 pr-3 sm:pl-2 sm:pr-4 py-1 sm:py-1.5 transition-colors cursor-pointer"
      >
        <img
          src={assetUrl('/assets/mango/mango-expr-wink.png')}
          alt="Mango"
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
          referrerPolicy="no-referrer"
        />
        <MessageCircle className="w-4 h-4 text-[#D6006D]" />
        <span className="text-xs font-semibold text-[#111111]">WhatsApp</span>
      </button>
    </div>
  );
};
