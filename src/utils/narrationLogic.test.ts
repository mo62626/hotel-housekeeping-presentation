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
    assert.ok(plan.totalWords > 85);
    assert.ok(plan.segments.every((seg) => seg.arabicText.length > 8));
  }
});

test('guided deck narration keeps every slide concise and balanced without long intro filler', () => {
  const stats = calculateDeckNarrationStats(PRESENTATION_SLIDES, 1);
  assert.ok(
    stats.totalSeconds >= 420 && stats.totalSeconds <= 660,
    `Expected totalSeconds between 420s and 660s, got ${stats.totalSeconds}s`
  );

  for (let i = 0; i < stats.perSlideSeconds.length; i += 1) {
    const sec = stats.perSlideSeconds[i];
    assert.ok(sec >= 38 && sec <= 75, `Slide ${i + 1} duration ${sec}s out of 38s–75s balance`);
  }
});

test('selectBroadcastVoice strictly chooses authoritative Male commercial voices over female synthesizer voices', () => {
  const pickedEn = selectBroadcastVoice([
    { name: 'eSpeak English', lang: 'en-GB' },
    { name: 'Google US English', lang: 'en-US' },
    { name: 'Samantha Compact', lang: 'en-US' },
    { name: 'Microsoft Guy Online (Natural)', lang: 'en-US' },
    { name: 'French Voice', lang: 'fr-FR' },
  ]);
  assert.equal(pickedEn?.name, 'Microsoft Guy Online (Natural)');

  const pickedUkMale = selectBroadcastVoice([
    { name: 'Google US English', lang: 'en-US' },
    { name: 'Daniel', lang: 'en-GB' },
  ]);
  assert.equal(pickedUkMale?.name, 'Daniel');

  const pickedArMale = selectBroadcastVoice(
    [
      { name: 'Microsoft Salma Online', lang: 'ar-EG' },
      { name: 'Microsoft Shakir Online (Natural)', lang: 'ar-EG' },
    ],
    'ar'
  );
  assert.equal(pickedArMale?.name, 'Microsoft Shakir Online (Natural)');

  assert.equal(selectBroadcastVoice([{ name: 'Arabic', lang: 'ar-EG' }], 'en'), null);
});

test('getNarrationStateAtWord reveals words per segment, activates hotspot, and clears when complete', () => {
  const plan = buildNarrationPlan(PRESENTATION_SLIDES[0]);

  const idle = getNarrationStateAtWord(plan, 0);
  assert.equal(idle.visibleText, '');
  assert.equal(idle.visibleTextAr, '');
  assert.equal(idle.activeHotspot, null);
  assert.equal(idle.isComplete, false);

  // Mid-opening segment (first 3 words)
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
