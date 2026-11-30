import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  CheckCircle2,
  ClipboardList,
  Clock,
  Users,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AM_PM_HANDOVER_STEPS,
  buildShiftSpeechSummary,
  calculateShiftTimelineGeometry,
  filterShiftsByPhase,
  formatShiftDuration,
  HOUSEKEEPING_SHIFTS,
  TIMELINE_HOUR_MARKERS,
  TIMELINE_WINDOW_HOURS,
  type ShiftPhaseCategory,
} from '../data/shiftManagement';
import { speakInstantText, stopInstantSpeech } from '../utils/speechUtils';

interface ShiftManagementSectionProps {
  showArabic: boolean;
  speechRate?: number;
}

type ShiftFilter = 'all' | ShiftPhaseCategory;

const FILTER_OPTIONS: { id: ShiftFilter; label: string; labelAr: string }[] = [
  { id: 'all', label: 'Full Day Roster', labelAr: 'الجدول الكامل' },
  { id: 'am', label: 'AM Teams', labelAr: 'فرق الصباح' },
  { id: 'handover', label: 'AM ↔ PM Handover', labelAr: 'التسليم والتسلم' },
  { id: 'pm', label: 'PM Turndown', labelAr: 'فريق المساء' },
];

export function ShiftManagementSection({
  showArabic,
  speechRate = 1,
}: ShiftManagementSectionProps) {
  const [phaseFilter, setPhaseFilter] = useState<ShiftFilter>('all');
  const [selectedShiftId, setSelectedShiftId] = useState<string>('handover-window');
  const [activeStepIdx, setActiveStepIdx] = useState<number>(0);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const visibleShifts = filterShiftsByPhase(HOUSEKEEPING_SHIFTS, phaseFilter);
  const selectedShift =
    HOUSEKEEPING_SHIFTS.find((s) => s.id === selectedShiftId) ??
    visibleShifts[0] ??
    HOUSEKEEPING_SHIFTS[0];
  const activeStep = AM_PM_HANDOVER_STEPS[activeStepIdx] ?? AM_PM_HANDOVER_STEPS[0];

  const stopSpeech = () => {
    stopInstantSpeech();
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const speakText = (text: string) => {
    setIsSpeaking(true);
    speakInstantText(text, {
      rate: speechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  const handleSelectFilter = (nextFilter: ShiftFilter) => {
    setPhaseFilter(nextFilter);
    const nextList = filterShiftsByPhase(HOUSEKEEPING_SHIFTS, nextFilter);
    if (nextList.length > 0 && !nextList.some((s) => s.id === selectedShiftId)) {
      setSelectedShiftId(nextList[0].id);
    }
  };

  const handoverBandGeo = calculateShiftTimelineGeometry(9.5, 1.0, TIMELINE_WINDOW_HOURS);

  const fullHandoverWalkthrough = AM_PM_HANDOVER_STEPS.map(
    (st) => `Step ${st.stepNumber}, ${st.timeSlot}, ${st.title}: ${st.summary}`
  ).join(' ');

  return (
    <section
      id="shift-management"
      aria-label="Shift Management and AM PM Handover Timeline"
      data-testid="shift-management-section"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1421]/85 p-6 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-9"
    >
      <div className="space-y-8">
        {/* Header & Roster Filter */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[#F5DFB5]">
              12-Hour Shift Choreography · AM 6:00 AM–4:30 PM ↔ Handover 3:30 PM–4:30 PM ↔ PM 4:00 PM–11:30 PM
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Shift Management &amp; AM / PM Handover
            </h2>
            {showArabic && (
              <p dir="rtl" className="mt-2 text-left text-sm font-medium text-teal-200/90">
                إدارة الورديات: الجدول الزمني للتسليم والتسلم بين فريقي الصباح والمساء والمهام الأساسية
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter shifts by team phase"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#08101A] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = phaseFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => handleSelectFilter(option.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-teal-400/20 text-teal-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                isSpeaking
                  ? stopSpeech()
                  : speakText(buildShiftSpeechSummary(selectedShift))
              }
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-teal-300 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-200 whitespace-nowrap shrink-0"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                  <span>Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Hear Shift Briefing</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Visual 12-Hour AM/PM Operational Shift Timeline */}
        <div
          data-testid="shift-timeline-track"
          className="rounded-2xl border border-white/[0.08] bg-[#08101A]/90 p-5 sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>Visual Full-Day Housekeeping Shift Timeline (12-Hour AM / PM)</span>
            </div>
            <span className="text-xs font-semibold text-[#F5DFB5]">
              AM ↔ PM Overlap Zone: 3:30 PM – 4:30 PM (60 min)
            </span>
          </div>

          {/* Scroll-safe container on mobile, crisp full alignment on desktop */}
          <div className="overflow-x-auto pb-1">
            <div className="min-w-[720px]">
              {/* Top Hour Axis */}
              <div className="mb-3 grid grid-cols-12 items-center gap-4">
                <div className="col-span-4 text-[11px] font-medium text-slate-400">
                  Team · Duration
                </div>
                <div className="relative col-span-8 h-5">
                  {TIMELINE_HOUR_MARKERS.map((marker) => {
                    const leftPct = (marker.hourOffset / TIMELINE_WINDOW_HOURS) * 100;
                    return (
                      <span
                        key={`${marker.hourOffset}-${marker.label}`}
                        style={{ left: `${leftPct}%` }}
                        className="font-mono-tabular absolute top-0 -translate-x-1/2 text-[10px] text-slate-400"
                      >
                        {marker.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Timeline Rows with Vertical Gridlines + Highlighted AM-PM Handover Band */}
              <div className="relative divide-y divide-white/[0.06] border-t border-white/[0.08]">
                {visibleShifts.map((shift) => {
                  const geo = calculateShiftTimelineGeometry(
                    shift.startHourFromDawn,
                    shift.durationHours
                  );
                  const isSelected = shift.id === selectedShift.id;
                  const barTone =
                    shift.phase === 'handover'
                      ? 'border-[#E2C28B] bg-[#E2C28B]/30 text-[#F7E5C0]'
                      : shift.phase === 'am'
                        ? 'border-teal-300/70 bg-teal-400/20 text-teal-100'
                        : shift.phase === 'pm'
                          ? 'border-sky-300/70 bg-sky-400/20 text-sky-100'
                          : 'border-slate-400/60 bg-slate-500/20 text-slate-200';

                  return (
                    <button
                      key={shift.id}
                      type="button"
                      data-testid={`shift-row-${shift.id}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedShiftId(shift.id)}
                      className={`grid w-full grid-cols-12 items-center gap-4 py-3 text-left transition-colors ${
                        isSelected ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                      }`}
                    >
                      {/* Shift Name + Duration */}
                      <div className="col-span-4 pr-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono-tabular text-[11px] font-semibold ${
                              shift.phase === 'handover'
                                ? 'text-[#E2C28B]'
                                : 'text-teal-300'
                            }`}
                          >
                            {shift.code}
                          </span>
                          <span className="font-mono-tabular text-[11px] text-slate-300">
                            {shift.startTime}–{shift.endTime} · {formatShiftDuration(shift.durationHours)}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-semibold text-white">
                          {shift.title}
                        </p>
                        {showArabic && (
                          <p dir="rtl" className="mt-0.5 truncate text-right text-[11px] text-teal-200/80">
                            {shift.titleAr}
                          </p>
                        )}
                      </div>

                      {/* Proportional 24h Bar Track */}
                      <div className="relative col-span-8 h-9 rounded-lg bg-[#060A10]/90">
                        {/* Vertical Hour Hairlines */}
                        {TIMELINE_HOUR_MARKERS.map((marker) => {
                          const leftPct = (marker.hourOffset / TIMELINE_WINDOW_HOURS) * 100;
                          return (
                            <span
                              key={`grid-${shift.id}-${marker.hourOffset}`}
                              aria-hidden="true"
                              style={{ left: `${leftPct}%` }}
                              className="pointer-events-none absolute inset-y-0 w-px bg-white/[0.06]"
                            />
                          );
                        })}

                        {/* Subtle Champagne Vertical Band for 15:30–16:30 Handover Window */}
                        <span
                          aria-hidden="true"
                          style={{
                            left: `${handoverBandGeo.leftPercent}%`,
                            width: `${handoverBandGeo.widthPercent}%`,
                          }}
                          className="pointer-events-none absolute inset-y-0 border-x border-dashed border-[#E2C28B]/35 bg-[#E2C28B]/[0.07]"
                        />

                        <span
                          style={{
                            left: `${geo.leftPercent}%`,
                            width: `${geo.widthPercent}%`,
                          }}
                          className={`absolute top-1.5 bottom-1.5 flex items-center overflow-hidden rounded-md border text-[11px] font-medium transition-all ${
                            shift.durationHours < 2
                              ? 'justify-center px-0.5 text-[10px]'
                              : 'justify-between px-2'
                          } ${barTone} ${
                            isSelected ? 'ring-2 ring-white/80' : ''
                          }`}
                        >
                          <span className="font-mono-tabular whitespace-nowrap">
                            {shift.durationHours >= 2
                              ? `${shift.startTime}–${shift.endTime}`
                              : '1h'}
                          </span>
                          {shift.durationHours >= 7 && (
                            <span className="font-mono-tabular hidden text-[10px] opacity-85 sm:inline whitespace-nowrap">
                              {formatShiftDuration(shift.durationHours)}
                            </span>
                          )}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Editorial Detail Split: Left = Selected Shift Duties | Right = AM ↔ PM Handover Steps */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Selected Shift Summary & Primary Duties */}
          <div
            data-testid="selected-shift-details"
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080D15] p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-[#E2C28B]">
                    {selectedShift.code} · {selectedShift.startTime}–{selectedShift.endTime} ·{' '}
                    {formatShiftDuration(selectedShift.durationHours)}
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    {selectedShift.title}
                  </h3>
                  {showArabic && (
                    <p dir="rtl" className="mt-1 text-left text-xs text-teal-200/90">
                      {selectedShift.titleAr}
                    </p>
                  )}
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                  <Users className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                  <span>{selectedShift.teamSummary}</span>
                </span>
              </div>

              {showArabic && (
                <p dir="rtl" className="mt-2.5 text-xs text-slate-400">
                  الطاقم: {selectedShift.teamSummaryAr}
                </p>
              )}

              <div className="mt-4 divide-y divide-white/[0.08]">
                {selectedShift.primaryDuties.map((duty) => (
                  <div key={duty.id} className="py-3.5 first:pt-1 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-white">
                        {duty.title}
                      </span>
                      <span className="font-mono-tabular text-xs font-medium text-[#E2C28B]">
                        {duty.timeWindow}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-300">
                      {duty.detail}
                    </p>
                    {showArabic && (
                      <div dir="rtl" className="mt-1.5 space-y-0.5 text-xs leading-relaxed">
                        <p className="font-semibold text-[#E2C28B]">{duty.titleAr}</p>
                        <p className="text-teal-200/90">التنفيذ: {duty.detailAr}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 border-t border-white/[0.08] pt-4">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-300">
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shift Handover Sync</span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                {selectedShift.handoverLink}
              </p>
              {showArabic && (
                <p dir="rtl" className="mt-1 text-xs leading-relaxed text-[#E2C28B]/90">
                  {selectedShift.handoverLinkAr}
                </p>
              )}
            </div>
          </div>

          {/* Right Column: Interactive AM ↔ PM Handover Procedure Timeline (15:30 – 16:30) */}
          <div
            data-testid="am-pm-handover-panel"
            className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080D15] p-6 lg:col-span-6"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="font-mono-tabular text-xs font-semibold text-teal-300">
                    Step-by-Step Protocol · 3:30 PM – 4:30 PM (60 min)
                  </span>
                  <h3 className="mt-1 text-lg font-semibold text-white">
                    AM to PM Handover Procedures
                  </h3>
                  {showArabic && (
                    <p dir="rtl" className="mt-1 text-left text-xs text-[#E2C28B]/95">
                      خطوات التسليم والتسلم بين فريقي الصباح والمساء (60 دقيقة)
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    isSpeaking ? stopSpeech() : speakText(fullHandoverWalkthrough)
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg border border-teal-300/35 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-400/25 whitespace-nowrap shrink-0"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Speak Handover Flow</span>
                </button>
              </div>

              {/* Vertical Connected Handover Timeline */}
              <div className="mt-5 space-y-3">
                {AM_PM_HANDOVER_STEPS.map((step, idx) => {
                  const isStepActive = idx === activeStepIdx;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      data-testid={`handover-step-${step.stepNumber}`}
                      aria-pressed={isStepActive}
                      onClick={() => setActiveStepIdx(idx)}
                      className={`flex w-full items-start gap-3.5 rounded-xl border p-3.5 text-left transition-colors ${
                        isStepActive
                          ? 'border-[#E2C28B]/55 bg-[#E2C28B]/[0.07]'
                          : 'border-white/[0.07] bg-[#060A10]/60 hover:border-white/20'
                      }`}
                    >
                      <span
                        className={`font-mono-tabular flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                          isStepActive
                            ? 'border-[#E2C28B] bg-[#E2C28B] text-slate-950'
                            : 'border-teal-300/60 bg-[#0B111A] text-teal-200'
                        }`}
                      >
                        {step.stepNumber}
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-white">
                            {step.title}
                          </span>
                          <span className="font-mono-tabular text-[11px] font-medium text-[#E2C28B]">
                            {step.timeSlot} · {step.durationMinutes} min
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-slate-400">
                          {step.directionLabel} · {step.artifact}
                        </p>
                        {showArabic && (
                          <div dir="rtl" className="mt-1.5 space-y-0.5 text-right text-xs">
                            <p className="font-semibold text-[#E2C28B]">{step.titleAr}</p>
                            <p className="leading-relaxed text-teal-200/90">
                              التنفيذ: {step.summaryAr}
                            </p>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Handover Step Detail Footer */}
            <div
              data-testid="active-handover-detail"
              className="mt-5 border-t border-white/[0.08] pt-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#E2C28B]">
                <span className="inline-flex items-center gap-1.5">
                  <ClipboardList className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                  <span>
                    Procedure {activeStep.stepNumber}: {activeStep.title}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 text-teal-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{activeStep.artifact}</span>
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-200">
                {activeStep.summary}
              </p>
              {showArabic && (
                <div dir="rtl" className="mt-2 text-xs leading-relaxed text-teal-200/90">
                  <p className="font-semibold text-[#E2C28B]">{activeStep.titleAr}</p>
                  <p className="mt-0.5">{activeStep.summaryAr}</p>
                  <p className="mt-1 text-[11px] text-slate-400">
                    المستند / السجل: {activeStep.artifactAr}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
