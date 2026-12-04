import type { ServiceId } from '../lib/pricing';
import { assetUrl } from '../lib/assets';

export interface QuestionFieldOption {
  value: string;
  labelEs: string;
  labelEn: string;
}

export interface ServiceQuestionField {
  id: string;
  stage: 2 | 3; // 2 = needs identification, 3 = technical/operational requirements
  type: 'select' | 'radio' | 'multiselect' | 'text' | 'url';
  labelEs: string;
  labelEn: string;
  placeholderEs?: string;
  placeholderEn?: string;
  required?: boolean;
  options?: QuestionFieldOption[];
  showWhen?: { fieldId: string; equals?: string; includes?: string };
}

export interface ServiceDefinition {
  id: ServiceId;
  order: string;
  nameEs: string;
  nameEn: string;
  specialtyEs: string;
  specialtyEn: string;
  headlineEs: string;
  headlineEn: string;
  descriptionEs: string;
  descriptionEn: string;
  problemsSolvedEs: string[];
  problemsSolvedEn: string[];
  targetAudienceEs: string[];
  targetAudienceEn: string[];
  whenToHireEs: string[];
  whenToHireEn: string[];
  solutionsEs: string[];
  solutionsEn: string[];
  benefitsEs: string[];
  benefitsEn: string[];
  differentiatorEs: string;
  differentiatorEn: string;
  exclusionsEs: string[];
  exclusionsEn: string[];
  complementaryIds: ServiceId[];
  faqs: { qEs: string; aEs: string; qEn: string; aEn: string }[];
  mangoTipEs: string;
  mangoTipEn: string;
  mangoImage: string;
  salimaSlotId: string;
  questions: ServiceQuestionField[];
}

