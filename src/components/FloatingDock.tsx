import {
  ChevronLeft,
  ChevronRight,
  Crosshair,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Moon,
  Pause,
  Play,
  Printer,
  RotateCcw,
  StickyNote,
  Sun,
} from 'lucide-react';
import { formatDockTimer, TOTAL_PRESENTATION_SLIDES } from '../utils/presentationLogic';

interface FloatingDockProps {
  currentSlide: number;
  notesOpen: boolean;
  laserActive: boolean;
  isDark: boolean;
  isFullscreen: boolean;
  timerRunning: boolean;
  timerSeconds: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenGrid: () => void;
  onToggleNotes: () => void;
  onToggleLaser: () => void;
  onToggleDark: () => void;
  onToggleFullscreen: () => void;
  onToggleTimer: () => void;
  onResetTimer: () => void;
  onPrint: () => void;
}

export function FloatingDock({
  currentSlide,
  notesOpen,
  laserActive,
  isDark,
  isFullscreen,
  timerRunning,
  timerSeconds,
  onPrev,
  onNext,
  onOpenGrid,
  onToggleNotes,
  onToggleLaser,
  onToggleDark,
  onToggleFullscreen,
  onToggleTimer,
  onResetTimer,
  onPrint,
}: FloatingDockProps) {
  return (
    <div
      data-testid="floating-dock"
      className="no-print fixed bottom-3 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 items-center gap-1 overflow-x-auto rounded-full border border-emerald-600/25 bg-white/90 px-3 py-1.5 shadow-[0_14px_38px_-6px_rgba(22,163,74,0.35)] backdrop-blur-md dark:border-[#39FF14]/35 dark:bg-[#0B131E]/90 dark:shadow-[0_16px_42px_-6px_rgba(57,255,20,0.28)]"
    >
      {/* Navigation: Previous | Grid (G) | Next */}
      <button
        type="button"
        onClick={onPrev}
        disabled={currentSlide <= 1}
        aria-label="Previous slide"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-emerald-500/15 hover:text-emerald-700 disabled:opacity-35 dark:text-slate-200 dark:hover:text-[#39FF14]"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={onOpenGrid}
        title="Slide Map (G) · خريطة الشرائح"
        aria-label="Open slide grid map"
        className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-emerald-600/10 px-2.5 text-xs font-extrabold text-emerald-700 transition-colors hover:bg-emerald-600/20 dark:bg-[#39FF14]/15 dark:text-[#39FF14]"
      >
        <LayoutGrid className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Slides (G)</span>
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={currentSlide >= TOTAL_PRESENTATION_SLIDES}
        aria-label="Next slide"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-emerald-500/15 hover:text-emerald-700 disabled:opacity-35 dark:text-slate-200 dark:hover:text-[#39FF14]"
      >
        <ChevronRight className="h-4 w-4" />
      </button>

      <span className="mx-1 h-4 w-px bg-slate-300 dark:bg-white/15" aria-hidden="true" />

      {/* Speaker Notes Toggle (N) */}
      <button
        type="button"
        onClick={onToggleNotes}
        aria-pressed={notesOpen}
        title="Speaker Notes (N) · ملاحظات المتحدث"
        className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-bold transition-colors ${
          notesOpen
            ? 'bg-emerald-600 text-white dark:bg-[#39FF14] dark:text-slate-950'
            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
        }`}
      >
        <StickyNote className="h-3.5 w-3.5" />
        <span className="hidden md:inline">Notes</span>
      </button>

      {/* Live Presentation Timer */}
      <div className="flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-[#FAF9F6] px-2 py-0.5 dark:border-white/10 dark:bg-[#070B14]">
        <button
          type="button"
          onClick={onToggleTimer}
          aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
          className="text-emerald-700 hover:text-emerald-500 dark:text-[#39FF14]"
        >
          {timerRunning ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
        </button>
        <span className="font-outfit text-[11px] font-bold text-slate-800 dark:text-slate-100">
          {formatDockTimer(timerSeconds)}
        </span>
        <button
          type="button"
          onClick={onResetTimer}
          aria-label="Reset timer"
          className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      </div>

      {/* Virtual Neon Laser Pointer (L) */}
      <button
        type="button"
        onClick={onToggleLaser}
        aria-pressed={laserActive}
        title="Laser Pointer (L) · مؤشر الليزر"
        className={`inline-flex h-8 shrink-0 items-center gap-1 rounded-full px-2.5 text-xs font-bold transition-colors ${
          laserActive
            ? 'bg-[#39FF14] text-slate-950 shadow-[0_0_16px_rgba(57,255,20,0.75)]'
            : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10'
        }`}
      >
        <Crosshair className="h-3.5 w-3.5" />
        <span className="hidden md:inline">Laser</span>
      </button>

      {/* Dark/Light Mode (D) */}
      <button
        type="button"
        onClick={onToggleDark}
        title="Toggle Dark / Light Mode (D)"
        aria-label="Toggle Dark / Light Mode"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 dark:text-[#39FF14] dark:hover:bg-white/10"
      >
        {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      </button>

      {/* Print Button */}
      <button
        type="button"
        onClick={onPrint}
        title="Print Presentation"
        aria-label="Print presentation"
        className="hidden sm:flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
      >
        <Printer className="h-3.5 w-3.5" />
      </button>

      {/* Fullscreen (F) */}
      <button
        type="button"
        onClick={onToggleFullscreen}
        title="Fullscreen (F)"
        aria-label="Toggle fullscreen"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
      >
        {isFullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
      </button>
    </div>
  );
}
