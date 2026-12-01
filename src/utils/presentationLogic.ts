export interface RadarMetricAxis {
  id: string;
  labelEn: string;
  labelAr: string;
  value: number; // 0..100
  target: number; // 0..100
}

export interface SimulatorSummary {
  overallScore: number;
  targetAverage: number;
  gapToTarget: number;
  statusLevel: 'optimal' | 'warning' | 'critical';
  statusLabelEn: string;
  statusLabelAr: string;
  weakestAxis: RadarMetricAxis;
  recommendationEn: string;
  recommendationAr: string;
}

export interface QuizQuestion {
  id: string;
  questionEn: string;
  questionAr: string;
  options: { id: string; textEn: string; textAr: string }[];
  correctOptionId: string;
  explanationEn: string;
  explanationAr: string;
}

export interface QuizResult {
  correctCount: number;
  totalQuestions: number;
  scorePercent: number;
  tierEn: string;
  tierAr: string;
}

export const TOTAL_PRESENTATION_SLIDES = 18;

/**
 * Parse ?autostart=1&slide=N safely from query string.
 */
export function parseDeckUrlParams(search: string): {
  autostart: boolean;
  initialSlide: number;
} {
  const params = new URLSearchParams(search);
  const autostart = params.get('autostart') === '1';
  const rawSlide = Number(params.get('slide'));
  const hasValidSlide = Number.isFinite(rawSlide) && rawSlide >= 1;
  const initialSlide = hasValidSlide
    ? Math.max(1, Math.min(TOTAL_PRESENTATION_SLIDES, Math.floor(rawSlide)))
    : autostart
      ? 1
      : 0;
  return { autostart, initialSlide };
}

/**
 * Clamp slide index inside [0..TOTAL_PRESENTATION_SLIDES], where 0 = CoverSplash.
 */
export function clampPresentationSlide(index: number, total = TOTAL_PRESENTATION_SLIDES): number {
  if (!Number.isFinite(index)) return 0;
  return Math.max(0, Math.min(total, Math.floor(index)));
}

/**
 * Compute composite score, gap-to-target, and recovery guidance for the live KPI simulator.
 */
export function evaluateSimulatorMetrics(axes: RadarMetricAxis[]): SimulatorSummary {
  if (axes.length === 0) {
    const emptyAxis: RadarMetricAxis = {
      id: 'none',
      labelEn: 'None',
      labelAr: 'لا يوجد',
      value: 0,
      target: 95,
    };
    return {
      overallScore: 0,
      targetAverage: 95,
      gapToTarget: -95,
      statusLevel: 'critical',
      statusLabelEn: 'No Metrics',
      statusLabelAr: 'لا توجد بيانات',
      weakestAxis: emptyAxis,
      recommendationEn: 'Add operational metrics.',
      recommendationAr: 'أضف مؤشرات تشغيلية.',
    };
  }

  const avgVal = axes.reduce((sum, a) => sum + a.value, 0) / axes.length;
  const avgTarget = axes.reduce((sum, a) => sum + a.target, 0) / axes.length;
  const overallScore = Number(avgVal.toFixed(1));
  const targetAverage = Number(avgTarget.toFixed(1));
  const gapToTarget = Number((overallScore - targetAverage).toFixed(1));

  let weakest = axes[0];
  let worstDelta = axes[0].value - axes[0].target;
  for (const ax of axes) {
    const d = ax.value - ax.target;
    if (d < worstDelta) {
      worstDelta = d;
      weakest = ax;
    }
  }

  const statusLevel: 'optimal' | 'warning' | 'critical' =
    overallScore >= targetAverage ? 'optimal' : overallScore >= 85 ? 'warning' : 'critical';

  const statusLabelEn =
    statusLevel === 'optimal'
      ? 'Benchmark Met (Five-Star Ready)'
      : statusLevel === 'warning'
        ? 'Attention Required (Below Target)'
        : 'Operational Alert (Recovery Needed)';

  const statusLabelAr =
    statusLevel === 'optimal'
      ? 'أداء مثالي (مطابق لمعايير الجودة)'
      : statusLevel === 'warning'
        ? 'يحتاج متابعة (دون الهدف المحدد)'
        : 'إنذار تشغيلي (مطلوب خطة تصحيح فورية)';

  const recommendationEn =
    worstDelta >= 0
      ? `All 5 indicators meet or exceed operational SLA (${targetAverage}%). Sustain white-glove audits and pre-shift trolley par-stock checks.`
      : `Priority focus on "${weakest.labelEn}" (${weakest.value}% vs ${weakest.target}% target): audit floor supervision, reinforce dwell times, and balance AM↔PM handover.`;

  const recommendationAr =
    worstDelta >= 0
      ? `جميع المؤشرات الخمسة تحقق أو تتجاوز الهدف القياسي (${targetAverage}%). استمر في تدقيق القفاز الأبيض وفحص مخزون العربة قبل الوردية.`
      : `أولوية الإصلاح على "${weakest.labelAr}" (${weakest.value}% مقابل الهدف ${weakest.target}%): راجع توزيع المشرفين، التزم بزمن التعقيم، واضبط تسليم الصباح والمساء.`;

  return {
    overallScore,
    targetAverage,
    gapToTarget,
    statusLevel,
    statusLabelEn,
    statusLabelAr,
    weakestAxis: weakest,
    recommendationEn,
    recommendationAr,
  };
}

/**
 * Compute SVG polygon vertex coordinates for a regular N-axis radar chart.
 */
export function calculateRadarPolygonPoints(
  values: number[],
  cx: number,
  cy: number,
  maxRadius: number
): string {
  const count = values.length;
  if (count === 0) return '';
  return values
    .map((val, i) => {
      const clamped = Math.max(0, Math.min(100, val));
      const r = (clamped / 100) * maxRadius;
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

/**
 * Grade interactive 5-question presentation quiz.
 */
export function gradePresentationQuiz(
  questions: QuizQuestion[],
  selectedAnswers: Record<string, string>
): QuizResult {
  const total = questions.length;
  if (total === 0) {
    return {
      correctCount: 0,
      totalQuestions: 0,
      scorePercent: 0,
      tierEn: 'No Questions',
      tierAr: 'لا توجد أسئلة',
    };
  }
  const correctCount = questions.reduce(
    (acc, q) => (selectedAnswers[q.id] === q.correctOptionId ? acc + 1 : acc),
    0
  );
  const scorePercent = Math.round((correctCount / total) * 100);
  const tierEn =
    scorePercent >= 80
      ? 'Executive Housekeeping Mastery'
      : scorePercent >= 60
        ? 'Solid Operational Understanding'
        : 'Review Recommended Slides';
  const tierAr =
    scorePercent >= 80
      ? 'إتقان متميز لعمليات الإشراف الداخلي'
      : scorePercent >= 60
        ? 'فهم تشغيلي جيد يحتاج مراجعة بسيطة'
        : 'يُنصح بمراجعة الشرائح المرجعية وإعادة الاختبار';

  return {
    correctCount,
    totalQuestions: total,
    scorePercent,
    tierEn,
    tierAr,
  };
}

/**
 * Format elapsed presentation timer as MM:SS.
 */
export function formatDockTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
