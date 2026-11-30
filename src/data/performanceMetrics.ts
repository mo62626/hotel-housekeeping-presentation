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

export const CLEANLINESS_TARGET_PERCENT = 97.0;
export const EFFICIENCY_TARGET_PERCENT = 90.0;

// Simulated 30-day resort housekeeping dataset (Nov 1 – Nov 30)
export const MONTHLY_HOUSEKEEPING_METRICS: DailyPerformancePoint[] = [
  { dayIndex: 1, dateLabel: 'Nov 01', dateLabelAr: '1 نوفمبر', cleanlinessScore: 95.4, staffEfficiency: 87.2, avgTurnoverMin: 34, suitesAudited: 48, occupancyRate: 74 },
  { dayIndex: 2, dateLabel: 'Nov 02', dateLabelAr: '2 نوفمبر', cleanlinessScore: 95.9, staffEfficiency: 88.5, avgTurnoverMin: 34, suitesAudited: 50, occupancyRate: 78 },
  { dayIndex: 3, dateLabel: 'Nov 03', dateLabelAr: '3 نوفمبر', cleanlinessScore: 96.2, staffEfficiency: 89.1, avgTurnoverMin: 33, suitesAudited: 52, occupancyRate: 81 },
  { dayIndex: 4, dateLabel: 'Nov 04', dateLabelAr: '4 نوفمبر', cleanlinessScore: 95.1, staffEfficiency: 86.8, avgTurnoverMin: 35, suitesAudited: 54, occupancyRate: 84 },
  { dayIndex: 5, dateLabel: 'Nov 05', dateLabelAr: '5 نوفمبر', cleanlinessScore: 94.8, staffEfficiency: 86.4, avgTurnoverMin: 35, suitesAudited: 58, occupancyRate: 88 },
  { dayIndex: 6, dateLabel: 'Nov 06', dateLabelAr: '6 نوفمبر', cleanlinessScore: 96.4, staffEfficiency: 89.8, avgTurnoverMin: 33, suitesAudited: 60, occupancyRate: 90 },
  { dayIndex: 7, dateLabel: 'Nov 07', dateLabelAr: '7 نوفمبر', cleanlinessScore: 96.8, staffEfficiency: 90.3, avgTurnoverMin: 32, suitesAudited: 56, occupancyRate: 86 },
  { dayIndex: 8, dateLabel: 'Nov 08', dateLabelAr: '8 نوفمبر', cleanlinessScore: 96.6, staffEfficiency: 90.6, avgTurnoverMin: 32, suitesAudited: 51, occupancyRate: 77 },
  { dayIndex: 9, dateLabel: 'Nov 09', dateLabelAr: '9 نوفمبر', cleanlinessScore: 97.1, staffEfficiency: 91.2, avgTurnoverMin: 32, suitesAudited: 49, occupancyRate: 75 },
  { dayIndex: 10, dateLabel: 'Nov 10', dateLabelAr: '10 نوفمبر', cleanlinessScore: 97.3, staffEfficiency: 91.8, avgTurnoverMin: 31, suitesAudited: 53, occupancyRate: 82 },
  { dayIndex: 11, dateLabel: 'Nov 11', dateLabelAr: '11 نوفمبر', cleanlinessScore: 96.9, staffEfficiency: 90.9, avgTurnoverMin: 32, suitesAudited: 57, occupancyRate: 86 },
  { dayIndex: 12, dateLabel: 'Nov 12', dateLabelAr: '12 نوفمبر', cleanlinessScore: 96.5, staffEfficiency: 90.1, avgTurnoverMin: 32, suitesAudited: 61, occupancyRate: 91 },
  { dayIndex: 13, dateLabel: 'Nov 13', dateLabelAr: '13 نوفمبر', cleanlinessScore: 97.4, staffEfficiency: 92.0, avgTurnoverMin: 31, suitesAudited: 63, occupancyRate: 93 },
  { dayIndex: 14, dateLabel: 'Nov 14', dateLabelAr: '14 نوفمبر', cleanlinessScore: 97.6, staffEfficiency: 92.4, avgTurnoverMin: 31, suitesAudited: 58, occupancyRate: 87 },
  { dayIndex: 15, dateLabel: 'Nov 15', dateLabelAr: '15 نوفمبر', cleanlinessScore: 97.5, staffEfficiency: 92.7, avgTurnoverMin: 30, suitesAudited: 52, occupancyRate: 79 },
  { dayIndex: 16, dateLabel: 'Nov 16', dateLabelAr: '16 نوفمبر', cleanlinessScore: 97.8, staffEfficiency: 93.1, avgTurnoverMin: 30, suitesAudited: 50, occupancyRate: 76 },
  { dayIndex: 17, dateLabel: 'Nov 17', dateLabelAr: '17 نوفمبر', cleanlinessScore: 97.9, staffEfficiency: 93.4, avgTurnoverMin: 30, suitesAudited: 54, occupancyRate: 83 },
  { dayIndex: 18, dateLabel: 'Nov 18', dateLabelAr: '18 نوفمبر', cleanlinessScore: 97.4, staffEfficiency: 92.6, avgTurnoverMin: 31, suitesAudited: 59, occupancyRate: 89 },
  { dayIndex: 19, dateLabel: 'Nov 19', dateLabelAr: '19 نوفمبر', cleanlinessScore: 98.1, staffEfficiency: 93.9, avgTurnoverMin: 29, suitesAudited: 62, occupancyRate: 92 },
  { dayIndex: 20, dateLabel: 'Nov 20', dateLabelAr: '20 نوفمبر', cleanlinessScore: 98.3, staffEfficiency: 94.3, avgTurnoverMin: 29, suitesAudited: 64, occupancyRate: 94 },
  { dayIndex: 21, dateLabel: 'Nov 21', dateLabelAr: '21 نوفمبر', cleanlinessScore: 98.0, staffEfficiency: 93.8, avgTurnoverMin: 29, suitesAudited: 57, occupancyRate: 85 },
  { dayIndex: 22, dateLabel: 'Nov 22', dateLabelAr: '22 نوفمبر', cleanlinessScore: 97.9, staffEfficiency: 93.6, avgTurnoverMin: 30, suitesAudited: 51, occupancyRate: 78 },
  { dayIndex: 23, dateLabel: 'Nov 23', dateLabelAr: '23 نوفمبر', cleanlinessScore: 98.2, staffEfficiency: 94.5, avgTurnoverMin: 29, suitesAudited: 53, occupancyRate: 80 },
  { dayIndex: 24, dateLabel: 'Nov 24', dateLabelAr: '24 نوفمبر', cleanlinessScore: 98.5, staffEfficiency: 95.0, avgTurnoverMin: 28, suitesAudited: 56, occupancyRate: 84 },
  { dayIndex: 25, dateLabel: 'Nov 25', dateLabelAr: '25 نوفمبر', cleanlinessScore: 98.4, staffEfficiency: 94.8, avgTurnoverMin: 28, suitesAudited: 60, occupancyRate: 90 },
  { dayIndex: 26, dateLabel: 'Nov 26', dateLabelAr: '26 نوفمبر', cleanlinessScore: 98.7, staffEfficiency: 95.4, avgTurnoverMin: 28, suitesAudited: 65, occupancyRate: 94 },
  { dayIndex: 27, dateLabel: 'Nov 27', dateLabelAr: '27 نوفمبر', cleanlinessScore: 98.9, staffEfficiency: 95.8, avgTurnoverMin: 27, suitesAudited: 66, occupancyRate: 95 },
  { dayIndex: 28, dateLabel: 'Nov 28', dateLabelAr: '28 نوفمبر', cleanlinessScore: 98.6, staffEfficiency: 95.3, avgTurnoverMin: 28, suitesAudited: 59, occupancyRate: 88 },
  { dayIndex: 29, dateLabel: 'Nov 29', dateLabelAr: '29 نوفمبر', cleanlinessScore: 99.0, staffEfficiency: 96.1, avgTurnoverMin: 27, suitesAudited: 55, occupancyRate: 83 },
  { dayIndex: 30, dateLabel: 'Nov 30', dateLabelAr: '30 نوفمبر', cleanlinessScore: 99.1, staffEfficiency: 96.4, avgTurnoverMin: 27, suitesAudited: 58, occupancyRate: 86 },
];

