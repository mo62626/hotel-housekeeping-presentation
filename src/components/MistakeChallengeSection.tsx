import { useEffect, useState, type FormEvent, type MouseEvent } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  Crosshair,
  Eye,
  HelpCircle,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  analyzeScenarioPoint,
  type MistakeChallengeScenario,
  type PointAuditFinding,
} from '../data/mistakeChallenges';
import { speakInstantText, stopInstantSpeech } from '../utils/speechUtils';

interface MistakeChallengeSectionProps {
  challenges: MistakeChallengeScenario[];
  showArabic: boolean;
  speechRate?: number;
}

type PhotoInspectView = 'mistake' | 'spotlight' | 'compare' | 'fixed';

export function MistakeChallengeSection({
  challenges,
  showArabic,
  speechRate = 1,
}: MistakeChallengeSectionProps) {
  const [scenarioIdx, setScenarioIdx] = useState<number>(0);
  const [viewMode, setViewMode] = useState<PhotoInspectView>('mistake');
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [activeMistakeIdx, setActiveMistakeIdx] = useState<number>(0);
  const [clickedPoint, setClickedPoint] = useState<{ x: number; y: number } | null>(null);
  const [pointFinding, setPointFinding] = useState<PointAuditFinding | null>(null);
  const [questionInput, setQuestionInput] = useState<string>('');
  const [aiStatusNote, setAiStatusNote] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  const scenario = challenges[scenarioIdx] ?? challenges[0];
  const activeMistake = scenario.mistakes[activeMistakeIdx] ?? scenario.mistakes[0];

  const stopSpeech = () => {
    stopInstantSpeech();
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      stopSpeech();
    };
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

  const resetForScenario = (idx: number) => {
    stopSpeech();
    setScenarioIdx(idx);
    setViewMode('mistake');
    setActiveMistakeIdx(0);
    setClickedPoint(null);
    setPointFinding(null);
    setQuestionInput('');
    setAiStatusNote('');
  };

  const handlePhotoClick = (e: MouseEvent<HTMLDivElement>) => {
    if (viewMode === 'compare') return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const x = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(4, Math.min(96, ((e.clientY - rect.top) / rect.height) * 100));
    setClickedPoint({ x, y });
    const finding = analyzeScenarioPoint(scenario, x, y, questionInput);
    setPointFinding(finding);
    setAiStatusNote('');
    if (finding.linkedMistakeId != null) {
      const matchIdx = scenario.mistakes.findIndex((m) => m.id === finding.linkedMistakeId);
      if (matchIdx >= 0) setActiveMistakeIdx(matchIdx);
    }
  };

  const runLiveAiOrInstantCheck = async (customQuestion?: string) => {
    const q = (customQuestion ?? questionInput).trim();
    const targetX = clickedPoint?.x ?? activeMistake.xPercent;
    const targetY = clickedPoint?.y ?? activeMistake.yPercent;

    // Instant contextual room analysis immediately populates without lag
    const instant = analyzeScenarioPoint(scenario, targetX, targetY, q);
    setPointFinding(instant);
    if (!clickedPoint) {
      setClickedPoint({ x: targetX, y: targetY });
    }
    if (instant.linkedMistakeId != null) {
      const matchIdx = scenario.mistakes.findIndex((m) => m.id === instant.linkedMistakeId);
      if (matchIdx >= 0) setActiveMistakeIdx(matchIdx);
    }

    setIsAiLoading(true);
    setAiStatusNote('');
    try {
      const res = await fetch('/api/inspect-mistake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scenarioId: scenario.id,
          xPercent: Math.round(targetX),
          yPercent: Math.round(targetY),
          question: q,
        }),
      });
      const data = (await res.json()) as {
        source?: string;
        objectName?: string;
        objectNameAr?: string;
        status?: 'mistake' | 'compliant';
        whyEn?: string;
        whyAr?: string;
        fixEn?: string;
        fixAr?: string;
        missingKey?: boolean;
        error?: string;
      };

      if (res.ok && data.source === 'gemini') {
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
        setAiStatusNote(
          showArabic
            ? 'تم التحليل المباشر عبر Gemini Vision'
            : 'Analyzed live via Gemini Vision'
        );
      } else if (data.missingKey) {
        setAiStatusNote(
          showArabic
            ? 'التحليل المكاني الفوري مفعّل (أضف مفتاح Gemini في Settings > Secrets لتفعيل الرؤية المباشرة للأسئلة الحرة).'
            : 'Built-in spatial audit shown. Add GEMINI_API_KEY in Settings > Secrets for live Gemini Vision Q&A.'
        );
      } else if (data.error) {
        setAiStatusNote(data.error);
      }
    } catch {
      setAiStatusNote(
        showArabic
          ? 'تم عرض نتيجة التدقيق المدمج للنقطة المحددة.'
          : 'Built-in spatial room audit shown for this coordinate.'
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void runLiveAiOrInstantCheck();
  };

  const activeSpeechSummary = pointFinding
    ? `${pointFinding.objectName}. ${pointFinding.whyEn} Corrective fix: ${pointFinding.fixEn}`
    : `${activeMistake.label}. Mistake identified: ${activeMistake.mistake} Hospitality solution: ${activeMistake.solution}`;

  return (
    <section
      id="mistake-challenge"
      aria-label="Interactive Spot the Mistake and Fixed Photo Inspector"
      data-testid="mistake-challenge-section"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1624]/82 p-4 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-8"
    >
      <div className="space-y-6">
        {/* Header & Scenario Tabs */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#EADCC3]">
              AI Spot &amp; Fix Audit · Case {scenario.indexLabel} / 03 · {scenario.zoneLabel}
            </p>
            <h2 className="font-display mt-1.5 text-2xl font-bold tracking-tight text-white sm:text-4xl">
              Spot the Mistake &amp; Apply Fix in Photo
            </h2>
            {showArabic && (
              <p dir="rtl" className="mt-1.5 text-left text-xs font-medium text-teal-200/90 sm:text-sm">
                اضغط على أي نقطة في الصورة أو اسأل المدقق: لماذا هذا خطأ؟ وشاهد تطبيق الحل الصحيح داخل الصورة
              </p>
            )}
          </div>

          <div
            role="tablist"
            aria-label="Mistake audit scenarios"
            className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#070B12] p-1"
          >
            {challenges.map((item, idx) => {
              const isSelected = idx === scenarioIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => resetForScenario(idx)}
                  className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-0 whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#E2C28B] text-slate-950 font-semibold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {item.indexLabel}. {item.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Mode Visual Switcher Bar (Works on Phone & Desktop) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Inspection photo view mode"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#070B12] p-1"
          >
            <button
              type="button"
              data-testid="view-mode-mistake"
              onClick={() => setViewMode('mistake')}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-0 whitespace-nowrap shrink-0 ${
                viewMode === 'mistake'
                  ? 'bg-white/15 text-white'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              1. Tap Any Point
            </button>
            <button
              type="button"
              data-testid="reveal-mistakes-btn"
              onClick={() => {
                setViewMode('spotlight');
                setClickedPoint({
                  x: activeMistake.xPercent,
                  y: activeMistake.yPercent,
                });
                setPointFinding(
                  analyzeScenarioPoint(scenario, activeMistake.xPercent, activeMistake.yPercent)
                );
              }}
              className={`min-h-[40px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-0 whitespace-nowrap shrink-0 ${
                viewMode === 'spotlight'
                  ? 'bg-rose-400/20 text-rose-200'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {showArabic
                ? `2. Highlight (${scenario.mistakes.length}) · كشف الأخطاء`
                : `2. Highlight (${scenario.mistakes.length} Errors)`}
            </button>
            <button
              type="button"
              data-testid="view-mode-compare"
              onClick={() => setViewMode('compare')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors sm:min-h-0 whitespace-nowrap shrink-0 ${
                viewMode === 'compare'
                  ? 'bg-[#E2C28B]/20 text-[#E2C28B]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showArabic ? '3. Compare · مقارنة' : '3. Compare Slider'}</span>
            </button>
            <button
              type="button"
              data-testid="apply-fix-photo-btn"
              onClick={() => setViewMode('fixed')}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors sm:min-h-0 whitespace-nowrap shrink-0 ${
                viewMode === 'fixed'
                  ? 'bg-teal-300 text-slate-950'
                  : 'bg-teal-400/15 text-teal-200 hover:bg-teal-400/25'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showArabic ? '4. Apply Fix · تطبيق الحل بالصورة' : '4. Apply Fix in Photo'}</span>
            </button>
          </div>
        </div>

        {/* 2-Column Split: Photo Canvas + Interactive AI Q&A / Solution Panel */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Mistake / Split / Fixed Image Stage */}
          <div className="lg:col-span-7">
            <div
              onClick={handlePhotoClick}
              data-testid="mistake-photo-stage"
              className={`relative aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-[#060A10] select-none ${
                viewMode === 'mistake' || viewMode === 'spotlight'
                  ? 'cursor-crosshair'
                  : 'cursor-default'
              }`}
            >
              {viewMode === 'fixed' ? (
                <img
                  data-testid="fixed-solution-image"
                  src={scenario.fixedImageSrc}
                  alt={scenario.fixedImageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              ) : viewMode === 'compare' ? (
                <div className="relative h-full w-full">
                  {/* Bottom Layer: Corrected Right Photo */}
                  <img
                    src={scenario.fixedImageSrc}
                    alt={scenario.fixedImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                  {/* Clipped Left Layer: Mistake Photo */}
                  <div
                    className="absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                  >
                    <img
                      src={scenario.imageSrc}
                      alt={scenario.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  {/* Vertical Split Hairline & Handle */}
                  <div
                    aria-hidden="true"
                    style={{ left: `${splitPercent}%` }}
                    className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-[#E2C28B] shadow-[0_0_16px_rgba(226,194,139,0.85)]"
                  >
                    <span className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#E2C28B] bg-[#060C14]/90 text-[#E2C28B] shadow-lg">
                      <ArrowLeftRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <input
                    type="range"
                    min={5}
                    max={95}
                    value={splitPercent}
                    aria-label="Slide between mistake photo and fixed photo"
                    onChange={(e) => setSplitPercent(Number(e.target.value))}
                    onClick={(e) => e.stopPropagation()}
                    className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
                  />
                </div>
              ) : (
                <img
                  src={scenario.imageSrc}
                  alt={scenario.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              )}

              {/* Click-Any-Point Crosshair Marker */}
              {clickedPoint && viewMode !== 'fixed' && viewMode !== 'compare' && (
                <div
                  data-testid="clicked-inspection-pin"
                  aria-hidden="true"
                  style={{ left: `${clickedPoint.x}%`, top: `${clickedPoint.y}%` }}
                  className="pointer-events-none absolute z-20 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-teal-300 bg-teal-400/15 shadow-[0_0_24px_rgba(45,212,191,0.55)]"
                >
                  <Crosshair className="h-5 w-5 text-teal-200" />
                </div>
              )}

              {/* Spotlight Blurred Fog + Pin Buttons in Highlight Errors Mode */}
              {viewMode === 'spotlight' && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#05090F]/55 backdrop-blur-[10px] transition-all duration-500"
                    style={{
                      maskImage: `radial-gradient(circle 140px at ${activeMistake.xPercent}% ${activeMistake.yPercent}%, transparent 0%, transparent 56%, black 100%)`,
                      WebkitMaskImage: `radial-gradient(circle 140px at ${activeMistake.xPercent}% ${activeMistake.yPercent}%, transparent 0%, transparent 56%, black 100%)`,
                    }}
                  />
                  <div
                    aria-hidden="true"
                    style={{ left: `${activeMistake.xPercent}%`, top: `${activeMistake.yPercent}%` }}
                    className="pointer-events-none absolute flex h-40 w-40 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#E2C28B] shadow-[0_0_40px_rgba(226,194,139,0.5)] transition-all duration-500"
                  />

                  {scenario.mistakes.map((spot, idx) => {
                    const isFocused = idx === activeMistakeIdx;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        data-testid={`mistake-pin-${spot.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveMistakeIdx(idx);
                          setClickedPoint({ x: spot.xPercent, y: spot.yPercent });
                          setPointFinding(
                            analyzeScenarioPoint(scenario, spot.xPercent, spot.yPercent)
                          );
                        }}
                        aria-label={`Inspect mistake ${spot.id}: ${spot.label}`}
                        style={{ left: `${spot.xPercent}%`, top: `${spot.yPercent}%` }}
                        className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                      >
                        <span
                          className={`font-mono-tabular flex h-9 w-9 items-center justify-center rounded-full border text-xs font-bold transition-transform ${
                            isFocused
                              ? 'scale-110 border-white bg-[#E2C28B] text-slate-950 shadow-xl'
                              : 'border-teal-300 bg-[#080E16]/90 text-teal-200 hover:scale-110'
                          }`}
                        >
                          {spot.id}
                        </span>
                      </button>
                    );
                  })}
                </>
              )}

            </div>
            {/* Subtle Photo State Caption Below Frame (never overlaps bottom mistake pins) */}
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-[#08111D]/85 px-3 py-2 text-xs text-slate-200">
              <span>
                {viewMode === 'fixed'
                  ? 'Right Solution Applied · الصورة الصحيحة بعد المعالجة'
                  : viewMode === 'compare'
                    ? 'Left: Mistake Photo · Right: Fixed Photo (Drag to compare)'
                    : 'Click ANY spot on the image to ask why it is right or wrong · اضغط على أي مكان في الصورة للفحص'}
              </span>
              {clickedPoint && viewMode !== 'fixed' && viewMode !== 'compare' && (
                <span className="font-mono-tabular text-[#EADCC3]">
                  ({Math.round(clickedPoint.x)}%, {Math.round(clickedPoint.y)}%)
                </span>
              )}
            </div>
          </div>

          {/* Right: Interactive AI Inspector Q&A + Instant Diagnosis + Fix Photo Trigger */}
          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0A1320]/90 p-5 lg:col-span-5">
            <div className="space-y-4">
              {/* Interactive Ask Question Bar */}
              <form onSubmit={handleFormSubmit} className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ai-inspector-input"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300"
                  >
                    <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ask Inspector / اسأل عن أي نقطة</span>
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      isSpeaking ? stopSpeech() : speakText(activeSpeechSummary)
                    }
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-teal-200 hover:bg-teal-400/15"
                  >
                    {isSpeaking ? (
                      <>
                        <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Speak</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    id="ai-inspector-input"
                    data-testid="ai-inspector-input"
                    type="text"
                    value={questionInput}
                    onChange={(e) => setQuestionInput(e.target.value)}
                    placeholder={
                      showArabic
                        ? 'اسأل: ليه ده غلط وإيه الصح؟'
                        : 'Ask why a spot is wrong or how to fix...'
                    }
                    className="min-w-0 flex-1 rounded-xl border border-white/15 bg-[#060A10] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-teal-300/60 focus:outline-none"
                  />
                  <button
                    type="submit"
                    data-testid="ai-inspector-submit"
                    disabled={isAiLoading}
                    aria-label="Analyze point or question"
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-300 px-3.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-200 disabled:opacity-60 whitespace-nowrap shrink-0"
                  >
                    <Send className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isAiLoading ? '...' : 'Inspect'}</span>
                  </button>
                </div>
              </form>

              {/* Interactive 5-Mistake Step Selector (Click 1–5 to inspect & see Arabic execution steps) */}
              <div className="space-y-2 border-t border-white/[0.08] pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#E2C28B]">
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{scenario.mistakes.length} Audit Checkpoints · نقاط الفحص</span>
                  </span>
                  {showArabic && (
                    <span dir="rtl" className="text-[11px] font-medium text-teal-200/90">
                      اضغط أي رقم للتحديد وخطوات التنفيذ
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-5 gap-1.5" data-testid="mistake-step-selector">
                  {scenario.mistakes.map((spot, idx) => {
                    const isFocused = idx === activeMistakeIdx && viewMode !== 'fixed';
                    return (
                      <button
                        key={`selector-${spot.id}`}
                        type="button"
                        data-testid={`mistake-step-btn-${spot.id}`}
                        onClick={() => {
                          setActiveMistakeIdx(idx);
                          setViewMode('spotlight');
                          setClickedPoint({ x: spot.xPercent, y: spot.yPercent });
                          setPointFinding(
                            analyzeScenarioPoint(scenario, spot.xPercent, spot.yPercent)
                          );
                          setAiStatusNote('');
                        }}
                        className={`font-mono-tabular flex min-h-[38px] items-center justify-center rounded-lg border text-xs font-bold transition-colors ${
                          isFocused
                            ? 'border-[#E2C28B] bg-[#E2C28B] text-slate-950'
                            : 'border-white/15 bg-[#060A10] text-teal-200 hover:border-teal-300/60'
                        }`}
                      >
                        #{spot.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected Point / Active Mistake Diagnosis */}
              {pointFinding ? (
                <div
                  data-testid="point-audit-finding"
                  className="space-y-3 border-t border-white/[0.08] pt-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                        pointFinding.status === 'mistake' ? 'text-rose-200' : 'text-teal-200'
                      }`}
                    >
                      {pointFinding.status === 'mistake' ? (
                        <AlertTriangle className="h-4 w-4 text-rose-300" aria-hidden="true" />
                      ) : (
                        <CheckCircle2 className="h-4 w-4 text-teal-300" aria-hidden="true" />
                      )}
                      <span>{pointFinding.objectName}</span>
                    </span>
                    <span className="text-xs font-semibold text-[#EADCC3]">
                      {pointFinding.status === 'mistake' ? 'Needs Fix' : 'Standard Verified'}
                    </span>
                  </div>

                  {showArabic && (
                    <p dir="rtl" className="text-xs font-semibold text-[#EADCC3]">
                      {pointFinding.objectNameAr}
                    </p>
                  )}

                  <div className="space-y-1">
                    <p className="text-xs leading-relaxed text-slate-200">{pointFinding.whyEn}</p>
                    {showArabic && (
                      <p dir="rtl" className="text-xs leading-relaxed text-slate-300">
                        {pointFinding.whyAr}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1 border-t border-white/[0.08] pt-3">
                    <p className="text-xs font-semibold text-teal-300">
                      Execution Steps &amp; Solution:
                    </p>
                    <p className="text-xs leading-relaxed text-white">{pointFinding.fixEn}</p>
                    {showArabic && (
                      <p dir="rtl" className="text-xs leading-relaxed text-teal-200">
                        خطوات التنفيذ الصحيح: {pointFinding.fixAr}
                      </p>
                    )}
                  </div>

                  {aiStatusNote && (
                    <p className="text-xs text-slate-400">{aiStatusNote}</p>
                  )}
                </div>
              ) : (
                <div className="space-y-2.5 border-t border-white/[0.08] pt-3.5">
                  <div className="max-h-[265px] divide-y divide-white/[0.06] overflow-y-auto rounded-xl border border-white/[0.06] bg-[#08101A]/75 px-3">
                    {scenario.mistakes.map((spot, idx) => (
                      <button
                        key={`checklist-${spot.id}`}
                        type="button"
                        onClick={() => {
                          setActiveMistakeIdx(idx);
                          setViewMode('spotlight');
                          setClickedPoint({ x: spot.xPercent, y: spot.yPercent });
                          setPointFinding(
                            analyzeScenarioPoint(scenario, spot.xPercent, spot.yPercent)
                          );
                        }}
                        className="flex w-full items-start gap-2.5 py-2 text-left transition-colors hover:text-white"
                      >
                        <span className="font-mono-tabular mt-0.5 text-xs font-bold text-[#EADCC3]">
                          {String(spot.id).padStart(2, '0')}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-slate-100">{spot.label}</p>
                          {showArabic && (
                            <p dir="rtl" className="mt-0.5 text-xs leading-snug text-teal-200/90">
                              {spot.labelAr}
                            </p>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="border-t border-white/[0.08] pt-2.5">
                    <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E2C28B]">
                      <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Prevention Rule:</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-300">{scenario.preventionRule}</p>
                    {showArabic && (
                      <p dir="rtl" className="mt-1 text-xs text-teal-200/90">
                        للتنفيذ والوقاية: {scenario.preventionRuleAr}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Action Buttons: Put Correct Version in Photo OR Reset */}
            <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.08] pt-4">
              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'fixed' ? 'compare' : 'fixed')}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-teal-300 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-200 whitespace-nowrap"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>
                  {viewMode === 'fixed'
                    ? showArabic
                      ? 'مقارنة قبل / بعد'
                      : 'Before / After Split'
                    : showArabic
                      ? 'وضع الصورة الصح · Apply Fix'
                      : 'Show Fixed Photo'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => resetForScenario(scenarioIdx)}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
