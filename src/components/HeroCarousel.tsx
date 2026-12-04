import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HERO_BANNERS } from '../data/content';

export const HeroCarousel: React.FC<{ onOpenNeedsSelector: () => void }> = ({ onOpenNeedsSelector }) => {
  const { lang, openQuoteModal } = useApp();
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isPaused || prefersReduced) return;

    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % HERO_BANNERS.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const banner = HERO_BANNERS[index];

  const prev = () => setIndex((i) => (i - 1 + HERO_BANNERS.length) % HERO_BANNERS.length);
  const next = () => setIndex((i) => (i + 1) % HERO_BANNERS.length);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  const handleBannerCta = () => {
    if (banner.opensNeedsSelector) {
      onOpenNeedsSelector();
    } else if (banner.targetService) {
      openQuoteModal(banner.targetService);
    } else {
      openQuoteModal();
    }
  };

  const ctaLabel = lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada';

  return (
    <section
      aria-roledescription="carousel"
      aria-label={lang === 'en' ? 'DIGIVANTEC Strategic Highlights' : 'Destacados estratégicos de DIGIVANTEC'}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className="bg-white border-b border-neutral-200 focus:outline-none"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[460px]">
          {/* Independent HTML Editorial Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wide text-[#52525B]">
              <span className="text-[#D6006D] tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(HERO_BANNERS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'en' ? banner.eyebrowEn : banner.eyebrowEs}</span>
            </div>

            <h1 className="font-display font-bold text-[#111111] tracking-tight leading-[1.08] text-[clamp(2.1rem,4vw,3.5rem)] max-w-2xl [text-wrap:balance]">
              {lang === 'en' ? (
                <>
                  {banner.titlePrefixEn}
                  <span className="text-[#D6006D]">{banner.titleHighlightEn}</span>
                  {banner.titleSuffixEn}
                </>
              ) : (
                <>
                  {banner.titlePrefixEs}
                  <span className="text-[#D6006D]">{banner.titleHighlightEs}</span>
                  {banner.titleSuffixEs}
                </>
              )}
            </h1>

            <p className="text-base sm:text-lg text-[#52525B] max-w-xl leading-relaxed">
              {lang === 'en' ? banner.descriptionEn : banner.descriptionEs}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleBannerCta}
                className="px-6 py-3.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6006D]"
              >
                {ctaLabel}
              </button>
              <span className="text-xs text-[#52525B]">
                {lang === 'en' ? 'Less guesswork. More strategy.' : 'Menos improvisación. Más estrategia.'}
              </span>
            </div>
          </div>

          {/* Composite Salima & Mango Editorial Stage */}
          <div
            className="lg:col-span-5 relative bg-[#F7F7F8] border border-neutral-200 rounded-lg p-4 sm:p-5"
            data-media-slot={banner.mediaSlotId}
          >
            <div className="relative h-[360px] sm:h-[420px] overflow-hidden rounded bg-[#E4E2E7] border border-neutral-200/80">
              {index === 0 ? (
                <div className="grid grid-cols-12 h-full">
                  <div className="col-span-7 h-full bg-[#E4E2E7] flex items-end justify-center overflow-hidden">
                    <img
                      src={banner.salimaImage}
                      alt="Salima Ballesteros, Fundadora y CEO de DIGIVANTEC"
                      className="h-full w-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="col-span-5 h-full bg-white/95 border-l border-neutral-200/80 p-3 flex flex-col justify-between">
                    <div className="rounded-md overflow-hidden border border-neutral-200 bg-[#F7F7F8] aspect-square">
                      <img
                        src={banner.mangoImage}
                        alt={lang === 'en' ? 'Mango, official corporate mascot of DIGIVANTEC' : 'Mango, mascota corporativa oficial de DIGIVANTEC'}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="space-y-1.5 pt-2 pb-1">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#D6006D]">
                        DIGIVANTEC
                      </div>
                      <p className="text-xs font-semibold text-[#111111] leading-snug">
                        {lang === 'en'
                          ? 'Strategy, Marketing & Sales'
                          : 'Estrategia, marketing y ventas'}
                      </p>
                      <p className="text-[11px] text-[#52525B] leading-snug">
                        {lang === 'en'
                          ? 'Salima Ballesteros & Mango'
                          : 'Salima Ballesteros y Mango'}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <img
                    src={banner.mangoImage}
                    alt={lang === 'en' ? banner.sceneCaptionEn : banner.sceneCaptionEs}
                    className="w-full h-full object-cover object-center"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute left-3 bottom-3 w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border-2 border-white shadow-md bg-[#E4E2E7]">
                    <img
                      src={banner.salimaImage}
                      alt="Salima Ballesteros — DIGIVANTEC"
                      className="w-full h-full object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </>
              )}
            </div>
            <p className="mt-3 text-xs text-[#52525B]">
              {lang === 'en' ? banner.sceneCaptionEn : banner.sceneCaptionEs}
            </p>
          </div>
        </div>

        {/* Accessible Carousel Controls */}
        <div className="mt-8 pt-6 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2" role="tablist" aria-label={lang === 'en' ? 'Slide indicators' : 'Indicadores de banner'}>
            {HERO_BANNERS.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                role="tab"
                aria-selected={idx === index}
                aria-label={`${lang === 'en' ? 'Banner' : 'Banner'} ${idx + 1}: ${lang === 'en' ? b.eyebrowEn : b.eyebrowEs}`}
                onClick={() => setIndex(idx)}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  idx === index ? 'w-8 bg-[#D6006D]' : 'w-2.5 bg-neutral-300 hover:bg-neutral-400'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? (lang === 'en' ? 'Resume carousel' : 'Reanudar carrusel') : (lang === 'en' ? 'Pause carousel' : 'Pausar carrusel')}
              className="p-2 border border-neutral-200 rounded hover:border-[#D6006D] text-[#111111] cursor-pointer"
            >
              {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label={lang === 'en' ? 'Previous banner' : 'Banner anterior'}
              className="p-2 border border-neutral-200 rounded hover:border-[#D6006D] text-[#111111] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={lang === 'en' ? 'Next banner' : 'Banner siguiente'}
              className="p-2 border border-neutral-200 rounded hover:border-[#D6006D] text-[#111111] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
