import type { ServiceId } from '../lib/pricing';
import { assetUrl } from '../lib/assets';

export interface HeroBanner {
  id: string;
  targetService?: ServiceId;
  opensNeedsSelector?: boolean;
  eyebrowEs: string;
  eyebrowEn: string;
  titlePrefixEs: string;
  titleHighlightEs: string;
  titleSuffixEs: string;
  titlePrefixEn: string;
  titleHighlightEn: string;
  titleSuffixEn: string;
  descriptionEs: string;
  descriptionEn: string;
  sceneCaptionEs: string;
  sceneCaptionEn: string;
  salimaImage: string;
  mangoImage: string;
  layoutMode: 'duo' | 'salima-focus' | 'mango-focus';
  mediaSlotId: string;
}

export const HERO_BANNERS: HeroBanner[] = [
  {
    id: 'banner-1-strategy',
    opensNeedsSelector: true,
    eyebrowEs: 'Estrategia, marketing y ventas',
    eyebrowEn: 'Strategy, Marketing & Sales',
    titlePrefixEs: '¿Y si el problema no es tu marketing, sino tu ',
    titleHighlightEs: 'estrategia',
    titleSuffixEs: '?',
    titlePrefixEn: "What if the problem isn't your marketing, but your ",
    titleHighlightEn: 'strategy',
    titleSuffixEn: '?',
    descriptionEs:
      'Identificamos oportunidades, optimizamos recursos y desarrollamos soluciones para impulsar tu negocio.',
    descriptionEn:
      'We identify commercial opportunities, optimize resources, and build practical solutions to move your business forward.',
    sceneCaptionEs: 'Salima Ballesteros y Mango · Dirección estratégica corporativa',
    sceneCaptionEn: 'Salima Ballesteros & Mango · Corporate Strategic Direction',
    salimaImage: assetUrl('/assets/aistudio/Retrato_corporativo_con_rizos_y_magenta_ebe01769.png'),
    mangoImage: assetUrl('/assets/mango/mango-main.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-01-duo',
  },
  {
    id: 'banner-2-web',
    targetService: 'web-ecommerce',
    eyebrowEs: 'Sitios web y Ecommerce',
    eyebrowEn: 'Web Development & Ecommerce',
    titlePrefixEs: 'Tu sitio web debería ',
    titleHighlightEs: 'vender',
    titleSuffixEs: ', no solo existir.',
    titlePrefixEn: 'Your website should do more than just exist. It should ',
    titleHighlightEn: 'sell',
    titleSuffixEn: '.',
    descriptionEs:
      'Diseñamos, desarrollamos y reestructuramos plataformas digitales con arquitectura comercial, UX/UI y medición analítica.',
    descriptionEn:
      'We design, engineer, and restructure digital platforms with commercial architecture, UX/UI clarity, and conversion analytics.',
    sceneCaptionEs: 'Infraestructura digital y comercio electrónico · Mango en revisión técnica',
    sceneCaptionEn: 'Digital infrastructure & ecommerce · Mango on technical review',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-laptop.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-02-web',
  },
  {
    id: 'banner-3-funnels',
    targetService: 'sales-funnels',
    eyebrowEs: 'Embudos de ventas',
    eyebrowEn: 'Sales Funnels & Automation',
    titlePrefixEs: 'Deja de coleccionar leads. Empieza a ',
    titleHighlightEs: 'cerrar ventas',
    titleSuffixEs: '.',
    titlePrefixEn: 'Stop collecting leads. Start ',
    titleHighlightEn: 'closing sales',
    titleSuffixEn: '.',
    descriptionEs:
      'Sistemas de captación, calificación, CRM y seguimiento comercial para no perder oportunidades después del primer contacto.',
    descriptionEn:
      'Structured lead capture, qualification, CRM, and follow-up systems so opportunities do not vanish after first contact.',
    sceneCaptionEs: 'Conversión comercial y seguimiento · Análisis de embudo',
    sceneCaptionEn: 'Commercial conversion & follow-up · Pipeline analysis',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-curious.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-03-funnels',
  },
  {
    id: 'banner-4-digital',
    targetService: 'digital-marketing',
    eyebrowEs: 'Marketing digital',
    eyebrowEn: 'Digital Marketing',
    titlePrefixEs: 'Más que likes, necesitas ',
    titleHighlightEs: 'clientes',
    titleSuffixEs: '.',
    titlePrefixEn: 'You need more than likes. You need ',
    titleHighlightEn: 'customers',
    titleSuffixEn: '.',
    descriptionEs:
      'Estrategias digitales basadas en comportamiento del consumidor y generación de demanda comercial con honorarios transparentes.',
    descriptionEn:
      'Digital strategies anchored in buyer behavior and demand generation with clear separation between fees and ad spend.',
    sceneCaptionEs: 'Visibilidad y demanda comercial · Crecimiento sin métricas de vanidad',
    sceneCaptionEn: 'Visibility & commercial demand · Growth beyond vanity metrics',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-growth.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-04-digital',
  },
  {
    id: 'banner-5-consulting',
    targetService: 'strategy-consulting',
    eyebrowEs: 'Estrategia y consultoría',
    eyebrowEn: 'Strategy & Consulting',
    titlePrefixEs: 'Antes de invertir más, descubre ',
    titleHighlightEs: 'qué está fallando',
    titleSuffixEs: '.',
    titlePrefixEn: "Before investing more, find out ",
    titleHighlightEn: "what's holding you back",
    titleSuffixEn: '.',
    descriptionEs:
      'Evaluamos recursos, procesos comerciales y ecosistema de marketing para definir qué hacer, por qué hacerlo y en qué orden.',
    descriptionEn:
      'We audit resources, sales processes, and marketing ecosystems to determine what to do, why, and in what exact sequence.',
    sceneCaptionEs: 'Diagnóstico estratégico y consultoría · Sesión ejecutiva',
    sceneCaptionEn: 'Strategic diagnostic & consulting · Executive session',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-consulting.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-05-consulting',
  },
  {
    id: 'banner-6-training',
    targetService: 'training-teams',
    eyebrowEs: 'Capacitación empresarial',
    eyebrowEn: 'Corporate Training & Team Integration',
    titlePrefixEs: 'Construimos equipos, no ',
    titleHighlightEs: 'dependencias',
    titleSuffixEs: '.',
    titlePrefixEn: 'We build capable teams, not ',
    titleHighlightEn: 'dependencies',
    titleSuffixEn: '.',
    descriptionEs:
      'Formación práctica en IA, Ads, CRM y ventas o integración completa de tu departamento interno de marketing.',
    descriptionEn:
      'Hands-on training in AI, Ads, CRM, and sales—or full structural integration of your internal marketing department.',
    sceneCaptionEs: 'Autonomía empresarial · Capacitación e integración de equipos',
    sceneCaptionEn: 'Organizational autonomy · Training & team development',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-headphones.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-06-training',
  },
  {
    id: 'banner-7-events',
    targetService: 'events-networking',
    eyebrowEs: 'Eventos y networking',
    eyebrowEn: 'Corporate Events & Networking',
    titlePrefixEs: 'Las oportunidades también suceden ',
    titleHighlightEs: 'fuera de internet',
    titleSuffixEs: '.',
    titlePrefixEn: 'Business opportunities happen ',
    titleHighlightEn: 'offline, too',
    titleSuffixEn: '.',
    descriptionEs:
      'Encuentros empresariales, congresos y vinculación B2B diseñados con propósito comercial y seguimiento posterior.',
    descriptionEn:
      'Executive summits, trade expos, and B2B networking engineered around commercial goals and structured follow-up.',
    sceneCaptionEs: 'Vinculación empresarial · Alianzas estratégicas B2B',
    sceneCaptionEn: 'Executive networking · Strategic B2B relationships',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-tie.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-07-events',
  },
  {
    id: 'banner-8-traditional',
    targetService: 'traditional-marketing',
    eyebrowEs: 'Marketing tradicional y activaciones',
    eyebrowEn: 'Traditional Marketing & Activations',
    titlePrefixEs: 'No todo el marketing sucede ',
    titleHighlightEs: 'detrás de una pantalla',
    titleSuffixEs: '.',
    titlePrefixEn: 'Not all marketing happens ',
    titleHighlightEn: 'behind a screen',
    titleSuffixEn: '.',
    descriptionEs:
      'Presencia territorial, punto de venta, medios tradicionales y experiencias presenciales conectadas con el comportamiento de tu mercado.',
    descriptionEn:
      'Territorial visibility, retail POS, traditional media, and live brand activations connected to real buyer behavior.',
    sceneCaptionEs: 'Presencia física y activaciones · Estrategia omnicanal',
    sceneCaptionEn: 'Physical presence & activations · Omnichannel strategy',
    salimaImage: assetUrl('/assets/salima-portrait.png'),
    mangoImage: assetUrl('/assets/mango/mango-cape.png'),
    layoutMode: 'duo',
    mediaSlotId: 'hero-banner-08-traditional',
  },
];

export interface ComparatorRole {
  id: string;
  serviceId?: ServiceId;
  titleEs: string;
  titleEn: string;
  roleEs: string;
  roleEn: string;
  summaryEs: string;
  summaryEn: string;
}

export const SERVICE_COMPARATOR_ROLES: ComparatorRole[] = [
  {
    id: 'comp-strategy',
    serviceId: 'strategy-consulting',
    titleEs: 'Estrategia y consultoría',
    titleEn: 'Strategy & Consulting',
    roleEs: 'Define el rumbo',
    roleEn: 'Sets the direction',
    summaryEs: 'Identifica prioridades, cuellos de botella y el orden lógico de inversión.',
    summaryEn: 'Pinpoints priorities, bottlenecks, and the right sequence of investment.',
  },
  {
    id: 'comp-digital',
    serviceId: 'digital-marketing',
    titleEs: 'Marketing digital',
    titleEn: 'Digital Marketing',
    roleEs: 'Atrae y genera demanda',
    roleEn: 'Attracts & builds demand',
    summaryEs: 'Posiciona la marca frente a compradores relevantes en buscadores y redes.',
    summaryEn: 'Positions your brand in front of qualified buyers across search and social.',
  },
  {
    id: 'comp-web',
    serviceId: 'web-ecommerce',
    titleEs: 'Sitios web y Ecommerce',
    titleEn: 'Websites & Ecommerce',
    roleEs: 'Proporciona infraestructura digital',
    roleEn: 'Provides digital infrastructure',
    summaryEs: 'Convierte la presencia en línea en una plataforma comercial veloz y autoadministrable.',
    summaryEn: 'Turns your web presence into a fast, conversion-ready commercial platform.',
  },
  {
    id: 'comp-funnels',
    serviceId: 'sales-funnels',
    titleEs: 'Embudos de ventas',
    titleEn: 'Sales Funnels',
    roleEs: 'Organiza y convierte oportunidades',
    roleEn: 'Organizes & converts leads',
    summaryEs: 'Ordena el seguimiento, CRM y calificación desde el primer contacto hasta el cierre.',
    summaryEn: 'Structures follow-up, CRM, and qualification from first inquiry through close.',
  },
  {
    id: 'comp-training',
    serviceId: 'training-teams',
    titleEs: 'Capacitación',
    titleEn: 'Corporate Training',
    roleEs: 'Desarrolla conocimientos',
    roleEn: 'Builds applied skills',
    summaryEs: 'Fortalece las capacidades prácticas del personal actual en herramientas clave.',
    summaryEn: 'Upskills existing staff on modern marketing, AI, CRM, and sales tools.',
  },
  {
    id: 'comp-teams',
    serviceId: 'training-teams',
    titleEs: 'Integración de equipos',
    titleEn: 'Team Integration',
    roleEs: 'Fortalece la estructura interna',
    roleEn: 'Strengthens internal structure',
    summaryEs: 'Define perfiles, procesos, indicadores y coordinación entre marketing y ventas.',
    summaryEn: 'Establishes roles, workflows, KPIs, and alignment between marketing and sales.',
  },
  {
    id: 'comp-events',
    serviceId: 'events-networking',
    titleEs: 'Eventos y networking',
    titleEn: 'Events & Networking',
    roleEs: 'Amplía las oportunidades empresariales',
    roleEn: 'Expands B2B relationships',
    summaryEs: 'Genera vinculación directa con tomadores de decisión, cámaras y aliados.',
    summaryEn: 'Creates face-to-face engagement with decision-makers and strategic partners.',
  },
  {
    id: 'comp-traditional',
    serviceId: 'traditional-marketing',
    titleEs: 'Marketing tradicional',
    titleEn: 'Traditional Marketing',
    roleEs: 'Genera presencia territorial',
    roleEn: 'Builds territorial presence',
    summaryEs: 'Conecta con audiencias en punto de venta, vía pública y experiencias presenciales.',
    summaryEn: 'Reaches buyers in retail spaces, regional media, and live brand activations.',
  },
];

export const METHODOLOGY_STEPS = [
  {
    number: '01',
    titleEs: 'Diagnóstico',
    titleEn: 'Diagnosis',
    descriptionEs: 'Identificamos necesidades, objetivos, recursos y oportunidades.',
    descriptionEn: 'We assess business needs, commercial objectives, resources, and real opportunities.',
  },
  {
    number: '02',
    titleEs: 'Estrategia',
    titleEn: 'Strategy',
    descriptionEs: 'Definimos prioridades y desarrollamos un plan personalizado.',
    descriptionEn: 'We establish clear priorities and design a tailored strategic roadmap.',
  },
  {
    number: '03',
    titleEs: 'Implementación',
    titleEn: 'Implementation',
    descriptionEs: 'Ejecutamos las soluciones adecuadas según el proyecto contratado.',
    descriptionEn: 'We execute the exact technical and commercial solutions scoped for your project.',
  },
  {
    number: '04',
    titleEs: 'Medición',
    titleEn: 'Measurement',
    descriptionEs: 'Analizamos indicadores y resultados.',
    descriptionEn: 'We track meaningful commercial indicators and conversion performance.',
  },
  {
    number: '05',
    titleEs: 'Optimización',
    titleEn: 'Optimization',
    descriptionEs: 'Ajustamos las estrategias e identificamos oportunidades de mejora.',
    descriptionEn: 'We refine campaigns and workflows as we uncover new opportunities to improve.',
  },
];

export interface InsightArticle {
  slug: string;
  categoryEs: string;
  categoryEn: string;
  date: string;
  readTimeEs: string;
  readTimeEn: string;
  author: string;
  titleEs: string;
  titleEn: string;
  excerptEs: string;
  excerptEn: string;
  bodyEs: string[];
  bodyEn: string[];
  relatedService: ServiceId;
  mangoNoteEs: string;
  mangoNoteEn: string;
  image: string;
}

export const INSIGHTS_CATEGORIES = [
  { id: 'all', labelEs: 'Todos', labelEn: 'All' },
  { id: 'Estrategia empresarial', labelEs: 'Estrategia empresarial', labelEn: 'Business Strategy' },
  { id: 'Ventas', labelEs: 'Ventas', labelEn: 'Sales' },
  { id: 'Marketing', labelEs: 'Marketing', labelEn: 'Marketing' },
  { id: 'Ecommerce', labelEs: 'Ecommerce', labelEn: 'Ecommerce' },
  { id: 'Inteligencia artificial', labelEs: 'Inteligencia artificial', labelEn: 'Artificial Intelligence' },
  { id: 'Tecnología', labelEs: 'Tecnología', labelEn: 'Technology' },
  { id: 'Datos curiosos', labelEs: 'Datos curiosos', labelEn: 'Fun Facts' },
  { id: 'Noticias', labelEs: 'Noticias', labelEn: 'News' },
  { id: 'Eventos', labelEs: 'Eventos', labelEn: 'Events' },
  { id: 'Networking', labelEs: 'Networking', labelEn: 'Networking' },
  { id: 'Promociones', labelEs: 'Promociones', labelEn: 'Promotions' },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'por-que-mas-pauta-no-resuelve-un-proceso-comercial-roto',
    categoryEs: 'Estrategia empresarial',
    categoryEn: 'Business Strategy',
    date: '2026-11-18',
    readTimeEs: '4 min de lectura',
    readTimeEn: '4 min read',
    author: 'Salima Ballesteros',
    titleEs: 'Por qué invertir más en publicidad no resuelve un proceso comercial desordenado',
    titleEn: 'Why increasing ad spend cannot fix a broken sales follow-up process',
    excerptEs:
      'Cuando una empresa recibe prospectos pero no logra cerrar ventas, duplicar el presupuesto publicitario suele multiplicar el desperdicio.',
    excerptEn:
      'When a company receives leads without closing deals, doubling the advertising budget usually multiplies operational waste.',
    bodyEs: [
      'Una de las decisiones más frecuentes cuando las ventas se estancan es aumentar la inversión en campañas digitales. Sin embargo, si los prospectos ya están llegando y se pierden entre respuestas tardías o falta de seguimiento, el cuello de botella no está en la visibilidad.',
      'Antes de ampliar el presupuesto de medios, conviene auditar tres puntos críticos: el tiempo real de primera respuesta, el criterio con el que se califica cada oportunidad y el protocolo de seguimiento posterior a la cotización.',
      'Cuando el embudo comercial está ordenado, cada peso invertido en posicionamiento y demanda adquiere sentido financiero.',
    ],
    bodyEn: [
      'When revenue plateaus, the instinctive reaction is often to boost ad spend. Yet if inquiries are already arriving and stalling due to slow replies or scattered spreadsheets, visibility is not the bottleneck.',
      'Before expanding media budgets, leadership should audit three operational points: actual first-response time, lead qualification criteria, and post-quote follow-up cadence.',
      'Once your commercial pipeline is disciplined, every dollar invested in marketing works measurably harder.',
    ],
    relatedService: 'sales-funnels',
    mangoNoteEs: 'Si tu bandeja de entrada tiene mensajes sin responder desde el martes, no necesitas más clics; necesitas orden.',
    mangoNoteEn: 'If your inbox still has unanswered inquiries from Tuesday, you do not need more clicks—you need structure.',
    image: assetUrl('/assets/mango/mango-books.png'),
  },
  {
    slug: 'sitio-web-como-infraestructura-comercial-b2b',
    categoryEs: 'Ecommerce',
    categoryEn: 'Ecommerce',
    date: '2026-11-10',
    readTimeEs: '5 min de lectura',
    readTimeEn: '5 min read',
    author: 'Salima Ballesteros',
    titleEs: 'Tu sitio web como infraestructura comercial para vender en México, EE. UU. y Canadá',
    titleEn: 'Building your website as cross-border commercial infrastructure for North America',
    excerptEs:
      'Diferencias prácticas entre una página informativa estática y una plataforma diseñada para sostener operaciones B2B y ecommerce.',
    excerptEn:
      'Practical differences between a static brochure site and a digital platform engineered to support B2B operations and ecommerce.',
    bodyEs: [
      'En mercados norteamericanos, el sitio web funciona como el primer filtro de credibilidad técnica y comercial. Un prospecto corporativo evalúa claridad de oferta, velocidad de carga y facilidad para iniciar una conversación de negocios.',
      'Además, operar de forma bilingüe exige mucho más que traducir literalmente párrafos: requiere adaptar términos comerciales, estructura SEO con etiquetas hreflang y formularios que capturen la información correcta desde el primer contacto.',
    ],
    bodyEn: [
      'Across North American markets, your website serves as the first filter of technical and commercial credibility. B2B buyers immediately judge clarity of offer, load speed, and frictionless inquiry paths.',
      'Operating bilingually requires more than literal word-for-word translation: it demands natural business phrasing, clean hreflang SEO architecture, and structured intake flows.',
    ],
    relatedService: 'web-ecommerce',
    mangoNoteEs: 'Una buena arquitectura web no presume adornos; hace que el cliente entienda qué vendes en cinco segundos.',
    mangoNoteEn: 'Strong web architecture never shows off unnecessary clutter; it makes your value clear in five seconds.',
    image: assetUrl('/assets/mango/mango-laptop.png'),
  },
  {
    slug: 'ia-aplicada-a-equipos-de-marketing-sin-improvisacion',
    categoryEs: 'Inteligencia artificial',
    categoryEn: 'Artificial Intelligence',
    date: '2026-11-02',
    readTimeEs: '4 min de lectura',
    readTimeEn: '4 min read',
    author: 'DIGIVANTEC Editorial',
    titleEs: 'Inteligencia artificial aplicada a equipos comerciales y de marketing con criterio estratégico',
    titleEn: 'Applying AI inside marketing and sales teams without losing strategic judgment',
    excerptEs:
      'Cómo capacitar a tu equipo para aprovechar herramientas de IA en investigación, análisis y productividad sin caer en contenido genérico.',
    excerptEn:
      'How to train internal teams to leverage AI for research, workflow speed, and analysis without publishing generic noise.',
    bodyEs: [
      'La adopción de inteligencia artificial pierde valor cuando se limita a generar textos repetitivos que suenan idénticos a los de la competencia. Su verdadero potencial aparece cuando acelera el análisis de mercado, la estructuración de propuestas y la organización operativa.',
      'Por eso nuestras capacitaciones empresariales combinan criterio comercial, flujos reales de trabajo y reglas claras de calidad editorial.',
    ],
    bodyEn: [
      'AI adoption loses strategic value when teams use it solely to publish generic copy indistinguishable from competitors. Its real leverage lies in faster market research, proposal structuring, and operational organization.',
      'That is why our corporate training blends commercial judgment, real team workflows, and clear quality standards.',
    ],
    relatedService: 'training-teams',
    mangoNoteEs: 'Las herramientas ayudan, pero el criterio estratégico no se descarga en una extensión.',
    mangoNoteEn: 'Tools accelerate execution, but strategic judgment cannot be installed as a browser extension.',
    image: assetUrl('/assets/mango/mango-headphones.png'),
  },
];

