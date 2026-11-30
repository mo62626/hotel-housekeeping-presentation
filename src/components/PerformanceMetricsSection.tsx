import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Link2,
  RotateCcw,
  TrendingUp,
  Volume2,
  VolumeX,
  Wrench,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  applySimulatedMetricIssue,
  buildPerformanceSpeech,
  CLEANLINESS_TARGET_PERCENT,
  computePerformanceSummary,
  EFFICIENCY_TARGET_PERCENT,
  filterMonthlyMetrics,
  getKpiGuideById,
  KPI_OPERATIONAL_GUIDES,
  MONTHLY_HOUSEKEEPING_METRICS,
  RESEARCH_TITLE_LINK,
  SHIFT_PERFORMANCE_BREAKDOWN,
  type DailyPerformancePoint,
  type KpiGuideId,
  type MetricsRange,
  type MetricsSeriesFocus,
  type MetricSimulationScenario,
  type ShiftPerformanceBreakdown,
} from '../data/performanceMetrics';
import { PerformanceMindMap } from './PerformanceMindMap';
import { speakInstantText, stopInstantSpeech } from '../utils/speechUtils';

interface PerformanceMetricsSectionProps {
  showArabic: boolean;
  speechRate?: number;
}

const RANGE_OPTIONS: { id: MetricsRange; label: string; labelAr: string }[] = [
  { id: '7d', label: 'Last 7 Days', labelAr: 'آخر 7 أيام' },
  { id: '14d', label: 'Last 14 Days', labelAr: 'آخر 14 يوماً' },
  { id: '30d', label: 'Last 30 Days', labelAr: 'آخر 30 يوماً' },
];

const SERIES_OPTIONS: { id: MetricsSeriesFocus; label: string }[] = [
  { id: 'both', label: 'Both Metrics' },
  { id: 'cleanliness', label: 'Cleanliness %' },
  { id: 'efficiency', label: 'Staff Efficiency %' },
];

const SIM_OPTIONS: { id: MetricSimulationScenario; label: string; labelAr: string }[] = [
  { id: 'normal', label: 'Normal Data', labelAr: 'الوضع الطبيعي' },
  { id: 'cleanliness-drop', label: 'Simulate Cleanliness Issue', labelAr: 'محاكاة هبوط النظافة' },
  { id: 'efficiency-delay', label: 'Simulate Delay Issue', labelAr: 'محاكاة تأخير الكفاءة' },
];

interface TooltipPayloadItem {
  name?: string;
  value?: number;
  dataKey?: string;
  color?: string;
  payload?: DailyPerformancePoint | ShiftPerformanceBreakdown;
}

function DailyTrendTooltip({
  active,
  payload,
  showArabic,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  showArabic: boolean;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0]?.payload as DailyPerformancePoint | undefined;
  if (!point) return null;

  return (
    <div className="rounded-xl border border-white/15 bg-[#081220]/95 px-3.5 py-2.5 text-xs text-white shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-1.5">
        <span className="font-semibold text-white">{point.dateLabel}</span>
        {showArabic && <span className="text-[#F5DFB5]">{point.dateLabelAr}</span>}
      </div>
      <div className="mt-2 space-y-1 font-mono-tabular">
        <div className="flex items-center justify-between gap-5">
          <span className="text-teal-200">Cleanliness Audit</span>
          <span className="font-semibold text-teal-300">{point.cleanlinessScore}%</span>
        </div>
        <div className="flex items-center justify-between gap-5">
          <span className="text-[#F5DFB5]">Staff Efficiency</span>
          <span className="font-semibold text-[#F5DFB5]">{point.staffEfficiency}%</span>
        </div>
        <div className="flex items-center justify-between gap-5 text-[11px] text-slate-300">
          <span>Avg Turnaround · Audited</span>
          <span>
            {point.avgTurnoverMin} min · {point.suitesAudited} suites
          </span>
        </div>
      </div>
    </div>
  );
}

