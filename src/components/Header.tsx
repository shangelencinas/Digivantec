import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/services';
import { buildPath } from '../lib/routes';
import { assetUrl } from '../lib/assets';

export const Header: React.FC = () => {
  const { lang, route, navigate, toggleLanguage, openQuoteModal, parentViewport } = useApp();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const navLabels = {
    home: lang === 'en' ? 'Home' : 'Inicio',
    about: lang === 'en' ? 'About Us' : 'Nosotros',
    services: lang === 'en' ? 'Services' : 'Servicios',
    projects: lang === 'en' ? 'Projects' : 'Proyectos',
    insights: 'DIGI INSIGHTS',
    events: lang === 'en' ? 'Events' : 'Eventos',
    contact: lang === 'en' ? 'Contact' : 'Contacto',
    cta: lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada',
  };

  const handleNav = (
    e: React.MouseEvent,
    key: Parameters<typeof navigate>[0],
    params?: Parameters<typeof navigate>[1]
  ) => {
    e.preventDefault();
    setServicesOpen(false);
    setMobileOpen(false);
    navigate(key, params);
  };

  return (
    <header
      style={
        parentViewport
          ? { transform: `translate3d(0, ${parentViewport.offsetTop}px, 0)` }
          : undefined
      }
      className={`${
        parentViewport ? 'absolute will-change-transform' : 'fixed'
      } top-0 left-0 right-0 z-40 w-full bg-white/95 backdrop-blur border-b border-neutral-200`}
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-4">
        {/* Zone 1: Official DIGIVANTEC Logo */}
        <a
          href={buildPath(lang, 'home')}
          onClick={(e) => handleNav(e, 'home')}
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[#D6006D] rounded"
          aria-label="DIGIVANTEC"
        >
          <img
            src={assetUrl('/assets/aistudio/DIGIVANTEC_LOGO_0ca5f084.png')}
            alt="DIGIVANTEC"
            className="h-[51px] w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </a>

        {/* Zone 2: Desktop Navigation */}
        <nav
          aria-label={lang === 'en' ? 'Main navigation' : 'Navegación principal'}
          className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-[#111111]"
        >
          <a
            href={buildPath(lang, 'home')}
            onClick={(e) => handleNav(e, 'home')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              route.key === 'home'
                ? 'border-[#D6006D] text-[#D6006D]'
                : 'border-transparent hover:text-[#D6006D]'
            }`}
          >
            {navLabels.home}
          </a>
          <a
            href={buildPath(lang, 'about')}
            onClick={(e) => handleNav(e, 'about')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              route.key === 'about'
                ? 'border-[#D6006D] text-[#D6006D]'
                : 'border-transparent hover:text-[#D6006D]'
            }`}
          >
            {navLabels.about}
          </a>

          {/* Services Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((o) => !o)}
              aria-expanded={servicesOpen}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                route.key === 'service'
                  ? 'border-[#D6006D] text-[#D6006D]'
                  : 'border-transparent hover:text-[#D6006D]'
              }`}
            >
              <span>{navLabels.services}</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </button>
            {servicesOpen && (
              <div
                className="absolute left-0 top-full mt-2 w-80 bg-white border border-neutral-200 shadow-lg rounded-md py-2 z-50"
                role="menu"
              >
                {SERVICES.map((svc) => (
                  <a
                    key={svc.id}
                    href={buildPath(lang, 'service', { serviceId: svc.id })}
                    onClick={(e) => handleNav(e, 'service', { serviceId: svc.id })}
                    role="menuitem"
                    className={`block px-4 py-2.5 text-sm transition-colors ${
                      route.serviceId === svc.id
                        ? 'bg-[#F7F7F8] text-[#D6006D] font-semibold'
                        : 'text-[#111111] hover:bg-[#F7F7F8] hover:text-[#D6006D]'
                    }`}
                  >
                    <div className="font-medium">{lang === 'en' ? svc.nameEn : svc.nameEs}</div>
                    <div className="text-xs text-[#52525B] mt-0.5">
                      {lang === 'en' ? svc.specialtyEn : svc.specialtyEs}
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>

          <a
            href={buildPath(lang, 'projects')}
            onClick={(e) => handleNav(e, 'projects')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              route.key === 'projects'
                ? 'border-[#D6006D] text-[#D6006D]'
                : 'border-transparent hover:text-[#D6006D]'
            }`}
          >
            {navLabels.projects}
          </a>
          <a
            href={buildPath(lang, 'insights')}
            onClick={(e) => handleNav(e, 'insights')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              route.key === 'insights' || route.key === 'insight-detail'
                ? 'border-[#D6006D] text-[#D6006D]'
                : 'border-transparent hover:text-[#D6006D]'
            }`}
          >
            {navLabels.insights}
          </a>
          <a
            href={buildPath(lang, 'events')}
            onClick={(e) => handleNav(e, 'events')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              route.key === 'events'
                ? 'border-[#D6006D] text-[#D6006D]'
                : 'border-transparent hover:text-[#D6006D]'
            }`}
          >
            {navLabels.events}
          </a>
          <a
            href={buildPath(lang, 'contact')}
            onClick={(e) => handleNav(e, 'contact')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              route.key === 'contact'
                ? 'border-[#D6006D] text-[#D6006D]'
                : 'border-transparent hover:text-[#D6006D]'
            }`}
          >
            {navLabels.contact}
          </a>
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle + ES | EN Switcher */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-xs font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6006D]"
          >
            {navLabels.cta}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? (lang === 'en' ? 'Close menu' : 'Cerrar menú') : (lang === 'en' ? 'Open menu' : 'Abrir menú')}
            className="xl:hidden p-2.5 text-[#111111] hover:text-[#D6006D] rounded border border-neutral-200 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div
            className="flex items-center border border-neutral-200 rounded text-xs font-semibold overflow-hidden"
            role="group"
            aria-label={lang === 'en' ? 'Language selector' : 'Selector de idioma'}
          >
            <button
              type="button"
              onClick={() => toggleLanguage('es')}
              aria-pressed={lang === 'es'}
              className={`px-2.5 py-1.5 cursor-pointer transition-colors ${
                lang === 'es' ? 'bg-[#111111] text-white' : 'bg-white text-[#52525B] hover:text-[#111111]'
              }`}
            >
              ES
            </button>
            <span className="text-neutral-300 select-none" aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => toggleLanguage('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1.5 cursor-pointer transition-colors ${
                lang === 'en' ? 'bg-[#111111] text-white' : 'bg-white text-[#52525B] hover:text-[#111111]'
              }`}
            >
              EN
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-neutral-200 max-h-[82vh] overflow-y-auto px-4 py-5 space-y-4">
          <div className="grid gap-1">
            <a href={buildPath(lang, 'home')} onClick={(e) => handleNav(e, 'home')} className="py-2.5 text-sm font-medium border-b border-neutral-100">
              {navLabels.home}
            </a>
            <a href={buildPath(lang, 'about')} onClick={(e) => handleNav(e, 'about')} className="py-2.5 text-sm font-medium border-b border-neutral-100">
              {navLabels.about}
            </a>
            <div className="py-2 border-b border-neutral-100">
              <div className="text-xs font-semibold text-[#52525B] mb-2">{navLabels.services}</div>
              <div className="pl-3 space-y-2">
                {SERVICES.map((svc) => (
                  <a
                    key={svc.id}
                    href={buildPath(lang, 'service', { serviceId: svc.id })}
                    onClick={(e) => handleNav(e, 'service', { serviceId: svc.id })}
                    className="block py-1 text-sm text-[#111111] hover:text-[#D6006D]"
                  >
                    {svc.order}. {lang === 'en' ? svc.nameEn : svc.nameEs}
                  </a>
                ))}
              </div>
            </div>
            <a href={buildPath(lang, 'projects')} onClick={(e) => handleNav(e, 'projects')} className="py-2.5 text-sm font-medium border-b border-neutral-100">
              {navLabels.projects}
            </a>
            <a href={buildPath(lang, 'insights')} onClick={(e) => handleNav(e, 'insights')} className="py-2.5 text-sm font-medium border-b border-neutral-100">
              {navLabels.insights}
            </a>
            <a href={buildPath(lang, 'events')} onClick={(e) => handleNav(e, 'events')} className="py-2.5 text-sm font-medium border-b border-neutral-100">
              {navLabels.events}
            </a>
            <a href={buildPath(lang, 'contact')} onClick={(e) => handleNav(e, 'contact')} className="py-2.5 text-sm font-medium border-b border-neutral-100">
              {navLabels.contact}
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              openQuoteModal();
            }}
            className="w-full py-3 px-4 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
          >
            {navLabels.cta}
          </button>
        </div>
      )}
    </header>
  );
};
