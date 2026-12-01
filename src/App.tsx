import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BarChart3,
  BookOpen,
  Clock,
  Compass,
  Grid,
  Languages,
  Maximize2,
  Mic,
  MicOff,
  Moon,
  Pause,
  Play,
  Radio,
  ScanSearch,
  Sparkles,
  Sun,
} from 'lucide-react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { FilmstripBar } from './components/FilmstripBar';
import { FullscreenPresentation } from './components/FullscreenPresentation';
import type { StageOverlayMode } from './components/InStageOverlay';
import { LiveNarrationCaption } from './components/LiveNarrationCaption';
import { LivingSlideMedia } from './components/LivingSlideMedia';
import { MistakeChallengeSection } from './components/MistakeChallengeSection';
import { NeonPresenterCoach } from './components/NeonPresenterCoach';
import { OpeningIntro } from './components/OpeningIntro';
import { OverviewModal } from './components/OverviewModal';
import { PerformanceMetricsSection } from './components/PerformanceMetricsSection';
import { ShiftManagementSection } from './components/ShiftManagementSection';
import { StrategicEvaluationSection } from './components/StrategicEvaluationSection';
import { GlossarySlide } from './components/slides/GlossarySlide';
import { KpiSimulatorSlide } from './components/slides/KpiSimulatorSlide';
import { QuizSlide } from './components/slides/QuizSlide';
import { ReferencesSlide } from './components/slides/ReferencesSlide';
import { SwotAndEvaluationSlide } from './components/slides/SwotAndEvaluationSlide';
import { MISTAKE_CHALLENGES } from './data/mistakeChallenges';
import { PRESENTATION_SLIDES, type SlideHotspot } from './data/slides';
import {
  clampSlideIndex,
  formatSlideCounter,
  getNextSlideIndex,
  getPrevSlideIndex,
  type TransitionStyle,
} from './utils/deckLogic';
import {
  buildNarrationPlan,
  estimateWordDelayMs,
  getNarrationStateAtWord,
} from './utils/narrationLogic';
import { speakInstantText, stopInstantSpeech } from './utils/speechUtils';