function ShiftBarTooltip({
  active,
  payload,
  showArabic,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  showArabic: boolean;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0]?.payload as ShiftPerformanceBreakdown | undefined;
  if (!item) return null;

  return (
    <div className="rounded-xl border border-white/15 bg-[#081220]/95 px-3.5 py-2.5 text-xs text-white shadow-2xl backdrop-blur-xl">
      <p className="font-semibold text-white">{item.shiftLabel}</p>
      <p className="font-mono-tabular text-xs text-[#F5DFB5]">{item.windowLabel}</p>
      {showArabic && (
        <p dir="rtl" className="text-xs text-teal-200/90">
          {item.shiftLabelAr} · {item.windowLabelAr}
        </p>
      )}
      <div className="mt-2 space-y-1 border-t border-white/10 pt-1.5 font-mono-tabular">
        <div className="flex items-center justify-between gap-5">
          <span className="text-teal-200">Cleanliness</span>
          <span className="font-semibold text-teal-300">{item.cleanlinessScore}%</span>
        </div>
        <div className="flex items-center justify-between gap-5">
          <span className="text-[#F5DFB5]">Efficiency</span>
          <span className="font-semibold text-[#F5DFB5]">{item.staffEfficiency}%</span>
        </div>
      </div>
    </div>
  );
}

