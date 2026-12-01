import { useState } from 'react';
import { Clock, Layers, Users } from 'lucide-react';
import type { DeckSlide } from '../../data/presentationDeck';
import {
  AM_PM_HANDOVER_STEPS,
  HOUSEKEEPING_SHIFTS,
  formatShiftDuration,
  type ShiftPhaseCategory,
} from '../../data/shiftManagement';
import { SafeImage } from '../SafeImage';
import { RefLinkTag } from '../RefLinkTag';
import { En } from '../En';

interface StandardContentSlidesProps {
  slide: DeckSlide;
  showArabic: boolean;
  highlightedTargetId: string | null;
  onJumpToReference: (refNumber: number) => void;
}

export function StandardContentSlides({
  slide,
  showArabic,
  highlightedTargetId,
  onJumpToReference,
}: StandardContentSlidesProps) {
  const [shiftFilter, setShiftFilter] = useState<'all' | ShiftPhaseCategory>('all');
  const [selectedShiftId, setSelectedShiftId] = useState<string>(HOUSEKEEPING_SHIFTS[2].id);

  // Slide 8: Shift Management & 60-Min AM-to-PM Handover Timeline
  if (slide.template === 'shift-timeline') {
    const visibleShifts =
      shiftFilter === 'all'
        ? HOUSEKEEPING_SHIFTS
        : HOUSEKEEPING_SHIFTS.filter((s) => s.phase === shiftFilter);
    const activeShift =
      visibleShifts.find((s) => s.id === selectedShiftId) ??
      visibleShifts[0] ??
      HOUSEKEEPING_SHIFTS[0];

    return (
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Left 7 Cols: Interactive Shift Selector + Timeline */}
        <div className="space-y-3 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 lg:col-span-7 dark:border-white/10 dark:bg-[#070B14]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
              <Clock className="h-4 w-4 text-emerald-600 dark:text-[#39FF14]" />
              <span>12h AM / PM Roster &amp; Handover · جدول الورديات</span>
            </h3>
            <div className="flex flex-wrap gap-1">
              {(
                [
                  { id: 'all', label: 'All Shifts' },
                  { id: 'am', label: 'AM' },
                  { id: 'handover', label: 'Handover' },
                  { id: 'pm', label: 'PM' },
                  { id: 'night', label: 'Night' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShiftFilter(tab.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    shiftFilter === tab.id
                      ? 'bg-emerald-600 text-white dark:bg-[#39FF14] dark:text-slate-950'
                      : 'border border-slate-200 bg-white text-slate-600 hover:text-slate-900 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            {visibleShifts.map((shift) => {
              const isSelected = shift.id === activeShift.id;
              return (
                <button
                  key={shift.id}
                  type="button"
                  onClick={() => setSelectedShiftId(shift.id)}
                  className={`w-full rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-500/10 ring-2 ring-[#39FF14]/60 dark:bg-[#39FF14]/12'
                      : 'border-slate-200/90 bg-white hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0B131E]'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-outfit rounded bg-emerald-600/15 px-2 py-0.5 text-[10.5px] font-extrabold text-emerald-700 dark:bg-[#39FF14]/20 dark:text-[#39FF14]">
                        {shift.code}
                      </span>
                      <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                        {shift.title}
                      </span>
                    </div>
                    <span className="font-outfit text-[11px] font-bold text-sky-700 dark:text-sky-300">
                      {shift.startTime} – {shift.endTime} ({formatShiftDuration(shift.durationHours)})
                    </span>
                  </div>
                  {showArabic && (
                    <p
                      dir="rtl"
                      className="mt-1 text-right text-[11px] font-semibold text-emerald-700 dark:text-emerald-300"
                    >
                      {shift.titleAr} · {shift.teamSummaryAr}
                    </p>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Shift Duties Summary */}
          <div className="rounded-xl border border-sky-500/25 bg-sky-50/75 p-3 dark:border-sky-400/25 dark:bg-sky-950/25">
            <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-sky-800 dark:text-sky-300">
              <span className="flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5" />
                <span>{activeShift.teamSummary}</span>
              </span>
              <RefLinkTag refNumber={2} onJumpToReference={onJumpToReference} />
            </div>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeShift.primaryDuties.map((d) => (
                <div
                  key={d.id}
                  className="rounded-lg border border-slate-200/80 bg-white p-2.5 dark:border-white/10 dark:bg-[#0B131E]"
                >
                  <p className="font-outfit text-[10.5px] font-bold text-emerald-700 dark:text-[#39FF14]">
                    {d.timeWindow}
                  </p>
                  <p className="mt-0.5 text-[11.5px] font-bold text-slate-900 dark:text-white">
                    {d.title}
                  </p>
                  {showArabic && (
                    <p dir="rtl" className="mt-0.5 text-right text-[11px] text-slate-600 dark:text-slate-300">
                      {d.titleAr}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 5 Cols: Formal 4-Step AM -> PM Handover Procedure */}
        <div className="space-y-2.5 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 lg:col-span-5 dark:border-white/10 dark:bg-[#070B14]">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
              <Layers className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <span>60-Min Formal AM ↔ PM Handover (4 Steps)</span>
            </h3>
            <En className="text-[11px] text-emerald-700 dark:text-[#39FF14]">3:30–4:30 PM</En>
          </div>
          {showArabic && (
            <p dir="rtl" className="text-right text-[11.5px] font-semibold text-emerald-700 dark:text-emerald-300">
              خطوات التسليم والتسلم الإلزامية بين الصباح والمساء (60 دقيقة)
            </p>
          )}

          <div className="space-y-2">
            {AM_PM_HANDOVER_STEPS.map((step) => (
              <div
                key={step.id}
                className="rounded-xl border border-slate-200/90 bg-white p-3 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className="font-outfit text-emerald-700 dark:text-[#39FF14]">
                    Step {step.stepNumber} · {step.timeSlot}
                  </span>
                  <span className="text-sky-700 dark:text-sky-300">{step.directionLabel}</span>
                </div>
                <p className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white">
                  {step.title}
                </p>
                <p className="mt-0.5 text-[11.5px] text-slate-600 dark:text-slate-300 leading-snug">
                  {step.summary}
                </p>
                {showArabic && (
                  <p
                    dir="rtl"
                    className="mt-1 border-t border-slate-100 pt-1 text-right text-[11px] font-medium text-emerald-700 dark:border-white/10 dark:text-emerald-300 leading-snug"
                  >
                    {step.titleAr}: {step.summaryAr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Standard 12-Column Split Layout for Content-Photo & Content-Matrix Slides
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-12">
      {/* Left 5 Columns: Framed SafeImage */}
      {slide.image && (
        <div className="lg:col-span-5">
          <SafeImage
            src={slide.image.src}
            alt={slide.image.alt}
            figureLabel={slide.image.figureLabel}
            caption={slide.image.captionEn}
            captionAr={slide.image.captionAr}
            showArabic={showArabic}
            imgClassName="h-56 sm:h-64 lg:h-72"
          />
        </div>
      )}

      {/* Right 7 Columns: Structured Cards OR Comparison Matrix */}
      <div className={slide.image ? 'lg:col-span-7 space-y-3' : 'lg:col-span-12 space-y-3'}>
        {slide.cards && (
          <div className="space-y-2.5">
            {slide.cards.map((card) => {
              const isHighlighted = highlightedTargetId === card.highlightId;
              const toneBorder =
                card.tone === 'sky'
                  ? 'border-sky-500/25 bg-sky-50/60 dark:border-sky-400/25 dark:bg-sky-950/20'
                  : card.tone === 'amber'
                    ? 'border-amber-500/25 bg-amber-50/60 dark:border-amber-400/25 dark:bg-amber-950/20'
                    : 'border-slate-900/10 bg-[#FAF9F6] dark:border-white/10 dark:bg-[#070B14]';

              return (
                <div
                  key={card.highlightId}
                  data-highlight-id={card.highlightId}
                  className={`rounded-2xl border p-3.5 transition-all duration-300 ${toneBorder} ${
                    isHighlighted
                      ? 'ring-2 ring-[#39FF14] shadow-[0_0_24px_rgba(57,255,20,0.38)]'
                      : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white">
                      {card.titleEn}
                    </h3>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {card.metricBadge && (
                        <span className="font-outfit rounded-md bg-emerald-600/12 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700 dark:bg-[#39FF14]/15 dark:text-[#39FF14]">
                          {card.metricBadge}
                        </span>
                      )}
                      {card.refNumbers?.map((refNum) => (
                        <RefLinkTag
                          key={`${card.highlightId}-ref-${refNum}`}
                          refNumber={refNum}
                          onJumpToReference={onJumpToReference}
                        />
                      ))}
                    </div>
                  </div>

                  {showArabic && (
                    <p
                      dir="rtl"
                      className="mt-1 text-right text-[11.5px] font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      {card.titleAr}
                    </p>
                  )}

                  <p className="mt-1.5 text-[11.5px] sm:text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                    {card.bodyEn}
                  </p>

                  {showArabic && (
                    <p
                      dir="rtl"
                      className="mt-1.5 border-t border-slate-900/10 pt-1.5 text-right text-[11.5px] font-medium text-slate-600 dark:border-white/10 dark:text-slate-300 leading-relaxed"
                    >
                      {card.bodyAr}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {slide.comparison && (
          <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-[#FAF9F6] dark:border-white/10 dark:bg-[#070B14]">
            <div className="grid grid-cols-12 border-b border-slate-900/10 bg-slate-100/80 px-3.5 py-2.5 text-[11px] font-extrabold dark:border-white/10 dark:bg-[#0B131E]">
              <div className="col-span-3 text-slate-700 dark:text-slate-200">Criterion · المعيار</div>
              <div className="col-span-5 text-emerald-700 dark:text-[#39FF14]">
                {slide.comparison.headerAEn}
                {showArabic && (
                  <span dir="rtl" className="block text-[10.5px] font-semibold">
                    {slide.comparison.headerAAr}
                  </span>
                )}
              </div>
              <div className="col-span-4 text-sky-700 dark:text-sky-300">
                {slide.comparison.headerBEn}
                {showArabic && (
                  <span dir="rtl" className="block text-[10.5px] font-semibold">
                    {slide.comparison.headerBAr}
                  </span>
                )}
              </div>
            </div>

            <div className="divide-y divide-slate-900/10 dark:divide-white/10">
              {slide.comparison.rows.map((row) => {
                const isHighlighted = highlightedTargetId === row.highlightId;
                return (
                  <div
                    key={row.highlightId}
                    data-highlight-id={row.highlightId}
                    className={`grid grid-cols-12 items-start gap-2 px-3.5 py-2.5 text-[11.5px] transition-all ${
                      isHighlighted
                        ? 'bg-emerald-500/10 ring-2 ring-[#39FF14] shadow-[0_0_24px_rgba(57,255,20,0.38)]'
                        : ''
                    }`}
                  >
                    <div className="col-span-3 space-y-1">
                      <p className="font-extrabold text-slate-900 dark:text-white leading-snug">
                        {row.criterionEn}
                      </p>
                      {showArabic && (
                        <p dir="rtl" className="text-right text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          {row.criterionAr}
                        </p>
                      )}
                      {row.refNumber != null && (
                        <RefLinkTag
                          refNumber={row.refNumber}
                          onJumpToReference={onJumpToReference}
                        />
                      )}
                    </div>

                    <div className="col-span-5 space-y-0.5 rounded-lg bg-emerald-500/5 p-2 dark:bg-emerald-950/25">
                      <p className="font-medium text-slate-800 dark:text-slate-100 leading-snug">
                        {row.colAEn}
                      </p>
                      {showArabic && (
                        <p dir="rtl" className="text-right text-[11px] text-emerald-700 dark:text-emerald-300 leading-snug">
                          {row.colAAr}
                        </p>
                      )}
                    </div>

                    <div className="col-span-4 space-y-0.5 rounded-lg bg-sky-500/5 p-2 dark:bg-sky-950/25">
                      <p className="font-medium text-slate-700 dark:text-slate-200 leading-snug">
                        {row.colBEn}
                      </p>
                      {showArabic && (
                        <p dir="rtl" className="text-right text-[11px] text-sky-700 dark:text-sky-300 leading-snug">
                          {row.colBAr}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
