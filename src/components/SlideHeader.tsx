import type { DeckSlide } from '../data/presentationDeck';
import { RefLinkTag } from './RefLinkTag';

interface SlideHeaderProps {
  slide: DeckSlide;
  showArabic: boolean;
  onJumpToReference: (refNumber: number) => void;
}

export function SlideHeader({
  slide,
  showArabic,
  onJumpToReference,
}: SlideHeaderProps) {
  return (
    <div className="rounded-2xl border border-slate-900/10 bg-[#FAF9F6] px-4 py-3 sm:px-5 sm:py-3.5 dark:border-white/10 dark:bg-[#070B14]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-extrabold text-emerald-700 dark:text-[#39FF14]">
            {slide.kickerEn}
          </span>
          {showArabic && (
            <span dir="rtl" className="text-[11px] font-bold text-sky-700 dark:text-sky-300">
              · {slide.kickerAr}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {slide.primaryRefNumber != null && (
            <RefLinkTag
              refNumber={slide.primaryRefNumber}
              onJumpToReference={onJumpToReference}
            />
          )}
          <span className="font-outfit rounded-md bg-emerald-600/10 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-[#39FF14]/15 dark:text-[#39FF14]">
            {String(slide.id).padStart(2, '0')} / 18
          </span>
        </div>
      </div>

      <h2 className="mt-1 text-base font-extrabold leading-snug text-slate-900 sm:text-lg lg:text-[1.28rem] dark:text-white">
        {slide.titleEn}
      </h2>
      {showArabic && (
        <p
          dir="rtl"
          className="mt-0.5 text-right text-xs font-bold text-emerald-700 sm:text-[13px] dark:text-emerald-300"
        >
          {slide.titleAr}
        </p>
      )}

      <p className="mt-1 text-[11.5px] sm:text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed">
        {slide.subtitleEn}
      </p>
      {showArabic && (
        <p
          dir="rtl"
          className="mt-0.5 text-right text-[11.5px] sm:text-xs font-medium text-slate-600/95 dark:text-slate-300/90 leading-relaxed"
        >
          {slide.subtitleAr}
        </p>
      )}
    </div>
  );
}
