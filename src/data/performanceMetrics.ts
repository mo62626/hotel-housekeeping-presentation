export type MetricsRange = '7d' | '14d' | '30d';
export type MetricsSeriesFocus = 'both' | 'cleanliness' | 'efficiency';

export interface DailyPerformancePoint {
  dayIndex: number;
  dateLabel: string;
  dateLabelAr: string;
  cleanlinessScore: number; // White-glove audit score % (90..100)
  staffEfficiency: number; // SLA rooms completed on time % (80..100)
  avgTurnoverMin: number; // Average suite turnover minutes
  suitesAudited: number;
  occupancyRate: number;
}

export interface ShiftPerformanceBreakdown {
  id: string;
  shiftLabel: string;
  shiftLabelAr: string;
  windowLabel: string;
  windowLabelAr: string;
  cleanlinessScore: number;
  staffEfficiency: number;
  suitesHandled: number;
}

export interface PerformanceSummary {
  avgCleanliness: number;
  avgEfficiency: number;
  avgTurnoverMinutes: number;
  totalAudits: number;
  bestCleanlinessDay: DailyPerformancePoint | null;
  cleanlinessDelta: number;
  efficiencyDelta: number;
}

export const CLEANLINESS_TARGET_PERCENT = 95.0;
export const EFFICIENCY_TARGET_PERCENT = 95.0;

