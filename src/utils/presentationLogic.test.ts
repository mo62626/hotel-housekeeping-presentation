import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parseDeckUrlParams,
  clampPresentationSlide,
  evaluateSimulatorMetrics,
  calculateRadarPolygonPoints,
  gradePresentationQuiz,
  formatDockTimer,
  TOTAL_PRESENTATION_SLIDES,
} from './presentationLogic';
import {
  PRESENTATION_DECK_SLIDES,
  RESEARCH_AXES,
  BIDIRECTIONAL_REFERENCES,
  INITIAL_SIMULATOR_AXES,
  SIMULATOR_PRESETS,
  GLOSSARY_ENTRIES,
  PRESENTATION_QUIZ_QUESTIONS,
  RESEARCH_COVER_DATA,
} from '../data/presentationDeck';

test('presentation deck has strictly 18 slides grouped cleanly across 6 research axes and zero hotel brand names', () => {
  assert.equal(PRESENTATION_DECK_SLIDES.length, 18);
  assert.equal(RESEARCH_AXES.length, 6);
  assert.equal(TOTAL_PRESENTATION_SLIDES, 18);

  const ids = PRESENTATION_DECK_SLIDES.map((s) => s.id);
  assert.deepEqual(ids, Array.from({ length: 18 }, (_, i) => i + 1));

  // Verify zero AquaSuite hotel brand leakage across English & Arabic deck copy
  const serialized = JSON.stringify({
    RESEARCH_COVER_DATA,
    RESEARCH_AXES,
    PRESENTATION_DECK_SLIDES,
    BIDIRECTIONAL_REFERENCES,
    GLOSSARY_ENTRIES,
    PRESENTATION_QUIZ_QUESTIONS,
  });
  assert.ok(!/aquasuite/i.test(serialized));
});

test('parseDeckUrlParams handles ?autostart=1&slide=N cleanly', () => {
  assert.deepEqual(parseDeckUrlParams(''), { autostart: false, initialSlide: 0 });
  assert.deepEqual(parseDeckUrlParams('?autostart=1'), { autostart: true, initialSlide: 1 });
  assert.deepEqual(parseDeckUrlParams('?autostart=1&slide=13'), { autostart: true, initialSlide: 13 });
  assert.deepEqual(parseDeckUrlParams('?slide=99'), { autostart: false, initialSlide: 18 });
  assert.equal(clampPresentationSlide(-5), 0);
  assert.equal(clampPresentationSlide(25), 18);
});

test('evaluateSimulatorMetrics detects optimal vs crisis states and calculates 5-axis SVG radar polygon', () => {
  const optimal = evaluateSimulatorMetrics(INITIAL_SIMULATOR_AXES);
  assert.equal(optimal.statusLevel, 'optimal');
  assert.ok(optimal.overallScore >= 95);

  const crunchPreset = SIMULATOR_PRESETS.find((p) => p.id === 'rush-gap')!;
  const crisisAxes = INITIAL_SIMULATOR_AXES.map((a) => ({
    ...a,
    value: crunchPreset.values[a.id] ?? a.value,
  }));
  const crisis = evaluateSimulatorMetrics(crisisAxes);
  assert.equal(crisis.statusLevel, 'critical');
  assert.equal(crisis.weakestAxis.id, 'turnaround');
  assert.ok(crisis.gapToTarget < 0);

  const poly = calculateRadarPolygonPoints([100, 100, 100, 100, 100], 150, 150, 100);
  const pts = poly.split(' ');
  assert.equal(pts.length, 5);
  assert.equal(pts[0], '150.0,50.0');
});

test('bidirectional references map strictly back to valid slides and target highlight IDs', () => {
  const slideMap = new Map(PRESENTATION_DECK_SLIDES.map((s) => [s.id, s]));

  for (const ref of BIDIRECTIONAL_REFERENCES) {
    assert.ok(ref.backLinks.length >= 1);
    for (const link of ref.backLinks) {
      const targetSlide = slideMap.get(link.slideId);
      assert.ok(targetSlide, `Missing slide ${link.slideId} for ref ${ref.number}`);
      const cardIds = (targetSlide.cards ?? []).map((c) => c.highlightId);
      const rowIds = (targetSlide.comparison?.rows ?? []).map((r) => r.highlightId);
      assert.ok(
        [...cardIds, ...rowIds].includes(link.highlightId),
        `Target highlightId ${link.highlightId} missing in Slide ${link.slideId}`
      );
    }
  }
});

test('gradePresentationQuiz and formatDockTimer calculate accurate percentages and MM:SS strings', () => {
  assert.equal(PRESENTATION_QUIZ_QUESTIONS.length, 5);
  const allRight = Object.fromEntries(
    PRESENTATION_QUIZ_QUESTIONS.map((q) => [q.id, q.correctOptionId])
  );
  const res100 = gradePresentationQuiz(PRESENTATION_QUIZ_QUESTIONS, allRight);
  assert.equal(res100.scorePercent, 100);
  assert.equal(res100.correctCount, 5);

  const twoRight = {
    [PRESENTATION_QUIZ_QUESTIONS[0].id]: PRESENTATION_QUIZ_QUESTIONS[0].correctOptionId,
    [PRESENTATION_QUIZ_QUESTIONS[1].id]: PRESENTATION_QUIZ_QUESTIONS[1].correctOptionId,
  };
  const res40 = gradePresentationQuiz(PRESENTATION_QUIZ_QUESTIONS, twoRight);
  assert.equal(res40.scorePercent, 40);
  assert.equal(formatDockTimer(125), '02:05');
});
