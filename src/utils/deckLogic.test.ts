import test from 'node:test';
import assert from 'node:assert/strict';
import { PRESENTATION_SLIDES } from '../data/slides';
import { MISTAKE_CHALLENGES } from '../data/mistakeChallenges';
import {
  buildFullSlideSpeech,
  calculateDeckCounts,
  clampSlideIndex,
  filterSlidesByMedia,
  formatSlideCounter,
  formatTimeSeconds,
  getNextSlideIndex,
  getPrevSlideIndex,
  getTransitionAnimationClass,
} from './deckLogic';

test('presentation contains 10 Housekeeping Operations slides with 4 real MP4 videos, 4 AR spatial scans, and full Arabic translations', () => {
  const counts = calculateDeckCounts(PRESENTATION_SLIDES);
  assert.equal(counts.total, 10);
  assert.equal(counts.videos, 4);
  assert.equal(counts.images, 6);

  const realVideoSlides = PRESENTATION_SLIDES.filter((s) => s.kind === 'video');
  assert.equal(realVideoSlides.length, 4);
  for (const vid of realVideoSlides) {
    assert.ok(vid.videoSrc?.startsWith('/assets/aistudio/'));
    assert.ok(vid.videoSrc?.endsWith('.mp4'));
  }

  const arMappedSlides = PRESENTATION_SLIDES.filter((s) => Boolean(s.arImageSrc));
  assert.ok(arMappedSlides.length >= 4);
  for (const arSlide of arMappedSlides) {
    assert.ok(arSlide.arImageSrc?.startsWith('/src/assets/images/hk_ar_'));
  }

  // Slide 08 highlights guest daytime relaxation in the prepared oceanfront suite
  assert.ok(PRESENTATION_SLIDES[7].imageSrc.includes('hk_guest_enjoying_day'));

  for (const slide of PRESENTATION_SLIDES) {
    assert.ok(slide.imageSrc.startsWith('/src/assets/images/hk_'));
    assert.equal(slide.coach.hotspots.length, 3);
    assert.ok(slide.coach.vocabulary.length >= 3);
    assert.ok(buildFullSlideSpeech(slide).length > 180);

    // Every slide, hotspot, and vocabulary term includes Arabic translation
    assert.ok(slide.coach.cyclePhaseAr.length >= 3);
    assert.ok(slide.coach.topicAr.length > 4);
    assert.ok(slide.coach.openingHookAr.length > 10);
    assert.ok(slide.coach.coreExplanationAr.length > 20);
    assert.ok(slide.coach.transitionLineAr.length > 10);
    assert.ok(slide.coach.operations.equipment.length > 10);
    assert.ok(slide.coach.operations.equipmentAr.length > 10);
    assert.ok(slide.coach.operations.shiftSchedule.length > 10);
    assert.ok(slide.coach.operations.shiftScheduleAr.length > 10);
    assert.ok(slide.coach.operations.staffing.length > 10);
    assert.ok(slide.coach.operations.staffingAr.length > 10);
    for (const spot of slide.coach.hotspots) {
      assert.ok(spot.labelAr.length > 2);
      assert.ok(spot.englishPhraseAr.length > 10);
      assert.ok(spot.xPercent >= 10 && spot.xPercent <= 95);
      assert.ok(spot.yPercent >= 10 && spot.yPercent <= 90);
      if (spot.arXPercent != null) assert.ok(spot.arXPercent >= 10 && spot.arXPercent <= 95);
      if (spot.arYPercent != null) assert.ok(spot.arYPercent >= 10 && spot.arYPercent <= 90);
    }
    for (const vocab of slide.coach.vocabulary) {
      assert.ok(vocab.meaningAr.length > 4);
    }
  }
});

