import { ArrowUpRight, BookMarked } from 'lucide-react';
import { BIDIRECTIONAL_REFERENCES } from '../../data/presentationDeck';

interface ReferencesSlideProps {
  showArabic: boolean;
  highlightedRefNum: number | null;
  onJumpToTarget: (slideId: number, highlightId: string) => void;
}

export function ReferencesSlide({
  showArabic,
  highlightedRefNum,
  onJumpToTarget,
}: ReferencesSlideProps) {
  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2" data-testid="references-slide">
      {BIDIRECTIONAL_REFERENCES.map((ref) => {
        const isHighlighted = highlightedRefNum === ref.number;
        return (
          <div
            key={ref.number}
            data-ref-num={ref.number}
            className={`rounded-2xl border p-4 transition-all ${
              isHighlighted
                ? 'border-[#E2C28B] bg-[#E2C28B]/10 ring-2 ring-[#E2C28B] shadow-[0_0_24px_rgba(212,168,83,0.34)] dark:bg-[#E2C28B]/12'
                : 'border-slate-200/90 bg-[#FAF9F6] dark:border-white/10 dark:bg-[#070B14]'
            }`}
          >
            <div className="flex items-start gap-3">
              <span className="font-outfit flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-600 text-xs font-extrabold text-white">
                {ref.number}
              </span>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-bold text-sky-700 dark:text-sky-300">
                  <BookMarked className="h-3 w-3" />
                  <span>{ref.categoryEn}</span>
                  {showArabic && <span dir="rtl">· {ref.categoryAr}</span>}
                </div>
                <p className="mt-1 text-xs font-bold leading-snug text-slate-900 dark:text-white">
                  {ref.citationEn}
                </p>
                {showArabic && (
                  <p
                    dir="rtl"
                    className="mt-1 text-right text-[11.5px] font-medium leading-relaxed text-slate-600 dark:text-slate-300"
                  >
                    {ref.citationAr}
                  </p>
                )}

                {/* Bidirectional Back-Link Chips */}
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {ref.backLinks.map((link) => (
                    <button
                      key={`${ref.number}-${link.slideId}-${link.highlightId}`}
                      type="button"
                      onClick={() => onJumpToTarget(link.slideId, link.highlightId)}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-600/30 bg-white px-2.5 py-1 text-[11px] font-bold text-emerald-700 transition-all hover:border-[#39FF14] hover:bg-emerald-500/15 dark:border-white/15 dark:bg-[#0B131E] dark:text-[#39FF14]"
                    >
                      <span>{link.labelEn}</span>
                      {showArabic && <span className="opacity-85">({link.labelAr})</span>}
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
