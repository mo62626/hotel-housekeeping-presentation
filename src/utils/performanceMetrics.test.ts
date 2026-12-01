import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applySimulatedMetricIssue,
  buildPerformanceSpeech,
  CLEANLINESS_TARGET_PERCENT,
  computePerformanceSummary,
  EFFICIENCY_TARGET_PERCENT,
  filterMonthlyMetrics,
  HOUSEKEEPING_MIND_MAP_NODES,
  KPI_OPERATIONAL_GUIDES,
  MONTHLY_HOUSEKEEPING_METRICS,
  RESEARCH_TITLE_LINK,
  SHIFT_PERFORMANCE_BREAKDOWN,
} from '../data/performanceMetrics';
import { HOUSEKEEPING_SHIFTS, AM_PM_HANDOVER_STEPS } from '../data/shiftManagement';
import { PRESENTATION_SLIDES } from '../data/slides';
import { MISTAKE_CHALLENGES, analyzeScenarioPoint } from '../data/mistakeChallenges';
import {
  buildStrategicEvaluationSpeech,
  STRATEGIC_EVALUATION_PILLARS,
} from '../data/strategicEvaluation';
import { splitSpeechChunks } from './speechUtils';
import {
  format24To12Ar,
  format24To12En,
  formatTimeRange12Ar,
  formatTimeRange12En,
} from './timeFormat';

test('timeFormat converts 24-hour timestamps strictly into 12-hour AM/PM English and Arabic صباحاً/مساءً', () => {
  assert.equal(format24To12En('06:00'), '6:00 AM');
  assert.equal(format24To12En('12:00'), '12:00 PM');
  assert.equal(format24To12En('15:30'), '3:30 PM');
  assert.equal(format24To12En('23:30'), '11:30 PM');
  assert.equal(format24To12En('00:00'), '12:00 AM');

  assert.equal(format24To12Ar('08:00'), '8:00 صباحاً');
  assert.equal(format24To12Ar('16:30'), '4:30 مساءً');
  assert.equal(format24To12Ar('23:00'), '11:00 مساءً');

  assert.equal(formatTimeRange12En('15:30', '16:30'), '3:30 PM – 4:30 PM');
  assert.equal(formatTimeRange12Ar('06:00', '14:30'), '6:00 صباحاً – 2:30 مساءً');
});

test('all slides, shift management timelines, and performance breakdowns enforce 12-hour AM/PM with zero 24-hour times', () => {
  const twentyFourHourPattern = /\b(?:1[3-9]|2[0-3]|0[0-9]):[0-5][0-9]\b/;

  for (const slide of PRESENTATION_SLIDES) {
    assert.ok(
      !twentyFourHourPattern.test(slide.coach.coreExplanation),
      `Slide ${slide.indexLabel} coreExplanation still contains 24h time`
    );
    assert.ok(
      !twentyFourHourPattern.test(slide.coach.coreExplanationAr),
      `Slide ${slide.indexLabel} coreExplanationAr still contains 24h time`
    );
    assert.ok(
      !twentyFourHourPattern.test(slide.coach.operations.shiftSchedule),
      `Slide ${slide.indexLabel} shiftSchedule still contains 24h time`
    );
    assert.ok(
      !twentyFourHourPattern.test(slide.coach.operations.shiftScheduleAr),
      `Slide ${slide.indexLabel} shiftScheduleAr still contains 24h time`
    );
  }

  for (const shift of HOUSEKEEPING_SHIFTS) {
    assert.match(shift.startTime, /(AM|PM)$/);
    assert.match(shift.endTime, /(AM|PM)$/);
    assert.ok(!twentyFourHourPattern.test(shift.handoverLink));
    assert.ok(!twentyFourHourPattern.test(shift.handoverLinkAr));
  }

  for (const step of AM_PM_HANDOVER_STEPS) {
    assert.match(step.timeSlot, /(AM|PM)/);
    assert.ok(!twentyFourHourPattern.test(step.summary));
    assert.ok(!twentyFourHourPattern.test(step.summaryAr));
  }

  for (const row of SHIFT_PERFORMANCE_BREAKDOWN) {
    assert.match(row.windowLabel, /(AM|PM)/);
    assert.match(row.windowLabelAr, /(صباحاً|مساءً)/);
  }
});