// Calibrated 30-day coastal hospitality housekeeping dataset (Nov 1 – Nov 30)
export const MONTHLY_HOUSEKEEPING_METRICS: DailyPerformancePoint[] = [
  { dayIndex: 1, dateLabel: 'Nov 01', dateLabelAr: '1 نوفمبر', cleanlinessScore: 93.9, staffEfficiency: 91.2, avgTurnoverMin: 35, suitesAudited: 48, occupancyRate: 74 },
  { dayIndex: 2, dateLabel: 'Nov 02', dateLabelAr: '2 نوفمبر', cleanlinessScore: 94.3, staffEfficiency: 92.4, avgTurnoverMin: 34, suitesAudited: 50, occupancyRate: 78 },
  { dayIndex: 3, dateLabel: 'Nov 03', dateLabelAr: '3 نوفمبر', cleanlinessScore: 94.6, staffEfficiency: 93.1, avgTurnoverMin: 34, suitesAudited: 52, occupancyRate: 81 },
  { dayIndex: 4, dateLabel: 'Nov 04', dateLabelAr: '4 نوفمبر', cleanlinessScore: 93.8, staffEfficiency: 91.8, avgTurnoverMin: 35, suitesAudited: 54, occupancyRate: 84 },
  { dayIndex: 5, dateLabel: 'Nov 05', dateLabelAr: '5 نوفمبر', cleanlinessScore: 94.4, staffEfficiency: 92.9, avgTurnoverMin: 34, suitesAudited: 58, occupancyRate: 88 },
  { dayIndex: 6, dateLabel: 'Nov 06', dateLabelAr: '6 نوفمبر', cleanlinessScore: 95.4, staffEfficiency: 95.0, avgTurnoverMin: 33, suitesAudited: 60, occupancyRate: 90 },
  { dayIndex: 7, dateLabel: 'Nov 07', dateLabelAr: '7 نوفمبر', cleanlinessScore: 95.8, staffEfficiency: 95.2, avgTurnoverMin: 32, suitesAudited: 56, occupancyRate: 86 },
  { dayIndex: 8, dateLabel: 'Nov 08', dateLabelAr: '8 نوفمبر', cleanlinessScore: 95.6, staffEfficiency: 95.1, avgTurnoverMin: 32, suitesAudited: 51, occupancyRate: 77 },
  { dayIndex: 9, dateLabel: 'Nov 09', dateLabelAr: '9 نوفمبر', cleanlinessScore: 96.1, staffEfficiency: 95.3, avgTurnoverMin: 32, suitesAudited: 49, occupancyRate: 75 },
  { dayIndex: 10, dateLabel: 'Nov 10', dateLabelAr: '10 نوفمبر', cleanlinessScore: 96.3, staffEfficiency: 95.5, avgTurnoverMin: 31, suitesAudited: 53, occupancyRate: 82 },
  { dayIndex: 11, dateLabel: 'Nov 11', dateLabelAr: '11 نوفمبر', cleanlinessScore: 95.9, staffEfficiency: 95.1, avgTurnoverMin: 32, suitesAudited: 57, occupancyRate: 86 },
  { dayIndex: 12, dateLabel: 'Nov 12', dateLabelAr: '12 نوفمبر', cleanlinessScore: 95.7, staffEfficiency: 95.0, avgTurnoverMin: 32, suitesAudited: 61, occupancyRate: 91 },
  { dayIndex: 13, dateLabel: 'Nov 13', dateLabelAr: '13 نوفمبر', cleanlinessScore: 96.6, staffEfficiency: 95.6, avgTurnoverMin: 31, suitesAudited: 63, occupancyRate: 93 },
  { dayIndex: 14, dateLabel: 'Nov 14', dateLabelAr: '14 نوفمبر', cleanlinessScore: 96.9, staffEfficiency: 95.8, avgTurnoverMin: 31, suitesAudited: 58, occupancyRate: 87 },
  { dayIndex: 15, dateLabel: 'Nov 15', dateLabelAr: '15 نوفمبر', cleanlinessScore: 97.1, staffEfficiency: 95.9, avgTurnoverMin: 30, suitesAudited: 52, occupancyRate: 79 },
  { dayIndex: 16, dateLabel: 'Nov 16', dateLabelAr: '16 نوفمبر', cleanlinessScore: 97.4, staffEfficiency: 96.0, avgTurnoverMin: 30, suitesAudited: 50, occupancyRate: 76 },
  { dayIndex: 17, dateLabel: 'Nov 17', dateLabelAr: '17 نوفمبر', cleanlinessScore: 97.6, staffEfficiency: 96.2, avgTurnoverMin: 30, suitesAudited: 54, occupancyRate: 83 },
  { dayIndex: 18, dateLabel: 'Nov 18', dateLabelAr: '18 نوفمبر', cleanlinessScore: 97.2, staffEfficiency: 95.7, avgTurnoverMin: 31, suitesAudited: 59, occupancyRate: 89 },
  { dayIndex: 19, dateLabel: 'Nov 19', dateLabelAr: '19 نوفمبر', cleanlinessScore: 97.9, staffEfficiency: 96.3, avgTurnoverMin: 29, suitesAudited: 62, occupancyRate: 92 },
  { dayIndex: 20, dateLabel: 'Nov 20', dateLabelAr: '20 نوفمبر', cleanlinessScore: 98.1, staffEfficiency: 96.5, avgTurnoverMin: 29, suitesAudited: 64, occupancyRate: 94 },
  { dayIndex: 21, dateLabel: 'Nov 21', dateLabelAr: '21 نوفمبر', cleanlinessScore: 97.8, staffEfficiency: 96.1, avgTurnoverMin: 29, suitesAudited: 57, occupancyRate: 85 },
  { dayIndex: 22, dateLabel: 'Nov 22', dateLabelAr: '22 نوفمبر', cleanlinessScore: 97.7, staffEfficiency: 96.0, avgTurnoverMin: 30, suitesAudited: 51, occupancyRate: 78 },
  { dayIndex: 23, dateLabel: 'Nov 23', dateLabelAr: '23 نوفمبر', cleanlinessScore: 98.0, staffEfficiency: 96.4, avgTurnoverMin: 29, suitesAudited: 53, occupancyRate: 80 },
  { dayIndex: 24, dateLabel: 'Nov 24', dateLabelAr: '24 نوفمبر', cleanlinessScore: 98.3, staffEfficiency: 96.7, avgTurnoverMin: 28, suitesAudited: 56, occupancyRate: 84 },
  { dayIndex: 25, dateLabel: 'Nov 25', dateLabelAr: '25 نوفمبر', cleanlinessScore: 98.2, staffEfficiency: 96.6, avgTurnoverMin: 28, suitesAudited: 60, occupancyRate: 90 },
  { dayIndex: 26, dateLabel: 'Nov 26', dateLabelAr: '26 نوفمبر', cleanlinessScore: 98.6, staffEfficiency: 97.0, avgTurnoverMin: 28, suitesAudited: 65, occupancyRate: 94 },
  { dayIndex: 27, dateLabel: 'Nov 27', dateLabelAr: '27 نوفمبر', cleanlinessScore: 98.8, staffEfficiency: 97.3, avgTurnoverMin: 27, suitesAudited: 66, occupancyRate: 95 },
  { dayIndex: 28, dateLabel: 'Nov 28', dateLabelAr: '28 نوفمبر', cleanlinessScore: 98.5, staffEfficiency: 96.9, avgTurnoverMin: 28, suitesAudited: 59, occupancyRate: 88 },
  { dayIndex: 29, dateLabel: 'Nov 29', dateLabelAr: '29 نوفمبر', cleanlinessScore: 99.0, staffEfficiency: 97.5, avgTurnoverMin: 27, suitesAudited: 55, occupancyRate: 83 },
  { dayIndex: 30, dateLabel: 'Nov 30', dateLabelAr: '30 نوفمبر', cleanlinessScore: 99.1, staffEfficiency: 97.8, avgTurnoverMin: 27, suitesAudited: 58, occupancyRate: 86 },
];

export const SHIFT_PERFORMANCE_BREAKDOWN: ShiftPerformanceBreakdown[] = [
  {
    id: 'am-public',
    shiftLabel: 'AM Public',
    shiftLabelAr: 'صباحي عام',
    windowLabel: '6:00 AM – 2:30 PM',
    windowLabelAr: '6:00 صباحاً – 2:30 مساءً',
    cleanlinessScore: 98.2,
    staffEfficiency: 95.6,
    suitesHandled: 190,
  },
  {
    id: 'am-suites',
    shiftLabel: 'AM Suites',
    shiftLabelAr: 'صباحي أجنحة',
    windowLabel: '8:00 AM – 4:30 PM',
    windowLabelAr: '8:00 صباحاً – 4:30 مساءً',
    cleanlinessScore: 97.6,
    staffEfficiency: 95.1,
    suitesHandled: 840,
  },
  {
    id: 'handover',
    shiftLabel: 'Handover',
    shiftLabelAr: 'التسليم',
    windowLabel: '3:30 PM – 4:30 PM',
    windowLabelAr: '3:30 مساءً – 4:30 مساءً',
    cleanlinessScore: 98.5,
    staffEfficiency: 96.8,
    suitesHandled: 165,
  },
  {
    id: 'pm-turndown',
    shiftLabel: 'PM Evening',
    shiftLabelAr: 'مسائي',
    windowLabel: '4:00 PM – 11:30 PM',
    windowLabelAr: '4:00 مساءً – 11:30 مساءً',
    cleanlinessScore: 97.9,
    staffEfficiency: 95.4,
    suitesHandled: 520,
  },
  {
    id: 'night-crew',
    shiftLabel: 'Night Crew',
    shiftLabelAr: 'ليلي',
    windowLabel: '11:00 PM – 7:00 AM',
    windowLabelAr: '11:00 مساءً – 7:00 صباحاً',
    cleanlinessScore: 98.6,
    staffEfficiency: 96.2,
    suitesHandled: 112,
  },
];

