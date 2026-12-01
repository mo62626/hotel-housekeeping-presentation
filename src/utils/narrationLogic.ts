import type { PresentationSlide, SlideHotspot } from '../data/slides';

export interface NarrationSegment {
  text: string;
  arabicText: string;
  words: string[];
  hotspot: SlideHotspot | null;
  startWordIndex: number;
  endWordIndex: number;
}

export interface NarrationPlan {
  fullText: string;
  words: string[];
  totalWords: number;
  segments: NarrationSegment[];
}

export interface NarrationFrameState {
  visibleText: string;
  visibleTextAr: string;
  activeHotspot: SlideHotspot | null;
  activeSegmentIndex: number;
  isComplete: boolean;
}

export interface DeckNarrationStats {
  totalWords: number;
  totalSeconds: number;
  perSlideSeconds: number[];
}

function splitWords(text: string): string[] {
  return text
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0);
}

export function buildNarrationPlan(slide: PresentationSlide): NarrationPlan {
  const rawSegments: Array<{
    text: string;
    arabicText: string;
    hotspot: SlideHotspot | null;
  }> = [
    {
      text: slide.coach.openingHook,
      arabicText: slide.coach.openingHookAr,
      hotspot: null,
    },
    {
      text: slide.coach.coreExplanation,
      arabicText: slide.coach.coreExplanationAr,
      hotspot: null,
    },
    ...slide.coach.hotspots.map((spot) => ({
      text: spot.englishPhrase,
      arabicText: spot.englishPhraseAr,
      hotspot: spot,
    })),
    {
      text: slide.coach.transitionLine,
      arabicText: slide.coach.transitionLineAr,
      hotspot: null,
    },
  ];

  const segments: NarrationSegment[] = [];
  const allWords: string[] = [];
  let cursor = 0;

  for (const item of rawSegments) {
    const words = splitWords(item.text);
    if (words.length === 0) continue;
    const startWordIndex = cursor;
    const endWordIndex = cursor + words.length - 1;
    segments.push({
      text: item.text.trim(),
      arabicText: item.arabicText.trim(),
      words,
      hotspot: item.hotspot,
      startWordIndex,
      endWordIndex,
    });
    allWords.push(...words);
    cursor += words.length;
  }

  return {
    fullText: segments.map((s) => s.text).join(' '),
    words: allWords,
    totalWords: allWords.length,
    segments,
  };
}

export function getNarrationStateAtWord(
  plan: NarrationPlan,
  wordCount: number
): NarrationFrameState {
  if (plan.totalWords === 0 || wordCount <= 0) {
    return {
      visibleText: '',
      visibleTextAr: '',
      activeHotspot: null,
      activeSegmentIndex: -1,
      isComplete: false,
    };
  }

  if (wordCount > plan.totalWords) {
    return {
      visibleText: '',
      visibleTextAr: '',
      activeHotspot: null,
      activeSegmentIndex: -1,
      isComplete: true,
    };
  }

  const currentIdx = Math.min(plan.totalWords - 1, wordCount - 1);
  let activeSegmentIndex = 0;
  let activeHotspot: SlideHotspot | null = null;

  for (let i = 0; i < plan.segments.length; i += 1) {
    const seg = plan.segments[i];
    if (currentIdx >= seg.startWordIndex && currentIdx <= seg.endWordIndex) {
      activeSegmentIndex = i;
      activeHotspot = seg.hotspot;
      break;
    }
  }

  const activeSegment = plan.segments[activeSegmentIndex];
  const localCount = currentIdx - activeSegment.startWordIndex + 1;
  const visibleText = activeSegment.words.slice(0, localCount).join(' ');

  return {
    visibleText,
    visibleTextAr: activeSegment.arabicText,
    activeHotspot,
    activeSegmentIndex,
    isComplete: false,
  };
}

export function estimateWordDelayMs(word: string, rate = 1): number {
  const safeRate = Math.max(0.5, Math.min(2, rate));
  // Calibrated for rich luxury-commercial baritone narrator cadence (~142 wpm)
  const base = 305 + Math.min(165, word.length * 16);
  const punctuationBonus = /[.!?]$/.test(word) ? 260 : /[,;:—]$/.test(word) ? 130 : 0;
  return Math.round((base + punctuationBonus) / safeRate);
}

