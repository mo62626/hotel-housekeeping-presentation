import { useEffect, useState } from 'react';
import { Film, Image as ImageIcon, X } from 'lucide-react';
import type { PresentationSlide } from '../data/slides';
import { calculateDeckCounts, filterSlidesByMedia, type MediaFilter } from '../utils/deckLogic';

interface OverviewModalProps {
  isOpen: boolean;
  slides: PresentationSlide[];
  currentIndex: number;
  initialFilter?: MediaFilter;
  onSelectSlide: (index: number) => void;
  onClose: () => void;
}

export function OverviewModal({
  isOpen,
  slides,
  currentIndex,
  initialFilter = 'all',
  onSelectSlide,
  onClose,
}: OverviewModalProps) {
  const [filter, setFilter] = useState<MediaFilter>(initialFilter);

  useEffect(() => {
    setFilter(initialFilter);
  }, [initialFilter, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const counts = calculateDeckCounts(slides);
  const visibleSlides = filterSlidesByMedia(slides, filter);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="10-Slide Housekeeping Operations Storyboard"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#04070C]/90 p-4 backdrop-blur-md sm:p-8"
    >
      <div className="flex max-h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B111A] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.85)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-5">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-white">
              All 10 Housekeeping Operations Slides
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {counts.total} slides · {counts.videos} real 1080p video reels · {counts.images} 4K zero-text photos
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg border border-white/10 bg-[#060A10] p-1">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === 'all'
                    ? 'bg-teal-400/20 text-teal-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                All ({counts.total})
              </button>
              <button
                type="button"
                onClick={() => setFilter('video')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === 'video'
                    ? 'bg-teal-400/20 text-teal-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Short Videos ({counts.videos})
              </button>
              <button
                type="button"
                onClick={() => setFilter('image')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  filter === 'image'
                    ? 'bg-teal-400/20 text-teal-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                4K Photos ({counts.images})
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close overview"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-teal-300"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleSlides.map((slide) => {
            const actualIndex = slides.findIndex((s) => s.id === slide.id);
            const isActive = actualIndex === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => {
                  onSelectSlide(actualIndex);
                  onClose();
                }}
                className={`group flex flex-col overflow-hidden rounded-xl border text-left transition-all focus-visible:outline-2 focus-visible:outline-teal-300 ${
                  isActive
                    ? 'border-teal-300/70 bg-teal-400/10'
                    : 'border-white/10 bg-[#070B12] hover:border-white/25'
                }`}
              >
                <div className="relative aspect-video w-full overflow-hidden bg-[#060A10]">
                  <img
                    src={slide.imageSrc}
                    alt={slide.imageAlt}
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-col gap-1 p-4">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="font-mono-tabular font-medium text-[#E2C28B]">
                      Slide {slide.indexLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {slide.kind === 'video' ? (
                        <>
                          <Film className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
                          <span>Video · {slide.durationSec}s</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                          <span>4K Photo</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="truncate text-sm font-medium text-slate-100">
                    {slide.coach.topic}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
