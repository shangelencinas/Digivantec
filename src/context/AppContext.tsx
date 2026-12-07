import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Language, ServiceId } from '../lib/pricing';
import {
  buildRoutePath,
  getCurrentRoutePath,
  isStaticHashMode,
  parsePath,
  type ParsedRoute,
  type RouteKey,
} from '../lib/routes';

export interface PublicSiteConfig {
  whatsappNumber: string;
  contactEmail: string;
  applyVat: boolean;
  vatRatePercent: number;
  popupsEnabled: boolean;
  newsletterScrollTriggerPercent: number;
  newsletterDwellSeconds: number;
}

export interface QuoteDraft {
  primaryService: ServiceId;
  complementaryServices: ServiceId[];
  answers: Record<string, string | string[] | boolean>;
  stage: number;
}

export interface ParentViewportState {
  offsetTop: number;
  bottomInset: number;
  visibleHeight: number;
}

interface AppContextValue {
  route: ParsedRoute;
  lang: Language;
  config: PublicSiteConfig;
  utm: Record<string, string>;
  parentViewport: ParentViewportState | null;
  navigate: (key: RouteKey, params?: { serviceId?: ServiceId; articleSlug?: string }, hash?: string) => void;
  toggleLanguage: (nextLang: Language) => void;
  quoteModalOpen: boolean;
  openQuoteModal: (service?: ServiceId, complementary?: ServiceId[]) => void;
  closeQuoteModal: () => void;
  quoteDraft: QuoteDraft;
  setQuoteDraft: React.Dispatch<React.SetStateAction<QuoteDraft>>;
  newsletterSubscribed: boolean;
  markNewsletterSubscribed: () => void;
  activePopup: 'none' | 'orientation' | 'pending_quote' | 'recommendation' | 'newsletter';
  setActivePopup: React.Dispatch<
    React.SetStateAction<'none' | 'orientation' | 'pending_quote' | 'recommendation' | 'newsletter'>
  >;
  dismissedPopups: Set<string>;
  dismissPopup: (id: string) => void;
  trackEvent: (eventName: string, payload?: Record<string, unknown>) => void;
}

const DEFAULT_CONFIG: PublicSiteConfig = {
  whatsappNumber: '',
  contactEmail: '',
  applyVat: false,
  vatRatePercent: 16,
  popupsEnabled: true,
  newsletterScrollTriggerPercent: 60,
  newsletterDwellSeconds: 45,
};

const AppContext = createContext<AppContextValue | null>(null);

