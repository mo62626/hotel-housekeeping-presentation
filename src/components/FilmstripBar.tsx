import { Film } from 'lucide-react';
import type { PresentationSlide } from '../data/slides';

interface FilmstripBarProps {
  slides: PresentationSlide[];
  currentIndex: number;
  onSelectSlide: (index: number) => void;
}

export function FilmstripBar({ slides, currentIndex, onSelectSlide }: FilmstripBarProps) {
  return (
    <nav
      aria-label="10-slide filmstrip navigation"
      className="filmstrip-scroll flex w-full items-center gap-2.5 overflow-x-auto pb-1.5 pt-1"
    >
      {slides.map((slide, idx) => {
        const isActive = idx === currentIndex;
        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelectSlide(idx)}
            aria-label={`Select slide ${slide.indexLabel}: ${slide.coach.topic}`}
            aria-current={isActive ? 'true' : undefined}
            className={`spatial-float-card group relative aspect-video w-28 shrink-0 overflow-hidden rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-teal-300 sm:w-32 lg:flex-1 ${
              isActive
                ? 'ring-2 ring-teal-300/90 shadow-[0_14px_28px_-10px_rgba(45,212,191,0.55)]'
                : 'opacity-65 ring-1 ring-white/12 hover:opacity-100 hover:ring-white/35'
            }`}
          >
            <img
              src={slide.imageSrc}
              alt={slide.imageAlt}
              referrerPolicy="no-referrer"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#060A10]/85 via-transparent to-transparent"
            />
            <div className="absolute inset-x-2 bottom-1.5 flex items-center justify-between text-[11px] font-medium">
              <span
                className={`font-mono-tabular ${
                  isActive ? 'text-teal-200' : 'text-slate-200'
                }`}
              >
                {slide.indexLabel}
              </span>
              {slide.kind === 'video' && (
                <Film className="h-3 w-3 text-[#E2C28B]" aria-hidden="true" />
              )}
            </div>
            {isActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-teal-300 to-[#E2C28B]"
              />
            )}
          </button>
        );
      })}
    </nav>
  );
}
