import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESENTATION_SLIDES } from '../data/slides';
import {
  buildNarrationPlan,
  calculateDeckNarrationStats,
  estimateWordDelayMs,
  getNarrationStateAtWord,
  selectBroadcastVoice,
} from './narrationLogic';

test('buildNarrationPlan builds opening, core explanation, 3 hotspot segments, and transition for every slide', () => {
  for (const slide of PRESENTATION_SLIDES) {
    const plan = buildNarrationPlan(slide);
    assert.equal(plan.segments.length, 6);
    assert.equal(plan.segments[0].hotspot, null);
    assert.equal(plan.segments[1].hotspot, null);
    assert.equal(plan.segments[2].hotspot?.id, 1);
    assert.equal(plan.segments[3].hotspot?.id, 2);
    assert.equal(plan.segments[4].hotspot?.id, 3);
    assert.equal(plan.segments[5].hotspot, null);
    assert.ok(plan.totalWords > 90);
    assert.ok(plan.segments.every((seg) => seg.arabicText.length > 8));
  }
});

test('full 10-slide broadcast narration completes strictly within 10 minutes (540s–600s) with balanced slide pacing', () => {
  const stats = calculateDeckNarrationStats(PRESENTATION_SLIDES, 1);
  assert.ok(stats.totalSeconds <= 600, `Expected <= 600s (10 min), got ${stats.totalSeconds}s`);
  assert.ok(stats.totalSeconds >= 540, `Expected >= 540s (9 min), got ${stats.totalSeconds}s`);

  for (let i = 0; i < stats.perSlideSeconds.length; i += 1) {
    const sec = stats.perSlideSeconds[i];
    assert.ok(sec >= 48 && sec <= 65, `Slide ${i + 1} duration ${sec}s out of 48s–65s balance`);
  }
});

test('selectBroadcastVoice prioritizes natural studio US English broadcast voices over generic or compact voices', () => {
  const picked = selectBroadcastVoice([
    { name: 'eSpeak English', lang: 'en-GB' },
    { name: 'Samantha Compact', lang: 'en-US' },
    { name: 'Google US English', lang: 'en-US' },
    { name: 'French Voice', lang: 'fr-FR' },
  ]);
  assert.equal(picked?.name, 'Google US English');

  assert.equal(selectBroadcastVoice([{ name: 'Arabic', lang: 'ar-EG' }]), null);
});

test('getNarrationStateAtWord reveals words per segment, activates hotspot, and clears when complete', () => {
  const plan = buildNarrationPlan(PRESENTATION_SLIDES[0]);

  const idle = getNarrationStateAtWord(plan, 0);
  assert.equal(idle.visibleText, '');
  assert.equal(idle.visibleTextAr, '');
  assert.equal(idle.activeHotspot, null);
  assert.equal(idle.isComplete, false);

  // Mid-opening hook (first 3 words)
  const opening = getNarrationStateAtWord(plan, 3);
  assert.equal(opening.visibleText, plan.segments[0].words.slice(0, 3).join(' '));
  assert.equal(opening.visibleTextAr, plan.segments[0].arabicText);
  assert.equal(opening.activeHotspot, null);

  // Core explanation segment
  const coreWordIndex = plan.segments[1].startWordIndex + 2;
  const coreState = getNarrationStateAtWord(plan, coreWordIndex);
  assert.equal(coreState.activeSegmentIndex, 1);
  assert.equal(coreState.activeHotspot, null);
  assert.equal(coreState.visibleTextAr, plan.segments[1].arabicText);

  // Hotspot 1 segment
  const hotspotOneStart = plan.segments[2].startWordIndex + 1;
  const h1 = getNarrationStateAtWord(plan, hotspotOneStart);
  assert.equal(h1.activeHotspot?.id, 1);
  assert.equal(h1.visibleText, plan.segments[2].words[0]);
  assert.equal(h1.visibleTextAr, plan.segments[2].arabicText);

  // Past end -> auto-cleared text and no focus blur
  const finished = getNarrationStateAtWord(plan, plan.totalWords + 1);
  assert.equal(finished.visibleText, '');
  assert.equal(finished.visibleTextAr, '');
  assert.equal(finished.activeHotspot, null);
  assert.equal(finished.isComplete, true);
});

test('estimateWordDelayMs scales by punctuation and playback rate', () => {
  const plain = estimateWordDelayMs('clean', 1);
  const comma = estimateWordDelayMs('clean,', 1);
  const period = estimateWordDelayMs('clean.', 1);
  const slower = estimateWordDelayMs('clean', 0.85);

  assert.ok(comma > plain);
  assert.ok(period > comma);
  assert.ok(slower > plain);
});
