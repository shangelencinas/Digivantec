import React from 'react';
import { ArrowRight, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getServiceById } from '../data/services';
import type { ServiceId } from '../lib/pricing';
import { QuoteEngine } from '../components/QuoteEngine';
import { assetUrl } from '../lib/assets';

export const ServiceDetailPage: React.FC<{ serviceId: ServiceId }> = ({ serviceId }) => {
  const { lang, navigate, openQuoteModal } = useApp();
  const svc = getServiceById(serviceId);
  const complementary = svc.complementaryIds.map((id) => getServiceById(id));

  const scrollToQuoter = () => {
    const el = document.getElementById('cotizador-servicio');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* Service Hero (No prices displayed!) */}
      <section className="border-b border-neutral-200 py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-3 text-xs font-semibold text-[#52525B]">
              <span className="text-[#D6006D] tabular-nums">{svc.order}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? svc.nameEn : svc.nameEs}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? svc.specialtyEn : svc.specialtyEs}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight leading-[1.1] [text-wrap:balance]">
              {lang === 'en' ? svc.headlineEn : svc.headlineEs}
            </h1>
            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">
              {lang === 'en' ? svc.descriptionEn : svc.descriptionEs}
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={scrollToQuoter}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
              </button>
              <button
                type="button"
                onClick={() => openQuoteModal(svc.id)}
                className="text-sm font-semibold text-[#111111] hover:text-[#D6006D] cursor-pointer"
              >
                {lang === 'en' ? 'Open quick quote modal ->' : 'Abrir cotizador en ventana ->'}
              </button>
            </div>
          </div>

          <div
            className="lg:col-span-5 bg-[#F7F7F8] border border-neutral-200 rounded-lg p-5 space-y-4"
            data-media-slot={svc.salimaSlotId}
          >
            <div className="relative h-72 rounded bg-white border border-neutral-200 overflow-hidden">
              <img
                src={svc.mangoImage}
                alt={`Mango — ${lang === 'en' ? svc.nameEn : svc.nameEs}`}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute left-3 bottom-3 w-20 h-20 rounded-lg overflow-hidden border-2 border-white shadow bg-white">
                <img
                  src={assetUrl('/assets/salima-portrait.png')}
                  alt="Salima Ballesteros"
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="text-xs text-[#111111] leading-relaxed">
              <strong className="text-[#D6006D]">
                {lang === 'en' ? 'Mango recommends: ' : 'Mango recomienda: '}
              </strong>
              {lang === 'en' ? svc.mangoTipEn : svc.mangoTipEs}
            </div>
          </div>
        </div>
      </section>

      {/* Problems Solved, Target Audience & When to Hire */}
      <section className="bg-[#F7F7F8] border-b border-neutral-200 py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-3 gap-6">
          <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              {lang === 'en' ? 'Business problems it solves' : 'Problemas empresariales que resuelve'}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#52525B]">
              {(lang === 'en' ? svc.problemsSolvedEn : svc.problemsSolvedEs).map((p) => (
                <li key={p} className="flex items-start gap-2">
                  <span className="text-[#D6006D] font-bold">·</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              {lang === 'en' ? 'Who this service is built for' : 'Dirigido a'}
            </h2>
            <ul className="space-y-2 text-sm text-[#52525B]">
              {(lang === 'en' ? svc.targetAudienceEn : svc.targetAudienceEs).map((t) => (
                <li key={t} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#D6006D] shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-neutral-200 rounded-lg p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#111111]">
              {lang === 'en' ? 'When it makes sense to engage' : 'Cuándo conviene contratarlo'}
            </h2>
            <ul className="space-y-2.5 text-sm text-[#52525B]">
              {(lang === 'en' ? svc.whenToHireEn : svc.whenToHireEs).map((w) => (
                <li key={w} className="flex items-start gap-2">
                  <span className="text-[#D6006D] font-bold">·</span>
                  <span>{w}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Solutions, Benefits, Differentiator & Exclusions */}
      <section className="bg-white border-b border-neutral-200 py-14 lg:py-16">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-[#111111]">
                {lang === 'en' ? 'Solutions & Deliverables' : 'Soluciones y entregables'}
              </h2>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {(lang === 'en' ? svc.solutionsEn : svc.solutionsEs).map((sol) => (
                  <div
                    key={sol}
                    className="p-3 rounded border border-neutral-200 bg-[#F7F7F8] text-sm font-medium text-[#111111]"
                  >
                    {sol}
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h3 className="font-display text-xl font-bold text-[#111111]">
                {lang === 'en' ? 'Key Benefits' : 'Beneficios'}
              </h3>
              <ul className="space-y-2 text-sm text-[#52525B]">
                {(lang === 'en' ? svc.benefitsEn : svc.benefitsEs).map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D6006D] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="p-6 rounded-lg border border-neutral-200 bg-[#F7F7F8] space-y-2">
              <div className="text-xs font-semibold text-[#D6006D]">
                {lang === 'en' ? 'Strategic Differentiator' : 'Diferenciador'}
              </div>
              <p className="text-base font-medium text-[#111111] leading-relaxed">
                {lang === 'en' ? svc.differentiatorEn : svc.differentiatorEs}
              </p>
            </div>

            <div className="p-6 rounded-lg border border-neutral-200 bg-white space-y-3">
              <h3 className="font-display text-lg font-bold text-[#111111]">
                {lang === 'en' ? 'Scope & Exclusions' : 'Alcance y exclusiones'}
              </h3>
              <ul className="space-y-2 text-sm text-[#52525B]">
                {(lang === 'en' ? svc.exclusionsEn : svc.exclusionsEs).map((ex) => (
                  <li key={ex} className="flex items-start gap-2">
                    <X className="w-4 h-4 text-neutral-400 shrink-0 mt-0.5" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-lg font-bold text-[#111111]">
                {lang === 'en' ? 'Complementary Services' : 'Servicios complementarios'}
              </h3>
              <div className="grid sm:grid-cols-3 gap-3">
                {complementary.map((comp) => (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => navigate('service', { serviceId: comp.id })}
                    className="text-left p-3.5 rounded border border-neutral-200 hover:border-[#D6006D] transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-[#D6006D]">{comp.order}</div>
                    <div className="text-sm font-semibold text-[#111111] mt-1">
                      {lang === 'en' ? comp.nameEn : comp.nameEs}
                    </div>
                    <div className="text-xs text-[#52525B] mt-1 inline-flex items-center gap-1">
                      <span>{lang === 'en' ? 'Explore' : 'Explorar'}</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQ */}
      {svc.faqs.length > 0 && (
        <section className="bg-[#F7F7F8] border-b border-neutral-200 py-12">
          <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-6">
            <h2 className="font-display text-2xl font-bold text-[#111111]">
              {lang === 'en' ? 'Service Questions' : 'Preguntas frecuentes del servicio'}
            </h2>
            <div className="space-y-3">
              {svc.faqs.map((faq) => (
                <div key={faq.qEs} className="bg-white border border-neutral-200 rounded-lg p-5 space-y-2">
                  <h3 className="font-semibold text-sm sm:text-base text-[#111111]">
                    {lang === 'en' ? faq.qEn : faq.qEs}
                  </h3>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {lang === 'en' ? faq.aEn : faq.aEs}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Embedded Service-Specific Quote Engine */}
      <section id="cotizador-servicio" className="bg-white py-16">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Custom Quote Request' : 'Cotizador específico'}
            </p>
            <h2 className="font-display text-3xl font-bold text-[#111111]">
              {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
            </h2>
            <p className="text-sm text-[#52525B]">
              {lang === 'en'
                ? 'Answer these project questions to receive a preliminary reference estimate before scheduling a call.'
                : 'Responde estas preguntas sobre tu proyecto para conocer una estimación preliminar antes de agendar una cita.'}
            </p>
          </div>
          <QuoteEngine initialService={svc.id} />
        </div>
      </section>
    </div>
  );
};
