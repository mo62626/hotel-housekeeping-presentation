import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { PresentationSlide, SlideHotspot } from '../data/slides';
import {
  buildNarrationPlan,
  estimatePlanDurationMs,
  estimateWordDelayMs,
  getNarrationStateAtWord,
  selectBroadcastVoice,
} from '../utils/narrationLogic';

export interface SlideNarrationState {
  isNarrating: boolean;
  visibleText: string;
  visibleTextAr: string;
  activeHotspot: SlideHotspot | null;
  elapsedSec: number;
  totalSec: number;
  startNarration: () => void;
  stopNarration: () => void;
  toggleNarration: () => void;
}

export function useSlideNarration(
  slide: PresentationSlide,
  rate = 1,
  options?: {
    onNarrationComplete?: () => void;
    autoStartSignal?: number;
  }
): SlideNarrationState {
  const plan = useMemo(() => buildNarrationPlan(slide), [slide]);
  const totalSec = useMemo(
    () => Math.round(estimatePlanDurationMs(plan, rate) / 1000),
    [plan, rate]
  );

  const [isNarrating, setIsNarrating] = useState(false);
  const [wordCount, setWordCount] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const timerRef = useRef<number | null>(null);
  const speakDelayRef = useRef<number | null>(null);
  const clockIntervalRef = useRef<number | null>(null);
  const startedAtRef = useRef<number>(0);
  const boundarySeenRef = useRef(false);
  const wordCountRef = useRef(0);
  const sessionTokenRef = useRef(0);
  const onCompleteRef = useRef(options?.onNarrationComplete);
  onCompleteRef.current = options?.onNarrationComplete;

  // Preload SpeechSynthesis voices on mount so first button click has zero lookup delay
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const syncVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoices(list);
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, []);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (speakDelayRef.current !== null) {
      window.clearTimeout(speakDelayRef.current);
      speakDelayRef.current = null;
    }
    if (clockIntervalRef.current !== null) {
      window.clearInterval(clockIntervalRef.current);
      clockIntervalRef.current = null;
    }
  }, []);

  const stopNarration = useCallback(() => {
    sessionTokenRef.current += 1;
    clearTimers();
    boundarySeenRef.current = false;
    wordCountRef.current = 0;
    setIsNarrating(false);
    setWordCount(0);
    setElapsedSec(0);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const synth = window.speechSynthesis;
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
    }
  }, [clearTimers]);

  // Stop & clear cleanly whenever slide changes
  useEffect(() => {
    stopNarration();
    return () => {
      sessionTokenRef.current += 1;
      clearTimers();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending) {
          synth.cancel();
        }
      }
    };
  }, [slide.id, stopNarration, clearTimers]);

  const finishAndNotify = useCallback(() => {
    stopNarration();
    onCompleteRef.current?.();
  }, [stopNarration]);

  const scheduleNextWord = useCallback(
    (nextWordIndex: number, activeToken: number) => {
      if (sessionTokenRef.current !== activeToken) return;
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (nextWordIndex > plan.totalWords) {
        timerRef.current = window.setTimeout(() => {
          if (sessionTokenRef.current === activeToken) {
            finishAndNotify();
          }
        }, 650);
        return;
      }

      const word = plan.words[nextWordIndex - 1] ?? '';
      const delay = estimateWordDelayMs(word, rate);
      timerRef.current = window.setTimeout(() => {
        if (sessionTokenRef.current !== activeToken || boundarySeenRef.current) return;
        wordCountRef.current = nextWordIndex;
        setWordCount(nextWordIndex);
        scheduleNextWord(nextWordIndex + 1, activeToken);
      }, delay);
    },
    [plan, rate, finishAndNotify]
  );

  const startNarration = useCallback(() => {
    if (plan.totalWords === 0) return;

    const synth =
      typeof window !== 'undefined' && 'speechSynthesis' in window
        ? window.speechSynthesis
        : null;
    const hadActiveAudio = Boolean(synth && (synth.speaking || synth.pending));

    // Reset visuals immediately with zero audio cancel lag when nothing was speaking
    clearTimers();
    sessionTokenRef.current += 1;
    const myToken = sessionTokenRef.current;

    boundarySeenRef.current = false;
    wordCountRef.current = 1;
    setIsNarrating(true);
    setWordCount(1);
    setElapsedSec(0);
    startedAtRef.current = Date.now();

    clockIntervalRef.current = window.setInterval(() => {
      const sec = Math.min(totalSec, Math.floor((Date.now() - startedAtRef.current) / 1000));
      setElapsedSec(sec);
    }, 500);

    if (synth) {
      if (hadActiveAudio) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }

      const availableVoices = voices.length > 0 ? voices : synth.getVoices();
      const broadcastVoice = selectBroadcastVoice(availableVoices, 'en');
      const clampedRate = Math.min(1.28, Math.max(0.65, rate * 0.94));

      // Speak short individual segments sequentially so the first phrase begins almost instantly (<100ms)
      const speakSegmentAt = (segIdx: number) => {
        if (sessionTokenRef.current !== myToken) return;
        if (segIdx >= plan.segments.length) {
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          wordCountRef.current = plan.totalWords;
          setWordCount(plan.totalWords);
          timerRef.current = window.setTimeout(() => {
            if (sessionTokenRef.current === myToken) {
              finishAndNotify();
            }
          }, 550);
          return;
        }

        const seg = plan.segments[segIdx];
        const segStartWord = seg.startWordIndex + 1;
        if (wordCountRef.current < segStartWord) {
          wordCountRef.current = segStartWord;
          setWordCount(segStartWord);
        }

        const segOffsets: number[] = [];
        let scanPos = 0;
        for (const w of seg.words) {
          const found = seg.text.indexOf(w, scanPos);
          const pos = found >= 0 ? found : scanPos;
          segOffsets.push(pos);
          scanPos = pos + w.length;
        }

        const utterance = new SpeechSynthesisUtterance(seg.text);
        utterance.lang = 'en-US';
        utterance.pitch = 0.85;
        utterance.rate = clampedRate;
        if (broadcastVoice) {
          utterance.voice = broadcastVoice;
        }

        utterance.onboundary = (event) => {
          if (sessionTokenRef.current !== myToken) return;
          if (event.name && event.name !== 'word') return;
          boundarySeenRef.current = true;
          if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current);
            timerRef.current = null;
          }
          let localWord = 1;
          for (let i = 0; i < segOffsets.length; i += 1) {
            if (segOffsets[i] <= event.charIndex) {
              localWord = i + 1;
            } else {
              break;
            }
          }
          const globalCount = Math.min(plan.totalWords, seg.startWordIndex + localWord);
          wordCountRef.current = globalCount;
          setWordCount(globalCount);
        };

        utterance.onend = () => {
          if (sessionTokenRef.current !== myToken) return;
          speakSegmentAt(segIdx + 1);
        };

        utterance.onerror = () => {
          // Keep deterministic word pacer running if speech synthesizer isn't available
        };

        try {
          synth.speak(utterance);
        } catch {
          // Fallback pacer continues cleanly
        }
      };

      if (hadActiveAudio) {
        speakDelayRef.current = window.setTimeout(() => {
          speakDelayRef.current = null;
          speakSegmentAt(0);
        }, 30);
      } else {
        speakSegmentAt(0);
      }
    }

    scheduleNextWord(2, myToken);
  }, [plan, rate, totalSec, voices, clearTimers, scheduleNextWord, finishAndNotify]);

  // Auto-start narration when Guided Deck advances to a new slide
  const lastAutoSignalRef = useRef<number>(0);
  useEffect(() => {
    const signal = options?.autoStartSignal ?? 0;
    if (signal > 0 && signal !== lastAutoSignalRef.current) {
      lastAutoSignalRef.current = signal;
      const t = window.setTimeout(() => {
        startNarration();
      }, 80);
      return () => window.clearTimeout(t);
    }
  }, [options?.autoStartSignal, startNarration]);

  const toggleNarration = useCallback(() => {
    if (isNarrating) stopNarration();
    else startNarration();
  }, [isNarrating, startNarration, stopNarration]);

  const frameState = useMemo(
    () =>
      isNarrating
        ? getNarrationStateAtWord(plan, wordCount)
        : {
            visibleText: '',
            visibleTextAr: '',
            activeHotspot: null,
            activeSegmentIndex: -1,
            isComplete: false,
          },
    [isNarrating, plan, wordCount]
  );

  return {
    isNarrating,
    visibleText: frameState.visibleText,
    visibleTextAr: frameState.visibleTextAr,
    activeHotspot: frameState.activeHotspot,
    elapsedSec,
    totalSec,
    startNarration,
    stopNarration,
    toggleNarration,
  };
}