export interface ProjectTemplateItem {
  id: string;
  categoryEs: string;
  categoryEn: string;
  titleEs: string;
  titleEn: string;
  contextEs: string;
  contextEn: string;
  needEs: string;
  needEn: string;
  solutionEs: string;
  solutionEn: string;
  scopeEs: string;
  scopeEn: string;
  status: 'editable_template' | 'published';
}

/**
 * Per Section 25: Do not fabricate results, growth percentages, client logos, or testimonials.
 * Structures remain clearly marked as WordPress-editable portfolio slots until authorized case studies are populated.
 */
export const PROJECT_STRUCTURES: ProjectTemplateItem[] = [
  {
    id: 'proj-web-b2b',
    categoryEs: 'Desarrollo web',
    categoryEn: 'Web Development',
    titleEs: 'Reestructuración de plataforma corporativa B2B',
    titleEn: 'B2B Corporate Platform Restructuring',
    contextEs: 'Estructura editorial preparada en WordPress para documentar proyectos de infraestructura digital y sitios corporativos.',
    contextEn: 'Editorial structure ready in WordPress to document digital infrastructure and corporate web builds.',
    needEs: 'Espacio reservado para documentar la necesidad empresarial verificada del cliente.',
    needEn: 'Reserved field for verified client business challenge and commercial objectives.',
    solutionEs: 'Espacio para arquitectura implementada, integraciones y diseño UX/UI.',
    solutionEn: 'Field for implemented architecture, integrations, and UX/UI scope.',
    scopeEs: 'Pendiente de autorización pública y publicación en WordPress.',
    scopeEn: 'Pending client publication authorization in WordPress.',
    status: 'editable_template',
  },
  {
    id: 'proj-funnels-crm',
    categoryEs: 'Automatización',
    categoryEn: 'Automation',
    titleEs: 'Implementación de embudo comercial y CRM',
    titleEn: 'Commercial Funnel & CRM Implementation',
    contextEs: 'Plantilla documentable para casos de calificación de prospectos, WhatsApp Business y seguimiento comercial.',
    contextEn: 'Structured case template for lead qualification, WhatsApp Business, and sales follow-up.',
    needEs: 'Espacio reservado para describir el cuello de botella comercial inicial.',
    needEn: 'Reserved field for initial commercial bottleneck documentation.',
    solutionEs: 'Espacio para flujo de calificación, CRM e indicadores acordados.',
    solutionEn: 'Field for qualification workflow, CRM pipeline, and agreed KPIs.',
    scopeEs: 'Pendiente de autorización pública y publicación en WordPress.',
    scopeEn: 'Pending client publication authorization in WordPress.',
    status: 'editable_template',
  },
  {
    id: 'proj-strategy-training',
    categoryEs: 'Estrategia',
    categoryEn: 'Strategy',
    titleEs: 'Integración de departamento de marketing interno',
    titleEn: 'Internal Marketing Department Integration',
    contextEs: 'Estructura editable para documentar procesos de capacitación empresarial y estructuración de equipos.',
    contextEn: 'Editable template for corporate training and internal marketing team integration engagements.',
    needEs: 'Espacio reservado para documentar brechas de capacidades y estructura.',
    needEn: 'Reserved field for capability gaps and team structure objectives.',
    solutionEs: 'Espacio para perfiles definidos, capacitación y protocolos operativos.',
    solutionEn: 'Field for defined roles, training curriculum, and operating protocols.',
    scopeEs: 'Pendiente de autorización pública y publicación en WordPress.',
    scopeEn: 'Pending client publication authorization in WordPress.',
    status: 'editable_template',
  },
];

