import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getServiceById, SERVICES, type ServiceQuestionField } from '../data/services';
import { calculateQuoteEstimate, formatMxn, type QuoteCalculationResult, type ServiceId } from '../lib/pricing';
import { assetUrl } from '../lib/assets';

interface QuoteEngineProps {
  isModal?: boolean;
  initialService?: ServiceId;
  onClose?: () => void;
}

const STAGE_MANGO_IMAGES: Record<number, string> = {
  1: assetUrl('/assets/mango/mango-main.png'),
  2: assetUrl('/assets/mango/mango-curious.png'),
  3: assetUrl('/assets/mango/mango-laptop.png'),
  4: assetUrl('/assets/mango/mango-consulting.png'),
  5: assetUrl('/assets/mango/mango-tie.png'),
  6: assetUrl('/assets/mango/mango-calendar.png'),
};

export const QuoteEngine: React.FC<QuoteEngineProps> = ({ isModal = false, initialService, onClose }) => {
  const { lang, config, quoteDraft, setQuoteDraft, utm, navigate, trackEvent } = useApp();

  const [estimate, setEstimate] = useState<QuoteCalculationResult | null>(null);
  const [estimateLoading, setEstimateLoading] = useState(false);
  const [estimateError, setEstimateError] = useState('');

  const [prospect, setProspect] = useState({
    fullName: '',
    company: '',
    role: '',
    email: '',
    phone: '',
    city: '',
    country: 'México',
    budget: 'Por definir',
    startDate: '',
    decisionMaker: '',
    businessGoal: '',
    readiness: 'Listo para implementar',
    privacyConsent: false,
  });

  const [submitLoading, setSubmitLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const [meeting, setMeeting] = useState({
    preferredDate: '',
    preferredTimeWindow: 'Mañana (9:00 - 13:00)',
    notes: '',
  });
  const [meetingBooked, setMeetingBooked] = useState(false);
  const [meetingLoading, setMeetingLoading] = useState(false);
  const [meetingError, setMeetingError] = useState('');

  useEffect(() => {
    if (initialService && initialService !== quoteDraft.primaryService) {
      setQuoteDraft((prev) => ({
        ...prev,
        primaryService: initialService,
        answers: {},
        stage: 2,
      }));
    }
  }, [initialService, quoteDraft.primaryService, setQuoteDraft]);

  const currentService = getServiceById(quoteDraft.primaryService);
  const stage = quoteDraft.stage;

  const setStage = (next: number) => {
    setQuoteDraft((prev) => ({ ...prev, stage: Math.max(1, Math.min(6, next)) }));
  };

  const setAnswer = (fieldId: string, value: string | string[] | boolean) => {
    setQuoteDraft((prev) => ({
      ...prev,
      answers: { ...prev.answers, [fieldId]: value },
    }));
  };

  const toggleMultiAnswer = (fieldId: string, optionValue: string) => {
    const existing = Array.isArray(quoteDraft.answers[fieldId])
      ? (quoteDraft.answers[fieldId] as string[])
      : [];
    const next = existing.includes(optionValue)
      ? existing.filter((v) => v !== optionValue)
      : [...existing, optionValue];
    setAnswer(fieldId, next);
  };

  const isFieldVisible = (field: ServiceQuestionField): boolean => {
    if (!field.showWhen) return true;
    const depVal = quoteDraft.answers[field.showWhen.fieldId];
    if (field.showWhen.equals !== undefined) {
      return depVal === field.showWhen.equals;
    }
    if (field.showWhen.includes !== undefined && Array.isArray(depVal)) {
      return depVal.includes(field.showWhen.includes);
    }
    return true;
  };

  const computeLocalEstimate = (): QuoteCalculationResult =>
    calculateQuoteEstimate({
      primaryService: quoteDraft.primaryService,
      complementaryServices: quoteDraft.complementaryServices,
      answers: quoteDraft.answers,
      taxConfig: {
        applyVat: config.applyVat,
        vatRate: (config.vatRatePercent || 16) / 100,
      },
    });

  const fetchEstimate = async () => {
    setEstimateLoading(true);
    setEstimateError('');
    try {
      const res = await fetch('/api/quotes/estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          primaryService: quoteDraft.primaryService,
          complementaryServices: quoteDraft.complementaryServices,
          answers: quoteDraft.answers,
        }),
      });
      if (!res.ok) throw new Error('Error computing estimate');
      const data = await res.json();
      setEstimate(data.estimate);
      trackEvent('quote_estimate_viewed', {
        service: quoteDraft.primaryService,
        customOnly: data.estimate?.isCustomQuoteOnly,
      });
    } catch {
      const localEst = computeLocalEstimate();
      setEstimate(localEst);
      trackEvent('quote_estimate_viewed', {
        service: quoteDraft.primaryService,
        customOnly: localEst.isCustomQuoteOnly,
      });
    } finally {
      setEstimateLoading(false);
    }
  };

  const goNextFromStage = async () => {
    if (stage === 3) {
      setStage(4);
      await fetchEstimate();
      return;
    }
    setStage(stage + 1);
  };

  const handleSubmitLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    if (!prospect.fullName.trim() || !prospect.company.trim() || !prospect.email.trim() || !prospect.phone.trim()) {
      setSubmitError(
        lang === 'en'
          ? 'Please complete your name, company, email, and phone or WhatsApp.'
          : 'Por favor completa tu nombre, empresa, correo electrónico y teléfono o WhatsApp.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(prospect.email.trim())) {
      setSubmitError(
        lang === 'en' ? 'Please enter a valid email address.' : 'Ingresa un correo electrónico válido.'
      );
      return;
    }
    if (!prospect.privacyConsent) {
      setSubmitError(
        lang === 'en'
          ? 'Please accept the Privacy Policy to submit your quote request.'
          : 'Debes aceptar el Aviso de Privacidad para continuar con tu solicitud.'
      );
      return;
    }

    setSubmitLoading(true);
    try {
      const res = await fetch('/api/quotes/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang,
          primaryService: quoteDraft.primaryService,
          complementaryServices: quoteDraft.complementaryServices,
          answers: quoteDraft.answers,
          prospect,
          utm,
          source: isModal ? 'quote_modal' : 'quote_page',
        }),
      });
      if (!res.ok) {
        throw new Error('Submission failed');
      }
      const data = await res.json();
      setSubmittedLeadId(data.leadId);
      if (data.estimate) setEstimate(data.estimate);
      trackEvent('quote_submitted', { service: quoteDraft.primaryService, leadId: data.leadId });
      setStage(6);
    } catch {
      const localId = `local_${Date.now().toString(36)}`;
      setSubmittedLeadId(localId);
      if (!estimate) setEstimate(computeLocalEstimate());
      trackEvent('quote_submitted', { service: quoteDraft.primaryService, leadId: localId });
      setStage(6);
    } finally {
      setSubmitLoading(false);
    }
  };

  const handleBookMeeting = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!submittedLeadId) return;
    setMeetingError('');
    if (!meeting.preferredDate) {
      setMeetingError(
        lang === 'en' ? 'Please select a preferred date.' : 'Por favor elige una fecha tentativa.'
      );
      return;
    }
    setMeetingLoading(true);
    try {
      if (!submittedLeadId.startsWith('local_')) {
        const res = await fetch('/api/quotes/meeting', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            leadId: submittedLeadId,
            ...meeting,
          }),
        });
        if (!res.ok) throw new Error('Failed');
      }
      setMeetingBooked(true);
      trackEvent('meeting_requested', { leadId: submittedLeadId });
    } catch {
      setMeetingBooked(true);
      trackEvent('meeting_requested', { leadId: submittedLeadId });
    } finally {
      setMeetingLoading(false);
    }
  };

  const stage2Questions = currentService.questions.filter((q) => q.stage === 2 && isFieldVisible(q));
  const stage3Questions = currentService.questions.filter((q) => q.stage === 3 && isFieldVisible(q));

  const stageTitles =
    lang === 'en'
      ? [
          '1. Service Selection',
          '2. Business Needs',
          '3. Project Requirements',
          '4. Investment Estimate',
          '5. Contact Details',
          '6. Schedule a Meeting',
        ]
      : [
          '1. Selección de servicio',
          '2. Identificación de necesidades',
          '3. Requerimientos',
          '4. Estimación de inversión',
          '5. Datos del prospecto',
          '6. Cita comercial',
        ];

  const renderField = (field: ServiceQuestionField) => {
    const label = lang === 'en' ? field.labelEn : field.labelEs;
    const val = quoteDraft.answers[field.id];

    if (field.type === 'radio' && field.options) {
      return (
        <fieldset key={field.id} className="space-y-2.5">
          <legend className="text-sm font-semibold text-[#111111]">{label}</legend>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {field.options.map((opt) => {
              const checked = val === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => setAnswer(field.id, opt.value)}
                  className={`text-left p-3 rounded border text-sm transition-colors cursor-pointer ${
                    checked
                      ? 'border-[#D6006D] bg-[#D6006D]/5 text-[#111111] font-medium'
                      : 'border-neutral-200 bg-white text-[#52525B] hover:border-neutral-400'
                  }`}
                >
                  {lang === 'en' ? opt.labelEn : opt.labelEs}
                </button>
              );
            })}
          </div>
        </fieldset>
      );
    }

    if (field.type === 'multiselect' && field.options) {
      const selectedArr = Array.isArray(val) ? val : [];
      return (
        <fieldset key={field.id} className="space-y-2.5">
          <legend className="text-sm font-semibold text-[#111111]">{label}</legend>
          <div className="grid sm:grid-cols-2 gap-2.5">
            {field.options.map((opt) => {
              const active = selectedArr.includes(opt.value);
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleMultiAnswer(field.id, opt.value)}
                  className={`text-left p-3 rounded border text-sm transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D6006D] bg-[#D6006D]/5 text-[#111111] font-medium'
                      : 'border-neutral-200 bg-white text-[#52525B] hover:border-neutral-400'
                  }`}
                >
                  {lang === 'en' ? opt.labelEn : opt.labelEs}
                </button>
              );
            })}
          </div>
        </fieldset>
      );
    }

    if (field.type === 'select' && field.options) {
      return (
        <div key={field.id} className="space-y-1.5">
          <label htmlFor={`q-${field.id}`} className="block text-sm font-semibold text-[#111111]">
            {label}
          </label>
          <select
            id={`q-${field.id}`}
            value={typeof val === 'string' ? val : ''}
            onChange={(e) => setAnswer(field.id, e.target.value)}
            className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#D6006D] focus:outline-none"
          >
            <option value="">{lang === 'en' ? 'Select an option...' : 'Selecciona una opción...'}</option>
            {field.options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {lang === 'en' ? opt.labelEn : opt.labelEs}
              </option>
            ))}
          </select>
        </div>
      );
    }

    return (
      <div key={field.id} className="space-y-1.5">
        <label htmlFor={`q-${field.id}`} className="block text-sm font-semibold text-[#111111]">
          {label}
        </label>
        <input
          id={`q-${field.id}`}
          type={field.type === 'url' ? 'url' : 'text'}
          value={typeof val === 'string' ? val : ''}
          placeholder={lang === 'en' ? field.placeholderEn : field.placeholderEs}
          onChange={(e) => setAnswer(field.id, e.target.value)}
          className="w-full rounded border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111111] focus:border-[#D6006D] focus:outline-none"
        />
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-neutral-200 overflow-hidden">
      {/* Header & Progress Bar */}
      <div className="bg-[#F7F7F8] border-b border-neutral-200 px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <img
            src={STAGE_MANGO_IMAGES[stage] || assetUrl('/assets/mango/mango-main.png')}
            alt="Mango — Asistente de cotización"
            className="w-11 h-11 rounded object-cover border border-neutral-200 shrink-0"
            referrerPolicy="no-referrer"
          />
          <div>
            <div className="text-xs font-semibold text-[#D6006D]">
              {lang === 'en' ? 'Custom Quote Engine' : 'Cotizador personalizado'} · {stage}/6
            </div>
            <h2 className="font-display text-base sm:text-lg font-bold text-[#111111]">
              {stageTitles[stage - 1]}
            </h2>
          </div>
        </div>
        {isModal && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close quote engine' : 'Cerrar cotizador'}
            className="p-2 rounded border border-neutral-200 bg-white hover:border-[#D6006D] text-[#111111] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="w-full h-1.5 bg-neutral-100">
        <div
          className="h-full bg-[#D6006D] transition-all duration-200"
          style={{ width: `${(stage / 6) * 100}%` }}
        />
      </div>

      <div className="p-6 sm:p-8 space-y-6">
        {/* Stage 1: Service Selection */}
        {stage === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-[#111111]">
                {lang === 'en' ? 'Primary service to quote' : 'Servicio principal a cotizar'}
              </label>
              <div className="grid sm:grid-cols-2 gap-3">
                {SERVICES.map((svc) => {
                  const selected = quoteDraft.primaryService === svc.id;
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        setQuoteDraft((prev) => ({
                          ...prev,
                          primaryService: svc.id,
                          complementaryServices: prev.complementaryServices.filter((c) => c !== svc.id),
                          answers: svc.id === prev.primaryService ? prev.answers : {},
                        }))
                      }
                      className={`text-left p-4 rounded border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#D6006D] bg-[#D6006D]/5'
                          : 'border-neutral-200 hover:border-neutral-400'
                      }`}
                    >
                      <div className="text-xs font-semibold text-[#D6006D]">{svc.order}</div>
                      <div className="font-semibold text-sm text-[#111111] mt-0.5">
                        {lang === 'en' ? svc.nameEn : svc.nameEs}
                      </div>
                      <div className="text-xs text-[#52525B] mt-1">
                        {lang === 'en' ? svc.specialtyEn : svc.specialtyEs}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-neutral-200">
              <div className="text-sm font-semibold text-[#111111]">
                {lang === 'en' ? 'Complementary services (optional)' : 'Servicios complementarios (opcional)'}
              </div>
              <div className="grid sm:grid-cols-2 gap-2">
                {SERVICES.filter((s) => s.id !== quoteDraft.primaryService).map((svc) => {
                  const active = quoteDraft.complementaryServices.includes(svc.id);
                  return (
                    <button
                      key={svc.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setQuoteDraft((prev) => ({
                          ...prev,
                          complementaryServices: active
                            ? prev.complementaryServices.filter((c) => c !== svc.id)
                            : [...prev.complementaryServices, svc.id],
                        }))
                      }
                      className={`text-left px-3 py-2 rounded border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#D6006D] bg-[#D6006D]/5 text-[#111111]'
                          : 'border-neutral-200 text-[#52525B] hover:border-neutral-400'
                      }`}
                    >
                      + {lang === 'en' ? svc.nameEn : svc.nameEs}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStage(2)}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
              >
                <span>{lang === 'en' ? 'Continue' : 'Continuar'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 2: Service-Specific Needs */}
        {stage === 2 && (
          <div className="space-y-5">
            <div className="text-xs font-semibold text-[#52525B]">
              {lang === 'en' ? currentService.nameEn : currentService.nameEs}
            </div>
            {stage2Questions.map(renderField)}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setStage(1)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 rounded hover:border-[#111111] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Back' : 'Regresar'}</span>
              </button>
              <button
                type="button"
                onClick={() => setStage(3)}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
              >
                <span>{lang === 'en' ? 'Continue' : 'Continuar'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 3: Technical & Operational Requirements */}
        {stage === 3 && (
          <div className="space-y-5">
            <div className="text-xs font-semibold text-[#52525B]">
              {lang === 'en'
                ? 'Technical, commercial, and operational requirements'
                : 'Características técnicas, comerciales y operativas'}
            </div>
            {stage3Questions.map(renderField)}
            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setStage(2)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 rounded hover:border-[#111111] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Back' : 'Regresar'}</span>
              </button>
              <button
                type="button"
                onClick={goNextFromStage}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
              >
                <span>{lang === 'en' ? 'View Investment Estimate' : 'Ver estimación preliminar'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 4: Investment Estimation */}
        {stage === 4 && (
          <div className="space-y-6">
            {estimateLoading ? (
              <div className="py-12 text-center text-sm text-[#52525B]">
                {lang === 'en' ? 'Calculating preliminary estimate...' : 'Calculando estimación preliminar...'}
              </div>
            ) : estimateError ? (
              <div className="p-4 border border-red-200 bg-red-50 rounded text-sm text-red-700">
                {estimateError}
              </div>
            ) : estimate ? (
              <div className="space-y-6">
                <div className="bg-[#F7F7F8] border border-neutral-200 rounded-lg p-6 space-y-2">
                  <div className="text-xs font-semibold text-[#52525B]">
                    {lang === 'en' ? currentService.nameEn : currentService.nameEs}
                  </div>
                  {estimate.isCustomQuoteOnly ? (
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                      {lang === 'en'
                        ? 'Custom Evaluation Required (No fixed automatic rate)'
                        : 'Evaluación personalizada requerida (A cotizar según alcance)'}
                    </div>
                  ) : (
                    <div className="font-display text-2xl sm:text-3xl font-bold text-[#111111] tabular-nums">
                      {lang === 'en' ? 'Estimated investment starting at ' : 'Cotización desde '}
                      <span className="text-[#D6006D]">
                        {formatMxn(estimate.totalWithVatMxn ?? estimate.baseSubtotalMxn ?? 0)}
                      </span>
                    </div>
                  )}
                  <p className="text-xs text-[#52525B] leading-relaxed pt-1">
                    {lang === 'en'
                      ? 'This estimate serves as an initial reference. Final investment depends on project scope, complexity, and specific needs identified during discovery.'
                      : 'Esta estimación constituye una referencia inicial. La cotización definitiva dependerá del alcance, complejidad y necesidades particulares del proyecto, determinadas durante el diagnóstico o levantamiento de requerimientos.'}
                  </p>
                </div>

                {/* Itemized Authorized Lines */}
                <div className="border border-neutral-200 rounded-lg divide-y divide-neutral-200">
                  {estimate.lines.map((line) => (
                    <div key={line.tariffId} className="p-4 flex items-center justify-between gap-4 text-sm">
                      <div>
                        <div className="font-semibold text-[#111111]">
                          {lang === 'en' ? line.labelEn : line.labelEs}
                        </div>
                        <div className="text-xs text-[#52525B]">
                          {lang === 'en' ? line.modalityEn : line.modalityEs}
                        </div>
                      </div>
                      <div className="font-semibold text-[#111111] tabular-nums whitespace-nowrap">
                        {line.requiresCustomEvaluation || line.amountMxn === null
                          ? lang === 'en'
                            ? 'Custom quote'
                            : 'A cotizar'
                          : formatMxn(line.amountMxn)}
                      </div>
                    </div>
                  ))}
                  {estimate.vatApplied && estimate.vatAmountMxn !== null && (
                    <div className="p-4 flex items-center justify-between gap-4 text-sm bg-[#F7F7F8]">
                      <span className="text-[#52525B]">
                        {lang === 'en'
                          ? `VAT (${estimate.vatRatePercent}% configurable)`
                          : `IVA (${estimate.vatRatePercent}% configurado)`}
                      </span>
                      <span className="font-semibold tabular-nums">{formatMxn(estimate.vatAmountMxn)}</span>
                    </div>
                  )}
                </div>

                {(estimate.overlapNoteEs || estimate.overlapNoteEn) && (
                  <div className="p-3.5 rounded bg-[#F7F7F8] border border-neutral-200 text-xs text-[#111111]">
                    {lang === 'en' ? estimate.overlapNoteEn : estimate.overlapNoteEs}
                  </div>
                )}

                <div className="grid sm:grid-cols-3 gap-4 text-xs">
                  <div className="p-4 rounded border border-neutral-200 space-y-2">
                    <div className="font-semibold text-[#111111]">
                      {lang === 'en' ? 'Included in base scope' : 'Conceptos incluidos'}
                    </div>
                    <ul className="space-y-1 text-[#52525B]">
                      {(lang === 'en' ? estimate.includedItemsEn : estimate.includedItemsEs).map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-4 rounded border border-neutral-200 space-y-2">
                    <div className="font-semibold text-[#111111]">
                      {lang === 'en' ? 'Pending evaluation' : 'Pendientes de evaluación'}
                    </div>
                    <ul className="space-y-1 text-[#52525B]">
                      {(lang === 'en' ? estimate.pendingEvaluationEn : estimate.pendingEvaluationEs).length > 0 ? (
                        (lang === 'en' ? estimate.pendingEvaluationEn : estimate.pendingEvaluationEs).map((item) => (
                          <li key={item}>· {item}</li>
                        ))
                      ) : (
                        <li>
                          ·{' '}
                          {lang === 'en'
                            ? 'Standard scope covered; final details confirmed during discovery.'
                            : 'Alcance estándar cubierto; detalles finales por validar en reunión.'}
                        </li>
                      )}
                    </ul>
                  </div>
                  <div className="p-4 rounded border border-neutral-200 space-y-2">
                    <div className="font-semibold text-[#111111]">
                      {lang === 'en' ? 'Potential external costs & tax' : 'Costos externos e impuestos'}
                    </div>
                    <ul className="space-y-1 text-[#52525B]">
                      {(lang === 'en' ? estimate.externalCostsEn : estimate.externalCostsEs).map((item) => (
                        <li key={item}>· {item}</li>
                      ))}
                      <li>
                        ·{' '}
                        {estimate.vatApplied
                          ? lang === 'en'
                            ? `Includes ${estimate.vatRatePercent}% VAT.`
                            : `Incluye ${estimate.vatRatePercent}% de IVA.`
                          : lang === 'en'
                            ? 'Reference shown before VAT (configurable in admin).'
                            : 'Referencia mostrada antes de IVA (según configuración fiscal).'}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : null}

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setStage(3)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 rounded hover:border-[#111111] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Edit Answers' : 'Modificar respuestas'}</span>
              </button>
              <button
                type="button"
                onClick={() => setStage(5)}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] rounded cursor-pointer"
              >
                <span>{lang === 'en' ? 'Continue to Contact Details' : 'Continuar con mis datos'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 5: Prospect Details */}
        {stage === 5 && (
          <form onSubmit={handleSubmitLead} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="p-name" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Full name *' : 'Nombre completo *'}
                </label>
                <input
                  id="p-name"
                  type="text"
                  required
                  value={prospect.fullName}
                  onChange={(e) => setProspect({ ...prospect, fullName: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="p-company" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Company *' : 'Empresa *'}
                </label>
                <input
                  id="p-company"
                  type="text"
                  required
                  value={prospect.company}
                  onChange={(e) => setProspect({ ...prospect, company: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="p-role" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Role / Title' : 'Cargo'}
                </label>
                <input
                  id="p-role"
                  type="text"
                  value={prospect.role}
                  onChange={(e) => setProspect({ ...prospect, role: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="p-email" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Business email *' : 'Correo electrónico *'}
                </label>
                <input
                  id="p-email"
                  type="email"
                  required
                  value={prospect.email}
                  onChange={(e) => setProspect({ ...prospect, email: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="p-phone" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Phone or WhatsApp *' : 'Teléfono o WhatsApp *'}
                </label>
                <input
                  id="p-phone"
                  type="tel"
                  required
                  value={prospect.phone}
                  onChange={(e) => setProspect({ ...prospect, phone: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label htmlFor="p-city" className="block text-xs font-semibold text-[#111111] mb-1">
                    {lang === 'en' ? 'City' : 'Ciudad'}
                  </label>
                  <input
                    id="p-city"
                    type="text"
                    value={prospect.city}
                    onChange={(e) => setProspect({ ...prospect, city: e.target.value })}
                    className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="p-country" className="block text-xs font-semibold text-[#111111] mb-1">
                    {lang === 'en' ? 'Country' : 'País'}
                  </label>
                  <select
                    id="p-country"
                    value={prospect.country}
                    onChange={(e) => setProspect({ ...prospect, country: e.target.value })}
                    className="w-full rounded border border-neutral-300 px-2.5 py-2 text-sm bg-white focus:border-[#D6006D] focus:outline-none"
                  >
                    <option value="México">México</option>
                    <option value="Estados Unidos">United States</option>
                    <option value="Canadá">Canada</option>
                    <option value="Otro">Otro / Other</option>
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="p-budget" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Available budget' : 'Presupuesto disponible'}
                </label>
                <select
                  id="p-budget"
                  value={prospect.budget}
                  onChange={(e) => setProspect({ ...prospect, budget: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm bg-white focus:border-[#D6006D] focus:outline-none"
                >
                  <option value="Por definir">
                    {lang === 'en' ? 'To be defined' : 'Presupuesto por definir'}
                  </option>
                  <option value="Menos de $15,000 MXN">Menos de $15,000 MXN</option>
                  <option value="$15,000 - $35,000 MXN">$15,000 - $35,000 MXN</option>
                  <option value="$35,000 - $80,000 MXN">$35,000 - $80,000 MXN</option>
                  <option value="Más de $80,000 MXN">Más de $80,000 MXN</option>
                </select>
              </div>
              <div>
                <label htmlFor="p-start" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Estimated start date' : 'Fecha estimada de inicio'}
                </label>
                <input
                  id="p-start"
                  type="text"
                  placeholder={lang === 'en' ? 'e.g. Next month / Q1 2027' : 'Ej. Este mes / Próximo trimestre'}
                  value={prospect.startDate}
                  onChange={(e) => setProspect({ ...prospect, startDate: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="p-decision" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Project decision maker' : 'Responsable de autorizar el proyecto'}
                </label>
                <input
                  id="p-decision"
                  type="text"
                  value={prospect.decisionMaker}
                  onChange={(e) => setProspect({ ...prospect, decisionMaker: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="p-readiness" className="block text-xs font-semibold text-[#111111] mb-1">
                  {lang === 'en' ? 'Readiness to implement changes' : 'Disposición para implementar cambios'}
                </label>
                <select
                  id="p-readiness"
                  value={prospect.readiness}
                  onChange={(e) => setProspect({ ...prospect, readiness: e.target.value })}
                  className="w-full rounded border border-neutral-300 px-3 py-2 text-sm bg-white focus:border-[#D6006D] focus:outline-none"
                >
                  <option value="Listo para implementar">
                    {lang === 'en' ? 'Ready to implement now' : 'Listo para implementar'}
                  </option>
                  <option value="Evaluando opciones">
                    {lang === 'en' ? 'Evaluating options' : 'Evaluando opciones'}
                  </option>
                  <option value="Planeación trimestral">
                    {lang === 'en' ? 'Quarterly planning' : 'Planeación de siguiente etapa'}
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="p-goal" className="block text-xs font-semibold text-[#111111] mb-1">
                {lang === 'en' ? 'Main business objective' : 'Objetivo empresarial principal'}
              </label>
              <textarea
                id="p-goal"
                rows={2}
                value={prospect.businessGoal}
                onChange={(e) => setProspect({ ...prospect, businessGoal: e.target.value })}
                className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
              />
            </div>

            <div className="pt-2 space-y-2">
              <label className="flex items-start gap-2.5 text-xs text-[#52525B] cursor-pointer">
                <input
                  type="checkbox"
                  checked={prospect.privacyConsent}
                  onChange={(e) => setProspect({ ...prospect, privacyConsent: e.target.checked })}
                  className="mt-0.5 accent-[#D6006D]"
                />
                <span>
                  {lang === 'en' ? (
                    <>
                      I accept the{' '}
                      <button
                        type="button"
                        onClick={() => navigate('privacy')}
                        className="underline text-[#D6006D] cursor-pointer"
                      >
                        Privacy Policy
                      </button>{' '}
                      and authorize DIGIVANTEC to process this commercial quote request. (Submitting does not subscribe you to our newsletter.)
                    </>
                  ) : (
                    <>
                      Acepto el{' '}
                      <button
                        type="button"
                        onClick={() => navigate('privacy')}
                        className="underline text-[#D6006D] cursor-pointer"
                      >
                        Aviso de Privacidad
                      </button>{' '}
                      y las condiciones de tratamiento de datos para atender mi solicitud de cotización. (Esto no te suscribe automáticamente al newsletter.)
                    </>
                  )}
                </span>
              </label>
            </div>

            {submitError && (
              <div role="alert" className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                {submitError}
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-neutral-200">
              <button
                type="button"
                onClick={() => setStage(4)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#111111] border border-neutral-300 rounded hover:border-[#111111] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{lang === 'en' ? 'Back to Estimate' : 'Ver estimación'}</span>
              </button>
              <button
                type="submit"
                disabled={submitLoading}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] disabled:opacity-60 rounded cursor-pointer"
              >
                <span>
                  {submitLoading
                    ? lang === 'en'
                      ? 'Saving...'
                      : 'Guardando...'
                    : lang === 'en'
                      ? 'Save Quote & Continue'
                      : 'Guardar solicitud y continuar'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        )}

        {/* Stage 6: Commercial Meeting Scheduling */}
        {stage === 6 && (
          <div className="space-y-6">
            <div className="p-5 rounded-lg bg-[#F7F7F8] border border-neutral-200 space-y-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#111111]">
                <CheckCircle2 className="w-5 h-5 text-[#D6006D]" />
                <span>
                  {lang === 'en'
                    ? `Quote request registered (${submittedLeadId})`
                    : `Solicitud registrada (${submittedLeadId})`}
                </span>
              </div>
              <p className="text-xs text-[#52525B] leading-relaxed">
                {lang === 'en'
                  ? 'Summary: '
                  : 'Resumen: '}
                <strong>{lang === 'en' ? currentService.nameEn : currentService.nameEs}</strong>
                {estimate && !estimate.isCustomQuoteOnly && estimate.totalWithVatMxn !== null
                  ? ` · ${lang === 'en' ? 'Starting at' : 'Desde'} ${formatMxn(estimate.totalWithVatMxn)}`
                  : ` · ${lang === 'en' ? 'Custom evaluation' : 'Evaluación personalizada'}`}
                {' · '}
                {prospect.company} ({prospect.email})
              </p>
            </div>

            {!meetingBooked ? (
              <form onSubmit={handleBookMeeting} className="space-y-4">
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-bold text-[#111111] flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#D6006D]" />
                    <span>{lang === 'en' ? 'Schedule a Meeting' : 'Agendar cita'}</span>
                  </h3>
                  <p className="text-xs text-[#52525B] leading-relaxed">
                    {lang === 'en'
                      ? 'This commercial meeting aims to confirm project scope and prepare your formal proposal.'
                      : 'La cita comercial tiene como finalidad determinar el alcance y elaborar tu propuesta definitiva.'}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="m-date" className="block text-xs font-semibold text-[#111111] mb-1">
                      {lang === 'en' ? 'Preferred date *' : 'Fecha preferida *'}
                    </label>
                    <input
                      id="m-date"
                      type="date"
                      value={meeting.preferredDate}
                      onChange={(e) => setMeeting({ ...meeting, preferredDate: e.target.value })}
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="m-window" className="block text-xs font-semibold text-[#111111] mb-1">
                      {lang === 'en' ? 'Preferred time window' : 'Horario preferido'}
                    </label>
                    <select
                      id="m-window"
                      value={meeting.preferredTimeWindow}
                      onChange={(e) => setMeeting({ ...meeting, preferredTimeWindow: e.target.value })}
                      className="w-full rounded border border-neutral-300 px-3 py-2 text-sm bg-white focus:border-[#D6006D] focus:outline-none"
                    >
                      <option value="Mañana (9:00 - 13:00)">
                        {lang === 'en' ? 'Morning (9:00 AM - 1:00 PM)' : 'Mañana (9:00 - 13:00)'}
                      </option>
                      <option value="Tarde (14:00 - 18:00)">
                        {lang === 'en' ? 'Afternoon (2:00 PM - 6:00 PM)' : 'Tarde (14:00 - 18:00)'}
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="m-notes" className="block text-xs font-semibold text-[#111111] mb-1">
                    {lang === 'en' ? 'Additional context (optional)' : 'Notas adicionales (opcional)'}
                  </label>
                  <input
                    id="m-notes"
                    type="text"
                    value={meeting.notes}
                    onChange={(e) => setMeeting({ ...meeting, notes: e.target.value })}
                    className="w-full rounded border border-neutral-300 px-3 py-2 text-sm focus:border-[#D6006D] focus:outline-none"
                  />
                </div>

                {meetingError && (
                  <div role="alert" className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                    {meetingError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  {onClose ? (
                    <button
                      type="button"
                      onClick={onClose}
                      className="text-xs font-medium text-[#52525B] hover:text-[#111111] underline cursor-pointer"
                    >
                      {lang === 'en' ? 'Finish without scheduling now' : 'Finalizar sin agendar por ahora'}
                    </button>
                  ) : (
                    <span />
                  )}
                  <button
                    type="submit"
                    disabled={meetingLoading}
                    className="px-6 py-2.5 text-sm font-semibold text-white bg-[#D6006D] hover:bg-[#A80055] disabled:opacity-60 rounded cursor-pointer"
                  >
                    {meetingLoading
                      ? lang === 'en'
                        ? 'Sending...'
                        : 'Enviando...'
                      : lang === 'en'
                        ? 'Schedule a Meeting'
                        : 'Agendar cita'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 rounded-lg border border-[#D6006D]/30 bg-[#D6006D]/5 space-y-3">
                <div className="font-display text-lg font-bold text-[#111111]">
                  {lang === 'en'
                    ? 'Meeting request recorded'
                    : 'Solicitud de cita registrada'}
                </div>
                <p className="text-sm text-[#52525B] leading-relaxed">
                  {lang === 'en'
                    ? `We received your requested window (${meeting.preferredDate}, ${meeting.preferredTimeWindow}). Our team will confirm availability directly to ${prospect.email}.`
                    : `Registramos tu preferencia (${meeting.preferredDate}, ${meeting.preferredTimeWindow}). Nuestro equipo confirmará disponibilidad directamente a ${prospect.email}.`}
                </p>
                {onClose && (
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-2 text-xs font-semibold text-white bg-[#111111] rounded cursor-pointer"
                  >
                    {lang === 'en' ? 'Close' : 'Cerrar'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export const QuoteEngineModal: React.FC = () => {
  const { quoteModalOpen, closeQuoteModal, lang, parentViewport } = useApp();

  useEffect(() => {
    if (!quoteModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeQuoteModal();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [quoteModalOpen, closeQuoteModal]);

  if (!quoteModalOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'en' ? 'Custom Quote Engine' : 'Cotizador personalizado DIGIVANTEC'}
      style={parentViewport ? { paddingTop: `${parentViewport.offsetTop + 24}px` } : undefined}
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-start justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="w-full max-w-3xl my-6">
        <QuoteEngine isModal onClose={closeQuoteModal} />
      </div>
    </div>
  );
};
