import { Crosshair } from 'lucide-react';
import { formatTimeSeconds } from '../utils/deckLogic';

interface LiveNarrationCaptionProps {
  isNarrating: boolean;
  visibleText: string;
  visibleTextAr?: string;
  showArabic?: boolean;
  compact?: boolean;
  floating?: boolean;
  elapsedSec?: number;
  totalSec?: number;
  focusLabel?: string;
  focusLabelAr?: string;
}

export function LiveNarrationCaption({
  isNarrating,
  visibleText,
  visibleTextAr = '',
  showArabic = false,
  compact = false,
  floating = false,
  elapsedSec = 0,
  totalSec = 0,
  focusLabel = '',
  focusLabelAr = '',
}: LiveNarrationCaptionProps) {
  if (!isNarrating || !visibleText) {
    return null;
  }

  return (
    <div
      data-testid="live-narration-box"
      aria-live="polite"
      className={`relative overflow-hidden rounded-2xl border border-white/22 bg-[#060C14]/38 text-white shadow-[0_24px_60px_-14px_rgba(0,0,0,0.75)] backdrop-blur-xl ring-1 ring-inset ring-white/12 transition-all duration-300 ${
        compact
          ? 'max-h-[155px] w-full max-w-md overflow-y-auto px-3 py-2 text-[11px] sm:max-h-[220px] sm:max-w-lg sm:px-4 sm:py-3 sm:text-xs'
          : floating
            ? 'max-h-[145px] w-full max-w-3xl overflow-y-auto px-3 py-2 text-[11px] sm:max-h-none sm:px-5 sm:py-3.5 sm:text-sm'
            : 'w-full px-5 py-3.5 text-sm'
      }`}
    >
      {/* Subtle luminous coastal top hairline */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-teal-300/65 to-[#E2C28B]/60"
      />

      {/* Active Focus Point Indicator + Broadcast Timer */}
      {(focusLabel || totalSec > 0) && (
        <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 font-medium text-teal-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
            {focusLabel && (
              <>
                <Crosshair className="h-3.5 w-3.5 text-[#F5DFB5]" aria-hidden="true" />
                <span>{focusLabel}</span>
                {showArabic && focusLabelAr && (
                  <span dir="rtl" className="text-[#F5DFB5]">
                    · {focusLabelAr}
                  </span>
                )}
              </>
            )}
          </div>

          {totalSec > 0 && (
            <span className="font-mono-tabular shrink-0 font-medium text-[#F5DFB5] drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]">
              {formatTimeSeconds(elapsedSec)} / {formatTimeSeconds(totalSec)}
            </span>
          )}
        </div>
      )}

      <p className="leading-relaxed text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]">
        <span>{visibleText}</span>
        <span
          aria-hidden="true"
          className="ml-1 inline-block h-3.5 w-0.5 align-middle bg-teal-300"
        />
      </p>

      {showArabic && visibleTextAr && (
        <p
          dir="rtl"
          data-testid="live-narration-arabic"
          className={`mt-2 border-t border-white/15 pt-2 leading-relaxed text-[#F5DFB5] drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)] ${
            compact ? 'text-[11px]' : 'text-xs'
          }`}
        >
          {visibleTextAr}
        </p>
      )}
    </div>
  );
}
