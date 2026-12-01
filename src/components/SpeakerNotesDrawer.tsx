import { useEffect, useState } from 'react';
import { Clock, StickyNote, Volume2, VolumeX, X } from 'lucide-react';
import type { DeckSlide } from '../data/presentationDeck';

interface SpeakerNotesDrawerProps {
  isOpen: boolean;
  slide: DeckSlide;
  showArabic: boolean;
  onClose: () => void;
}

export function SpeakerNotesDrawer({
  isOpen,
  slide,
  showArabic,
  onClose,
}: SpeakerNotesDrawerProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }, [slide.id, isOpen]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  if (!isOpen) return null;

  const handleToggleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(slide.speakerNotesEn);
    u.lang = 'en-US';
    u.rate = 0.96;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <aside
      data-testid="speaker-notes-drawer"
      aria-label="Speaker Notes"
      className="no-print fixed right-4 bottom-16 z-40 w-[min(92vw,420px)] rounded-2xl border border-emerald-500/35 bg-white/95 p-4 shadow-2xl backdrop-blur-md dark:border-[#39FF14]/40 dark:bg-[#0B131E]/95"
    >
      <div className="flex items-center justify-between gap-2 border-b border-slate-900/10 pb-2 dark:border-white/10">
        <div className="flex items-center gap-2">
          <StickyNote className="h-4 w-4 text-emerald-600 dark:text-[#39FF14]" />
          <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
            Speaker Script · Slide {String(slide.id).padStart(2, '0')}
          </h3>
        </div>

        <div className="flex items-center gap-1.5">
          <span className="font-outfit inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700 dark:text-[#39FF14]">
            <Clock className="h-3 w-3" />
            <span>{slide.suggestedSec}s</span>
          </span>

          <button
            type="button"
            onClick={handleToggleSpeak}
            aria-label={speaking ? 'Stop voice narration' : 'Speak slide notes'}
            className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10.5px] font-bold transition-colors ${
              speaking
                ? 'bg-red-600 text-white'
                : 'bg-emerald-600 text-white hover:bg-emerald-500'
            }`}
          >
            {speaking ? <VolumeX className="h-3 w-3" /> : <Volume2 className="h-3 w-3" />}
            <span>{speaking ? 'Stop' : 'Speak'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close speaker notes"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mt-2.5 space-y-2 text-xs leading-relaxed">
        <p className="font-medium text-slate-800 dark:text-slate-100">
          {slide.speakerNotesEn}
        </p>
        {showArabic && (
          <p
            dir="rtl"
            className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-2.5 text-right text-[11.5px] font-medium text-emerald-800 dark:text-emerald-200"
          >
            {slide.speakerNotesAr}
          </p>
        )}
      </div>
    </aside>
  );
}
