import React from 'react';
import {
  Compass,
  Globe,
  Filter,
  TrendingUp,
  GraduationCap,
  Users,
  Handshake,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SERVICE_COMPARATOR_ROLES } from '../data/content';
import { assetUrl } from '../lib/assets';

const ICONS = [
  Compass,
  TrendingUp,
  Globe,
  Filter,
  GraduationCap,
  Users,
  Handshake,
  MapPin,
];

export const ServiceComparator: React.FC = () => {
  const { lang, navigate, openQuoteModal } = useApp();

  return (
    <section className="bg-white border-b border-neutral-200 py-16 lg:py-20">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 space-y-12">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Functional Service Comparator' : 'Comparador funcional de servicios'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#111111] tracking-tight">
              {lang === 'en' ? 'Every business has different needs.' : 'No todos los negocios necesitan lo mismo.'}
            </h2>
            <p className="text-base text-[#52525B] max-w-2xl leading-relaxed">
              {lang === 'en'
                ? 'Marketing generates demand, sales funnels convert opportunities, websites provide infrastructure, and strategy decides the right sequence.'
                : 'Entender qué función cumple cada área evita contratar acciones aisladas sin impacto comercial.'}
            </p>
          </div>
          <div className="lg:col-span-4 flex items-center gap-4 bg-[#F7F7F8] border border-neutral-200 rounded-lg p-4">
            <img
              src={assetUrl('/assets/mango/mango-books.png')}
              alt="Mango explicando la función de cada servicio"
              className="w-20 h-20 rounded object-cover border border-neutral-200 shrink-0"
              referrerPolicy="no-referrer"
            />
            <p className="text-xs text-[#111111] leading-relaxed">
              {lang === 'en'
                ? 'You do not need to hire every service at once—only the ones that make strategic sense today.'
                : 'No necesitas contratar todos nuestros servicios. Necesitas identificar cuáles tienen sentido para tu empresa.'}
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICE_COMPARATOR_ROLES.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={item.id}
                className="bg-white border border-neutral-200 rounded-lg p-6 flex flex-col justify-between space-y-5 hover:border-[#D6006D] transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Icon className="w-5 h-5 text-[#D6006D]" strokeWidth={1.75} />
                    <span className="text-xs font-semibold text-[#52525B] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111111]">
                    {lang === 'en' ? item.titleEn : item.titleEs}
                  </h3>
                  <div className="text-xs font-semibold text-[#D6006D]">
                    {lang === 'en' ? item.roleEn : item.roleEs}
                  </div>
                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {lang === 'en' ? item.summaryEn : item.summaryEs}
                  </p>
                </div>

                {item.serviceId && (
                  <button
                    type="button"
                    onClick={() => navigate('service', { serviceId: item.serviceId })}
                    className="text-left text-xs font-semibold text-[#111111] hover:text-[#D6006D] cursor-pointer"
                  >
                    {lang === 'en' ? 'Explore service ->' : 'Explorar servicio ->'}
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-base font-medium text-[#111111] max-w-2xl">
            {lang === 'en'
              ? 'You do not need to buy all of our services. You need to identify which ones make sense for your company.'
              : 'No necesitas contratar todos nuestros servicios. Necesitas identificar cuáles tienen sentido para tu empresa.'}
          </p>
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'en' ? 'Request a Custom Quote' : 'Solicitar cotización personalizada'}
          </button>
        </div>
      </div>
    </section>
  );
};
