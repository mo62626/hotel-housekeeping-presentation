import { useEffect, useRef, useState } from 'react';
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
  Mic,
  MicOff,
  Minimize2,
  Pause,
  Play,
  Radio,
  Repeat,
  Volume2,
  VolumeX,
  ZoomIn,
} from 'lucide-react';
import type { PresentationSlide, SlideHotspot } from '../data/slides';
import { formatSlideCounter, type TransitionStyle } from '../utils/deckLogic';
import { LivingSlideMedia } from './LivingSlideMedia';
import { LiveNarrationCaption } from './LiveNarrationCaption';
import { InStageOverlay, type StageOverlayMode } from './InStageOverlay';

interface FullscreenPresentationProps {
  slides: PresentationSlide[];
  currentIndex: number;
  direction: number;
  transitionStyle: TransitionStyle;
  isPlaying: boolean;
  isMuted: boolean;
  autoAdvance: boolean;
  spotlightActive: boolean;
  zoomActive: boolean;
  spatialArActive: boolean;
  arCameraActive: boolean;
  showArabic: boolean;
  isNarrating: boolean;
  tourActive?: boolean;
  narrationVisibleText: string;
  narrationVisibleTextAr: string;
  narrationElapsedSec?: number;
  narrationTotalSec?: number;
  focusHotspot: SlideHotspot | null;
  stageOverlayMode?: StageOverlayMode;
  resetSignal: number;
  onPrev: () => void;
  onNext: () => void;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onToggleAutoAdvance: () => void;
  onToggleSpotlight: () => void;
  onToggleZoom: () => void;
  onToggleSpatialAr: () => void;
  onToggleArCamera: () => void;
  onToggleArabic: () => void;
  onToggleNarration: () => void;
  onToggleTour?: () => void;
  onChangeStageOverlay?: (mode: StageOverlayMode) => void;
  onSelectArHotspot: (hotspot: SlideHotspot | null) => void;
  onVideoProgress: (elapsedSec: number) => void;
  onExit: () => void;
}

