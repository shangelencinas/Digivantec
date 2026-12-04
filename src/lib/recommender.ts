import type { ServiceId } from './pricing';
import { assetUrl } from './assets';

export type SituationId =
  | 'sell_more'
  | 'few_clients'
  | 'leads_no_close'
  | 'website_no_results'
  | 'start_ecommerce'
  | 'ads_not_working'
  | 'train_team'
  | 'build_marketing_dept'
  | 'automate_processes'
  | 'position_brand'
  | 'b2b_relationships'
  | 'organize_event'
  | 'physical_presence'
  | 'dont_know_whats_wrong';

export interface SituationOption {
  id: SituationId;
  labelEs: string;
  labelEn: string;
  primaryTarget: ServiceId;
  secondaryTarget?: ServiceId;
}

export const BUSINESS_SITUATIONS: SituationOption[] = [
  {
    id: 'sell_more',
    labelEs: 'Necesito vender más.',
    labelEn: 'I need to increase sales.',
    primaryTarget: 'strategy-consulting',
    secondaryTarget: 'sales-funnels',
  },
  {
    id: 'few_clients',
    labelEs: 'No tengo suficientes clientes.',
    labelEn: 'I do not have enough clients.',
    primaryTarget: 'digital-marketing',
    secondaryTarget: 'strategy-consulting',
  },
  {
    id: 'leads_no_close',
    labelEs: 'Recibo prospectos, pero no logro cerrar ventas.',
    labelEn: 'I get leads, but I struggle to close sales.',
    primaryTarget: 'sales-funnels',
    secondaryTarget: 'strategy-consulting',
  },
  {
    id: 'website_no_results',
    labelEs: 'Mi sitio web no genera resultados.',
    labelEn: 'My website is not generating business results.',
    primaryTarget: 'web-ecommerce',
    secondaryTarget: 'sales-funnels',
  },
  {
    id: 'start_ecommerce',
    labelEs: 'Quiero comenzar a vender por internet.',
    labelEn: 'I want to start selling online.',
    primaryTarget: 'web-ecommerce',
    secondaryTarget: 'digital-marketing',
  },
  {
    id: 'ads_not_working',
    labelEs: 'Mi publicidad no está funcionando.',
    labelEn: 'My advertising campaigns are underperforming.',
    primaryTarget: 'strategy-consulting',
    secondaryTarget: 'digital-marketing',
  },
  {
    id: 'train_team',
    labelEs: 'Necesito capacitar a mi equipo.',
    labelEn: 'I need to train my internal team.',
    primaryTarget: 'training-teams',
  },
  {
    id: 'build_marketing_dept',
    labelEs: 'Quiero crear un departamento de marketing.',
    labelEn: 'I want to build an internal marketing department.',
    primaryTarget: 'training-teams',
    secondaryTarget: 'strategy-consulting',
  },
  {
    id: 'automate_processes',
    labelEs: 'Necesito automatizar procesos.',
    labelEn: 'I need to automate commercial processes.',
    primaryTarget: 'sales-funnels',
  },
  {
    id: 'position_brand',
    labelEs: 'Quiero posicionar mi empresa.',
    labelEn: 'I want to strengthen my brand positioning.',
    primaryTarget: 'digital-marketing',
    secondaryTarget: 'traditional-marketing',
  },
  {
    id: 'b2b_relationships',
    labelEs: 'Necesito generar relaciones comerciales.',
    labelEn: 'I need to build strategic B2B relationships.',
    primaryTarget: 'events-networking',
  },
  {
    id: 'organize_event',
    labelEs: 'Quiero organizar un evento.',
    labelEn: 'I want to organize a corporate event.',
    primaryTarget: 'events-networking',
  },
  {
    id: 'physical_presence',
    labelEs: 'Necesito mejorar la presencia física de mi negocio.',
    labelEn: 'I need to strengthen my business’s physical presence.',
    primaryTarget: 'traditional-marketing',
  },
  {
    id: 'dont_know_whats_wrong',
    labelEs: 'No sé exactamente qué está fallando.',
    labelEn: 'I am not sure what is holding my business back.',
    primaryTarget: 'strategy-consulting',
  },
];

