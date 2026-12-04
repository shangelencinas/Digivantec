export type Language = 'es' | 'en';

export type ServiceId =
  | 'web-ecommerce'
  | 'sales-funnels'
  | 'digital-marketing'
  | 'strategy-consulting'
  | 'training-teams'
  | 'events-networking'
  | 'traditional-marketing';

export type QuoteTierId =
  | 'informative_web'
  | 'ecommerce'
  | 'web_maintenance'
  | 'sales_funnels'
  | 'digital_marketing'
  | 'google_ads_setup'
  | 'google_ads_management'
  | 'strategic_diagnostic'
  | 'corporate_training'
  | 'team_integration'
  | 'events_networking'
  | 'traditional_marketing';

export interface TariffItem {
  id: QuoteTierId;
  serviceId: ServiceId;
  labelEs: string;
  labelEn: string;
  basePriceMxn: number | null; // null => "A cotizar" / custom quote
  modalityEs: string;
  modalityEn: string;
  scopeNotesEs?: string;
  scopeNotesEn?: string;
}

/**
 * Authorized MXN base pricing table (Section 15).
 * Strictly internal to the Quote Engine; NEVER rendered outside Stage 4 of the quote flow.
 */
export const AUTHORIZED_TARIFFS: Record<QuoteTierId, TariffItem> = {
  informative_web: {
    id: 'informative_web',
    serviceId: 'web-ecommerce',
    labelEs: 'Sitio web informativo',
    labelEn: 'Informational Website',
    basePriceMxn: 15900,
    modalityEs: 'Por proyecto',
    modalityEn: 'Per project',
  },
  ecommerce: {
    id: 'ecommerce',
    serviceId: 'web-ecommerce',
    labelEs: 'Ecommerce',
    labelEn: 'Ecommerce Platform',
    basePriceMxn: 30800,
    modalityEs: 'Por proyecto',
    modalityEn: 'Per project',
  },
  web_maintenance: {
    id: 'web_maintenance',
    serviceId: 'web-ecommerce',
    labelEs: 'Mantenimiento web',
    labelEn: 'Web Maintenance',
    basePriceMxn: 3800,
    modalityEs: 'Anual',
    modalityEn: 'Annual',
  },
  sales_funnels: {
    id: 'sales_funnels',
    serviceId: 'sales-funnels',
    labelEs: 'Embudos de ventas',
    labelEn: 'Sales Funnels & Automation',
    basePriceMxn: 18900,
    modalityEs: 'Implementación',
    modalityEn: 'Implementation',
  },
  digital_marketing: {
    id: 'digital_marketing',
    serviceId: 'digital-marketing',
    labelEs: 'Marketing digital',
    labelEn: 'Digital Marketing',
    basePriceMxn: 9900,
    modalityEs: 'Mensual',
    modalityEn: 'Monthly',
  },
  google_ads_setup: {
    id: 'google_ads_setup',
    serviceId: 'digital-marketing',
    labelEs: 'Configuración Google Ads',
    labelEn: 'Google Ads Setup',
    basePriceMxn: 8000,
    modalityEs: 'Configuración inicial',
    modalityEn: 'Initial setup',
  },
  google_ads_management: {
    id: 'google_ads_management',
    serviceId: 'digital-marketing',
    labelEs: 'Gestión Google Ads',
    labelEn: 'Google Ads Management',
    basePriceMxn: 6000,
    modalityEs: 'Mensual, configurable',
    modalityEn: 'Monthly, configurable',
  },
  strategic_diagnostic: {
    id: 'strategic_diagnostic',
    serviceId: 'strategy-consulting',
    labelEs: 'Diagnóstico estratégico',
    labelEn: 'Strategic Diagnostic',
    basePriceMxn: 2900,
    modalityEs: 'Sesión',
    modalityEn: 'Session',
  },
  corporate_training: {
    id: 'corporate_training',
    serviceId: 'training-teams',
    labelEs: 'Capacitación empresarial',
    labelEn: 'Corporate Training',
    basePriceMxn: 8900,
    modalityEs: '4 horas, de 1 a 4 personas',
    modalityEn: '4 hours, 1 to 4 participants',
  },
  team_integration: {
    id: 'team_integration',
    serviceId: 'training-teams',
    labelEs: 'Integración de equipos de marketing',
    labelEn: 'Marketing Team Integration',
    basePriceMxn: 15900,
    modalityEs: 'De 1 a 4 personas',
    modalityEn: '1 to 4 participants',
  },
  events_networking: {
    id: 'events_networking',
    serviceId: 'events-networking',
    labelEs: 'Eventos y networking',
    labelEn: 'Corporate Events & Networking',
    basePriceMxn: null,
    modalityEs: 'Según horas, lugar, alcance y aforo',
    modalityEn: 'Based on hours, venue, scope & attendance',
  },
  traditional_marketing: {
    id: 'traditional_marketing',
    serviceId: 'traditional-marketing',
    labelEs: 'Marketing tradicional y activaciones',
    labelEn: 'Traditional Marketing & Brand Activations',
    basePriceMxn: null,
    modalityEs: 'Según requerimientos',
    modalityEn: 'Based on campaign requirements',
  },
};