export interface EventItem {
  id: string;
  kind: 'organized' | 'participating' | 'recommended' | 'training';
  kindLabelEs: string;
  kindLabelEn: string;
  titleEs: string;
  titleEn: string;
  descriptionEs: string;
  descriptionEn: string;
  dateEs: string;
  dateEn: string;
  timeEs: string;
  timeEn: string;
  locationEs: string;
  locationEn: string;
  modalityEs: string;
  modalityEn: string;
  organizer: string;
  statusEs: string;
  statusEn: string;
  image: string;
}

export const EVENTS_LIST: EventItem[] = [
  {
    id: 'evt-calendario-2027',
    kind: 'organized',
    kindLabelEs: 'Organizado por DIGIVANTEC',
    kindLabelEn: 'Hosted by DIGIVANTEC',
    titleEs: 'Sesiones ejecutivas de estrategia, marketing y ventas (Convocatoria abierta)',
    titleEn: 'Executive Strategy, Marketing & Sales Sessions (Open Registration)',
    descriptionEs:
      'Calendario administrable desde WordPress para anunciar talleres empresariales, encuentros B2B y convocatorias oficiales confirmadas de DIGIVANTEC.',
    descriptionEn:
      'WordPress-managed calendar for upcoming corporate workshops, B2B networking mixers, and confirmed DIGIVANTEC executive sessions.',
    dateEs: 'Próxima fecha por confirmar en calendario oficial',
    dateEn: 'Next confirmed date to be announced on official schedule',
    timeEs: 'Horario por definir según sede',
    timeEn: 'Schedule confirmed per venue',
    locationEs: 'México / Formato en línea (Norteamérica)',
    locationEn: 'Mexico / Live Online (North America)',
    modalityEs: 'Presencial y en línea',
    modalityEn: 'In-person & Online',
    organizer: 'DIGIVANTEC',
    statusEs: 'Registro de interés abierto',
    statusEn: 'Pre-registration open',
    image: assetUrl('/assets/mango/mango-calendar.png'),
  },
  {
    id: 'evt-capacitacion-ia',
    kind: 'training',
    kindLabelEs: 'Capacitaciones y talleres',
    kindLabelEn: 'Workshops & Training',
    titleEs: 'Taller práctico: Inteligencia artificial y automatización comercial para equipos',
    titleEn: 'Hands-On Workshop: Applied AI & Commercial Automation for Business Teams',
    descriptionEs:
      'Formato disponible bajo demanda para empresas o en fechas abiertas publicadas en este calendario.',
    descriptionEn:
      'Available on-demand for corporate teams or via open public workshop dates published in this calendar.',
    dateEs: 'Disponible bajo programación empresarial',
    dateEn: 'Available for corporate scheduling',
    timeEs: 'Sesiones de 4 horas',
    timeEn: '4-hour sessions',
    locationEs: 'En línea o presencial en sede del cliente',
    locationEn: 'Online or on-site at client headquarters',
    modalityEs: 'En línea / Presencial',
    modalityEn: 'Online / In-person',
    organizer: 'DIGIVANTEC',
    statusEs: 'Disponible bajo solicitud',
    statusEn: 'Available on request',
    image: assetUrl('/assets/mango/mango-headphones.png'),
  },
];

