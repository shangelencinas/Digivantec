import React from 'react';
import { useApp } from '../context/AppContext';
import { assetUrl } from '../lib/assets';

const MANGO_EXPRESSIONS = [
  { img: assetUrl('/assets/mango/mango-expr-neutral.png'), es: 'Atento', en: 'Attentive' },
  { img: assetUrl('/assets/mango/mango-expr-wink.png'), es: 'Cómplice', en: 'Approachable' },
  { img: assetUrl('/assets/mango/mango-expr-hungry.png'), es: 'Curioso', en: 'Curious' },
  { img: assetUrl('/assets/mango/mango-expr-laugh.png'), es: 'Celebrando', en: 'Celebrating' },
  { img: assetUrl('/assets/mango/mango-expr-surprised.png'), es: 'Sorprendido', en: 'Surprised' },
  { img: assetUrl('/assets/mango/mango-expr-cool.png'), es: 'Estratégico', en: 'Strategic' },
];

export const AboutPage: React.FC = () => {
  const { lang, openQuoteModal } = useApp();

  return (
    <div className="bg-white">
      <section className="border-b border-neutral-200 py-14 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'About DIGIVANTEC' : 'Nosotros'}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#111111] tracking-tight leading-[1.1]">
              {lang === 'en' ? 'Strategy, Marketing & Sales.' : 'Estrategia, marketing y ventas.'}
            </h1>
            <p className="text-base sm:text-lg text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'DIGIVANTEC is a corporate growth firm dedicated to analyzing each organization’s true constraints before prescribing software, media budgets, training, or commercial operations.'
                : 'DIGIVANTEC es una firma especializada en estrategia, marketing, ventas, tecnología y crecimiento empresarial. Analizamos las necesidades particulares de cada empresa antes de recomendar una herramienta, canal de comunicación o inversión.'}
            </p>
            <div className="grid sm:grid-cols-3 gap-4 pt-2 text-sm">
              <div className="p-4 bg-[#F7F7F8] border border-neutral-200 rounded">
                <div className="font-semibold text-[#111111]">
                  {lang === 'en' ? 'Markets' : 'Mercados'}
                </div>
                <div className="text-xs text-[#52525B] mt-1">
                  {lang === 'en'
                    ? 'Mexico, United States, Canada & international firms entering North America'
                    : 'México, Estados Unidos, Canadá y empresas internacionales'}
                </div>
              </div>
              <div className="p-4 bg-[#F7F7F8] border border-neutral-200 rounded">
                <div className="font-semibold text-[#111111]">
                  {lang === 'en' ? 'Philosophy' : 'Enfoque'}
                </div>
                <div className="text-xs text-[#52525B] mt-1">
                  {lang === 'en' ? 'Less guesswork. More strategy.' : 'Menos improvisación. Más estrategia.'}
                </div>
              </div>
              <div className="p-4 bg-[#F7F7F8] border border-neutral-200 rounded">
                <div className="font-semibold text-[#111111]">
                  {lang === 'en' ? 'Autonomy' : 'Autonomía'}
                </div>
                <div className="text-xs text-[#52525B] mt-1">
                  {lang === 'en' ? 'We build capable teams, not dependencies.' : 'Construimos equipos, no dependencias.'}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#F7F7F8] border border-neutral-200 rounded-lg p-5">
            <img
              src={assetUrl('/assets/aistudio/Retrato_corporativo_con_rizos_y_magenta_ebe01769.png')}
              alt="Salima Ballesteros — Fundadora y CEO de DIGIVANTEC"
              className="w-full max-h-[460px] object-contain rounded bg-white border border-neutral-200"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Salima Bio & Mango Mascot */}
      <section className="bg-[#F7F7F8] border-b border-neutral-200 py-14 lg:py-20">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-4">
            <div className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Leadership' : 'Dirección general'}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#111111]">Salima Ballesteros</h2>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'Computer Systems Engineer, Founder and CEO of DIGIVANTEC. Specialist in aligning business strategy, technology architecture, marketing systems, internal team development, and commercial conversion.'
                : 'Ingeniera en Sistemas Computacionales, fundadora y CEO de DIGIVANTEC. Consultora especializada en alinear visión estratégica, desarrollo tecnológico, marketing, formación de equipos, vinculación empresarial y crecimiento comercial.'}
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold text-[#111111] pt-2">
              <a href="https://instagram.com/salima.digital" target="_blank" rel="noopener noreferrer" className="hover:text-[#D6006D]">
                Instagram: @salima.digital
              </a>
              <a href="https://instagram.com/digivantec" target="_blank" rel="noopener noreferrer" className="hover:text-[#D6006D]">
                Instagram: @digivantec
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-lg p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-4">
              <img
                src={assetUrl('/assets/mango/mango-main.png')}
                alt="Mango — Mascota corporativa oficial de DIGIVANTEC"
                className="w-20 h-20 rounded-lg object-cover border border-neutral-200 shrink-0"
                referrerPolicy="no-referrer"
              />
              <div>
                <div className="text-xs font-semibold text-[#D6006D]">
                  {lang === 'en' ? 'Official Corporate Mascot' : 'Mascota corporativa oficial'}
                </div>
                <h2 className="font-display text-2xl font-bold text-[#111111]">MANGO</h2>
              </div>
            </div>
            <p className="text-sm text-[#52525B] leading-relaxed">
              {lang === 'en'
                ? 'While Salima embodies DIGIVANTEC’s executive and engineering authority, Mango brings personality, intelligent wit, and clear guidance—helping prospects evaluate priorities without agency jargon.'
                : 'Mientras Salima representa la autoridad profesional y técnica de DIGIVANTEC, Mango aporta cercanía, criterio inteligente y toques de humor para orientar a cada empresa sin tanto rollo.'}
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5 pt-2">
              {MANGO_EXPRESSIONS.map((exp) => (
                <div key={exp.es} className="text-center space-y-1">
                  <img
                    src={exp.img}
                    alt={`Mango ${lang === 'en' ? exp.en : exp.es}`}
                    className="w-14 h-14 mx-auto rounded-full object-cover border border-[#D6006D]/40"
                    referrerPolicy="no-referrer"
                  />
                  <div className="text-[11px] text-[#52525B]">{lang === 'en' ? exp.en : exp.es}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 text-center">
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="px-6 py-3.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
        >
          {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
        </button>
      </section>
    </div>
  );
};