export function PerformanceMetricsSection({
  showArabic,
  speechRate = 1,
}: PerformanceMetricsSectionProps) {
  const [range, setRange] = useState<MetricsRange>('30d');
  const [seriesFocus, setSeriesFocus] = useState<MetricsSeriesFocus>('both');
  const [targetOnly, setTargetOnly] = useState<boolean>(false);
  const [simScenario, setSimScenario] = useState<MetricSimulationScenario>('normal');
  const [selectedKpiId, setSelectedKpiId] = useState<KpiGuideId>('cleanliness');
  const [selectedMindNodeId, setSelectedMindNodeId] = useState<string>('sanitization-wet');
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const simulatedDataset = applySimulatedMetricIssue(MONTHLY_HOUSEKEEPING_METRICS, simScenario);
  const filteredData = filterMonthlyMetrics(simulatedDataset, range, targetOnly);
  const summary = computePerformanceSummary(filteredData);
  const activeGuide = getKpiGuideById(selectedKpiId);

  const cleanlinessBreached = summary.avgCleanliness > 0 && summary.avgCleanliness < CLEANLINESS_TARGET_PERCENT;
  const efficiencyBreached = summary.avgEfficiency > 0 && summary.avgEfficiency < EFFICIENCY_TARGET_PERCENT;
  const turnaroundBreached = summary.avgTurnoverMinutes > 35;

  const stopSpeech = () => {
    stopInstantSpeech();
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => stopSpeech();
  }, []);

  const handleSelectKpi = (id: KpiGuideId) => {
    setSelectedKpiId(id);
    const guide = getKpiGuideById(id);
    setSelectedMindNodeId(guide.linkedMindMapNodeId);
  };

  const handleSimChange = (nextSim: MetricSimulationScenario) => {
    setSimScenario(nextSim);
    if (nextSim === 'cleanliness-drop') {
      handleSelectKpi('cleanliness');
    } else if (nextSim === 'efficiency-delay') {
      handleSelectKpi('efficiency');
    }
  };

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    setIsSpeaking(true);
    speakInstantText(buildPerformanceSpeech(summary, range), {
      rate: speechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <section
      id="performance-metrics"
      aria-label="Performance Metrics for Cleanliness Scores and Staff Efficiency"
      data-testid="performance-metrics-section"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B1421]/85 p-5 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.75)] backdrop-blur-md sm:p-9"
    >
      <div className="space-y-7">
        {/* Editorial Section Header & Interactive Filters */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-[#F5DFB5]">
              Monthly Hospitality Audit · Nov 01 – Nov 30 · 12-Hour AM &amp; PM Shifts
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Performance Metrics &amp; Troubleshooting
            </h2>
            {showArabic && (
              <p dir="rtl" className="mt-2 text-left text-sm font-medium text-teal-200/95">
                مؤشرات الأداء: كيف نقرأها ونستخدمها، وكيف نصلح المشكلات فور حدوثها، وعلاقتها بعنوان البحث مع الخريطة الذهنية
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Timeframe Segmented Control */}
            <div
              role="tablist"
              aria-label="Select metrics timeframe"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#08101A] p-1"
            >
              {RANGE_OPTIONS.map((opt) => {
                const isActive = range === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    data-testid={`metrics-range-${opt.id}`}
                    aria-selected={isActive}
                    onClick={() => setRange(opt.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-teal-400/20 text-teal-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            {/* Target >= 97% Filter Toggle */}
            <button
              type="button"
              data-testid="metrics-target-filter"
              aria-pressed={targetOnly}
              onClick={() => setTargetOnly((prev) => !prev)}
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                targetOnly
                  ? 'border-[#F5DFB5]/55 bg-[#F5DFB5]/15 text-[#F5DFB5]'
                  : 'border-white/10 bg-[#08101A] text-slate-300 hover:border-white/25'
              }`}
            >
              <span>≥ 97% Days Only</span>
            </button>

            <button
              type="button"
              onClick={handleToggleSpeech}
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
                  <span>Hear Metrics</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Research Title Relationship Banner + Problem Simulation Selector */}
        <div
          data-testid="research-title-connection"
          className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#08111C]/90 p-4 sm:p-5 lg:flex-row lg:items-center"
        >
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#F5DFB5]">
              <Link2 className="h-4 w-4 text-teal-300" aria-hidden="true" />
              <span>Research Title Link · علاقة مؤشرات الأداء بعنوان البحث</span>
            </div>
            <p className="text-sm font-semibold text-white">{RESEARCH_TITLE_LINK.titleEn}</p>
            {showArabic && (
              <p dir="rtl" className="text-left text-xs leading-relaxed text-teal-200/90 sm:text-sm">
                {RESEARCH_TITLE_LINK.titleAr} — {RESEARCH_TITLE_LINK.subtitleAr}
              </p>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Simulate performance problem scenario"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#060C15] p-1 shrink-0"
          >
            {SIM_OPTIONS.map((opt) => {
              const active = simScenario === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  data-testid={`metrics-sim-${opt.id}`}
                  aria-selected={active}
                  onClick={() => handleSimChange(opt.id)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? opt.id === 'normal'
                        ? 'bg-teal-400/20 text-teal-200'
                        : 'bg-rose-500/25 text-rose-100'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {showArabic ? opt.labelAr : opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 4-Column Clickable KPI Strip (Select any KPI to read Usage & Problem Fix) */}
        <div
          data-testid="performance-kpi-strip"
          className="grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08101A]/90 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
        >
          {/* KPI 1: Cleanliness */}
          <button
            type="button"
            data-testid="kpi-card-cleanliness"
            aria-pressed={selectedKpiId === 'cleanliness'}
            onClick={() => handleSelectKpi('cleanliness')}
            className={`p-5 text-left transition-colors ${
              selectedKpiId === 'cleanliness' ? 'bg-teal-400/[0.09]' : 'hover:bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-300">
                Hotel Cleanliness Score
                {showArabic && <span className="ml-1.5 text-teal-200/85">· النظافة</span>}
              </p>
              {cleanlinessBreached && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-rose-300">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Action Needed</span>
                </span>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span
                data-testid="kpi-avg-cleanliness"
                className={`font-mono-tabular text-3xl font-semibold ${
                  cleanlinessBreached ? 'text-rose-200' : 'text-white'
                }`}
              >
                {summary.avgCleanliness}%
              </span>
              <span className="font-mono-tabular text-xs font-medium text-teal-300">
                {summary.cleanlinessDelta >= 0 ? `+${summary.cleanlinessDelta}%` : `${summary.cleanlinessDelta}%`} trend
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Target {CLEANLINESS_TARGET_PERCENT}% · {showArabic ? 'اضغط لخطوات الاستخدام والإصلاح' : 'Click for usage & fix guide'}
            </p>
          </button>

          {/* KPI 2: Staff Efficiency */}
          <button
            type="button"
            data-testid="kpi-card-efficiency"
            aria-pressed={selectedKpiId === 'efficiency'}
            onClick={() => handleSelectKpi('efficiency')}
            className={`p-5 text-left transition-colors ${
              selectedKpiId === 'efficiency' ? 'bg-teal-400/[0.09]' : 'hover:bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-300">
                Staff Efficiency Rate
                {showArabic && <span className="ml-1.5 text-teal-200/85">· الكفاءة</span>}
              </p>
              {efficiencyBreached && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Below SLA</span>
                </span>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span
                data-testid="kpi-avg-efficiency"
                className={`font-mono-tabular text-3xl font-semibold ${
                  efficiencyBreached ? 'text-amber-200' : 'text-white'
                }`}
              >
                {summary.avgEfficiency}%
              </span>
              <span className="font-mono-tabular text-xs font-medium text-[#F5DFB5]">
                {summary.efficiencyDelta >= 0 ? `+${summary.efficiencyDelta}%` : `${summary.efficiencyDelta}%`} trend
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              SLA Goal {EFFICIENCY_TARGET_PERCENT}% · {showArabic ? 'اضغط لخطوات الاستخدام والإصلاح' : 'Click for usage & fix guide'}
            </p>
          </button>

          {/* KPI 3: Turnaround */}
          <button
            type="button"
            data-testid="kpi-card-turnaround"
            aria-pressed={selectedKpiId === 'turnaround'}
            onClick={() => handleSelectKpi('turnaround')}
            className={`p-5 text-left transition-colors ${
              selectedKpiId === 'turnaround' ? 'bg-teal-400/[0.09]' : 'hover:bg-white/[0.03]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-slate-300">
                Mean Suite Turnaround
                {showArabic && <span className="ml-1.5 text-teal-200/85">· زمن التجهيز</span>}
              </p>
              {turnaroundBreached && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delayed</span>
                </span>
              )}
            </div>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-mono-tabular text-3xl font-semibold text-white">
                {summary.avgTurnoverMinutes} min
              </span>
              <span className="font-mono-tabular text-xs font-medium text-teal-300">
                8:00 AM – 4:30 PM
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {showArabic ? 'ذروة التجهيز: 8:00 صباحاً – 4:30 مساءً' : 'Daytime checkout cleaning speed'}
            </p>
          </button>

          {/* KPI 4: Suites Audited */}
          <button
            type="button"
            data-testid="kpi-card-audits"
            aria-pressed={selectedKpiId === 'audits'}
            onClick={() => handleSelectKpi('audits')}
            className={`p-5 text-left transition-colors ${
              selectedKpiId === 'audits' ? 'bg-teal-400/[0.09]' : 'hover:bg-white/[0.03]'
            }`}
          >
            <p className="text-xs font-medium text-slate-300">
              Suites Audited ({filteredData.length}d)
              {showArabic && <span className="ml-1.5 text-teal-200/85">· فحص الجودة</span>}
            </p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <span className="font-mono-tabular text-3xl font-semibold text-white">
                {summary.totalAudits.toLocaleString('en-US')}
              </span>
              <span className="font-mono-tabular text-xs font-medium text-[#F5DFB5]">
                Peak {summary.bestCleanlinessDay?.cleanlinessScore ?? 0}%
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              {summary.bestCleanlinessDay
                ? `Highest QA score on ${summary.bestCleanlinessDay.dateLabel}`
                : 'No days match filter'}
            </p>
          </button>
        </div>

        {/* Empty-State Handling OR Dual Recharts Visualization Grid */}
        {filteredData.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#08101A]/90 px-6 py-14 text-center">
            <p className="text-base font-semibold text-white">
              No days in this range met the ≥ 97% threshold
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Reset the filter to view all simulated monthly cleanliness and efficiency scores.
            </p>
            <button
              type="button"
              onClick={() => {
                setRange('30d');
                setTargetOnly(false);
                setSimScenario('normal');
              }}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-teal-300 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-200"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Show All 30 Days</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Recharts AreaChart: 30-Day Cleanliness & Staff Efficiency Trend */}
            <div
              data-testid="metrics-trend-chart-card"
              className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#08101A]/90 p-5 sm:p-6 lg:col-span-7"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
                    <TrendingUp className="h-4 w-4" aria-hidden="true" />
                    <span>Daily Cleanliness &amp; Staff Efficiency Trend</span>
                  </div>
                  {showArabic && (
                    <p dir="rtl" className="mt-0.5 text-left text-xs text-slate-400">
                      تطور نسبة النظافة وكفاءة طاقم الإشراف الداخلي يومياً
                    </p>
                  )}
                </div>

                <div
                  role="tablist"
                  aria-label="Toggle metric series"
                  className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#060C14] p-0.5"
                >
                  {SERIES_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      role="tab"
                      aria-selected={seriesFocus === opt.id}
                      onClick={() => setSeriesFocus(opt.id)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        seriesFocus === opt.id
                          ? 'bg-white/15 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="h-[300px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={filteredData}
                    margin={{ top: 10, right: 12, left: -12, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="aquaCleanGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.34} />
                        <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="champagneEffGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#F5DFB5" stopOpacity={0.28} />
                        <stop offset="95%" stopColor="#F5DFB5" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis
                      dataKey="dateLabel"
                      stroke="#64748B"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      minTickGap={22}
                    />
                    <YAxis
                      domain={[80, 100]}
                      stroke="#64748B"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip content={<DailyTrendTooltip showArabic={showArabic} />} />
                    <ReferenceLine
                      y={CLEANLINESS_TARGET_PERCENT}
                      stroke="rgba(45,212,191,0.4)"
                      strokeDasharray="4 4"
                    />
                    <ReferenceLine
                      y={EFFICIENCY_TARGET_PERCENT}
                      stroke="rgba(245,223,181,0.35)"
                      strokeDasharray="3 3"
                    />
                    {(seriesFocus === 'both' || seriesFocus === 'cleanliness') && (
                      <Area
                        type="monotone"
                        dataKey="cleanlinessScore"
                        name="Cleanliness Score"
                        stroke="#2DD4BF"
                        strokeWidth={2.2}
                        fill="url(#aquaCleanGradient)"
                        activeDot={{ r: 5, fill: '#2DD4BF', stroke: '#060A10', strokeWidth: 2 }}
                      />
                    )}
                    {(seriesFocus === 'both' || seriesFocus === 'efficiency') && (
                      <Area
                        type="monotone"
                        dataKey="staffEfficiency"
                        name="Staff Efficiency"
                        stroke="#F5DFB5"
                        strokeWidth={2}
                        fill="url(#champagneEffGradient)"
                        activeDot={{ r: 5, fill: '#F5DFB5', stroke: '#060A10', strokeWidth: 2 }}
                      />
                    )}
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Right Recharts BarChart: Performance by 12-Hour AM / PM Shift Window */}
            <div
              data-testid="metrics-shift-chart-card"
              className="min-w-0 rounded-2xl border border-white/[0.08] bg-[#08101A]/90 p-5 sm:p-6 lg:col-span-5"
            >
              <div className="mb-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#F5DFB5]">
                  <BarChart3 className="h-4 w-4" aria-hidden="true" />
                  <span>By 12-Hour Shift Window (AM / PM)</span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-left text-xs text-slate-400">
                    مقارنة الأداء حسب الورديات بنظام 12 ساعة (صباحاً ومساءً)
                  </p>
                )}
              </div>

              <div className="h-[245px] w-full min-w-0">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={SHIFT_PERFORMANCE_BREAKDOWN}
                    margin={{ top: 8, right: 8, left: -16, bottom: 0 }}
                    barGap={4}
                  >
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis
                      dataKey="shiftLabel"
                      stroke="#64748B"
                      tick={{ fill: '#CBD5E1', fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />
                    <YAxis
                      domain={[85, 100]}
                      stroke="#64748B"
                      tick={{ fill: '#94A3B8', fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(v) => `${v}%`}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                      content={<ShiftBarTooltip showArabic={showArabic} />}
                    />
                    <Bar
                      dataKey="cleanlinessScore"
                      name="Cleanliness %"
                      fill="#2DD4BF"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={18}
                    />
                    <Bar
                      dataKey="staffEfficiency"
                      name="Efficiency %"
                      fill="#F5DFB5"
                      radius={[4, 4, 0, 0]}
                      maxBarSize={18}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Clean 12-Hour Shift Window Key */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.08] pt-3 text-xs text-slate-400">
                <span>AM: 6:00 AM – 4:30 PM</span>
                <span aria-hidden="true">·</span>
                <span>Handover: 3:30 PM – 4:30 PM</span>
                <span aria-hidden="true">·</span>
                <span>PM: 4:00 PM – 11:30 PM</span>
              </div>
            </div>
          </div>
        )}

        {/* How to Use Metrics + Troubleshooting Fix Playbook */}
        <div
          data-testid="metrics-usage-fix-playbook"
          className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#08101A]/90 p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#F5DFB5]">
                <BookOpen className="h-4 w-4 text-teal-300" aria-hidden="true" />
                <span>How to Use This Metric &amp; Fix Problems When They Occur</span>
              </div>
              {showArabic && (
                <p dir="rtl" className="mt-1 text-left text-xs text-teal-200/95 sm:text-sm">
                  كيف نستخدم مؤشر الأداء يومياً، ولو حصلت مشكلة في أي مؤشر إزاي نصلحها خطوة بخطوة
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#060C14] p-1">
              {KPI_OPERATIONAL_GUIDES.map((g) => {
                const isActive = g.id === selectedKpiId;
                return (
                  <button
                    key={`guide-tab-${g.id}`}
                    type="button"
                    data-testid={`guide-tab-${g.id}`}
                    aria-pressed={isActive}
                    onClick={() => handleSelectKpi(g.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-[#F5DFB5] text-slate-950 font-semibold'
                        : 'text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {showArabic ? g.titleAr : g.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: How to Use + Relation to Research */}
            <div className="space-y-4 lg:col-span-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">
                    {activeGuide.title}
                  </span>
                  <span className="text-xs font-semibold text-teal-300">
                    {activeGuide.targetLabel}
                  </span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="text-xs font-semibold text-[#F5DFB5]">
                    {activeGuide.titleAr} · {activeGuide.targetLabelAr}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 border-t border-white/[0.08] pt-3">
                <p className="text-xs font-semibold text-teal-300">
                  1. How to Read &amp; Use It · طريقة الاستخدام
                </p>
                <p className="text-xs leading-relaxed text-slate-200">{activeGuide.howToUseEn}</p>
                {showArabic && (
                  <p dir="rtl" className="text-xs leading-relaxed text-[#F5DFB5]">
                    التنفيذ: {activeGuide.howToUseAr}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 border-t border-white/[0.08] pt-3">
                <p className="text-xs font-semibold text-[#F5DFB5]">
                  2. Link to Research Title · العلاقة بعنوان البحث
                </p>
                <p className="text-xs leading-relaxed text-slate-300">
                  {activeGuide.researchRelationEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="text-xs leading-relaxed text-teal-200/90">
                    {activeGuide.researchRelationAr}
                  </p>
                )}
              </div>
            </div>

            {/* Right: If a Problem Occurs — Root Cause & 3-Step Fix */}
            <div className="space-y-4 rounded-xl border border-white/10 bg-[#060C15]/85 p-4 sm:p-5 lg:col-span-7">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/[0.08] pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-200">
                    <Wrench className="h-4 w-4 text-rose-300" aria-hidden="true" />
                    <span>If a Problem Occurs · لو حصلت مشكلة نصلحها إزاي؟</span>
                  </div>
                  <p className="text-xs text-slate-200">{activeGuide.problemTriggerEn}</p>
                  {showArabic && (
                    <p dir="rtl" className="text-xs font-medium text-rose-200">
                      {activeGuide.problemTriggerAr}
                    </p>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>3-Step Recovery</span>
                </span>
              </div>

              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#F5DFB5]">
                  Root Cause · السبب المحتمل:
                </p>
                <p className="text-xs leading-relaxed text-slate-300">{activeGuide.rootCauseEn}</p>
                {showArabic && (
                  <p dir="rtl" className="text-xs leading-relaxed text-slate-300">
                    {activeGuide.rootCauseAr}
                  </p>
                )}
              </div>

              <div className="space-y-2.5">
                {activeGuide.fixSteps.map((fx) => (
                  <div
                    key={`kpi-fix-${activeGuide.id}-${fx.step}`}
                    className="flex items-start gap-3 rounded-xl border border-white/[0.07] bg-[#0B1421]/90 p-3"
                  >
                    <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-300 text-xs font-bold text-slate-950">
                      {fx.step}
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-xs leading-relaxed text-white">{fx.en}</p>
                      {showArabic && (
                        <p dir="rtl" className="text-xs leading-relaxed text-teal-200/95">
                          التنفيذ: {fx.ar}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Mind Map Connecting Research Title -> Branches -> KPIs & Fixes */}
        <PerformanceMindMap
          selectedNodeId={selectedMindNodeId}
          onSelectNode={(node) => {
            setSelectedMindNodeId(node.id);
            setSelectedKpiId(node.linkedKpiId);
          }}
          onInspectKpi={(kpiId) => handleSelectKpi(kpiId)}
          showArabic={showArabic}
        />
      </div>
    </section>
  );
}