export interface TaxConfig {
  applyVat: boolean;
  vatRate: number; // e.g., 0.16 for 16% IVA in Mexico
}

export interface QuoteCalculationInput {
  primaryService: ServiceId;
  complementaryServices?: ServiceId[];
  answers: Record<string, string | string[] | boolean>;
  taxConfig?: TaxConfig;
}

export interface QuoteEstimateLine {
  tariffId: QuoteTierId;
  labelEs: string;
  labelEn: string;
  modalityEs: string;
  modalityEn: string;
  amountMxn: number | null; // null if custom evaluation required
  requiresCustomEvaluation: boolean;
}

export interface QuoteCalculationResult {
  primaryService: ServiceId;
  isCustomQuoteOnly: boolean;
  hasPendingEvaluationItems: boolean;
  lines: QuoteEstimateLine[];
  baseSubtotalMxn: number | null;
  vatAmountMxn: number | null;
  totalWithVatMxn: number | null;
  vatApplied: boolean;
  vatRatePercent: number;
  includedItemsEs: string[];
  includedItemsEn: string[];
  pendingEvaluationEs: string[];
  pendingEvaluationEn: string[];
  externalCostsEs: string[];
  externalCostsEn: string[];
  overlapNoteEs?: string;
  overlapNoteEn?: string;
}

function addLine(
  lines: QuoteEstimateLine[],
  tariffId: QuoteTierId,
  forceCustom = false
) {
  if (lines.some((l) => l.tariffId === tariffId)) return;
  const t = AUTHORIZED_TARIFFS[tariffId];
  lines.push({
    tariffId,
    labelEs: t.labelEs,
    labelEn: t.labelEn,
    modalityEs: t.modalityEs,
    modalityEn: t.modalityEn,
    amountMxn: forceCustom ? null : t.basePriceMxn,
    requiresCustomEvaluation: forceCustom || t.basePriceMxn === null,
  });
}

function asStr(val: string | string[] | boolean | undefined): string {
  if (typeof val === 'string') return val;
  if (Array.isArray(val)) return val.join(', ');
  return '';
}

function asArray(val: string | string[] | boolean | undefined): string[] {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.trim()) return [val.trim()];
  return [];
}

/**
 * Pure deterministic server-compatible quote estimation logic.
 * Never invents fees, discounts, or multipliers; never inflates base price using declared budget.
 */
