import React, { useMemo, useState } from 'react';
import { Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { BUSINESS_SITUATIONS, recommendServices, type SituationId } from '../lib/recommender';
import { getServiceById } from '../data/services';
import { assetUrl } from '../lib/assets';

export const NeedsSelector: React.FC = () => {
  const { lang, openQuoteModal, navigate, trackEvent } = useApp();
  const [selected, setSelected] = useState<SituationId[]>([]);

  const toggleSituation = (id: SituationId) => {
    setSelected((prev) => {
      const next = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      trackEvent('recommender_interaction', { count: next.length, last: id });
      return next;
    });
  };

  const recommendation = useMemo(() => recommendServices(selected), [selected]);

  const primarySvc = recommendation ? getServiceById(recommendation.primaryService) : null;
  const complementarySvcs = recommendation
    ? recommendation.complementaryServices.map((id) => getServiceById(id))
    : [];

  return (
    <section id="selector-necesidades" className="bg-[#F7F7F8] border-b border-neutral-200 py-16 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left: Selector Matrix */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-wide text-[#D6006D]">
                {lang === 'en' ? 'Smart Needs Selector' : 'Selector inteligente de necesidades'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
                {lang === 'en' ? 'Mango helps you find the right solution.' : 'Mango te ayuda a elegir.'}
              </h2>
              <p className="text-base text-[#52525B]">
                {lang === 'en'
                  ? 'What does your business need right now? Select one or more situations to receive a clear preliminary recommendation.'
                  : '¿Qué necesita tu negocio en este momento? Selecciona una o varias situaciones para orientar tu punto de partida.'}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-2.5">
              {BUSINESS_SITUATIONS.map((item) => {
                const isSelected = selected.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleSituation(item.id)}
                    className={`flex items-start gap-3 text-left p-3.5 rounded border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-white border-[#D6006D] text-[#111111] shadow-xs'
                        : 'bg-white/80 border-neutral-200 text-[#111111] hover:border-neutral-400'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-4 h-4 rounded-xs border flex items-center justify-center shrink-0 ${
                        isSelected
                          ? 'bg-[#D6006D] border-[#D6006D] text-white'
                          : 'border-neutral-300 bg-white'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                    </span>
                    <span className="text-sm font-medium leading-snug">
                      {lang === 'en' ? item.labelEn : item.labelEs}
                    </span>
                  </button>
                );
              })}
            </div>

            {selected.length > 0 && (
              <button
                type="button"
                onClick={() => setSelected([])}
                className="text-xs font-medium text-[#52525B] hover:text-[#D6006D] underline cursor-pointer"
              >
                {lang === 'en' ? 'Clear selection' : 'Limpiar selección'}
              </button>
            )}
          </div>

          {/* Right: Mango Recommendation Panel */}
          <div className="lg:col-span-5 bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-4">
              <img
                src={recommendation ? recommendation.mangoImage : assetUrl('/assets/mango/mango-thinking.png')}
                alt="Mango — Consultor estratégico de DIGIVANTEC"
                className="w-20 h-20 rounded-lg object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-semibold text-[#D6006D]">
                  {lang === 'en' ? 'Mango recommends' : 'Mango recomienda'}
                </div>
                <h3 className="font-display text-xl font-bold text-[#111111] mt-0.5">
                  {primarySvc
                    ? lang === 'en'
                      ? primarySvc.nameEn
                      : primarySvc.nameEs
                    : lang === 'en'
                      ? 'Select your current situation'
                      : 'Cuéntanos qué sucede hoy'}
                </h3>
              </div>
            </div>

            {recommendation && primarySvc ? (
              <div className="space-y-5">
                <p className="text-sm text-[#111111] leading-relaxed font-medium">
                  {lang === 'en' ? recommendation.mangoMessageEn : recommendation.mangoMessageEs}
                </p>

                <div className="pt-4 border-t border-neutral-200 space-y-2">
                  <div className="text-xs font-semibold text-[#52525B]">
                    {lang === 'en' ? 'Primary starting point' : 'Servicio principal sugerido'}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-[#111111]">
                      {lang === 'en' ? primarySvc.nameEn : primarySvc.nameEs}
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('service', { serviceId: primarySvc.id })}
                      className="text-xs font-semibold text-[#D6006D] hover:underline cursor-pointer"
                    >
                      {lang === 'en' ? 'View service details' : 'Ver detalle'}
                    </button>
                  </div>
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    {lang === 'en' ? recommendation.rationaleEn : recommendation.rationaleEs}
                  </p>
                </div>

                {complementarySvcs.length > 0 && (
                  <div className="pt-4 border-t border-neutral-200 space-y-2">
                    <div className="text-xs font-semibold text-[#52525B]">
                      {lang === 'en' ? 'Complementary options (when justified)' : 'Servicios complementarios'}
                    </div>
                    <ul className="space-y-1.5 text-sm text-[#111111]">
                      {complementarySvcs.map((comp) => (
                        <li key={comp.id} className="flex items-center justify-between gap-2">
                          <span>· {lang === 'en' ? comp.nameEn : comp.nameEs}</span>
                          <button
                            type="button"
                            onClick={() => navigate('service', { serviceId: comp.id })}
                            className="text-xs text-[#52525B] hover:text-[#D6006D] cursor-pointer"
                          >
                            {lang === 'en' ? 'Explore' : 'Explorar'}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="pt-2 space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(primarySvc.id, recommendation.complementaryServices)
                    }
                    className="w-full py-3.5 px-5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors cursor-pointer"
                  >
                    {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
                  </button>
                  <p className="text-[11px] text-[#52525B] leading-relaxed">
                    {lang === 'en'
                      ? 'Note: This orientation guides your quote request and does not replace a formal paid strategic diagnostic.'
                      : 'Nota: Esta orientación guía tu cotización y no sustituye una sesión formal de diagnóstico estratégico profesional.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-sm text-[#52525B]">
                <p className="leading-relaxed">
                  {lang === 'en'
                    ? 'Not every business problem is solved with ads or a new website. Choose one or more situations on the left so Mango can suggest a logical starting point.'
                    : 'No todos los problemas empresariales se resuelven con publicidad o cambiando la página web. Elige una o varias situaciones a la izquierda para sugerirte un punto de partida lógico.'}
                </p>
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="w-full py-3 px-4 text-sm font-semibold text-[#111111] bg-[#F7F7F8] hover:bg-neutral-200 border border-neutral-300 rounded transition-colors cursor-pointer"
                >
                  {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
