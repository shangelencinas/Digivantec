import React, { useState } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { assetUrl } from '../lib/assets';

const INTEREST_TOPICS = [
  { id: 'Marketing', labelEs: 'Marketing', labelEn: 'Marketing' },
  { id: 'Ventas', labelEs: 'Ventas', labelEn: 'Sales' },
  { id: 'Estrategia empresarial', labelEs: 'Estrategia', labelEn: 'Strategy' },
  { id: 'Inteligencia artificial', labelEs: 'IA aplicada', labelEn: 'Applied AI' },
  { id: 'Ecommerce', labelEs: 'Ecommerce', labelEn: 'Ecommerce' },
  { id: 'Eventos', labelEs: 'Eventos y networking', labelEn: 'Events & Networking' },
];

export const NewsletterForm: React.FC<{
  source?: string;
  compact?: boolean;
  onSuccess?: () => void;
}> = ({ source = 'section', compact = false, onSuccess }) => {
  const { lang, config, navigate, markNewsletterSubscribed, trackEvent } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [preferredLang, setPreferredLang] = useState<'es' | 'en'>(lang);
  const [topics, setTopics] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{ ok: boolean; duplicate: boolean; waUrl: string } | null>(null);

  const toggleTopic = (id: string) => {
    setTopics((prev) => (prev.includes(id) ? prev.filter((t) => t !== id) : [...prev, id]));
  };

  const buildWhatsAppUrl = () => {
    const cleanPhone = config.whatsappNumber.replace(/[^\d]/g, '');
    const lines =
      preferredLang === 'en'
        ? [
            'Hello DIGIVANTEC, I would like to subscribe to DIGI INSIGHTS:',
            `• Name: ${name.trim()}`,
            `• Email: ${email.trim()}`,
            company.trim() ? `• Company: ${company.trim()}` : '',
            '• Preferred language: English',
            topics.length > 0 ? `• Topics of interest: ${topics.join(', ')}` : '',
          ]
        : [
            'Hola DIGIVANTEC, quiero suscribirme a DIGI INSIGHTS:',
            `• Nombre: ${name.trim()}`,
            `• Correo: ${email.trim()}`,
            company.trim() ? `• Empresa: ${company.trim()}` : '',
            '• Idioma preferido: Español',
            topics.length > 0 ? `• Temas de interés: ${topics.join(', ')}` : '',
          ];
    const text = encodeURIComponent(lines.filter(Boolean).join('\n'));
    return cleanPhone ? `https://wa.me/${cleanPhone}?text=${text}` : `https://wa.me/?text=${text}`;
  };

  const openWhatsAppLink = (url: string) => {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError(
        lang === 'en'
          ? 'Please enter your name and a valid email address.'
          : 'Por favor ingresa tu nombre y un correo electrónico válido.'
      );
      return;
    }
    if (!consent) {
      setError(
        lang === 'en'
          ? 'Please confirm explicit consent to receive DIGI INSIGHTS.'
          : 'Por favor acepta recibir DIGI INSIGHTS y nuestro Aviso de Privacidad.'
      );
      return;
    }

    const waUrl = buildWhatsAppUrl();
    openWhatsAppLink(waUrl);

    setLoading(true);
    let duplicate = false;
    try {
      const res = await fetch('/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          topics,
          language: preferredLang,
          source: `${source}_whatsapp`,
          consent,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        duplicate = Boolean(data.alreadySubscribed);
      }
    } catch {
      // WhatsApp flow remains primary even if API persistence is unavailable
    } finally {
      setLoading(false);
    }

    setResult({ ok: true, duplicate, waUrl });
    markNewsletterSubscribed();
    trackEvent('newsletter_subscribed', { source: `${source}_whatsapp`, duplicate });
    onSuccess?.();
  };

  if (result?.ok) {
    return (
      <div className="p-5 rounded-lg bg-[#F7F7F8] border border-neutral-200 space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#111111]">
          <CheckCircle2 className="w-5 h-5 text-[#D6006D] shrink-0" />
          <span>
            {lang === 'en'
              ? 'Your DIGI INSIGHTS request is ready to send via WhatsApp.'
              : 'Tu solicitud de DIGI INSIGHTS está lista para enviarse por WhatsApp.'}
          </span>
        </div>
        <p className="text-xs text-[#52525B]">
          {lang === 'en'
            ? 'If WhatsApp did not open automatically, use the button below to send your details directly.'
            : 'Si WhatsApp no se abrió automáticamente, usa el siguiente botón para enviar tus datos directamente.'}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={result.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{lang === 'en' ? 'Send via WhatsApp' : 'Enviar por WhatsApp'}</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className={compact ? 'grid gap-3' : 'grid sm:grid-cols-2 gap-3'}>
        <div>
          <label htmlFor={`nl-name-${source}`} className="block text-xs font-semibold text-[#111111] mb-1">
            {lang === 'en' ? 'Name *' : 'Nombre *'}
          </label>
          <input
            id={`nl-name-${source}`}
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor={`nl-email-${source}`} className="block text-xs font-semibold text-[#111111] mb-1">
            {lang === 'en' ? 'Email *' : 'Correo electrónico *'}
          </label>
          <input
            id={`nl-email-${source}`}
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
          />
        </div>
        {!compact && (
          <>
            <div>
              <label htmlFor={`nl-comp-${source}`} className="block text-xs font-semibold text-[#111111] mb-1">
                {lang === 'en' ? 'Company (optional)' : 'Empresa (opcional)'}
              </label>
              <input
                id={`nl-comp-${source}`}
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor={`nl-lang-${source}`} className="block text-xs font-semibold text-[#111111] mb-1">
                {lang === 'en' ? 'Preferred language' : 'Idioma preferido'}
              </label>
              <select
                id={`nl-lang-${source}`}
                value={preferredLang}
                onChange={(e) => setPreferredLang(e.target.value as 'es' | 'en')}
                className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </div>
          </>
        )}
      </div>

      {!compact && (
        <div className="space-y-1.5">
          <div className="text-xs font-semibold text-[#111111]">
            {lang === 'en' ? 'Topics of interest (optional)' : 'Temas de interés (opcional)'}
          </div>
          <div className="flex flex-wrap gap-2">
            {INTEREST_TOPICS.map((t) => {
              const active = topics.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleTopic(t.id)}
                  className={`px-3 py-1.5 text-xs rounded border transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D6006D] bg-[#D6006D]/10 text-[#111111] font-semibold'
                      : 'border-neutral-200 bg-white text-[#52525B] hover:border-neutral-400'
                  }`}
                >
                  {lang === 'en' ? t.labelEn : t.labelEs}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <label className="flex items-start gap-2 text-xs text-[#52525B] cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-0.5 accent-[#D6006D]"
        />
        <span>
          {lang === 'en' ? (
            <>
              I consent to receive DIGI INSIGHTS and accept the{' '}
              <button type="button" onClick={() => navigate('privacy')} className="underline text-[#D6006D] cursor-pointer">
                Privacy Policy
              </button>
              .
            </>
          ) : (
            <>
              Acepto recibir DIGI INSIGHTS y el{' '}
              <button type="button" onClick={() => navigate('privacy')} className="underline text-[#D6006D] cursor-pointer">
                Aviso de Privacidad
              </button>
              .
            </>
          )}
        </span>
      </label>

      {error && (
        <div role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded p-2.5">
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] disabled:opacity-60 rounded transition-colors cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
        <span>
          {loading
            ? lang === 'en'
              ? 'Preparing WhatsApp...'
              : 'Preparando WhatsApp...'
            : lang === 'en'
              ? 'Send via WhatsApp'
              : 'Enviar por WhatsApp'}
        </span>
      </button>
    </form>
  );
};

export const NewsletterSection: React.FC = () => {
  const { lang } = useApp();

  return (
    <section id="newsletter-digi-insights" className="bg-[#F7F7F8] border-b border-neutral-200 py-16 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="bg-white border border-neutral-200 rounded-lg p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-4">
              <img
                src={assetUrl('/assets/mango/mango-consulting.png')}
                alt="Mango con taza corporativa de DIGIVANTEC"
                className="w-20 h-20 rounded-lg object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-semibold text-[#D6006D]">Newsletter · DIGI INSIGHTS</div>
                <h2 className="font-display text-2xl font-bold text-[#111111]">
                  {lang === 'en'
                    ? 'Marketing, sales and strategy without the fluff.'
                    : 'Marketing, ventas y estrategia sin tanto rollo.'}
                </h2>
              </div>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'Receive curated business trends, buyer behavior insights, practical recommendations, events, and exclusive notices.'
                : 'Recibe datos curiosos, tendencias empresariales, recomendaciones comerciales, noticias relevantes, promociones y próximos eventos.'}
            </p>
          </div>
          <div className="lg:col-span-7">
            <NewsletterForm source="home_section" />
          </div>
        </div>
      </div>
    </section>
  );
};
