import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface OpeningIntroProps {
  onComplete: () => void;
}

export function OpeningIntro({ onComplete }: OpeningIntroProps) {
  const [exiting, setExiting] = useState(false);

  const triggerExit = useCallback(() => {
    setExiting(true);
  }, []);

  useEffect(() => {
    const autoTimer = window.setTimeout(() => {
      setExiting(true);
    }, 900);
    return () => window.clearTimeout(autoTimer);
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 400);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete]);

  return (
    <div
      data-testid="opening-intro"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0A1A32]/95 via-[#0F2747]/95 to-[#0B1E38]/95 px-6 backdrop-blur-2xl transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'pointer-events-none scale-[1.03] opacity-0 blur-sm' : 'scale-100 opacity-100'
      }`}
    >
      <div className="spatial-horizon-grid pointer-events-none absolute inset-x-[-15%] bottom-[-10%] h-[55vh] opacity-70" />
      <div
        aria-hidden="true"
        className="animate-intro-halo pointer-events-none absolute h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(94,234,212,0.24)_0%,rgba(165,180,252,0.14)_44%,transparent_72%)] blur-2xl"
      />

      <div className="spatial-panel animate-intro-rise relative flex max-w-xl flex-col items-center rounded-3xl px-8 py-10 text-center sm:px-12 sm:py-12">
        <p className="text-sm font-medium tracking-[0.12em] text-[#F5DFB5]">
          Academic Presentation · 10 Operational Stages
        </p>

        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-slate-50 sm:text-6xl">
          Housekeeping Operations
        </h1>

        <div
          aria-hidden="true"
          className="my-5 h-px w-28 bg-gradient-to-r from-transparent via-teal-300/80 to-transparent"
        />

        <p className="text-sm text-slate-200 sm:text-base">
          95% Daily Cleanliness &amp; Efficiency · Standards, Shifts &amp; Evidence
        </p>

        <button
          type="button"
          onClick={triggerExit}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-teal-300 px-6 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_12px_32px_-8px_rgba(94,234,212,0.55)] transition-all hover:-translate-y-0.5 hover:bg-teal-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 whitespace-nowrap"
        >
          <span>Begin Presentation</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
