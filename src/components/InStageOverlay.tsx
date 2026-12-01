import { useState, type FormEvent, type MouseEvent } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  Clock,
  Crosshair,
  Eye,
  EyeOff,
  Loader2,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  analyzeScenarioPoint,
  MISTAKE_CHALLENGES,
  type PointAuditFinding,
} from '../data/mistakeChallenges';
import {
  computePerformanceSummary,
  MONTHLY_HOUSEKEEPING_METRICS,
  SHIFT_PERFORMANCE_BREAKDOWN,
} from '../data/performanceMetrics';
import {
  AM_PM_HANDOVER_STEPS,
  calculateShiftTimelineGeometry,
  formatShiftDuration,
  HOUSEKEEPING_SHIFTS,
  TIMELINE_HOUR_MARKERS,
  TIMELINE_WINDOW_HOURS,
} from '../data/shiftManagement';

export type StageOverlayMode = 'none' | 'shifts' | 'metrics' | 'quiz';

interface InStageOverlayProps {
  mode: StageOverlayMode;
  showArabic: boolean;
  onClose: () => void;
}

export function InStageOverlay({ mode, showArabic, onClose }: InStageOverlayProps) {
  const [selectedShiftIdx, setSelectedShiftIdx] = useState<number>(2); // AM -> PM Handover
  const [handoverStepIdx, setHandoverStepIdx] = useState<number>(0);

  const [quizCaseIdx, setQuizCaseIdx] = useState<number>(0);
  const [quizRevealed, setQuizRevealed] = useState<boolean>(false);
  const [quizShowFixed, setQuizShowFixed] = useState<boolean>(false);
  const [quizMistakeIdx, setQuizMistakeIdx] = useState<number>(0);
  const [quizGuess, setQuizGuess] = useState<{ x: number; y: number } | null>(null);
  const [pointFinding, setPointFinding] = useState<PointAuditFinding | null>(null);
  const [questionInput, setQuestionInput] = useState<string>('');
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [aiErrorNote, setAiErrorNote] = useState<string | null>(null);

  if (mode === 'none') return null;

  if (mode === 'shifts') {
    const activeShift = HOUSEKEEPING_SHIFTS[selectedShiftIdx] ?? HOUSEKEEPING_SHIFTS[0];
    const activeStep = AM_PM_HANDOVER_STEPS[handoverStepIdx] ?? AM_PM_HANDOVER_STEPS[0];
    const handoverGeo = calculateShiftTimelineGeometry(9.5, 1.0, TIMELINE_WINDOW_HOURS);

    return (
      <div
        data-testid="instage-shifts-overlay"
        aria-label="In-stage AM to PM shift handover timeline"
        className="absolute inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#050A12]/72 p-3 backdrop-blur-xl sm:p-6"
      >
        {/* Top Glass Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C28B]">
              <Clock className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
              <span>12-Hour Shift Choreography · AM ↔ PM Handover (3:30 PM – 4:30 PM)</span>
            </div>
            {showArabic && (
              <p dir="rtl" className="mt-0.5 text-left text-[11px] text-teal-200/90">
                الجدول الزمني لتبديل الورديات وإجراءات التسليم بين الصباح والمساء (نظام 12 ساعة صباحاً ومساءً)
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Return to slide canvas"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Slide</span>
          </button>
        </div>

        {/* Interactive Proportional Timeline Bars Inside Stage */}
        <div className="my-auto space-y-2 py-2">
          <div className="grid grid-cols-12 items-center gap-2 px-1 sm:gap-3 sm:px-2">
            <span className="col-span-5 text-xs font-semibold text-slate-200 sm:col-span-4">
              Shift · Duration
            </span>
            <div className="relative col-span-7 h-5 sm:col-span-8">
              {TIMELINE_HOUR_MARKERS.map((m) => (
                <span
                  key={`stage-axis-${m.hourOffset}`}
                  style={{ left: `${(m.hourOffset / TIMELINE_WINDOW_HOURS) * 100}%` }}
                  className="font-mono-tabular absolute top-0 -translate-x-1/2 text-[11px] font-semibold text-slate-200"
                >
                  {m.label}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            {HOUSEKEEPING_SHIFTS.map((shift, idx) => {
              const geo = calculateShiftTimelineGeometry(
                shift.startHourFromDawn,
                shift.durationHours
              );
              const isSelected = idx === selectedShiftIdx;
              return (
                <button
                  key={`stage-shift-${shift.id}`}
                  type="button"
                  onClick={() => setSelectedShiftIdx(idx)}
                  className={`grid w-full grid-cols-12 items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition-colors sm:gap-3 sm:px-2.5 ${
                    isSelected
                      ? 'border-teal-300/60 bg-white/10'
                      : 'border-white/10 bg-[#060C14]/50 hover:border-white/25'
                  }`}
                >
                  <div className="col-span-5 flex flex-wrap items-center justify-between gap-1 sm:col-span-4">
                    <span className="truncate text-xs font-bold text-white">
                      {shift.code}
                    </span>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#EADCC3] whitespace-nowrap">
                      {shift.startTime}–{shift.endTime} ({formatShiftDuration(shift.durationHours)})
                    </span>
                  </div>
                  <div className="relative col-span-7 h-5 rounded bg-[#050910]/80 sm:col-span-8">
                    <span
                      aria-hidden="true"
                      style={{
                        left: `${handoverGeo.leftPercent}%`,
                        width: `${handoverGeo.widthPercent}%`,
                      }}
                      className="pointer-events-none absolute inset-y-0 border-x border-dashed border-[#E2C28B]/40 bg-[#E2C28B]/10"
                    />
                    <span
                      style={{
                        left: `${geo.leftPercent}%`,
                        width: `${geo.widthPercent}%`,
                      }}
                      className={`absolute top-1 bottom-1 rounded border ${
                        shift.phase === 'handover'
                          ? 'border-[#E2C28B] bg-[#E2C28B]/40'
                          : shift.phase === 'am'
                            ? 'border-teal-300 bg-teal-400/30'
                            : shift.phase === 'pm'
                              ? 'border-sky-300 bg-sky-400/30'
                              : 'border-slate-300/60 bg-slate-400/25'
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Glass Split: Selected Shift Duties + 4-Step AM/PM Handover Switcher */}
        <div className="grid grid-cols-1 gap-2.5 border-t border-white/15 pt-2.5 sm:grid-cols-2 sm:gap-3">
          <div className="rounded-xl border border-white/12 bg-[#060C14]/55 p-2.5 backdrop-blur-md sm:p-3">
            <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-teal-200">
              <span>{activeShift.title}</span>
              <span className="font-mono-tabular text-[#E2C28B]">
                {activeShift.teamSummary}
              </span>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-200">
              {activeShift.primaryDuties[0]?.detail}
            </p>
            {showArabic && (
              <p dir="rtl" className="mt-1 text-[11px] text-[#F5DFB5]/95">
                التنفيذ: {activeShift.primaryDuties[0]?.detailAr}
              </p>
            )}
          </div>

          <div className="rounded-xl border border-white/12 bg-[#060C14]/55 p-2.5 backdrop-blur-md sm:p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#E2C28B]">
                Step {activeStep.stepNumber} ({activeStep.timeSlot})
              </span>
              <div className="flex items-center gap-1">
                {AM_PM_HANDOVER_STEPS.map((st, idx) => (
                  <button
                    key={`mini-step-${st.id}`}
                    type="button"
                    onClick={() => setHandoverStepIdx(idx)}
                    className={`font-mono-tabular h-6 w-6 rounded text-[10px] font-bold transition-colors ${
                      idx === handoverStepIdx
                        ? 'bg-[#E2C28B] text-slate-950'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-1 text-[11px] font-medium text-white">{activeStep.title}</p>
            <p className="mt-0.5 line-clamp-2 text-[11px] text-slate-300">
              {activeStep.summary}
            </p>
            {showArabic && (
              <p dir="rtl" className="mt-1 line-clamp-2 text-[11px] text-teal-200/95">
                التنفيذ: {activeStep.summaryAr}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'metrics') {
    const summary = computePerformanceSummary(MONTHLY_HOUSEKEEPING_METRICS);
    return (
      <div
        data-testid="instage-metrics-overlay"
        aria-label="In-stage monthly hotel cleanliness and staff efficiency metrics"
        className="absolute inset-0 z-30 flex flex-col justify-between overflow-y-auto bg-[#050A12]/74 p-3 backdrop-blur-xl sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-2.5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C28B]">
              <BarChart3 className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
              <span>30-Day Performance Metrics · Cleanliness &amp; Staff Efficiency</span>
            </div>
            {showArabic && (
              <p dir="rtl" className="mt-0.5 text-left text-[11px] text-teal-200/90">
                مؤشرات الأداء الشهرية للنظافة وكفاءة فريق الإشراف الداخلي عبر الورديات (صباحاً / مساءً)
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Return to slide canvas"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 text-xs font-medium text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Slide</span>
          </button>
        </div>

        {/* Compact KPI Strip */}
        <div className="my-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-xl border border-white/12 bg-[#09121D]/75 px-3 py-2">
            <span className="text-xs font-semibold text-slate-200">Cleanliness Score</span>
            <p className="font-mono-tabular text-base font-bold text-teal-200">
              {summary.avgCleanliness}%
            </p>
          </div>
          <div className="rounded-xl border border-white/12 bg-[#09121D]/75 px-3 py-2">
            <span className="text-xs font-semibold text-slate-200">Staff Efficiency</span>
            <p className="font-mono-tabular text-base font-bold text-[#EADCC3]">
              {summary.avgEfficiency}%
            </p>
          </div>
          <div className="rounded-xl border border-white/12 bg-[#09121D]/75 px-3 py-2">
            <span className="text-xs font-semibold text-slate-200">Avg Turnaround</span>
            <p className="font-mono-tabular text-base font-bold text-white">
              {summary.avgTurnoverMinutes}m
            </p>
          </div>
          <div className="rounded-xl border border-white/12 bg-[#09121D]/75 px-3 py-2">
            <span className="text-xs font-semibold text-slate-200">Handover Peak</span>
            <p className="font-mono-tabular text-xs font-bold text-teal-200">
              3:30 PM – 4:30 PM
            </p>
          </div>
        </div>

        {/* Frosted In-Stage Recharts AreaChart */}
        <div className="min-h-[145px] flex-1 rounded-xl border border-white/12 bg-[#060C14]/60 p-2.5 sm:min-h-[190px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={MONTHLY_HOUSEKEEPING_METRICS}
              margin={{ top: 8, right: 12, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="stageCleanFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2dd4bf" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#2dd4bf" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="stageEffFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e2c28b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#e2c28b" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <XAxis
                dataKey="dateLabel"
                stroke="#94a3b8"
                tick={{ fill: '#cbd5e1', fontSize: 10 }}
                interval={4}
              />
              <YAxis
                domain={[80, 100]}
                stroke="#94a3b8"
                tick={{ fill: '#cbd5e1', fontSize: 10 }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(6, 12, 20, 0.92)',
                  border: '1px solid rgba(45, 212, 191, 0.35)',
                  borderRadius: '10px',
                  fontSize: '11px',
                  color: '#f8fafc',
                }}
              />
              <Area
                type="monotone"
                dataKey="cleanlinessScore"
                name="Cleanliness %"
                stroke="#2dd4bf"
                strokeWidth={2}
                fill="url(#stageCleanFill)"
              />
              <Area
                type="monotone"
                dataKey="staffEfficiency"
                name="Efficiency %"
                stroke="#e2c28b"
                strokeWidth={2}
                fill="url(#stageEffFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Bottom 12h Shift Metrics Summary Bar + Research & Mind Map Hint */}
        <div className="mt-2 space-y-1.5">
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
            {SHIFT_PERFORMANCE_BREAKDOWN.map((row) => (
              <div
                key={`stage-shift-perf-${row.id}`}
                className="rounded-lg border border-white/10 bg-[#09121D]/70 px-2.5 py-1.5 text-xs"
              >
                <div className="flex items-center justify-between font-semibold text-white">
                  <span>{showArabic ? row.shiftLabelAr : row.shiftLabel}</span>
                  <span className="font-mono-tabular text-teal-200">{row.cleanlinessScore}%</span>
                </div>
                <p className="font-mono-tabular truncate text-[11px] text-slate-300">
                  {showArabic ? row.windowLabelAr : row.windowLabel}
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs font-medium text-[#EADCC3]">
            {showArabic
              ? 'مرّر لأسفل لقسم الأداء لشرح: طريقة الاستخدام، خطوات الإصلاح عند المشكلات، وعلاقة البحث بالخريطة الذهنية'
              : 'Scroll to Performance Metrics below for How-to-Use, 3-Step Problem Fixes & Mind Map'}
          </p>
        </div>
      </div>
    );
  }

  // Interactive In-Stage Audience Spot-the-Mistake + Click-Any-Point AI Diagnostic + Fixed Photo Mode
  const scenario = MISTAKE_CHALLENGES[quizCaseIdx] ?? MISTAKE_CHALLENGES[0];
  const mistake = scenario.mistakes[quizMistakeIdx] ?? scenario.mistakes[0];
  const displayedImage = quizShowFixed ? scenario.fixedImageSrc : scenario.imageSrc;
  const displayedAlt = quizShowFixed ? scenario.fixedImageAlt : scenario.imageAlt;

  const handleStageClick = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(4, Math.min(96, ((e.clientY - rect.top) / rect.height) * 100));
    setQuizGuess({ x, y });
    setQuizShowFixed(false);
    setAiErrorNote(null);
    const localFinding = analyzeScenarioPoint(scenario, x, y, '');
    setPointFinding(localFinding);
    if (localFinding.linkedMistakeId) {
      const mIdx = scenario.mistakes.findIndex((m) => m.id === localFinding.linkedMistakeId);
      if (mIdx >= 0) setQuizMistakeIdx(mIdx);
    }
  };

  const handleAskStageInspector = async (e: FormEvent) => {
    e.preventDefault();
    const q = questionInput.trim();
    if (!q) return;
    const px = quizGuess?.x ?? mistake.xPercent;
    const py = quizGuess?.y ?? mistake.yPercent;

    // Show immediate local spatial answer first so response feels instant
    const instant = analyzeScenarioPoint(scenario, px, py, q);
    setPointFinding(instant);
    setAiLoading(true);
    setAiErrorNote(null);

    try {
      const resp = await fetch('/api/inspect-mistake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: scenario.id,
          xPercent: px,
          yPercent: py,
          question: q,
        }),
      });
      if (!resp.ok) {
        const errPayload = (await resp.json().catch(() => ({}))) as { error?: string };
        setAiErrorNote(
          errPayload.error ??
            (showArabic
              ? 'تم استخدام التحليل الميداني الفوري المدمج لعدم تفعيل مفتاح Gemini المباشر.'
              : 'Using built-in spatial hotel diagnostics (live Gemini API key not active).')
        );
        return;
      }
      const data = (await resp.json()) as {
        source?: string;
        objectName?: string;
        objectNameAr?: string;
        status?: 'mistake' | 'compliant';
        whyEn?: string;
        whyAr?: string;
        fixEn?: string;
        fixAr?: string;
      };
      if (data.source === 'gemini') {
        setPointFinding({
          zoneId: 'gemini-vision',
          objectName: data.objectName || instant.objectName,
          objectNameAr: data.objectNameAr || instant.objectNameAr,
          status: data.status === 'mistake' ? 'mistake' : 'compliant',
          whyEn: data.whyEn || instant.whyEn,
          whyAr: data.whyAr || instant.whyAr,
          fixEn: data.fixEn || instant.fixEn,
          fixAr: data.fixAr || instant.fixAr,
          linkedMistakeId: instant.linkedMistakeId,
        });
      }
    } catch {
      setAiErrorNote(
        showArabic
          ? 'تم استخدام التحليل الفوري المدمج لهذه النقطة.'
          : 'Using built-in instant spatial inspection for this coordinate.'
      );
    } finally {
      setAiLoading(false);
    }
  };

  const switchCase = (idx: number) => {
    setQuizCaseIdx(idx);
    setQuizRevealed(false);
    setQuizShowFixed(false);
    setQuizMistakeIdx(0);
    setQuizGuess(null);
    setPointFinding(null);
    setAiErrorNote(null);
  };

  return (
    <div
      data-testid="instage-quiz-overlay"
      aria-label="In-stage audience spot the mistake challenge"
      onClick={handleStageClick}
      className="absolute inset-0 z-30 cursor-crosshair overflow-hidden bg-[#04070C]"
    >
      <img
        src={displayedImage}
        alt={displayedAlt}
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover transition-opacity duration-500"
      />

      {/* Interactive Any-Point Crosshair Marker */}
      {quizGuess && !quizShowFixed && (
        <div
          aria-hidden="true"
          style={{ left: `${quizGuess.x}%`, top: `${quizGuess.y}%` }}
          className="pointer-events-none absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-dashed border-[#E2C28B] bg-[#E2C28B]/15 shadow-[0_0_24px_rgba(226,194,139,0.5)]"
        >
          <Crosshair className="h-4 w-4 text-[#E2C28B]" />
        </div>
      )}

      {/* Spotlight + Blurred Fog Surround (After Reveal Mistakes) */}
      {quizRevealed && !quizShowFixed && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#05090F]/55 backdrop-blur-[10px] transition-all duration-500"
            style={{
              maskImage: `radial-gradient(circle 160px at ${mistake.xPercent}% ${mistake.yPercent}%, transparent 0%, transparent 55%, black 100%)`,
              WebkitMaskImage: `radial-gradient(circle 160px at ${mistake.xPercent}% ${mistake.yPercent}%, transparent 0%, transparent 55%, black 100%)`,
            }}
          />
          <div
            aria-hidden="true"
            style={{ left: `${mistake.xPercent}%`, top: `${mistake.yPercent}%` }}
            className="pointer-events-none absolute flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E2C28B] shadow-[0_0_46px_rgba(226,194,139,0.55)] transition-all duration-500"
          />

          {scenario.mistakes.map((spot, idx) => (
            <button
              key={`stage-spot-${spot.id}`}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setQuizMistakeIdx(idx);
                setQuizGuess({ x: spot.xPercent, y: spot.yPercent });
                setPointFinding(analyzeScenarioPoint(scenario, spot.xPercent, spot.yPercent, ''));
              }}
              aria-label={`Reveal mistake ${spot.id}: ${spot.label}`}
              style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              <span
                className={`font-mono-tabular flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold ${
                  idx === quizMistakeIdx
                    ? 'scale-110 border-white bg-[#E2C28B] text-slate-950'
                    : 'border-teal-300 bg-[#080E16]/90 text-teal-200'
                }`}
              >
                {spot.id}
              </span>
            </button>
          ))}
        </>
      )}

      {/* Top Floating Translucent Quiz Bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2 sm:inset-x-4 sm:top-4"
      >
        <div className="flex items-center gap-1 rounded-xl border border-white/20 bg-[#060C14]/55 p-1 backdrop-blur-xl">
          {MISTAKE_CHALLENGES.map((item, idx) => (
            <button
              key={`stage-case-${item.id}`}
              type="button"
              onClick={() => switchCase(idx)}
              className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:px-2.5 ${
                idx === quizCaseIdx
                  ? 'bg-teal-300 text-slate-950'
                  : 'text-slate-100 hover:bg-white/10'
              }`}
            >
              Case {item.indexLabel}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setQuizShowFixed((prev) => !prev);
              setQuizRevealed(false);
            }}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              quizShowFixed
                ? 'bg-emerald-400 text-slate-950 shadow-lg'
                : 'border border-emerald-300/45 bg-[#060C14]/65 text-emerald-200 backdrop-blur-xl hover:bg-emerald-400/20'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {quizShowFixed
                ? showArabic
                  ? 'Fixed Photo · الصورة الصح'
                  : 'Fixed Applied'
                : showArabic
                  ? 'Apply Fix · تطبيق الصح'
                  : 'Apply Fix'}
            </span>
          </button>

          {!quizRevealed ? (
            <button
              type="button"
              onClick={() => {
                setQuizShowFixed(false);
                setQuizRevealed(true);
                setQuizMistakeIdx(0);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-teal-300 px-3 text-xs font-semibold text-slate-950 shadow-lg hover:bg-teal-200 whitespace-nowrap shrink-0"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showArabic ? 'Highlight · كشف الأخطاء' : 'Reveal Errors'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setQuizRevealed(false);
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-white/25 bg-[#060C14]/60 px-3 text-xs font-medium text-white backdrop-blur-xl hover:bg-white/20 whitespace-nowrap shrink-0"
            >
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Hide</span>
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/25 bg-[#060C14]/60 px-2.5 text-xs font-medium text-white backdrop-blur-xl hover:bg-white/20 whitespace-nowrap shrink-0"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit</span>
          </button>
        </div>
      </div>

      {/* Top-Left Floating Translucent Prompt / Any-Point AI Diagnostic Card (keeps lower defects unobstructed) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute left-3 top-14 max-h-[calc(100%-4.25rem)] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto rounded-2xl border border-white/20 bg-[#060C14]/50 p-3 text-white shadow-[0_20px_50px_-14px_rgba(0,0,0,0.75)] backdrop-blur-xl sm:left-4 sm:top-16 sm:p-3.5"
      >
        {quizShowFixed ? (
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-emerald-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Corrected Standard Applied Inside Frame</span>
              </span>
              {showArabic && (
                <span dir="rtl" className="text-[#F5DFB5]">
                  تم تطبيق الصورة الصح داخل الإطار
                </span>
              )}
            </div>
            <p className="text-[11px] leading-relaxed text-slate-200">{scenario.preventionRule}</p>
            {showArabic && (
              <p dir="rtl" className="text-[11px] text-[#F5DFB5]">
                {scenario.preventionRuleAr}
              </p>
            )}
          </div>
        ) : pointFinding ? (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1.5 font-semibold ${
                  pointFinding.status === 'mistake' ? 'text-rose-200' : 'text-emerald-300'
                }`}
              >
                {pointFinding.status === 'mistake' ? (
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>
                  {showArabic ? pointFinding.objectNameAr : pointFinding.objectName}
                </span>
              </span>

              <button
                type="button"
                onClick={() => {
                  setQuizShowFixed(true);
                  setQuizRevealed(false);
                }}
                className="rounded-md bg-emerald-400/20 px-2 py-0.5 text-[11px] font-semibold text-emerald-200 hover:bg-emerald-400/30"
              >
                {showArabic ? 'ضع الصح في الصورة' : 'Show Fixed Photo'}
              </button>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-100">
              {pointFinding.whyEn}
            </p>
            {showArabic && (
              <p dir="rtl" className="text-[11px] leading-relaxed text-slate-200">
                {pointFinding.whyAr}
              </p>
            )}
            <p className="text-[11px] font-medium text-teal-200">
              {`Fix: ${pointFinding.fixEn}`}
            </p>
            {showArabic && (
              <p dir="rtl" className="text-[11px] font-medium text-[#F5DFB5]">
                {`خطوات التنفيذ الصحيح: ${pointFinding.fixAr}`}
              </p>
            )}
            {aiErrorNote && <p className="text-[10px] text-amber-200/80">{aiErrorNote}</p>}
          </div>
        ) : quizRevealed ? (
          <div className="space-y-2">
            <div className="flex flex-col gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-rose-200">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Mistake {mistake.id}: {mistake.label}
                </span>
              </span>
              <div className="grid grid-cols-5 gap-1">
                {scenario.mistakes.map((spot, idx) => (
                  <button
                    key={`quiz-step-${spot.id}`}
                    type="button"
                    onClick={() => {
                      setQuizMistakeIdx(idx);
                      setQuizGuess({ x: spot.xPercent, y: spot.yPercent });
                    }}
                    className={`font-mono-tabular h-7 rounded text-xs font-bold transition-colors ${
                      idx === quizMistakeIdx
                        ? 'bg-[#EADCC3] text-slate-950'
                        : 'bg-white/12 text-teal-200 hover:bg-white/20'
                    }`}
                  >
                    #{spot.id}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-xs leading-relaxed text-slate-100">{mistake.solution}</p>
            {showArabic && (
              <p dir="rtl" className="border-t border-white/15 pt-1.5 text-xs text-[#F4EAD5]">
                التنفيذ الصحيح: {mistake.solutionAr}
              </p>
            )}
          </div>
        ) : (
          <div>
            <p className="text-xs font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
              {scenario.audiencePrompt}
            </p>
            {showArabic && (
              <p
                dir="rtl"
                className="mt-1 border-t border-white/15 pt-1 text-[11px] text-[#F5DFB5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
              >
                {scenario.audiencePromptAr}
              </p>
            )}
          </div>
        )}

        {/* Quick AI Question Bar Inside Stage */}
        <form onSubmit={(e) => void handleAskStageInspector(e)} className="mt-2 flex gap-1.5">
          <input
            type="text"
            value={questionInput}
            onChange={(e) => setQuestionInput(e.target.value)}
            placeholder={
              showArabic
                ? 'اسأل عن أي نقطة بالصورة (مثال: ليه الزجاجة غلط؟)...'
                : 'Ask about any spot in this photo...'
            }
            dir={showArabic ? 'auto' : 'ltr'}
            className="h-8 min-w-0 flex-1 rounded-lg border border-white/20 bg-[#050A12]/70 px-2.5 text-xs text-white placeholder:text-slate-400 focus:border-teal-300 focus:outline-none"
          />
          <button
            type="submit"
            disabled={aiLoading || !questionInput.trim()}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-teal-300 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-200 disabled:opacity-45 shrink-0"
          >
            {aiLoading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{showArabic ? 'اسأل' : 'Ask'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
