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
    }, 1600);
    return () => window.clearTimeout(autoTimer);
  }, []);

  useEffect(() => {
    if (!exiting) return;
    const doneTimer = window.setTimeout(() => {
      onComplete();
    }, 500);
    return () => window.clearTimeout(doneTimer);
  }, [exiting, onComplete]);

  return (
    <div
      data-testid="opening-intro"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#060A10] px-6 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        exiting ? 'pointer-events-none scale-[1.03] opacity-0 blur-sm' : 'scale-100 opacity-100'
      }`}
    >
      {/* Subtle architectural lagoon & warm travertine ambient glow */}
      <div
        aria-hidden="true"
        className="animate-intro-halo pointer-events-none absolute h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.16)_0%,rgba(226,194,139,0.06)_42%,transparent_72%)] blur-2xl"
      />

      <div className="animate-intro-rise relative flex max-w-lg flex-col items-center text-center">
        <p className="text-sm font-medium tracking-[0.14em] text-[#F5DFB5]">
          10-Stage Visual Briefing
        </p>

        <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-slate-50 sm:text-6xl">
          Housekeeping Operations
        </h1>

        <div aria-hidden="true" className="my-5 h-px w-20 bg-gradient-to-r from-transparent via-teal-300/60 to-transparent" />

        <p className="text-sm text-slate-300 sm:text-base">
          Visual Presentation · Coastal Hospitality Standards
        </p>

        <button
          type="button"
          onClick={triggerExit}
          className="mt-8 inline-flex items-center gap-2 rounded-lg border border-teal-300/35 bg-teal-400/15 px-6 py-2.5 text-sm font-medium text-teal-100 transition-colors hover:bg-teal-400/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 whitespace-nowrap"
        >
          <span>Enter Deck</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