export function filterMonthlyMetrics(
  data: DailyPerformancePoint[],
  range: MetricsRange,
  targetOnly = false
): DailyPerformancePoint[] {
  const sliceCount = range === '7d' ? 7 : range === '14d' ? 14 : 30;
  const ranged = data.slice(-sliceCount);
  if (!targetOnly) return ranged;
  return ranged.filter((point) => point.cleanlinessScore >= CLEANLINESS_TARGET_PERCENT);
}

export function computePerformanceSummary(
  data: DailyPerformancePoint[]
): PerformanceSummary {
  if (data.length === 0) {
    return {
      avgCleanliness: 0,
      avgEfficiency: 0,
      avgTurnoverMinutes: 0,
      totalAudits: 0,
      bestCleanlinessDay: null,
      cleanlinessDelta: 0,
      efficiencyDelta: 0,
    };
  }

  const totalClean = data.reduce((acc, d) => acc + d.cleanlinessScore, 0);
  const totalEff = data.reduce((acc, d) => acc + d.staffEfficiency, 0);
  const totalTurn = data.reduce((acc, d) => acc + d.avgTurnoverMin, 0);
  const totalAudits = data.reduce((acc, d) => acc + d.suitesAudited, 0);

  let bestDay = data[0];
  for (const d of data) {
    if (d.cleanlinessScore > bestDay.cleanlinessScore) {
      bestDay = d;
    }
  }

  const first = data[0];
  const last = data[data.length - 1];

  return {
    avgCleanliness: Number((totalClean / data.length).toFixed(1)),
    avgEfficiency: Number((totalEff / data.length).toFixed(1)),
    avgTurnoverMinutes: Math.round(totalTurn / data.length),
    totalAudits,
    bestCleanlinessDay: bestDay,
    cleanlinessDelta: Number((last.cleanlinessScore - first.cleanlinessScore).toFixed(1)),
    efficiencyDelta: Number((last.staffEfficiency - first.staffEfficiency).toFixed(1)),
  };
}

export function buildPerformanceSpeech(
  summary: PerformanceSummary,
  range: MetricsRange
): string {
  const periodText =
    range === '7d' ? 'the last 7 days' : range === '14d' ? 'the last 14 days' : 'the last 30 days';
  const peakText = summary.bestCleanlinessDay
    ? `Peak inspection day reached ${summary.bestCleanlinessDay.cleanlinessScore} percent on ${summary.bestCleanlinessDay.dateLabel}.`
    : '';
  return `Housekeeping Performance Metrics across ${periodText}. Average hotel cleanliness audit score is ${summary.avgCleanliness} percent, with staff efficiency averaging ${summary.avgEfficiency} percent across ${summary.totalAudits} audited suites. Average suite turnaround stands at ${summary.avgTurnoverMinutes} minutes across our 8:00 AM to 4:30 PM day shift and 4:00 PM to 11:30 PM evening team. ${peakText}`;
}

export type KpiGuideId = 'cleanliness' | 'efficiency' | 'turnaround' | 'audits';
export type MetricSimulationScenario = 'normal' | 'cleanliness-drop' | 'efficiency-delay';

export interface FixActionStep {
  step: number;
  en: string;
  ar: string;
}

export interface KpiOperationalGuide {
  id: KpiGuideId;
  title: string;
  titleAr: string;
  targetLabel: string;
  targetLabelAr: string;
  researchRelationEn: string;
  researchRelationAr: string;
  howToUseEn: string;
  howToUseAr: string;
  problemTriggerEn: string;
  problemTriggerAr: string;
  rootCauseEn: string;
  rootCauseAr: string;
  fixSteps: FixActionStep[];
  linkedMindMapNodeId: string;
}

export interface MindMapNodeItem {
  id: string;
  side: 'left' | 'right';
  order: number;
  title: string;
  titleAr: string;
  slidesRef: string;
  slidesRefAr: string;
  kpiImpact: string;
  kpiImpactAr: string;
  linkedKpiId: KpiGuideId;
  researchLinkEn: string;
  researchLinkAr: string;
  howToUseEn: string;
  howToUseAr: string;
  problemSignalEn: string;
  problemSignalAr: string;
  fixActionEn: string;
  fixActionAr: string;
}