test('audience Q&A finale includes 3 hotel mistake audit scenarios with 10 calibrated distinct spot coordinates and bilingual execution steps', () => {
  assert.equal(MISTAKE_CHALLENGES.length, 3);
  for (const scenario of MISTAKE_CHALLENGES) {
    assert.ok(scenario.imageSrc.startsWith('/src/assets/images/hk_mistake_'));
    assert.ok(scenario.fixedImageSrc.startsWith('/src/assets/images/hk_fixed_'));
    assert.ok(scenario.auditZones.length >= 10);
    assert.ok(scenario.audiencePrompt.length > 25);
    assert.ok(scenario.audiencePromptAr.length > 20);
    assert.ok(scenario.preventionRule.length > 20);
    assert.ok(scenario.preventionRuleAr.length > 15);
    assert.equal(scenario.mistakes.length, 10);
    for (let i = 0; i < scenario.mistakes.length; i += 1) {
      const spot = scenario.mistakes[i];
      assert.equal(spot.id, i + 1);
      assert.ok(spot.xPercent >= 4 && spot.xPercent <= 96);
      assert.ok(spot.yPercent >= 10 && spot.yPercent <= 95);
      assert.ok(spot.mistake.length > 25 && spot.mistakeAr.length > 20);
      assert.ok(spot.solution.length > 25 && spot.solutionAr.length > 20);
      for (let j = i + 1; j < scenario.mistakes.length; j += 1) {
        const other = scenario.mistakes[j];
        const dist = Math.hypot(spot.xPercent - other.xPercent, spot.yPercent - other.yPercent);
        assert.ok(dist >= 12, `Spots ${spot.id} and ${other.id} in ${scenario.id} too close: ${dist}`);
      }
    }
  }

  const finalSlideSpeech = buildFullSlideSpeech(PRESENTATION_SLIDES[9]).toLowerCase();
  assert.ok(finalSlideSpeech.includes('strengths'));
  assert.ok(finalSlideSpeech.includes('weaknesses'));
  assert.ok(finalSlideSpeech.includes('challenges'));
  for (const slide of PRESENTATION_SLIDES) {
    assert.ok(!/aquasuite/i.test(buildFullSlideSpeech(slide)));
  }
});

test('clampSlideIndex stays within valid bounds', () => {
  assert.equal(clampSlideIndex(-3, 10), 0);
  assert.equal(clampSlideIndex(4, 10), 4);
  assert.equal(clampSlideIndex(15, 10), 9);
  assert.equal(clampSlideIndex(2, 0), 0);
});

test('getNextSlideIndex and getPrevSlideIndex navigate with optional wrap', () => {
  assert.equal(getNextSlideIndex(0, 10, false), 1);
  assert.equal(getNextSlideIndex(9, 10, false), 9);
  assert.equal(getNextSlideIndex(9, 10, true), 0);

  assert.equal(getPrevSlideIndex(5, 10, false), 4);
  assert.equal(getPrevSlideIndex(0, 10, false), 0);
  assert.equal(getPrevSlideIndex(0, 10, true), 9);
});

test('filterSlidesByMedia filters video and image slides cleanly', () => {
  assert.equal(filterSlidesByMedia(PRESENTATION_SLIDES, 'all').length, 10);
  const videos = filterSlidesByMedia(PRESENTATION_SLIDES, 'video');
  assert.equal(videos.length, 4);
  assert.ok(videos.every((s) => s.kind === 'video' && Boolean(s.videoSrc)));

  const images = filterSlidesByMedia(PRESENTATION_SLIDES, 'image');
  assert.equal(images.length, 6);
  assert.ok(images.every((s) => s.kind === 'image' && Boolean(s.imageSrc)));
});

test('transition animation classes and formatters return expected strings', () => {
  assert.equal(getTransitionAnimationClass('dissolve', 1), 'animate-slide-dissolve');
  assert.equal(getTransitionAnimationClass('dolly', 1), 'animate-slide-dolly-next');
  assert.equal(getTransitionAnimationClass('dolly', -1), 'animate-slide-dolly-prev');
  assert.equal(getTransitionAnimationClass('iris', 1), 'animate-slide-iris');

  assert.equal(formatTimeSeconds(0), '00:00');
  assert.equal(formatTimeSeconds(8), '00:08');
  assert.equal(formatSlideCounter(0, 10), '01 / 10');
  assert.equal(formatSlideCounter(9, 10), '10 / 10');
});
