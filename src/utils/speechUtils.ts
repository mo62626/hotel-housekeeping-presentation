import { selectBroadcastVoice } from './narrationLogic';

let activeSpeechToken = 0;
let pendingSpeechTimer: number | null = null;

export function splitSpeechChunks(text: string): string[] {
  const cleaned = text.trim().replace(/\s+/g, ' ');
  if (!cleaned) return [];

  const sentences = cleaned.split(/(?<=[.!?])\s+/);
  const chunks: string[] = [];

  for (const sentence of sentences) {
    if (sentence.length <= 165) {
      chunks.push(sentence);
      continue;
    }
    // Further break extra-long sentences on clause boundaries for near-instant TTS start
    const parts = sentence.split(/(?<=[,;—:])\s+/);
    let buffer = '';
    for (const part of parts) {
      if (buffer && `${buffer} ${part}`.length > 155) {
        chunks.push(buffer);
        buffer = part;
      } else {
        buffer = buffer ? `${buffer} ${part}` : part;
      }
    }
    if (buffer) chunks.push(buffer);
  }

  return chunks;
}

export function stopInstantSpeech(): void {
  activeSpeechToken += 1;
  if (pendingSpeechTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(pendingSpeechTimer);
    pendingSpeechTimer = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
  }
}

export interface InstantSpeechOptions {
  rate?: number;
  pitch?: number;
  voices?: SpeechSynthesisVoice[];
  onStart?: () => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakInstantText(
  text: string,
  options: InstantSpeechOptions = {}
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options.onError?.();
    return;
  }

  const chunks = splitSpeechChunks(text);
  if (chunks.length === 0) {
    options.onEnd?.();
    return;
  }

  const synth = window.speechSynthesis;
  const hadActiveSpeech = synth.speaking || synth.pending;

  activeSpeechToken += 1;
  const myToken = activeSpeechToken;

  if (pendingSpeechTimer !== null) {
    window.clearTimeout(pendingSpeechTimer);
    pendingSpeechTimer = null;
  }

  if (hadActiveSpeech) {
    synth.cancel();
  }
  if (synth.paused) {
    synth.resume();
  }

  const availableVoices =
    options.voices && options.voices.length > 0 ? options.voices : synth.getVoices();
  const preferredVoice = selectBroadcastVoice(availableVoices);
  const clampedRate = Math.min(1.35, Math.max(0.65, (options.rate ?? 1) * 1.03));
  const pitch = options.pitch ?? 0.94;

  const speakChunkAt = (chunkIdx: number) => {
    if (myToken !== activeSpeechToken) return;
    if (chunkIdx >= chunks.length) {
      options.onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks[chunkIdx]);
    utterance.lang = 'en-US';
    utterance.pitch = pitch;
    utterance.rate = clampedRate;
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    if (chunkIdx === 0) {
      utterance.onstart = () => {
        if (myToken === activeSpeechToken) options.onStart?.();
      };
    }
    utterance.onend = () => {
      if (myToken !== activeSpeechToken) return;
      speakChunkAt(chunkIdx + 1);
    };
    utterance.onerror = () => {
      if (myToken !== activeSpeechToken) return;
      options.onError?.();
    };

    synth.speak(utterance);
  };

  if (hadActiveSpeech) {
    // Brief yield after cancel() prevents Chromium from dropping or stalling the next speak() call
    pendingSpeechTimer = window.setTimeout(() => {
      pendingSpeechTimer = null;
      speakChunkAt(0);
    }, 35);
  } else {
    speakChunkAt(0);
  }
}