export const SHIFT_PERFORMANCE_BREAKDOWN: ShiftPerformanceBreakdown[] = [
  {
    id: 'am-public',
    shiftLabel: 'AM Public',
    shiftLabelAr: 'صباحي عام',
    windowLabel: '6:00 AM – 2:30 PM',
    windowLabelAr: '6:00 صباحاً – 2:30 مساءً',
    cleanlinessScore: 98.2,
    staffEfficiency: 94.1,
    suitesHandled: 190,
  },
  {
    id: 'am-suites',
    shiftLabel: 'AM Suites',
    shiftLabelAr: 'صباحي أجنحة',
    windowLabel: '8:00 AM – 4:30 PM',
    windowLabelAr: '8:00 صباحاً – 4:30 مساءً',
    cleanlinessScore: 97.6,
    staffEfficiency: 92.8,
    suitesHandled: 840,
  },
  {
    id: 'handover',
    shiftLabel: 'Handover',
    shiftLabelAr: 'التسليم',
    windowLabel: '3:30 PM – 4:30 PM',
    windowLabelAr: '3:30 مساءً – 4:30 مساءً',
    cleanlinessScore: 98.5,
    staffEfficiency: 95.7,
    suitesHandled: 165,
  },
  {
    id: 'pm-turndown',
    shiftLabel: 'PM Evening',
    shiftLabelAr: 'مسائي',
    windowLabel: '4:00 PM – 11:30 PM',
    windowLabelAr: '4:00 مساءً – 11:30 مساءً',
    cleanlinessScore: 97.9,
    staffEfficiency: 93.4,
    suitesHandled: 520,
  },
  {
    id: 'night-crew',
    shiftLabel: 'Night Crew',
    shiftLabelAr: 'ليلي',
    windowLabel: '11:00 PM – 7:00 AM',
    windowLabelAr: '11:00 مساءً – 7:00 صباحاً',
    cleanlinessScore: 98.6,
    staffEfficiency: 94.8,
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
    targetLabel: 'Target ≥ 97.0%',
    targetLabelAr: 'الهدف ≥ 97.0%',
    researchRelationEn:
      'Measures the core objective of the research: scientifically verified hygiene across lobbies, suites, bathrooms, and linens (Slides 01, 03, 05, 07).',
    researchRelationAr:
      'يقيس الهدف الرئيسي للبحث: جودة التعقيم والنظافة الدقيقة للبهو والغرف والحمامات والمفروشات (الشرائح 01، 03، 05، 07).',
    howToUseEn:
      'Review this score daily after 3:30 PM supervisor tablet audits. Compare the trend line against the 97% dashed target line and filter "≥ 97% Days Only" to spot weak days.',
    howToUseAr:
      'راجع المؤشر يومياً بعد تدقيق مشرفي الطوابق الساعة 3:30 مساءً؛ قارن المنحنى بخط الهدف 97% واستخدم فلتر الأيام لاكتشاف أي هبوط في الجودة.',
    problemTriggerEn: 'Alert if Cleanliness drops below 97.0% for 2 consecutive days.',
    problemTriggerAr: 'تنبيه مشكلة إذا انخفضت نسبة النظافة عن 97.0% ليومين متتاليين.',
    rootCauseEn:
      'Rushed disinfectant contact time, mixed microfiber cloths, or skipped shower-glass squeegee drying.',
    rootCauseAr:
      'الاستعجال دون ترك زمن التلامس للمعقم، أو خلط فوط الألوان، أو إهمال تجفيف زجاج الحمام بالممسحة المطاطية.',
    fixSteps: [
      {
        step: 1,
        en: 'Isolate the lagging floor via supervisor PMS tablet & run a 5-point UV/white-glove spot audit.',
        ar: 'حدد الطابق الأقل تقييماً عبر تابلت المشرف وأعد الفحص بالقفاز الأبيض وضوء UV على 5 نقاط حرجة.',
      },
      {
        step: 2,
        en: 'Re-enforce 4-color microfiber separation (red wet-zone, turquoise vanity) and full sanitizer contact time.',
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
    titleAr: 'مؤشر كفاءة طاقم العمل',
    targetLabel: 'SLA Goal ≥ 90.0%',
    targetLabelAr: 'الهدف التشغيلي ≥ 90.0%',
    researchRelationEn:
      'Connects manpower planning & AM↔PM shift choreography (Slides 02, 09, 10) to on-time suite release before guest check-in.',
    researchRelationAr:
      'يربط تخطيط القوى العاملة وتنسيق ورديات الصباح والمساء (الشرائح 02، 09، 10) بنسبة إنجاز الغرف في الوقت المحدد قبل التسكين.',
    howToUseEn:
      'Compare AM Suites vs PM Evening bars in the 12-Hour Shift Chart. Watch if efficiency dips below 90% during high occupancy (>88%) or 3:30 PM handover.',
    howToUseAr:
      'قارن أعمدة شيفت الصباح بالمساء في رسم الورديات (12 ساعة)؛ وراقب انخفاض الكفاءة عن 90% وقت ارتفاع الإشغال أو أثناء تسليم 3:30 مساءً.',
    problemTriggerEn: 'Alert if Staff Efficiency drops below 90.0% or lags during PM shift.',
    problemTriggerAr: 'تنبيه مشكلة إذا هبطت الكفاءة عن 90.0% أو تأخر تسليم غرف المساء.',
    rootCauseEn:
      'Unbalanced trolley par-stock causing repeated hallway trips, or incomplete 3:30 PM AM↔PM handover logs.',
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
        en: 'Pair 2 attendants on VIP/king checkouts and dispatch the Floor Houseman to strip soiled rooms ahead.',
        ar: 'شكّل ثنائيات لتنظيف الأجنحة الكبيرة وأرسل عامل الممرات لسحب الغسيل المتسخ مسبقاً لتسريع الإنجاز.',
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
      'Links room craft workflow (clockwise cleaning, triple sheeting, on-premises laundry flow in Slides 04 & 06) directly to turnover speed.',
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
      'Validates the supervisor control loop in the research (Slide 07 PMS sign-off & Spot-the-Mistake audits) ensuring zero defects reach guests.',
    researchRelationAr:
      'يؤكد حلقة الرقابة الإدارية في البحث (اعتماد المشرف على نظام PMS وفحص الأخطاء) لمنع وصول أي خطأ للنزيل.',
    howToUseEn:
      'Compare Suites Audited count against occupancy volume in tooltips to verify supervisors are not skipping inspections during peak weekends.',
    howToUseAr:
      'قارن عدد الأجنحة المفحوصة بنسبة الإشغال اليومية للتأكد من أن المشرفين لا يتخطون فحص الجودة في أيام الذروة.',
    problemTriggerEn: 'Alert if daily audit coverage drops or repeated mistakes appear in Spot Audit.',
    problemTriggerAr: 'تنبيه مشكلة إذا انخفض عدد الغرف المفحوصة أو تكررت نفس الأخطاء في الفحص.',
    rootCauseEn:
      'Supervisors overloaded (>40 rooms each) or bypassing Spot-the-Mistake final visual scan.',
    rootCauseAr:
      'ضغط زائد على المشرفين (أكثر من 40 غرفة للمشرف) أو الاعتماد على الاتصال الشفهي بدلاً من قائمة الفحص البصرية.',
    fixSteps: [
      {
        step: 1,
        en: 'Cap supervisor zone load at 35 suites max and assign the Executive Housekeeper to peak floor spot checks.',
        ar: 'ثبّت نصاب المشرف عند 35 جناحاً كحد أقصى مع مشاركة مدير القسم في الفحص العشوائي وقت الذروة.',
      },
      {
        step: 2,
        en: 'Run the 5-point visual Spot-the-Mistake checklist at the doorway before flipping PMS status to Inspected.',
        ar: 'نفّذ قائمة الـ 5 أخطاء البصرية من عند الباب قبل تحويل حالة الغرفة على النظام إلى "جاهزة للتسكين".',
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
    title: 'Public Areas & Trolley Logistics',
    titleAr: 'المناطق العامة وتجهيز العربة',
    slidesRef: 'Slides 01–02',
    slidesRefAr: 'الشريحتان 01–02',
    kpiImpact: 'Staff Efficiency % · First Impression',
    kpiImpactAr: 'يرفع كفاءة الطاقم · الانطباع الأول',
    linkedKpiId: 'efficiency',
    researchLinkEn:
      'Demonstrates how front-of-house readiness and engineered mobile par-stock eliminate wasted footsteps in hotel housekeeping.',
    researchLinkAr:
      'يوضح كيف يقلل تجهيز المناطق العامة فجراً وتنظيم عربة الخدمة (Par Stock) من الهدر الزمني في عمليات الإشراف الداخلي.',
    howToUseEn:
      'Track morning shift readiness (6:00 AM) and verify trolleys leave the pantry fully stocked at 7:45 AM.',
    howToUseAr:
      'يُستخدم بمتابعة جاهزية البهو 6:00 صباحاً والتأكد من خروج العربات كاملة المخزون الساعة 7:45 صباحاً.',
    problemSignalEn: 'Trolley trips back to linen closet drop efficiency below 90%.',
    problemSignalAr: 'عودة الموظف المتكررة للمخزن تهبط بالكفاءة تحت 90%.',
    fixActionEn:
      'Re-stock corridor par-stock cart before 7:45 AM & assign Floor Houseman for mid-shift linen runs.',
    fixActionAr:
      'التنفيذ: فحص مخزون العربة قبل 7:45 صباحاً وتكليف عامل الممرات بتوصيل المناشف أثناء الوردية.',
  },
  {
    id: 'sanitization-wet',
    side: 'left',
    order: 2,
    title: 'Sanitization & Spa Wet Zone',
    titleAr: 'التعقيم العلمي وتلميع الحمام',
    slidesRef: 'Slides 03 & 05',
    slidesRefAr: 'الشريحتان 03 و 05',
    kpiImpact: 'Hotel Cleanliness Score ≥ 97%',
    kpiImpactAr: 'يحقق درجة النظافة ≥ 97%',
    linkedKpiId: 'cleanliness',
    researchLinkEn:
      'Core hygiene pillar of the research: scientific contact time, color-coded microfiber isolation, and zero-spot bathroom detailing.',
    researchLinkAr:
      'الركيزة الصحية للبحث: زمن تلامس المعقم، فصل الفوط بالألوان، وخلو زجاج الحمام والكروم من أي بقعة ماء.',
    howToUseEn:
      'Monitor daily Cleanliness Audit %; any dip immediately points to chemical contact time or wet-zone detailing gaps.',
    howToUseAr:
      'يُستخدم بمراقبة مؤشر النظافة اليومي؛ فأي تراجع يشير فوراً لخلل في زمن التعقيم أو تفاصيل الحمام.',
    problemSignalEn: 'Cleanliness audit drops < 97% due to soap streaks or cross-use cloths.',
    problemSignalAr: 'هبوط درجة النظافة عن 97% بسبب آثار الصابون أو خلط الفوط.',
    fixActionEn:
      'Enforce red-cloth wet-zone rule, silicone shower squeegee pass, and ATP hygiene swab spot-checks.',
    fixActionAr:
      'التنفيذ: إلزام الفوط الحمراء للحمام فقط، والتجفيف بممسحة السيليكون، وفحص عشوائي بجهاز ATP.',
  },
  {
    id: 'suite-laundry',
    side: 'left',
    order: 3,
    title: 'Suite Craft & Thermal Laundry',
    titleAr: 'تجهيز الأجنحة والمغسلة الحرارية',
    slidesRef: 'Slides 04 & 06',
    slidesRefAr: 'الشريحتان 04 و 06',
    kpiImpact: 'Mean Suite Turnaround (27–35m)',
    kpiImpactAr: 'يضبط زمن التجهيز (27–35 د)',
    linkedKpiId: 'turnaround',
    researchLinkEn:
      'Unites 45° hospital-corner bed craft and clockwise room cleaning with 180°C on-premises laundry turnaround.',
    researchLinkAr:
      'يربط إتقان طي السرير بزاوية 45° ومنهجية التنظيف الدائري مع كفاءة المغسلة الداخلية عند 180°م.',
    howToUseEn:
      'Read average turnaround minutes in tooltip KPIs alongside laundry shift overlap (2:00 PM–3:30 PM).',
    howToUseAr:
      'يُستخدم بمتابعة متوسط دقائق تجهيز الغرفة مقارنةً بتدفق المفروشات النظيفة من المغسلة.',
    problemSignalEn: 'Suite turnaround slows past 35 min waiting for fresh pressed sheets.',
    problemSignalAr: 'تجاوز زمن تجهيز الجناح 35 دقيقة بسبب تأخر الملاءات النظيفة.',
    fixActionEn:
      'Run 1:30 PM express flatwork steam batch and pair 2 attendants on king checkout suites.',
    fixActionAr:
      'التنفيذ: تشغيل دورة بخار سريعة الساعة 1:30 مساءً وتشغيل ثنائيات على أجنحة المغادرة.',
  },
  {
    id: 'qa-audit',
    side: 'right',
    order: 1,
    title: 'White-Glove QA & Spot Check',
    titleAr: 'فحص القفاز الأبيض وكشف الأخطاء',
    slidesRef: 'Slide 07 · AI Audit',
    slidesRefAr: 'الشريحة 07 · فحص الأخطاء',
    kpiImpact: 'Suites Audited · Zero Defect Gate',
    kpiImpactAr: 'الغرف المفحوصة · بوابة منع الأخطاء',
    linkedKpiId: 'audits',
    researchLinkEn:
      'Quality control gate of the research: independent supervisor white-glove + PMS digital verification before room release.',
    researchLinkAr:
      'بوابة ضبط الجودة في البحث: التدقيق المستقل بالقفاز الأبيض والتابلت قبل إعلان جاهزية الغرفة للاستقبال.',
    howToUseEn:
      'Verify audited suite count matches daily occupancy and review recurring mistakes in the AI Spot-Audit section.',
    howToUseAr:
      'يُستخدم بمطابقة عدد الغرف المفحوصة مع الإشغال ومراجعة الأخطاء الـ 5 الشائعة في قسم الفحص.',
    problemSignalEn: 'Missed items (open drawers, spray bottles, crooked pillows) pass to guests.',
    problemSignalAr: 'وصول أخطاء بصرية للنزيل (درج مفتوح، زجاجة منسية، وسادة مائلة).',
    fixActionEn:
      'Mandate 5-checkpoint doorway scan & white-glove check before clicking Inspected on PMS tablet.',
    fixActionAr:
      'التنفيذ: مسح بصري إلزامي للنقاط الخمس عند الباب وفحص القفاز الأبيض قبل اعتماد الغرفة على النظام.',
  },
  {
    id: 'shift-handover',
    side: 'right',
    order: 2,
    title: '12h AM ↔ PM Shift Handover',
    titleAr: 'تسليم الورديات الصباحي ↔ المسائي',
    slidesRef: 'Shift Timeline (3:30–4:30 PM)',
    slidesRefAr: 'جدول الورديات (3:30–4:30 م)',
    kpiImpact: 'AM vs PM Continuity %',
    kpiImpactAr: 'استمرارية كفاءة الصباح والمساء',
    linkedKpiId: 'efficiency',
    researchLinkEn:
      'Shows how 12-hour AM (6:00 AM–4:30 PM) and PM (4:00 PM–11:30 PM) teams synchronize via 4 documented handover steps.',
    researchLinkAr:
      'يوضح آلية ربط ورديات الـ 12 ساعة (صباحاً ومساءً) عبر 4 خطوات تسليم موثقة دون انقطاع في الخدمة.',
    howToUseEn:
      'Compare AM Suites vs PM Evening bars in the Recharts Shift Chart to detect handover bottlenecks.',
    howToUseAr:
      'يُستخدم بمقارنة أداء شيفت الصباح بالمساء في الرسم البياني لاكتشاف أي تعطل أثناء التسليم.',
    problemSignalEn: 'PM Evening efficiency falls behind when DND rooms or keys are undocumented.',
    problemSignalAr: 'انخفاض كفاءة المساء عند نسيان تسجيل غرف "عدم الإزعاج" أو المفاتيح.',
    fixActionEn:
      'Complete Steps 01–04 of the 3:30 PM–4:30 PM handover log with signed PMS key & cart transfer.',
    fixActionAr:
      'التنفيذ: إتمام خطوات التسليم (01–04) من 3:30 إلى 4:30 مساءً بتوقيع استلام المفاتيح والعربات.',
  },
  {
    id: 'guest-eco',
    side: 'right',
    order: 3,
    title: 'Guest Delight, Turndown & Eco',
    titleAr: 'تجربة النزيل والخدمة المسائية والاستدامة',
    slidesRef: 'Slides 08–10',
    slidesRefAr: 'الشرائح 08–10',
    kpiImpact: 'Peak QA ≥ 98.5% · Eco Synergy',
    kpiImpactAr: 'ذروة الجودة ≥ 98.5% · استدامة',
    linkedKpiId: 'cleanliness',
    researchLinkEn:
      'Final outcome of the research: turning operational precision into emotional guest comfort, twilight turndown, and zero-emission sustainability.',
    researchLinkAr:
      'الخلاصة النهائية للبحث: تحويل دقة العمليات إلى سعادة النزيل وخدمة الغسق المسائية واستدامة العربات الكهربائية.',
    howToUseEn:
      'Observe how top-performing days (≥98.5%) align with full 10-minute turndown execution and eco-cart supply flow.',
    howToUseAr:
      'يُستخدم بربط أيام الذروة (≥98.5%) بالتنفيذ الكامل لخدمة المساء وانسيابية التزويد الكهربائي الصامت.',
    problemSignalEn: 'Evening guest satisfaction dips due to noisy carts or missed 6:00 PM turndown.',
    problemSignalAr: 'شكاوى إزعاج مسائية أو تأخر تجهيز الغرف قبل عودة النزلاء.',
    fixActionEn:
      'Deploy silent turndown baskets at 4:00 PM and electric utility buggies with refillable glass kits.',
    fixActionAr:
      'التنفيذ: إطلاق سلال الخدمة الصامتة 4:00 مساءً واستخدام العربات الكهربائية والعبوات الزجاجية المعاد تعبئتها.',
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