export const HOME_FAQS = [
  {
    qEs: '¿DIGIVANTEC es una agencia de redes sociales?',
    aEs: 'No. Somos una firma especializada en estrategia, marketing, ventas, tecnología y crecimiento empresarial. Analizamos primero qué limita a tu negocio antes de recomendar campañas, tecnología, capacitación o vinculación presencial.',
    qEn: 'Is DIGIVANTEC a social media agency?',
    aEn: 'No. We are a business growth firm specializing in strategy, marketing, sales, and technology. We diagnose what is holding your business back before recommending ads, software, training, or offline outreach.',
  },
  {
    qEs: '¿Cómo puedo conocer el rango de inversión de un proyecto?',
    aEs: 'No publicamos tarifas genéricas porque cada alcance depende de tus requerimientos. A través de nuestro botón "Solicitar cotización personalizada" respondes preguntas breves sobre tu proyecto y obtienes una estimación preliminar transparente antes de agendar una cita.',
    qEn: 'How can I see an estimated investment for my project?',
    aEn: 'We do not display generic flat-rate menus because scope depends on your real needs. By clicking "Request a Custom Quote", you answer a few tailored questions and receive a preliminary estimate before booking a call.',
  },
  {
    qEs: '¿Trabajan con empresas fuera de México?',
    aEs: 'Sí. Atendemos empresas en México, Estados Unidos y Canadá, así como organizaciones internacionales que desean desarrollar oportunidades comerciales en estos mercados.',
    qEn: 'Do you work with companies outside Mexico?',
    aEn: 'Yes. We work with businesses across Mexico, the United States, and Canada, as well as international firms entering North American markets.',
  },
];