export const RESEARCH_TITLE_LINK = {
  titleEn: 'Housekeeping Operations in Hospitality Management',
  titleAr: 'عمليات الإشراف الداخلي في إدارة الضيافة والمنتجعات (Housekeeping Operations)',
  subtitleEn:
    'Every visual slide, AM/PM shift routine, and room inspection directly feeds these 4 Performance Metrics—turning daily hotel cleaning science into measurable guest quality.',
  subtitleAr:
    'يرتبط عنوان البحث (عمليات الإشراف الداخلي الفندقي) مباشرةً بمؤشرات الأداء الأربعة: كل خطوة في تجهيز العربة والتعقيم والغرف والغسيل والمغسلة وتسليم الورديات تتحكم مباشرةً في نسبة النظافة وكفاءة الطاقم وزمن التجهيز.',
};

export const KPI_OPERATIONAL_GUIDES: KpiOperationalGuide[] = [
  {
    id: 'cleanliness',
    title: 'Hotel Cleanliness Score',
    titleAr: 'مؤشر جودة النظافة العامة',
    targetLabel: 'Target ≥ 95.0%',
    targetLabelAr: 'الهدف ≥ 95.0%',
    researchRelationEn:
      'Measures the core objective of the research: scientifically verified hygiene (< 250 RLU ATP) across lobbies, suites, bathrooms, and linens (Slides 01, 03, 05, 07).',
    researchRelationAr:
      'يقيس الهدف الرئيسي للبحث: جودة التعقيم والنظافة الدقيقة الموثقة علمياً للبهو والغرف والحمامات والمفروشات (الشرائح 01، 03، 05، 07).',
    howToUseEn:
      'Review this score daily after 3:30 PM supervisor tablet audits. Compare the trend line against the 95% dashed target line and filter "≥ 95% Days Only" to spot weak days.',
    howToUseAr:
      'راجع المؤشر يومياً بعد تدقيق مشرفي الطوابق الساعة 3:30 مساءً؛ قارن المنحنى بخط الهدف 95% واستخدم فلتر الأيام لاكتشاف أي هبوط في الجودة.',
    problemTriggerEn: 'Alert if Cleanliness drops below 95.0% for 2 consecutive days.',
    problemTriggerAr: 'تنبيه مشكلة إذا انخفضت نسبة النظافة عن 95.0% ليومين متتاليين.',
    rootCauseEn:
      'Rushed disinfectant contact time (under 60 seconds), mixed microfiber cloths, or skipped shower-glass squeegee drying.',
    rootCauseAr:
      'الاستعجال دون ترك زمن التلامس الكافي للمعقم، أو خلط فوط الألوان، أو إهمال تجفيف زجاج الحمام بالممسحة المطاطية.',
    fixSteps: [
      {
        step: 1,
        en: 'Isolate the lagging floor via supervisor PMS tablet & run a 5-point ATP bioluminescence & white-glove spot audit.',
        ar: 'حدد الطابق الأقل تقييماً عبر تابلت المشرف وأعد الفحص بالقفاز الأبيض ومسحة قياس النظافة (ATP) على 5 نقاط حرجة.',
      },
      {
        step: 2,
        en: 'Re-enforce 4-color microfiber separation (red wet-zone, turquoise vanity) and full pH-neutral sanitizer dwell time.',
        ar: 'أعد إلزام الطاقم بفصل فوط المايكروفايبر بالألوان (الأحمر للحمام والفيروزي للأسطح) والالتزام بزمن تلامس المعقم.',
      },
      {
        step: 3,
        en: 'Assign the Floater Specialist for 48 hours to descale shower glass and retrain affected attendants.',
        ar: 'وجّه الفني المتخصص لمدة 48 ساعة لإزالة ترسبات الزجاج وإعادة تدريب الموظفين على الغرف قبل تسليمها.',
      },
    ],
    linkedMindMapNodeId: 'sanitization-wet',
  },
  {
    id: 'efficiency',
    title: 'Staff Efficiency Rate',
    titleAr: 'مؤشر كفاءة طاقم الإشراف الداخلي',
    targetLabel: 'SLA Goal ≥ 95.0%',
    targetLabelAr: 'الهدف اليومي ≥ 95.0%',
    researchRelationEn:
      'Connects manpower planning & AM↔PM shift choreography (Slides 02, 09, 10) to 95% on-time suite release before guest check-in.',
    researchRelationAr:
      'يربط تخطيط القوى العاملة وتنسيق ورديات الصباح والمساء (الشرائح 02، 09، 10) بتحقيق نسبة كفاءة 95% يومياً في تسليم الغرف قبل التسكين.',
    howToUseEn:
      'Compare AM Suites vs PM Evening bars in the 12-Hour Shift Chart. Watch if efficiency dips below 95% during high occupancy (>88%) or 3:30 PM handover.',
    howToUseAr:
      'قارن أعمدة شيفت الصباح بالمساء في رسم الورديات (12 ساعة)؛ وراقب انخفاض الكفاءة عن 95% وقت ارتفاع الإشغال أو أثناء تسليم 3:30 مساءً.',
    problemTriggerEn: 'Alert if Staff Efficiency drops below 95.0% or lags during PM shift.',
    problemTriggerAr: 'تنبيه مشكلة إذا هبطت كفاءة الطاقم عن 95.0% أو تأخر تسليم غرف المساء.',
    rootCauseEn:
      'Unbalanced trolley par-stock (below 3.5x standard) causing repeated hallway trips, or incomplete 3:30 PM AM↔PM handover logs.',
    rootCauseAr:
      'نقص مخزون العربة (Par Stock) مما يضطر الموظف للذهاب والمجيء، أو عدم اكتمال سجل تسليم الساعة 3:30 مساءً.',
    fixSteps: [
      {
        step: 1,
        en: 'Audit 7:45 AM trolley par-stock before shift start so linens and bottles last the full 12–14 room route.',
        ar: 'افحص اكتمال مخزون العربة الساعة 7:45 صباحاً قبل التحرك لمنع ضياع الوقت في جلب المناشف أو المنظفات.',
      },
      {
        step: 2,
        en: 'Pair 2 attendants on executive/king checkouts and dispatch the Floor Houseman to strip soiled rooms ahead.',
        ar: 'شكّل ثنائيات لتنظيف الأجنحة الكبيرة وأرسل عامل الممرات لسحب الغسيل المتسخ مسبقاً لتسريع الإنجاز فوق 95%.',
      },
      {
        step: 3,
        en: 'Enforce the 3:30 PM–4:30 PM digital handover checklist so PM turndown staff never search for DND keys.',
        ar: 'طبّق قائمة التسليم الرقمي (3:30–4:30 مساءً) بدقة حتى لا يضيع وقت فريق المساء في البحث عن الغرف المؤجلة.',
      },
    ],
    linkedMindMapNodeId: 'shift-handover',
  },
  {
    id: 'turnaround',
    title: 'Mean Suite Turnaround',
    titleAr: 'متوسط زمن تجهيز الجناح',
    targetLabel: '20m Stayover · 35m Checkout',
    targetLabelAr: '20 د إقامة · 35 د مغادرة',
    researchRelationEn:
      'Links room craft workflow (clockwise cleaning, triple sheeting, on-premises 180°C laundry flow in Slides 04 & 06) directly to turnover speed.',
    researchRelationAr:
      'يربط منهجية العمل الدائري داخل الغرفة وسرعة المغسلة الداخلية (الشريحتين 04 و06) بزمن تجهيز الجناح لاستقبال النزيل الجديد.',
    howToUseEn:
      'Track daily minutes on tooltip hover across 8:00 AM–4:30 PM checkout rush. Keep blended turnaround between 27 and 34 minutes without sacrificing QA.',
    howToUseAr:
      'تابع عدد الدقائق عند تمرير المؤشر على الأيام خلال ذروة المغادرة (8:00 ص – 4:30 م)؛ حافظ على المتوسط بين 27 و34 دقيقة دون التسرع في الجودة.',
    problemTriggerEn: 'Alert if Mean Suite Turnaround exceeds 35 minutes.',
    problemTriggerAr: 'تنبيه مشكلة إذا تجاوز متوسط تجهيز الجناح 35 دقيقة.',
    rootCauseEn:
      'Delayed clean-linen carts from the 2:00 PM laundry batch or non-clockwise room cleaning steps.',
    rootCauseAr:
      'تأخر وصول عربات المفروشات من دفعة المغسلة (2:00 مساءً) أو العمل العشوائي غير الدائري داخل الغرفة.',
    fixSteps: [
      {
        step: 1,
        en: 'Trigger priority 60 kg express wash/steam press cycle at 1:30 PM to replenish floor linen closets early.',
        ar: 'فعّل دورة الغسيل والكي السريعة الساعة 1:30 مساءً لتغذية مخازن الطوابق بالملاءات قبل ذروة التسكين.',
      },
      {
        step: 2,
        en: 'Require strict clockwise top-to-bottom suite workflow + ergonomic mattress wedge for fast triple sheeting.',
        ar: 'ألزم الفريق بمسار التنظيف الدائري مع اتجاه عقارب الساعة وأداة رفع المراتب لتسريع فرد الطبقات الثلاث.',
      },
      {
        step: 3,
        en: 'Re-sequence Front Desk checkout alerts so clean-priority arrival suites are cleaned first at 10:00 AM.',
        ar: 'رتب أولويات الاستقبال بحيث تبدأ الغرف المطلوبة للتسكين المبكر من الساعة 10:00 صباحاً.',
      },
    ],
    linkedMindMapNodeId: 'suite-laundry',
  },
  {
    id: 'audits',
    title: 'Suites Audited & Peak QA',
    titleAr: 'إجمالي الفحوصات وذروة الجودة',
    targetLabel: '100% Release Gate',
    targetLabelAr: 'شرط اعتماد الغرفة 100%',
    researchRelationEn:
      'Validates the supervisor control loop in the research (Slide 07 PMS sign-off & visual Spot Audit) ensuring zero defects reach guests.',
    researchRelationAr:
      'يؤكد حلقة الرقابة الإدارية في البحث (اعتماد المشرف على نظام PMS وفحص الأخطاء) لمنع وصول أي خطأ للنزيل.',
    howToUseEn:
      'Compare Suites Audited count against occupancy volume in tooltips to verify supervisors are not skipping inspections during peak weekends.',
    howToUseAr:
      'قارن عدد الأجنحة المفحوصة بنسبة الإشغال اليومية للتأكد من أن المشرفين لا يتخطون فحص الجودة في أيام الذروة.',
    problemTriggerEn: 'Alert if daily audit coverage drops or repeated mistakes appear in Quality Audit.',
    problemTriggerAr: 'تنبيه مشكلة إذا انخفض عدد الغرف المفحوصة أو تكررت نفس الأخطاء في الفحص.',
    rootCauseEn:
      'Supervisors overloaded (>35 suites each) or bypassing the 10-point doorway visual scan.',
    rootCauseAr:
      'ضغط زائد على المشرفين (أكثر من 35 غرفة للمشرف) أو الاعتماد على الاتصال الشفهي بدلاً من قائمة الفحص البصرية.',
    fixSteps: [
      {
        step: 1,
        en: 'Cap supervisor zone load at 35 suites max and assign the Executive Housekeeper to peak floor spot checks.',
        ar: 'ثبّت نصاب المشرف عند 35 جناحاً كحد أقصى مع مشاركة مدير القسم في الفحص العشوائي وقت الذروة.',
      },
      {
        step: 2,
        en: 'Run the 10-point visual doorway scan & white-glove check before flipping PMS status to Inspected.',
        ar: 'نفّذ قائمة الـ 10 نقاط البصرية من عند الباب قبل تحويل حالة الغرفة على النظام إلى "جاهزة للتسكين".',
      },
      {
        step: 3,
        en: 'Log recurring error type in the 3:30 PM briefing to prevent repeat defects across shifts.',
        ar: 'سجّل نوع الخطأ المتكرر في اجتماع الساعة 3:30 مساءً لتنبيه الوردية التالية ومنع تكراره.',
      },
    ],
    linkedMindMapNodeId: 'qa-audit',
  },
];

