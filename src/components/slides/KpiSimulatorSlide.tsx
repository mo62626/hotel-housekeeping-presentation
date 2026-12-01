import { useState } from 'react';
import { AlertCircle, CheckCircle2, Radar, RotateCcw } from 'lucide-react';
import { INITIAL_SIMULATOR_AXES, SIMULATOR_PRESETS } from '../../data/presentationDeck';
import {
  calculateRadarPolygonPoints,
  evaluateSimulatorMetrics,
  type RadarMetricAxis,
} from '../../utils/presentationLogic';
import { En } from '../En';

interface KpiSimulatorSlideProps {
  showArabic: boolean;
}

export function KpiSimulatorSlide({ showArabic }: KpiSimulatorSlideProps) {
  const [axes, setAxes] = useState<RadarMetricAxis[]>(INITIAL_SIMULATOR_AXES);
  const [activePresetId, setActivePresetId] = useState<string>('benchmark');

  const summary = evaluateSimulatorMetrics(axes);

  const cx = 145;
  const cy = 140;
  const maxR = 98;

  const livePolygon = calculateRadarPolygonPoints(
    axes.map((a) => a.value),
    cx,
    cy,
    maxR
  );
  const targetPolygon = calculateRadarPolygonPoints(
    axes.map((a) => a.target),
    cx,
    cy,
    maxR
  );

  const applyPreset = (presetId: string) => {
    const preset = SIMULATOR_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(presetId);
    setAxes((prev) =>
      prev.map((a) => ({ ...a, value: preset.values[a.id] ?? a.value }))
    );
  };

  const updateSlider = (id: string, nextValue: number) => {
    setActivePresetId('custom');
    setAxes((prev) =>
      prev.map((a) => (a.id === id ? { ...a, value: nextValue } : a))
    );
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      {/* Left 7 Cols: Scenario Presets + 5 Live Sliders */}
      <div className="space-y-3 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 lg:col-span-7 dark:border-white/10 dark:bg-[#070B14]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="flex items-center gap-2 text-xs font-extrabold text-slate-900 dark:text-white">
            <Radar className="h-4 w-4 text-teal-600 dark:text-teal-300" />
            <span>Operational Scenario Presets · سيناريوهات المحاكاة</span>
          </h3>
          <button
            type="button"
            onClick={() => applyPreset('benchmark')}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-teal-400 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-200"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SIMULATOR_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              className={`rounded-xl border px-2.5 py-2 text-left text-[11px] font-bold transition-all ${
                activePresetId === preset.id
                  ? 'border-teal-500 bg-teal-600 text-white shadow-sm dark:border-teal-300 dark:bg-teal-400/25 dark:text-teal-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:border-teal-400/50 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-200'
              }`}
            >
              <span className="block leading-tight">{preset.labelEn}</span>
              {showArabic && (
                <span dir="rtl" className="mt-0.5 block text-right text-[10px] opacity-90">
                  {preset.labelAr}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* 5 Parameter Sliders */}
        <div className="space-y-2.5 pt-1">
          {axes.map((ax) => {
            const delta = ax.value - ax.target;
            return (
              <div
                key={ax.id}
                className="rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                  <div>
                    <span className="text-slate-900 dark:text-white">{ax.labelEn}</span>
                    {showArabic && (
                      <span dir="rtl" className="ml-2 text-[11px] text-teal-700 dark:text-[#EADCC3]">
                        · {ax.labelAr}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 font-outfit">
                    <span
                      className={`text-[11px] ${
                        delta >= 0
                          ? 'text-teal-600 dark:text-teal-300'
                          : 'text-amber-600 dark:text-[#E2C28B]'
                      }`}
                    >
                      {delta >= 0 ? `+${delta}%` : `${delta}%`} vs SLA
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-900 dark:bg-white/10 dark:text-white">
                      {ax.value}%
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  min={50}
                  max={100}
                  value={ax.value}
                  aria-label={`${ax.labelEn} slider`}
                  onChange={(e) => updateSlider(ax.id, Number(e.target.value))}
                  className="mt-1.5 h-2 w-full cursor-pointer accent-teal-600 dark:accent-teal-300"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Right 5 Cols: Live 5-Axis SVG Radar Chart + Gap Readout */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 lg:col-span-5 dark:border-white/10 dark:bg-[#070B14]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
              Composite Score · المعدل العام
            </p>
            <div className="flex items-baseline gap-2">
              <En className="text-2xl font-extrabold text-teal-700 dark:text-[#EADCC3]">
                {summary.overallScore}%
              </En>
              <span
                className={`font-outfit text-xs font-bold ${
                  summary.gapToTarget >= 0
                    ? 'text-teal-700 dark:text-teal-300'
                    : 'text-amber-600 dark:text-[#E2C28B]'
                }`}
              >
                (Gap: {summary.gapToTarget >= 0 ? `+${summary.gapToTarget}%` : `${summary.gapToTarget}%`})
              </span>
            </div>
          </div>

          <span
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
              summary.statusLevel === 'optimal'
                ? 'bg-teal-500/15 text-teal-700 dark:text-teal-300'
                : summary.statusLevel === 'warning'
                  ? 'bg-amber-500/15 text-amber-700 dark:text-[#E2C28B]'
                  : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
            }`}
          >
            {summary.statusLevel === 'optimal' ? (
              <CheckCircle2 className="h-3.5 w-3.5" />
            ) : (
              <AlertCircle className="h-3.5 w-3.5" />
            )}
            <span>{summary.statusLevel.toUpperCase()}</span>
          </span>
        </div>

        {/* 5-Axis SVG Radar Pentagon */}
        <div className="flex items-center justify-center rounded-xl border border-slate-200/90 bg-white p-2 dark:border-white/10 dark:bg-[#0B131E]">
          <svg viewBox="0 0 290 270" className="h-56 w-full max-w-[300px]" aria-label="KPI Radar Chart">
            {/* Concentric Grid Pentagons (60%, 80%, 100%) */}
            {[60, 80, 100].map((level) => (
              <polygon
                key={level}
                points={calculateRadarPolygonPoints([level, level, level, level, level], cx, cy, maxR)}
                fill="none"
                stroke="currentColor"
                className="text-slate-300 dark:text-white/15"
                strokeWidth="1"
              />
            ))}

            {/* Axis Spokes & Labels */}
            {axes.map((ax, i) => {
              const angle = (Math.PI * 2 * i) / 5 - Math.PI / 2;
              const lx = cx + (maxR + 22) * Math.cos(angle);
              const ly = cy + (maxR + 18) * Math.sin(angle);
              const vx = cx + maxR * Math.cos(angle);
              const vy = cy + maxR * Math.sin(angle);
              return (
                <g key={ax.id}>
                  <line
                    x1={cx}
                    y1={cy}
                    x2={vx}
                    y2={vy}
                    stroke="currentColor"
                    className="text-slate-300 dark:text-white/15"
                    strokeWidth="1"
                  />
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-slate-700 text-[9.5px] font-bold dark:fill-slate-200"
                  >
                    {ax.labelEn.split(' ')[0]}
                  </text>
                </g>
              );
            })}

            {/* Target SLA Polygon (Dashed Champagne Gold) */}
            <polygon
              points={targetPolygon}
              fill="rgba(212,168,83,0.12)"
              stroke="#D4A853"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* Live Simulated Polygon (Lagoon Teal) */}
            <polygon
              points={livePolygon}
              fill="rgba(45,212,191,0.22)"
              stroke="#14B8A6"
              strokeWidth="2.4"
            />
          </svg>
        </div>

        {/* Recovery Guidance Card */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-3 dark:border-white/10 dark:bg-[#0B131E]">
          <p className="text-[11px] font-extrabold text-slate-900 dark:text-white">
            {summary.statusLabelEn}
          </p>
          <p className="mt-1 text-[11.5px] text-slate-700 dark:text-slate-200 leading-snug">
            {summary.recommendationEn}
          </p>
          {showArabic && (
            <p
              dir="rtl"
              className="mt-1.5 border-t border-slate-100 pt-1.5 text-right text-[11px] font-semibold text-teal-700 dark:border-white/10 dark:text-[#EADCC3] leading-snug"
            >
              {summary.statusLabelAr} — {summary.recommendationAr}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
