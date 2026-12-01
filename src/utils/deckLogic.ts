import type { PresentationSlide, SlideMediaKind } from '../data/slides';

export type MediaFilter = 'all' | SlideMediaKind;
export type TransitionStyle = 'dissolve' | 'dolly' | 'iris';

export function clampSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (index < 0) return 0;
  if (index >= total) return total - 1;
  return index;
}

export function getNextSlideIndex(currentIndex: number, total: number, wrap = false): number {
  if (total <= 0) return 0;
  if (currentIndex + 1 >= total) {
    return wrap ? 0 : total - 1;
  }
  return currentIndex + 1;
}

export function getPrevSlideIndex(currentIndex: number, total: number, wrap = false): number {
  if (total <= 0) return 0;
  if (currentIndex - 1 < 0) {
    return wrap ? total - 1 : 0;
  }
  return currentIndex - 1;
}

export function filterSlidesByMedia(
  slides: PresentationSlide[],
  filter: MediaFilter
): PresentationSlide[] {
  if (filter === 'all') return slides;
  return slides.filter((slide) => slide.kind === filter);
}

export function formatTimeSeconds(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function formatSlideCounter(index: number, total: number): string {
  const safeTotal = Math.max(0, total);
  const displayIndex = safeTotal === 0 ? 0 : clampSlideIndex(index, safeTotal) + 1;
  return `${String(displayIndex).padStart(2, '0')} / ${String(safeTotal).padStart(2, '0')}`;
}

export function calculateDeckCounts(slides: PresentationSlide[]): {
  total: number;
  videos: number;
  images: number;
} {
  let videos = 0;
  let images = 0;
  for (const slide of slides) {
    if (slide.kind === 'video') videos += 1;
    else images += 1;
  }
  return {
    total: slides.length,
    videos,
    images,
  };
}

export function getTransitionAnimationClass(
  style: TransitionStyle,
  direction: number
): string {
  if (style === 'iris') return 'animate-slide-iris';
  if (style === 'dolly') {
    return direction >= 0 ? 'animate-slide-dolly-next' : 'animate-slide-dolly-prev';
  }
  return 'animate-slide-dissolve';
}

export function buildFullSlideSpeech(slide: PresentationSlide): string {
  const { openingHook, coreExplanation, hotspots, transitionLine } = slide.coach;
  const hotspotSpeech = hotspots.map((spot) => spot.englishPhrase).join(' ');
  return `${openingHook} ${coreExplanation} ${hotspotSpeech} ${transitionLine}`.trim();
}
