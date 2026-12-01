import { useEffect, useState } from 'react';
import {
  Box,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  Languages,
  ShieldCheck,
  Square,
  Users,
  Volume2,
  Wrench,
} from 'lucide-react';
import type { PresentationSlide } from '../data/slides';
import { STRATEGIC_EVALUATION_PILLARS } from '../data/strategicEvaluation';
import { buildFullSlideSpeech, formatTimeSeconds } from '../utils/deckLogic';
import {
  calculateDeckNarrationStats,
} from '../utils/narrationLogic';
import { speakInstantText, stopInstantSpeech } from '../utils/speechUtils';

interface NeonPresenterCoachProps {
  slides: PresentationSlide[];
  slide: PresentationSlide;
  currentIndex: number;
  totalSlides: number;
  spatialArActive: boolean;
  showArabic: boolean;
  speechRate?: number;
  onChangeSpeechRate?: (rate: number) => void;
  onToggleArabic: () => void;
  onToggleSpatialAr: () => void;
  onSelectSlide: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export function NeonPresenterCoach({
  slides,
  slide,
  currentIndex,
  totalSlides,
  spatialArActive,
  showArabic,
  speechRate: externalRate,
  onChangeSpeechRate,
  onToggleArabic,
  onToggleSpatialAr,
  onSelectSlide,
  onPrev,
  onNext,
}: NeonPresenterCoachProps) {
  const [activeHotspotId, setActiveHotspotId] = useState<number>(1);
  const [speechActive, setSpeechActive] = useState<boolean>(false);
  const [internalRate, setInternalRate] = useState<number>(1);
  const speechRate = externalRate ?? internalRate;
  const setSpeechRate = (nextRate: number) => {
    setInternalRate(nextRate);
    onChangeSpeechRate?.(nextRate);
  };

  useEffect(() => {
    setActiveHotspotId(slide.coach.hotspots[0]?.id ?? 1);
    stopInstantSpeech();
    setSpeechActive(false);
  }, [slide]);

  useEffect(() => {
    return () => {
      stopInstantSpeech();
    };
  }, []);

  const activeHotspot =
    slide.coach.hotspots.find((h) => h.id === activeHotspotId) ??
    slide.coach.hotspots[0];

  const speakText = (text: string, rate = speechRate) => {
    setSpeechActive(true);
    speakInstantText(text, {
      rate,
      onStart: () => setSpeechActive(true),
      onEnd: () => setSpeechActive(false),
      onError: () => setSpeechActive(false),
    });
  };

  const deckStats = calculateDeckNarrationStats(slides, speechRate);
  const currentSlideSec = deckStats.perSlideSeconds[currentIndex] ?? 58;

  const stopSpeech = () => {
    stopInstantSpeech();
    setSpeechActive(false);
  };

  return (
    <section
      aria-label="Neon Presenter Explanation Studio"
      data-testid="neon-presenter-coach"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1624]/82 p-6 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-9"
    >
      <div className="space-y-8">
        {/* Coach Editorial Header */}
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#EADCC3]">
              {slide.coach.stageLabel} · {slide.kind === 'video' ? 'Real 1080p Video Reel' : '4K Photography'} · ~{formatTimeSeconds(currentSlideSec)} · Full Deck {formatTimeSeconds(deckStats.totalSeconds)} / 10:00
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {slide.coach.topic}
            </h2>
            {showArabic && (
              <p
                dir="rtl"
                data-testid="arabic-topic"
                className="mt-2 text-left text-sm font-medium text-teal-200/95"
              >
                {slide.coach.topicAr} · {slide.coach.stageLabelAr}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {slide.arImageSrc && (
              <button
                type="button"
                onClick={onToggleSpatialAr}
                aria-pressed={spatialArActive}
                className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-4 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  spatialArActive
                    ? 'border-teal-300/60 bg-teal-400/15 text-teal-100'
                    : 'border-white/15 bg-[#070B12] text-slate-200 hover:border-teal-300/40 hover:text-teal-200'
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{spatialArActive ? 'AR Scan Active' : 'View Real AR Scan'}</span>
              </button>
            )}

            <div className="flex items-center rounded-xl border border-white/10 bg-[#070B12] p-1">
              <button
                type="button"
                onClick={() => setSpeechRate(0.85)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  speechRate === 0.85
                    ? 'bg-teal-400/20 text-teal-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                0.85x Slow
              </button>
              <button
                type="button"
                onClick={() => setSpeechRate(1)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  speechRate === 1
                    ? 'bg-teal-400/20 text-teal-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                1.0x Broadcast
              </button>
            </div>

            {speechActive ? (
              <button
                type="button"
                onClick={stopSpeech}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-rose-400/40 bg-rose-500/15 px-4 text-xs font-semibold text-rose-100 transition-colors hover:bg-rose-500/25 whitespace-nowrap shrink-0"
              >
                <Square className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stop Audio</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => speakText(buildFullSlideSpeech(slide))}
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-teal-300 px-4 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-200 whitespace-nowrap shrink-0"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                <span>Hear Full English Explanation</span>
              </button>
            )}

            <button
              type="button"
              data-testid="arabic-toggle"
              onClick={onToggleArabic}
              aria-pressed={showArabic}
              aria-label="Toggle Arabic translation"
              className={`inline-flex h-10 items-center gap-1.5 rounded-xl border px-4 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                showArabic
                  ? 'border-[#E2C28B]/50 bg-[#E2C28B]/15 text-[#E2C28B]'
                  : 'border-white/15 bg-[#070B12] text-slate-300 hover:border-[#E2C28B]/40 hover:text-[#E2C28B]'
              }`}
            >
              <Languages className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{showArabic ? 'عربي: ظاهر' : 'ترجمة عربية'}</span>
            </button>
          </div>
        </div>

        {/* 10-Stage Housekeeping Operations Complete Cycle Map */}
        <div
          aria-label="Complete Housekeeping Operations Cycle"
          className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10"
        >
          {slides.map((item, idx) => {
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
                className={`relative flex flex-col items-start rounded-xl border px-3 py-2.5 text-left transition-colors ${
                  isCurrent
                    ? 'border-teal-300/60 bg-teal-400/10 text-white'
                    : 'border-white/[0.07] bg-[#070B12]/80 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                <span
                  className={`font-mono-tabular text-xs font-bold ${
                    isCurrent ? 'text-[#EADCC3]' : 'text-teal-200/85'
                  }`}
                >
                  {item.indexLabel}
                </span>
                <span className="mt-0.5 line-clamp-1 text-xs font-semibold">
                  {showArabic ? item.coach.cyclePhaseAr : item.coach.cyclePhase}
                </span>
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-gradient-to-r from-teal-300 to-[#E2C28B]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Split */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Column: Visual Hotspot Inspector */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {(() => {
              const showingArScan = spatialArActive && Boolean(slide.arImageSrc);
              const showingVideo = !showingArScan && slide.kind === 'video' && Boolean(slide.videoSrc);
              const activeSpotX = showingArScan
                ? (activeHotspot.arXPercent ?? activeHotspot.xPercent)
                : activeHotspot.xPercent;
              const activeSpotY = showingArScan
                ? (activeHotspot.arYPercent ?? activeHotspot.yPercent)
                : activeHotspot.yPercent;

              return (
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#060A10]">
                  {showingArScan ? (
                    <img
                      src={slide.arImageSrc}
                      alt={`${slide.imageAlt} in Spatial AR scan mode`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : showingVideo ? (
                    <video
                      key={slide.videoSrc}
                      src={slide.videoSrc}
                      poster={slide.imageSrc}
                      muted
                      playsInline
                      preload="metadata"
                      onLoadedMetadata={(e) => {
                        const vid = e.currentTarget;
                        if (vid.duration && Number.isFinite(vid.duration)) {
                          vid.currentTime = Math.min(2.0, vid.duration * 0.3);
                        }
                      }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={slide.imageSrc}
                      alt={slide.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  )}

                  {/* Focused Spotlight Cutout + Soft Blurred Surround for Active Point */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[#05090F]/45 backdrop-blur-[6px] transition-all duration-300"
                    style={{
                      maskImage: `radial-gradient(circle 92px at ${activeSpotX}% ${activeSpotY}%, transparent 0%, transparent 56%, black 100%)`,
                      WebkitMaskImage: `radial-gradient(circle 92px at ${activeSpotX}% ${activeSpotY}%, transparent 0%, transparent 56%, black 100%)`,
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060A10]/60 via-transparent to-[#060A10]/15"
                  />

                  {/* 3 Clickable Focal Pins */}
                  {slide.coach.hotspots.map((spot) => {
                    const isSelected = spot.id === activeHotspot.id;
                    const spotX = showingArScan
                      ? (spot.arXPercent ?? spot.xPercent)
                      : spot.xPercent;
                    const spotY = showingArScan
                      ? (spot.arYPercent ?? spot.yPercent)
                      : spot.yPercent;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => setActiveHotspotId(spot.id)}
                        aria-label={`Explain hotspot ${spot.id}: ${spot.label}`}
                        aria-pressed={isSelected}
                        style={{ left: `${spotX}%`, top: `${spotY}%` }}
                        className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-white"
                      >
                        {isSelected && (
                          <span
                            aria-hidden="true"
                            className="animate-hotspot-ring absolute inset-0 rounded-full bg-[#E2C28B]/55"
                          />
                        )}
                        <span
                          className={`font-mono-tabular relative flex h-8 w-8 items-center justify-center rounded-full border text-xs font-bold transition-transform ${
                            isSelected
                              ? 'scale-110 border-white bg-[#E2C28B] text-slate-950 shadow-lg'
                              : 'border-teal-300/75 bg-[#080E16]/90 text-teal-200 hover:scale-110 hover:border-[#E2C28B] hover:text-[#E2C28B]'
                          }`}
                        >
                          {spot.id}
                        </span>
                      </button>
                    );
                  })}
                </div>
              );
            })()}

            {/* Active Hotspot Explanation Area (Clean Hairline Layout — Zero Nested Cards) */}
            <div className="flex flex-1 flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#080D15] p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#E2C28B]">
                    <Crosshair className="h-4 w-4 text-teal-300" aria-hidden="true" />
                    <span>
                      Point {activeHotspot.id} · {activeHotspot.label}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(activeHotspot.englishPhrase)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-teal-200 transition-colors hover:border-teal-300/40 hover:bg-teal-400/15"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Pronounce</span>
                  </button>
                </div>

                <p className="mt-2.5 text-xs text-slate-400">
                  Point to: {activeHotspot.whatToPointAt}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-100">
                  “{activeHotspot.englishPhrase}”
                </p>

                {showArabic && (
                  <div
                    dir="rtl"
                    data-testid="arabic-hotspot-panel"
                    className="mt-4 border-t border-white/[0.08] pt-4 text-xs leading-relaxed text-teal-100/95"
                  >
                    <p className="font-semibold text-[#E2C28B]">
                      النقطة {activeHotspot.id}: {activeHotspot.labelAr}
                    </p>
                    <p className="mt-1 text-slate-400">أشر إلى: {activeHotspot.whatToPointAtAr}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-100">
                      {activeHotspot.englishPhraseAr}
                    </p>
                  </div>
                )}
              </div>

              {/* Segmented Hotspot Selector */}
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                {slide.coach.hotspots.map((spot) => (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspotId(spot.id)}
                    className={`rounded-lg px-3 py-1.5 text-left text-xs font-medium transition-colors ${
                      spot.id === activeHotspot.id
                        ? 'bg-teal-400/15 text-teal-200 ring-1 ring-teal-300/50'
                        : 'bg-white/[0.04] text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span className="block">
                      {spot.id}. {spot.label}
                    </span>
                    {showArabic && (
                      <span dir="rtl" className="mt-0.5 block text-[11px] text-[#E2C28B]/90">
                        {spot.labelAr}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Speaking Script, Operations Ledger & Vocabulary */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            {/* Speaking Blueprint */}
            <div className="divide-y divide-white/[0.08] rounded-2xl border border-white/[0.08] bg-[#080D15] px-6 py-2">
              <div className="py-4">
                <h3 className="text-xs font-semibold text-teal-300">
                  01 · Opening Hook
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-100">
                  {slide.coach.openingHook}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-2 text-xs leading-relaxed text-[#E2C28B]/90">
                    {slide.coach.openingHookAr}
                  </p>
                )}
              </div>

              <div className="py-4">
                <h3 className="text-xs font-semibold text-[#E2C28B]">
                  02 · Core Explanation
                </h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-slate-100">
                  {slide.coach.coreExplanation}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-2 text-xs leading-relaxed text-teal-200/90">
                    {slide.coach.coreExplanationAr}
                  </p>
                )}
              </div>

              <div className="py-4">
                <h3 className="text-xs font-semibold text-teal-300">
                  03 · Transition to Next Slide
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {slide.coach.transitionLine}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-2 text-xs leading-relaxed text-[#E2C28B]/90">
                    {slide.coach.transitionLineAr}
                  </p>
                )}
              </div>

              <div className="py-4">
                <h3 className="text-xs font-semibold text-slate-400">
                  Delivery Note
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  {slide.coach.deliveryTip}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {slide.coach.deliveryTipAr}
                  </p>
                )}
              </div>
            </div>

            {/* Operational Blueprint Ledger: Clean Hairline Rows (No Nested Boxes) */}
            <div
              data-testid="coach-operations-card"
              className="rounded-2xl border border-white/[0.08] bg-[#080D15] px-6 py-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-3.5">
                <h3 className="text-xs font-semibold text-[#E2C28B]">
                  Operations Blueprint · Equipment, Shifts &amp; Staffing
                </h3>
                {showArabic && (
                  <span dir="rtl" className="text-xs font-medium text-teal-200">
                    المعدات · تبديل الشيفتات · عدد الموظفين
                  </span>
                )}
              </div>

              <div className="divide-y divide-white/[0.08]">
                {/* Equipment Used */}
                <div className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300">
                      <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Equipment Used</span>
                    </span>
                    {showArabic && (
                      <span dir="rtl" className="text-[11px] font-medium text-[#E2C28B]">
                        المعدات المستخدمة
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                    {slide.coach.operations.equipment}
                  </p>
                  {showArabic && (
                    <p dir="rtl" className="mt-1 text-xs leading-relaxed text-teal-200/90">
                      {slide.coach.operations.equipmentAr}
                    </p>
                  )}
                </div>

                {/* Shift Start/End & Handover */}
                <div className="py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E2C28B]">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Shift Hours &amp; Handover</span>
                    </span>
                    {showArabic && (
                      <span dir="rtl" className="text-[11px] font-medium text-[#E2C28B]">
                        بداية ونهاية العمل وتبديل الشيفتات
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                    {slide.coach.operations.shiftSchedule}
                  </p>
                  {showArabic && (
                    <p dir="rtl" className="mt-1 text-xs leading-relaxed text-teal-200/90">
                      {slide.coach.operations.shiftScheduleAr}
                    </p>
                  )}
                </div>

                {/* Staffing Count */}
                <div className="pt-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Staffing Count</span>
                    </span>
                    {showArabic && (
                      <span dir="rtl" className="text-[11px] font-medium text-[#E2C28B]">
                        عدد الموظفين
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                    {slide.coach.operations.staffing}
                  </p>
                  {showArabic && (
                    <p dir="rtl" className="mt-1 text-xs leading-relaxed text-teal-200/90">
                      {slide.coach.operations.staffingAr}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Key Hospitality Vocabulary & Pronunciation */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#080D15] px-6 py-5">
              <h3 className="text-xs font-semibold text-teal-300">
                Key Hospitality Vocabulary
              </h3>
              <div className="mt-3 divide-y divide-white/[0.08]">
                {slide.coach.vocabulary.map((vocab) => (
                  <div
                    key={vocab.term}
                    className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="text-sm font-semibold text-white">
                          {vocab.term}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#E2C28B]">
                          {vocab.phonetic}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">{vocab.meaning}</p>
                      {showArabic && (
                        <p dir="rtl" className="mt-1 text-xs text-teal-200/90">
                          {vocab.meaningAr}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(vocab.term, 0.85)}
                      aria-label={`Pronounce ${vocab.term}`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-teal-200 transition-colors hover:border-teal-300/40 hover:bg-teal-400/15"
                    >
                      <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Slide Stepper inside Coach */}
            <div className="flex items-center justify-between pt-1">
              <button
                type="button"
                onClick={onPrev}
                disabled={currentIndex === 0}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-[#09121D] px-4 text-xs font-semibold text-slate-200 transition-colors hover:border-teal-300/40 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous Slide</span>
              </button>

              <span className="font-mono-tabular text-xs font-semibold text-[#EADCC3]">
                {slide.indexLabel} / {String(totalSlides).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={onNext}
                disabled={currentIndex === totalSlides - 1}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/10 bg-[#09121D] px-4 text-xs font-semibold text-slate-200 transition-colors hover:border-teal-300/40 disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <span>Next Slide</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Final Slide (10) Strategic SWOT Callout inside Coach */}
        {currentIndex === totalSlides - 1 && (
          <div
            data-testid="coach-final-swot-panel"
            className="rounded-2xl border border-[#EADCC3]/30 bg-[#09121D]/88 p-5 sm:p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-[#EADCC3]">
                  <ShieldCheck className="h-4 w-4 text-teal-200" aria-hidden="true" />
                  <span>Final Slide Smart Speaker Topics · نقاط القوة والضعف والتحديات</span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="mt-1 text-right text-xs font-medium text-teal-200/90">
                    يذكرها المتحدث الذكي بوضوح وتفصيل عند تشغيل الصوت على هذه الشريحة الأخيرة
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakText(buildFullSlideSpeech(slide))}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-teal-300 px-3.5 text-xs font-bold text-slate-950 transition-colors hover:bg-teal-200 whitespace-nowrap shrink-0"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showArabic ? 'استمع للشريحة كاملة' : 'Speak Slide 10 SWOT'}</span>
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
              {STRATEGIC_EVALUATION_PILLARS.map((pillar) => (
                <div
                  key={`coach-swot-${pillar.id}`}
                  className="rounded-xl border border-white/[0.08] bg-[#0D1624]/85 p-4"
                >
                  <p className="text-sm font-bold text-white">{pillar.title}</p>
                  {showArabic && (
                    <p dir="rtl" className="mt-0.5 text-right text-xs font-bold text-[#EADCC3]">
                      {pillar.titleAr}
                    </p>
                  )}
                  <ul className="mt-2.5 space-y-2">
                    {pillar.points.map((pt) => (
                      <li key={`coach-pt-${pt.id}`} className="text-xs leading-relaxed text-slate-200">
                        <span className="font-semibold text-teal-200">• {pt.title}: </span>
                        <span>{pt.summaryEn}</span>
                        {showArabic && (
                          <span dir="rtl" className="mt-0.5 block text-right text-slate-300">
                            {pt.summaryAr}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