export function calculateQuoteEstimate(input: QuoteCalculationInput): QuoteCalculationResult {
  const { primaryService, complementaryServices = [], answers, taxConfig } = input;
  const lines: QuoteEstimateLine[] = [];
  const includedItemsEs: string[] = [];
  const includedItemsEn: string[] = [];
  const pendingEvaluationEs: string[] = [];
  const pendingEvaluationEn: string[] = [];
  const externalCostsEs: string[] = [];
  const externalCostsEn: string[] = [];
  let overlapNoteEs: string | undefined;
  let overlapNoteEn: string | undefined;

  const evalService = (svc: ServiceId, isPrimary: boolean) => {
    switch (svc) {
      case 'web-ecommerce': {
        const siteType = asStr(answers.siteType);
        const needsMaintenance = answers.needsMaintenance === true || asStr(answers.needsMaintenance) === 'yes';
        if (siteType === 'ecommerce') {
          addLine(lines, 'ecommerce');
          includedItemsEs.push('Arquitectura ecommerce base, catálogo inicial, pasarela de pago estándar y analítica');
          includedItemsEn.push('Core ecommerce architecture, initial catalog setup, standard payment gateway & analytics');
        } else {
          addLine(lines, 'informative_web');
          includedItemsEs.push('Diseño UX/UI base, estructura corporativa responsiva, SEO técnico inicial y analítica');
          includedItemsEn.push('Base UX/UI design, responsive corporate structure, initial technical SEO & analytics');
        }
        if (needsMaintenance) {
          addLine(lines, 'web_maintenance');
          includedItemsEs.push('Respaldos periódicos, actualizaciones de seguridad y soporte preventivo anual');
          includedItemsEn.push('Scheduled backups, security updates, and annual preventive maintenance');
        }
        const pageCount = asStr(answers.pageCount);
        const productCount = asStr(answers.productCount);
        const languages = asStr(answers.webLanguages);
        const integrations = asArray(answers.integrations);
        if (
          pageCount === '10+' ||
          productCount === '50+' ||
          languages === 'bilingual' ||
          integrations.length > 0 ||
          asStr(answers.specialFeatures).trim().length > 0
        ) {
          pendingEvaluationEs.push('Extensión de páginas/productos, integraciones a medida o arquitectura multilingüe');
          pendingEvaluationEn.push('Additional pages/SKUs, custom integrations, or multilingual architecture');
        }
        if (asStr(answers.contentReady) === 'no') {
          pendingEvaluationEs.push('Producción fotográfica o redacción de contenidos comerciales');
          pendingEvaluationEn.push('Commercial photography or copywriting production');
        }
        externalCostsEs.push('Dominio, hospedaje web, licencias de plugins premium y comisiones de pasarela de pago');
        externalCostsEn.push('Domain registration, web hosting, premium plugin licenses, and payment gateway fees');
        break;
      }

      case 'sales-funnels': {
        addLine(lines, 'sales_funnels');
        includedItemsEs.push('Diseño del embudo comercial, flujo de calificación de prospectos y protocolo de seguimiento');
        includedItemsEn.push('Commercial funnel architecture, lead qualification flow, and follow-up protocol');
        const crm = asStr(answers.existingCrm);
        const automations = asArray(answers.requiredAutomations);
        const salesReps = asStr(answers.salesReps);
        if (crm === 'none' || automations.length > 1 || salesReps === '5+') {
          pendingEvaluationEs.push('Implementación avanzada de CRM, múltiples usuarios comerciales o flujos multicanal');
          pendingEvaluationEn.push('Advanced CRM deployment, multi-rep permissions, or complex omnichannel workflows');
        }
        externalCostsEs.push('Licencias de CRM, plataforma de email marketing o API oficial de WhatsApp Business');
        externalCostsEn.push('CRM software licenses, email marketing platform, or official WhatsApp Business API fees');
        break;
      }

      case 'digital-marketing': {
        const platforms = asArray(answers.platforms);
        const hasGoogleAds = platforms.includes('google_ads');
        const hasOtherPlatforms = platforms.some((p) => p !== 'google_ads');
        const wantsGeneralMgmt =
          isPrimary ? (hasOtherPlatforms || platforms.length === 0) : true;

        if (wantsGeneralMgmt) {
          addLine(lines, 'digital_marketing');
          includedItemsEs.push('Estrategia digital mensual, optimización de campañas y tablero de medición comercial');
          includedItemsEn.push('Monthly digital strategy, campaign optimization, and commercial performance reporting');
        }

        if (hasGoogleAds) {
          addLine(lines, 'google_ads_setup');
          if (!wantsGeneralMgmt) {
            addLine(lines, 'google_ads_management');
            includedItemsEs.push('Configuración inicial de cuenta y gestión mensual dedicada de Google Ads');
            includedItemsEn.push('Initial Google Ads account configuration and dedicated monthly management');
          } else {
            // Avoid double-charging general digital marketing management and standalone Google Ads management
            overlapNoteEs =
              'No se duplica la tarifa de gestión mensual de Google Ads porque la gestión general de Marketing Digital ya contempla la administración estratégica; se incluye únicamente la configuración inicial de Google Ads si aplica.';
            overlapNoteEn =
              'Monthly Google Ads management fee is not double-counted when paired with general Digital Marketing management; only initial Google Ads configuration is itemized where applicable.';
            pendingEvaluationEs.push('Alcance combinado de pauta entre Meta/TikTok/SEO y Google Ads para evitar superposiciones');
            pendingEvaluationEn.push('Combined channel scope across Meta/TikTok/SEO and Google Ads to prevent fee overlap');
          }
        }

        if (asStr(answers.contentProduction) === 'full') {
          pendingEvaluationEs.push('Producción audiovisual, fotografía o diseño de piezas publicitarias');
          pendingEvaluationEn.push('Audiovisual production, photography, or ad creative design');
        }
        externalCostsEs.push('Inversión directa en pauta publicitaria (pagada directamente a Google, Meta o TikTok)');
        externalCostsEn.push('Direct media ad spend (paid directly to Google, Meta, or TikTok)');
        break;
      }

      case 'strategy-consulting': {
        addLine(lines, 'strategic_diagnostic');
        includedItemsEs.push('Sesión inicial de diagnóstico estratégico, revisión de recursos y priorización de acciones');
        includedItemsEn.push('Initial strategic diagnostic session, resource review, and action prioritization');
        const supportType = asStr(answers.supportType);
        if (supportType === 'ongoing' || supportType === 'growth_plan') {
          pendingEvaluationEs.push('Acompañamiento consultivo continuo o desarrollo de plan de crecimiento integral');
          pendingEvaluationEn.push('Ongoing advisory retainer or comprehensive growth roadmap development');
        }
        externalCostsEs.push('Herramientas o implementaciones posteriores ejecutadas con su equipo interno, DIGIVANTEC o terceros');
        externalCostsEn.push('Subsequent tools or implementations executed by your internal team, DIGIVANTEC, or third parties');
        break;
      }

      case 'training-teams': {
        const trainingKind = asStr(answers.trainingType);
        const participants = asStr(answers.participants);
        const hours = asStr(answers.trainingHours);
        const exceedsBaseParticipants = participants === '5-10' || participants === '11+';
        const exceedsBaseHours = hours === '8h' || hours === 'custom';

        if (trainingKind === 'team_integration') {
          addLine(lines, 'team_integration', exceedsBaseParticipants);
          if (exceedsBaseParticipants) {
            pendingEvaluationEs.push('Integración de departamento de marketing para más de 4 participantes (requiere evaluación)');
            pendingEvaluationEn.push('Marketing team integration for more than 4 participants (requires custom evaluation)');
          } else {
            includedItemsEs.push('Evaluación de capacidades, definición de perfiles, procesos y protocolos operativos (1 a 4 personas)');
            includedItemsEn.push('Capability audit, role definition, workflows, and operating protocols (1 to 4 people)');
          }
        } else if (trainingKind === 'both') {
          addLine(lines, 'corporate_training', exceedsBaseParticipants || exceedsBaseHours);
          addLine(lines, 'team_integration', exceedsBaseParticipants);
          if (exceedsBaseParticipants || exceedsBaseHours) {
            pendingEvaluationEs.push('Programa combinado superior a 4 personas o mayor a 4 horas de capacitación');
            pendingEvaluationEn.push('Combined program exceeding 4 participants or 4 training hours');
          } else {
            includedItemsEs.push('Capacitación práctica (4 horas) e integración de estructura interna (1 a 4 personas)');
            includedItemsEn.push('Hands-on corporate training (4 hours) and internal team integration (1 to 4 people)');
          }
        } else {
          addLine(lines, 'corporate_training', exceedsBaseParticipants || exceedsBaseHours);
          if (exceedsBaseParticipants || exceedsBaseHours) {
            pendingEvaluationEs.push('Capacitación para grupos mayores a 4 personas o duración superior a 4 horas');
            pendingEvaluationEn.push('Training for groups larger than 4 people or exceeding 4 hours');
          } else {
            includedItemsEs.push('Taller de capacitación empresarial de 4 horas para grupo de 1 a 4 personas');
            includedItemsEn.push('4-hour corporate training workshop for 1 to 4 participants');
          }
        }
        externalCostsEs.push('Viáticos o renta de sede externa en caso de requerir sesión presencial fuera de área metropolitana');
        externalCostsEn.push('Travel expenses or external venue rental if an in-person session requires off-site hosting');
        break;
      }

      case 'events-networking': {
        addLine(lines, 'events_networking', true);
        pendingEvaluationEs.push('Cotización a medida según horas, ciudad, recinto, aforo, producción y alcance de coordinación');
        pendingEvaluationEn.push('Custom evaluation based on event hours, city, venue, attendance, production & coordination scope');
        externalCostsEs.push('Renta de recinto, mobiliario, audiovisual, catering y materiales impresos');
        externalCostsEn.push('Venue rental, staging, audiovisual equipment, catering, and printed collateral');
        break;
      }

      case 'traditional-marketing': {
        addLine(lines, 'traditional_marketing', true);
        pendingEvaluationEs.push('Cotización a medida según medios, cobertura territorial, número de ubicaciones, permisos y duración');
        pendingEvaluationEn.push('Custom evaluation based on media channels, regional coverage, locations, permits & duration');
        externalCostsEs.push('Pauta en radio/prensa/exteriores, impresión de materiales, permisos municipales y activadores en campo');
        externalCostsEn.push('Radio/print/OOH media buys, print production, municipal permits, and field staff');
        break;
      }
    }
  };

  evalService(primaryService, true);
  for (const comp of complementaryServices) {
    if (comp !== primaryService) {
      evalService(comp, false);
    }
  }

  const numericLines = lines.filter((l) => l.amountMxn !== null);
  const hasPendingEvaluationItems = lines.some((l) => l.requiresCustomEvaluation) || pendingEvaluationEs.length > 0;
  const isCustomQuoteOnly = numericLines.length === 0;

  const baseSubtotalMxn = isCustomQuoteOnly
    ? null
    : numericLines.reduce((sum, l) => sum + (l.amountMxn ?? 0), 0);

  const applyVat = taxConfig?.applyVat ?? false;
  const vatRate = taxConfig?.vatRate ?? 0.16;
  const vatRatePercent = Math.round(vatRate * 100);

  const vatAmountMxn =
    baseSubtotalMxn !== null && applyVat ? Math.round(baseSubtotalMxn * vatRate) : null;
  const totalWithVatMxn =
    baseSubtotalMxn !== null
      ? baseSubtotalMxn + (vatAmountMxn ?? 0)
      : null;

  return {
    primaryService,
    isCustomQuoteOnly,
    hasPendingEvaluationItems,
    lines,
    baseSubtotalMxn,
    vatAmountMxn,
    totalWithVatMxn,
    vatApplied: applyVat,
    vatRatePercent,
    includedItemsEs: Array.from(new Set(includedItemsEs)),
    includedItemsEn: Array.from(new Set(includedItemsEn)),
    pendingEvaluationEs: Array.from(new Set(pendingEvaluationEs)),
    pendingEvaluationEn: Array.from(new Set(pendingEvaluationEn)),
    externalCostsEs: Array.from(new Set(externalCostsEs)),
    externalCostsEn: Array.from(new Set(externalCostsEn)),
    overlapNoteEs,
    overlapNoteEn,
  };
}

export function formatMxn(amount: number): string {
  return `$${amount.toLocaleString('en-US')} MXN`;
}
