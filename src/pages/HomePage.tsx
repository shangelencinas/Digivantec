import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HeroCarousel } from '../components/HeroCarousel';
import { NeedsSelector } from '../components/NeedsSelector';
import { ServiceComparator } from '../components/ServiceComparator';
import { NewsletterSection } from '../components/NewsletterSection';
import { SERVICES } from '../data/services';
import { assetUrl } from '../lib/assets';
import {
  EVENTS_LIST,
  HOME_FAQS,
  INSIGHT_ARTICLES,
  METHODOLOGY_STEPS,
  PROJECT_STRUCTURES,
} from '../data/content';

export const HomePage: React.FC = () => {
  const { lang, navigate, openQuoteModal } = useApp();
  const [activeMangoIdx, setActiveMangoIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const scrollToNeeds = () => {
    const el = document.getElementById('selector-necesidades');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const activeMangoService = SERVICES[activeMangoIdx % SERVICES.length];

  return (
    <div>
      {/* 2. Carrusel principal */}
      <HeroCarousel onOpenNeedsSelector={scrollToNeeds} />

      {/* 3. Presentación y propuesta de valor de DIGIVANTEC */}
      <section className="bg-white border-b border-neutral-200 py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Corporate Positioning' : 'Posicionamiento empresarial'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight [text-wrap:balance]">
              {lang === 'en' ? 'Less guesswork. More strategy.' : 'Menos improvisación. Más estrategia.'}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base sm:text-lg text-[#111111] leading-relaxed">
              {lang === 'en'
                ? 'We identify what limits your business growth and design strategic solutions to optimize resources, strengthen positioning, and generate commercial opportunities.'
                : 'Identificamos lo que limita el crecimiento de tu negocio y desarrollamos soluciones estratégicas para optimizar tus recursos, fortalecer tu posicionamiento y generar oportunidades comerciales.'}
            </p>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'Not every business challenge is solved with digital ads. Depending on your diagnosis, the right solution may involve software infrastructure, sales processes, automation, corporate training, executive networking, or territorial marketing across Mexico, the United States, and Canada.'
                : 'No todos los problemas empresariales se resuelven con publicidad digital. Según el diagnóstico de cada organización, las soluciones pueden integrar desarrollo tecnológico, procesos comerciales, automatización, capacitación, networking o medios tradicionales en México, Estados Unidos y Canadá.'}
            </p>
          </div>
        </div>
      </section>

      {/* 4. Selector inteligente de necesidades */}
      <NeedsSelector />

      {/* 5. Presentación de servicios principales (Zero prices displayed) */}
      <section className="bg-white border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#D6006D]">
                {lang === 'en' ? 'Core Practice Areas' : 'Siete líneas de solución'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                {lang === 'en'
                  ? 'Strategy, marketing, sales, and technology—each with a clear role.'
                  : 'Estrategia, marketing, ventas y tecnología con propósito claro.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="self-start md:self-auto px-5 py-2.5 text-xs font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer whitespace-nowrap"
            >
              {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((svc, idx) => (
              <article
                key={svc.id}
                className={`border border-neutral-200 rounded-lg p-6 flex flex-col justify-between space-y-6 bg-white hover:border-[#D6006D] transition-colors ${
                  idx === 0 ? 'lg:col-span-2 bg-[#F7F7F8]/60' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#D6006D] tabular-nums">{svc.order}</span>
                    <span className="text-[#52525B]">
                      {lang === 'en' ? svc.specialtyEn : svc.specialtyEs}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111111]">
                    {lang === 'en' ? svc.nameEn : svc.nameEs}
                  </h3>
                  <p className="text-sm font-medium text-[#111111] leading-snug">
                    {lang === 'en' ? svc.headlineEn : svc.headlineEs}
                  </p>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {lang === 'en' ? svc.descriptionEn : svc.descriptionEs}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('service', { serviceId: svc.id })}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111111] hover:text-[#D6006D] cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'Explore service' : 'Ver servicio completo'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openQuoteModal(svc.id)}
                    className="text-xs font-semibold text-[#D6006D] hover:underline cursor-pointer"
                  >
                    {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Comparador funcional de servicios */}
      <ServiceComparator />

      {/* 7. Metodología de trabajo */}
      <section className="bg-[#F7F7F8] border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-12">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-semibold text-[#D6006D]">
                {lang === 'en' ? 'DIGIVANTEC Methodology' : 'Metodología DIGIVANTEC'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                {lang === 'en' ? 'Understand first. Act strategically.' : 'Primero entendemos. Después actuamos.'}
              </h2>
            </div>
            <div className="lg:col-span-5 flex items-center gap-4 bg-white border border-neutral-200 rounded-lg p-4">
              <img
                src={assetUrl('/assets/salima-portrait.png')}
                alt="Salima Ballesteros"
                className="w-16 h-16 rounded object-cover object-top border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <img
                src={assetUrl('/assets/mango/mango-curious.png')}
                alt="Mango"
                className="w-16 h-16 rounded object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <p className="text-xs text-[#52525B] leading-relaxed">
                {lang === 'en'
                  ? 'Strategic authority paired with clear execution across five connected stages.'
                  : 'Criterio directivo y acompañamiento cercano en cinco etapas conectadas.'}
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {METHODOLOGY_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-white border border-neutral-200 rounded-lg p-5 space-y-3 relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#D6006D] tabular-nums">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 ml-3 bg-neutral-200" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  {lang === 'en' ? step.titleEn : step.titleEs}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {lang === 'en' ? step.descriptionEn : step.descriptionEs}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Presentación de la fundadora: La perspectiva de Salima */}
      <section className="bg-[#F7F7F8] border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5" data-media-slot="salima-founder-portrait">
            <div className="bg-white border border-neutral-200 rounded-lg p-4">
              <img
                src={assetUrl('/assets/aistudio/Retrato_corporativo_con_rizos_y_magenta_ebe01769.png')}
                alt="Salima Ballesteros — Ingeniera en Sistemas Computacionales, Fundadora y CEO de DIGIVANTEC"
                className="w-full max-h-[500px] object-contain rounded"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? "Salima's Perspective" : 'La perspectiva de Salima'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
              Salima Ballesteros
            </h2>
            <p className="text-sm font-semibold text-[#52525B]">
              {lang === 'en'
                ? 'Computer Systems Engineer · Founder & CEO of DIGIVANTEC · Business Strategy, Marketing, Technology & Sales Consultant'
                : 'Ingeniera en Sistemas Computacionales · Fundadora y CEO de DIGIVANTEC · Consultora en estrategia, marketing, tecnología y ventas'}
            </p>
            <blockquote className="text-lg sm:text-xl font-medium text-[#111111] leading-relaxed bg-white border border-neutral-200 rounded-lg p-6">
              {lang === 'en'
                ? '“Not every company needs to spend more on marketing. Some need to fix their commercial processes, strengthen their internal teams, or uncover why their current strategy is not working.”'
                : '“No todas las empresas necesitan invertir más en marketing. Algunas necesitan mejorar sus procesos comerciales, fortalecer sus equipos o descubrir por qué sus estrategias actuales no están funcionando.”'}
            </blockquote>
            <div className="flex flex-wrap items-center gap-6 text-xs font-semibold text-[#111111]">
              <a
                href="https://instagram.com/salima.digital"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D6006D]"
              >
                Instagram: @salima.digital
              </a>
              <a
                href="https://instagram.com/digivantec"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#D6006D]"
              >
                DIGIVANTEC: @digivantec
              </a>
              <button
                type="button"
                onClick={() => navigate('about')}
                className="text-[#D6006D] hover:underline cursor-pointer"
              >
                {lang === 'en' ? 'Read full profile ->' : 'Conocer más sobre DIGIVANTEC ->'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Proyectos y casos de éxito */}
      <section className="bg-white border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[#D6006D]">
                {lang === 'en' ? 'Portfolio Architecture' : 'Proyectos y casos documentados'}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#111111]">
                {lang === 'en' ? 'Projects & Case Studies' : 'Proyectos y casos de éxito'}
              </h2>
              <p className="text-sm text-[#52525B] max-w-2xl">
                {lang === 'en'
                  ? 'We strictly publish verified case studies and client-authorized metrics through WordPress—never fabricated percentages or generic claims.'
                  : 'Publicamos únicamente proyectos verificables y métricas autorizadas por cada cliente desde WordPress, sin cifras inventadas.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('projects')}
              className="text-xs font-semibold text-[#D6006D] hover:underline cursor-pointer whitespace-nowrap"
            >
              {lang === 'en' ? 'View project structure ->' : 'Ver estructura de proyectos ->'}
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {PROJECT_STRUCTURES.map((proj) => (
              <div key={proj.id} className="border border-neutral-200 rounded-lg p-6 space-y-3 bg-white">
                <div className="text-xs font-semibold text-[#D6006D]">
                  {lang === 'en' ? proj.categoryEn : proj.categoryEs}
                </div>
                <h3 className="font-display text-lg font-bold text-[#111111]">
                  {lang === 'en' ? proj.titleEn : proj.titleEs}
                </h3>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {lang === 'en' ? proj.contextEn : proj.contextEs}
                </p>
                <div className="pt-2 border-t border-neutral-100 text-xs text-[#52525B]">
                  {lang === 'en' ? proj.scopeEn : proj.scopeEs}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Clientes y testimonios autorizados */}
      <section className="bg-[#F7F7F8] border-b border-neutral-200 py-14">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Authorized Client Proof' : 'Clientes y testimonios autorizados'}
            </p>
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              {lang === 'en'
                ? 'Verified organizations and authorized testimonials only.'
                : 'Testimonios y marcas reales bajo autorización expresa.'}
            </h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'In accordance with our commercial integrity policy, client logos and testimonials appear here only after formal publication approval in WordPress.'
                : 'Por política editorial de DIGIVANTEC, no mostramos logotipos ni testimonios ficticios. Esta sección se alimenta exclusivamente con casos y comentarios autorizados desde el administrador de WordPress.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-5 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer whitespace-nowrap"
          >
            {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
          </button>
        </div>
      </section>

      {/* 12. Mango recomienda */}
      <section className="bg-white border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <img
                src={activeMangoService.mangoImage}
                alt={`Mango — ${lang === 'en' ? activeMangoService.nameEn : activeMangoService.nameEs}`}
                className="w-60 h-60 rounded-lg object-cover border border-neutral-200 bg-white"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#D6006D]">
                  {lang === 'en' ? 'Mango recommends' : 'Mango recomienda'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {SERVICES.map((svc, idx) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => setActiveMangoIdx(idx)}
                      className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors cursor-pointer ${
                        idx === activeMangoIdx
                          ? 'bg-[#111111] text-white border-[#111111]'
                          : 'bg-white text-[#52525B] border-neutral-200 hover:border-[#D6006D]'
                      }`}
                    >
                      {lang === 'en' ? svc.nameEn : svc.nameEs}
                    </button>
                  ))}
                </div>
              </div>

              <blockquote className="font-display text-2xl sm:text-3xl font-bold text-[#111111] leading-snug">
                “{lang === 'en' ? activeMangoService.mangoTipEn : activeMangoService.mangoTipEs}”
              </blockquote>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => openQuoteModal(activeMangoService.id)}
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
                >
                  {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('service', { serviceId: activeMangoService.id })}
                  className="text-sm font-semibold text-[#111111] hover:text-[#D6006D] cursor-pointer"
                >
                  {lang === 'en' ? 'View service details ->' : 'Ver detalle del servicio ->'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. DIGI INSIGHTS */}
      <section className="bg-white border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#D6006D]">DIGI INSIGHTS</p>
              <h2 className="font-display text-3xl font-bold text-[#111111]">
                {lang === 'en'
                  ? 'Marketing, sales and strategy without the fluff.'
                  : 'Marketing, ventas y estrategia sin tanto rollo.'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('insights')}
              className="text-xs font-semibold text-[#D6006D] hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'All articles ->' : 'Explorar DIGI INSIGHTS ->'}
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {INSIGHT_ARTICLES.map((art) => (
              <article
                key={art.slug}
                className="border border-neutral-200 rounded-lg overflow-hidden bg-white flex flex-col justify-between hover:border-[#D6006D] transition-colors"
              >
                <div>
                  <img
                    src={art.image}
                    alt={lang === 'en' ? art.titleEn : art.titleEs}
                    className="w-full h-44 object-cover border-b border-neutral-200"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-5 space-y-2.5">
                    <div className="text-xs text-[#52525B] flex items-center gap-2">
                      <span className="font-semibold text-[#D6006D]">
                        {lang === 'en' ? art.categoryEn : art.categoryEs}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{lang === 'en' ? art.readTimeEn : art.readTimeEs}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#111111] leading-snug">
                      {lang === 'en' ? art.titleEn : art.titleEs}
                    </h3>
                    <p className="text-sm text-[#52525B] leading-relaxed">
                      {lang === 'en' ? art.excerptEn : art.excerptEs}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => navigate('insight-detail', { articleSlug: art.slug })}
                    className="text-xs font-semibold text-[#111111] hover:text-[#D6006D] cursor-pointer"
                  >
                    {lang === 'en' ? 'Read article ->' : 'Leer artículo ->'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Próximos eventos */}
      <section className="bg-white border-b border-neutral-200 py-16 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#D6006D]">
                {lang === 'en' ? 'Events & Workshops' : 'Próximos eventos'}
              </p>
              <h2 className="font-display text-3xl font-bold text-[#111111]">
                {lang === 'en' ? 'Corporate Events & Training Calendar' : 'Agenda empresarial y capacitaciones'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('events')}
              className="text-xs font-semibold text-[#D6006D] hover:underline cursor-pointer"
            >
              {lang === 'en' ? 'View events page ->' : 'Ver calendario de eventos ->'}
            </button>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {EVENTS_LIST.map((evt) => (
              <div key={evt.id} className="border border-neutral-200 rounded-lg p-6 flex gap-5 items-start bg-white">
                <img
                  src={evt.image}
                  alt={lang === 'en' ? evt.titleEn : evt.titleEs}
                  className="w-24 h-24 rounded object-cover border border-neutral-200 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#D6006D]">
                    {lang === 'en' ? evt.kindLabelEn : evt.kindLabelEs}
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111111]">
                    {lang === 'en' ? evt.titleEn : evt.titleEs}
                  </h3>
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    {lang === 'en' ? evt.descriptionEn : evt.descriptionEs}
                  </p>
                  <div className="text-xs text-[#111111] font-medium pt-1">
                    {lang === 'en' ? evt.dateEn : evt.dateEs} · {lang === 'en' ? evt.modalityEn : evt.modalityEs}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Suscripción al newsletter */}
      <NewsletterSection />

      {/* 16. Preguntas frecuentes */}
      <section className="bg-white py-16 lg:py-20">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-semibold text-[#D6006D]">FAQ</p>
            <h2 className="font-display text-3xl font-bold text-[#111111]">
              {lang === 'en' ? 'Frequently Asked Questions' : 'Preguntas frecuentes'}
            </h2>
          </div>
          <div className="divide-y divide-neutral-200 border border-neutral-200 rounded-lg">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.qEs} className="bg-white">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-semibold text-sm sm:text-base text-[#111111]">
                      {lang === 'en' ? item.qEn : item.qEs}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#52525B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#D6006D]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#52525B] leading-relaxed">
                      {lang === 'en' ? item.aEn : item.aEs}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
