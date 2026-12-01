import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  figureLabel?: string;
  caption?: string;
  captionAr?: string;
  showArabic?: boolean;
  className?: string;
  imgClassName?: string;
}

/**
 * Framed visual asset with graceful fallback, figure badge, and bilingual caption.
 */
export function SafeImage({
  src,
  alt,
  figureLabel,
  caption,
  captionAr,
  showArabic = true,
  className = '',
  imgClassName = 'h-56 sm:h-64',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure
      className={`overflow-hidden rounded-2xl border border-slate-900/10 bg-[#FAF9F6] shadow-sm dark:border-white/10 dark:bg-[#070B14] ${className}`}
    >
      <div className={`relative w-full overflow-hidden bg-slate-200 dark:bg-[#0B131E] ${imgClassName}`}>
        {!failed ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-emerald-500/10 to-sky-500/10 p-4 text-center">
            <ImageIcon className="h-8 w-8 text-emerald-600 dark:text-[#39FF14]" />
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">{alt}</span>
          </div>
        )}

        {figureLabel && (
          <span className="font-outfit absolute bottom-2.5 left-2.5 rounded-lg border border-emerald-500/40 bg-slate-950/80 px-2.5 py-1 text-[11px] font-bold text-[#39FF14] backdrop-blur-md">
            {figureLabel}
          </span>
        )}
      </div>

      {(caption || (showArabic && captionAr)) && (
        <figcaption className="space-y-1 border-t border-slate-900/10 px-3.5 py-2.5 dark:border-white/10">
          {caption && (
            <p className="text-[11.5px] sm:text-xs font-semibold text-slate-800 dark:text-slate-100 leading-snug">
              {caption}
            </p>
          )}
          {showArabic && captionAr && (
            <p
              dir="rtl"
              className="text-right text-[11.5px] sm:text-xs font-medium text-emerald-700 dark:text-emerald-300 leading-snug"
            >
              {captionAr}
            </p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
