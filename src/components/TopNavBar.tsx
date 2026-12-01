import { Home, Languages } from 'lucide-react';
import { RESEARCH_AXES } from '../data/presentationDeck';
import { TOTAL_PRESENTATION_SLIDES } from '../utils/presentationLogic';

interface TopNavBarProps {
  currentSlide: number; // 1..18
  activeAxisId: string;
  showArabic: boolean;
  onGoCover: () => void;
  onSelectSlide: (slideIndex: number) => void;
  onToggleArabic: () => void;
}

export function TopNavBar({
  currentSlide,
  activeAxisId,
  showArabic,
  onGoCover,
  onSelectSlide,
  onToggleArabic,
}: TopNavBarProps) {
  const progressPercent = (currentSlide / TOTAL_PRESENTATION_SLIDES) * 100;

  return (
    <header className="no-print sticky top-0 z-40 w-full border-b border-slate-900/10 bg-white/95 backdrop-blur-md dark:border-white/10 dark:bg-[#0B131E]/95">
      <div className="mx-auto flex h-[50px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Cover Return Button */}
        <button
          type="button"
          onClick={onGoCover}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-900/10 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-extrabold text-slate-800 transition-colors hover:border-emerald-500/50 hover:text-emerald-700 dark:border-white/10 dark:bg-[#070B14] dark:text-slate-100 dark:hover:text-[#39FF14]"
        >
          <Home className="h-3.5 w-3.5 text-emerald-600 dark:text-[#39FF14]" aria-hidden="true" />
          <span className="whitespace-nowrap">Cover · الغلاف</span>
        </button>

        {/* Center: 6 Research Axes Quick-Nav */}
        <nav
          aria-label="Research axes navigation"
          className="hidden lg:flex items-center gap-1.5 overflow-x-auto"
        >
          {RESEARCH_AXES.map((axis) => {
            const isActive = axis.id === activeAxisId;
            return (
              <button
                key={axis.id}
                type="button"
                onClick={() => onSelectSlide(axis.startSlide)}
                className={`whitespace-nowrap rounded-lg px-2.5 py-1 text-[11px] font-bold transition-all ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-[0_0_16px_rgba(22,163,74,0.45)] dark:bg-emerald-600 dark:ring-1 dark:ring-[#39FF14]/60'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white'
                }`}
              >
                <span className="font-outfit mr-1">{axis.numberLabel}.</span>
                <span>{axis.titleEn}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Arabic Toggle + 01 / 18 Slide Counter */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            data-testid="topbar-arabic-toggle"
            aria-pressed={showArabic}
            onClick={onToggleArabic}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
              showArabic
                ? 'border-emerald-600/35 bg-emerald-500/10 text-emerald-700 dark:border-[#39FF14]/45 dark:bg-[#39FF14]/15 dark:text-[#39FF14]'
                : 'border-slate-300 bg-white text-slate-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
            }`}
          >
            <Languages className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showArabic ? 'عربي' : 'EN'}</span>
          </button>

          <div
            data-testid="slide-counter"
            className="font-outfit rounded-lg border border-slate-900/10 bg-[#FAF9F6] px-2.5 py-1 text-xs font-extrabold text-slate-800 dark:border-white/10 dark:bg-[#070B14] dark:text-[#39FF14]"
          >
            {String(currentSlide).padStart(2, '0')} / {String(TOTAL_PRESENTATION_SLIDES).padStart(2, '0')}
          </div>
        </div>
      </div>

      {/* 2px Neon Emerald-to-Sky Progress Bar */}
      <div className="h-[2px] w-full bg-slate-200/70 dark:bg-white/10">
        <div
          className="h-full bg-gradient-to-r from-[#39FF14] via-emerald-500 to-sky-500 transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </header>
  );
}