export function FullscreenPresentation({
  slides,
  currentIndex,
  direction,
  transitionStyle,
  isPlaying,
  isMuted,
  autoAdvance,
  spotlightActive,
  zoomActive,
  spatialArActive,
  arCameraActive,
  showArabic,
  isNarrating,
  tourActive = false,
  narrationVisibleText,
  narrationVisibleTextAr,
  narrationElapsedSec = 0,
  narrationTotalSec = 0,
  focusHotspot,
  stageOverlayMode = 'none',
  resetSignal,
  onPrev,
  onNext,
  onTogglePlay,
  onToggleMute,
  onToggleAutoAdvance,
  onToggleSpotlight,
  onToggleZoom,
  onToggleSpatialAr,
  onToggleArCamera,
  onToggleArabic,
  onToggleNarration,
  onToggleTour,
  onChangeStageOverlay,
  onSelectArHotspot,
  onVideoProgress,
  onExit,
}: FullscreenPresentationProps) {
  const [controlsVisible, setControlsVisible] = useState(true);
  const idleTimerRef = useRef<number | null>(null);
  const currentSlide = slides[currentIndex];

  useEffect(() => {
    const revealControls = () => {
      setControlsVisible(true);
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      idleTimerRef.current = window.setTimeout(() => {
        setControlsVisible(false);
      }, 2600);
    };

    revealControls();
    window.addEventListener('mousemove', revealControls);
    window.addEventListener('keydown', revealControls);
    window.addEventListener('touchstart', revealControls);

    return () => {
      if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
      window.removeEventListener('mousemove', revealControls);
      window.removeEventListener('keydown', revealControls);
      window.removeEventListener('touchstart', revealControls);
    };
  }, []);

  return (
    <div
      data-testid="fullscreen-stage"
      className="fixed inset-0 z-50 flex h-screen w-screen items-center justify-center overflow-hidden bg-[#04060A]"
    >
      {/* Pure 16:9 Zero-Text Slide Canvas (locks % focus alignment across all screen ratios) */}
      <div className="relative aspect-video w-full max-w-[177.78vh] overflow-hidden">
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
          focusHotspot={focusHotspot}
          onSelectArHotspot={onSelectArHotspot}
          onVideoProgress={onVideoProgress}
          testId="fullscreen-slide-media"
          className="h-full w-full"
        />

        {stageOverlayMode !== 'none' && (
          <InStageOverlay
            mode={stageOverlayMode}
            showArabic={showArabic}
            onClose={() => onChangeStageOverlay?.('none')}
          />
        )}
      </div>

      {/* Minimal Edge Navigation Chevrons */}
      <button
        type="button"
        onClick={onPrev}
        disabled={currentIndex === 0}
        aria-label="Previous slide"
        className={`absolute left-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#060A10]/70 text-white backdrop-blur-md transition-opacity duration-300 hover:border-teal-300/50 hover:bg-[#0B111A] disabled:pointer-events-none disabled:opacity-0 ${
          controlsVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={currentIndex === slides.length - 1}
        aria-label="Next slide"
        className={`absolute right-5 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#060A10]/70 text-white backdrop-blur-md transition-opacity duration-300 hover:border-teal-300/50 hover:bg-[#0B111A] disabled:pointer-events-none disabled:opacity-0 ${
          controlsVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Top-Right Obsidian Glass Control Dock + Live Word-by-Word Caption */}
      <div className="absolute right-3 top-3 z-20 flex max-w-[calc(100vw-1.5rem)] flex-col items-end gap-2.5 sm:right-5 sm:top-5">
        <div
          className={`flex flex-wrap items-center justify-end gap-1 rounded-xl border border-white/12 bg-[#09121D]/88 px-2 py-1.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.8)] backdrop-blur-md transition-opacity duration-300 sm:px-2.5 ${
            controlsVisible || isNarrating || spatialArActive || stageOverlayMode !== 'none'
              ? 'opacity-100'
              : 'pointer-events-none opacity-0'
          }`}
        >
          <span className="font-mono-tabular px-2 text-xs font-semibold text-[#EADCC3] whitespace-nowrap">
            {formatSlideCounter(currentIndex, slides.length)}
          </span>

          <button
            type="button"
            onClick={onToggleNarration}
            aria-pressed={isNarrating}
            aria-label={isNarrating ? 'Stop voice narration' : 'Start voice narration'}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              isNarrating
                ? 'bg-teal-300 text-slate-950'
                : 'bg-teal-400/15 text-teal-200 hover:bg-teal-400/25'
            }`}
          >
            {isNarrating ? (
              <>
                <MicOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Stop</span>
              </>
            ) : (
              <>
                <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Voice</span>
              </>
            )}
          </button>

          {onToggleTour && (
            <button
              type="button"
              onClick={onToggleTour}
              aria-pressed={tourActive}
              aria-label={tourActive ? 'Stop 10-minute guided tour' : 'Start 10-minute guided tour'}
              className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                tourActive
                  ? 'bg-[#E2C28B] text-slate-950'
                  : 'border border-[#E2C28B]/35 bg-[#E2C28B]/10 text-[#E2C28B] hover:bg-[#E2C28B]/20'
              }`}
            >
              <Radio className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tourActive ? 'Stop Tour' : '10m Tour'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-200 transition-colors hover:bg-white/10"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {currentSlide.kind === 'video' && currentSlide.videoSrc && (
            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={!isMuted}
              aria-label={isMuted ? 'Unmute ambient video audio' : 'Mute ambient video audio'}
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                !isMuted
                  ? 'bg-teal-400/20 text-teal-200'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSpatialAr}
            aria-pressed={spatialArActive}
            aria-label="Toggle spatial AR perspective"
            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              spatialArActive
                ? 'bg-teal-400/20 text-teal-200'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Spatial AR</span>
          </button>

          {spatialArActive && (
            <button
              type="button"
              onClick={onToggleArCamera}
              aria-pressed={arCameraActive}
              aria-label="Toggle live AR room camera"
              className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                arCameraActive
                  ? 'bg-teal-400/20 text-teal-200'
                  : 'text-slate-300 hover:bg-white/10'
              }`}
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Room Cam</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleSpotlight}
            aria-pressed={spotlightActive}
            aria-label="Toggle laser spotlight"
            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              spotlightActive
                ? 'bg-teal-400/20 text-teal-200'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Crosshair className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Laser</span>
          </button>

          <button
            type="button"
            onClick={onToggleZoom}
            aria-pressed={zoomActive}
            aria-label="Toggle zoom loupe"
            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              zoomActive
                ? 'bg-[#E2C28B]/20 text-[#E2C28B]'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Zoom</span>
          </button>

          <button
            type="button"
            onClick={onToggleAutoAdvance}
            aria-pressed={autoAdvance}
            aria-label="Toggle auto-advance"
            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              autoAdvance
                ? 'bg-teal-400/20 text-teal-200'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Auto</span>
          </button>

          {onChangeStageOverlay && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeStageOverlay(stageOverlayMode === 'shifts' ? 'none' : 'shifts')
                }
                aria-pressed={stageOverlayMode === 'shifts'}
                aria-label="Toggle shift handover timeline inside slide"
                className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stageOverlayMode === 'shifts'
                    ? 'bg-teal-400/25 text-teal-200'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Shifts</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangeStageOverlay(stageOverlayMode === 'metrics' ? 'none' : 'metrics')
                }
                aria-pressed={stageOverlayMode === 'metrics'}
                aria-label="Toggle performance metrics inside slide"
                className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stageOverlayMode === 'metrics'
                    ? 'bg-teal-400/25 text-teal-200'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <BarChart3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Metrics</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onChangeStageOverlay(stageOverlayMode === 'quiz' ? 'none' : 'quiz')
                }
                aria-pressed={stageOverlayMode === 'quiz'}
                aria-label="Toggle audience mistake quiz inside slide"
                className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  stageOverlayMode === 'quiz'
                    ? 'bg-[#E2C28B]/25 text-[#E2C28B]'
                    : 'text-slate-300 hover:bg-white/10'
                }`}
              >
                <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Quiz</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onToggleArabic}
            aria-pressed={showArabic}
            aria-label="Toggle Arabic translation"
            className={`inline-flex h-8 items-center gap-1 rounded-lg px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              showArabic
                ? 'bg-[#E2C28B]/20 text-[#E2C28B]'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>عربي</span>
          </button>

          <button
            type="button"
            onClick={onExit}
            aria-label="Exit fullscreen presentation"
            className="ml-1 inline-flex h-8 items-center gap-1.5 rounded-lg bg-white/15 px-3 text-xs font-semibold text-white transition-colors hover:bg-white/25 whitespace-nowrap shrink-0"
          >
            <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit</span>
          </button>
        </div>

        {/* Top-Right Translucent Frosted Glass Live Word-by-Word Translator Box */}
        {stageOverlayMode === 'none' && (
          <div className="pointer-events-none flex w-full justify-end">
            <LiveNarrationCaption
              isNarrating={isNarrating}
              visibleText={narrationVisibleText}
              visibleTextAr={narrationVisibleTextAr}
              showArabic={showArabic}
              elapsedSec={narrationElapsedSec}
              totalSec={narrationTotalSec}
              focusLabel={focusHotspot ? `Focus ${focusHotspot.id} · ${focusHotspot.label}` : ''}
              focusLabelAr={focusHotspot ? focusHotspot.labelAr : ''}
              compact
            />
          </div>
        )}
      </div>
    </div>
  );
}