export const SERVICES: ServiceDefinition[] = [
  {
    id: 'web-ecommerce',
    order: '01',
    nameEs: 'Sitios web y Ecommerce',
    nameEn: 'Web Development & Ecommerce',
    specialtyEs: 'Infraestructura digital',
    specialtyEn: 'Digital Infrastructure',
    headlineEs: 'Tu sitio web debería ser una herramienta de negocio, no solamente una tarjeta de presentación.',
    headlineEn: 'Your website should operate as a business asset, not merely a digital brochure.',
    descriptionEs:
      'Diseñamos, desarrollamos y reestructuramos plataformas digitales alineadas con los objetivos comerciales de cada empresa.',
    descriptionEn:
      'We design, engineer, and restructure digital platforms aligned with each company’s commercial objectives.',
    problemsSolvedEs: [
      'Sitios lentos o desactualizados que generan desconfianza en compradores B2B y B2C.',
      'Presencia digital sin estructura de conversión ni medición analítica.',
      'Catálogos dispersos que impiden vender en línea de manera ordenada.',
    ],
    problemsSolvedEn: [
      'Slow or outdated websites that erode buyer trust across B2B and B2C audiences.',
      'Digital properties lacking conversion architecture or reliable analytics tracking.',
      'Fragmented product catalogs preventing structured online sales.',
    ],
    targetAudienceEs: [
      'Empresas que no cuentan con sitio web.',
      'Empresas con sitios obsoletos.',
      'Negocios que desean comenzar a vender por internet.',
      'Empresas B2B que necesitan presencia corporativa.',
      'Negocios que requieren catálogos digitales.',
      'Empresas que necesitan integraciones tecnológicas.',
      'Organizaciones que desean mejorar su experiencia de usuario.',
    ],
    targetAudienceEn: [
      'Companies launching their first formal corporate website.',
      'Businesses operating with outdated or underperforming web platforms.',
      'Retailers and distributors ready to sell online.',
      'B2B organizations requiring authoritative corporate credibility.',
      'Businesses needing structured digital product or service catalogs.',
      'Companies requiring CRM, ERP, or third-party technical integrations.',
      'Organizations focused on elevating UX/UI clarity and speed.',
    ],
    whenToHireEs: [
      'Tu sitio actual no refleja la calidad real de tu empresa ni facilita que te contacten.',
      'Vas a lanzar campañas digitales y necesitas una plataforma que convierta el tráfico.',
      'Requieres abrir un canal de ventas en línea en México, EE. UU. o Canadá.',
    ],
    whenToHireEn: [
      'Your current website fails to reflect your company’s true capability or make contact effortless.',
      'You plan to invest in paid acquisition and need a high-converting destination.',
      'You are ready to launch an online sales channel across Mexico, the US, or Canada.',
    ],
    solutionsEs: [
      'Sitios web informativos',
      'Sitios corporativos',
      'Ecommerce',
      'WordPress',
      'WooCommerce',
      'Shopify',
      'Landing pages',
      'Reestructuración web',
      'Diseño UX/UI',
      'Integraciones',
      'SEO técnico inicial',
      'Analítica',
      'Mantenimiento',
    ],
    solutionsEn: [
      'Informational websites',
      'Corporate platforms',
      'Ecommerce storefronts',
      'WordPress architecture',
      'WooCommerce',
      'Shopify',
      'Conversion landing pages',
      'Website restructuring',
      'UX/UI design',
      'System integrations',
      'Initial technical SEO',
      'Analytics setup',
      'Annual maintenance',
    ],
    benefitsEs: [
      'Arquitectura preparada para posicionamiento en buscadores y expansión internacional.',
      'Experiencia móvil rápida con estructura de conversión clara.',
      'Plataforma autoadministrable sin depender de terceros para cambios cotidianos.',
    ],
    benefitsEn: [
      'Search-ready architecture built for multi-market growth.',
      'Fast mobile-first user journey designed for clear conversion.',
      'Self-manageable CMS structure without dependency for routine updates.',
    ],
    differentiatorEs:
      'Construye la infraestructura tecnológica sobre la cual operan otras estrategias de marketing y ventas.',
    differentiatorEn:
      'Builds the core technological infrastructure on which all other marketing and sales initiatives operate.',
    exclusionsEs: [
      'No incluye automáticamente publicidad digital ni pauta pagada.',
      'No incluye gestión continua de redes sociales.',
      'No sustituye el proceso comercial completo ni la operación logística del cliente.',
    ],
    exclusionsEn: [
      'Does not automatically include paid advertising management or ad spend.',
      'Does not include ongoing social media community management.',
      'Does not replace internal sales operations or physical fulfillment logistics.',
    ],
    complementaryIds: ['sales-funnels', 'digital-marketing', 'strategy-consulting'],
    faqs: [
      {
        qEs: '¿Cuándo conviene WordPress/WooCommerce frente a Shopify?',
        aEs: 'Depende de tu catálogo, necesidad de personalización, integraciones y equipo interno. En la etapa de requerimientos evaluamos la plataforma que mejor se adapta a tu operación.',
        qEn: 'When is WordPress/WooCommerce preferable over Shopify?',
        aEn: 'It depends on catalog complexity, customization requirements, integrations, and internal workflows. During discovery we recommend the platform that best fits your operation.',
      },
      {
        qEs: '¿El desarrollo web incluye redacción y fotografía profesional?',
        aEs: 'Si ya cuentas con contenidos y fotografías los integramos; si necesitas producción de textos comerciales o sesión visual, se evalúa como alcance adicional.',
        qEn: 'Does web development include copywriting and photography?',
        aEn: 'If you already have approved copy and visual assets we integrate them; if commercial copywriting or photo production is required, it is scoped separately.',
      },
    ],
    mangoTipEs:
      'Si tu sitio web tarda más en cargar que yo en levantarme de una siesta, tenemos algo que revisar.',
    mangoTipEn:
      'If your website takes longer to load than I take to wake up from a nap, we have work to do.',
    mangoImage: assetUrl('/assets/mango/mango-laptop.png'),
    salimaSlotId: 'salima-web-ecommerce',
    questions: [
      {
        id: 'siteType',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: 'Tipo de sitio requerido',
        labelEn: 'Required website type',
        options: [
          { value: 'informative', labelEs: 'Sitio web informativo / corporativo', labelEn: 'Informational / Corporate Website' },
          { value: 'ecommerce', labelEs: 'Tienda en línea (Ecommerce)', labelEn: 'Online Store (Ecommerce)' },
          { value: 'landing', labelEs: 'Landing page estratégica', labelEn: 'Strategic Landing Page' },
        ],
      },
      {
        id: 'projectMode',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: '¿Es desarrollo nuevo o reestructuración?',
        labelEn: 'New build or website restructuring?',
        options: [
          { value: 'new', labelEs: 'Desarrollo nuevo desde cero', labelEn: 'New build from scratch' },
          { value: 'restructure', labelEs: 'Reestructuración de sitio existente', labelEn: 'Restructuring an existing site' },
        ],
      },
      {
        id: 'currentPlatform',
        stage: 2,
        type: 'select',
        labelEs: 'Plataforma actual (si aplica)',
        labelEn: 'Current platform (if applicable)',
        showWhen: { fieldId: 'projectMode', equals: 'restructure' },
        options: [
          { value: 'wordpress', labelEs: 'WordPress / WooCommerce', labelEn: 'WordPress / WooCommerce' },
          { value: 'shopify', labelEs: 'Shopify', labelEn: 'Shopify' },
          { value: 'wix_squarespace', labelEs: 'Wix / Squarespace / Otro', labelEn: 'Wix / Squarespace / Other' },
          { value: 'custom', labelEs: 'Desarrollo a la medida', labelEn: 'Custom-coded platform' },
        ],
      },
      {
        id: 'existingUrl',
        stage: 2,
        type: 'url',
        labelEs: 'URL del sitio existente',
        labelEn: 'Existing website URL',
        placeholderEs: 'https://tuempresa.com',
        placeholderEn: 'https://yourcompany.com',
        showWhen: { fieldId: 'projectMode', equals: 'restructure' },
      },
      {
        id: 'pageCount',
        stage: 2,
        type: 'select',
        required: true,
        labelEs: 'Número estimado de páginas o secciones',
        labelEn: 'Estimated number of pages or sections',
        options: [
          { value: '1-5', labelEs: '1 a 5 páginas', labelEn: '1 to 5 pages' },
          { value: '6-10', labelEs: '6 a 10 páginas', labelEn: '6 to 10 pages' },
          { value: '10+', labelEs: 'Más de 10 páginas', labelEn: 'More than 10 pages' },
        ],
      },
      {
        id: 'productCount',
        stage: 2,
        type: 'select',
        labelEs: 'Número aproximado de productos en catálogo',
        labelEn: 'Approximate catalog product count',
        showWhen: { fieldId: 'siteType', equals: 'ecommerce' },
        options: [
          { value: '1-50', labelEs: '1 a 50 productos', labelEn: '1 to 50 products' },
          { value: '50+', labelEs: 'Más de 50 productos', labelEn: 'More than 50 products' },
        ],
      },
      {
        id: 'webLanguages',
        stage: 3,
        type: 'radio',
        required: true,
        labelEs: 'Idiomas requeridos',
        labelEn: 'Required languages',
        options: [
          { value: 'single', labelEs: 'Un solo idioma (ES o EN)', labelEn: 'Single language (ES or EN)' },
          { value: 'bilingual', labelEs: 'Bilingüe (Español e Inglés)', labelEn: 'Bilingual (Spanish & English)' },
        ],
      },
      {
        id: 'paymentMethods',
        stage: 3,
        type: 'multiselect',
        labelEs: 'Métodos de pago deseados',
        labelEn: 'Desired payment methods',
        showWhen: { fieldId: 'siteType', equals: 'ecommerce' },
        options: [
          { value: 'cards', labelEs: 'Tarjetas (Stripe / Mercado Pago / Openpay)', labelEn: 'Credit/Debit Cards (Stripe / Mercado Pago)' },
          { value: 'transfer', labelEs: 'Transferencia / SPEI', labelEn: 'Bank transfer / Wire' },
          { value: 'cash_oxxo', labelEs: 'Pago en efectivo / tiendas', labelEn: 'Cash / retail voucher' },
        ],
      },
      {
        id: 'shippingMethods',
        stage: 3,
        type: 'multiselect',
        labelEs: 'Métodos de envío o entrega',
        labelEn: 'Shipping or delivery methods',
        showWhen: { fieldId: 'siteType', equals: 'ecommerce' },
        options: [
          { value: 'national_carrier', labelEs: 'Paquetería nacional / internacional', labelEn: 'Domestic / international carriers' },
          { value: 'local_delivery', labelEs: 'Entrega local propia', labelEn: 'Own local fleet delivery' },
          { value: 'pickup', labelEs: 'Recolección en sucursal', labelEn: 'In-store pickup' },
        ],
      },
      {
        id: 'integrations',
        stage: 3,
        type: 'multiselect',
        labelEs: 'Integraciones o automatizaciones requeridas',
        labelEn: 'Required integrations or automations',
        options: [
          { value: 'crm', labelEs: 'CRM / Gestión de prospectos', labelEn: 'CRM / Lead management' },
          { value: 'whatsapp', labelEs: 'WhatsApp Business', labelEn: 'WhatsApp Business' },
          { value: 'erp_inventory', labelEs: 'ERP / Facturación / Inventarios', labelEn: 'ERP / Invoicing / Inventory sync' },
          { value: 'newsletter', labelEs: 'Plataforma de email marketing', labelEn: 'Email marketing platform' },
        ],
      },
      {
        id: 'contentReady',
        stage: 3,
        type: 'radio',
        required: true,
        labelEs: 'Disponibilidad de fotografías y textos actuales',
        labelEn: 'Availability of existing photos and copy',
        options: [
          { value: 'yes', labelEs: 'Sí, contamos con materiales listos', labelEn: 'Yes, we have brand materials ready' },
          { value: 'partial', labelEs: 'Parcialmente, requerimos apoyo editorial', labelEn: 'Partially, we need editorial support' },
          { value: 'no', labelEs: 'No, necesitamos apoyo para generarlos', labelEn: 'No, we need full production support' },
        ],
      },
      {
        id: 'needsMaintenance',
        stage: 3,
        type: 'radio',
        required: true,
        labelEs: '¿Deseas incluir plan anual de mantenimiento preventivo?',
        labelEn: 'Would you like to include an annual preventive maintenance plan?',
        options: [
          { value: 'yes', labelEs: 'Sí, incluir mantenimiento web anual', labelEn: 'Yes, include annual web maintenance' },
          { value: 'no', labelEs: 'No por ahora', labelEn: 'Not at this stage' },
        ],
      },
      {
        id: 'specialFeatures',
        stage: 3,
        type: 'text',
        labelEs: 'Funcionalidades especiales (opcional)',
        labelEn: 'Special features or custom requirements (optional)',
        placeholderEs: 'Ej. cotizador B2B, portal de distribuidores, catálogo privado...',
        placeholderEn: 'e.g., B2B portal, dealer pricing, private catalog...',
      },
    ],
  },
  {
    id: 'sales-funnels',
    order: '02',
    nameEs: 'Embudos de ventas',
    nameEn: 'Sales Funnels & Automation',
    specialtyEs: 'Conversión comercial',
    specialtyEn: 'Commercial Conversion',
    headlineEs: 'Deja de perder oportunidades por falta de seguimiento.',
    headlineEn: 'Stop losing commercial opportunities to inconsistent follow-up.',
    descriptionEs:
      'Diseñamos sistemas de captación, calificación, seguimiento y conversión de prospectos mediante procesos comerciales y herramientas tecnológicas.',
    descriptionEn:
      'We architect lead capture, qualification, follow-up, and conversion systems combining commercial workflows and practical automation.',
    problemsSolvedEs: [
      'Prospectos que escriben por WhatsApp o formulario y nadie les da seguimiento oportuno.',
      'Equipos comerciales saturados atendiendo contactos sin calificar.',
      'Ausencia de trazabilidad entre marketing y cierre real de ventas.',
    ],
    problemsSolvedEn: [
      'Inbound inquiries slipping through the cracks across WhatsApp, email, or web forms.',
      'Sales teams spending hours on unqualified leads.',
      'Zero visibility linking marketing campaigns to closed revenue.',
    ],
    targetAudienceEs: [
      'Empresas que generan leads, pero no concretan suficientes ventas.',
      'Negocios con procesos comerciales desorganizados.',
      'Empresas que pierden clientes por falta de seguimiento.',
      'Equipos comerciales que necesitan implementar un CRM.',
      'Negocios que desean automatizar WhatsApp.',
      'Empresas B2B con ciclos comerciales prolongados.',
      'Negocios que necesitan escalar sus operaciones comerciales.',
    ],
    targetAudienceEn: [
      'Businesses generating leads that do not convert into enough closed sales.',
      'Companies operating with fragmented or manual sales workflows.',
      'Organizations losing prospects due to slow or missing follow-up.',
      'Sales teams ready to implement and adopt a structured CRM.',
      'Businesses looking to automate WhatsApp and multi-touch communication.',
      'B2B organizations managing longer multi-stakeholder sales cycles.',
      'Growing teams needing repeatable commercial processes to scale.',
    ],
    whenToHireEs: [
      'Ya inviertes en atraer prospectos pero el porcentaje de cierre no refleja el esfuerzo.',
      'Tu equipo usa libretas, hojas sueltas o chats personales para dar seguimiento.',
      'Necesitas saber en qué etapa está cada oportunidad comercial.',
    ],
    whenToHireEn: [
      'You already generate inquiries, yet your close rate lags behind your lead volume.',
      'Sales reps rely on scattered spreadsheets or personal messaging apps.',
      'Leadership needs clear visibility into pipeline stages and bottlenecks.',
    ],
    solutionsEs: [
      'Diseño de embudos',
      'Automatización comercial',
      'CRM',
      'Landing pages',
      'WhatsApp Business',
      'Email marketing',
      'Calificación de prospectos',
      'Protocolos de seguimiento',
      'Remarketing',
      'Medición de conversiones',
      'Optimización de procesos de cierre',
    ],
    solutionsEn: [
      'Funnel architecture',
      'Sales process automation',
      'CRM implementation',
      'Conversion landing pages',
      'WhatsApp Business flows',
      'Email nurture sequences',
      'Lead qualification scoring',
      'Follow-up playbooks',
      'Remarketing alignment',
      'Conversion tracking',
      'Closing workflow optimization',
    ],
    benefitsEs: [
      'Respuesta ágil al prospecto sin perder el toque humano cuando la venta lo exige.',
      'Claridad sobre qué canales producen oportunidades reales.',
      'Procesos comerciales replicables por nuevos vendedores.',
    ],
    benefitsEn: [
      'Fast prospect response times while preserving human consultation where it matters.',
      'Clear attribution showing which channels produce real pipeline.',
      'Repeatable sales playbooks ready for team onboarding.',
    ],
    differentiatorEs:
      'Mientras el marketing genera demanda, los embudos optimizan lo que sucede desde el primer contacto hasta la conversión.',
    differentiatorEn:
      'While marketing generates demand, sales funnels optimize everything that happens from first touch to conversion.',
    exclusionsEs: [
      'No garantizamos ventas ni atribuimos todos los resultados exclusivamente a las automatizaciones.',
      'No sustituye la capacidad de negociación, precio o calidad del producto del cliente.',
    ],
    exclusionsEn: [
      'We do not guarantee sales outcomes or attribute revenue solely to software automation.',
      'Automation supports—but does not replace—pricing competitiveness, product fit, and human closing skills.',
    ],
    complementaryIds: ['web-ecommerce', 'digital-marketing', 'training-teams'],
    faqs: [
      {
        qEs: '¿Qué CRM recomiendan implementar?',
        aEs: 'Seleccionamos la herramienta según el tamaño de tu equipo, ciclo de venta e integraciones actuales (ej. HubSpot, Pipedrive, Zoho u opciones compatibles con WordPress y WhatsApp).',
        qEn: 'Which CRM platform do you recommend?',
        aEn: 'We select the right CRM based on your team size, sales cycle, and existing tech stack (such as HubSpot, Pipedrive, Zoho, or WordPress-integrated workflows).',
      },
    ],
    mangoTipEs:
      'Conseguir prospectos y no darles seguimiento es como comprar croquetas y olvidar dónde las guardaste.',
    mangoTipEn:
      'Generating leads without following up is like buying premium treats and forgetting where you hid them.',
    mangoImage: assetUrl('/assets/mango/mango-curious.png'),
    salimaSlotId: 'salima-sales-funnels',
    questions: [
      {
        id: 'businessModel',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: 'Modelo de negocio',
        labelEn: 'Business model',
        options: [
          { value: 'b2b', labelEs: 'B2B (Empresas)', labelEn: 'B2B (Business-to-Business)' },
          { value: 'b2c', labelEs: 'B2C (Consumidor final)', labelEn: 'B2C (Business-to-Consumer)' },
          { value: 'mixed', labelEs: 'Mixto (B2B y B2C)', labelEn: 'Hybrid (B2B & B2C)' },
        ],
      },
      {
        id: 'offerSummary',
        stage: 2,
        type: 'text',
        required: true,
        labelEs: 'Producto o servicio principal que comercializas',
        labelEn: 'Primary product or service you sell',
        placeholderEs: 'Ej. Maquinaria industrial, consultoría financiera, estética médica...',
        placeholderEn: 'e.g., Industrial equipment, B2B software, specialized healthcare...',
      },
      {
        id: 'averageTicket',
        stage: 2,
        type: 'select',
        labelEs: 'Ticket promedio aproximado',
        labelEn: 'Approximate average deal size',
        options: [
          { value: 'under_5k', labelEs: 'Menor a $5,000 MXN', labelEn: 'Under $5,000 MXN' },
          { value: '5k_30k', labelEs: '$5,000 a $30,000 MXN', labelEn: '$5,000 to $30,000 MXN' },
          { value: '30k_150k', labelEs: '$30,000 a $150,000 MXN', labelEn: '$30,000 to $150,000 MXN' },
          { value: '150k+', labelEs: 'Mayor a $150,000 MXN', labelEn: 'Over $150,000 MXN' },
        ],
      },
      {
        id: 'leadVolume',
        stage: 2,
        type: 'select',
        labelEs: 'Volumen mensual actual de prospectos',
        labelEn: 'Current monthly lead volume',
        options: [
          { value: '0-20', labelEs: '0 a 20 prospectos/mes', labelEn: '0 to 20 leads/month' },
          { value: '21-100', labelEs: '21 a 100 prospectos/mes', labelEn: '21 to 100 leads/month' },
          { value: '100+', labelEs: 'Más de 100 prospectos/mes', labelEn: 'More than 100 leads/month' },
        ],
      },
      {
        id: 'acquisitionChannels',
        stage: 2,
        type: 'multiselect',
        labelEs: 'Canales actuales de captación',
        labelEn: 'Current lead acquisition channels',
        options: [
          { value: 'website', labelEs: 'Sitio web / Formularios', labelEn: 'Website / Forms' },
          { value: 'whatsapp', labelEs: 'WhatsApp directo', labelEn: 'Direct WhatsApp' },
          { value: 'ads', labelEs: 'Meta Ads / Google Ads', labelEn: 'Meta Ads / Google Ads' },
          { value: 'referrals', labelEs: 'Recomendación / Prospección directa', labelEn: 'Referrals / Outbound prospecting' },
        ],
      },
      {
        id: 'salesCycle',
        stage: 3,
        type: 'select',
        labelEs: 'Duración habitual del ciclo de venta',
        labelEn: 'Typical sales cycle length',
        options: [
          { value: 'days', labelEs: 'Inmediato / días', labelEn: 'Same day / a few days' },
          { value: 'weeks', labelEs: '1 a 4 semanas', labelEn: '1 to 4 weeks' },
          { value: 'months', labelEs: 'Más de 1 mes', labelEn: 'Over 1 month' },
        ],
      },
      {
        id: 'existingCrm',
        stage: 3,
        type: 'radio',
        required: true,
        labelEs: '¿Utilizan actualmente un CRM?',
        labelEn: 'Do you currently use a CRM?',
        options: [
          { value: 'yes_active', labelEs: 'Sí, y lo usamos activamente', labelEn: 'Yes, actively used' },
          { value: 'yes_underused', labelEs: 'Sí, pero está subutilizado', labelEn: 'Yes, but underutilized' },
          { value: 'none', labelEs: 'No, usamos Excel o chats', labelEn: 'No, we use spreadsheets or chats' },
        ],
      },
      {
        id: 'salesReps',
        stage: 3,
        type: 'select',
        labelEs: 'Número de vendedores o asesores',
        labelEn: 'Number of sales representatives',
        options: [
          { value: '1-2', labelEs: '1 a 2 personas', labelEn: '1 to 2 reps' },
          { value: '3-4', labelEs: '3 a 4 personas', labelEn: '3 to 4 reps' },
          { value: '5+', labelEs: '5 o más personas', labelEn: '5 or more reps' },
        ],
      },
      {
        id: 'requiredAutomations',
        stage: 3,
        type: 'multiselect',
        labelEs: 'Automatizaciones o seguimiento requerido',
        labelEn: 'Required automations & follow-up',
        options: [
          { value: 'whatsapp_flow', labelEs: 'Calificación inicial por WhatsApp Business', labelEn: 'WhatsApp Business qualification flow' },
          { value: 'email_nurture', labelEs: 'Secuencias de correo automatizadas', labelEn: 'Automated email sequences' },
          { value: 'crm_pipeline', labelEs: 'Tablero CRM y alertas de seguimiento', labelEn: 'CRM pipeline & follow-up alerts' },
          { value: 'calendar', labelEs: 'Agendamiento automático de citas', labelEn: 'Automated meeting booking' },
        ],
      },
      {
        id: 'commercialBottlenecks',
        stage: 3,
        type: 'text',
        labelEs: 'Principales dificultades comerciales actuales',
        labelEn: 'Primary commercial bottlenecks today',
        placeholderEs: 'Ej. Los prospectos piden precio y no responden después...',
        placeholderEn: 'e.g., Prospects ask for price and go silent...',
      },
    ],
  },
  {
    id: 'digital-marketing',
    order: '03',
    nameEs: 'Marketing digital',
    nameEn: 'Digital Marketing',
    specialtyEs: 'Posicionamiento, visibilidad y generación de demanda',
    specialtyEn: 'Positioning, Visibility & Demand Generation',
    headlineEs: 'Más que seguidores, necesitas oportunidades comerciales.',
    headlineEn: 'You need commercial opportunities, not vanity followers.',
    descriptionEs:
      'Desarrollamos estrategias digitales alineadas con los objetivos comerciales, el comportamiento del consumidor y las características del mercado.',
    descriptionEn:
      'We build digital strategies grounded in commercial objectives, buyer psychology, and real market dynamics.',
    problemsSolvedEs: [
      'Campañas enfocadas en métricas de vanidad (likes o alcance sin intención de compra).',
      'Pauta publicitaria sin segmentación estratégica ni análisis de retorno.',
      'Contenido desarticulado que no educa ni posiciona a la empresa.',
    ],
    problemsSolvedEn: [
      'Campaigns optimized for vanity metrics rather than qualified commercial intent.',
      'Ad spend deployed without audience strategy or disciplined conversion analysis.',
      'Disconnected content that fails to educate buyers or differentiate the brand.',
    ],
    targetAudienceEs: [
      'Empresas que necesitan atraer nuevos clientes.',
      'Negocios que desean posicionar su marca.',
      'Empresas que necesitan generar demanda.',
      'Marcas interesadas en publicidad digital.',
      'Empresas que necesitan optimizar sus campañas.',
      'Organizaciones que desean fortalecer su presencia digital.',
    ],
    targetAudienceEn: [
      'Companies needing to attract qualified new buyers.',
      'Brands focused on building authoritative market positioning.',
      'Businesses needing consistent pipeline and demand generation.',
      'Organizations investing—or ready to invest—in paid digital acquisition.',
      'Companies seeking disciplined optimization for existing ad accounts.',
      'Organizations strengthening digital visibility across North America.',
    ],
    whenToHireEs: [
      'Tu propuesta de valor es sólida y ya cuentas con capacidad para atender más prospectos.',
      'Has invertido en anuncios sin claridad sobre costo por oportunidad o calidad de leads.',
    ],
    whenToHireEn: [
      'Your offer is validated and your team has capacity to handle additional qualified inquiries.',
      'You have run ads without clarity on lead quality or cost per qualified opportunity.',
    ],
    solutionsEs: [
      'Estrategia digital',
      'Meta Ads',
      'Google Ads',
      'TikTok Ads',
      'SEO',
      'SEM',
      'Marketing de contenidos',
      'Email marketing',
      'Remarketing',
      'Analítica',
      'Optimización de campañas',
      'Medición de resultados',
    ],
    solutionsEn: [
      'Digital strategy',
      'Meta Ads',
      'Google Ads',
      'TikTok Ads',
      'SEO',
      'SEM',
      'Content marketing',
      'Email marketing',
      'Remarketing',
      'Analytics & attribution',
      'Campaign optimization',
      'Performance reporting',
    ],
    benefitsEs: [
      'Separación transparente entre honorarios profesionales y presupuesto publicitario.',
      'Orientación a oportunidades comerciales reales y no solo interacción superficial.',
    ],
    benefitsEn: [
      'Complete transparency separating agency professional fees from direct media ad spend.',
      'Focus on qualified commercial demand instead of superficial engagement.',
    ],
    differentiatorEs:
      'Se enfoca en atraer audiencias relevantes y generar oportunidades comerciales. Diferenciamos claramente los honorarios profesionales del presupuesto publicitario.',
    differentiatorEn:
      'Focuses on attracting relevant audiences and generating commercial opportunities, with transparent separation between agency fees and media budget.',
    exclusionsEs: [
      'La publicidad no sustituye la capacidad de atención, seguimiento y cierre del equipo comercial.',
      'La inversión directa en pauta (Google, Meta, TikTok) se paga directamente a las plataformas y no está incluida en los honorarios.',
    ],
    exclusionsEn: [
      'Advertising does not replace your sales team’s speed, follow-up discipline, or closing capability.',
      'Direct media spend (Google, Meta, TikTok) is paid directly to ad platforms and is separate from professional fees.',
    ],
    complementaryIds: ['sales-funnels', 'web-ecommerce', 'strategy-consulting'],
    faqs: [
      {
        qEs: '¿El presupuesto publicitario está incluido en la gestión mensual?',
        aEs: 'No. Diferenciamos siempre los honorarios de estrategia y gestión de la inversión directa en medios para garantizar total transparencia financiera.',
        qEn: 'Is ad spend included in the monthly management fee?',
        aEn: 'No. We strictly separate professional strategy and management fees from direct platform media spend for full financial transparency.',
      },
    ],
    mangoTipEs:
      'Más likes no siempre significan más ventas. Revisemos qué sucede después del clic.',
    mangoTipEn:
      'More likes do not automatically mean more revenue. Let us examine what happens after the click.',
    mangoImage: assetUrl('/assets/mango/mango-growth.png'),
    salimaSlotId: 'salima-digital-marketing',
    questions: [
      {
        id: 'marketingGoal',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: 'Objetivo comercial principal',
        labelEn: 'Primary commercial objective',
        options: [
          { value: 'leads', labelEs: 'Generación de prospectos calificados', labelEn: 'Qualified lead generation' },
          { value: 'ecommerce_sales', labelEs: 'Ventas en tienda en línea', labelEn: 'Direct ecommerce sales' },
          { value: 'positioning', labelEs: 'Posicionamiento y demanda regional', labelEn: 'Brand positioning & regional demand' },
        ],
      },
      {
        id: 'targetMarket',
        stage: 2,
        type: 'text',
        labelEs: 'Mercado objetivo y ubicación geográfica',
        labelEn: 'Target audience & geographic market',
        placeholderEs: 'Ej. Empresas manufactureras en Monterrey / Consumidores en EE. UU.',
        placeholderEn: 'e.g., B2B buyers in Texas / Regional consumers in Mexico',
      },
      {
        id: 'platforms',
        stage: 2,
        type: 'multiselect',
        required: true,
        labelEs: 'Plataformas o canales de interés',
        labelEn: 'Channels or platforms of interest',
        options: [
          { value: 'meta_ads', labelEs: 'Meta Ads (Facebook / Instagram)', labelEn: 'Meta Ads (Facebook / Instagram)' },
          { value: 'google_ads', labelEs: 'Google Ads (Búsqueda / Display)', labelEn: 'Google Ads (Search / Display)' },
          { value: 'tiktok_ads', labelEs: 'TikTok Ads', labelEn: 'TikTok Ads' },
          { value: 'seo_content', labelEs: 'SEO y marketing de contenidos', labelEn: 'SEO & Content Marketing' },
          { value: 'email_remarketing', labelEs: 'Email marketing y remarketing', labelEn: 'Email marketing & remarketing' },
        ],
      },
      {
        id: 'adBudgetRange',
        stage: 3,
        type: 'select',
        labelEs: 'Presupuesto mensual estimado para pauta directa en plataformas',
        labelEn: 'Estimated monthly direct ad spend budget',
        options: [
          { value: 'tbd', labelEs: 'Por definir según diagnóstico', labelEn: 'To be defined during strategy' },
          { value: 'under_10k', labelEs: 'Menor a $10,000 MXN/mes', labelEn: 'Under $10,000 MXN/month' },
          { value: '10k_30k', labelEs: '$10,000 a $30,000 MXN/mes', labelEn: '$10,000 to $30,000 MXN/month' },
          { value: '30k+', labelEs: 'Más de $30,000 MXN/mes', labelEn: 'Over $30,000 MXN/month' },
        ],
      },
      {
        id: 'campaignHistory',
        stage: 3,
        type: 'radio',
        labelEs: 'Historial de campañas previas',
        labelEn: 'Previous campaign history',
        options: [
          { value: 'first_time', labelEs: 'Primera vez invirtiendo de forma estructurada', labelEn: 'First structured paid acquisition effort' },
          { value: 'active_optimize', labelEs: 'Campañas activas que requieren optimización', labelEn: 'Active campaigns needing optimization' },
          { value: 'paused_bad', labelEs: 'Pausadas por falta de resultados', labelEn: 'Paused due to disappointing results' },
        ],
      },
      {
        id: 'contentProduction',
        stage: 3,
        type: 'radio',
        labelEs: 'Necesidades de producción de contenido y creativos',
        labelEn: 'Content & ad creative production needs',
        options: [
          { value: 'internal', labelEs: 'Contamos con equipo o materiales internos', labelEn: 'We have internal creative assets/team' },
          { value: 'guidance', labelEs: 'Necesitamos lineamientos y optimización básica', labelEn: 'We need creative direction & core assets' },
          { value: 'full', labelEs: 'Requerimos producción integral de piezas', labelEn: 'We need full creative production' },
        ],
      },
    ],
  },
  {
    id: 'strategy-consulting',
    order: '04',
    nameEs: 'Estrategia, diagnóstico y consultoría',
    nameEn: 'Business Strategy, Diagnostics & Consulting',
    specialtyEs: 'Dirección estratégica y toma de decisiones',
    specialtyEn: 'Strategic Direction & Decision-Making',
    headlineEs: 'Antes de invertir más, descubre qué está limitando el crecimiento de tu negocio.',
    headlineEn: 'Before investing more capital, uncover what is actually limiting your growth.',
    descriptionEs:
      'Analizamos los recursos, objetivos, procesos comerciales y ecosistemas de marketing de cada empresa para identificar oportunidades, prioridades y soluciones estratégicas.',
    descriptionEn:
      'We analyze your company’s resources, objectives, commercial processes, and marketing ecosystem to establish clear priorities and actionable strategy.',
    problemsSolvedEs: [
      'Inversiones dispersas en proveedores, anuncios o software sin rumbo estratégico.',
      'Crecimiento estancado sin claridad sobre si el cuello de botella está en oferta, canal o ventas.',
    ],
    problemsSolvedEn: [
      'Fragmented spending across agencies, ads, and software without a unified roadmap.',
      'Stagnant growth with uncertainty around whether the bottleneck is offer, demand, or sales.',
    ],
    targetAudienceEs: [
      'Empresarios que desconocen qué estrategia implementar.',
      'Directivos que necesitan optimizar sus inversiones.',
      'Empresas con resultados estancados.',
      'Negocios que han invertido en marketing sin obtener los resultados esperados.',
      'Emprendedores que necesitan estructurar su estrategia.',
      'Empresas que cuentan con equipos internos, pero requieren dirección estratégica.',
      'Organizaciones que desean una evaluación externa.',
    ],
    targetAudienceEn: [
      'Business owners uncertain about which strategic path to prioritize.',
      'Executives seeking stronger capital efficiency across marketing and sales.',
      'Companies experiencing plateaued commercial performance.',
      'Organizations that have spent on marketing without measurable return.',
      'Founders needing structured commercial architecture.',
      'Companies with internal teams requiring senior strategic direction.',
      'Leadership teams looking for an objective external evaluation.',
    ],
    whenToHireEs: [
      'Antes de comprometer presupuestos anuales en desarrollo, pauta o contratación.',
      'Cuando existen desacuerdos internos sobre las prioridades comerciales.',
    ],
    whenToHireEn: [
      'Before committing annual budgets to development, paid media, or hiring.',
      'When leadership needs objective clarity on commercial priorities.',
    ],
    solutionsEs: [
      'Diagnóstico estratégico',
      'Evaluación de ecosistemas digitales',
      'Análisis de marketing',
      'Análisis de procesos comerciales',
      'Identificación de cuellos de botella',
      'Priorización de inversiones',
      'Consultoría personalizada',
      'Planes estratégicos',
      'Estrategias de crecimiento',
      'Seguimiento',
    ],
    solutionsEn: [
      'Strategic diagnostic',
      'Digital ecosystem audit',
      'Marketing analysis',
      'Sales workflow audit',
      'Bottleneck identification',
      'Investment prioritization',
      'Executive consulting',
      'Strategic roadmaps',
      'Growth strategy design',
      'Advisory follow-up',
    ],
    benefitsEs: [
      'Independencia total: puedes ejecutar las recomendaciones con tu equipo, con DIGIVANTEC o con terceros.',
      'Criterio objetivo antes de gastar en táctica.',
    ],
    benefitsEn: [
      'Complete independence: execute recommendations with your internal team, DIGIVANTEC, or other partners.',
      'Objective prioritization before committing tactical spend.',
    ],
    differentiatorEs:
      'Identifica qué hacer, por qué hacerlo y en qué orden. La contratación de consultoría no implica automáticamente contratar la implementación.',
    differentiatorEn:
      'Defines what to do, why to do it, and in what sequence. Consulting engagement does not obligate implementation contracts.',
    exclusionsEs: [
      'Las sesiones de consultoría entregan dirección y priorización; la ejecución técnica se cotiza de forma independiente si se desea con DIGIVANTEC.',
    ],
    exclusionsEn: [
      'Advisory sessions deliver diagnosis and roadmap; hands-on technical execution is scoped separately if desired.',
    ],
    complementaryIds: ['sales-funnels', 'training-teams', 'web-ecommerce'],
    faqs: [
      {
        qEs: '¿Debo implementar las recomendaciones obligatoriamente con DIGIVANTEC?',
        aEs: 'No. El cliente conserva total libertad para ejecutar la estrategia con su equipo interno, con nosotros o con otros proveedores.',
        qEn: 'Are we required to hire DIGIVANTEC for implementation afterward?',
        aEn: 'No. You retain complete flexibility to execute the roadmap with your internal team, DIGIVANTEC, or external vendors.',
      },
    ],
    mangoTipEs:
      'Antes de gastar más, quizá convenga descubrir por qué no está funcionando lo que ya haces.',
    mangoTipEn:
      'Before spending more, it helps to understand why your current efforts are underperforming.',
    mangoImage: assetUrl('/assets/mango/mango-thinking.png'),
    salimaSlotId: 'salima-strategy-consulting',
    questions: [
      {
        id: 'industry',
        stage: 2,
        type: 'text',
        required: true,
        labelEs: 'Giro empresarial',
        labelEn: 'Industry / Sector',
        placeholderEs: 'Ej. Manufactura, servicios B2B, salud, retail, logística...',
        placeholderEn: 'e.g., Manufacturing, B2B services, healthcare, logistics...',
      },
      {
        id: 'companyAge',
        stage: 2,
        type: 'select',
        labelEs: 'Antigüedad del negocio',
        labelEn: 'Years in operation',
        options: [
          { value: 'under_2', labelEs: 'Menos de 2 años', labelEn: 'Under 2 years' },
          { value: '2_5', labelEs: '2 a 5 años', labelEn: '2 to 5 years' },
          { value: '5_15', labelEs: '5 a 15 años', labelEn: '5 to 15 years' },
          { value: '15+', labelEs: 'Más de 15 años', labelEn: 'Over 15 years' },
        ],
      },
      {
        id: 'mainDifficulties',
        stage: 2,
        type: 'multiselect',
        required: true,
        labelEs: 'Principales dificultades en marketing y ventas',
        labelEn: 'Primary marketing & sales challenges',
        options: [
          { value: 'unclear_strategy', labelEs: 'Falta de dirección estratégica clara', labelEn: 'Unclear strategic direction' },
          { value: 'low_roi', labelEs: 'Inversión previa sin resultados esperados', labelEn: 'Past spend without expected ROI' },
          { value: 'sales_alignment', labelEs: 'Desconexión entre marketing y ventas', labelEn: 'Disconnect between marketing and sales' },
          { value: 'expansion', labelEs: 'Expansión a nuevos mercados (EE. UU. / Canadá / México)', labelEn: 'Cross-border expansion (US / Canada / Mexico)' },
        ],
      },
      {
        id: 'hasSalesTeam',
        stage: 3,
        type: 'radio',
        labelEs: '¿Cuentan con equipo comercial o departamento de marketing interno?',
        labelEn: 'Do you have an internal sales or marketing team?',
        options: [
          { value: 'both', labelEs: 'Sí, ventas y marketing', labelEn: 'Yes, both sales and marketing' },
          { value: 'sales_only', labelEs: 'Solo equipo de ventas', labelEn: 'Sales team only' },
          { value: 'founder_led', labelEs: 'Dirección directa de socios/fundadores', labelEn: 'Founder/partner-led' },
        ],
      },
      {
        id: 'supportType',
        stage: 3,
        type: 'radio',
        required: true,
        labelEs: 'Tipo de acompañamiento requerido',
        labelEn: 'Type of advisory engagement needed',
        options: [
          { value: 'diagnostic_session', labelEs: 'Sesión puntual de diagnóstico estratégico', labelEn: 'Single strategic diagnostic session' },
          { value: 'growth_plan', labelEs: 'Plan estratégico de crecimiento', labelEn: 'Comprehensive growth roadmap' },
          { value: 'ongoing', labelEs: 'Consultoría y seguimiento periódico', labelEn: 'Ongoing executive advisory' },
        ],
      },
      {
        id: 'changeReadiness',
        stage: 3,
        type: 'radio',
        labelEs: 'Disposición de la dirección para implementar cambios operativos',
        labelEn: 'Leadership readiness to implement operational changes',
        options: [
          { value: 'high', labelEs: 'Alta, listos para ajustar procesos', labelEn: 'High, ready to adjust workflows' },
          { value: 'gradual', labelEs: 'Gradual, por etapas prioritarias', labelEn: 'Gradual, phased implementation' },
        ],
      },
    ],
  },
  {
    id: 'training-teams',
    order: '05',
    nameEs: 'Capacitación e integración de equipos',
    nameEn: 'Marketing Team Development & Corporate Training',
    specialtyEs: 'Autonomía empresarial y profesionalización de equipos',
    specialtyEn: 'Organizational Autonomy & Team Professionalization',
    headlineEs: 'Construimos equipos, no dependencias.',
    headlineEn: 'We build capable teams, not agency dependencies.',
    descriptionEs:
      'Dividimos este servicio en dos soluciones complementarias: Capacitación Empresarial práctica para el personal actual e Integración de Equipos de Marketing para crear o profesionalizar el departamento interno.',
    descriptionEn:
      'Structured across two distinct solutions: hands-on Corporate Training for existing staff and Marketing Team Integration to design, staff, or professionalize an internal marketing department.',
    problemsSolvedEs: [
      'Dependencia permanente de proveedores externos para tareas que el equipo interno podría dominar.',
      'Contratación de personal de marketing sin perfiles claros, procesos ni métricas de desempeño.',
    ],
    problemsSolvedEn: [
      'Perpetual reliance on external agencies for capabilities your internal team can own.',
      'Hiring marketing staff without clear role definitions, operating protocols, or KPIs.',
    ],
    targetAudienceEs: [
      'A. Capacitación empresarial: empresas con personal activo que requiere habilidades puntuales en IA, Ads, CRM, Canva o ventas.',
      'B. Integración de equipos: empresas que desean crear, reorganizar o profesionalizar su departamento interno de marketing.',
    ],
    targetAudienceEn: [
      'A. Corporate Training: companies with existing staff needing applied skills in AI, Ads, CRM, Canva, or sales.',
      'B. Team Integration: organizations looking to build, reorganize, or professionalize an internal marketing department.',
    ],
    whenToHireEs: [
      'Tu equipo usa herramientas digitales de forma intuitiva pero sin método estratégico.',
      'Vas a internalizar la operación de marketing y necesitas estructura real antes de contratar o reasignar funciones.',
    ],
    whenToHireEn: [
      'Your staff uses digital tools informally without a cohesive commercial methodology.',
      'You are building an in-house marketing function and need clear structure, workflows, and KPIs.',
    ],
    solutionsEs: [
      'A. Capacitación: IA aplicada al negocio, Canva, Meta Ads, Google Ads, WhatsApp Business, CRM, marketing estratégico, analítica, prospección, ventas y automatización (talleres, personalizado, presencial o en línea)',
      'B. Integración de equipos: evaluación de capacidades, definición de perfiles, funciones, selección de herramientas, procesos, protocolos operativos, indicadores, coordinación marketing-ventas y acompañamiento',
    ],
    solutionsEn: [
      'A. Corporate Training: Applied Business AI, Canva, Meta Ads, Google Ads, WhatsApp Business, CRM, Strategic Marketing, Analytics, Prospecting, Sales & Automation (workshops, tailored, in-person or live online)',
      'B. Team Integration: Capability audits, role profiles, functional structure, tool stack selection, operating protocols, KPIs, marketing-sales alignment & advisory',
    ],
    benefitsEs: [
      'Autonomía operativa y criterio estratégico dentro de tu propia nómina.',
      'Alineación práctica entre marketing y ventas con herramientas reales de la empresa.',
    ],
    benefitsEn: [
      'True operational independence and strategic judgment inside your organization.',
      'Practical alignment between marketing and sales using your actual tools and workflows.',
    ],
    differentiatorEs:
      'La capacitación desarrolla habilidades individuales y colectivas. La integración de equipos desarrolla una estructura organizacional capaz de aplicar esas habilidades de manera estratégica.',
    differentiatorEn:
      'Training develops individual and team skills; Team Integration establishes the organizational structure required to execute them strategically.',
    exclusionsEs: [
      'Las tarifas base aplican estrictamente a grupos de 1 a 4 personas (y 4 horas en el caso de capacitación). Alcances superiores requieren evaluación personalizada.',
      'No incluye reclutamiento masivo de personal ni pago de licencias de software de terceros.',
    ],
    exclusionsEn: [
      'Standard base tiers apply strictly to 1 to 4 participants (and 4 hours for corporate training). Larger teams or longer formats require custom scoping.',
      'Does not include bulk HR recruiting fees or third-party software licenses.',
    ],
    complementaryIds: ['strategy-consulting', 'sales-funnels', 'digital-marketing'],
    faqs: [
      {
        qEs: '¿Cuál es la diferencia entre Capacitación e Integración de equipos?',
        aEs: 'La capacitación entrena habilidades específicas en sesiones prácticas (ej. 4 horas en IA, CRM o Ads). La integración diseña la estructura, roles, procesos e indicadores de todo tu departamento interno.',
        qEn: 'What is the difference between Corporate Training and Team Integration?',
        aEn: 'Training builds targeted hands-on skills (e.g., 4-hour workshops on AI, CRM, or Ads). Team Integration designs the organizational structure, job profiles, workflows, and KPIs of your internal department.',
      },
    ],
    mangoTipEs:
      'Una buena estrategia también necesita un equipo que sepa ejecutarla.',
    mangoTipEn:
      'Even the sharpest strategy needs an internal team trained to execute it.',
    mangoImage: assetUrl('/assets/mango/mango-headphones.png'),
    salimaSlotId: 'salima-training-teams',
    questions: [
      {
        id: 'trainingType',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: 'Solución requerida',
        labelEn: 'Required solution',
        options: [
          { value: 'corporate_training', labelEs: 'A. Capacitación empresarial (desarrollo de habilidades)', labelEn: 'A. Corporate Training (skill development)' },
          { value: 'team_integration', labelEs: 'B. Integración de equipos de marketing (estructura y procesos)', labelEn: 'B. Marketing Team Integration (structure & workflows)' },
          { value: 'both', labelEs: 'Ambas soluciones combinadas', labelEn: 'Both combined' },
        ],
      },
      {
        id: 'participants',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: 'Número de participantes',
        labelEn: 'Number of participants',
        options: [
          { value: '1-4', labelEs: '1 a 4 personas', labelEn: '1 to 4 participants' },
          { value: '5-10', labelEs: '5 a 10 personas (evaluación personalizada)', labelEn: '5 to 10 participants (custom scope)' },
          { value: '11+', labelEs: 'Más de 10 personas (evaluación personalizada)', labelEn: '11+ participants (custom scope)' },
        ],
      },
      {
        id: 'trainingHours',
        stage: 2,
        type: 'radio',
        labelEs: 'Duración requerida para capacitación',
        labelEn: 'Required training duration',
        showWhen: { fieldId: 'trainingType', equals: 'corporate_training' },
        options: [
          { value: '4h', labelEs: '4 horas (sesión base intensiva)', labelEn: '4 hours (standard intensive workshop)' },
          { value: '8h', labelEs: '8 horas (evaluación personalizada)', labelEn: '8 hours (custom evaluation)' },
          { value: 'custom', labelEs: 'Programa modular extendido', labelEn: 'Extended modular program' },
        ],
      },
      {
        id: 'topics',
        stage: 2,
        type: 'multiselect',
        labelEs: 'Temáticas prioritarias',
        labelEn: 'Priority training topics',
        options: [
          { value: 'ai', labelEs: 'Inteligencia artificial aplicada al negocio', labelEn: 'Applied Business AI' },
          { value: 'meta_google_ads', labelEs: 'Meta Ads / Google Ads', labelEn: 'Meta Ads / Google Ads' },
          { value: 'crm_whatsapp', labelEs: 'CRM y WhatsApp Business', labelEn: 'CRM & WhatsApp Business' },
          { value: 'strategy_analytics', labelEs: 'Marketing estratégico y analítica', labelEn: 'Strategic Marketing & Analytics' },
          { value: 'sales_prospecting', labelEs: 'Prospección, ventas y automatización', labelEn: 'Prospecting, Sales & Automation' },
          { value: 'canva', labelEs: 'Canva para equipos', labelEn: 'Canva for Business Teams' },
        ],
      },
      {
        id: 'knowledgeLevel',
        stage: 3,
        type: 'radio',
        labelEs: 'Nivel actual de conocimientos del equipo',
        labelEn: 'Current team proficiency level',
        options: [
          { value: 'basic', labelEs: 'Inicial / Operativo básico', labelEn: 'Foundational / Beginner' },
          { value: 'intermediate', labelEs: 'Intermedio', labelEn: 'Intermediate' },
          { value: 'mixed', labelEs: 'Mixto entre áreas', labelEn: 'Mixed across roles' },
        ],
      },
      {
        id: 'modality',
        stage: 3,
        type: 'radio',
        labelEs: 'Modalidad preferida',
        labelEn: 'Preferred delivery format',
        options: [
          { value: 'online', labelEs: 'Sesiones en línea en vivo', labelEn: 'Live online sessions' },
          { value: 'in_person', labelEs: 'Sesiones presenciales', labelEn: 'In-person workshops' },
          { value: 'hybrid', labelEs: 'Formato híbrido', labelEn: 'Hybrid format' },
        ],
      },
      {
        id: 'hasMarketingDept',
        stage: 3,
        type: 'radio',
        labelEs: '¿Existe actualmente un departamento formal de marketing?',
        labelEn: 'Do you currently have a formal marketing department?',
        options: [
          { value: 'no', labelEs: 'No, estamos por estructurarlo', labelEn: 'No, we are building it from scratch' },
          { value: 'informal', labelEs: 'Parcial / roles compartidos', labelEn: 'Informal / shared responsibilities' },
          { value: 'yes', labelEs: 'Sí, requiere profesionalización', labelEn: 'Yes, needs reorganization/upgrading' },
        ],
      },
    ],
  },
  {
    id: 'events-networking',
    order: '06',
    nameEs: 'Eventos y networking',
    nameEn: 'Corporate Events & Business Networking',
    specialtyEs: 'Vinculación empresarial',
    specialtyEn: 'Executive & B2B Networking',
    headlineEs: 'Las grandes oportunidades también suceden fuera de internet.',
    headlineEn: 'Major commercial opportunities happen offline, too.',
    descriptionEs:
      'Diseñamos y coordinamos estrategias de relacionamiento, eventos y experiencias empresariales orientadas a generar oportunidades comerciales y fortalecer el posicionamiento de las organizaciones.',
    descriptionEn:
      'We design and coordinate corporate events, executive networking, and industry gatherings engineered to create commercial opportunities and strengthen institutional positioning.',
    problemsSolvedEs: [
      'Eventos empresariales costosos que cumplen logística pero no generan vinculación comercial real.',
      'Asistencia sin estrategia previa de convocatoria ni protocolo de seguimiento posterior.',
    ],
    problemsSolvedEn: [
      'Corporate events that execute logistics smoothly yet fail to produce meaningful commercial connections.',
      'Low attendee quality due to unfocused outreach and zero post-event follow-up.',
    ],
    targetAudienceEs: [
      'Empresas B2B.',
      'Cámaras empresariales.',
      'Asociaciones y organismos empresariales.',
      'Empresas industriales y proveedores especializados.',
      'Organizadores de congresos y exposiciones comerciales.',
      'Empresas interesadas en establecer relaciones estratégicas.',
    ],
    targetAudienceEn: [
      'B2B enterprises.',
      'Chambers of commerce and industry associations.',
      'Business councils and trade organizations.',
      'Industrial manufacturers and specialized suppliers.',
      'Conference and trade expo organizers.',
      'Companies expanding executive and partner relationships.',
    ],
    whenToHireEs: [
      'Planeas un encuentro ejecutivo, congreso, exposición o desayuno de vinculación y buscas propósito comercial.',
    ],
    whenToHireEn: [
      'You are planning an executive summit, trade expo, or business mixer and want clear commercial intent.',
    ],
    solutionsEs: [
      'Coordinación estratégica de eventos',
      'Congresos',
      'Exposiciones',
      'Encuentros empresariales',
      'Networking',
      'Vinculación comercial',
      'Comunicación de eventos',
      'Captación de asistentes',
      'Activación de patrocinadores',
      'Seguimiento de contactos',
    ],
    solutionsEn: [
      'Strategic event coordination',
      'Conferences & summits',
      'Trade exhibitions',
      'Executive roundtables',
      'Structured B2B networking',
      'Commercial matchmaking',
      'Event communications',
      'Attendee acquisition',
      'Sponsor activation',
      'Post-event lead follow-up',
    ],
    benefitsEs: [
      'Cada encuentro se diseña con objetivo comercial, perfilamiento de asistentes y seguimiento posterior.',
    ],
    benefitsEn: [
      'Every gathering is built around commercial goals, targeted attendee curation, and structured follow-up.',
    ],
    differentiatorEs:
      'No se limita a la logística. Busca que cada encuentro tenga un propósito empresarial y comercial.',
    differentiatorEn:
      'Goes far beyond logistics—ensuring every business gathering serves a deliberate commercial purpose.',
    exclusionsEs: [
      'No garantizamos alianzas, contratos ni ventas como consecuencia automática del networking.',
      'Los costos de recinto, catering, producción técnica o mobiliario dependen del alcance y se cotizan a medida.',
    ],
    exclusionsEn: [
      'We do not guarantee signed contracts, partnerships, or closed deals as an automatic result of networking.',
      'Venue rental, catering, staging, and AV costs depend on scope and are quoted individually.',
    ],
    complementaryIds: ['traditional-marketing', 'sales-funnels', 'digital-marketing'],
    faqs: [
      {
        qEs: '¿Por qué este servicio muestra evaluación personalizada sin tarifa fija en línea?',
        aEs: 'Porque cada evento varía drásticamente según horas, ciudad, recinto, aforo, producción y nivel de coordinación requerido.',
        qEn: 'Why does this service require a custom evaluation instead of a standard online rate?',
        aEn: 'Because event investment varies significantly by duration, city, venue, capacity, production complexity, and coordination scope.',
      },
    ],
    mangoTipEs:
      'El networking no consiste en coleccionar tarjetas, sino en construir relaciones.',
    mangoTipEn:
      'True networking is not about collecting business cards—it is about building trust and real relationships.',
    mangoImage: assetUrl('/assets/mango/mango-consulting.png'),
    salimaSlotId: 'salima-events-networking',
    questions: [
      {
        id: 'eventType',
        stage: 2,
        type: 'select',
        required: true,
        labelEs: 'Tipo de evento',
        labelEn: 'Type of event',
        options: [
          { value: 'networking', labelEs: 'Encuentro empresarial / Networking B2B', labelEn: 'Executive / B2B Networking' },
          { value: 'congress', labelEs: 'Congreso / Foro / Convención', labelEn: 'Conference / Forum / Convention' },
          { value: 'expo', labelEs: 'Exposición comercial / Stand', labelEn: 'Trade Show / Exhibition' },
          { value: 'corporate_launch', labelEs: 'Lanzamiento o evento privado corporativo', labelEn: 'Corporate Launch / Private Event' },
        ],
      },
      {
        id: 'eventDate',
        stage: 2,
        type: 'text',
        labelEs: 'Fecha y horario tentativo',
        labelEn: 'Tentative date & schedule',
        placeholderEs: 'Ej. Octubre 2027, jornada matutina (4 horas)',
        placeholderEn: 'e.g., October 2027, morning session (4 hours)',
      },
      {
        id: 'eventCityVenue',
        stage: 2,
        type: 'text',
        required: true,
        labelEs: 'Ciudad, lugar o recinto contemplado',
        labelEn: 'City, location, or planned venue',
        placeholderEs: 'Ej. Monterrey, Guadalajara, CDMX, Austin...',
        placeholderEn: 'e.g., Monterrey, Mexico City, Austin, Toronto...',
      },
      {
        id: 'eventModality',
        stage: 2,
        type: 'radio',
        labelEs: 'Modalidad',
        labelEn: 'Event format',
        options: [
          { value: 'in_person', labelEs: 'Presencial', labelEn: 'In-person' },
          { value: 'hybrid', labelEs: 'Híbrido', labelEn: 'Hybrid' },
          { value: 'virtual', labelEs: 'Virtual', labelEn: 'Virtual' },
        ],
      },
      {
        id: 'attendance',
        stage: 3,
        type: 'select',
        required: true,
        labelEs: 'Aforo estimado y perfil de asistentes',
        labelEn: 'Estimated attendance & audience profile',
        options: [
          { value: '1-30', labelEs: '1 a 30 directivos / tomadores de decisión', labelEn: '1 to 30 executives / decision-makers' },
          { value: '31-100', labelEs: '31 a 100 asistentes empresariales', labelEn: '31 to 100 business attendees' },
          { value: '101-300', labelEs: '101 a 300 asistentes', labelEn: '101 to 300 attendees' },
          { value: '300+', labelEs: 'Más de 300 asistentes', labelEn: 'More than 300 attendees' },
        ],
      },
      {
        id: 'coordinationScope',
        stage: 3,
        type: 'multiselect',
        labelEs: 'Alcance requerido de coordinación',
        labelEn: 'Required coordination scope',
        options: [
          { value: 'promotion', labelEs: 'Comunicación y captación de asistentes', labelEn: 'Event promotion & attendee acquisition' },
          { value: 'sponsors', labelEs: 'Activación de patrocinadores', labelEn: 'Sponsor activation' },
          { value: 'production', labelEs: 'Producción y logística integral', labelEn: 'Production & on-site logistics' },
          { value: 'followup', labelEs: 'Seguimiento comercial posterior', labelEn: 'Post-event commercial follow-up' },
        ],
      },
    ],
  },
  {
    id: 'traditional-marketing',
    order: '07',
    nameEs: 'Marketing tradicional y activaciones',
    nameEn: 'Traditional Marketing & Brand Activations',
    specialtyEs: 'Posicionamiento territorial y experiencias presenciales',
    specialtyEn: 'Territorial Positioning & In-Person Experiences',
    headlineEs: 'Tu cliente no vive exclusivamente en internet.',
    headlineEn: 'Your customer does not live exclusively online.',
    descriptionEs:
      'Diseñamos estrategias que aprovechan medios tradicionales, espacios físicos y experiencias presenciales para conectar con las audiencias relevantes de cada empresa.',
    descriptionEn:
      'We craft strategies leveraging traditional media, physical retail environments, and experiential activations to reach your audience where they actually live and buy.',
    problemsSolvedEs: [
      'Marcas con sucursales o cobertura regional que dependen únicamente de anuncios digitales saturados.',
      'Desconexión entre la presencia física del negocio y sus campañas en línea.',
    ],
    problemsSolvedEn: [
      'Brick-and-mortar or regional businesses over-relying on crowded digital ad auctions.',
      'Disjointed customer experience between physical storefronts and online campaigns.',
    ],
    targetAudienceEs: [
      'Negocios con establecimientos físicos.',
      'Marcas de consumo.',
      'Empresas con presencia regional.',
      'Negocios que necesitan generar tráfico hacia sucursales.',
      'Empresas que desean incrementar su reconocimiento.',
      'Organizaciones con públicos que utilizan medios tradicionales.',
      'Empresas interesadas en complementar campañas digitales.',
    ],
    targetAudienceEn: [
      'Businesses with physical retail or service locations.',
      'Consumer-facing brands.',
      'Companies with strong regional territories.',
      'Businesses needing qualified foot traffic to branches.',
      'Brands looking to amplify local awareness and recall.',
      'Organizations reaching audiences active in radio, print, or OOH.',
      'Companies integrating offline activations with digital campaigns.',
    ],
    whenToHireEs: [
      'Tu comprador transita rutas físicas clave, visita puntos de venta o responde a medios locales.',
    ],
    whenToHireEn: [
      'Your target buyer travels key physical corridors, visits retail spaces, or consumes regional media.',
    ],
    solutionsEs: [
      'Radio',
      'Prensa',
      'Publicidad exterior',
      'Activaciones de marca',
      'Promociones',
      'Experiencias comerciales',
      'Publicidad en puntos de venta',
      'Material promocional',
      'Campañas territoriales',
      'Integración de estrategias digitales y tradicionales',
    ],
    solutionsEn: [
      'Radio campaigns',
      'Print & press placements',
      'Out-of-home (OOH) advertising',
      'Brand activations',
      'Promotional campaigns',
      'Experiential commerce',
      'Point-of-sale (POS) branding',
      'Promotional collateral',
      'Territorial campaigns',
      'Omnichannel offline-to-online integration',
    ],
    benefitsEs: [
      'Selección de medios basada en comportamiento real del público y no en modas.',
      'Integración medible con QR, landing pages o seguimiento comercial.',
    ],
    benefitsEn: [
      'Media selection driven by real buyer behavior rather than channel fads.',
      'Measurable bridge to digital via QR codes, landing pages, and tracked follow-up.',
    ],
    differentiatorEs:
      'Conecta con públicos y oportunidades que no necesariamente se encuentran en internet. La elección de los medios responde al comportamiento del público objetivo.',
    differentiatorEn:
      'Connects with audiences beyond digital feeds, selecting physical and traditional media strictly around buyer behavior.',
    exclusionsEs: [
      'La pauta en radio, prensa o espectaculares, impresión de materiales, permisos y personal en campo se cotizan según especificaciones.',
    ],
    exclusionsEn: [
      'Media buys (radio, print, billboards), printing, municipal permits, and field staff are scoped per campaign requirements.',
    ],
    complementaryIds: ['digital-marketing', 'events-networking', 'web-ecommerce'],
    faqs: [
      {
        qEs: '¿Cómo se mide el impacto de una activación o campaña territorial?',
        aEs: 'Integramos mecanismos de trazabilidad como códigos QR dedicados, rutas de aterrizaje específicas, cupones por sucursal y registro de flujo.',
        qEn: 'How do you measure offline brand activations or territorial campaigns?',
        aEn: 'We pair physical touchpoints with dedicated QR links, campaign-specific landing pages, branch-level promo tracking, and foot-traffic logs.',
      },
    ],
    mangoTipEs:
      'No todo se resuelve con una campaña de Facebook. A veces hay que salir de la oficina.',
    mangoTipEn:
      'Not every business problem can be solved with a social ad. Sometimes you have to step outside the office.',
    mangoImage: assetUrl('/assets/mango/mango-cape.png'),
    salimaSlotId: 'salima-traditional-marketing',
    questions: [
      {
        id: 'campaignObjective',
        stage: 2,
        type: 'radio',
        required: true,
        labelEs: 'Objetivo de la campaña o activación',
        labelEn: 'Campaign or activation objective',
        options: [
          { value: 'foot_traffic', labelEs: 'Generar tráfico a sucursales o puntos de venta', labelEn: 'Drive foot traffic to branches or retail' },
          { value: 'brand_recall', labelEs: 'Posicionamiento y visibilidad territorial', labelEn: 'Territorial awareness & brand recall' },
          { value: 'product_launch', labelEs: 'Lanzamiento o activación presencial', labelEn: 'Product launch / live brand activation' },
        ],
      },
      {
        id: 'coverageCity',
        stage: 2,
        type: 'text',
        required: true,
        labelEs: 'Ciudad, zonas y número de ubicaciones',
        labelEn: 'City, coverage zones & number of locations',
        placeholderEs: 'Ej. Zona metropolitana de Guadalajara, 3 sucursales',
        placeholderEn: 'e.g., Greater Monterrey area, 3 retail locations',
      },
      {
        id: 'mediaInterests',
        stage: 2,
        type: 'multiselect',
        required: true,
        labelEs: 'Medios o formatos de interés',
        labelEn: 'Media or activation formats of interest',
        options: [
          { value: 'activations', labelEs: 'Activaciones presenciales / experiencias', labelEn: 'In-person brand activations' },
          { value: 'pos', labelEs: 'Material y publicidad en punto de venta', labelEn: 'Point-of-sale (POS) displays' },
          { value: 'ooh', labelEs: 'Publicidad exterior (espectaculares / parabuses)', labelEn: 'Out-of-home (billboards / transit)' },
          { value: 'radio_press', labelEs: 'Radio y prensa regional', labelEn: 'Regional radio & press' },
        ],
      },
      {
        id: 'duration',
        stage: 3,
        type: 'select',
        labelEs: 'Duración estimada de campaña',
        labelEn: 'Estimated campaign duration',
        options: [
          { value: 'single_weekend', labelEs: 'Activación puntual (1 a 3 días)', labelEn: 'Single activation (1 to 3 days)' },
          { value: '1_month', labelEs: '1 mes', labelEn: '1 month' },
          { value: '3_months+', labelEs: '3 meses o más', labelEn: '3 months or longer' },
        ],
      },
      {
        id: 'fieldNeeds',
        stage: 3,
        type: 'multiselect',
        labelEs: 'Requerimientos operativos y medición',
        labelEn: 'Operational & measurement needs',
        options: [
          { value: 'production_print', labelEs: 'Producción e impresión de materiales', labelEn: 'Print & display production' },
          { value: 'staff', labelEs: 'Personal o edecanes/activadores', labelEn: 'Field staff / brand ambassadors' },
          { value: 'permits', labelEs: 'Gestión de permisos y espacios', labelEn: 'Venue & municipal permits' },
          { value: 'measurement', labelEs: 'Medición híbrida con QR y landing page', labelEn: 'Hybrid tracking via QR & landing page' },
        ],
      },
    ],
  },
];

export function getServiceById(id: ServiceId): ServiceDefinition {
  return SERVICES.find((s) => s.id === id) ?? SERVICES[0];
}