function captureUtm(): Record<string, string> {
  const params = new URLSearchParams(window.location.search);
  const out: Record<string, string> = {};
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
    const val = params.get(key);
    if (val) out[key] = val;
  }
  return out;
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<ParsedRoute>(() => parsePath(getCurrentRoutePath()));
  const [config, setConfig] = useState<PublicSiteConfig>(DEFAULT_CONFIG);
  const [utm] = useState<Record<string, string>>(() => captureUtm());
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDraft, setQuoteDraft] = useState<QuoteDraft>({
    primaryService: 'web-ecommerce',
    complementaryServices: [],
    answers: {},
    stage: 1,
  });
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('digivantec_newsletter_sub') === '1';
    } catch {
      return false;
    }
  });
  const [activePopup, setActivePopup] = useState<
    'none' | 'orientation' | 'pending_quote' | 'recommendation' | 'newsletter'
  >('none');
  const [dismissedPopups, setDismissedPopups] = useState<Set<string>>(new Set());
  const [parentViewport, setParentViewport] = useState<ParentViewportState | null>(null);

  const lang = route.lang;

  useEffect(() => {
    const onParentMessage = (event: MessageEvent) => {
      if (!event.data || typeof event.data !== 'object') return;
      if (event.data.type === 'digivantec-parent-viewport') {
        const offsetTop = Math.max(0, Number(event.data.offsetTop) || 0);
        const bottomInset = Math.max(0, Number(event.data.bottomInset) || 0);
        const visibleHeight = Math.max(200, Number(event.data.visibleHeight) || window.innerHeight);
        setParentViewport((prev) => {
          if (
            prev &&
            prev.offsetTop === offsetTop &&
            prev.bottomInset === bottomInset &&
            prev.visibleHeight === visibleHeight
          ) {
            return prev;
          }
          return { offsetTop, bottomInset, visibleHeight };
        });
      }
    };
    window.addEventListener('message', onParentMessage);
    return () => window.removeEventListener('message', onParentMessage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    const title =
      lang === 'en'
        ? 'DIGIVANTEC — Strategy, Marketing & Sales'
        : 'DIGIVANTEC — Estrategia, marketing y ventas';
    document.title = title;
  }, [lang]);

  useEffect(() => {
    fetch('/api/config/public')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data) setConfig((prev) => ({ ...prev, ...data }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(parsePath(getCurrentRoutePath()));
    };
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('hashchange', onRouteChange);
    return () => {
      window.removeEventListener('popstate', onRouteChange);
      window.removeEventListener('hashchange', onRouteChange);
    };
  }, []);

  const trackEvent = useCallback((eventName: string, payload?: Record<string, unknown>) => {
    const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
    if (Array.isArray(w.dataLayer)) {
      w.dataLayer.push({ event: eventName, ...payload });
    }
  }, []);

  const navigate = useCallback(
    (key: RouteKey, params?: { serviceId?: ServiceId; articleSlug?: string }, hash?: string) => {
      const targetPath = buildRoutePath(lang, key, params);
      if (isStaticHashMode()) {
        if (window.location.hash !== `#${targetPath}`) {
          window.location.hash = targetPath;
        }
      } else {
        const nextUrl = hash ? `${targetPath}#${hash}` : targetPath;
        if (window.location.pathname + window.location.hash !== nextUrl) {
          window.history.pushState({}, '', nextUrl);
        }
      }
      setRoute(parsePath(targetPath));
      if (hash) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hash);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [lang]
  );

  const toggleLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === lang) return;
      const equivalentPath = buildRoutePath(nextLang, route.key, {
        serviceId: route.serviceId,
        articleSlug: route.articleSlug,
      });
      if (isStaticHashMode()) {
        window.location.hash = equivalentPath;
      } else {
        window.history.pushState({}, '', equivalentPath);
      }
      setRoute(parsePath(equivalentPath));
      try {
        localStorage.setItem('digivantec_lang', nextLang);
      } catch {
        // ignore storage restrictions
      }
      trackEvent('language_change', { to: nextLang, route: route.key });
    },
    [lang, route, trackEvent]
  );

  const openQuoteModal = useCallback(
    (service?: ServiceId, complementary?: ServiceId[]) => {
      setActivePopup('none');
      setQuoteDraft((prev) => {
        const nextPrimary = service ?? prev.primaryService;
        const resetAnswers = service && service !== prev.primaryService ? {} : prev.answers;
        return {
          primaryService: nextPrimary,
          complementaryServices: complementary ?? (service ? [] : prev.complementaryServices),
          answers: resetAnswers,
          stage: service ? 2 : prev.stage,
        };
      });
      setQuoteModalOpen(true);
      trackEvent('quote_started', { service: service ?? quoteDraft.primaryService });
    },
    [quoteDraft.primaryService, trackEvent]
  );

  const closeQuoteModal = useCallback(() => {
    setQuoteModalOpen(false);
  }, []);

  const markNewsletterSubscribed = useCallback(() => {
    setNewsletterSubscribed(true);
    try {
      sessionStorage.setItem('digivantec_newsletter_sub', '1');
    } catch {
      // ignore
    }
  }, []);

  const dismissPopup = useCallback((id: string) => {
    setDismissedPopups((prev) => new Set(prev).add(id));
    setActivePopup('none');
  }, []);

  return (
    <AppContext.Provider
      value={{
        route,
        lang,
        config,
        utm,
        parentViewport,
        navigate,
        toggleLanguage,
        quoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        quoteDraft,
        setQuoteDraft,
        newsletterSubscribed,
        markNewsletterSubscribed,
        activePopup,
        setActivePopup,
        dismissedPopups,
        dismissPopup,
        trackEvent,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
