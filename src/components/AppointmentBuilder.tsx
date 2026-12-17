import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, ArrowUpRight, Check, Clock, RotateCcw, Sparkles } from 'lucide-react';
import {
  SERVICES,
  SERVICE_CATEGORIES,
  formatDuration,
  type ServiceItem,
} from '../data/services';
import { usePageTransition } from '../context/usePageTransition';
import { EditorialEyebrow } from './MotionPrimitives';

export function AppointmentBuilder({
  selectedIds: controlledIds,
  onToggleService,
  onReset,
}: {
  selectedIds?: string[];
  onToggleService?: (id: string) => void;
  onReset?: () => void;
} = {}) {
  const { navigateTo } = usePageTransition();
  const prefersReduced = useReducedMotion();
  const [internalIds, setInternalIds] = useState<string[]>(['taglio-donna', 'piega']);
  const selectedIds = controlledIds ?? internalIds;

  const toggleService = (id: string) => {
    if (onToggleService) {
      onToggleService(id);
      return;
    }
    setInternalIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetSelection = () => {
    if (onReset) {
      onReset();
      return;
    }
    setInternalIds([]);
  };

  const selectedServices = useMemo(
    () => SERVICES.filter((s) => selectedIds.includes(s.id)),
    [selectedIds]
  );

  const summary = useMemo(() => {
    let baseTotal = 0;
    let totalMinutes = 0;
    let hasQuoteServices = false;
    let hasVariableDuration = false;
    let hasFromPrice = false;

    for (const s of selectedServices) {
      if (s.priceMin !== null) {
        baseTotal += s.priceMin;
        if (s.priceIsFrom) hasFromPrice = true;
      } else {
        hasQuoteServices = true;
      }
      if (s.durationMinutes !== null) {
        totalMinutes += s.durationMinutes;
      } else {
        hasVariableDuration = true;
      }
    }

    return {
      baseTotal,
      totalMinutes,
      hasQuoteServices,
      hasVariableDuration,
      hasFromPrice,
    };
  }, [selectedServices]);

  const handleProceed = () => {
    if (selectedServices.length === 0) {
      navigateTo('/contatti');
      return;
    }

    const lines = selectedServices.map(
      (s) => `- ${s.name} (${s.priceDisplay} · ${s.durationDisplay})`
    );
    const priceLine =
      summary.baseTotal > 0
        ? `Stima indicativa: a partire da €${summary.baseTotal.toFixed(2).replace('.', ',')}${
            summary.hasQuoteServices ? ' + servizi su preventivo/in salone' : ''
          }`
        : 'Servizi selezionati su preventivo / valutazione in salone';

    const durationLine =
      summary.totalMinutes > 0
        ? `Durata stimata: ${formatDuration(summary.totalMinutes)}${
            summary.hasVariableDuration ? ' + tempi variabili su consulenza' : ''
          }`
        : 'Durata variabile su consulenza';

    const prefilledNotes = [
      'Composizione appuntamento richiesta dal listino:',
      ...lines,
      '',
      priceLine,
      durationLine,
    ].join('\n');

    navigateTo('/contatti', {
      state: {
        preselectedService: selectedServices[0]?.name ?? '',
        prefilledNotes,
      },
    });
  };

  return (
    <section
      id="componi-appuntamento"
      className="bg-[#F3ECDF] py-20 sm:py-28 border-t border-[#B08A4F]/30"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <EditorialEyebrow>PERCORSO SU MISURA</EditorialEyebrow>
          <h2 className="mt-4 font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-[#1C130C]">
            Componi il tuo appuntamento
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#46382B] leading-relaxed">
            Seleziona uno o più servizi per ottenere una stima indicativa di investimento e durata
            complessiva sommando i tempi dei singoli rituali. Al termine potrai inviare la tua
            selezione direttamente al salone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left: Selectable Chips grouped by category */}
          <div className="lg:col-span-7 space-y-8">
            {SERVICE_CATEGORIES.map((category) => {
              const items = SERVICES.filter((s) => s.category === category);
              return (
                <div key={category} className="border-b border-[#B08A4F]/20 pb-7 last:border-b-0">
                  <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8F6C35] mb-4">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2.5">
                    {items.map((service: ServiceItem) => {
                      const active = selectedIds.includes(service.id);
                      return (
                        <button
                          key={service.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleService(service.id)}
                          className={`group inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left transition-all duration-200 ${
                            active
                              ? 'bg-[#1C130C] border-[#1C130C] text-[#F6F1E7] shadow-sm'
                              : 'bg-[#FDFBF7] border-[#B08A4F]/40 text-[#1C130C] hover:border-[#1C130C]'
                          }`}
                        >
                          <span
                            className={`flex h-4 w-4 items-center justify-center rounded-full border transition-colors ${
                              active
                                ? 'border-[#B08A4F] bg-[#B08A4F] text-[#1C130C]'
                                : 'border-[#B08A4F]/50 text-transparent'
                            }`}
                          >
                            <Check className="h-2.5 w-2.5" aria-hidden="true" />
                          </span>
                          <span className="text-xs sm:text-sm font-medium">{service.name}</span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              active ? 'text-[#DCCDB4]' : 'text-[#76624E]'
                            }`}
                          >
                            {service.priceDisplay}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Summary Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <div className="border border-[#B08A4F]/45 bg-[#FDFBF7] p-6 sm:p-8 shadow-[0_20px_50px_rgba(28,19,12,0.06)]">
              <div className="flex items-center justify-between border-b border-[#B08A4F]/25 pb-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#B08A4F]" aria-hidden="true" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F6C35]">
                    Riepilogo Indicativo
                  </span>
                </div>
                {selectedServices.length > 0 && (
                  <button
                    type="button"
                    onClick={resetSelection}
                    className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] text-[#76624E] hover:text-[#1C130C] transition-colors"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    <span>Azzera</span>
                  </button>
                )}
              </div>

              {/* Selected services list */}
              <div className="py-5 min-h-[140px]">
                {selectedServices.length === 0 ? (
                  <p className="font-editorial italic text-xl text-[#76624E] py-6">
                    Seleziona uno o più servizi dalla lista per stimare tempi e importo indicativo.
                  </p>
                ) : (
                  <ul className="space-y-3">
                    <AnimatePresence initial={false}>
                      {selectedServices.map((s) => (
                        <motion.li
                          key={s.id}
                          layout={!prefersReduced}
                          initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.2 }}
                          className="flex items-baseline justify-between gap-4 text-sm border-b border-[#E9DFCE] pb-2.5 last:border-b-0"
                        >
                          <div>
                            <span className="font-medium text-[#1C130C]">{s.name}</span>
                            <span className="block text-[11px] text-[#76624E]">
                              {s.durationDisplay}
                            </span>
                          </div>
                          <span className="font-editorial text-lg text-[#1C130C] whitespace-nowrap tabular-nums">
                            {s.priceDisplay}
                          </span>
                        </motion.li>
                      ))}
                    </AnimatePresence>
                  </ul>
                )}
              </div>

              {/* Totals */}
              <div className="border-t border-[#B08A4F]/35 pt-5 space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#5C4B3B]">
                    Totale indicativo
                  </span>
                  <motion.span
                    key={`${summary.baseTotal}-${summary.hasQuoteServices}`}
                    initial={prefersReduced ? false : { opacity: 0.4, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-editorial text-3xl sm:text-4xl text-[#1C130C] tabular-nums"
                  >
                    {selectedServices.length === 0
                      ? '€0,00'
                      : summary.baseTotal > 0
                        ? `a partire da €${summary.baseTotal.toFixed(2).replace('.', ',')}`
                        : 'Su preventivo'}
                  </motion.span>
                </div>

                <div className="flex items-center justify-between gap-4 text-sm text-[#46382B]">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#5C4B3B]">
                    <Clock className="h-3.5 w-3.5 text-[#B08A4F]" aria-hidden="true" />
                    <span>Durata stimata</span>
                  </span>
                  <span className="font-medium text-[#1C130C]">
                    {selectedServices.length === 0
                      ? '—'
                      : summary.totalMinutes > 0
                        ? `${formatDuration(summary.totalMinutes)}${
                            summary.hasVariableDuration ? ' + variabile' : ''
                          }`
                        : 'Variabile su consulenza'}
                  </span>
                </div>

                {(summary.hasQuoteServices || summary.hasVariableDuration) &&
                  selectedServices.length > 0 && (
                    <div className="flex items-start gap-2.5 bg-[#F3ECDF] border border-[#B08A4F]/35 p-3.5 text-xs text-[#46382B] leading-relaxed">
                      <AlertCircle
                        className="h-4 w-4 text-[#B08A4F] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        La selezione include uno o più servizi su preventivo, con prezzo in salone o
                        a durata variabile: il dettaglio definitivo viene definito con Nicole durante la
                        consulenza iniziale.
                      </span>
                    </div>
                  )}

                <p className="text-[11px] leading-relaxed text-[#76624E]">
                  Stima indicativa non vincolante (non costituisce conferma automatica di
                  prenotazione). Le durate possono variare in base alle necessità e alla struttura del
                  capello.
                </p>

                <button
                  type="button"
                  onClick={handleProceed}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1C130C] px-6 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F6F1E7] hover:bg-[#8F6C35] transition-colors"
                >
                  <span>
                    {selectedServices.length > 0
                      ? 'Richiedi questo appuntamento'
                      : 'Vai ai Contatti'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
