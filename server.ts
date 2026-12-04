import express from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import {
  calculateQuoteEstimate,
  type QuoteCalculationInput,
  type ServiceId,
} from './src/lib/pricing.ts';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), '.data');
const DB_FILE = path.join(DATA_DIR, 'crm.json');
const SESSION_SECRET = process.env.DIGIVANTEC_SESSION_SECRET || crypto.randomBytes(32).toString('hex');

const VALID_SERVICES: ServiceId[] = [
  'web-ecommerce',
  'sales-funnels',
  'digital-marketing',
  'strategy-consulting',
  'training-teams',
  'events-networking',
  'traditional-marketing',
];

const VALID_LEAD_STATUSES = [
  'Nuevo prospecto',
  'Cotizador iniciado',
  'Cotización solicitada',
  'Prospecto calificado',
  'Cita solicitada',
  'Cita confirmada',
  'Propuesta enviada',
  'Negociación',
  'Cliente',
  'Seguimiento',
] as const;

type LeadStatus = (typeof VALID_LEAD_STATUSES)[number];

interface CrmLead {
  id: string;
  createdAt: string;
  language: 'es' | 'en';
  primaryService: ServiceId;
  complementaryServices: ServiceId[];
  answers: Record<string, string | string[] | boolean>;
  estimateSummary: {
    isCustomQuoteOnly: boolean;
    baseSubtotalMxn: number | null;
    totalWithVatMxn: number | null;
    vatApplied: boolean;
  };
  prospect: {
    fullName: string;
    company: string;
    role: string;
    email: string;
    phone: string;
    city: string;
    country: string;
    budget: string;
    startDate: string;
    decisionMaker: string;
    businessGoal: string;
    readiness: string;
    privacyConsent: boolean;
  };
  meetingRequest?: {
    requestedAt: string;
    preferredDate: string;
    preferredTimeWindow: string;
    notes: string;
  };
  utm: Record<string, string>;
  source: string;
  status: LeadStatus;
}

interface NewsletterSubscriber {
  id: string;
  subscribedAt: string;
  name: string;
  email: string;
  company?: string;
  topics: string[];
  language: 'es' | 'en';
  source: string;
  consent: boolean;
  active: boolean;
}

interface ContactInquiry {
  id: string;
  createdAt: string;
  type: 'contact' | 'event_registration';
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message?: string;
  eventId?: string;
  language: 'es' | 'en';
  privacyConsent: boolean;
}

interface AdminSettings {
  applyVat: boolean;
  vatRate: number;
  whatsappNumber: string;
  contactEmail: string;
  webhookUrl: string;
  emailProvider: 'local' | 'mailchimp_pending' | 'brevo_pending';
  popupsEnabled: boolean;
  newsletterScrollTriggerPercent: number;
  newsletterDwellSeconds: number;
}

interface CrmStore {
  adminPasswordHash: string | null; // scrypt "salt:hash"
  settings: AdminSettings;
  leads: CrmLead[];
  subscribers: NewsletterSubscriber[];
  inquiries: ContactInquiry[];
}

const DEFAULT_STORE: CrmStore = {
  adminPasswordHash: null,
  settings: {
    applyVat: false,
    vatRate: 0.16,
    whatsappNumber: '',
    contactEmail: '',
    webhookUrl: '',
    emailProvider: 'local',
    popupsEnabled: true,
    newsletterScrollTriggerPercent: 60,
    newsletterDwellSeconds: 45,
  },
  leads: [],
  subscribers: [],
  inquiries: [],
};

function loadStore(): CrmStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf-8');
      return structuredClone(DEFAULT_STORE);
    }
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<CrmStore>;
    return {
      adminPasswordHash: parsed.adminPasswordHash ?? null,
      settings: { ...DEFAULT_STORE.settings, ...(parsed.settings || {}) },
      leads: Array.isArray(parsed.leads) ? parsed.leads : [],
      subscribers: Array.isArray(parsed.subscribers) ? parsed.subscribers : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

function saveStore(store: CrmStore): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DB_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DB_FILE);
}

