import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BarChart3,
  Box,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crosshair,
  HelpCircle,
  Languages,
  Maximize2,
  Mic,
  MicOff,
  Pause,
  Play,
  Radio,
  Repeat,
  Volume2,
  VolumeX,
  ZoomIn,
} from 'lucide-react';
import { PRESENTATION_SLIDES, type SlideHotspot } from './data/slides';
import { MISTAKE_CHALLENGES } from './data/mistakeChallenges';
import {
  clampSlideIndex,
  formatSlideCounter,
  formatTimeSeconds,
  getNextSlideIndex,
  getPrevSlideIndex,
  type MediaFilter,
  type TransitionStyle,
} from './utils/deckLogic';
import { useSlideNarration } from './hooks/useSlideNarration';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { OpeningIntro } from './components/OpeningIntro';
import { LivingSlideMedia } from './components/LivingSlideMedia';
import { FilmstripBar } from './components/FilmstripBar';
import { NeonPresenterCoach } from './components/NeonPresenterCoach';
import { ShiftManagementSection } from './components/ShiftManagementSection';
import { PerformanceMetricsSection } from './components/PerformanceMetricsSection';
import { MistakeChallengeSection } from './components/MistakeChallengeSection';
import { InStageOverlay, type StageOverlayMode } from './components/InStageOverlay';
import { OverviewModal } from './components/OverviewModal';
import { FullscreenPresentation } from './components/FullscreenPresentation';
import { LiveNarrationCaption } from './components/LiveNarrationCaption';

function shouldSkipIntroFromUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const coachSectionRef = useRef<HTMLDivElement | null>(null);
  const stageSectionRef = useRef<HTMLDivElement | null>(null);
  const shiftSectionRef = useRef<HTMLDivElement | null>(null);
  const metricsSectionRef = useRef<HTMLDivElement | null>(null);
  const challengeSectionRef = useRef<HTMLDivElement | null>(null);

  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldSkipIntroFromUrl());
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [transitionStyle, setTransitionStyle] = useState<TransitionStyle>('dissolve');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(false);
  const [spotlightActive, setSpotlightActive] = useState<boolean>(false);
  const [zoomActive, setZoomActive] = useState<boolean>(false);
  const [spatialArActive, setSpatialArActive] = useState<boolean>(false);
  const [arCameraActive, setArCameraActive] = useState<boolean>(false);
  const [arCameraError, setArCameraError] = useState<string | null>(null);
  const [manualArHotspot, setManualArHotspot] = useState<SlideHotspot | null>(null);
  const [showArabic, setShowArabic] = useState<boolean>(true);
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);
  const [overviewFilter, setOverviewFilter] = useState<MediaFilter>('all');
  const [videoElapsedSec, setVideoElapsedSec] = useState<number>(0);
  const [resetSignal, setResetSignal] = useState<number>(0);
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [tourStartSignal, setTourStartSignal] = useState<number>(0);
  const [stageOverlayMode, setStageOverlayMode] = useState<StageOverlayMode>('none');

  const totalSlides = PRESENTATION_SLIDES.length;
  const currentSlide = PRESENTATION_SLIDES[currentIndex];

  const handleNarrationComplete = useCallback(() => {
    if (!tourActive) return;
    if (currentIndex < totalSlides - 1) {
      setDirection(1);
      setCurrentIndex((prev) => prev + 1);
      setVideoElapsedSec(0);
      setManualArHotspot(null);
      setResetSignal((prev) => prev + 1);
      setTourStartSignal((prev) => prev + 1);
    } else {
      setTourActive(false);
    }
  }, [tourActive, currentIndex, totalSlides]);

  const {
    isNarrating,
    visibleText: narrationVisibleText,
    visibleTextAr: narrationVisibleTextAr,
    activeHotspot: narrationFocusHotspot,
    elapsedSec: narrationElapsedSec,
    totalSec: narrationTotalSec,
    startNarration,
    stopNarration,
  } = useSlideNarration(currentSlide, speechRate, {
    onNarrationComplete: handleNarrationComplete,
    autoStartSignal: tourStartSignal,
  });

  const handleToggleNarrate = useCallback(() => {
    if (isNarrating) {
      setTourActive(false);
      stopNarration();
    } else {
      startNarration();
    }
  }, [isNarrating, startNarration, stopNarration]);

  const handleToggleTour = useCallback(() => {
    if (tourActive) {
      setTourActive(false);
      stopNarration();
      return;
    }
    setTourActive(true);
    setAutoAdvance(false);
    if (currentIndex !== 0) {
      setDirection(-1);
      setCurrentIndex(0);
      setVideoElapsedSec(0);
      setManualArHotspot(null);
      setResetSignal((prev) => prev + 1);
      setTourStartSignal((prev) => prev + 1);
    } else {
      startNarration();
    }
  }, [tourActive, currentIndex, startNarration, stopNarration]);

  const effectiveFocusHotspot = isNarrating
    ? narrationFocusHotspot
    : spatialArActive
      ? manualArHotspot
      : null;

  const toggleSpatialAr = useCallback(() => {
    setSpatialArActive((prev) => {
      const next = !prev;
      if (!next) {
        setArCameraActive(false);
        setArCameraError(null);
        setManualArHotspot(null);
      }
      return next;
    });
  }, []);

  const goToSlide = useCallback(
    (nextIdx: number) => {
      const clamped = clampSlideIndex(nextIdx, totalSlides);
      if (clamped === currentIndex) return;
      setTourActive(false);
      setStageOverlayMode('none');
      setDirection(clamped > currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
      setVideoElapsedSec(0);
      setManualArHotspot(null);
      setResetSignal((prev) => prev + 1);
    },
    [currentIndex, totalSlides]
  );

  const handleNext = useCallback(() => {
    const nextIdx = getNextSlideIndex(currentIndex, totalSlides, false);
    if (nextIdx !== currentIndex) {
      setTourActive(false);
      setStageOverlayMode('none');
      setDirection(1);
      setCurrentIndex(nextIdx);
      setVideoElapsedSec(0);
      setManualArHotspot(null);
      setResetSignal((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const handlePrev = useCallback(() => {
    const prevIdx = getPrevSlideIndex(currentIndex, totalSlides, false);
    if (prevIdx !== currentIndex) {
      setTourActive(false);
      setStageOverlayMode('none');
      setDirection(-1);
      setCurrentIndex(prevIdx);
      setVideoElapsedSec(0);
      setManualArHotspot(null);
      setResetSignal((prev) => prev + 1);
    }
  }, [currentIndex, totalSlides]);

  const enterFullscreen = useCallback(async () => {
    setOverviewOpen(false);
    setIsFullscreen(true);
    try {
      if (rootRef.current && document.fullscreenElement == null) {
        await rootRef.current.requestFullscreen?.();
      }
    } catch {
      // Iframe environments may restrict native fullscreen; FullscreenPresentation covers 100vw x 100vh cleanly.
    }
  }, []);

  const exitFullscreen = useCallback(async () => {
    setIsFullscreen(false);
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen?.();
      }
    } catch {
      // Ignore fullscreen exit errors
    }
  }, []);

  // Auto-advance slideshow timer when enabled (pauses while voice narration is running)
  useEffect(() => {
    if (!autoAdvance || !isPlaying || showIntro || overviewOpen || isNarrating) return;
    const timer = window.setTimeout(() => {
      const nextIdx = getNextSlideIndex(currentIndex, totalSlides, true);
      setDirection(nextIdx === 0 ? -1 : 1);
      setCurrentIndex(nextIdx);
      setVideoElapsedSec(0);
      setManualArHotspot(null);
      setResetSignal((prev) => prev + 1);
    }, currentSlide.durationSec * 1000);
    return () => window.clearTimeout(timer);
  }, [
    autoAdvance,
    isPlaying,
    showIntro,
    overviewOpen,
    isNarrating,
    currentIndex,
    totalSlides,
    currentSlide.durationSec,
  ]);

  // Keyboard navigation across Studio and Fullscreen Presentation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (showIntro) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          e.preventDefault();
          setShowIntro(false);
        }
        return;
      }

      const targetTag = (e.target as HTMLElement | null)?.tagName;
      if (targetTag === 'INPUT' || targetTag === 'TEXTAREA' || targetTag === 'SELECT') return;

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === ' ' && targetTag !== 'BUTTON') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        handleToggleNarrate();
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        setShowArabic((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        if (isFullscreen) void exitFullscreen();
        else void enterFullscreen();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        setSpotlightActive((prev) => !prev);
      } else if (e.key === 'z' || e.key === 'Z') {
        e.preventDefault();
        setZoomActive((prev) => !prev);
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        toggleSpatialAr();
      } else if (e.key === 'g' || e.key === 'G') {
        if (!isFullscreen) {
          e.preventDefault();
          setOverviewFilter('all');
          setOverviewOpen((prev) => !prev);
        }
      } else if (e.key === 'Escape') {
        if (overviewOpen) {
          setOverviewOpen(false);
        } else if (isFullscreen) {
          void exitFullscreen();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    showIntro,
    handleNext,
    handlePrev,
    handleToggleNarrate,
    toggleSpatialAr,
    isFullscreen,
    enterFullscreen,
    exitFullscreen,
    overviewOpen,
  ]);

  const openOverview = (filter: MediaFilter) => {
    setOverviewFilter(filter);
    setOverviewOpen(true);
  };

  const scrollToSection = (el: HTMLDivElement | null) => {
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      ref={rootRef}
      data-state={isFullscreen ? 'fullscreen' : 'studio'}
      className="relative min-h-screen overflow-x-hidden bg-[#060A10] text-slate-100"
    >
      {/* Subtle Coastal Lagoon Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(45,212,191,0.08),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(226,194,139,0.05),transparent_55%)]"
      />

      {showIntro && <OpeningIntro onComplete={() => setShowIntro(false)} />}

      {/* True 100vw x 100vh Dedicated Fullscreen Presentation Page */}
      {isFullscreen && (
        <FullscreenPresentation
          slides={PRESENTATION_SLIDES}
          currentIndex={currentIndex}
          direction={direction}
          transitionStyle={transitionStyle}
          isPlaying={isPlaying}
          isMuted={isMuted}
          autoAdvance={autoAdvance}
          spotlightActive={spotlightActive}
          zoomActive={zoomActive}
          spatialArActive={spatialArActive}
          arCameraActive={arCameraActive}
          showArabic={showArabic}
          isNarrating={isNarrating}
          tourActive={tourActive}
          narrationVisibleText={narrationVisibleText}
          narrationVisibleTextAr={narrationVisibleTextAr}
          narrationElapsedSec={narrationElapsedSec}
          narrationTotalSec={narrationTotalSec}
          focusHotspot={effectiveFocusHotspot}
          stageOverlayMode={stageOverlayMode}
          resetSignal={resetSignal}
          onPrev={handlePrev}
          onNext={handleNext}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
          onToggleMute={() => setIsMuted((prev) => !prev)}
          onToggleAutoAdvance={() => setAutoAdvance((prev) => !prev)}
          onToggleSpotlight={() => setSpotlightActive((prev) => !prev)}
          onToggleZoom={() => setZoomActive((prev) => !prev)}
          onToggleSpatialAr={toggleSpatialAr}
          onToggleArCamera={() => setArCameraActive((prev) => !prev)}
          onToggleArabic={() => setShowArabic((prev) => !prev)}
          onToggleNarration={handleToggleNarrate}
          onToggleTour={handleToggleTour}
          onChangeStageOverlay={setStageOverlayMode}
          onSelectArHotspot={setManualArHotspot}
          onVideoProgress={setVideoElapsedSec}
          onExit={() => void exitFullscreen()}
        />
      )}

      {/* Clean 3-Zone Editorial Top Bar Contract */}
      <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5">
        <a
          href="#cinema-stage"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection(stageSectionRef.current);
          }}
          className="font-display text-xl font-semibold tracking-tight text-white whitespace-nowrap shrink-0 sm:text-2xl"
        >
          AquaSuite
        </a>

        <nav
          aria-label="Studio navigation"
          className="hidden items-center gap-7 text-sm font-medium text-slate-300 md:flex"
        >
          <button
            type="button"
            onClick={() => scrollToSection(stageSectionRef.current)}
            className="transition-colors hover:text-teal-200 hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            Cinema Stage
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(shiftSectionRef.current)}
            className="transition-colors hover:text-teal-200 hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            Shift Timeline
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(metricsSectionRef.current)}
            className="transition-colors hover:text-teal-200 hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            Performance
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(challengeSectionRef.current)}
            className="transition-colors hover:text-[#E2C28B] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            Q&amp;A Audit
          </button>
          <button
            type="button"
            onClick={() => openOverview('all')}
            className="transition-colors hover:text-teal-200 hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0"
          >
            All 10 Slides
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0 sm:gap-2.5">
          <button
            type="button"
            onClick={() => setShowArabic((prev) => !prev)}
            aria-pressed={showArabic}
            aria-label="Toggle Arabic translation in header"
            className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
              showArabic
                ? 'border-[#E2C28B]/45 bg-[#E2C28B]/15 text-[#E2C28B]'
                : 'border-white/15 text-slate-300 hover:border-[#E2C28B]/40 hover:text-[#E2C28B]'
            }`}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showArabic ? 'عربي' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => void enterFullscreen()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-teal-300 px-3 text-xs font-semibold text-slate-950 transition-colors hover:bg-teal-200 whitespace-nowrap shrink-0 sm:gap-2 sm:px-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fullscreen</span>
          </button>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col gap-7 px-3 py-4 sm:gap-10 sm:px-6 sm:py-6">
        {/* Smartphone Quick-Jump Rail (90% Mobile Audience Navigation) */}
        <nav
          aria-label="Mobile quick sections"
          className="grid grid-cols-5 gap-1.5 rounded-xl border border-white/10 bg-[#0B111A]/85 p-1.5 md:hidden"
        >
          <button
            type="button"
            onClick={() => scrollToSection(stageSectionRef.current)}
            className="min-h-[38px] rounded-lg bg-white/[0.06] px-1 text-center text-[11px] font-medium text-teal-200"
          >
            {showArabic ? 'العرض' : 'Stage'}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(coachSectionRef.current)}
            className="min-h-[38px] rounded-lg px-1 text-center text-[11px] font-medium text-slate-200 hover:bg-white/[0.06]"
          >
            {showArabic ? 'الشرح' : 'Coach'}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(shiftSectionRef.current)}
            className="min-h-[38px] rounded-lg px-1 text-center text-[11px] font-medium text-slate-200 hover:bg-white/[0.06]"
          >
            {showArabic ? 'الورديات' : 'Shifts'}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(metricsSectionRef.current)}
            className="min-h-[38px] rounded-lg px-1 text-center text-[11px] font-medium text-slate-200 hover:bg-white/[0.06]"
          >
            {showArabic ? 'الأداء' : 'Metrics'}
          </button>
          <button
            type="button"
            onClick={() => scrollToSection(challengeSectionRef.current)}
            className="min-h-[38px] rounded-lg px-1 text-center text-[11px] font-medium text-[#E2C28B] hover:bg-white/[0.06]"
          >
            {showArabic ? 'الأخطاء' : 'AI Audit'}
          </button>
        </nav>

        {/* Section 1: 4K Zero-Text Cinema Stage + Unified Screening Dock + 10-Slide Filmstrip */}
        <section
          id="cinema-stage"
          ref={stageSectionRef}
          aria-label="Presentation cinema stage"
          className="mx-auto flex w-full max-w-[1060px] flex-col gap-3.5"
        >
          {/* 4K Zero-Text Cinema Stage — Single Dominant Focal Anchor */}
          <div className="group relative mx-auto aspect-video w-full overflow-hidden rounded-2xl border border-white/12 bg-black shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)]">
            <LivingSlideMedia
              slide={currentSlide}
              direction={direction}
              transitionStyle={transitionStyle}
              isPlaying={isPlaying}
              isMuted={isMuted || isNarrating}
              resetSignal={resetSignal}
              spotlightActive={spotlightActive}
              zoomActive={zoomActive}
              spatialArActive={spatialArActive}
              arCameraActive={arCameraActive}
              focusHotspot={effectiveFocusHotspot}
              onSelectArHotspot={setManualArHotspot}
              onArCameraError={setArCameraError}
              onVideoProgress={setVideoElapsedSec}
              className="h-full w-full"
            />

            {/* Hover-only translucent edge arrows */}
            <button
              type="button"
              onClick={handlePrev}
              disabled={currentIndex === 0}
              aria-label="Stage previous slide"
              className="absolute left-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#060A10]/70 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 hover:border-teal-300/50 hover:bg-[#0B111A] group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              disabled={currentIndex === totalSlides - 1}
              aria-label="Stage next slide"
              className="absolute right-4 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#060A10]/70 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 hover:border-teal-300/50 hover:bg-[#0B111A] group-hover:opacity-100 disabled:pointer-events-none disabled:opacity-0"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* In-Stage Top-Right Translucent Frosted Glass Live Translator Box */}
            {stageOverlayMode === 'none' && (
              <div className="pointer-events-none absolute right-3 top-3 z-20 flex max-w-[calc(100%-1.5rem)] justify-end sm:right-4 sm:top-4">
                <LiveNarrationCaption
                  isNarrating={isNarrating}
                  visibleText={narrationVisibleText}
                  visibleTextAr={narrationVisibleTextAr}
                  showArabic={showArabic}
                  elapsedSec={narrationElapsedSec}
                  totalSec={narrationTotalSec}
                  focusLabel={
                    effectiveFocusHotspot
                      ? `Focus ${effectiveFocusHotspot.id} · ${effectiveFocusHotspot.label}`
                      : ''
                  }
                  focusLabelAr={effectiveFocusHotspot ? effectiveFocusHotspot.labelAr : ''}
                  compact
                />
              </div>
            )}

            {/* In-Stage Interactive Shift Handover & Mistake Quiz Overlays */}
            <InStageOverlay
              mode={stageOverlayMode}
              showArabic={showArabic}
              onClose={() => setStageOverlayMode('none')}
            />
          </div>

          {/* Sleek Screening Dock & Mic Narration Caption Directly Beneath Stage */}
          <div className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-[#0B111A]/90 px-3 py-2.5 backdrop-blur-md sm:px-4">
            <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  aria-label="Previous slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition-colors hover:border-teal-300/40 hover:text-teal-200 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause playback' : 'Play playback'}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white/[0.07] px-2.5 text-xs font-medium text-slate-100 transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 sm:px-3"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={currentIndex === totalSlides - 1}
                  aria-label="Next slide"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-200 transition-colors hover:border-teal-300/40 hover:text-teal-200 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>

                {/* Mic Narration Trigger */}
                <button
                  type="button"
                  onClick={handleToggleNarrate}
                  aria-pressed={isNarrating}
                  aria-label={isNarrating ? 'Stop voice narration' : 'Start voice narration'}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-3.5 ${
                    isNarrating
                      ? 'bg-teal-300 text-slate-950'
                      : 'border border-teal-300/35 bg-teal-400/15 text-teal-200 hover:bg-teal-400/25'
                  }`}
                >
                  {isNarrating ? (
                    <>
                      <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Stop Voice</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Narrate</span>
                    </>
                  )}
                </button>

                {/* Full 10-Minute Coordinated Broadcast Tour */}
                <button
                  type="button"
                  data-testid="tour-toggle"
                  onClick={handleToggleTour}
                  aria-pressed={tourActive}
                  aria-label={tourActive ? 'Stop 10-minute guided tour' : 'Start 10-minute guided tour'}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    tourActive
                      ? 'bg-[#E2C28B] text-slate-950'
                      : 'border border-[#E2C28B]/35 bg-[#E2C28B]/10 text-[#E2C28B] hover:bg-[#E2C28B]/20'
                  }`}
                >
                  <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{tourActive ? 'Stop Tour' : '10m Tour'}</span>
                </button>

                {currentSlide.kind === 'video' && currentSlide.videoSrc && (
                  <button
                    type="button"
                    onClick={() => setIsMuted((prev) => !prev)}
                    aria-pressed={!isMuted}
                    aria-label={isMuted ? 'Unmute video sound' : 'Mute video sound'}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border transition-colors ${
                      !isMuted
                        ? 'border-teal-300/50 bg-teal-400/15 text-teal-200'
                        : 'border-white/10 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                )}

                <span
                  data-testid="slide-counter"
                  className="font-mono-tabular ml-1 text-xs font-medium text-[#E2C28B] whitespace-nowrap"
                >
                  {formatSlideCounter(currentIndex, totalSlides)}
                </span>

                {currentSlide.kind === 'video' && (
                  <span className="font-mono-tabular hidden text-xs text-slate-400 sm:inline whitespace-nowrap">
                    · {formatTimeSeconds(videoElapsedSec)} / {formatTimeSeconds(currentSlide.durationSec)}
                  </span>
                )}
              </div>

              {/* Presentation Tech Controls */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={toggleSpatialAr}
                  aria-pressed={spatialArActive}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    spatialArActive
                      ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Box className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Spatial AR</span>
                </button>

                {spatialArActive && (
                  <button
                    type="button"
                    onClick={() => setArCameraActive((prev) => !prev)}
                    aria-pressed={arCameraActive}
                    className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                      arCameraActive
                        ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/50'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Room Cam</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSpotlightActive((prev) => !prev)}
                  aria-pressed={spotlightActive}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    spotlightActive
                      ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Laser</span>
                </button>

                <button
                  type="button"
                  onClick={() => setZoomActive((prev) => !prev)}
                  aria-pressed={zoomActive}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    zoomActive
                      ? 'bg-[#E2C28B]/20 text-[#E2C28B] ring-1 ring-[#E2C28B]/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </button>

                <button
                  type="button"
                  onClick={() => setAutoAdvance((prev) => !prev)}
                  aria-pressed={autoAdvance}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    autoAdvance
                      ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Auto</span>
                </button>

                <button
                  type="button"
                  data-testid="stage-shifts-toggle"
                  onClick={() =>
                    setStageOverlayMode((prev) => (prev === 'shifts' ? 'none' : 'shifts'))
                  }
                  aria-pressed={stageOverlayMode === 'shifts'}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    stageOverlayMode === 'shifts'
                      ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Shifts</span>
                </button>

                <button
                  type="button"
                  data-testid="stage-metrics-toggle"
                  onClick={() =>
                    setStageOverlayMode((prev) => (prev === 'metrics' ? 'none' : 'metrics'))
                  }
                  aria-pressed={stageOverlayMode === 'metrics'}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    stageOverlayMode === 'metrics'
                      ? 'bg-teal-400/20 text-teal-200 ring-1 ring-teal-300/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Metrics</span>
                </button>

                <button
                  type="button"
                  data-testid="stage-quiz-toggle"
                  onClick={() =>
                    setStageOverlayMode((prev) => (prev === 'quiz' ? 'none' : 'quiz'))
                  }
                  aria-pressed={stageOverlayMode === 'quiz'}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 sm:px-3 ${
                    stageOverlayMode === 'quiz'
                      ? 'bg-[#E2C28B]/20 text-[#E2C28B] ring-1 ring-[#E2C28B]/50'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Quiz</span>
                </button>

                <div className="hidden items-center gap-0.5 rounded-lg border border-white/[0.08] bg-[#070B12] p-0.5 sm:flex">
                  {(['dissolve', 'dolly', 'iris'] as TransitionStyle[]).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setTransitionStyle(mode)}
                      className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium capitalize transition-colors whitespace-nowrap shrink-0 ${
                        transitionStyle === mode
                          ? 'bg-white/15 text-white'
                          : 'text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {arCameraError && spatialArActive && (
              <p className="text-xs text-teal-200/80">{arCameraError}</p>
            )}
          </div>

          {/* 10-Slide Live Filmstrip Navigation */}
          <FilmstripBar
            slides={PRESENTATION_SLIDES}
            currentIndex={currentIndex}
            onSelectSlide={goToSlide}
          />
        </section>

        {/* Section 2: Luxury Architectural Presenter Coach */}
        <div ref={coachSectionRef}>
          <NeonPresenterCoach
            slides={PRESENTATION_SLIDES}
            slide={currentSlide}
            currentIndex={currentIndex}
            totalSlides={totalSlides}
            spatialArActive={spatialArActive}
            showArabic={showArabic}
            speechRate={speechRate}
            onChangeSpeechRate={setSpeechRate}
            onToggleArabic={() => setShowArabic((prev) => !prev)}
            onToggleSpatialAr={toggleSpatialAr}
            onSelectSlide={goToSlide}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>

        {/* Section 3: Shift Management & Visual AM / PM Handover Timeline */}
        <div ref={shiftSectionRef}>
          <ShiftManagementSection showArabic={showArabic} speechRate={speechRate} />
        </div>

        {/* Section 4: Performance Metrics — Recharts Cleanliness & Staff Efficiency */}
        <div ref={metricsSectionRef}>
          <PerformanceMetricsSection showArabic={showArabic} speechRate={speechRate} />
        </div>

        {/* Section 5: Interactive AI Spot-the-Mistake & Fixed Photo Audit */}
        <div ref={challengeSectionRef} className="pb-12">
          <MistakeChallengeSection
            challenges={MISTAKE_CHALLENGES}
            showArabic={showArabic}
            speechRate={speechRate}
          />
        </div>
      </main>

      <OverviewModal
        isOpen={overviewOpen}
        slides={PRESENTATION_SLIDES}
        currentIndex={currentIndex}
        initialFilter={overviewFilter}
        onSelectSlide={goToSlide}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}