export interface RecommendationResult {
  primaryService: ServiceId;
  complementaryServices: ServiceId[];
  mangoMessageEs: string;
  mangoMessageEn: string;
  rationaleEs: string;
  rationaleEn: string;
  mangoImage: string;
}

/**
 * Explainable business-rule recommender for "Mango te ayuda a elegir".
 * Distinct from a paid professional diagnostic.
 */
export function recommendServices(selectedIds: SituationId[]): RecommendationResult | null {
  if (selectedIds.length === 0) return null;

  const set = new Set(selectedIds);

  // Rule 1: Uncertainty or failing ads/sales without clarity -> Strategy & Diagnostics first
  if (set.has('dont_know_whats_wrong') || (set.has('ads_not_working') && set.has('sell_more'))) {
    return {
      primaryService: 'strategy-consulting',
      complementaryServices: set.has('ads_not_working') ? ['digital-marketing', 'sales-funnels'] : ['sales-funnels'],
      mangoMessageEs:
        'Antes de invertir un peso más en campañas o herramientas, revisemos qué parte de tu estrategia y operación comercial está frenando el crecimiento.',
      mangoMessageEn:
        'Before investing another dollar in ads or tools, let us pinpoint which part of your strategy and sales operation is holding growth back.',
      rationaleEs:
        'Esta orientación preliminar prioriza Estrategia, Diagnóstico y Consultoría para detectar cuellos de botella antes de ejecutar inversión publicitaria.',
      rationaleEn:
        'This preliminary guidance prioritizes Business Strategy & Diagnostics to uncover bottlenecks before committing new ad spend.',
      mangoImage: assetUrl('/assets/mango/mango-thinking.png'),
    };
  }

  // Rule 2: Leads received without closing -> Sales Funnels (Section 13 explicit example)
  if (set.has('leads_no_close')) {
    const comp: ServiceId[] = [];
    if (set.has('website_no_results')) comp.push('web-ecommerce');
    if (set.has('ads_not_working')) comp.push('strategy-consulting');
    return {
      primaryService: 'sales-funnels',
      complementaryServices: comp,
      mangoMessageEs:
        'Si ya recibes prospectos, pero no concretas suficientes ventas, quizá no necesites invertir más en publicidad. Podríamos comenzar revisando tu proceso de seguimiento comercial.',
      mangoMessageEn:
        'If you already receive leads but struggle to close sales, more ad spend may not be the answer. We should start by structuring your commercial follow-up process.',
      rationaleEs:
        'Priorizamos Embudos de Ventas para ordenar la calificación, el CRM y el seguimiento desde el primer contacto hasta el cierre.',
      rationaleEn:
        'We prioritize Sales Funnels & Automation to structure lead qualification, CRM workflows, and follow-up through closing.',
      mangoImage: assetUrl('/assets/mango/mango-curious.png'),
    };
  }

  // Rule 3: Online selling or broken website -> Web Development & Ecommerce
  if (set.has('start_ecommerce') || set.has('website_no_results')) {
    const comp: ServiceId[] = [];
    if (set.has('few_clients') || set.has('sell_more')) comp.push('digital-marketing');
    if (set.has('automate_processes')) comp.push('sales-funnels');
    return {
      primaryService: 'web-ecommerce',
      complementaryServices: comp,
      mangoMessageEs:
        'Un sitio web lento o sin arquitectura comercial frena cualquier campaña. Primero aseguremos una plataforma diseñada para convertir.',
      mangoMessageEn:
        'A slow site or one without commercial architecture undermines every campaign. Let us build a platform engineered to convert.',
      rationaleEs:
        'Sitios Web y Ecommerce construye la infraestructura digital necesaria antes de escalar pauta o automatizaciones.',
      rationaleEn:
        'Web Development & Ecommerce establishes the digital infrastructure required before scaling traffic or automation.',
      mangoImage: assetUrl('/assets/mango/mango-laptop.png'),
    };
  }

  // Rule 4: Internal team capability or department creation -> Training & Team Integration
  if (set.has('train_team') || set.has('build_marketing_dept')) {
    const comp: ServiceId[] = set.has('build_marketing_dept') ? ['strategy-consulting'] : [];
    return {
      primaryService: 'training-teams',
      complementaryServices: comp,
      mangoMessageEs:
        'En DIGIVANTEC construimos equipos, no dependencias. Si quieres autonomía real, fortalezcamos las habilidades y estructura de tu propio equipo.',
      mangoMessageEn:
        'At DIGIVANTEC we build capable teams, not dependencies. Let us strengthen your internal team’s structure and execution skills.',
      rationaleEs:
        'Capacitación e Integración de Equipos profesionaliza al personal existente o diseña la estructura de tu departamento interno.',
      rationaleEn:
        'Corporate Training & Team Integration upskills existing staff or structures a dedicated internal marketing department.',
      mangoImage: assetUrl('/assets/mango/mango-headphones.png'),
    };
  }

  // Rule 5: Events or B2B networking -> Events & Networking
  if (set.has('organize_event') || set.has('b2b_relationships')) {
    const comp: ServiceId[] = set.has('position_brand') ? ['digital-marketing'] : [];
    return {
      primaryService: 'events-networking',
      complementaryServices: comp,
      mangoMessageEs:
        'Las mejores alianzas B2B siguen ocurriendo cara a cara. Diseñemos encuentros empresariales con un objetivo comercial claro.',
      mangoMessageEn:
        'High-value B2B relationships still happen face to face. Let us design corporate gatherings with a measurable commercial purpose.',
      rationaleEs:
        'Eventos y Networking conecta vinculación presencial con seguimiento posterior para capitalizar cada oportunidad.',
      rationaleEn:
        'Corporate Events & Business Networking aligns live relationship-building with structured post-event follow-up.',
      mangoImage: assetUrl('/assets/mango/mango-consulting.png'),
    };
  }

  // Rule 6: Physical presence -> Traditional Marketing
  if (set.has('physical_presence')) {
    const comp: ServiceId[] = set.has('position_brand') ? ['digital-marketing'] : [];
    return {
      primaryService: 'traditional-marketing',
      complementaryServices: comp,
      mangoMessageEs:
        'Tu cliente no vive exclusivamente detrás de una pantalla. Combinemos presencia territorial y activaciones presenciales donde realmente transita tu mercado.',
      mangoMessageEn:
        'Your customers do not live solely behind a screen. Let us combine territorial visibility and in-person brand activations.',
      rationaleEs:
        'Marketing Tradicional y Activaciones genera tráfico a sucursales y posicionamiento regional conectado con tus canales digitales.',
      rationaleEn:
        'Traditional Marketing & Brand Activations drives foot traffic and regional recall integrated with digital touchpoints.',
      mangoImage: assetUrl('/assets/mango/mango-cape.png'),
    };
  }

  // Rule 7: Tally weighted votes from selected situations
  const scores = new Map<ServiceId, number>();
  for (const id of selectedIds) {
    const opt = BUSINESS_SITUATIONS.find((s) => s.id === id);
    if (!opt) continue;
    scores.set(opt.primaryTarget, (scores.get(opt.primaryTarget) ?? 0) + 2);
    if (opt.secondaryTarget) {
      scores.set(opt.secondaryTarget, (scores.get(opt.secondaryTarget) ?? 0) + 1);
    }
  }

  const ranked = Array.from(scores.entries()).sort((a, b) => b[1] - a[1]);
  const primaryService = ranked[0][0];
  const complementaryServices = ranked.slice(1, 3).map((r) => r[0]);

  return {
    primaryService,
    complementaryServices,
    mangoMessageEs:
      'Según las necesidades que señalaste, esta combinación ordena primero las prioridades estratégicas y evita esfuerzos dispersos.',
    mangoMessageEn:
      'Based on your selections, this combination sequences your strategic priorities first and avoids fragmented spending.',
    rationaleEs:
      'Esta guía preliminar orienta tu punto de partida antes de solicitar una cotización personalizada o un diagnóstico formal.',
    rationaleEn:
      'This preliminary guide clarifies your starting point before requesting a custom quote or formal diagnostic.',
    mangoImage: assetUrl('/assets/mango/mango-growth.png'),
  };
}
