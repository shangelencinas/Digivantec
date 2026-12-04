import React, { useEffect, useState } from 'react';
import { CheckCircle2, Download, MessageCircle, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  EVENTS_LIST,
  INSIGHT_ARTICLES,
  INSIGHTS_CATEGORIES,
  PROJECT_STRUCTURES,
} from '../data/content';
import { getServiceById } from '../data/services';
import { NewsletterForm, NewsletterSection } from '../components/NewsletterSection';
import { assetUrl } from '../lib/assets';

export const ProjectsPage: React.FC = () => {
  const { lang, openQuoteModal } = useApp();
  const [cat, setCat] = useState('all');

  const categories = [
    { id: 'all', es: 'Todas', en: 'All' },
    { id: 'Desarrollo web', es: 'Desarrollo web', en: 'Web Development' },
    { id: 'Ecommerce', es: 'Ecommerce', en: 'Ecommerce' },
    { id: 'Marketing', es: 'Marketing', en: 'Marketing' },
    { id: 'Estrategia', es: 'Estrategia', en: 'Strategy' },
    { id: 'Automatización', es: 'Automatización', en: 'Automation' },
    { id: 'Capacitación', es: 'Capacitación', en: 'Training' },
    { id: 'Eventos', es: 'Eventos', en: 'Events' },
  ];

  const items =
    cat === 'all' ? PROJECT_STRUCTURES : PROJECT_STRUCTURES.filter((p) => p.categoryEs === cat);

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold text-[#D6006D]">
            {lang === 'en' ? 'Case Studies & Projects' : 'Proyectos y casos de éxito'}
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111111]">
            {lang === 'en' ? 'Verified Project Structures' : 'Portafolio editorial estructurado'}
          </h1>
          <p className="text-base text-[#52525B] leading-relaxed">
            {lang === 'en'
              ? 'Each WordPress case study documents context, business challenge, implemented solution, scope, verified outcomes, real photography, and client-authorized testimonials.'
              : 'Cada caso en WordPress documenta contexto, necesidad empresarial, solución implementada, alcance, resultados verificables, fotografías reales y testimonios autorizados—sin cifras inventadas.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                cat === c.id
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-white text-[#52525B] border-neutral-200 hover:border-[#D6006D]'
              }`}
            >
              {lang === 'en' ? c.en : c.es}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="p-8 border border-neutral-200 rounded-lg bg-[#F7F7F8] text-sm text-[#52525B]">
            {lang === 'en'
              ? 'No published case studies in this category yet. Authorized client cases can be published directly in WordPress.'
              : 'Aún no hay casos publicados en esta categoría. Los casos autorizados se administran y publican directamente desde WordPress.'}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {items.map((proj) => (
              <div key={proj.id} className="border border-neutral-200 rounded-lg p-6 space-y-4 bg-white">
                <div className="text-xs font-semibold text-[#D6006D]">
                  {lang === 'en' ? proj.categoryEn : proj.categoryEs}
                </div>
                <h2 className="font-display text-xl font-bold text-[#111111]">
                  {lang === 'en' ? proj.titleEn : proj.titleEs}
                </h2>
                <div className="space-y-2 text-xs text-[#52525B]">
                  <p><strong className="text-[#111111]">{lang === 'en' ? 'Context: ' : 'Contexto: '}</strong>{lang === 'en' ? proj.contextEn : proj.contextEs}</p>
                  <p><strong className="text-[#111111]">{lang === 'en' ? 'Business need: ' : 'Necesidad: '}</strong>{lang === 'en' ? proj.needEn : proj.needEs}</p>
                  <p><strong className="text-[#111111]">{lang === 'en' ? 'Solution: ' : 'Solución: '}</strong>{lang === 'en' ? proj.solutionEn : proj.solutionEs}</p>
                  <p className="pt-2 border-t border-neutral-100">{lang === 'en' ? proj.scopeEn : proj.scopeEs}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="pt-4">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
          >
            {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
          </button>
        </div>
      </div>
    </div>
  );
};

export const InsightsPage: React.FC<{ articleSlug?: string }> = ({ articleSlug }) => {
  const { lang, navigate, openQuoteModal } = useApp();
  const [cat, setCat] = useState('all');
  const [copiedSlug, setCopiedSlug] = useState('');

  if (articleSlug) {
    const article = INSIGHT_ARTICLES.find((a) => a.slug === articleSlug) ?? INSIGHT_ARTICLES[0];
    const relService = getServiceById(article.relatedService);
    const related = INSIGHT_ARTICLES.filter((a) => a.slug !== article.slug);

    const handleShare = () => {
      try {
        navigator.clipboard?.writeText(window.location.href);
        setCopiedSlug(article.slug);
        setTimeout(() => setCopiedSlug(''), 2000);
      } catch {
        // ignore
      }
    };

    return (
      <div className="bg-white py-14 lg:py-20">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-8">
          <button
            type="button"
            onClick={() => navigate('insights')}
            className="text-xs font-semibold text-[#52525B] hover:text-[#D6006D] cursor-pointer"
          >
            ← {lang === 'en' ? 'Back to DIGI INSIGHTS' : 'Volver a DIGI INSIGHTS'}
          </button>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
              <span className="font-semibold text-[#D6006D]">
                {lang === 'en' ? article.categoryEn : article.categoryEs}
              </span>
              <span aria-hidden="true">·</span>
              <span>{article.date}</span>
              <span aria-hidden="true">·</span>
              <span>{article.author}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? article.readTimeEn : article.readTimeEs}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] leading-tight">
              {lang === 'en' ? article.titleEn : article.titleEs}
            </h1>
          </div>

          <img
            src={article.image}
            alt={lang === 'en' ? article.titleEn : article.titleEs}
            className="w-full max-h-[380px] object-cover rounded-lg border border-neutral-200"
            referrerPolicy="no-referrer"
          />

          <div className="space-y-4 text-base text-[#111111] leading-relaxed">
            {(lang === 'en' ? article.bodyEn : article.bodyEs).map((para) => (
              <p key={para}>{para}</p>
            ))}
          </div>

          {/* Share & Mango Note */}
          <div className="flex flex-wrap items-center justify-between gap-4 py-4 border-y border-neutral-200">
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#111111] hover:text-[#D6006D] cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>
                {copiedSlug === article.slug
                  ? lang === 'en'
                    ? 'Link copied'
                    : 'Enlace copiado'
                  : lang === 'en'
                    ? 'Share article'
                    : 'Compartir artículo'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => openQuoteModal(relService.id)}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
            >
              {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
            </button>
          </div>

          <div className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 flex items-center gap-4">
            <img
              src={assetUrl('/assets/mango/mango-curious.png')}
              alt="Mango"
              className="w-16 h-16 rounded-lg object-cover border border-neutral-200 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-1">
              <div className="text-xs font-semibold text-[#D6006D]">
                {lang === 'en' ? 'Mango recommends' : 'Mango recomienda'}
              </div>
              <p className="text-sm font-medium text-[#111111]">
                {lang === 'en' ? article.mangoNoteEn : article.mangoNoteEs}
              </p>
            </div>
          </div>

          <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#111111]">
              {lang === 'en' ? 'Subscribe to DIGI INSIGHTS' : 'Suscríbete a DIGI INSIGHTS'}
            </h2>
            <NewsletterForm source={`article_${article.slug}`} compact />
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#111111]">
              {lang === 'en' ? 'Related Articles' : 'Artículos relacionados'}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {related.map((r) => (
                <button
                  key={r.slug}
                  type="button"
                  onClick={() => navigate('insight-detail', { articleSlug: r.slug })}
                  className="text-left p-4 border border-neutral-200 rounded-lg hover:border-[#D6006D] cursor-pointer"
                >
                  <div className="text-xs font-semibold text-[#D6006D]">
                    {lang === 'en' ? r.categoryEn : r.categoryEs}
                  </div>
                  <div className="font-semibold text-sm text-[#111111] mt-1">
                    {lang === 'en' ? r.titleEn : r.titleEs}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filtered =
    cat === 'all' ? INSIGHT_ARTICLES : INSIGHT_ARTICLES.filter((a) => a.categoryEs === cat);

  return (
    <div className="bg-white">
      <section className="py-14 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-[#D6006D]">DIGI INSIGHTS</p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111111]">
              {lang === 'en'
                ? 'Marketing, sales and strategy without the fluff.'
                : 'Marketing, ventas y estrategia sin tanto rollo.'}
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {INSIGHTS_CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCat(c.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded border cursor-pointer ${
                  cat === c.id
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#52525B] border-neutral-200 hover:border-[#D6006D]'
                }`}
              >
                {lang === 'en' ? c.labelEn : c.labelEs}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="p-8 border border-neutral-200 rounded-lg bg-[#F7F7F8] text-sm text-[#52525B]">
              {lang === 'en'
                ? 'Articles for this category are managed in WordPress and will appear once published.'
                : 'Los artículos de esta categoría se administran desde WordPress y aparecerán aquí al publicarse.'}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map((art) => (
                <article
                  key={art.slug}
                  className="border border-neutral-200 rounded-lg overflow-hidden bg-white flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={art.image}
                      alt={lang === 'en' ? art.titleEn : art.titleEs}
                      className="w-full h-44 object-cover border-b border-neutral-200"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-5 space-y-2">
                      <div className="text-xs text-[#52525B]">
                        <span className="font-semibold text-[#D6006D]">
                          {lang === 'en' ? art.categoryEn : art.categoryEs}
                        </span>{' '}
                        · {lang === 'en' ? art.readTimeEn : art.readTimeEs}
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#111111]">
                        {lang === 'en' ? art.titleEn : art.titleEs}
                      </h2>
                      <p className="text-sm text-[#52525B]">
                        {lang === 'en' ? art.excerptEn : art.excerptEs}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <button
                      type="button"
                      onClick={() => navigate('insight-detail', { articleSlug: art.slug })}
                      className="text-xs font-semibold text-[#D6006D] hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Read article ->' : 'Leer artículo ->'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <NewsletterSection />
    </div>
  );
};

export const EventsPage: React.FC = () => {
  const { lang, navigate, trackEvent } = useApp();
  const [selectedEventId, setSelectedEventId] = useState(EVENTS_LIST[0].id);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [consent, setConsent] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || !consent) {
      setError(
        lang === 'en'
          ? 'Please enter your name, valid email, and accept privacy terms.'
          : 'Completa nombre, correo válido y acepta el Aviso de Privacidad.'
      );
      return;
    }
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'event_registration',
        eventId: selectedEventId,
        name,
        email,
        company,
        language: lang,
        privacyConsent: consent,
      }),
    });
    if (res.ok) {
      setSent(true);
      trackEvent('event_registration', { eventId: selectedEventId });
    }
  };

  return (
    <div className="bg-white">
      <section className="py-14 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="space-y-3 max-w-2xl">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Events & Workshops' : 'Eventos empresariales'}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111111]">
              {lang === 'en' ? 'DIGIVANTEC Events Calendar' : 'Calendario de eventos'}
            </h1>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-5">
              {EVENTS_LIST.map((evt) => (
                <div key={evt.id} className="border border-neutral-200 rounded-lg p-6 space-y-3">
                  <div className="text-xs font-semibold text-[#D6006D]">
                    {lang === 'en' ? evt.kindLabelEn : evt.kindLabelEs} · {evt.organizer}
                  </div>
                  <h2 className="font-display text-xl font-bold text-[#111111]">
                    {lang === 'en' ? evt.titleEn : evt.titleEs}
                  </h2>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {lang === 'en' ? evt.descriptionEn : evt.descriptionEs}
                  </p>
                  <div className="text-xs text-[#111111] space-y-1 pt-2 border-t border-neutral-100">
                    <div>{lang === 'en' ? evt.dateEn : evt.dateEs} · {lang === 'en' ? evt.timeEn : evt.timeEs}</div>
                    <div>{lang === 'en' ? evt.locationEn : evt.locationEs} · {lang === 'en' ? evt.statusEn : evt.statusEs}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="lg:col-span-5 bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#111111]">
                {lang === 'en' ? 'Event Interest Registration' : 'Registro de interés en eventos'}
              </h2>
              {sent ? (
                <div className="p-4 bg-white border border-neutral-200 rounded text-sm flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-[#D6006D]" />
                  <span>
                    {lang === 'en'
                      ? 'Your event registration has been recorded.'
                      : 'Registramos tu interés para este evento.'}
                  </span>
                </div>
              ) : (
                <form onSubmit={handleRegister} className="space-y-3">
                  <select
                    value={selectedEventId}
                    onChange={(e) => setSelectedEventId(e.target.value)}
                    className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
                  >
                    {EVENTS_LIST.map((e) => (
                      <option key={e.id} value={e.id}>
                        {lang === 'en' ? e.titleEn : e.titleEs}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    placeholder={lang === 'en' ? 'Full name *' : 'Nombre completo *'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="email"
                    required
                    placeholder={lang === 'en' ? 'Email *' : 'Correo electrónico *'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
                  />
                  <input
                    type="text"
                    placeholder={lang === 'en' ? 'Company (optional)' : 'Empresa (opcional)'}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
                  />
                  <label className="flex items-start gap-2 text-xs text-[#52525B] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => setConsent(e.target.checked)}
                      className="mt-0.5 accent-[#D6006D]"
                    />
                    <span>
                      {lang === 'en' ? 'I accept the ' : 'Acepto el '}
                      <button type="button" onClick={() => navigate('privacy')} className="underline text-[#D6006D] cursor-pointer">
                        {lang === 'en' ? 'Privacy Policy' : 'Aviso de Privacidad'}
                      </button>
                      .
                    </span>
                  </label>
                  {error && <div className="text-xs text-red-700">{error}</div>}
                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
                  >
                    {lang === 'en' ? 'Register Interest' : 'Registrar asistencia'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
      <NewsletterSection />
    </div>
  );
};

export const ContactPage: React.FC = () => {
  const { lang, config, navigate, openQuoteModal } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sentWaUrl, setSentWaUrl] = useState('');
  const [error, setError] = useState('');

  const buildWhatsAppUrl = () => {
    const cleanPhone = config.whatsappNumber.replace(/[^\d]/g, '');
    const lines =
      lang === 'en'
        ? [
            'Hello DIGIVANTEC, here are my contact details:',
            `• Name: ${name.trim()}`,
            `• Email: ${email.trim()}`,
            company.trim() ? `• Company: ${company.trim()}` : '',
            phone.trim() ? `• Phone / WhatsApp: ${phone.trim()}` : '',
            message.trim() ? `• Message: ${message.trim()}` : '',
          ]
        : [
            'Hola DIGIVANTEC, les comparto mis datos de contacto:',
            `• Nombre: ${name.trim()}`,
            `• Correo: ${email.trim()}`,
            company.trim() ? `• Empresa: ${company.trim()}` : '',
            phone.trim() ? `• Teléfono / WhatsApp: ${phone.trim()}` : '',
            message.trim() ? `• Mensaje: ${message.trim()}` : '',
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
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim()) || !consent) {
      setError(
        lang === 'en'
          ? 'Please enter your name, valid email, and accept the Privacy Policy.'
          : 'Por favor completa tu nombre, correo válido y acepta el Aviso de Privacidad.'
      );
      return;
    }

    const waUrl = buildWhatsAppUrl();
    openWhatsAppLink(waUrl);

    setLoading(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name: name.trim(),
          email: email.trim(),
          company: company.trim() || undefined,
          phone: phone.trim() || undefined,
          message: message.trim() || undefined,
          language: lang,
          privacyConsent: consent,
        }),
      });
    } catch {
      // WhatsApp flow remains primary even if API persistence is unavailable
    } finally {
      setLoading(false);
    }

    setSentWaUrl(waUrl);
  };

  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs font-semibold text-[#D6006D]">
            {lang === 'en' ? 'Contact DIGIVANTEC' : 'Contacto'}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#111111]">
            {lang === 'en' ? "Let's review your business goals." : 'Conversemos sobre tu negocio.'}
          </h1>
          <p className="text-sm text-[#52525B] leading-relaxed">
            {lang === 'en'
              ? 'We serve organizations across Mexico, the United States, and Canada. Need a project estimate first? Launch our interactive Custom Quote Engine.'
              : 'Atendemos empresas en México, Estados Unidos y Canadá. Si deseas conocer una estimación preliminar de proyecto, utiliza nuestro cotizador personalizado.'}
          </p>
          <div className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-5 space-y-2 text-xs text-[#52525B]">
            <div>
              <strong className="text-[#111111]">Instagram:</strong> @digivantec · @salima.digital
            </div>
            <div>
              <strong className="text-[#111111]">
                {lang === 'en' ? 'Configured WhatsApp: ' : 'WhatsApp configurado: '}
              </strong>
              {config.whatsappNumber || (lang === 'en' ? 'Configurable in Admin / WordPress' : 'Configurable en Administrador / WordPress')}
            </div>
            <div>
              <strong className="text-[#111111]">
                {lang === 'en' ? 'Configured Email: ' : 'Correo configurado: '}
              </strong>
              {config.contactEmail || (lang === 'en' ? 'Configurable in Admin / WordPress' : 'Configurable en Administrador / WordPress')}
            </div>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
          >
            {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
          </button>
        </div>

        <div className="lg:col-span-7 bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 sm:p-8">
          {sentWaUrl ? (
            <div className="p-6 bg-white border border-neutral-200 rounded space-y-3">
              <div className="flex items-center gap-2 text-base font-semibold text-[#111111]">
                <CheckCircle2 className="w-5 h-5 text-[#D6006D] shrink-0" />
                <span>
                  {lang === 'en'
                    ? 'Your message is ready to send via WhatsApp'
                    : 'Tu mensaje está listo para enviarse por WhatsApp'}
                </span>
              </div>
              <p className="text-sm text-[#52525B]">
                {lang === 'en'
                  ? 'If WhatsApp did not open automatically, click the button below to send your details directly.'
                  : 'Si WhatsApp no se abrió automáticamente, usa el siguiente botón para enviar tus datos directamente.'}
              </p>
              <a
                href={sentWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{lang === 'en' ? 'Send via WhatsApp' : 'Enviar por WhatsApp'}</span>
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder={lang === 'en' ? 'Full name *' : 'Nombre completo *'}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder={lang === 'en' ? 'Business email *' : 'Correo electrónico *'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder={lang === 'en' ? 'Company' : 'Empresa'}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  placeholder={lang === 'en' ? 'Phone or WhatsApp' : 'Teléfono o WhatsApp'}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <textarea
                rows={4}
                placeholder={lang === 'en' ? 'Tell us about your business goals...' : 'Cuéntanos sobre tu empresa y objetivos...'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm"
              />
              <label className="flex items-start gap-2 text-xs text-[#52525B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 accent-[#D6006D]"
                />
                <span>
                  {lang === 'en' ? 'I accept the ' : 'Acepto el '}
                  <button type="button" onClick={() => navigate('privacy')} className="underline text-[#D6006D] cursor-pointer">
                    {lang === 'en' ? 'Privacy Policy' : 'Aviso de Privacidad'}
                  </button>
                  .
                </span>
              </label>
              {error && <div className="text-xs text-red-700">{error}</div>}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] disabled:opacity-60 rounded cursor-pointer"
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
          )}
        </div>
      </div>
    </div>
  );
};

export const LegalPage: React.FC<{ mode: 'privacy' | 'terms' }> = ({ mode }) => {
  const { lang } = useApp();
  return (
    <div className="bg-white py-14 lg:py-20">
      <div className="max-w-[820px] mx-auto px-4 sm:px-6 space-y-6">
        <p className="text-xs font-semibold text-[#D6006D]">DIGIVANTEC Legal</p>
        <h1 className="font-display text-3xl font-bold text-[#111111]">
          {mode === 'privacy'
            ? lang === 'en'
              ? 'Privacy Policy & Data Protection'
              : 'Aviso de privacidad y protección de datos'
            : lang === 'en'
              ? 'Terms, Conditions & Commercial Quote Policy'
              : 'Términos, condiciones y políticas comerciales'}
        </h1>
        {mode === 'privacy' ? (
          <div className="space-y-4 text-sm text-[#52525B] leading-relaxed">
            <p>
              {lang === 'en'
                ? 'DIGIVANTEC processes contact details, quote requests, and DIGI INSIGHTS newsletter subscriptions solely with your explicit consent and strictly for commercial advisory or requested editorial communications.'
                : 'DIGIVANTEC trata los datos personales recabados en formularios de cotización, contacto y suscripción a DIGI INSIGHTS exclusivamente bajo consentimiento expreso y para atender solicitudes comerciales o comunicaciones editoriales solicitadas.'}
            </p>
            <p>
              {lang === 'en'
                ? 'Submitting a quote request never subscribes you automatically to marketing newsletters. Advertising pixels and third-party trackers remain inactive until configured and consented according to applicable jurisdiction.'
                : 'Enviar una solicitud de cotización nunca te suscribe automáticamente al newsletter. Los rastreadores publicitarios permanecen deshabilitados hasta contar con configuración y consentimiento correspondiente.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-[#52525B] leading-relaxed">
            <p>
              {lang === 'en'
                ? '1. Preliminary Estimates: Figures presented inside the DIGIVANTEC Quote Engine are initial MXN references subject to formal scope discovery. Events and Traditional Marketing campaigns require custom evaluation.'
                : '1. Estimaciones preliminares: Los importes mostrados en la etapa de estimación del cotizador son referencias iniciales en pesos mexicanos (MXN) sujetas a levantamiento de alcance. Eventos y marketing tradicional requieren evaluación personalizada.'}
            </p>
            <p>
              {lang === 'en'
                ? '2. Media Spend & Third-Party Licenses: Direct advertising spend (Google Ads, Meta Ads, TikTok Ads), hosting, domain fees, and third-party CRM/software licenses are separate from DIGIVANTEC professional fees.'
                : '2. Inversión en medios y licencias externas: La pauta publicitaria directa, hospedaje, dominios y licencias de terceros son independientes de los honorarios profesionales de DIGIVANTEC.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export const AdminCrmPage: React.FC = () => {
  const { lang } = useApp();
  const [token, setToken] = useState<string>(''); // In-memory Bearer token only
  const [needsClaim, setNeedsClaim] = useState<boolean | null>(null);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [overview, setOverview] = useState<{
    settings: Record<string, unknown>;
    leads: Array<{
      id: string;
      createdAt: string;
      primaryService: string;
      status: string;
      prospect: { fullName: string; company: string; email: string };
      estimateSummary: { isCustomQuoteOnly: boolean; totalWithVatMxn: number | null };
    }>;
    subscribers: Array<{ id: string; name: string; email: string; language: string; active: boolean }>;
  } | null>(null);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    fetch('/api/admin/auth-status')
      .then((r) => r.json())
      .then((d) => setNeedsClaim(Boolean(d.needsInitialClaim)))
      .catch(() => {});
  }, []);

  const loadOverview = async (bearer: string) => {
    const res = await fetch('/api/admin/overview', {
      headers: { Authorization: `Bearer ${bearer}` },
    });
    if (res.ok) {
      setOverview(await res.json());
    }
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    const endpoint = needsClaim ? '/api/admin/bootstrap' : '/api/admin/login';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok || !data.token) {
      setAuthError(data.error || 'Authentication failed');
      return;
    }
    setToken(data.token);
    setPassword('');
    await loadOverview(data.token);
  };

  const handleDownloadCsv = async () => {
    if (!token) return;
    const res = await fetch('/api/admin/leads.csv', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'digivantec-leads.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token || !overview) return;
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(overview.settings),
    });
    if (res.ok) {
      setSaveMsg(lang === 'en' ? 'Settings updated' : 'Configuración guardada');
      setTimeout(() => setSaveMsg(''), 2500);
    }
  };

  return (
    <div className="bg-white py-14">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 space-y-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6">
          <div>
            <p className="text-xs font-semibold text-[#D6006D]">DIGIVANTEC WordPress & CRM Hub</p>
            <h1 className="font-display text-3xl font-bold text-[#111111]">
              {lang === 'en'
                ? 'WordPress Deliverables & CRM Administration'
                : 'Entregables WordPress y administración CRM'}
            </h1>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="/downloads/digivantec-2027-theme.zip"
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-300 rounded hover:border-[#D6006D]"
            >
              <Download className="w-4 h-4 text-[#D6006D]" />
              <span>digivantec-2027-theme.zip</span>
            </a>
            <a
              href="/downloads/digivantec-core-plugin.zip"
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold border border-neutral-300 rounded hover:border-[#D6006D]"
            >
              <Download className="w-4 h-4 text-[#D6006D]" />
              <span>digivantec-core-plugin.zip</span>
            </a>
          </div>
        </div>

        {!token ? (
          <form onSubmit={handleAuth} className="max-w-md bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              {needsClaim
                ? lang === 'en'
                  ? 'First-Run Admin Setup'
                  : 'Configuración inicial de contraseña administrativa'
                : lang === 'en'
                  ? 'Admin Sign-In'
                  : 'Acceso administrativo CRM'}
            </h2>
            <p className="text-xs text-[#52525B]">
              {needsClaim
                ? lang === 'en'
                  ? 'Create an admin password (min 8 chars) to manage CRM leads and commercial settings.'
                  : 'Define una contraseña administrativa (mínimo 8 caracteres) para proteger solicitudes CRM y configuración.'
                : lang === 'en'
                  ? 'Enter your configured admin password.'
                  : 'Ingresa la contraseña administrativa configurada.'}
            </p>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={lang === 'en' ? 'Password (min 8 characters)' : 'Contraseña (mín. 8 caracteres)'}
              className="w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
            />
            {authError && <div className="text-xs text-red-700">{authError}</div>}
            <button
              type="submit"
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
            >
              {needsClaim
                ? lang === 'en'
                  ? 'Claim Admin Access'
                  : 'Guardar y entrar'
                : lang === 'en'
                  ? 'Sign In'
                  : 'Ingresar'}
            </button>
          </form>
        ) : overview ? (
          <div className="space-y-8">
            <form onSubmit={handleSaveSettings} className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#111111]">
                {lang === 'en' ? 'Configurable Commercial Parameters' : 'Parámetros administrativos configurables'}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4 text-sm">
                <label className="flex items-center gap-2 bg-white p-3 rounded border border-neutral-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(overview.settings.applyVat)}
                    onChange={(e) =>
                      setOverview({
                        ...overview,
                        settings: { ...overview.settings, applyVat: e.target.checked },
                      })
                    }
                    className="accent-[#D6006D]"
                  />
                  <span>{lang === 'en' ? 'Apply VAT (16% IVA) to estimates' : 'Aplicar IVA (16%) en estimaciones'}</span>
                </label>
                <input
                  type="text"
                  placeholder="WhatsApp (ej. 5218100000000)"
                  value={String(overview.settings.whatsappNumber || '')}
                  onChange={(e) =>
                    setOverview({
                      ...overview,
                      settings: { ...overview.settings, whatsappNumber: e.target.value },
                    })
                  }
                  className="rounded border border-neutral-300 bg-white px-3 py-2 text-sm"
                />
              </div>
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-semibold text-white bg-[#111111] hover:bg-[#D6006D] rounded cursor-pointer"
                >
                  {lang === 'en' ? 'Save Settings' : 'Guardar configuración'}
                </button>
                {saveMsg && <span className="text-xs font-semibold text-[#D6006D]">{saveMsg}</span>}
              </div>
            </form>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-[#111111]">
                  {lang === 'en' ? 'Quote & Lead Pipeline' : 'Solicitudes comerciales'} ({overview.leads.length})
                </h2>
                <button
                  type="button"
                  onClick={handleDownloadCsv}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold border border-neutral-300 rounded hover:border-[#D6006D] cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV</span>
                </button>
              </div>
              {overview.leads.length === 0 ? (
                <div className="p-6 border border-neutral-200 rounded text-sm text-[#52525B]">
                  {lang === 'en' ? 'No quote requests recorded yet.' : 'Aún no hay solicitudes registradas.'}
                </div>
              ) : (
                <div className="overflow-x-auto border border-neutral-200 rounded">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F7F7F8] border-b border-neutral-200">
                      <tr>
                        <th className="p-3">ID</th>
                        <th className="p-3">{lang === 'en' ? 'Prospect' : 'Prospecto'}</th>
                        <th className="p-3">{lang === 'en' ? 'Service' : 'Servicio'}</th>
                        <th className="p-3">{lang === 'en' ? 'Estimate' : 'Estimación'}</th>
                        <th className="p-3">{lang === 'en' ? 'Status' : 'Estado'}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200">
                      {overview.leads.map((l) => (
                        <tr key={l.id}>
                          <td className="p-3 font-mono">{l.id}</td>
                          <td className="p-3">
                            <div className="font-semibold">{l.prospect.fullName}</div>
                            <div className="text-[#52525B]">{l.prospect.company} · {l.prospect.email}</div>
                          </td>
                          <td className="p-3">{l.primaryService}</td>
                          <td className="p-3 tabular-nums">
                            {l.estimateSummary.isCustomQuoteOnly
                              ? 'A cotizar'
                              : `$${(l.estimateSummary.totalWithVatMxn ?? 0).toLocaleString('en-US')} MXN`}
                          </td>
                          <td className="p-3">{l.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};
