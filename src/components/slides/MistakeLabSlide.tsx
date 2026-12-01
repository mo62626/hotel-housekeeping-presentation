import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  HelpCircle,
  Layers,
  MousePointerClick,
  Search,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  analyzeScenarioPoint,
  MISTAKE_CHALLENGES,
  type PointAuditFinding,
} from '../../data/mistakeChallenges';
import { SafeImage } from '../SafeImage';

interface MistakeLabSlideProps {
  showArabic: boolean;
}

type LabMode = 'tap' | 'highlight' | 'compare' | 'fixed';

export function MistakeLabSlide({ showArabic }: MistakeLabSlideProps) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [mode, setMode] = useState<LabMode>('highlight');
  const [selectedPinId, setSelectedPinId] = useState<number>(1);
  const [questionInput, setQuestionInput] = useState('');
  const [clickedPoint, setClickedPoint] = useState<{
    x: number;
    y: number;
    finding: PointAuditFinding;
  } | null>(null);

  const scenario = MISTAKE_CHALLENGES[scenarioIndex] ?? MISTAKE_CHALLENGES[0];

  const activeMistake = useMemo(() => {
    return (
      scenario.mistakes.find((m) => m.id === selectedPinId) ??
      scenario.mistakes[0]
    );
  }, [scenario, selectedPinId]);

  const handleScenarioChange = (idx: number) => {
    setScenarioIndex(idx);
    setSelectedPinId(1);
    setClickedPoint(null);
    setQuestionInput('');
  };

  const handleImageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mode === 'fixed') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPercent = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPercent = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    const finding = analyzeScenarioPoint(scenario, xPercent, yPercent, '');
    setClickedPoint({ x: xPercent, y: yPercent, finding });
    if (finding.linkedMistakeId != null) {
      setSelectedPinId(finding.linkedMistakeId);
    }
  };

  const handleQuestionAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionInput.trim();
    if (!trimmed) return;
    const finding = analyzeScenarioPoint(scenario, 50, 50, trimmed);
    setClickedPoint({ x: 50, y: 50, finding });
    if (finding.linkedMistakeId != null) {
      setSelectedPinId(finding.linkedMistakeId);
    }
  };

  const showPins = mode === 'highlight' || mode === 'compare';

  return (
    <div className="space-y-3" data-testid="mistake-lab-slide">
      {/* Top Bar: 3 Scenario Tabs + 4 Action Modes */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-2.5 dark:border-white/10 dark:bg-[#070B14]">
        <div className="flex flex-wrap items-center gap-1.5">
          {MISTAKE_CHALLENGES.map((sc, idx) => {
            const active = idx === scenarioIndex;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => handleScenarioChange(idx)}
                className={`rounded-xl px-3 py-1.5 text-left text-xs font-extrabold transition-all ${
                  active
                    ? 'bg-emerald-600 text-white shadow-[0_0_16px_rgba(22,163,74,0.35)] dark:ring-1 dark:ring-[#39FF14]/60'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-200'
                }`}
              >
                <span className="font-outfit mr-1">{sc.indexLabel}.</span>
                <span>{sc.title}</span>
              </button>
            );
          })}
        </div>

        {/* 4 View / Action Modes */}
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('tap')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              mode === 'tap'
                ? 'bg-sky-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
            }`}
          >
            <MousePointerClick className="h-3.5 w-3.5" />
            <span>1. Tap Surface</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('highlight')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              mode === 'highlight'
                ? 'bg-amber-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>2. Show 10 Pins</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('compare')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              mode === 'compare'
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 bg-white text-slate-700 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>3. Before / After</span>
          </button>

          <button
            type="button"
            data-testid="mistake-apply-fix-btn"
            onClick={() => setMode('fixed')}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
              mode === 'fixed'
                ? 'bg-emerald-600 text-white ring-2 ring-[#39FF14]'
                : 'border border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-[#39FF14]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>4. Apply Fix Photo</span>
          </button>
        </div>
      </div>

      {/* Main 12-Col Split: Photo Stage Left (7 cols) + Inspection Detail Right (5 cols) */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-7">
          {mode === 'compare' ? (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-[#FAF9F6] dark:bg-[#070B14]">
                <SafeImage
                  src={scenario.imageSrc}
                  alt={scenario.imageAlt}
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="border-t border-slate-900/10 px-3 py-1.5 text-[11px] font-bold text-amber-700 dark:border-white/10 dark:text-amber-300">
                  BEFORE · 10 Field Defects ({scenario.title})
                </div>
              </div>

              <div className="relative overflow-hidden rounded-2xl border border-emerald-500/50 bg-[#FAF9F6] dark:bg-[#070B14]">
                <SafeImage
                  src={scenario.fixedImageSrc}
                  alt={scenario.fixedImageAlt}
                  className="aspect-[16/11] w-full object-cover"
                />
                <div className="border-t border-slate-900/10 px-3 py-1.5 text-[11px] font-bold text-emerald-700 dark:border-white/10 dark:text-[#39FF14]">
                  AFTER · White-Glove Verified Standard
                </div>
              </div>
            </div>
          ) : (
            <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-[#FAF9F6] dark:border-white/10 dark:bg-[#070B14]">
              <div
                onClick={handleImageClick}
                className={`relative select-none ${mode === 'fixed' ? 'cursor-default' : 'cursor-crosshair'}`}
              >
                <SafeImage
                  src={mode === 'fixed' ? scenario.fixedImageSrc : scenario.imageSrc}
                  alt={mode === 'fixed' ? scenario.fixedImageAlt : scenario.imageAlt}
                  className="aspect-[16/10] w-full object-cover"
                />

                {/* Numbered Pins 1..10 (never overlapping external bars) */}
                {showPins &&
                  scenario.mistakes.map((spot) => {
                    const isSelected = spot.id === selectedPinId;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedPinId(spot.id);
                          setClickedPoint(null);
                        }}
                        aria-label={`Mistake ${spot.id}: ${spot.label}`}
                        style={{
                          left: `${spot.xPercent}%`,
                          top: `${spot.yPercent}%`,
                        }}
                        className={`font-outfit absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[11px] font-extrabold shadow-md transition-transform hover:scale-115 ${
                          isSelected
                            ? 'z-20 scale-120 bg-[#39FF14] text-slate-950 ring-2 ring-white shadow-[0_0_16px_rgba(57,255,20,0.85)]'
                            : 'z-10 border border-white bg-amber-600/95 text-white hover:bg-emerald-600'
                        }`}
                      >
                        {spot.id}
                      </button>
                    );
                  })}

                {/* Custom Tap Marker when in Tap mode */}
                {mode === 'tap' && clickedPoint && (
                  <span
                    style={{
                      left: `${clickedPoint.x}%`,
                      top: `${clickedPoint.y}%`,
                    }}
                    className="pointer-events-none absolute z-20 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#39FF14] bg-[#39FF14]/30 shadow-[0_0_16px_rgba(57,255,20,0.85)]"
                  />
                )}
              </div>

              {/* Clean Footer Strip BELOW image (never overlaying pin #10) */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/10 bg-white px-3 py-2 text-[11px] dark:border-white/10 dark:bg-[#0B131E]">
                <span className="font-bold text-slate-700 dark:text-slate-200">
                  {mode === 'fixed'
                    ? `Fixed View: ${scenario.title} passes all 10 checkpoints`
                    : scenario.audiencePrompt}
                </span>
                {showArabic && (
                  <span dir="rtl" className="text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                    {mode === 'fixed' ? 'الصورة القياسية بعد تطبيق الحلول العشرة' : scenario.audiencePromptAr}
                  </span>
                )}
              </div>
            </div>
          )}

          {/* 10 Numbered Selector Pills Below Photo */}
          <div className="flex flex-wrap items-center gap-1.5">
            {scenario.mistakes.map((spot) => {
              const active = spot.id === selectedPinId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => {
                    setSelectedPinId(spot.id);
                    setClickedPoint(null);
                    if (mode === 'fixed') setMode('highlight');
                  }}
                  className={`font-outfit rounded-lg border px-2 py-1 text-[11px] font-extrabold transition-colors ${
                    active
                      ? 'border-emerald-600 bg-emerald-600 text-white dark:border-[#39FF14] dark:bg-[#39FF14] dark:text-slate-950'
                      : 'border-slate-200 bg-[#FAF9F6] text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-200'
                  }`}
                >
                  #{spot.id}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 5 Cols: Active Defect Inspection + Ask Audit Assistant */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          <div className="rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 dark:border-white/10 dark:bg-[#070B14]">
            <div className="flex items-center justify-between gap-2">
              <span className="font-outfit rounded-md bg-amber-500/15 px-2 py-0.5 text-[11px] font-bold text-amber-700 dark:text-amber-300">
                Checkpoint #{activeMistake.id} of 10
              </span>
              <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                {scenario.zoneLabel}
              </span>
            </div>

            <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
              {clickedPoint && clickedPoint.finding.status === 'compliant' && mode === 'tap'
                ? clickedPoint.finding.objectName
                : activeMistake.label}
            </h3>
            {showArabic && (
              <p dir="rtl" className="mt-0.5 text-right text-xs font-bold text-emerald-700 dark:text-emerald-300">
                {clickedPoint && clickedPoint.finding.status === 'compliant' && mode === 'tap'
                  ? clickedPoint.finding.objectNameAr
                  : activeMistake.labelAr}
              </p>
            )}

            {/* Why It Fails */}
            <div className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-amber-700 dark:text-amber-300">
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Why This Fails Audit</span>
              </p>
              <p className="mt-1 text-[11.5px] font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                {clickedPoint && mode === 'tap'
                  ? clickedPoint.finding.whyEn
                  : activeMistake.mistake}
              </p>
              {showArabic && (
                <p
                  dir="rtl"
                  className="mt-1 text-right text-[11.5px] font-medium leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {clickedPoint && mode === 'tap'
                    ? clickedPoint.finding.whyAr
                    : activeMistake.mistakeAr}
                </p>
              )}
            </div>

            {/* 3-Step Execution Fix */}
            <div className="mt-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 dark:border-[#39FF14]/35">
              <p className="flex items-center gap-1.5 text-[11px] font-extrabold text-emerald-700 dark:text-[#39FF14]">
                <Wrench className="h-3.5 w-3.5" />
                <span>Corrective Action &amp; 3-Step Fix</span>
              </p>
              <p className="mt-1 text-[11.5px] font-semibold leading-relaxed text-slate-800 dark:text-slate-100">
                {clickedPoint && mode === 'tap'
                  ? clickedPoint.finding.fixEn
                  : activeMistake.solution}
              </p>
              {showArabic && (
                <p
                  dir="rtl"
                  className="mt-1 text-right text-[11.5px] font-semibold leading-relaxed text-emerald-800 dark:text-emerald-200"
                >
                  {clickedPoint && mode === 'tap'
                    ? clickedPoint.finding.fixAr
                    : activeMistake.solutionAr}
                </p>
              )}
            </div>
          </div>

          {/* Interactive Surface Keyword Query + Prevention Rule */}
          <div className="rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-3.5 dark:border-white/10 dark:bg-[#070B14]">
            <form onSubmit={handleQuestionAsk} className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  placeholder="Ask about bottle, drawer, shower, trolley..."
                  className="w-full rounded-xl border border-slate-300 bg-white py-1.5 pr-3 pl-8 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-[#0B131E] dark:text-white"
                />
              </div>
              <button
                type="submit"
                className="rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-500"
              >
                Inspect
              </button>
            </form>

            <div className="mt-2.5 flex items-start gap-2 rounded-xl border border-sky-500/25 bg-sky-500/5 p-2.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
              <div className="flex-1">
                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                  {scenario.preventionRule}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] text-sky-700 dark:text-sky-300">
                    {scenario.preventionRuleAr}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
