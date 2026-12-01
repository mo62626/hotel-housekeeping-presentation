import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AM_PM_HANDOVER_STEPS,
  buildShiftSpeechSummary,
  calculateShiftTimelineGeometry,
  filterShiftsByPhase,
  formatArabicClock,
  formatShiftDuration,
  HOUSEKEEPING_SHIFTS,
  TIMELINE_HOUR_MARKERS,
  TIMELINE_WINDOW_HOURS,
} from '../data/shiftManagement';

test('HOUSEKEEPING_SHIFTS cover AM, AM->PM handover, PM, and Night shifts with durations and bilingual duties', () => {
  assert.equal(HOUSEKEEPING_SHIFTS.length, 5);
  assert.equal(TIMELINE_WINDOW_HOURS, 25);
  assert.ok(TIMELINE_HOUR_MARKERS.length >= 8);

  const phases = new Set(HOUSEKEEPING_SHIFTS.map((s) => s.phase));
  assert.ok(phases.has('am'));
  assert.ok(phases.has('handover'));
  assert.ok(phases.has('pm'));
  assert.ok(phases.has('night'));

  for (const shift of HOUSEKEEPING_SHIFTS) {
    assert.ok(shift.durationHours > 0);
    assert.ok(shift.title.length > 5 && shift.titleAr.length > 5);
    assert.ok(shift.teamSummary.length > 5 && shift.teamSummaryAr.length > 5);
    assert.ok(shift.handoverLink.length > 15 && shift.handoverLinkAr.length > 15);
    assert.ok(shift.primaryDuties.length >= 3);
    assert.ok(buildShiftSpeechSummary(shift).length > 80);

    for (const duty of shift.primaryDuties) {
      assert.ok(duty.timeWindow.length >= 5);
      assert.ok(duty.title.length > 4 && duty.titleAr.length > 4);
      assert.ok(duty.detail.length > 20 && duty.detailAr.length > 15);
    }
  }
});

test('AM_PM_HANDOVER_STEPS form a complete 60-minute sequential AM to PM procedure', () => {
  assert.equal(AM_PM_HANDOVER_STEPS.length, 4);
  const totalMinutes = AM_PM_HANDOVER_STEPS.reduce(
    (sum, step) => sum + step.durationMinutes,
    0
  );
  assert.equal(totalMinutes, 60);
  assert.ok(AM_PM_HANDOVER_STEPS[0].timeSlot.startsWith('3:30 PM'));
  assert.ok(AM_PM_HANDOVER_STEPS[3].timeSlot.endsWith('4:30 PM'));

  for (const step of AM_PM_HANDOVER_STEPS) {
    assert.ok(step.title.length > 5 && step.titleAr.length > 5);
    assert.ok(step.summary.length > 30 && step.summaryAr.length > 20);
    assert.ok(step.artifact.length > 5 && step.artifactAr.length > 5);
  }
});

test('calculateShiftTimelineGeometry bounds positions cleanly within 0..100 percent', () => {
  const amPublic = calculateShiftTimelineGeometry(0, 8.5);
  assert.equal(amPublic.leftPercent, 0);
  assert.equal(amPublic.widthPercent, 34);

  const handover = calculateShiftTimelineGeometry(9.5, 1.0);
  assert.equal(handover.leftPercent, 38);
  assert.equal(handover.widthPercent, 4);

  const night = calculateShiftTimelineGeometry(17, 8.0);
  assert.equal(night.leftPercent, 68);
  assert.equal(night.widthPercent, 32);
  assert.ok(night.leftPercent + night.widthPercent <= 100);

  // Out-of-bounds clamping safety
  const clamped = calculateShiftTimelineGeometry(24, 10);
  assert.ok(clamped.leftPercent <= 100);
  assert.ok(clamped.leftPercent + clamped.widthPercent <= 100);
});

test('formatShiftDuration and filterShiftsByPhase return expected results', () => {
  assert.equal(formatShiftDuration(8.5), '8.5 hrs');
  assert.equal(formatShiftDuration(1.0), '1 hr');
  assert.equal(formatShiftDuration(8.0), '8 hrs');
  assert.equal(formatShiftDuration(0.75), '45 min');

  assert.equal(filterShiftsByPhase(HOUSEKEEPING_SHIFTS, 'all').length, 5);
  assert.equal(filterShiftsByPhase(HOUSEKEEPING_SHIFTS, 'am').length, 2);
  assert.equal(filterShiftsByPhase(HOUSEKEEPING_SHIFTS, 'handover').length, 1);
  assert.equal(filterShiftsByPhase(HOUSEKEEPING_SHIFTS, 'pm').length, 1);
});

test('formatArabicClock renders intuitive Arabic day periods (صباحاً / عصراً / مساءً / فجراً)', () => {
  assert.equal(formatArabicClock('6:00 AM – 2:30 PM'), '6:00 صباحاً – 2:30 عصراً');
  assert.equal(formatArabicClock('3:30 PM – 4:30 PM'), '3:30 عصراً – 4:30 عصراً');
  assert.equal(formatArabicClock('11:00 PM – 7:00 AM'), '11:00 مساءً – 7:00 صباحاً');
  assert.equal(formatArabicClock('1:30 AM – 5:30 AM'), '1:30 فجراً – 5:30 صباحاً');
});