export const HOUSEKEEPING_MIND_MAP_NODES: MindMapNodeItem[] = [
  {
    id: 'public-trolley',
    side: 'left',
    order: 1,
    title: 'Public Zones & Trolley Logistics',
    titleAr: 'المناطق العامة وتجهيز العربة (Par Stock)',
    slidesRef: 'Slides 01–02',
    slidesRefAr: 'الشريحتان 01–02',
    kpiImpact: '95%+ Staff Efficiency',
    kpiImpactAr: 'يرفع كفاءة الطاقم ≥ 95%',
    linkedKpiId: 'efficiency',
    researchLinkEn:
      'Demonstrates how front-of-house readiness and 3.5x–4.0x par-stock trolleys eliminate wasted hallway footsteps.',
    researchLinkAr:
      'يوضح هذا الفرع كيف يقلل تجهيز الممرات والبهو قبل الصباح مع ضبط مخزون العربة (3.5 إلى 4 أضعاف) من الهدر الزمني ذهاباً وإياباً للمخازن.',
    howToUseEn:
      'Verify morning floor readiness by 6:00 AM and inspect trolley par-stock levels before the 7:45 AM corridor rollout.',
    howToUseAr:
      'عند الشرح أو التطبيق: ابدأ بمراجعة جاهزية البهو الساعة 6:00 صباحاً، وتأكد من اكتمال عربة الخدمة (ملاءات، معقمات، أكياس فرز) قبل تحرك الطاقم الساعة 7:45 صباحاً.',
    problemSignalEn: 'Repeated hallway trips back to pantry drag staff efficiency below 95%.',
    problemSignalAr: 'إشارة المشكلة: تكرار عودة الموظف إلى مخزن الطابق يؤدي لهبوط كفاءة الإشراف تحت 95% وزيادة زمن الغرفة.',
    fixActionEn:
      'Restock corridor par-stock carts before 7:45 AM and assign a Floor Houseman for mid-shift replenishment.',
    fixActionAr:
      'خطة العلاج: تثبيت جرد العربة قبل 7:45 صباحاً وتكليف عامل الممرات (Houseman) بتزويد الطوابق بالمناشف أثناء الذروة.',
  },
  {
    id: 'sanitization-wet',
    side: 'left',
    order: 2,
    title: 'Microbial Sanitization & Wet Zone',
    titleAr: 'التعقيم العلمي وتلميع الحمام الرطب',
    slidesRef: 'Slides 03 & 05',
    slidesRefAr: 'الشريحتان 03 و 05',
    kpiImpact: '95%+ Cleanliness Score',
    kpiImpactAr: 'يحقق درجة النظافة ≥ 95%',
    linkedKpiId: 'cleanliness',
    researchLinkEn:
      'Core hygiene pillar of the research: 60s chemical dwell time, pH 6.8–7.4 balance, and 4-color microfiber isolation.',
    researchLinkAr:
      'يمثل القلب العلمي للبحث: الالتزام بزمن التلامس الكيميائي (60 ثانية على الأقل) ومعقم متوازن الحموضة (pH 6.8–7.4) وفصل فوط المايكروفايبر بأربعة ألوان لمنع انتقال البكتيريا.',
    howToUseEn:
      'Track daily Cleanliness Audit scores and ATP swab logs (< 250 RLU); any decline maps directly to dwell time or cloth cross-use.',
    howToUseAr:
      'عند الشرح أو التطبيق: اربط مؤشر النظافة اليومي بنتائج مسحات الـ ATP (< 250 وحدة) وبقاعدة الألوان (الأحمر للحمام فقط والأزرق للزجاج) وتجفيف الدش بالممسحة المطاطية.',
    problemSignalEn: 'Cleanliness falls below 95% from lime streaks, water spots, or cloth mixing.',
    problemSignalAr: 'إشارة المشكلة: انخفاض نسبة النظافة عن 95% بسبب بقع الكلس على الكروم أو مسح المعقم قبل انتهاء زمن التلامس.',
    fixActionEn:
      'Enforce strict 4-color microfiber isolation, squeegee dry shower glass, and spot-audit 5 high-touch surfaces.',
    fixActionAr:
      'خطة العلاج: تطبيق قاعدة عزل الألوان الأربعة فوراً وتجفيف الزجاج بالسيليكون وإعادة فحص 5 نقاط لمس حرجة.',
  },
  {
    id: 'suite-laundry',
    side: 'left',
    order: 3,
    title: 'Suite Craft & 180°C Thermal Laundry',
    titleAr: 'إتقان الأجنحة والمغسلة الحرارية (180°م)',
    slidesRef: 'Slides 04 & 06',
    slidesRefAr: 'الشريحتان 04 و 06',
    kpiImpact: '27–35m Turnaround SLA',
    kpiImpactAr: 'يضبط زمن التجهيز (27–35 د)',
    linkedKpiId: 'turnaround',
    researchLinkEn:
      'Connects clockwise room craft and 45° hospital-corner triple sheeting with 180°C steam flatwork ironing.',
    researchLinkAr:
      'يربط هذا الفرع بين منهجية التنظيف الدائري داخل الغرفة وطي الملاءات الثلاث بزاوية 45° مع كفاءة المغسلة الداخلية بالبخار عند 180°م لتوفير مفروشات معقمة دون تأخير.',
    howToUseEn:
      'Monitor mean suite turnover minutes alongside the 2:00 PM laundry supply batch during peak checkouts.',
    howToUseAr:
      'عند الشرح أو التطبيق: راقب متوسط دقائق تجهيز الجناح (27–35 دقيقة) وتزامن دفعة المفروشات النظيفة الساعة 2:00 مساءً مع ذروة تسليم غرف المغادرة.',
    problemSignalEn: 'Turnaround exceeds 35 minutes while attendants wait for pressed sheets.',
    problemSignalAr: 'إشارة المشكلة: ارتفاع زمن تجهيز الغرفة فوق 35 دقيقة نتيجة تأخر خروج الملاءات المكوية من المغسلة أو العمل غير الدائري.',
    fixActionEn:
      'Launch a 1:30 PM express steam press batch and deploy two-person pairing on king checkout suites.',
    fixActionAr:
      'خطة العلاج: تشغيل دفعة الكي السريعة الساعة 1:30 مساءً وتشغيل ثنائيات على الأجنحة الكبيرة لضمان التسليم في الوقت المحدد.',
  },
  {
    id: 'qa-audit',
    side: 'right',
    order: 1,
    title: 'White-Glove QA & 10-Point Gate',
    titleAr: 'فحص القفاز الأبيض وبوابة الـ 10 نقاط',
    slidesRef: 'Slide 07 · Quality Audit',
    slidesRefAr: 'الشريحة 07 · تدقيق الجودة',
    kpiImpact: 'Zero-Defect PMS Gate',
    kpiImpactAr: 'بوابة اعتماد خالية من الأخطاء',
    linkedKpiId: 'audits',
    researchLinkEn:
      'Control gate of the study: independent supervisor white-glove + 10-point doorway verification before PMS release.',
    researchLinkAr:
      'يمثل صمام الأمان البحثي لضبط الجودة: تدقيق مستقل بالقفاز الأبيض ومسح بصري لـ 10 نقاط حرجة قبل تحويل حالة الغرفة على النظام (PMS) إلى جاهزة للتسكين.',
    howToUseEn:
      'Compare audited suites against daily arrivals and practice catching subtle visual defects in the Quality Audit tool.',
    howToUseAr:
      'عند الشرح أو التطبيق: قارن عدد الغرف المفحوصة بإجمالي الإشغال، واستخدم قسم فحص الأخطاء بالأسفل لتدريب الفريق والمناقشة على كشف الـ 10 أخطاء البصرية.',
    problemSignalEn: 'Unverified rooms pass minor defects (tilted pillows, spray bottles, lint) to guests.',
    problemSignalAr: 'إشارة المشكلة: تسليم غرف بعيوب شكلية بسيطة (درج مفتوح، زجاجة منسية، أو خيوط على السرير) بسبب تخطي الفحص وقت الذروة.',
    fixActionEn:
      'Cap supervisor load at 35 suites and enforce the 10-point doorway scan prior to Inspected status.',
    fixActionAr:
      'خطة العلاج: تحديد نصاب المشرف بـ 35 غرفة كحد أقصى وتثبيت قائمة الـ 10 نقاط الرقمية على التابلت قبل التسكين.',
  },
  {
    id: 'shift-handover',
    side: 'right',
    order: 2,
    title: '12h AM ↔ PM Shift Synchronization',
    titleAr: 'تزامن ورديات الـ 12 ساعة (صباحي ↔ مسائي)',
    slidesRef: 'Timeline (3:30–4:30 PM)',
    slidesRefAr: 'جسر التسليم (3:30–4:30 م)',
    kpiImpact: '95%+ Shift Continuity',
    kpiImpactAr: 'استمرارية كفاءة ≥ 95%',
    linkedKpiId: 'efficiency',
    researchLinkEn:
      'Structured 60-minute overlap bridging AM suites (6:00 AM–4:30 PM) with PM evening teams (4:00 PM–11:30 PM).',
    researchLinkAr:
      'يشرح آلية الجسر الزمني الموثق لمدة 60 دقيقة (3:30–4:30 مساءً) الذي يربط فريق الصباح بفريق المساء عبر 4 إجراءات تسليم تمنع ضياع أي غرفة أو مفتاح.',
    howToUseEn:
      'Compare AM Suites vs PM Evening bars in the Shift Chart to detect communication friction at 3:30 PM.',
    howToUseAr:
      'عند الشرح أو التطبيق: قارن أعمدة أداء الصباح بالمساء في الرسم البياني وتابع الخطوات الأربع في جدول الورديات للتأكد من تسليم غرف DND وبلاغات الصيانة.',
    problemSignalEn: 'PM efficiency falls below 95% when DND rooms or master keys are unlogged.',
    problemSignalAr: 'إشارة المشكلة: انخفاض كفاءة وردية المساء عن 95% عند نسيان تدوين غرف عدم الإزعاج أو تأخر تسليم المفاتيح الإلكترونية.',
    fixActionEn:
      'Execute all 4 digital handover steps between 3:30 PM and 4:30 PM with dual supervisor sign-off.',
    fixActionAr:
      'خطة العلاج: توثيق خطوات التسليم الأربع من 3:30 إلى 4:30 مساءً بتوقيع مشرف الصباح والمساء على سجل الغرف والمفاتيح.',
  },
  {
    id: 'guest-eco',
    side: 'right',
    order: 3,
    title: 'Guest Comfort, Turndown & Eco Fleet',
    titleAr: 'راحة النزيل والخدمة المسائية والاستدامة',
    slidesRef: 'Slides 08–10',
    slidesRefAr: 'الشرائح 08–10',
    kpiImpact: '95%+ Sustainment & SWOT',
    kpiImpactAr: 'استدامة الكفاءة ≥ 95%',
    linkedKpiId: 'cleanliness',
    researchLinkEn:
      'Final research synthesis: transforming operational engineering into calm guest hospitality, twilight turndown, and zero-plastic eco mobility.',
    researchLinkAr:
      'الخلاصة الاستراتيجية للبحث: كيف تتحول الهندسة التشغيلية إلى راحة ملموسة للنزيل عبر خدمة المساء الصامتة (Turndown) والعبوات الزجاجية والعربات الكهربائية.',
    howToUseEn:
      'Link peak audit days (≥ 95% across both cleanliness and efficiency) to silent evening turndown and eco refill loops.',
    howToUseAr:
      'عند الشرح أو التطبيق: استعرض هذه النقطة في نهاية العرض مع تحليل نقاط القوة والضعف والتحديات لبيان كيف تحقق الإدارة الحديثة 95% جودة مع تقليل الهدر.',
    problemSignalEn: 'Evening noise complaints or missed 6:00 PM turndown windows reduce guest satisfaction.',
    problemSignalAr: 'إشارة المشكلة: شكاوى من ضوضاء العربات في الممرات مساءً أو تأخر تجهيز الإضاءة والستائر قبل عودة النزلاء.',
    fixActionEn:
      'Deploy silent evening caddies at 4:00 PM alongside battery utility carts and refillable glass dispensers.',
    fixActionAr:
      'خطة العلاج: إطلاق سلال الخدمة المسائية الصامتة الساعة 4:00 مساءً واستبدال العبوات البلاستيكية بأخرى زجاجية مع العربات الكهربائية.',
  },
];

export function getKpiGuideById(id: KpiGuideId): KpiOperationalGuide {
  return KPI_OPERATIONAL_GUIDES.find((g) => g.id === id) ?? KPI_OPERATIONAL_GUIDES[0];
}

export function getMindMapNodeById(id: string): MindMapNodeItem {
  return HOUSEKEEPING_MIND_MAP_NODES.find((n) => n.id === id) ?? HOUSEKEEPING_MIND_MAP_NODES[0];
}

export function applySimulatedMetricIssue(
  data: DailyPerformancePoint[],
  scenario: MetricSimulationScenario
): DailyPerformancePoint[] {
  if (scenario === 'normal') return data;
  return data.map((point, idx) => {
    const isRecentDrop = idx >= Math.max(0, data.length - 5);
    if (!isRecentDrop) return point;
    if (scenario === 'cleanliness-drop') {
      return {
        ...point,
        cleanlinessScore: Number(Math.max(91.2, point.cleanlinessScore - 5.2).toFixed(1)),
      };
    }
    return {
      ...point,
      staffEfficiency: Number(Math.max(82.4, point.staffEfficiency - 8.6).toFixed(1)),
      avgTurnoverMin: point.avgTurnoverMin + 9,
    };
  });
}