type WorkspaceSection =
  | 'stage'
  | 'shifts'
  | 'metrics'
  | 'mistakes'
  | 'swot'
  | 'research';

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const p = new URLSearchParams(window.location.search);
    return p.get('autostart') !== '1' && !p.get('slide');
  });

  const [currentIndex, setCurrentIndex] = useState<number>(() => {
    if (typeof window === 'undefined') return 0;
    const p = new URLSearchParams(window.location.search);
    const s = Number(p.get('slide'));
    if (Number.isFinite(s) && s >= 1) {
      return clampSlideIndex(Math.floor(s) - 1, PRESENTATION_SLIDES.length);
    }
    return 0;
  });

  const [direction, setDirection] = useState<number>(1);
  const [activeSection, setActiveSection] = useState<WorkspaceSection>('stage');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('fullscreen') === '1';
  });
  const [stageOverlayMode, setStageOverlayMode] = useState<StageOverlayMode>('none');

  const [isDark, setIsDark] = useState<boolean>(true);
  const [showArabic, setShowArabic] = useState<boolean>(true);
  const [overviewOpen, setOverviewOpen] = useState<boolean>(false);

  // Media & Visual Stage Controls
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(false);
  const [spotlightActive, setSpotlightActive] = useState<boolean>(false);
  const [zoomActive, setZoomActive] = useState<boolean>(false);
  const [spatialArActive, setSpatialArActive] = useState<boolean>(false);
  const [arCameraActive, setArCameraActive] = useState<boolean>(false);
  const [transitionStyle] = useState<TransitionStyle>('dolly');
  const [resetSignal, setResetSignal] = useState<number>(0);

  // Live Word-by-Word Presenter Voice Coach ("المتحدث")
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [isNarrating, setIsNarrating] = useState<boolean>(false);
  const [tourActive, setTourActive] = useState<boolean>(false);
  const [narrationWordCount, setNarrationWordCount] = useState<number>(0);
  const [manualHotspot, setManualHotspot] = useState<SlideHotspot | null>(null);

  // Research Tabs State (References highlight link)
  const [highlightedRefNum, setHighlightedRefNum] = useState<number | null>(null);

  const wordTimerRef = useRef<number | null>(null);
  const currentSlide = PRESENTATION_SLIDES[currentIndex] ?? PRESENTATION_SLIDES[0];

  const narrationPlan = useMemo(() => buildNarrationPlan(currentSlide), [currentSlide]);
  const narrationFrame = useMemo(
    () => getNarrationStateAtWord(narrationPlan, narrationWordCount),
    [narrationPlan, narrationWordCount]
  );

  // Sync Tailwind v4 dark class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  // Clear narration timers on unmount
  useEffect(() => {
    return () => {
      if (wordTimerRef.current) window.clearTimeout(wordTimerRef.current);
      stopInstantSpeech();
    };
  }, []);

  const stopNarration = useCallback((cancelTour = true) => {
    if (wordTimerRef.current) {
      window.clearTimeout(wordTimerRef.current);
      wordTimerRef.current = null;
    }
    stopInstantSpeech();
    setIsNarrating(false);
    setNarrationWordCount(0);
    if (cancelTour) setTourActive(false);
  }, []);

  const selectSlide = useCallback(
    (nextIdx: number, keepTour = false) => {
      const clamped = clampSlideIndex(nextIdx, PRESENTATION_SLIDES.length);
      stopNarration(!keepTour);
      setDirection(clamped >= currentIndex ? 1 : -1);
      setCurrentIndex(clamped);
      setManualHotspot(null);
      setResetSignal((n) => n + 1);
    },
    [currentIndex, stopNarration]
  );

  const handleNext = useCallback(() => {
    selectSlide(getNextSlideIndex(currentIndex, PRESENTATION_SLIDES.length, false));
  }, [currentIndex, selectSlide]);

  const handlePrev = useCallback(() => {
    selectSlide(getPrevSlideIndex(currentIndex, PRESENTATION_SLIDES.length, false));
  }, [currentIndex, selectSlide]);

  // Start spoken narration for the current slide
  const startSlideNarration = useCallback(
    (autoTourNext = false) => {
      if (wordTimerRef.current) window.clearTimeout(wordTimerRef.current);
      stopInstantSpeech();
      setIsNarrating(true);
      setNarrationWordCount(1);

      speakInstantText(narrationPlan.fullText, {
        rate: speechRate,
        onStart: () => setIsNarrating(true),
        onEnd: () => {
          setIsNarrating(false);
          setNarrationWordCount(0);
          if (autoTourNext && currentIndex < PRESENTATION_SLIDES.length - 1) {
            selectSlide(currentIndex + 1, true);
          } else if (autoTourNext) {
            setTourActive(false);
          }
        },
        onError: () => {
          setIsNarrating(false);
        },
      });
    },
    [narrationPlan.fullText, speechRate, currentIndex, selectSlide]
  );

  // Word-by-word synced subtitle ticker
  useEffect(() => {
    if (!isNarrating) return;
    if (narrationWordCount >= narrationPlan.totalWords) return;

    const currentWord = narrationPlan.words[Math.max(0, narrationWordCount - 1)] ?? 'word';
    const delayMs = estimateWordDelayMs(currentWord, speechRate);

    wordTimerRef.current = window.setTimeout(() => {
      setNarrationWordCount((w) => w + 1);
    }, delayMs);

    return () => {
      if (wordTimerRef.current) window.clearTimeout(wordTimerRef.current);
    };
  }, [isNarrating, narrationWordCount, narrationPlan, speechRate]);

  // Auto-trigger next slide voice when Guided Tour advances slides
  useEffect(() => {
    if (tourActive && !isNarrating) {
      const id = window.setTimeout(() => {
        startSlideNarration(true);
      }, 450);
      return () => window.clearTimeout(id);
    }
  }, [tourActive, currentIndex, isNarrating, startSlideNarration]);

  const toggleNarration = useCallback(() => {
    if (isNarrating) {
      stopNarration(true);
    } else {
      startSlideNarration(false);
    }
  }, [isNarrating, stopNarration, startSlideNarration]);

  const toggleTour = useCallback(() => {
    if (tourActive) {
      stopNarration(true);
    } else {
      setTourActive(true);
      startSlideNarration(true);
    }
  }, [tourActive, stopNarration, startSlideNarration]);

  // Auto-advance timer when not narrating
  const handleVideoProgress = useCallback(
    (elapsedSec: number) => {
      if (!autoAdvance || isNarrating || !isPlaying) return;
      if (elapsedSec >= currentSlide.durationSec) {
        if (currentIndex < PRESENTATION_SLIDES.length - 1) {
          selectSlide(currentIndex + 1);
        } else {
          setAutoAdvance(false);
        }
      }
    },
    [autoAdvance, isNarrating, isPlaying, currentSlide.durationSec, currentIndex, selectSlide]
  );

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'f' || e.key === 'F') {
        setIsFullscreen((v) => !v);
      } else if (e.key === 'Escape') {
        if (stageOverlayMode !== 'none') setStageOverlayMode('none');
        else if (isFullscreen) setIsFullscreen(false);
        else if (overviewOpen) setOverviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleNext, handlePrev, isFullscreen, stageOverlayMode, overviewOpen]);

  const activeFocusHotspot = narrationFrame.activeHotspot ?? manualHotspot;
  const elapsedNarrationSec = Math.round(
    (narrationWordCount / Math.max(1, narrationPlan.totalWords)) *
      Math.max(12, Math.round(narrationPlan.totalWords / 2.3))
  );
  const totalNarrationSec = Math.max(12, Math.round(narrationPlan.totalWords / 2.3));

  const sectionTabs: {
    id: WorkspaceSection;
    labelEn: string;
    labelAr: string;
    icon: typeof Play;
  }[] = [
    { id: 'stage', labelEn: '10 Slides & Coach', labelAr: 'العرض والمتحدث (10)', icon: Play },
    { id: 'shifts', labelEn: '12h Shifts', labelAr: 'الورديات 12 ساعة', icon: Clock },
    { id: 'metrics', labelEn: 'KPIs, Mind Map & Radar', labelAr: 'المؤشرات والخريطة', icon: BarChart3 },
    { id: 'mistakes', labelEn: '10-Mistake Lab', labelAr: 'مختبر الأخطاء', icon: ScanSearch },
    { id: 'swot', labelEn: 'SWOT & Challenges', labelAr: 'القوة والضعف والتحديات', icon: Compass },
    { id: 'research', labelEn: 'Glossary, Refs & Quiz', labelAr: 'المصطلحات والاختبار', icon: BookOpen },
  ];

  return (
    <div className="relative min-h-screen bg-[#F7F5F0] text-slate-900 dark:bg-[#060A10] dark:text-slate-100">
      <AmbientBackdrop />

      {showIntro && <OpeningIntro onComplete={() => setShowIntro(false)} />}

      {/* True Edge-to-Edge Fullscreen 10-Slide Presentation + Live Narrator ("المتحدث") */}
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
          narrationVisibleText={narrationFrame.visibleText}
          narrationVisibleTextAr={narrationFrame.visibleTextAr}
          narrationElapsedSec={elapsedNarrationSec}
          narrationTotalSec={totalNarrationSec}
          focusHotspot={activeFocusHotspot}
          stageOverlayMode={stageOverlayMode}
          resetSignal={resetSignal}
          onPrev={handlePrev}
          onNext={handleNext}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onToggleMute={() => setIsMuted((m) => !m)}
          onToggleAutoAdvance={() => setAutoAdvance((a) => !a)}
          onToggleSpotlight={() => setSpotlightActive((s) => !s)}
          onToggleZoom={() => setZoomActive((z) => !z)}
          onToggleSpatialAr={() => setSpatialArActive((a) => !a)}
          onToggleArCamera={() => setArCameraActive((c) => !c)}
          onToggleArabic={() => setShowArabic((a) => !a)}
          onToggleNarration={toggleNarration}
          onToggleTour={toggleTour}
          onChangeStageOverlay={setStageOverlayMode}
          onSelectArHotspot={(h) => setManualHotspot(h)}
          onVideoProgress={handleVideoProgress}
          onExit={() => {
            setStageOverlayMode('none');
            setIsFullscreen(false);
          }}
        />
      )}

      {/* Main Full-Width Research Studio & Stage Shell */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Top Clean Hospitality Research Navigation Header */}
        <header className="sticky top-0 z-30 border-b border-slate-900/10 bg-white/88 backdrop-blur-md dark:border-white/10 dark:bg-[#08101C]/88">
          <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
            {/* Title & Topic Badge */}
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4A853]/40 bg-gradient-to-br from-teal-600 to-teal-500 text-xs font-extrabold text-white shadow-sm">
                HK
              </div>
              <div>
                <h1 className="font-display text-sm font-bold tracking-tight text-slate-900 sm:text-base dark:text-white">
                  Housekeeping Operations Research
                </h1>
                {showArabic && (
                  <p dir="rtl" className="text-left text-[11px] font-medium text-teal-700 dark:text-[#EADCC3]">
                    عمليات الإشراف الداخلي في إدارة الضيافة · 10 شرائح + المتحدث الذكي
                  </p>
                )}
              </div>
            </div>

            {/* Section Navigation Pills */}
            <nav
              aria-label="Presentation workspace sections"
              className="flex flex-wrap items-center gap-1.5"
            >
              {sectionTabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeSection === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveSection(tab.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-teal-600 text-white shadow-[0_6px_18px_-6px_rgba(20,184,166,0.55)] dark:bg-teal-400/20 dark:text-teal-200 dark:ring-1 dark:ring-teal-300/60'
                        : 'border border-slate-200/80 bg-white/75 text-slate-700 hover:border-teal-400/50 dark:border-white/10 dark:bg-[#0B1422] dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5 text-[#D4A853]" aria-hidden="true" />
                    <span>{tab.labelEn}</span>
                    {showArabic && (
                      <span className="hidden xl:inline text-[11px] opacity-80">
                        · {tab.labelAr}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Global Controls: Fullscreen Presenter, Arabic Toggle, Overview, Dark/Light */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                data-testid="enter-fullscreen-btn"
                onClick={() => setIsFullscreen(true)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C89D54] to-[#E2C28B] px-3.5 py-1.5 text-xs font-extrabold text-slate-950 shadow-sm transition-transform hover:brightness-105 whitespace-nowrap"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Screen · ملء الشاشة</span>
              </button>

              <button
                type="button"
                onClick={() => setOverviewOpen(true)}
                aria-label="Open 10 slides storyboard"
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 hover:border-teal-400 dark:border-white/15 dark:bg-[#0B1422] dark:text-slate-200"
              >
                <Grid className="h-3.5 w-3.5" />
                <span className="font-mono-tabular">{formatSlideCounter(currentIndex, PRESENTATION_SLIDES.length)}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowArabic((a) => !a)}
                aria-pressed={showArabic}
                className={`inline-flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  showArabic
                    ? 'border-[#D4A853]/50 bg-[#D4A853]/15 text-amber-800 dark:text-[#EADCC3]'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-white/15 dark:bg-[#0B1422] dark:text-slate-300'
                }`}
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{showArabic ? 'عربي' : 'EN'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDark((d) => !d)}
                aria-label="Toggle Light and Dark Theme"
                className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-teal-400 dark:border-white/15 dark:bg-[#0B1422] dark:text-[#EADCC3]"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </header>

        {/* Main Full-Width Active View */}
        <main className="mx-auto w-full max-w-[1680px] flex-1 px-4 py-5 sm:px-6">
          {activeSection === 'stage' && (
            <div className="space-y-6">
              {/* Full-Screen-Width Hero Stage Container (10 Slides + Live Voice Captions + Quick Bar) */}
              <section
                aria-label="10-Slide Full Presentation Stage"
                className="space-y-3"
              >
                <div className="relative overflow-hidden rounded-3xl border border-slate-900/15 bg-[#060A10] shadow-[0_28px_72px_-16px_rgba(0,0,0,0.65)] dark:border-white/12">
                  {/* Full-bleed 16:9 Stage (fills wide viewport cleanly) */}
                  <div className="relative aspect-video max-h-[76vh] w-full overflow-hidden">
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
                      focusHotspot={activeFocusHotspot}
                      onSelectArHotspot={(h) => setManualHotspot(h)}
                      onVideoProgress={handleVideoProgress}
                      className="h-full w-full"
                    />

                    {/* Top-Left Slide Badge + Stage Quick Controls */}
                    <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex flex-wrap items-start justify-between gap-2">
                      <div className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#060A10]/80 px-3 py-1.5 backdrop-blur-md">
                        <span className="font-mono-tabular text-xs font-bold text-[#EADCC3]">
                          {formatSlideCounter(currentIndex, PRESENTATION_SLIDES.length)}
                        </span>
                        <span className="text-xs font-semibold text-white">
                          {currentSlide.coach.topic}
                        </span>
                      </div>

                      <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-xl border border-white/15 bg-[#060A10]/82 p-1 backdrop-blur-md">
                        <button
                          type="button"
                          onClick={toggleNarration}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                            isNarrating
                              ? 'bg-teal-300 text-slate-950'
                              : 'bg-teal-400/20 text-teal-200 hover:bg-teal-400/30'
                          }`}
                        >
                          {isNarrating ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5" />}
                          <span>{isNarrating ? 'Stop المتحدث' : 'Speak · المتحدث'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={toggleTour}
                          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-colors ${
                            tourActive
                              ? 'bg-[#E2C28B] text-slate-950'
                              : 'bg-[#E2C28B]/15 text-[#EADCC3] hover:bg-[#E2C28B]/25'
                          }`}
                        >
                          <Radio className="h-3.5 w-3.5" />
                          <span>{tourActive ? 'Stop Tour' : '10-Slide Tour'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsPlaying((p) => !p)}
                          aria-label={isPlaying ? 'Pause' : 'Play'}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10"
                        >
                          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsFullscreen(true)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-white/25"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>Full Screen</span>
                        </button>
                      </div>
                    </div>

                    {/* Top-Right Live Word-by-Word Presenter Caption Overlay */}
                    <div className="pointer-events-none absolute right-4 bottom-4 z-20 flex max-w-xl justify-end">
                      <LiveNarrationCaption
                        isNarrating={isNarrating}
                        visibleText={narrationFrame.visibleText}
                        visibleTextAr={narrationFrame.visibleTextAr}
                        showArabic={showArabic}
                        elapsedSec={elapsedNarrationSec}
                        totalSec={totalNarrationSec}
                        focusLabel={
                          activeFocusHotspot
                            ? `Focus ${activeFocusHotspot.id} · ${activeFocusHotspot.label}`
                            : ''
                        }
                        focusLabelAr={activeFocusHotspot ? activeFocusHotspot.labelAr : ''}
                        compact
                      />
                    </div>
                  </div>
                </div>

                {/* All 10 Slides Filmstrip Directly Beneath Full Stage */}
                <FilmstripBar
                  slides={PRESENTATION_SLIDES}
                  currentIndex={currentIndex}
                  onSelectSlide={(idx) => selectSlide(idx)}
                />
              </section>

              {/* Smart Presenter Voice Coach ("المتحدث") with Full Bilingual Notes, Hotspots & Slide 10 SWOT */}
              <NeonPresenterCoach
                slides={PRESENTATION_SLIDES}
                slide={currentSlide}
                currentIndex={currentIndex}
                totalSlides={PRESENTATION_SLIDES.length}
                spatialArActive={spatialArActive}
                showArabic={showArabic}
                speechRate={speechRate}
                onChangeSpeechRate={setSpeechRate}
                onToggleArabic={() => setShowArabic((a) => !a)}
                onToggleSpatialAr={() => setSpatialArActive((s) => !s)}
                onSelectSlide={(idx) => selectSlide(idx)}
                onPrev={handlePrev}
                onNext={handleNext}
              />
            </div>
          )}

          {activeSection === 'shifts' && (
            <ShiftManagementSection showArabic={showArabic} speechRate={speechRate} />
          )}

          {activeSection === 'metrics' && (
            <div className="space-y-8">
              <PerformanceMetricsSection showArabic={showArabic} speechRate={speechRate} />
              <div className="rounded-3xl border border-slate-900/10 bg-white/95 p-5 shadow-xl dark:border-white/10 dark:bg-[#0A1320]/90">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                      Interactive 5-Axis KPI &amp; Recovery Radar Simulator
                    </h2>
                    {showArabic && (
                      <p dir="rtl" className="text-right text-xs font-medium text-teal-700 dark:text-[#EADCC3]">
                        المحاكي الحي لمؤشرات الأداء والرادار الخماسي: اختبر أثر نقص المخزون أو ضغط الذروة وشاهد خطة الإصلاح
                      </p>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#D4A853]/15 px-2.5 py-1 text-xs font-bold text-amber-800 dark:text-[#EADCC3]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Live Gap Analyzer</span>
                  </span>
                </div>
                <KpiSimulatorSlide showArabic={showArabic} />
              </div>
            </div>
          )}

          {activeSection === 'mistakes' && (
            <MistakeChallengeSection
              challenges={MISTAKE_CHALLENGES}
              showArabic={showArabic}
              speechRate={speechRate}
            />
          )}

          {activeSection === 'swot' && (
            <div className="space-y-6">
              <StrategicEvaluationSection
                showArabic={showArabic}
                speechRate={speechRate}
                onLaunchFinalSlideSmartSpeaker={() => {
                  selectSlide(PRESENTATION_SLIDES.length - 1);
                  setActiveSection('stage');
                  setIsFullscreen(true);
                  setTimeout(() => startSlideNarration(false), 300);
                }}
              />
              <div className="rounded-3xl border border-slate-900/10 bg-white/95 p-5 shadow-xl dark:border-white/10 dark:bg-[#0A1320]/90">
                <SwotAndEvaluationSlide showArabic={showArabic} />
              </div>
            </div>
          )}

          {activeSection === 'research' && (
            <div className="space-y-8">
              <div className="rounded-3xl border border-slate-900/10 bg-white/95 p-5 shadow-xl dark:border-white/10 dark:bg-[#0A1320]/90">
                <h2 className="font-display mb-3 text-lg font-bold text-slate-900 dark:text-white">
                  Bilingual Hospitality Housekeeping Glossary
                </h2>
                <GlossarySlide showArabic={showArabic} />
              </div>

              <div className="rounded-3xl border border-slate-900/10 bg-white/95 p-5 shadow-xl dark:border-white/10 dark:bg-[#0A1320]/90">
                <h2 className="font-display mb-3 text-lg font-bold text-slate-900 dark:text-white">
                  Academic References &amp; Bidirectional Links
                </h2>
                <ReferencesSlide
                  showArabic={showArabic}
                  highlightedRefNum={highlightedRefNum}
                  onJumpToTarget={(slideId) => {
                    const mapped10 = clampSlideIndex(
                      Math.round(((slideId - 1) / 17) * (PRESENTATION_SLIDES.length - 1)),
                      PRESENTATION_SLIDES.length
                    );
                    selectSlide(mapped10);
                    setActiveSection('stage');
                  }}
                />
              </div>

              <div className="rounded-3xl border border-slate-900/10 bg-white/95 p-5 shadow-xl dark:border-white/10 dark:bg-[#0A1320]/90">
                <h2 className="font-display mb-3 text-lg font-bold text-slate-900 dark:text-white">
                  Executive Recommendations &amp; 5-Question Quiz
                </h2>
                <QuizSlide showArabic={showArabic} />
              </div>
            </div>
          )}
        </main>
      </div>

      <OverviewModal
        isOpen={overviewOpen}
        slides={PRESENTATION_SLIDES}
        currentIndex={currentIndex}
        onSelectSlide={(idx) => {
          selectSlide(idx);
          setActiveSection('stage');
        }}
        onClose={() => setOverviewOpen(false)}
      />
    </div>
  );
}

export default App;
