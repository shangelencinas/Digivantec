import type { Language, ServiceId } from './pricing';

export type RouteKey =
  | 'home'
  | 'about'
  | 'service'
  | 'projects'
  | 'insights'
  | 'insight-detail'
  | 'events'
  | 'contact'
  | 'quote'
  | 'privacy'
  | 'terms'
  | 'admin';

export interface ParsedRoute {
  lang: Language;
  key: RouteKey;
  serviceId?: ServiceId;
  articleSlug?: string;
}

export const SERVICE_SLUGS: Record<ServiceId, { es: string; en: string }> = {
  'web-ecommerce': { es: 'sitios-web-y-ecommerce', en: 'web-development-ecommerce' },
  'sales-funnels': { es: 'embudos-de-ventas', en: 'sales-funnels-automation' },
  'digital-marketing': { es: 'marketing-digital', en: 'digital-marketing' },
  'strategy-consulting': { es: 'estrategia-diagnostico-consultoria', en: 'strategy-diagnostics-consulting' },
  'training-teams': { es: 'capacitacion-e-integracion-de-equipos', en: 'corporate-training-team-development' },
  'events-networking': { es: 'eventos-y-networking', en: 'corporate-events-networking' },
  'traditional-marketing': { es: 'marketing-tradicional-y-activaciones', en: 'traditional-marketing-activations' },
};

export function findServiceBySlug(slug: string): ServiceId | undefined {
  for (const [id, slugs] of Object.entries(SERVICE_SLUGS) as [ServiceId, { es: string; en: string }][]) {
    if (slugs.es === slug || slugs.en === slug) return id;
  }
  return undefined;
}

export function isStaticHashMode(): boolean {
  return typeof window !== 'undefined' && window.location.hostname.endsWith('github.io');
}

export function getCurrentRoutePath(): string {
  if (typeof window === 'undefined') return '/';
  if (isStaticHashMode()) {
    const hash = window.location.hash;
    if (hash.startsWith('#/')) return hash.slice(1);
    return '/';
  }
  return window.location.pathname;
}

export function buildRoutePath(
  lang: Language,
  key: RouteKey,
  params?: { serviceId?: ServiceId; articleSlug?: string }
): string {
  const prefix = lang === 'en' ? '/en' : '';
  switch (key) {
    case 'home':
      return lang === 'en' ? '/en/' : '/';
    case 'about':
      return lang === 'en' ? '/en/about' : '/nosotros';
    case 'service': {
      const id = params?.serviceId ?? 'web-ecommerce';
      const slug = SERVICE_SLUGS[id][lang];
      return lang === 'en' ? `/en/services/${slug}` : `/servicios/${slug}`;
    }
    case 'projects':
      return lang === 'en' ? '/en/projects' : '/proyectos';
    case 'insights':
      return `${prefix}/insights`;
    case 'insight-detail':
      return `${prefix}/insights/${params?.articleSlug ?? ''}`;
    case 'events':
      return lang === 'en' ? '/en/events' : '/eventos';
    case 'contact':
      return lang === 'en' ? '/en/contact' : '/contacto';
    case 'quote':
      return lang === 'en' ? '/en/quote' : '/cotizar';
    case 'privacy':
      return lang === 'en' ? '/en/privacy-policy' : '/aviso-privacidad';
    case 'terms':
      return lang === 'en' ? '/en/terms-and-conditions' : '/terminos-condiciones';
    case 'admin':
      return `${prefix}/admin`;
  }
}

export function buildPath(
  lang: Language,
  key: RouteKey,
  params?: { serviceId?: ServiceId; articleSlug?: string }
): string {
  const path = buildRoutePath(lang, key, params);
  return isStaticHashMode() ? `#${path}` : path;
}

export function parsePath(pathname: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const isEn = clean === '/en' || clean.startsWith('/en/');
  const lang: Language = isEn ? 'en' : 'es';
  const rest = isEn ? (clean.slice(3) || '/') : clean;

  if (rest === '/') return { lang, key: 'home' };
  if (rest === '/nosotros' || rest === '/about') return { lang, key: 'about' };
  if (rest === '/proyectos' || rest === '/projects') return { lang, key: 'projects' };
  if (rest === '/insights') return { lang, key: 'insights' };
  if (rest.startsWith('/insights/')) {
    return { lang, key: 'insight-detail', articleSlug: rest.replace('/insights/', '') };
  }
  if (rest === '/eventos' || rest === '/events') return { lang, key: 'events' };
  if (rest === '/contacto' || rest === '/contact') return { lang, key: 'contact' };
  if (rest === '/cotizar' || rest === '/quote') return { lang, key: 'quote' };
  if (rest === '/aviso-privacidad' || rest === '/privacy-policy') return { lang, key: 'privacy' };
  if (rest === '/terminos-condiciones' || rest === '/terms-and-conditions') return { lang, key: 'terms' };
  if (rest === '/admin') return { lang, key: 'admin' };

  if (rest.startsWith('/servicios/') || rest.startsWith('/services/')) {
    const slug = rest.split('/')[2] || '';
    const serviceId = findServiceBySlug(slug);
    if (serviceId) return { lang, key: 'service', serviceId };
  }

  return { lang, key: 'home' };
}
