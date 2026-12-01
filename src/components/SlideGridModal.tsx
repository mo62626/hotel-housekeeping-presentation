import { X } from 'lucide-react';
import { PRESENTATION_DECK_SLIDES, RESEARCH_AXES } from '../data/presentationDeck';

interface SlideGridModalProps {
  isOpen: boolean;
  currentSlide: number;
  showArabic: boolean;
  onClose: () => void;
  onSelectSlide: (slideId: number) => void;
}

export function SlideGridModal({
  isOpen,
  currentSlide,
  showArabic,
  onClose,
  onSelectSlide,
}: SlideGridModalProps) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Slide index map"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[88vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-emerald-500/30 bg-white shadow-2xl dark:border-[#39FF14]/35 dark:bg-[#0F1625]">
        <div className="flex items-center justify-between border-b border-slate-900/10 px-6 py-4 dark:border-white/10">
          <div>
            <h2 className="text-base font-extrabold text-slate-900 dark:text-white">
              Presentation Slide Map · خريطة الشرائح (18 Slides)
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Select any slide across the 6 axes to jump immediately.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close slide grid"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/10"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="custom-scrollbar max-h-[calc(88vh-82px)] overflow-y-auto p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
            {PRESENTATION_DECK_SLIDES.map((slide) => {
              const axis = RESEARCH_AXES.find((a) => a.id === slide.axisId);
              const isActive = slide.id === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    onSelectSlide(slide.id);
                    onClose();
                  }}
                  className={`rounded-2xl border p-3.5 text-left transition-all ${
                    isActive
                      ? 'border-emerald-600 bg-emerald-500/10 ring-2 ring-[#39FF14] dark:bg-[#39FF14]/15'
                      : 'border-slate-200/90 bg-[#FAF9F6] hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#070B14]'
                  }`}
                >
                  <div className="flex items-center justify-between text-[11px] font-bold">
                    <span className="font-outfit text-emerald-700 dark:text-[#39FF14]">
                      Slide {String(slide.id).padStart(2, '0')}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {axis?.titleEn}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-extrabold text-slate-900 dark:text-white leading-snug">
                    {slide.titleEn}
                  </p>
                  {showArabic && (
                    <p
                      dir="rtl"
                      className="mt-1 text-right text-[11px] font-medium text-emerald-700 dark:text-emerald-300 leading-snug"
                    >
                      {slide.titleAr}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