let store = loadStore();

// Simple in-memory sliding-window rate limiter for public form submissions
const rateHits = new Map<string, number[]>();
function isRateLimited(ip: string, limit = 30, windowMs = 60_000): boolean {
  const now = Date.now();
  const hits = (rateHits.get(ip) || []).filter((ts) => now - ts < windowMs);
  hits.push(now);
  rateHits.set(ip, hits);
  return hits.length > limit;
}

function cleanStr(val: unknown, maxLen = 400): string {
  if (typeof val !== 'string') return '';
  return val.replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

function verifyPassword(password: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  const actual = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function signToken(payload: Record<string, unknown>): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  return `${data}.${sig}`;
}

function verifyToken(token: string): Record<string, unknown> | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [data, sig] = parts;
  const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(data).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const decoded = JSON.parse(Buffer.from(data, 'base64url').toString('utf-8')) as Record<string, unknown>;
    if (typeof decoded.exp === 'number' && Date.now() > decoded.exp) return null;
    return decoded;
  } catch {
    return null;
  }
}

function isSafeWebhookUrl(rawUrl: string): boolean {
  if (!rawUrl) return true;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '0.0.0.0' ||
      host === '::1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function csvSafeCell(val: unknown): string {
  let s = String(val ?? '').replace(/"/g, '""');
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  return `"${s}"`;
}

function requireAdminAuth(
  req: express.Request,
  res: express.Response,
  next: express.NextFunction
) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7).trim() : '';
  const payload = token ? verifyToken(token) : null;
  if (!payload || payload.role !== 'admin') {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '256kb' }));

  // Health endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  // Public non-sensitive site configuration (never exposes raw tariff list)
  app.get('/api/config/public', (_req, res) => {
    res.json({
      whatsappNumber: store.settings.whatsappNumber,
      contactEmail: store.settings.contactEmail,
      applyVat: store.settings.applyVat,
      vatRatePercent: Math.round(store.settings.vatRate * 100),
      popupsEnabled: store.settings.popupsEnabled,
      newsletterScrollTriggerPercent: store.settings.newsletterScrollTriggerPercent,
      newsletterDwellSeconds: store.settings.newsletterDwellSeconds,
    });
  });

  // Server-side Quote Estimate calculation (Stage 4)
  app.post('/api/quotes/estimate', (req, res) => {
    const body = req.body as Partial<QuoteCalculationInput>;
    if (!body?.primaryService || !VALID_SERVICES.includes(body.primaryService)) {
      res.status(400).json({ error: 'Invalid primary service' });
      return;
    }
    const comp = Array.isArray(body.complementaryServices)
      ? body.complementaryServices.filter((s): s is ServiceId => VALID_SERVICES.includes(s))
      : [];
    const answers =
      body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
        ? body.answers
        : {};

    const estimate = calculateQuoteEstimate({
      primaryService: body.primaryService,
      complementaryServices: comp,
      answers,
      taxConfig: {
        applyVat: store.settings.applyVat,
        vatRate: store.settings.vatRate,
      },
    });
    res.json({ estimate });
  });

  // Submit Quote & Lead (Stage 5)
  app.post('/api/quotes/submit', (req, res) => {
    if (isRateLimited(req.ip || 'unknown')) {
      res.status(429).json({ error: 'Too many requests' });
      return;
    }
    const body = req.body || {};
    const primaryService = body.primaryService as ServiceId;
    if (!VALID_SERVICES.includes(primaryService)) {
      res.status(400).json({ error: 'Invalid primary service' });
      return;
    }

    const p = body.prospect || {};
    const fullName = cleanStr(p.fullName, 120);
    const company = cleanStr(p.company, 120);
    const role = cleanStr(p.role, 120);
    const email = cleanStr(p.email, 160).toLowerCase();
    const phone = cleanStr(p.phone, 40);
    const city = cleanStr(p.city, 80);
    const country = cleanStr(p.country, 80);
    const budget = cleanStr(p.budget, 80);
    const startDate = cleanStr(p.startDate, 60);
    const decisionMaker = cleanStr(p.decisionMaker, 120);
    const businessGoal = cleanStr(p.businessGoal, 500);
    const readiness = cleanStr(p.readiness, 120);
    const privacyConsent = p.privacyConsent === true;

    if (!fullName || !company || !isValidEmail(email) || !phone || !privacyConsent) {
      res.status(400).json({ error: 'Missing required prospect fields or privacy consent' });
      return;
    }

    const comp = Array.isArray(body.complementaryServices)
      ? body.complementaryServices.filter((s: ServiceId) => VALID_SERVICES.includes(s))
      : [];
    const answers =
      body.answers && typeof body.answers === 'object' && !Array.isArray(body.answers)
        ? body.answers
        : {};

    const estimate = calculateQuoteEstimate({
      primaryService,
      complementaryServices: comp,
      answers,
      taxConfig: {
        applyVat: store.settings.applyVat,
        vatRate: store.settings.vatRate,
      },
    });

    const utm: Record<string, string> = {};
    if (body.utm && typeof body.utm === 'object') {
      for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']) {
        const val = cleanStr(body.utm[k], 120);
        if (val) utm[k] = val;
      }
    }

    const lead: CrmLead = {
      id: `lead_${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      language: body.language === 'en' ? 'en' : 'es',
      primaryService,
      complementaryServices: comp,
      answers,
      estimateSummary: {
        isCustomQuoteOnly: estimate.isCustomQuoteOnly,
        baseSubtotalMxn: estimate.baseSubtotalMxn,
        totalWithVatMxn: estimate.totalWithVatMxn,
        vatApplied: estimate.vatApplied,
      },
      prospect: {
        fullName,
        company,
        role,
        email,
        phone,
        city,
        country,
        budget,
        startDate,
        decisionMaker,
        businessGoal,
        readiness,
        privacyConsent,
      },
      utm,
      source: cleanStr(body.source, 120) || 'web_quoter',
      status: 'Cotización solicitada',
    };

    store.leads.unshift(lead);
    saveStore(store);

    res.status(201).json({
      leadId: lead.id,
      estimate,
      status: lead.status,
      webhookConfigured: Boolean(store.settings.webhookUrl),
    });
  });

  // Request commercial meeting after estimate (Stage 6)
  app.post('/api/quotes/meeting', (req, res) => {
    const body = req.body || {};
    const leadId = cleanStr(body.leadId, 60);
    const preferredDate = cleanStr(body.preferredDate, 40);
    const preferredTimeWindow = cleanStr(body.preferredTimeWindow, 60);
    const notes = cleanStr(body.notes, 400);

    if (!leadId || !preferredDate || !preferredTimeWindow) {
      res.status(400).json({ error: 'Lead ID, preferred date, and time window are required' });
      return;
    }

    const lead = store.leads.find((l) => l.id === leadId);
    if (!lead) {
      res.status(404).json({ error: 'Quote request not found' });
      return;
    }

    lead.meetingRequest = {
      requestedAt: new Date().toISOString(),
      preferredDate,
      preferredTimeWindow,
      notes,
    };
    lead.status = 'Cita solicitada';
    saveStore(store);

    res.json({
      ok: true,
      leadId: lead.id,
      status: lead.status,
      meetingRequest: lead.meetingRequest,
    });
  });

  // DIGI INSIGHTS Newsletter subscription
  app.post('/api/newsletter/subscribe', (req, res) => {
    if (isRateLimited(req.ip || 'unknown')) {
      res.status(429).json({ error: 'Too many requests' });
      return;
    }
    const body = req.body || {};
    const name = cleanStr(body.name, 120);
    const email = cleanStr(body.email, 160).toLowerCase();
    const company = cleanStr(body.company, 120);
    const topics = Array.isArray(body.topics)
      ? body.topics.map((t: unknown) => cleanStr(t, 60)).filter(Boolean)
      : [];
    const language = body.language === 'en' ? 'en' : 'es';
    const source = cleanStr(body.source, 80) || 'site_form';
    const consent = body.consent === true;

    if (!name || !isValidEmail(email) || !consent) {
      res.status(400).json({ error: 'Name, valid email, and explicit consent are required' });
      return;
    }

    const existing = store.subscribers.find((s) => s.email === email && s.active);
    if (existing) {
      res.json({
        ok: true,
        alreadySubscribed: true,
        subscriberId: existing.id,
      });
      return;
    }

    const sub: NewsletterSubscriber = {
      id: `sub_${crypto.randomUUID().slice(0, 8)}`,
      subscribedAt: new Date().toISOString(),
      name,
      email,
      company: company || undefined,
      topics,
      language,
      source,
      consent,
      active: true,
    };
    store.subscribers.unshift(sub);
    saveStore(store);

    res.status(201).json({
      ok: true,
      alreadySubscribed: false,
      subscriberId: sub.id,
      providerMode: store.settings.emailProvider,
    });
  });

  app.post('/api/newsletter/unsubscribe', (req, res) => {
    const email = cleanStr(req.body?.email, 160).toLowerCase();
    if (!isValidEmail(email)) {
      res.status(400).json({ error: 'Valid email required' });
      return;
    }
    const existing = store.subscribers.find((s) => s.email === email && s.active);
    if (existing) {
      existing.active = false;
      saveStore(store);
    }
    res.json({ ok: true });
  });

  // Contact and Event registration
  app.post('/api/contact', (req, res) => {
    if (isRateLimited(req.ip || 'unknown')) {
      res.status(429).json({ error: 'Too many requests' });
      return;
    }
    const body = req.body || {};
    const type = body.type === 'event_registration' ? body.type : 'contact';
    const name = cleanStr(body.name, 120);
    const email = cleanStr(body.email, 160).toLowerCase();
    const company = cleanStr(body.company, 120);
    const phone = cleanStr(body.phone, 40);
    const message = cleanStr(body.message, 1000);
    const eventId = cleanStr(body.eventId, 80);
    const privacyConsent = body.privacyConsent === true;

    if (!name || !isValidEmail(email) || !privacyConsent) {
      res.status(400).json({ error: 'Name, valid email, and privacy consent are required' });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `inq_${crypto.randomUUID().slice(0, 8)}`,
      createdAt: new Date().toISOString(),
      type,
      name,
      email,
      company: company || undefined,
      phone: phone || undefined,
      message: message || undefined,
      eventId: eventId || undefined,
      language: body.language === 'en' ? 'en' : 'es',
      privacyConsent,
    };
    store.inquiries.unshift(inquiry);
    saveStore(store);
    res.status(201).json({ ok: true, id: inquiry.id });
  });

  // Admin auth status & first-run claim or login
  app.get('/api/admin/auth-status', (_req, res) => {
    const envPasscode = (process.env.DIGIVANTEC_ADMIN_PASSCODE || '').trim();
    const configured = Boolean(envPasscode) || Boolean(store.adminPasswordHash);
    res.json({
      needsInitialClaim: !configured,
      envOverrideActive: Boolean(envPasscode),
    });
  });

  app.post('/api/admin/bootstrap', (req, res) => {
    const envPasscode = (process.env.DIGIVANTEC_ADMIN_PASSCODE || '').trim();
    if (envPasscode || store.adminPasswordHash) {
      res.status(403).json({ error: 'Admin password already configured' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 8) {
      res.status(400).json({ error: 'Password must be at least 8 characters' });
      return;
    }
    store.adminPasswordHash = hashPassword(password);
    saveStore(store);
    const token = signToken({ role: 'admin', exp: Date.now() + 1000 * 60 * 60 * 8 });
    res.json({ token });
  });

  app.post('/api/admin/login', (req, res) => {
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const envPasscode = (process.env.DIGIVANTEC_ADMIN_PASSCODE || '').trim();
    let valid = false;
    if (envPasscode) {
      const a = Buffer.from(password);
      const b = Buffer.from(envPasscode);
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (store.adminPasswordHash) {
      valid = verifyPassword(password, store.adminPasswordHash);
    }
    if (!valid) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }
    const token = signToken({ role: 'admin', exp: Date.now() + 1000 * 60 * 60 * 8 });
    res.json({ token });
  });

  app.get('/api/admin/overview', requireAdminAuth, (_req, res) => {
    res.json({
      settings: store.settings,
      leads: store.leads,
      subscribers: store.subscribers,
      inquiries: store.inquiries,
    });
  });

  app.patch('/api/admin/leads/:id', requireAdminAuth, (req, res) => {
    const lead = store.leads.find((l) => l.id === req.params.id);
    if (!lead) {
      res.status(404).json({ error: 'Lead not found' });
      return;
    }
    const nextStatus = req.body?.status as LeadStatus;
    if (!VALID_LEAD_STATUSES.includes(nextStatus)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }
    lead.status = nextStatus;
    saveStore(store);
    res.json({ ok: true, lead });
  });

  app.get('/api/admin/leads.csv', requireAdminAuth, (_req, res) => {
    const headers = [
      'ID',
      'Fecha',
      'Idioma',
      'Servicio principal',
      'Complementarios',
      'Estimacion MXN',
      'Nombre',
      'Empresa',
      'Cargo',
      'Email',
      'Telefono',
      'Ciudad',
      'Pais',
      'Presupuesto',
      'Estado',
      'Origen',
    ];
    const rows = store.leads.map((l) => [
      l.id,
      l.createdAt,
      l.language,
      l.primaryService,
      l.complementaryServices.join('; '),
      l.estimateSummary.isCustomQuoteOnly ? 'A cotizar' : l.estimateSummary.totalWithVatMxn ?? '',
      l.prospect.fullName,
      l.prospect.company,
      l.prospect.role,
      l.prospect.email,
      l.prospect.phone,
      l.prospect.city,
      l.prospect.country,
      l.prospect.budget,
      l.status,
      l.source,
    ]);
    const csv = [headers, ...rows].map((row) => row.map(csvSafeCell).join(',')).join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="digivantec-leads.csv"');
    res.send(csv);
  });

  app.put('/api/admin/settings', requireAdminAuth, (req, res) => {
    const b = req.body || {};
    const nextWebhook = cleanStr(b.webhookUrl ?? store.settings.webhookUrl, 300);
    if (nextWebhook && !isSafeWebhookUrl(nextWebhook)) {
      res.status(400).json({ error: 'Webhook URL must be a valid public HTTPS endpoint' });
      return;
    }
    store.settings = {
      applyVat: Boolean(b.applyVat),
      vatRate: typeof b.vatRate === 'number' && b.vatRate >= 0 && b.vatRate <= 0.3 ? b.vatRate : store.settings.vatRate,
      whatsappNumber: cleanStr(b.whatsappNumber ?? store.settings.whatsappNumber, 30),
      contactEmail: cleanStr(b.contactEmail ?? store.settings.contactEmail, 160),
      webhookUrl: nextWebhook,
      emailProvider:
        b.emailProvider === 'mailchimp_pending' || b.emailProvider === 'brevo_pending'
          ? b.emailProvider
          : 'local',
      popupsEnabled: b.popupsEnabled !== false,
      newsletterScrollTriggerPercent: Number(b.newsletterScrollTriggerPercent) || 60,
      newsletterDwellSeconds: Number(b.newsletterDwellSeconds) || 45,
    };
    saveStore(store);
    res.json({ ok: true, settings: store.settings });
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`DIGIVANTEC server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