export function estimatePlanDurationMs(plan: NarrationPlan, rate = 1): number {
  const wordMs = plan.words.reduce((sum, w) => sum + estimateWordDelayMs(w, rate), 0);
  return wordMs + 600;
}

export function calculateDeckNarrationStats(
  slides: PresentationSlide[],
  rate = 1
): DeckNarrationStats {
  let totalWords = 0;
  let totalMs = 0;
  const perSlideSeconds: number[] = [];

  for (const slide of slides) {
    const plan = buildNarrationPlan(slide);
    const ms = estimatePlanDurationMs(plan, rate);
    totalWords += plan.totalWords;
    totalMs += ms;
    perSlideSeconds.push(Math.round(ms / 1000));
  }

  return {
    totalWords,
    totalSeconds: Math.round(totalMs / 1000),
    perSlideSeconds,
  };
}

export interface VoiceCandidate {
  name: string;
  lang: string;
  localService?: boolean;
}

// Known female synthesizer voices penalized strictly so deep male commercial narration leads
const FEMALE_VOICE_PATTERNS = [
  'female',
  'woman',
  'aria',
  'jenny',
  'samantha',
  'victoria',
  'karen',
  'zira',
  'hazel',
  'susan',
  'libby',
  'sonia',
  'natasha',
  'fiona',
  'moira',
  'tessa',
  'allison',
  'ava',
  'kate',
  'serena',
  'veena',
  'lekha',
  'linda',
  'heather',
  'emily',
  'claire',
  'amy',
  'emma',
  'joanna',
  'salli',
  'kimberly',
  'kendra',
  'ivy',
  'nicole',
  'catherine',
  'google us english', // Google Chrome's default "Google US English" is female; prefer Male/Guy/Davis/UK Male first
  'salma',
  'hoda',
  'laila',
  'zeina',
  'mariam',
  'rana',
  'amira',
  'amina',
];

const MALE_COMMERCIAL_ENGLISH_PRIORITY = [
  'microsoft guy online',
  'microsoft davis',
  'microsoft andrew',
  'microsoft ryan',
  'microsoft christopher',
  'google uk english male',
  'microsoft eric',
  'microsoft george',
  'microsoft mark',
  'daniel',
  'arthur',
  'oliver',
  'alex',
  'aaron',
  'thomas',
  'fred',
  'ravi',
  'rishi',
  'male',
  'studio',
  'natural',
  'neural',
];

const MALE_ARABIC_PRIORITY = [
  'microsoft shakir',
  'microsoft hamed',
  'microsoft naayf',
  'tarik',
  'majed',
  'maged',
  'shakir',
  'hamed',
  'naayf',
  'male',
  'natural',
  'neural',
];

export function selectBroadcastVoice<T extends VoiceCandidate>(
  voices: T[],
  lang: 'en' | 'ar' = 'en'
): T | null {
  if (!voices || voices.length === 0) return null;
  const langRegex = lang === 'ar' ? /^ar([-_]|$)/i : /^en([-_]|$)/i;
  const filtered = voices.filter((v) => langRegex.test(v.lang));
  if (filtered.length === 0) return null;

  const priorities = lang === 'ar' ? MALE_ARABIC_PRIORITY : MALE_COMMERCIAL_ENGLISH_PRIORITY;
  let bestVoice = filtered[0];
  let bestScore = -10_000;

  for (const voice of filtered) {
    const lower = voice.name.toLowerCase();
    let score = lang === 'en'
      ? voice.lang.toLowerCase().startsWith('en-us') || voice.lang.toLowerCase().startsWith('en-gb')
        ? 25
        : 10
      : voice.lang.toLowerCase().startsWith('ar-eg') || voice.lang.toLowerCase().startsWith('ar-sa')
        ? 25
        : 15;

    if (voice.localService === true) {
      score += 35;
    }

    for (let i = 0; i < priorities.length; i += 1) {
      if (lower.includes(priorities[i])) {
        score += 140 - i * 4;
      }
    }

    // Strongly reject female voices so a warm authoritative male narrator is chosen
    if (FEMALE_VOICE_PATTERNS.some((pat) => lower.includes(pat))) {
      score -= 450;
    }

    if (lower.includes('compact') || lower.includes('espeak')) {
      score -= 80;
    }

    if (score > bestScore) {
      bestScore = score;
      bestVoice = voice;
    }
  }

  return bestVoice;
}