test('monthly performance metrics dataset covers 30 simulated days and computes accurate KPI summaries', () => {
  assert.equal(MONTHLY_HOUSEKEEPING_METRICS.length, 30);
  assert.equal(SHIFT_PERFORMANCE_BREAKDOWN.length, 5);
  assert.ok(CLEANLINESS_TARGET_PERCENT >= 95);
  assert.ok(EFFICIENCY_TARGET_PERCENT >= 90);

  const last7 = filterMonthlyMetrics(MONTHLY_HOUSEKEEPING_METRICS, '7d', false);
  const last14 = filterMonthlyMetrics(MONTHLY_HOUSEKEEPING_METRICS, '14d', false);
  const last30 = filterMonthlyMetrics(MONTHLY_HOUSEKEEPING_METRICS, '30d', false);
  assert.equal(last7.length, 7);
  assert.equal(last14.length, 14);
  assert.equal(last30.length, 30);

  const highPerfOnly = filterMonthlyMetrics(MONTHLY_HOUSEKEEPING_METRICS, '30d', true);
  assert.ok(highPerfOnly.length > 0 && highPerfOnly.length < 30);
  assert.ok(highPerfOnly.every((d) => d.cleanlinessScore >= CLEANLINESS_TARGET_PERCENT));

  const summary = computePerformanceSummary(last30);
  assert.ok(summary.avgCleanliness > 92 && summary.avgCleanliness <= 100);
  assert.ok(summary.avgEfficiency > 90 && summary.avgEfficiency <= 100);
  assert.ok(summary.totalAudits > 1500);
  assert.ok(summary.bestCleanlinessDay !== null);

  const emptySummary = computePerformanceSummary([]);
  assert.equal(emptySummary.avgCleanliness, 0);
  assert.equal(emptySummary.bestCleanlinessDay, null);

  const speech = buildPerformanceSpeech(summary, '30d');
  assert.match(speech, /8:00 AM to 4:30 PM/);
  assert.match(speech, /4:00 PM to 11:30 PM/);
});

test('analyzeScenarioPoint inspects arbitrary photo coordinates & user questions accurately across 10 defects', () => {
  for (const scenario of MISTAKE_CHALLENGES) {
    assert.ok(scenario.fixedImageSrc.startsWith('/src/assets/images/hk_fixed_'));
    assert.ok(scenario.auditZones.length >= 10);
    assert.equal(scenario.mistakes.length, 10);
  }

  const suite = MISTAKE_CHALLENGES[0];
  // Spot 1: Nightstand spray bottle zone
  const bottleCheck = analyzeScenarioPoint(suite, 92, 68);
  assert.equal(bottleCheck.status, 'mistake');
  assert.equal(bottleCheck.linkedMistakeId, 1);

  // Explicit user question about pillow / duvet (Spot 6)
  const duvetQuestion = analyzeScenarioPoint(suite, 15, 20, 'why is the duvet wrong?');
  assert.equal(duvetQuestion.status, 'mistake');
  assert.equal(duvetQuestion.linkedMistakeId, 6);

  // Spot 9: Curled jute rug corner & Spot 10: Yellow dustpan & cord
  const rugCheck = analyzeScenarioPoint(suite, 12, 69);
  assert.equal(rugCheck.status, 'mistake');
  assert.equal(rugCheck.linkedMistakeId, 9);

  const dustpanCheck = analyzeScenarioPoint(suite, 12, 89);
  assert.equal(dustpanCheck.status, 'mistake');
  assert.equal(dustpanCheck.linkedMistakeId, 10);

  // Clean architectural surface click
  const cleanWindow = analyzeScenarioPoint(suite, 15, 25);
  assert.equal(cleanWindow.status, 'compliant');
});

test('KPI operational guides, Mind Map, issue simulation, and SWOT evaluation are complete and hotel-brand-free', () => {
  assert.equal(KPI_OPERATIONAL_GUIDES.length, 4);
  for (const guide of KPI_OPERATIONAL_GUIDES) {
    assert.equal(guide.fixSteps.length, 3);
    assert.ok(guide.howToUseAr.length > 15);
    assert.ok(guide.researchRelationAr.length > 15);
    assert.ok(guide.fixSteps.every((s) => s.en.length > 15 && s.ar.length > 15));
  }

  assert.equal(HOUSEKEEPING_MIND_MAP_NODES.length, 6);
  assert.ok(!/aquasuite/i.test(RESEARCH_TITLE_LINK.titleEn));

  const cleanIssue = applySimulatedMetricIssue(MONTHLY_HOUSEKEEPING_METRICS, 'cleanliness-drop');
  const cleanSummary = computePerformanceSummary(cleanIssue.slice(-7));
  assert.ok(cleanSummary.avgCleanliness < CLEANLINESS_TARGET_PERCENT);

  const effIssue = applySimulatedMetricIssue(MONTHLY_HOUSEKEEPING_METRICS, 'efficiency-delay');
  const effSummary = computePerformanceSummary(effIssue.slice(-7));
  assert.ok(effSummary.avgEfficiency < EFFICIENCY_TARGET_PERCENT);
  assert.ok(effSummary.avgTurnoverMinutes > 33);

  assert.equal(STRATEGIC_EVALUATION_PILLARS.length, 3);
  for (const pillar of STRATEGIC_EVALUATION_PILLARS) {
    assert.equal(pillar.points.length, 3);
    assert.ok(pillar.points.every((p) => p.detailAr.length > 20));
  }
  const swotSpeech = buildStrategicEvaluationSpeech();
  assert.ok(swotSpeech.includes('Key Strengths'));
  assert.ok(swotSpeech.includes('Operational Weaknesses'));
  assert.ok(swotSpeech.includes('External & Daily Challenges'));
});

test('splitSpeechChunks breaks long prose into short sub-165-char segments for instant TTS start', () => {
  const sample =
    'Welcome to Housekeeping Operations. At 6:00 AM, attendants calibrate tools, prepare microfiber cloths, align marble finishes, inspect lighting fixtures, and record digital handover logs across every coastal floor before guests arrive.';
  const chunks = splitSpeechChunks(sample);
  assert.ok(chunks.length >= 2);
  assert.ok(chunks.every((chunk) => chunk.length <= 165));
});
