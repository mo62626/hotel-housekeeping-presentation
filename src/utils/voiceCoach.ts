export interface SpeechVoiceLike {
  name: string;
  lang: string;
  default?: boolean;
  localService?: boolean;
}

const MALE_VOICE_PATTERNS: RegExp[] = [
  /microsoft\s+(guy|christopher|andrew|brian|steffan|ryan|eric|roger|mark|david|george)/i,
  /google\s+uk\s+english\s+male/i,
  /\b(daniel|alex|arthur|oliver|fred|aaron|gordon|thomas|matthew|james|liam|noah|ethan|nathan)\b/i,
  /\bmale\b/i,
];

const FEMALE_VOICE_PATTERNS: RegExp[] = [
  /\b(female|samantha|victoria|karen|moira|tessa|fiona|kate|serena|susan|zira|hazel|aria|jenny|michelle|emma|ava|libby|sonia|clara|allison|monica)\b/i,
  /google\s+us\s+english$/i,
  /google\s+uk\s+english\s+female/i,
];

export function selectMaleAnnouncerVoice<T extends SpeechVoiceLike>(
  voices: readonly T[]
): T | undefined {
  if (!voices || voices.length === 0) return undefined;

  const englishVoices = voices.filter((v) => /^en([-_]|$)/i.test(v.lang));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  // 1. Strict priority match against known male announcer / natural male voices
  for (const pattern of MALE_VOICE_PATTERNS) {
    const match = pool.find(
      (v) => pattern.test(v.name) && !FEMALE_VOICE_PATTERNS.some((fp) => fp.test(v.name))
    );
    if (match) return match;
  }

  // 2. Any English voice that is NOT explicitly female
  const nonFemaleEnglish = pool.find(
    (v) => !FEMALE_VOICE_PATTERNS.some((fp) => fp.test(v.name))
  );
  if (nonFemaleEnglish) return nonFemaleEnglish;

  // 3. Fallback to first English voice
  return pool[0];
}

export function createAnnouncerUtterance(
  text: string,
  speechRate = 1
): SpeechSynthesisUtterance | null {
  if (typeof window === 'undefined' || !('SpeechSynthesisUtterance' in window)) {
    return null;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  const voices =
    typeof window !== 'undefined' && 'speechSynthesis' in window
      ? window.speechSynthesis.getVoices()
      : [];

  const chosenVoice = selectMaleAnnouncerVoice(voices);
  if (chosenVoice) {
    utterance.voice = chosenVoice;
    utterance.lang = chosenVoice.lang || 'en-US';
  } else {
    utterance.lang = 'en-US';
  }

  // Commercial / broadcast male presenter cadence: rich lower pitch + poised delivery
  utterance.pitch = 0.84;
  utterance.rate = speechRate < 1 ? 0.84 : 0.95;
  utterance.volume = 1;
  return utterance;
}
