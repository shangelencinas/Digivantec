import React from 'react';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/services';
import { buildPath } from '../lib/routes';
import { assetUrl } from '../lib/assets';

export const Footer: React.FC = () => {
  const { lang, navigate, toggleLanguage, openQuoteModal } = useApp();

  const handleNav = (
    e: React.MouseEvent,
    key: Parameters<typeof navigate>[0],
    params?: Parameters<typeof navigate>[1]
  ) => {
    e.preventDefault();
    navigate(key, params);
  };

  return (
    <footer className="bg-white border-t border-neutral-200 pt-16 pb-10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-12">
        {/* Mango Farewell & Final CTA */}
        <div className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src={assetUrl('/assets/mango/mango-celebrating.png')}
              alt="Mango despidiéndose"
              className="w-20 h-20 rounded-lg object-cover border border-neutral-200 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-[#111111]">
                {lang === 'en'
                  ? "Great strategies don't happen by accident."
                  : 'Las buenas estrategias no se improvisan.'}
              </div>
              <p className="text-sm text-[#52525B]">
                {lang === 'en' ? 'Strategy, Marketing & Sales.' : 'Estrategia, marketing y ventas.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-6 py-3.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
          </button>
        </div>

        {/* Multi-column Directory */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-12 gap-8 text-sm">
          <div className="lg:col-span-4 space-y-4">
            <img
              src={assetUrl('/assets/aistudio/DIGIVANTEC_LOGO_0ca5f084.png')}
              alt="DIGIVANTEC"
              className="h-8 w-auto object-contain"
              referrerPolicy="no-referrer"
            />
            <p className="text-xs text-[#52525B] leading-relaxed max-w-sm">
              {lang === 'en'
                ? 'Corporate growth consultancy specializing in business strategy, marketing, sales systems, and technology across Mexico, the United States, and Canada.'
                : 'Firma especializada en estrategia, marketing, ventas, tecnología y crecimiento empresarial para México, Estados Unidos, Canadá y empresas internacionales.'}
            </p>
            <div className="flex items-center gap-4 text-xs font-medium text-[#111111]">
              <a
                href="https://instagram.com/digivantec"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D6006D]"
              >
                Instagram @digivantec
              </a>
              <a
                href="https://instagram.com/salima.digital"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D6006D]"
              >
                @salima.digital
              </a>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-[#111111]">
              {lang === 'en' ? 'Services' : 'Servicios principales'}
            </div>
            <ul className="space-y-2 text-xs text-[#52525B]">
              {SERVICES.map((svc) => (
                <li key={svc.id}>
                  <a
                    href={buildPath(lang, 'service', { serviceId: svc.id })}
                    onClick={(e) => handleNav(e, 'service', { serviceId: svc.id })}
                    className="hover:text-[#D6006D]"
                  >
                    {lang === 'en' ? svc.nameEn : svc.nameEs}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <div className="text-xs font-semibold text-[#111111]">
              {lang === 'en' ? 'Platform & Content' : 'Ecosistema y contenidos'}
            </div>
            <ul className="space-y-2 text-xs text-[#52525B]">
              <li>
                <a href={buildPath(lang, 'about')} onClick={(e) => handleNav(e, 'about')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'About Us' : 'Nosotros'}
                </a>
              </li>
              <li>
                <a href={buildPath(lang, 'projects')} onClick={(e) => handleNav(e, 'projects')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'Projects' : 'Proyectos'}
                </a>
              </li>
              <li>
                <a href={buildPath(lang, 'insights')} onClick={(e) => handleNav(e, 'insights')} className="hover:text-[#D6006D]">
                  DIGI INSIGHTS
                </a>
              </li>
              <li>
                <a href={buildPath(lang, 'events')} onClick={(e) => handleNav(e, 'events')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'Events' : 'Eventos'}
                </a>
              </li>
              <li>
                <a href={buildPath(lang, 'contact')} onClick={(e) => handleNav(e, 'contact')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'Contact' : 'Contacto'}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <div className="text-xs font-semibold text-[#111111]">
              {lang === 'en' ? 'Legal & Language' : 'Legal e idioma'}
            </div>
            <ul className="space-y-2 text-xs text-[#52525B]">
              <li>
                <a href={buildPath(lang, 'privacy')} onClick={(e) => handleNav(e, 'privacy')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'Privacy Policy' : 'Aviso de privacidad'}
                </a>
              </li>
              <li>
                <a href={buildPath(lang, 'terms')} onClick={(e) => handleNav(e, 'terms')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'Terms & Conditions' : 'Términos y condiciones'}
                </a>
              </li>
              <li>
                <a
                  href={buildPath(lang, 'home', undefined)}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('home', undefined, 'newsletter-digi-insights');
                  }}
                  className="hover:text-[#D6006D]"
                >
                  Newsletter
                </a>
              </li>
              <li>
                <a href={buildPath(lang, 'admin')} onClick={(e) => handleNav(e, 'admin')} className="hover:text-[#D6006D]">
                  {lang === 'en' ? 'Admin & WP Export' : 'Administración y WordPress'}
                </a>
              </li>
            </ul>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold">
              <button
                type="button"
                onClick={() => toggleLanguage('es')}
                className={`cursor-pointer ${lang === 'es' ? 'text-[#D6006D]' : 'text-[#52525B]'}`}
              >
                ES
              </button>
              <span className="text-neutral-300">|</span>
              <button
                type="button"
                onClick={() => toggleLanguage('en')}
                className={`cursor-pointer ${lang === 'en' ? 'text-[#D6006D]' : 'text-[#52525B]'}`}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52525B]">
          <div>© {new Date().getFullYear()} DIGIVANTEC. {lang === 'en' ? 'All rights reserved.' : 'Todos los derechos reservados.'}</div>
          <div>
            {lang === 'en'
              ? 'Mexico · United States · Canada'
              : 'México · Estados Unidos · Canadá'}
          </div>
        </div>
      </div>
    </footer>
  );
};
