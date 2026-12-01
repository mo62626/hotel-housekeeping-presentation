import {
  ArrowRight,
  BookOpen,
  Compass,
  FileText,
  GitBranch,
  GraduationCap,
  HelpCircle,
  Moon,
  Network,
  Radar,
  ScanSearch,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { RESEARCH_AXES, RESEARCH_COVER_DATA } from '../data/presentationDeck';
import { En } from './En';
import { RotatingFrame } from './RotatingFrame';

interface CoverSplashProps {
  showArabic: boolean;
  isDark: boolean;
  onToggleArabic: () => void;
  onToggleDark: () => void;
  onStartSlide: (slideIndex: number) => void;
}

export function CoverSplash({
  showArabic,
  isDark,
  onToggleArabic,
  onToggleDark,
  onStartSlide,
}: CoverSplashProps) {
  return (
    <div
      data-testid="cover-splash"
      className="relative z-10 flex min-h-screen w-full items-center justify-center px-4 py-6 sm:px-6"
    >
      <div className="w-full max-w-[1160px]">
        <RotatingFrame innerClassName="p-5 sm:p-8 lg:p-9">
          {/* Top Institutional Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-900/10 pb-5 dark:border-white/10">
            <div className="flex flex-wrap items-center gap-3">
              {/* Institutional Card 1 */}
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-[#FAF9F6] px-3 py-2 shadow-xs dark:border-white/10 dark:bg-[#0B131E]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/10 text-emerald-700 dark:bg-[#39FF14]/15 dark:text-[#39FF14]">
                  <GraduationCap className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                    {RESEARCH_COVER_DATA.institutions[0].nameEn}
                  </p>
                  {showArabic && (
                    <p
                      dir="rtl"
                      className="text-right text-[10.5px] font-medium text-emerald-700 dark:text-emerald-300"
                    >
                      {RESEARCH_COVER_DATA.institutions[0].nameAr}
                    </p>
                  )}
                </div>
              </div>

              {/* Institutional Card 2 */}
              <div className="flex items-center gap-2.5 rounded-xl border border-slate-200/90 bg-[#FAF9F6] px-3 py-2 shadow-xs dark:border-white/10 dark:bg-[#0B131E]">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:bg-sky-400/15 dark:text-sky-300">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold text-slate-900 dark:text-white leading-tight">
                    {RESEARCH_COVER_DATA.institutions[1].nameEn}
                  </p>
                  {showArabic && (
                    <p
                      dir="rtl"
                      className="text-right text-[10.5px] font-medium text-sky-700 dark:text-sky-300"
                    >
                      {RESEARCH_COVER_DATA.institutions[1].nameAr}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Right Version Tag, Neon Emblem & Quick Appearance Controls */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onToggleArabic}
                aria-pressed={showArabic}
                className={`whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-xs font-bold transition-colors ${
                  showArabic
                    ? 'border-emerald-600/35 bg-emerald-500/10 text-emerald-700 dark:border-[#39FF14]/45 dark:bg-[#39FF14]/15 dark:text-[#39FF14]'
                    : 'border-slate-300 bg-white text-slate-700 dark:border-white/15 dark:bg-white/5 dark:text-slate-300'
                }`}
              >
                {showArabic ? 'ترجمة عربي: ظاهر' : 'ترجمة عربي: مخفي'}
              </button>

              <button
                type="button"
                onClick={onToggleDark}
                aria-label="Toggle Light and Dark Theme"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition-colors hover:border-emerald-500 dark:border-white/15 dark:bg-white/5 dark:text-[#39FF14]"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>

              <div className="flex items-center gap-2">
                <span className="font-outfit text-[11px] font-bold tracking-wider text-slate-500 dark:text-slate-400">
                  {RESEARCH_COVER_DATA.versionTag}
                </span>
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-emerald-600 to-green-500 text-xs font-extrabold text-white ring-2 ring-[#39FF14] shadow-[0_0_18px_rgba(57,255,20,0.45)]"
                >
                  HK
                </span>
              </div>
            </div>
          </div>

          {/* Main Cover Body */}
          <div className="mt-6 space-y-5">
            <div className="space-y-2.5">
              <h1 className="font-display text-2xl font-extrabold leading-[1.2] text-slate-900 sm:text-3xl lg:text-[2.25rem] dark:text-white">
                {RESEARCH_COVER_DATA.titleMainEn}
                <span className="text-emerald-600 dark:text-[#39FF14]">
                  {RESEARCH_COVER_DATA.titleAccentEn}
                </span>
              </h1>
              {showArabic && (
                <p
                  dir="rtl"
                  className="text-right text-sm font-bold text-emerald-700 sm:text-base dark:text-emerald-300"
                >
                  {RESEARCH_COVER_DATA.titleAr}
                </p>
              )}
              <p className="max-w-4xl text-[13.5px] font-medium leading-relaxed text-slate-600 dark:text-slate-300">
                {RESEARCH_COVER_DATA.descriptionEn}
              </p>
              {showArabic && (
                <p
                  dir="rtl"
                  className="max-w-4xl ml-auto text-right text-[13px] font-medium leading-relaxed text-slate-600 dark:text-slate-300/95"
                >
                  {RESEARCH_COVER_DATA.descriptionAr}
                </p>
              )}
            </div>

            {/* Unified 12-Col Researchers & Supervisors Split */}
            <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-900/10 bg-[#FAF9F6]/90 lg:grid-cols-12 dark:border-white/10 dark:bg-white/[0.04]">
              <div className="border-b border-slate-900/10 p-4 lg:col-span-6 lg:border-r lg:border-b-0 dark:border-white/10">
                <p className="text-xs font-extrabold text-emerald-700 dark:text-[#39FF14]">
                  Research &amp; Presentation Authoring · إعداد الباحثين
                </p>
                <ul className="mt-1.5 space-y-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {RESEARCH_COVER_DATA.researchers.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                {showArabic && (
                  <p dir="rtl" className="mt-1 text-right text-[11.5px] text-slate-600 dark:text-slate-300">
                    {RESEARCH_COVER_DATA.researchersAr}
                  </p>
                )}
              </div>

              <div className="bg-sky-50/75 p-4 lg:col-span-6 dark:bg-sky-950/20">
                <p className="text-xs font-extrabold text-sky-700 dark:text-sky-300">
                  Academic Supervision &amp; Quality Audit · الإشراف والمراجعة
                </p>
                <ul className="mt-1.5 space-y-1 text-xs font-semibold text-slate-800 dark:text-slate-100">
                  {RESEARCH_COVER_DATA.supervisors.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {showArabic && (
                  <p dir="rtl" className="mt-1 text-right text-[11.5px] text-slate-600 dark:text-slate-300">
                    {RESEARCH_COVER_DATA.supervisorsAr}
                  </p>
                )}
              </div>
            </div>

            {/* Horizontal Single-Row Action Bar + Colored Quick Jumps */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                data-testid="cover-start-btn"
                onClick={() => onStartSlide(1)}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_28px_-6px_rgba(22,163,74,0.55)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-[#39FF14]"
              >
                <span>Start Presentation · ابدأ العرض</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(9)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-[#39FF14]"
              >
                <GitBranch className="h-3.5 w-3.5" />
                <span>KPI Mind Map · الخريطة</span>
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(12)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3 py-2 text-xs font-bold text-sky-700 transition-colors hover:bg-sky-500/20 dark:text-sky-300"
              >
                <Network className="h-3.5 w-3.5" />
                <span>Dept Network · العلاقات</span>
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(13)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3 py-2 text-xs font-bold text-indigo-700 transition-colors hover:bg-indigo-500/20 dark:text-indigo-300"
              >
                <Radar className="h-3.5 w-3.5" />
                <span>Radar Simulator · المحاكي</span>
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(14)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-bold text-amber-700 transition-colors hover:bg-amber-500/20 dark:text-amber-300"
              >
                <ScanSearch className="h-3.5 w-3.5" />
                <span>10-Error Lab · الأخطاء</span>
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(15)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-teal-500/30 bg-teal-500/10 px-3 py-2 text-xs font-bold text-teal-700 transition-colors hover:bg-teal-500/20 dark:text-teal-300"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>SWOT · نقاط القوة والضعف</span>
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(17)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/30 bg-slate-500/10 px-3 py-2 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-500/20 dark:text-slate-200"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>References · المراجع</span>
              </button>

              <button
                type="button"
                onClick={() => onStartSlide(18)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-600/30 bg-emerald-600/10 px-3 py-2 text-xs font-bold text-emerald-700 transition-colors hover:bg-emerald-600/20 dark:text-emerald-300"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>Quiz · التقييم</span>
              </button>
            </div>
          </div>

          {/* Cover Footer: 6 Axes Grid */}
          <div className="mt-6 border-t border-slate-900/10 pt-5 dark:border-white/10">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
              {RESEARCH_AXES.map((axis) => (
                <button
                  key={axis.id}
                  type="button"
                  onClick={() => onStartSlide(axis.startSlide)}
                  className="group rounded-xl border border-slate-200/90 bg-[#FAF9F6] p-3 text-left transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-white/10 dark:bg-[#0B131E] dark:hover:border-[#39FF14]/50"
                >
                  <div className="flex items-center justify-between gap-1 text-[11px] font-bold">
                    <En className={axis.accentClass}>{axis.numberLabel}</En>
                    <span className="font-outfit text-[10.5px] text-slate-500 dark:text-slate-400">
                      {axis.slideRangeLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                    {axis.titleEn}
                  </p>
                  {showArabic && (
                    <p
                      dir="rtl"
                      className="mt-0.5 text-right text-[11px] font-bold text-emerald-700 dark:text-emerald-300"
                    >
                      {axis.titleAr}
                    </p>
                  )}
                  <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-snug">
                    {axis.descEn}
                  </p>
                </button>
              ))}
            </div>

            {/* Bottom Keyboard Shortcuts Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <FileText className="h-3.5 w-3.5 text-emerald-600 dark:text-[#39FF14]" />
                  <span>Keyboard: ← / → Slides · <En>G</En> Grid · <En>N</En> Speaker Notes · <En>L</En> Laser · <En>D</En> Dark · <En>F</En> Fullscreen</span>
                </span>
              </div>
              {showArabic && (
                <span dir="rtl" className="text-[11px] font-medium">
                  اختصارات لوحة المفاتيح للتنقل السريع، الفهرس، ملاحظات المتحدث، الليزر، والوضع الليلي
                </span>
              )}
            </div>
          </div>
        </RotatingFrame>
      </div>
    </div>
  );
}
