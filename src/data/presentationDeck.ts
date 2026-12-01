import type { QuizQuestion, RadarMetricAxis } from '../utils/presentationLogic';

export type SlideTemplateType =
  | 'content-photo'
  | 'content-matrix'
  | 'shift-timeline'
  | 'mindmap-kpi'
  | 'mindmap-network'
  | 'simulator-radar'
  | 'mistake-lab'
  | 'swot-matrix'
  | 'glossary'
  | 'references'
  | 'quiz-finale';

export interface ResearchAxis {
  id: string;
  numberLabel: string;
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
  slideRangeLabel: string;
  startSlide: number;
  endSlide: number;
  accentClass: string;
}

export interface ContentCardItem {
  highlightId: string;
  titleEn: string;
  titleAr: string;
  bodyEn: string;
  bodyAr: string;
  metricBadge?: string;
  refNumbers?: number[];
  tone?: 'emerald' | 'sky' | 'amber' | 'neutral';
}

export interface ComparisonRow {
  highlightId: string;
  criterionEn: string;
  criterionAr: string;
  colAEn: string;
  colAAr: string;
  colBEn: string;
  colBAr: string;
  refNumber?: number;
}

export interface DeckSlide {
  id: number; // 1..18
  axisId: string;
  template: SlideTemplateType;
  kickerEn: string;
  kickerAr: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  primaryRefNumber?: number;
  image?: {
    src: string;
    alt: string;
    figureLabel: string;
    captionEn: string;
    captionAr: string;
  };
  cards?: ContentCardItem[];
  comparison?: {
    headerAEn: string;
    headerAAr: string;
    headerBEn: string;
    headerBAr: string;
    rows: ComparisonRow[];
  };
  speakerNotesEn: string;
  speakerNotesAr: string;
  suggestedSec: number;
}

export interface AcademicReferenceItem {
  number: number;
  citationEn: string;
  citationAr: string;
  categoryEn: string;
  categoryAr: string;
  backLinks: {
    slideId: number;
    highlightId: string;
    labelEn: string;
    labelAr: string;
  }[];
}

export interface GlossaryEntry {
  id: string;
  termEn: string;
  phonetic: string;
  category: 'operations' | 'hygiene' | 'laundry' | 'quality';
  categoryLabelEn: string;
  categoryLabelAr: string;
  definitionEn: string;
  definitionAr: string;
}

export interface NetworkMapNode {
  id: string;
  group: 'core' | 'guest' | 'support' | 'sustainability';
  xPercent: number;
  yPercent: number;
  titleEn: string;
  titleAr: string;
  roleEn: string;
  roleAr: string;
  slaEn: string;
  slaAr: string;
  failureImpactEn: string;
  failureImpactAr: string;
}

export const RESEARCH_COVER_DATA = {
  versionTag: 'RESEARCH EDITION · v4.0 · 18 SLIDES',
  titleMainEn: 'Operational Excellence in Hotel ',
  titleAccentEn: '(Housekeeping Operations)',
  titleAr: 'التميز التشغيلي في عمليات الإشراف الداخلي بالضيافة والفنادق',
  descriptionEn:
    'An analytical and applied research study examining front-of-house readiness, 4-color microbial sanitization, 180°C steam laundry, 12-hour AM↔PM shift handovers, white-glove PMS verification, and zero-defect room auditing.',
  descriptionAr:
    'دراسة بحثية تطبيقية متكاملة تتناول جاهزية المناطق العامة، والتعقيم العلمي بأربعة ألوان، والمغسلة الحرارية عند 180 درجة، وإدارة ورديات الـ 12 ساعة، وفحص الجودة الرقمي، وكشف الأخطاء البصرية لتحقيق معايير الضيافة العالمية.',
  institutions: [
    {
      id: 'hosp-dept',
      nameEn: 'Faculty of Hospitality & Tourism Management',
      nameAr: 'كلية إدارة الضيافة والعمليات الفندقية',
      type: 'academic',
    },
    {
      id: 'qa-lab',
      nameEn: 'Housekeeping Quality & Standards Unit',
      nameAr: 'وحدة أبحاث جودة الإشراف الداخلي',
      type: 'research',
    },
  ],
  researchers: [
    'Hospitality Operations Research Team',
    'Lead Presenter: Housekeeping Operations Study Group',
  ],
  researchersAr: 'فريق أبحاث عمليات الإشراف الداخلي والضيافة',
  supervisors: [
    'Academic Advisory · Hospitality Quality & Ergonomics',
    'Operations Audit & Hygiene Standards Review Board',
  ],
  supervisorsAr: 'لجنة الإشراف الأكاديمي ومراجعة معايير الجودة الفندقية',
};

export const RESEARCH_AXES: ResearchAxis[] = [
  {
    id: 'axis-1',
    numberLabel: '01',
    titleEn: 'Foundations & Hygiene',
    titleAr: 'التأصيل والتعقيم',
    descEn: 'Public zones, trolley logistics & 4-color sanitation.',
    descAr: 'المناطق العامة، عربة الخدمة، ونظام التعقيم الرباعي.',
    slideRangeLabel: 'Slides 01–03',
    startSlide: 1,
    endSlide: 3,
    accentClass: 'text-emerald-600 dark:text-[#39FF14]',
  },
  {
    id: 'axis-2',
    numberLabel: '02',
    titleEn: 'Room Craft & Laundry',
    titleAr: 'الأجنحة والمغسلة',
    descEn: 'Triple sheeting, spa wet zones & 180°C laundry.',
    descAr: 'تجهيز الأسرّة، تلميع الحمامات، والكي الحراري 180°م.',
    slideRangeLabel: 'Slides 04–06',
    startSlide: 4,
    endSlide: 6,
    accentClass: 'text-sky-600 dark:text-sky-400',
  },
  {
    id: 'axis-3',
    numberLabel: '03',
    titleEn: 'QA, Shifts & Mind Map',
    titleAr: 'الجودة والورديات',
    descEn: 'White-glove PMS audit, 12h shifts & KPI mind map.',
    descAr: 'فحص القفاز الأبيض، تسليم 12 ساعة، والخريطة الذهنية.',
    slideRangeLabel: 'Slides 07–09',
    startSlide: 7,
    endSlide: 9,
    accentClass: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    id: 'axis-4',
    numberLabel: '04',
    titleEn: 'Guest Flow & Network',
    titleAr: 'تجربة النزيل والشبكة',
    descEn: 'Welcome styling, turndown & inter-dept SVG map.',
    descAr: 'الترحيب، الخدمة المسائية، وخريطة العلاقات الفندقية.',
    slideRangeLabel: 'Slides 10–12',
    startSlide: 10,
    endSlide: 12,
    accentClass: 'text-amber-600 dark:text-amber-400',
  },
  {
    id: 'axis-5',
    numberLabel: '05',
    titleEn: 'Simulator, Errors & SWOT',
    titleAr: 'المحاكي والأخطاء',
    descEn: 'Radar KPI simulator, 10-error audit lab & SWOT.',
    descAr: 'محاكي الرادار، مختبر الـ 10 أخطاء، ومصفوفة SWOT.',
    slideRangeLabel: 'Slides 13–15',
    startSlide: 13,
    endSlide: 15,
    accentClass: 'text-indigo-600 dark:text-indigo-400',
  },
  {
    id: 'axis-6',
    numberLabel: '06',
    titleEn: 'Glossary, Refs & Quiz',
    titleAr: 'المصطلحات والتقييم',
    descEn: 'Bilingual glossary, bidirectional refs & 5-Q test.',
    descAr: 'القاموس التفاعلي، المراجع المترابطة، والاختبار.',
    slideRangeLabel: 'Slides 16–18',
    startSlide: 16,
    endSlide: 18,
    accentClass: 'text-teal-600 dark:text-teal-300',
  },
];

export const PRESENTATION_DECK_SLIDES: DeckSlide[] = [
  // ================= AXIS 1: Slides 1-3 =================
  {
    id: 1,
    axisId: 'axis-1',
    template: 'content-photo',
    kickerEn: 'Axis 01 · Concept & First Impression',
    kickerAr: 'المحور 01 · التأصيل المفاهيمي والانطباع الأول',
    titleEn: 'Conceptual Foundation & Public Area Readiness',
    titleAr: 'التأصيل العلمي للإشراف الداخلي وجاهزية المناطق العامة',
    subtitleEn:
      'Housekeeping transforms physical hospitality spaces into safe, spotless environments that protect guest health and hotel revenue.',
    subtitleAr:
      'يحوّل الإشراف الداخلي مرافق الضيافة إلى بيئة نظيفة وآمنة علمياً تصنع الانطباع الأول وتدعم رضا النزلاء.',
    primaryRefNumber: 1,
    image: {
      src: '/src/assets/images/hk_aquatic_lobby_1795937939073.jpg',
      alt: 'Spotless hotel atrium lobby with indoor pool and honed travertine marble floor',
      figureLabel: 'FIG 1.1 · DAWN LOBBY AUDIT',
      captionEn: '6:00 AM Dawn Readiness: dry dust-mopping, rotary marble buffing & pool grating check.',
      captionAr: 'جاهزية الفجر (6:00 صباحاً): مسح جاف وتلميع للرخام وفحص محيط المسبح قبل وصول النزلاء.',
    },
    cards: [
      {
        highlightId: 's1-foh',
        titleEn: 'Front-of-House Precision (6:00 AM – 2:30 PM)',
        titleAr: 'دقة المناطق الأمامية (6:00 صباحاً – 2:30 مساءً)',
        bodyEn:
          '5–6 morning attendants sanitize elevator panels, buff travertine marble, wipe atrium glazing streak-free, and align seating symmetrically before breakfast.',
        bodyAr:
          'يقوم 5–6 موظفين صباحاً بتعقيم أزرار المصاعد وصقل الرخام وتلميع الواجهات الزجاجية وترتيب المقاعد بتناظر قبل الإفطار.',
        metricBadge: '90-Min Touch Loop',
        refNumbers: [1],
        tone: 'emerald',
      },
      {
        highlightId: 's1-boh',
        titleEn: 'Back-of-House Operational Backbone',
        titleAr: 'البنية التشغيلية للمناطق الخلفية',
        bodyEn:
          'Coordinated night crews (11:00 PM – 7:00 AM) hand over floor logbooks, charged scrubbers, and spotless service corridors at dawn without interrupting guest sleep.',
        bodyAr:
          'يسلم فريق الليل (11:00 مساءً – 7:00 صباحاً) سجل الفجر والمعدات المشحونة والممرات الخلفية المعقمة دون أي إزعاج.',
        metricBadge: 'Zero Guest Disruption',
        refNumbers: [2],
        tone: 'sky',
      },
      {
        highlightId: 's1-impact',
        titleEn: 'Direct Link to Hospitality Quality KPIs',
        titleAr: 'الارتباط المباشر بمؤشرات الأداء الفندقي',
        bodyEn:
          'Cleanliness accounts for over 40% of verified guest review variance—making preventive public-area upkeep a revenue-protecting discipline.',
        bodyAr:
          'تمثل النظافة المحرك الأول لتقييمات الضيوف، مما يجعل الصيانة الوقائية للمناطق العامة عنصراً استراتيجياً أساسياً.',
        metricBadge: 'Target ≥ 95.0%',
        refNumbers: [1, 6],
        tone: 'amber',
      },
    ],
    speakerNotesEn:
      'Welcome to Housekeeping Operations. Notice how sunrise lobby upkeep connects 11 PM night crews with 6 AM public-area staff through structured checklists.',
    speakerNotesAr:
      'أهلاً بكم في عرض عمليات الإشراف الداخلي. لاحظوا كيف يربط تنظيف البهو فجراً بين فريق الليل وفريق الصباح عبر سجلات دقيقة.',
    suggestedSec: 55,
  },
  {
    id: 2,
    axisId: 'axis-1',
    template: 'content-matrix',
    kickerEn: 'Axis 01 · Logistics & Par-Stock Control',
    kickerAr: 'المحور 01 · لوجستيات العربة والمخزون القياسي',
    titleEn: 'Service Trolley Engineering & Corridor Etiquette',
    titleAr: 'هندسة عربة الخدمة (Par Stock) وإتيكيت الممرات',
    subtitleEn:
      'A fully balanced 3.5x–4.0x par-stock trolley eliminates wasted pantry trips and accelerates room turnover.',
    subtitleAr:
      'التجهيز المتوازن لعربة الخدمة بمعدل مخزون 3.5 إلى 4 أضعاف يمنع ضياع الوقت في العودة المتكررة للمخازن.',
    primaryRefNumber: 2,
    image: {
      src: '/src/assets/images/hk_trolley_corridor_1795937940781.jpg',
      alt: 'Organized brushed-steel housekeeping trolley positioned flush against a hotel corridor wall',
      figureLabel: 'FIG 1.2 · TROLLEY STANDARD',
      captionEn: 'Heavy soiled canvas bag rear-mounted, clean pressed linens stacked center, locked chemical caddy.',
      captionAr: 'كيس الغسيل المتسخ في الخلف، المفروشات المكوية بالمنتصف، وسلة المنظفات مؤمنة.',
    },
    comparison: {
      headerAEn: 'Standard Operating Protocol',
      headerAAr: 'المعيار التشغيلي الصحيح',
      headerBEn: 'Common Field Deviation',
      headerBAr: 'الخطأ الميداني الشائع',
      rows: [
        {
          highlightId: 's2-park',
          criterionEn: 'Corridor Parking Side',
          criterionAr: 'تموضع العربة بالممر',
          colAEn: 'Flush to service wall, never blocking guest doors or fire exits',
          colAAr: 'ملاصقة لجدار الخدمة دون إعاقة الأبواب أو مخارج الطوارئ',
          colBEn: 'Parked diagonally in corridor center obstructing luggage & emergency paths',
          colBAr: 'وقوف مائل في منتصف الممر يعيق حركة الحقائب والسلامة',
          refNumber: 2,
        },
        {
          highlightId: 's2-par',
          criterionEn: '7:45 AM Par Stocking',
          criterionAr: 'جرد المخزون 7:45 صباحاً',
          colAEn: 'Full 12–14 suite kit loaded once before rollout (3.5x–4.0x linen cycle)',
          colAAr: 'تجهيز كامل يكفي 12–14 جناحاً قبل البدء (دورة 3.5–4 أضعاف)',
          colBEn: 'Half-stocked morning trolley forcing 6–8 min extra closet trips per suite',
          colBAr: 'نقص المناشف والمواد مما يضيف 6–8 دقائق ضائعة لكل غرفة',
          refNumber: 3,
        },
        {
          highlightId: 's2-chem',
          criterionEn: 'Chemical Isolation',
          criterionAr: 'عزل المواد الكيميائية',
          colAEn: 'Labeled bottles locked on lower caddy tray separate from fresh linen',
          colAAr: 'زجاجات ملصقة ومعزولة بالأسفل بعيداً تماماً عن المناشف النظيفة',
          colBEn: 'Open sprays resting near clean towels or brought inside guest drinking tables',
          colBAr: 'وضع البخاخات بجانب الفوط النظيفة أو أكواب النزلاء',
          refNumber: 4,
        },
      ],
    },
    speakerNotesEn:
      'Observe the parked trolley flush to the wall. Pre-shift par stocking prevents Efficiency drops below our 95% benchmark.',
    speakerNotesAr:
      'تأملوا وقوف العربة بمحاذاة الجدار. تجهيز المخزون قبل البدء يمنع هبوط كفاءة الطاقم تحت هدف 95%.',
    suggestedSec: 55,
  },
  {
    id: 3,
    axisId: 'axis-1',
    template: 'content-photo',
    kickerEn: 'Axis 01 · Infection Prevention Science',
    kickerAr: 'المحور 01 · علم التعقيم ومنع العدوى',
    titleEn: 'Microbial Sanitization Protocol & 4-Color Microfiber System',
    titleAr: 'بروتوكول التعقيم العلمي ونظام فوط المايكروفايبر الرباعي',
    subtitleEn:
      'Scientific hygiene relies on chemical dwell time (≥ 60 seconds), neutral pH, ATP swab verification (< 250 RLU), and strict color isolation.',
    subtitleAr:
      'التعقيم الحقيقي يعتمد على زمن بقاء المعقم (60 ثانية فأكثر) وقياس الـ ATP وعزل الألوان الأربعة لمنع انتقال الجراثيم.',
    primaryRefNumber: 4,
    image: {
      src: '/src/assets/images/hk_sanitization_protocol_1795939043817.jpg',
      alt: 'Gloved housekeeping attendant applying sanitizer mist beside color-coded microfiber cloths',
      figureLabel: 'FIG 1.3 · ATP VERIFIED HYGIENE',
      captionEn: 'Minimum 60-second wet dwell time + disposable nitrile gloves changed between bathroom and vanity.',
      captionAr: 'زمن تلامس لا يقل عن 60 ثانية مع تغيير القفازات بين الحمام وطاولة الغرفة.',
    },
    cards: [
      {
        highlightId: 's3-colors',
        titleEn: '4-Color Cloth Matrix (Red / Yellow / Blue / Turquoise)',
        titleAr: 'مصفوفة الألوان الأربعة (أحمر / أصفر / أزرق / فيروزي)',
        bodyEn:
          'Red: Toilets & urinals only · Yellow: Bathroom sinks & tiles · Blue: Streak-free glass & mirrors · Turquoise: Guest furniture & electronics.',
        bodyAr:
          'الأحمر: للمرحاض فقط · الأصفر: لأحواض وبلاط الحمام · الأزرق: للزجاج والمرايا · الفيروزي: لأثاث الغرفة والهواتف.',
        metricBadge: 'Zero Cross-Use',
        refNumbers: [4],
        tone: 'emerald',
      },
      {
        highlightId: 's3-atp',
        titleEn: 'ATP Bioluminescence Verification (< 250 RLU)',
        titleAr: 'قياس التلوث البيولوجي بجهاز ATP',
        bodyEn:
          'Supervisors swab high-touch points (door handles, remote controls, thermostat, faucet levers) to verify microbial load stays below 250 RLU.',
        bodyAr:
          'يفحص المشرف نقاط اللمس العالية (المقابض، الريموت، الترموستات، الصنابير) للتأكد من انخفاض المؤشر عن 250 وحدة.',
        metricBadge: '< 250 RLU Pass',
        refNumbers: [4, 6],
        tone: 'sky',
      },
      {
        highlightId: 's3-dwell',
        titleEn: 'pH 6.8–7.4 Neutral Safety & Dwell Discipline',
        titleAr: 'الالتزام بزمن التلامس والأمان الكيميائي',
        bodyEn:
          'Spraying and wiping instantly kills zero pathogens. Attendants spray first, perform dusting, and return after 60 seconds to dry polish.',
        bodyAr:
          'المسح الفوري بعد الرش لا يقضي على الميكروبات؛ يُترك المعقم 60 ثانية ليعمل ثم يُمسح لتلميع الأسطح بأمان.',
        metricBadge: '60s Contact Rule',
        refNumbers: [1, 4],
        tone: 'amber',
      },
    ],
    speakerNotesEn:
      'Separating red bathroom cloths from turquoise vanity cloths stops cross-contamination instantly, backed by ATP quantitative verification.',
    speakerNotesAr:
      'فصل فوط الحمام الحمراء عن فوط الغرفة الفيروزية يمنع نقل الجراثيم، مع توثيق النتيجة رقمياً عبر فحص ATP.',
    suggestedSec: 58,
  },

  // ================= AXIS 2: Slides 4-6 =================
  {
    id: 4,
    axisId: 'axis-2',
    template: 'content-photo',
    kickerEn: 'Axis 02 · Guest Room Choreography',
    kickerAr: 'المحور 02 · هندسة تجهيز الأجنحة',
    titleEn: 'Guest Room Turnaround & Triple-Sheeting Craft',
    titleAr: 'منهجية تنظيف الغرف وفن فرد الملاءات الثلاث',
    subtitleEn:
      'Clockwise top-to-bottom workflow turns checkouts in 35 minutes and stayovers in 20 minutes with crisp 45° hospital corners.',
    subtitleAr:
      'العمل الدائري مع عقارب الساعة ينجز غرف المغادرة في 35 دقيقة والإقامة في 20 دقيقة مع طي الزوايا بزاوية 45 درجة.',
    primaryRefNumber: 3,
    image: {
      src: '/src/assets/images/hk_suite_linen_1795937939730.jpg',
      alt: 'Luxury prepared guest suite with taut white cotton triple-sheeting and symmetric cushions',
      figureLabel: 'FIG 2.1 · SUITE BENCHMARK',
      captionEn: '45° mitered hospital bed corners, lint-checked top runner & air circulation verification.',
      captionAr: 'شد الملاءات بزوايا 45 درجة وفحص الوبر وضبط التهوية والإضاءة.',
    },
    cards: [
      {
        highlightId: 's4-clock',
        titleEn: 'Clockwise Perimeter Cleaning Loop',
        titleAr: 'مسار التنظيف الدائري مع عقارب الساعة',
        bodyEn:
          'Ventilate & strip soiled linen first, dust high-to-low from doorway clockwise, detail furniture, then vacuum backward toward the exit.',
        bodyAr:
          'تهوية الغرفة وسحب المفروشات المتسخة أولاً، ثم التنظيف من الأعلى للأسفل دائرياً، والكنس للخلف باتجاه الباب.',
        metricBadge: '20m Stay / 35m Out',
        refNumbers: [3],
        tone: 'emerald',
      },
      {
        highlightId: 's4-ergo',
        titleEn: 'Ergonomic Mattress Wedges & Triple Sheeting',
        titleAr: 'أدوات الرفع المريحة والملاءات الثلاث',
        bodyEn:
          'Using lightweight mattress lifters prevents lumbar back strain across 12–14 suites per shift while locking sheets razor-taut.',
        bodyAr:
          'تمنع أداة رفع المراتب إصابات الظهر للموظفين عبر 12–14 جناحاً يومياً مع ضمان شد هندسي للملاءات.',
        metricBadge: '45° Corner Lock',
        refNumbers: [3, 7],
        tone: 'sky',
      },
    ],
    speakerNotesEn:
      'Notice the zero-wrinkle bed architecture. Ergonomic lifters speed up triple sheeting and protect attendant health.',
    speakerNotesAr:
      'لاحظوا الشد الخالي من التجاعيد للسرير. أدوات رفع المراتب تسرّع العمل وتحمي صحة الموظف.',
    suggestedSec: 52,
  },
  {
    id: 5,
    axisId: 'axis-2',
    template: 'content-matrix',
    kickerEn: 'Axis 02 · Wet-Zone Compliance',
    kickerAr: 'المحور 02 · معايير الحمامات والمناطق الرطبة',
    titleEn: 'Bathroom Wet-Zone Detailing & Zero-Spot Standard',
    titleAr: 'تلميع الحمامات ومنع بقع المياه والكلس',
    subtitleEn:
      'Bathrooms generate the highest share of guest complaints—eliminated through stone-safe descaling and silicone squeegee drying.',
    subtitleAr:
      'تمثل الحمامات النسبة الأعلى من ملاحظات النزلاء، وتُعالج بمزيلات الكلس الآمنة وممسحة السيليكون لتجفيف الزجاج والكروم.',
    primaryRefNumber: 4,
    image: {
      src: '/src/assets/images/hk_spa_bathroom_1795937942385.jpg',
      alt: 'Spotless marble spa bathroom with frameless glass rainfall shower and rolled white cotton towels',
      figureLabel: 'FIG 2.2 · ZERO WATER SPOTS',
      captionEn: '12–15 minute bathroom standard: dry chrome fixtures, spotless glass & evenly rolled towels.',
      captionAr: 'معيار الحمام (12–15 دقيقة): صنابير لامعة دون بقع ماء ومناشف ملفوفة بتناسق.',
    },
    comparison: {
      headerAEn: '5-Star Wet-Zone Execution',
      headerAAr: 'التنفيذ الفندقي المتقن',
      headerBEn: 'High-Complaint Pitfall',
      headerBAr: 'الخطأ المسبب للشكاوى',
      rows: [
        {
          highlightId: 's5-glass',
          criterionEn: 'Frameless Shower Glass',
          criterionAr: 'زجاج كابينة الدش',
          colAEn: 'Descaled weekly + vertical silicone squeegee pass + dry microfiber buff',
          colAAr: 'إزالة كلس أسبوعية + سحب عمودي بالسيليكون + تلميع جاف',
          colBEn: 'Left to air-dry leaving white hard-water streaks & soap residue',
          colBAr: 'تركه يجف بالهواء مما يترك خطوط أملاح وبقع صابون واضحة',
          refNumber: 4,
        },
        {
          highlightId: 's5-drain',
          criterionEn: 'Floor Drains & Amenities',
          criterionAr: 'المصارف والمستلزمات',
          colAEn: 'Enzymatic drain flush + fresh sealed refillable glass dispensers facing front',
          colAAr: 'تعقيم المصارف + عبوات زجاجية نظيفة متجهة للأمام بملصق مستوٍ',
          colBEn: 'Unrinsed soap puddles, crooked pumps, or missing spare tissue roll',
          colBAr: 'بقايا رغوة صابون، موزعات مائلة، أو نقص لفة الورق الاحتياطية',
          refNumber: 4,
        },
        {
          highlightId: 's5-towels',
          criterionEn: 'Towel & Linen Hygiene',
          criterionAr: 'ترتيب المناشف',
          colAEn: 'Clean dry hands/gloves fold bath sheets in thirds with hidden rear seams',
          colAAr: 'الطي إلى ثلاثة أجزاء متساوية وإخفاء الحواف للخلف بأيدٍ معقمة',
          colBEn: 'Crooked hanging towels or damp cloths abandoned on counter',
          colBAr: 'تعليق مائل للمناشف أو نسيان فوطة مبللة على الرخام',
          refNumber: 5,
        },
      ],
    },
    speakerNotesEn:
      'Every bathroom takes 12 to 15 minutes using the silicone squeegee—eliminating water spots that trigger guest dissatisfaction.',
    speakerNotesAr:
      'يستغرق الحمام 12 إلى 15 دقيقة باستخدام ممسحة السيليكون لمنع أي بقع ماء قد يلاحظها النزيل.',
    suggestedSec: 54,
  },
  {
    id: 6,
    axisId: 'axis-2',
    template: 'content-photo',
    kickerEn: 'Axis 02 · Thermal Processing & Inventory',
    kickerAr: 'المحور 02 · المعالجة الحرارية بالمغسلة',
    titleEn: 'On-Premises Laundry & 180°C Thermal Steam Press Flow',
    titleAr: 'المغسلة الداخلية وكي المفروشات بالبخار عند 180 درجة',
    subtitleEn:
      'Controlling washing chemistry, moisture-sensing drying, and 180°C flatwork pressing protects linen lifespan and guarantees 2:00 PM peak supply.',
    subtitleAr:
      'التحكم في حرارة الغسيل والمجففات الذكية ومكابس 180°م يطيل عمر الأقمشة ويمنع تأخر الإمداد وقت ذروة الثانية ظهراً.',
    primaryRefNumber: 5,
    image: {
      src: '/src/assets/images/hk_laundry_steam_1795937941775.jpg',
      alt: 'Modern on-premises hotel laundry atelier with flatwork thermal steam press and clean linen carts',
      figureLabel: 'FIG 2.3 · 180°C STEAM IRONER',
      captionEn: 'Thermal disinfection at 75°C–85°C wash followed by 180°C flatwork steam press.',
      captionAr: 'تعقيم حراري في الغسيل (75–85°م) متبوع بكيّ بالبخار عند 180°م.',
    },
    cards: [
      {
        highlightId: 's6-sort',
        titleEn: '3-Stage Sorting & Stain Spotting',
        titleAr: 'الفرز ثلاثي المراحل ومعالجة البقع',
        bodyEn:
          'Separate sheets, terry towels, and F&B napery immediately; isolate stained pieces for enzyme spotting before hot thermal wash locks stains.',
        bodyAr:
          'فصل الملاءات عن المناشف وعزل القطع المبقعة لمعالجتها بالإنزيمات قبل تعرضها للماء الساخن.',
        metricBadge: 'Linen Life +25%',
        refNumbers: [5],
        tone: 'emerald',
      },
      {
        highlightId: 's6-batch',
        titleEn: '1:30 PM Express Batch SLA Protection',
        titleAr: 'دفعة الطوارئ (1:30 ظهراً) لحماية سرعة التجهيز',
        bodyEn:
          'Firing an express 60 kg steam-press cycle before 2:00 PM guarantees attendants never stall waiting for crisp king sheets during rush check-ins.',
        bodyAr:
          'تشغيل دورة كي سريعة الساعة 1:30 ظهراً يضمن عدم انتظار موظفي الطوابق لأغطية الأسرّة وقت ذروة الوصول.',
        metricBadge: '27–34m Turnaround',
        refNumbers: [5, 8],
        tone: 'sky',
      },
    ],
    speakerNotesEn:
      'An in-house thermal laundry turns soiled linen around cleanly in hours and directly governs our 27–34 minute suite turnaround metric.',
    speakerNotesAr:
      'تضمن المغسلة الحرارية الداخلية سرعة تدوير المفروشات النظيفة، وهي المحرك المباشر لخفض زمن تجهيز الغرف.',
    suggestedSec: 52,
  },

  // ================= AXIS 3: Slides 7-9 =================
  {
    id: 7,
    axisId: 'axis-3',
    template: 'content-photo',
    kickerEn: 'Axis 03 · Supervisory Control Gate',
    kickerAr: 'المحور 03 · بوابة فحص الجودة والاعتماد',
    titleEn: 'Digital Quality Assurance & White-Glove Doorway Audit',
    titleAr: 'تدقيق الجودة الرقمي وفحص القفاز الأبيض من عند الباب',
    subtitleEn:
      'Zero room reaches a guest without an independent supervisor PMS sign-off verifying 10 visual, tactile, and hygiene checkpoints.',
    subtitleAr:
      'لا تُسلّم أي غرفة للنزيل دون اعتماد مستقل من المشرف على نظام PMS عبر 10 نقاط فحص بصرية وملموسة.',
    primaryRefNumber: 6,
    image: {
      src: '/src/assets/images/hk_room_inspection_1795939043823.jpg',
      alt: 'Housekeeping supervisor wearing white inspection glove verifying suite corner beside PMS tablet',
      figureLabel: 'FIG 3.1 · PMS QA SIGN-OFF',
      captionEn: 'Max 35 rooms per QA supervisor ensures focus on hidden corners, lampshades & scent.',
      captionAr: 'تحديد نصاب المشرف بـ 35 غرفة كحد أقصى يضمن دقة الفحص البصري ومنع تمرير أي أخطاء.',
    },
    cards: [
      {
        highlightId: 's7-doorway',
        titleEn: 'The 10-Point Doorway Eye-Scan',
        titleAr: 'قاعدة المسح البصري لـ 10 نقاط من عند الباب',
        bodyEn:
          'Standing at the doorway before exit, supervisors scan artwork level, lampshades, duvet tension, drawers flush, rug corners, and floor clear.',
        bodyAr:
          'يقف المشرف عند المدخل لمسح استواء اللوحات والإضاءة وشد اللحاف وإغلاق الأدراج واستواء السجاد وخلو الأرضية.',
        metricBadge: 'Zero-Defect Gate',
        refNumbers: [6],
        tone: 'emerald',
      },
      {
        highlightId: 's7-pms',
        titleEn: 'Instant Vacant Clean → Inspected Sync',
        titleAr: 'التحديث اللحظي لحالة الغرفة على النظام',
        bodyEn:
          'Tablet sign-off updates Front Desk availability live while capturing photo evidence of any engineering defect for instant repair dispatch.',
        bodyAr:
          'يُحدّث التابلت جاهزية الغرفة فوراً لدى الاستقبال مع توثيق أي عطل فني بالصور لقسم الصيانة.',
        metricBadge: '100% Release Lock',
        refNumbers: [2, 6],
        tone: 'sky',
      },
    ],
    speakerNotesEn:
      'White-glove QA prevents small errors—like tilted shades or open drawers—from reaching the guest. Keep supervisor load capped at 35 suites.',
    speakerNotesAr:
      'فحص القفاز الأبيض يمنع وصول الأخطاء الصغيرة للنزيل، بشرط ألا يتجاوز نصاب المشرف 35 غرفة.',
    suggestedSec: 52,
  },
  {
    id: 8,
    axisId: 'axis-3',
    template: 'shift-timeline',
    kickerEn: 'Axis 03 · 24-Hour Roster & Handover',
    kickerAr: 'المحور 03 · جدول الورديات وجسر التسليم',
    titleEn: '12-Hour Shift Choreography & AM ↔ PM Handover Protocol',
    titleAr: 'إدارة الورديات وبروتوكول التسليم والتسلم (60 دقيقة)',
    subtitleEn:
      'Click any shift bar to inspect exact duties, staffing ratios, and the mandatory 3:30 PM – 4:30 PM AM-to-PM handover steps.',
    subtitleAr:
      'اضغط على أي وردية لمراجعة ساعات العمل، عدد الموظفين، وخطوات التسليم والتسلم الإلزامية من 3:30 إلى 4:30 عصراً.',
    primaryRefNumber: 2,
    speakerNotesEn:
      'The 3:30 PM to 4:30 PM handover window bridges morning attendants and evening turndown staff through 4 documented PMS and keycard steps.',
    speakerNotesAr:
      'نافذة التسليم (3:30 – 4:30 مساءً) تربط فريق الصباح بفريق المساء عبر 4 خطوات موثقة للغرف والمفاتيح.',
    suggestedSec: 60,
  },
  {
    id: 9,
    axisId: 'axis-3',
    template: 'mindmap-kpi',
    kickerEn: 'Axis 03 · Research KPI Architecture',
    kickerAr: 'المحور 03 · الخريطة الذهنية لمؤشرات الأداء وعنوان البحث',
    titleEn: 'Interactive Mind Map: Research Title, KPIs & Issue Recovery',
    titleAr: 'الخريطة الذهنية التفاعلية: علاقة عنوان البحث بمؤشرات الأداء وكيفية الإصلاح',
    subtitleEn:
      'Filter branches, zoom canvas, launch Auto-Tour, or click any node to inspect how to read that KPI and execute its 3-step recovery.',
    subtitleAr:
      'صفِّ الفروع أو كبّر الخريطة أو شغّل الجولة التلقائية؛ واضغط على أي عقدة لمعرفة علاقتها بالبحث وكيفية إصلاح الخلل.',
    primaryRefNumber: 6,
    speakerNotesEn:
      'This interactive Mind Map connects every slide in Housekeeping Operations directly to our four KPI targets and concrete 3-step fixes.',
    speakerNotesAr:
      'تربط الخريطة الذهنية كل مرحلة في البحث بمؤشرات الأداء الأربعة وطريقة التعامل الفوري مع أي تراجع.',
    suggestedSec: 65,
  },

  // ================= AXIS 4: Slides 10-12 =================
  {
    id: 10,
    axisId: 'axis-4',
    template: 'content-photo',
    kickerEn: 'Axis 04 · Hospitality Styling',
    kickerAr: 'المحور 04 · تجربة النزيل واللمسات الترحيبية',
    titleEn: 'Guest Welcome Styling & Sensory Personalization',
    titleAr: 'تنسيق استقبال النزيل واللمسات الحسية المخصصة',
    subtitleEn:
      'Housekeeping moves beyond technical cleaning into calm sensory staging: lighting, crisp waffle robes, fresh florals, and guest preferences.',
    subtitleAr:
      'يرتقي الإشراف الداخلي من التنظيف الفني إلى صناعة تجربة حسية هادئة عبر الإضاءة والأرواب النظيفة وتخصيص تفاصيل النزيل.',
    primaryRefNumber: 5,
    image: {
      src: '/src/assets/images/hk_guest_welcome_1795939044558.jpg',
      alt: 'Guest relaxing on sunlit suite terrace with fresh waffle robe, orchids, citrus carafe, and neatly rolled towels',
      figureLabel: 'FIG 4.1 · WELCOME STAGING',
      captionEn: 'VIP profile memory: preferred pillow firmness, ambient temperature 22°C & eco glass amenities.',
      captionAr: 'ذاكرة تفضيلات النزيل: نوع الوسادة المفضل، حرارة الغرفة 22°م، وضيافة زجاجية صديقة للبيئة.',
    },
    cards: [
      {
        highlightId: 's10-sensory',
        titleEn: 'The Five-Sense Arrival Check',
        titleAr: 'فحص الحواس الخمس قبل دخول النزيل',
        bodyEn:
          'Neutral fresh air, 22°C preset cooling, soft warm lighting scenes, balanced acoustic quietness, and unblemished cotton softness.',
        bodyAr:
          'هواء منعش محايد، تكييف مضبوط عند 22°م، إضاءة دافئة متوازنة، هدوء تام، ونعومة الأنسجة القطنية.',
        metricBadge: '5-Sense Check',
        refNumbers: [5],
        tone: 'emerald',
      },
      {
        highlightId: 's10-vip',
        titleEn: 'PMS Preference Memory & Hypoallergenic Readiness',
        titleAr: 'تخصيص طلبات الحساسية وكبار الشخصيات',
        bodyEn:
          'Pre-staging fragrance-free linens, extra baby cribs, or firm orthopedic pillows prior to 3:00 PM check-in prevents reactive service calls.',
        bodyAr:
          'تجهيز الملاءات الخالية من العطور أو الوسائد الطبية قبل التسكين يمنع المكالمات المتأخرة ويرفع رضا الضيوف.',
        metricBadge: 'Proactive Readiness',
        refNumbers: [2, 6],
        tone: 'sky',
      },
    ],
    speakerNotesEn:
      'Notice how clean operational engineering turns invisible discipline into effortless guest comfort.',
    speakerNotesAr:
      'لاحظوا كيف تتحول الدقة التشغيلية في الكواليس إلى راحة ملموسة يشعر بها النزيل فور وصوله.',
    suggestedSec: 50,
  },
  {
    id: 11,
    axisId: 'axis-4',
    template: 'content-photo',
    kickerEn: 'Axis 04 · Evening Operations',
    kickerAr: 'المحور 04 · عمليات الفترة المسائية',
    titleEn: 'Evening Turndown Service & Quiet Comfort Protocol',
    titleAr: 'خدمة التجهيز المسائي للنوم وبروتوكول الهدوء الليلي',
    subtitleEn:
      'Operating from 6:00 PM to 9:30 PM (~10 min per suite), PM attendants dim lighting, draw blackout drapery, fold duvets at 45°, and replenish hydration.',
    subtitleAr:
      'يعمل فريق المساء بين 6:00 و9:30 مساءً (10 دقائق/غرفة) لإغلاق الستائر وتهدئة الإضاءة وطي اللحاف 45° وتزويد المياه.',
    primaryRefNumber: 1,
    image: {
      src: '/src/assets/images/hk_evening_turndown_1795937942349.jpg',
      alt: 'Twilight oceanfront suite prepared for evening turndown with glowing bedside lamp and angled duvet fold',
      figureLabel: 'FIG 4.2 · TWILIGHT TURNDOWN',
      captionEn: 'Silent whisper-trolley baskets ensure zero rolling cart rumble across occupied floors at dusk.',
      captionAr: 'استخدام سلال يدوية صامتة يمنع ضوضاء العربات في الطوابق المشغولة مساءً.',
    },
    cards: [
      {
        highlightId: 's11-ritual',
        titleEn: '10-Minute Evening Turndown Sequence',
        titleAr: 'تسلسل التجهيز المسائي في 10 دقائق',
        bodyEn:
          'Refresh bath towels, empty daytime waste, draw drapes, dim ambient lamps, fold duvet triangle, align bedroom slippers & bedside carafe.',
        bodyAr:
          'تجديد المناشف، تفريغ السلال، إغلاق الستائر، تخفيف الإضاءة، ثني طرف اللحاف، وترتيب النعال ومياه الشرب.',
        metricBadge: '10m / Suite',
        refNumbers: [1, 2],
        tone: 'emerald',
      },
      {
        highlightId: 's11-quiet',
        titleEn: '11:00 PM Handover to Overnight Deep-Clean Team',
        titleAr: 'التسليم لفريق الليل الساعة 11:00 مساءً',
        bodyEn:
          'PM supervisor closes pending requests, charges electric carts, and hands off late-arrival alerts cleanly to the 11 PM–7 AM overnight crew.',
        bodyAr:
          'يغلق مشرف المساء البلاغات، ويشحن العربات الكهربائية، ويسلم ملاحظات الوصول المتأخر لفريق الليل.',
        metricBadge: '24/7 Continuity',
        refNumbers: [2],
        tone: 'sky',
      },
    ],
    speakerNotesEn:
      'Evening turndown completes the 24-hour guest cycle cleanly, passing baton smoothly to the overnight public-area crew.',
    speakerNotesAr:
      'تُكمل الخدمة المسائية دورة اليوم الفندقي بهدوء وتسلم الراية لفريق الليل الساعة 11:00 مساءً.',
    suggestedSec: 50,
  },
  {
    id: 12,
    axisId: 'axis-4',
    template: 'mindmap-network',
    kickerEn: 'Axis 04 · Inter-Departmental Coordination',
    kickerAr: 'المحور 04 · خريطة العلاقات المتبادلة بين الأقسام',
    titleEn: 'Interactive Relationship Map: Inter-Department & Eco Synergy',
    titleAr: 'خريطة العلاقات التفاعلية: تكامل الإشراف الداخلي مع أقسام الفندق والاستدامة',
    subtitleEn:
      'Inspect how Housekeeping synchronizes real-time data and logistics with Front Office, Engineering, Laundry, Procurement, and Eco Mobility.',
    subtitleAr:
      'استكشف تدفق البيانات واللوجستيات بين الإشراف الداخلي والاستقبال والصيانة والمغسلة والمشتريات والأسطول الصديق للبيئة.',
    primaryRefNumber: 8,
    image: {
      src: '/src/assets/images/hk_eco_team_operations_1795939046412.jpg',
      alt: 'Quiet electric housekeeping cart stocked with clean towels along sunrise walkway',
      figureLabel: 'FIG 4.3 · ECO FLEET LINK',
      captionEn: 'Zero-emission electric carts reduce corridor noise and cut single-use plastic logistics.',
      captionAr: 'العربات الكهربائية الصامتة تقلل الضوضاء وتدعم الاستدامة في نقل الإمدادات.',
    },
    speakerNotesEn:
      'No housekeeping team works in isolation. Click each connected department to see the exact SLA agreement and failure risk if synchronization breaks.',
    speakerNotesAr:
      'لا يعمل الإشراف الداخلي بمعزل عن الأقسام؛ اضغط على كل قسم لمشاهدة اتفاقية العمل وأثر أي تأخير.',
    suggestedSec: 58,
  },

  // ================= AXIS 5: Slides 13-15 =================
  {
    id: 13,
    axisId: 'axis-5',
    template: 'simulator-radar',
    kickerEn: 'Axis 05 · Live Operations Modeling',
    kickerAr: 'المحور 05 · المحاكي التفاعلي والرسم الراداري الخماسي',
    titleEn: 'Live KPI & Gap Radar Simulator',
    titleAr: 'المحاكي الحيّ لمؤشرات الأداء وفجوة الجودة (Radar Chart)',
    subtitleEn:
      'Adjust the 5 operational levers or trigger real-world crisis presets to watch the 5-axis SVG Radar Chart, composite score, and recovery gap recalculate live.',
    subtitleAr:
      'حرّك منزلقات الأداء الخمسة أو اختر سيناريو أزمة تشغيلية لمشاهدة تغير الرسم الراداري الخماسي والفجوة وخطة الإصلاح لحظياً.',
    primaryRefNumber: 6,
    speakerNotesEn:
      'Use this simulator to test how dropping trolley par-stock or skipping 60s dwell time deforms our five-axis quality pentagon immediately.',
    speakerNotesAr:
      'يوضح المحاكي كيف يؤدي نقص مخزون العربة أو تقصير زمن التعقيم إلى تشوه خماسي الجودة وهبوط المعدل فوراً.',
    suggestedSec: 60,
  },
  {
    id: 14,
    axisId: 'axis-5',
    template: 'mistake-lab',
    kickerEn: 'Axis 05 · Interactive Visual Inspection (10 Defects)',
    kickerAr: 'المحور 05 · مختبر كشف الـ 10 أخطاء بالصور',
    titleEn: '10-Mistake Visual Audit Lab & Instant Photo Correction',
    titleAr: 'المختبر البصري: اكتشف 10 أخطاء في كل صورة وطبّق الحل الصحيح',
    subtitleEn:
      'Audit 3 hotel environments containing 10 realistic field mistakes each. Tap any pin (#1–#10) or surface to inspect why it fails and toggle the fixed photo.',
    subtitleAr:
      'افحص 3 سيناريوهات (الجناح، الحمام، الممر) يحتوي كل منها على 10 أخطاء واقعية واضغط على أي نقطة لمعرفة الخطأ والحل وتطبيق الصورة الصحيحة.',
    primaryRefNumber: 7,
    speakerNotesEn:
      'Audience Q&A interactive challenge: ask participants to locate all 10 hidden defects in each room photo before toggling Apply Fix.',
    speakerNotesAr:
      'تحدي تفاعلي مع الحضور: اكتشفوا الأخطاء العشرة في كل صورة وراجعوا خطوات التصحيح قبل عرض الصورة المعدلة.',
    suggestedSec: 65,
  },
  {
    id: 15,
    axisId: 'axis-5',
    template: 'swot-matrix',
    kickerEn: 'Axis 05 · Strategic Synthesis & Smart Narration',
    kickerAr: 'المحور 05 · تحليل SWOT والتقييم الشامل ونقاط القوة والضعف والتحديات',
    titleEn: 'SWOT Matrix: Strengths, Weaknesses, Opportunities & Daily Challenges',
    titleAr: 'التقييم الاستراتيجي: نقاط القوة، نقاط الضعف، فرص التطوير، والتحديات اليومية',
    subtitleEn:
      'Clear, detailed operational synthesis designed for final executive delivery—pairing SWOT realities with practical field solutions.',
    subtitleAr:
      'عرض احترافي واضح ومفصل لنقاط القوة ونقاط الضعف وفرص التطوير والتحديات الواقعية في عمليات الإشراف الداخلي.',
    primaryRefNumber: 8,
    speakerNotesEn:
      'To conclude our operational evaluation: First, our Key Strengths are 4-color microfiber hygiene backed by ATP testing, connected 12-hour shifts via our 3:30 to 4:30 PM handover, and 180-degree in-house steam laundry with quiet electric carts. Second, our Weaknesses include dependence on manual memory under peak rush causing 10 common visual errors, trolley restocking trips stealing 6 to 8 minutes per suite, and seasonal staff skipping sanitizer dwell time or shower drying. Third, our External and Daily Challenges center on 2 to 4 PM check-in overlap, physical fatigue across 12 to 14 suites per shift, and balancing water and zero-plastic sustainability goals with five-star turnaround speed.',
    speakerNotesAr:
      'في ختام التقييم التشغيلي: أولاً، نقاط القوة وتتمثل في نظام الألوان الأربعة للتعقيم وفحص ATP، وترابط ورديات الـ 12 ساعة عبر تسليم 3:30–4:30 مساءً، والمغسلة الحرارية 180 درجة والعربات الكهربائية الصامتة. ثانياً، نقاط الضعف مثل الاعتماد على الذاكرة وقت الذروة مما يسبب 10 أخطاء بصرية شائعة، ونقص مخزون العربة الذي يهدر 6 إلى 8 دقائق، وتفاوت تدريب الموظفين الجدد. ثالثاً، التحديات اليومية في ضغط تسكين 2:00 إلى 4:00 عصراً، والإجهاد البدني لتنظيف 12–14 جناحاً بالوردية، والموازنة بين الاستدامة البيئية وسرعة وجودة الخمس نجوم.',
    suggestedSec: 64,
  },

  // ================= AXIS 6: Slides 16-18 =================
  {
    id: 16,
    axisId: 'axis-6',
    template: 'glossary',
    kickerEn: 'Axis 06 · Bilingual Terminology Index',
    kickerAr: 'المحور 06 · قاموس المصطلحات الفندقية التفاعلي',
    titleEn: 'Searchable Hospitality Housekeeping Glossary',
    titleAr: 'قاموس مصطلحات عمليات الإشراف الداخلي (بحث وتصفية)',
    subtitleEn:
      'Search English terms, phonetic transcriptions, or Arabic definitions and filter across Operations, Sanitization, Laundry, and Quality Assurance.',
    subtitleAr:
      'ابحث في المصطلحات الإنجليزية والنطق الصوتي والتعريفات العربية وصفِّ حسب القسم التشغيلي.',
    primaryRefNumber: 1,
    speakerNotesEn:
      'Standardized terminology ensures AM supervisors, PM attendants, laundry operators, and Front Desk share exact communication.',
    speakerNotesAr:
      'توحيد المصطلحات المهنية يضمن لغة عمل دقيقة ومشتركة بين مشرفي الصباح والمساء والمغسلة والاستقبال.',
    suggestedSec: 48,
  },
  {
    id: 17,
    axisId: 'axis-6',
    template: 'references',
    kickerEn: 'Axis 06 · Bidirectional Academic Linking',
    kickerAr: 'المحور 06 · المراجع العلمية والربط ثنائي الاتجاه',
    titleEn: 'Research References & Bidirectional Slide Links',
    titleAr: 'قائمة المراجع المعتمدة والربط المباشر بالشرائح',
    subtitleEn:
      'Click any linked chip beneath a reference to jump straight back to its exact card in the presentation—highlighted with a neon focus ring.',
    subtitleAr:
      'اضغط على أي رابط أسفل المرجع للعودة مباشرةً إلى البطاقة المرتبطة به في شريحتها مع تمييزها تلقائياً بإطار نيون متوهج.',
    primaryRefNumber: 1,
    speakerNotesEn:
      'All standards, dwell-time thresholds, par-stock formulas, and safety audits cite hospitality hygiene and ergonomics frameworks.',
    speakerNotesAr:
      'تستند جميع معايير التعقيم والمخزون القياسي والسلامة المهنية في هذا البحث إلى مراجع علمية ومهنية موثقة.',
    suggestedSec: 48,
  },
  {
    id: 18,
    axisId: 'axis-6',
    template: 'quiz-finale',
    kickerEn: 'Axis 06 · Action Plan & Assessment',
    kickerAr: 'المحور 06 · التوصيات التنفيذية والاختبار التفاعلي',
    titleEn: 'Executive Recommendations & 5-Question Mastery Quiz',
    titleAr: 'التوصيات الختامية والاختبار التفاعلي السريع (5 أسئلة)',
    subtitleEn:
      'Six field-ready operational recommendations paired with an instant-grading 5-question quiz to verify understanding.',
    subtitleAr:
      'ست توصيات تنفيذية قابلة للتطبيق الفوري، مع اختبار من 5 أسئلة بتصحيح لحظي وحساب النسبة المئوية.',
    primaryRefNumber: 8,
    speakerNotesEn:
      'Thank you for attending the Housekeeping Operations research presentation. Complete the 5-question check to test key hygiene, handover, and QA rules.',
    speakerNotesAr:
      'شكراً لحضوركم عرض عمليات الإشراف الداخلي. يمكنكم الآن تجربة الاختبار التفاعلي المكون من 5 أسئلة لقياس الاستيعاب.',
    suggestedSec: 55,
  },
];

export const BIDIRECTIONAL_REFERENCES: AcademicReferenceItem[] = [
  {
    number: 1,
    citationEn: 'Jones, T. J. A. — Professional Management of Housekeeping Operations (Wiley Hospitality Series).',
    citationAr: 'جونز: الإدارة الاحترافية لعمليات الإشراف الداخلي الفندقي (منهج إدارة الفنادق).',
    categoryEn: 'Core Operations & Front-of-House',
    categoryAr: 'أساسيات العمليات والمناطق الأمامية',
    backLinks: [
      { slideId: 1, highlightId: 's1-foh', labelEn: 'Slide 01 · Front-of-House', labelAr: 'شريحة 01 · المناطق الأمامية' },
      { slideId: 11, highlightId: 's11-ritual', labelEn: 'Slide 11 · Turndown Ritual', labelAr: 'شريحة 11 · الخدمة المسائية' },
    ],
  },
  {
    number: 2,
    citationEn: 'AHLEI — Housekeeping Management & 12-Hour Shift Handover Standards (American Hotel & Lodging Educational Institute).',
    citationAr: 'المعهد التعليمي للضيافة (AHLEI): معايير إدارة الورديات وجسر التسليم والتسلم.',
    categoryEn: 'Shift Handover & Key Control',
    categoryAr: 'إدارة الورديات وعهدة المفاتيح',
    backLinks: [
      { slideId: 1, highlightId: 's1-boh', labelEn: 'Slide 01 · Night Handover', labelAr: 'شريحة 01 · تسليم الليل' },
      { slideId: 2, highlightId: 's2-park', labelEn: 'Slide 02 · Trolley Parking', labelAr: 'شريحة 02 · تموضع العربة' },
    ],
  },
  {
    number: 3,
    citationEn: 'Raghubalan, G. & Raghubalan, S. — Hotel Housekeeping: Operations, Par Stock & Bed Craft (Oxford University Press).',
    citationAr: 'راغوبالان: عمليات الإشراف الفندقي، المخزون القياسي، وهندسة الأسرّة.',
    categoryEn: 'Par Stock & Suite Turnaround',
    categoryAr: 'المخزون القياسي وتجهيز الأجنحة',
    backLinks: [
      { slideId: 2, highlightId: 's2-par', labelEn: 'Slide 02 · 3.5x Par Stock', labelAr: 'شريحة 02 · جرد المخزون' },
      { slideId: 4, highlightId: 's4-clock', labelEn: 'Slide 04 · Clockwise Loop', labelAr: 'شريحة 04 · التنظيف الدائري' },
    ],
  },
  {
    number: 4,
    citationEn: 'CDC & ISSA CIMS-GB — Healthcare-Grade Microfiber Color Coding & Surface Contact Dwell Protocols.',
    citationAr: 'معايير الوقاية والتعقيم (CDC / ISSA): عزل فوط المايكروفايبر بالألوان الأربعة وزمن التلامس الكيميائي.',
    categoryEn: 'Hygiene & Wet-Zone Disinfection',
    categoryAr: 'التعقيم ومنع انتقال العدوى',
    backLinks: [
      { slideId: 3, highlightId: 's3-colors', labelEn: 'Slide 03 · 4-Color System', labelAr: 'شريحة 03 · الألوان الأربعة' },
      { slideId: 3, highlightId: 's3-atp', labelEn: 'Slide 03 · ATP < 250 RLU', labelAr: 'شريحة 03 · فحص ATP' },
      { slideId: 5, highlightId: 's5-glass', labelEn: 'Slide 05 · Squeegee Glass', labelAr: 'شريحة 05 · زجاج الدش' },
    ],
  },
  {
    number: 5,
    citationEn: 'TRSA Hygienically Clean Hospitality Standard — Thermal Disinfection (75°C–85°C) & 180°C Steam Finishing.',
    citationAr: 'معيار المغاسل الفندقية النظيفة صحياً: الغسيل الحراري (75–85°م) والكي بالبخار 180°م.',
    categoryEn: 'Laundry Chemistry & Sensory Care',
    categoryAr: 'المغسلة الحرارية وتجربة الضيافة',
    backLinks: [
      { slideId: 6, highlightId: 's6-sort', labelEn: 'Slide 06 · 3-Stage Sort', labelAr: 'شريحة 06 · فرز المفروشات' },
      { slideId: 6, highlightId: 's6-batch', labelEn: 'Slide 06 · 1:30 PM Batch', labelAr: 'شريحة 06 · دفعة الطوارئ' },
      { slideId: 10, highlightId: 's10-sensory', labelEn: 'Slide 10 · 5-Sense Stage', labelAr: 'شريحة 10 · فحص الحواس' },
    ],
  },
  {
    number: 6,
    citationEn: 'Forbes Five-Star & AAA Housekeeping Inspection Standards — PMS Release Gates & Visual QA Auditing.',
    citationAr: 'معايير التفتيش الفندقي العالمية: بوابة اعتماد الغرف الرقمية (PMS) وفحص القفاز الأبيض.',
    categoryEn: 'Quality Assurance & KPIs',
    categoryAr: 'ضبط الجودة ومؤشرات الأداء',
    backLinks: [
      { slideId: 7, highlightId: 's7-doorway', labelEn: 'Slide 07 · 10-Point Scan', labelAr: 'شريحة 07 · مسح الـ 10 نقاط' },
      { slideId: 7, highlightId: 's7-pms', labelEn: 'Slide 07 · PMS Sign-Off', labelAr: 'شريحة 07 · التحديث اللحظي' },
    ],
  },
  {
    number: 7,
    citationEn: 'NIOSH & OSHA Ergonomic Guidelines for Hospitality Attendants — Mattress Lifting & Trolley Push-Force Limits.',
    citationAr: 'إرشادات السلامة المهنية والهندسة البشرية (NIOSH / OSHA): أدوات رفع المراتب والوقاية من الإجهاد البدني.',
    categoryEn: 'Workplace Ergonomics & Safety',
    categoryAr: 'السلامة المهنية والهندسة البشرية',
    backLinks: [
      { slideId: 4, highlightId: 's4-ergo', labelEn: 'Slide 04 · Ergonomic Wedge', labelAr: 'شريحة 04 · أدوات الرفع' },
    ],
  },
  {
    number: 8,
    citationEn: 'GSTC (Global Sustainable Tourism Council) — Zero-Plastic Dispensers, Electric Utility Fleet & Moisture-Sensing Dryers.',
    citationAr: 'المجلس العالمي للسياحة المستدامة (GSTC): العبوات الزجاجية المعاد تعبئتها والأسطول الكهربائي الصامت.',
    categoryEn: 'Sustainability & Strategic Planning',
    categoryAr: 'الاستدامة والتقييم الاستراتيجي',
    backLinks: [
      { slideId: 6, highlightId: 's6-batch', labelEn: 'Slide 06 · Energy Batching', labelAr: 'شريحة 06 · إدارة التشغيل' },
    ],
  },
];

export const INITIAL_SIMULATOR_AXES: RadarMetricAxis[] = [
  { id: 'cleanliness', labelEn: 'Cleanliness Score', labelAr: 'نسبة النظافة العامة', value: 97, target: 95 },
  { id: 'efficiency', labelEn: 'Staff Efficiency', labelAr: 'كفاءة طاقم العمل', value: 96, target: 95 },
  { id: 'hygiene', labelEn: 'Sanitization Dwell', labelAr: 'الالتزام بالتعقيم', value: 98, target: 95 },
  { id: 'turnaround', labelEn: 'Speed Readiness', labelAr: 'سرعة التجهيز', value: 95, target: 95 },
  { id: 'audit', labelEn: 'Zero-Defect Gate', labelAr: 'دقة فحص القفاز الأبيض', value: 96, target: 95 },
];

export const SIMULATOR_PRESETS: {
  id: string;
  labelEn: string;
  labelAr: string;
  values: Record<string, number>;
}[] = [
  {
    id: 'benchmark',
    labelEn: 'Five-Star Benchmark',
    labelAr: 'التشغيل القياسي (5 نجوم)',
    values: { cleanliness: 97, efficiency: 96, hygiene: 98, turnaround: 95, audit: 96 },
  },
  {
    id: 'rush-gap',
    labelEn: '2–4 PM Check-In Crunch',
    labelAr: 'أزمة ذروة التسكين (2–4 م)',
    values: { cleanliness: 88, efficiency: 81, hygiene: 85, turnaround: 76, audit: 82 },
  },
  {
    id: 'par-shortage',
    labelEn: 'Incomplete Morning Par Stock',
    labelAr: 'نقص مخزون العربة الصباحي',
    values: { cleanliness: 93, efficiency: 81, hygiene: 94, turnaround: 80, audit: 89 },
  },
  {
    id: 'dwell-skip',
    labelEn: 'Rushed Wet-Zone Cleaning',
    labelAr: 'تخطي زمن تلامس المعقم',
    values: { cleanliness: 84, efficiency: 92, hygiene: 74, turnaround: 94, audit: 83 },
  },
];

export const INTER_DEPARTMENT_NODES: NetworkMapNode[] = [
  {
    id: 'hk-hub',
    group: 'core',
    xPercent: 50,
    yPercent: 50,
    titleEn: 'Housekeeping Control Desk',
    titleAr: 'مركز تحكم الإشراف الداخلي',
    roleEn: 'Coordinates room release statuses, 12h shift rosters, par-stock allocation, and QA audits.',
    roleAr: 'ينسق حالة الغرف، جداول ورديات الـ 12 ساعة، توزيع العربات، واعتماد الجودة.',
    slaEn: 'Real-time PMS sync · < 5 min alert dispatch',
    slaAr: 'تزامن لحظي عبر PMS · استجابة تحت 5 دقائق',
    failureImpactEn: 'Without central coordination, reception lacks accurate ready rooms and guests queue.',
    failureImpactAr: 'غياب التنسيق المركزي يؤدي لتعطل الاستقبال وانتظار النزلاء.',
  },
  {
    id: 'front-office',
    group: 'guest',
    xPercent: 18,
    yPercent: 22,
    titleEn: 'Front Office & Reception',
    titleAr: 'المكاتب الأمامية والاستقبال',
    roleEn: 'Transmits early arrivals, VIP profiles, DND updates, and urgent departure checkouts.',
    roleAr: 'يرسل أولويات التسكين المبكر، طلبات كبار الشخصيات، ومغادرات الغرف الفورية.',
    slaEn: 'Instant Vacant Clean → Inspected push',
    slaAr: 'إشعار فوري بتحويل الغرفة إلى جاهزة',
    failureImpactEn: 'Broken sync forces manual walkie-talkie interruptions and missed VIP amenities.',
    failureImpactAr: 'انقطاع التواصل يسبب تأخير التسكين ونسيان طلبات الضيافة الخاصة.',
  },
  {
    id: 'engineering',
    group: 'support',
    xPercent: 82,
    yPercent: 22,
    titleEn: 'Engineering & Maintenance',
    titleAr: 'الهندسة والصيانة الفنية',
    roleEn: 'Resolves AC drift, slow drains, silicone caulking, and lighting defects flagged on supervisor tablets.',
    roleAr: 'يعالج أعطال التكييف، بطء التصريف، الإضاءة، وإصلاحات السباكة المبلغة بالتابلت.',
    slaEn: '≤ 20 min urgent room ticket turnaround',
    slaAr: 'معالجة البلاغات العاجلة خلال 20 دقيقة',
    failureImpactEn: 'Unresolved minor defects pull rooms out of inventory or drop Cleanliness KPIs.',
    failureImpactAr: 'تأخر الصيانة يخرج الغرف من التشغيل ويخفض تقييم النزيل.',
  },
  {
    id: 'laundry',
    group: 'support',
    xPercent: 18,
    yPercent: 78,
    titleEn: 'On-Premises Thermal Laundry',
    titleAr: 'المغسلة الحرارية الداخلية',
    roleEn: 'Delivers 180°C steam-pressed sheets, sanitized terry par-stock, and crisp waffle robes.',
    roleAr: 'تمد الطوابق بالملاءات المكوية عند 180°م والمناشف المعقمة قبل ذروة التشغيل.',
    slaEn: '1:30 PM Express Batch readiness',
    slaAr: 'جاهزية الدفعة السريعة 1:30 ظهراً',
    failureImpactEn: 'Late clean-linen delivery pushes suite turnaround beyond the 35-minute limit.',
    failureImpactAr: 'تأخر إمداد الملاءات يرفع زمن تجهيز الجناح فوق 35 دقيقة.',
  },
  {
    id: 'eco-fleet',
    group: 'sustainability',
    xPercent: 82,
    yPercent: 78,
    titleEn: 'Eco Procurement & Utility Fleet',
    titleAr: 'المشتريات والأسطول الصديق للبيئة',
    roleEn: 'Supplies sealed dilution chemicals, 4-color microfiber kits, electric carts, and glass amenities.',
    roleAr: 'يوفر محطات التخفيف الذكية وفوط الألوان الأربعة والعربات الكهربائية والعبوات الزجاجية.',
    slaEn: '3.5x–4.0x floor closet par reserve',
    slaAr: 'احتياطي 3.5–4 أضعاف في مخازن الطوابق',
    failureImpactEn: 'Missing cloth colors or detergent triggers safety hazards and compliance failures.',
    failureImpactAr: 'نقص الألوان أو المعقمات المعتمدة يهدد معايير التعقيم والسلامة.',
  },
];

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  {
    id: 'g-par',
    termEn: 'Par Stock',
    phonetic: '/pɑːr stɒk/',
    category: 'operations',
    categoryLabelEn: 'Operations',
    categoryLabelAr: 'العمليات',
    definitionEn: 'Standard minimum multiple (3.5x–4.0x) of linens and supplies needed to sustain seamless room rotation.',
    definitionAr: 'الرصيد القياسي الأدنى (3.5–4 أضعاف) من المفروشات والمواد اللازم لاستمرار التشغيل دون عجز.',
  },
  {
    id: 'g-turndown',
    termEn: 'Turndown Service',
    phonetic: '/ˈtɜːrndaʊn ˈsɜːrvɪs/',
    category: 'operations',
    categoryLabelEn: 'Operations',
    categoryLabelAr: 'العمليات',
    definitionEn: 'Evening refresh (6:00 PM – 9:30 PM) adjusting drapes, ambient lighting, 45° duvet fold, and fresh towels.',
    definitionAr: 'خدمة تجهيز الغرفة للنوم مساءً: سحب الستائر، تهدئة الإضاءة، ثني طرف اللحاف 45° وتجديد المناشف.',
  },
  {
    id: 'g-dnd',
    termEn: 'DND Protocol',
    phonetic: '/diː en diː/',
    category: 'operations',
    categoryLabelEn: 'Operations',
    categoryLabelAr: 'العمليات',
    definitionEn: 'Do-Not-Disturb policy tracking uncleaned suites digitally for respectful AM→PM shift follow-up.',
    definitionAr: 'بروتوكول غرف عدم الإزعاج، مع متابعتها رقمياً عند تسليم الوردية دون إزعاج النزيل.',
  },
  {
    id: 'g-atp',
    termEn: 'ATP Hygiene Swab',
    phonetic: '/eɪ tiː piː swɒb/',
    category: 'hygiene',
    categoryLabelEn: 'Sanitization',
    categoryLabelAr: 'التعقيم',
    definitionEn: 'Rapid bioluminescence test measuring organic residue on high-touch surfaces (target < 250 RLU).',
    definitionAr: 'فحص سريع يقيس الأثر العضوي على نقاط اللمس العالية للتأكد من كفاءة التعقيم (الحد الآمن < 250).',
  },
  {
    id: 'g-dwell',
    termEn: 'Contact Dwell Time',
    phonetic: '/ˈkɒntækt dwel taɪm/',
    category: 'hygiene',
    categoryLabelEn: 'Sanitization',
    categoryLabelAr: 'التعقيم',
    definitionEn: 'Mandatory duration (≥ 60 seconds) a disinfectant must remain wet on a surface to eliminate germs.',
    definitionAr: 'الزمن الإلزامي لبقاء المعقم رطباً على السطح (60 ثانية فأكثر) لضمان القضاء الفعلي على الميكروبات.',
  },
  {
    id: 'g-color',
    termEn: '4-Color Isolation',
    phonetic: '/fɔːr ˈkʌlər/',
    category: 'hygiene',
    categoryLabelEn: 'Sanitization',
    categoryLabelAr: 'التعقيم',
    definitionEn: 'Dedicating Red (toilet), Yellow (bath tiles), Blue (glass), and Turquoise (room) cloths to prevent cross-infection.',
    definitionAr: 'تخصيص 4 ألوان لفوط المايكروفايبر لمنع انتقال البكتيريا من الحمام إلى أثاث الغرفة.',
  },
  {
    id: 'g-triple',
    termEn: 'Triple Sheeting',
    phonetic: '/ˈtrɪpl ˈʃiːtɪŋ/',
    category: 'laundry',
    categoryLabelEn: 'Room & Laundry',
    categoryLabelAr: 'الأجنحة والمغسلة',
    definitionEn: 'Encasing the duvet between crisp laundered cotton sheets with 45° hospital corners for total hygiene.',
    definitionAr: 'تغليف اللحاف بين ملاءات قطنية نظيفة مع طي الزوايا 45° لضمان عزل صحي كامل لكل نزيل.',
  },
  {
    id: 'g-flatwork',
    termEn: 'Flatwork Ironer (180°C)',
    phonetic: '/ˈflætwɜːrk ˈaɪərnər/',
    category: 'laundry',
    categoryLabelEn: 'Room & Laundry',
    categoryLabelAr: 'الأجنحة والمغسلة',
    definitionEn: 'Heated industrial steam cylinder pressing sheets dry and sterile at 180°C at high throughput.',
    definitionAr: 'أسطوانة كي بالبخار عند 180 درجة مئوية تعقم وتفرد الملاءات بسرعة عالية.',
  },
  {
    id: 'g-pms',
    termEn: 'PMS Release Gate',
    phonetic: '/piː em es/',
    category: 'quality',
    categoryLabelEn: 'Quality Assurance',
    categoryLabelAr: 'ضبط الجودة',
    definitionEn: 'Property Management System status switch shifting a suite from Vacant Clean to Inspected after audit.',
    definitionAr: 'نظام إدارة الغرف الذي يحول حالة الغرفة إلى جاهزة للتسكين فقط بعد توقيع فحص المشرف.',
  },
  {
    id: 'g-whiteglove',
    termEn: '10-Point Doorway Scan',
    phonetic: '/ˈdɔːrweɪ skæn/',
    category: 'quality',
    categoryLabelEn: 'Quality Assurance',
    categoryLabelAr: 'ضبط الجودة',
    definitionEn: 'Final supervisor visual check from the doorway verifying zero bottles, shut drawers, level art, and clear floors.',
    definitionAr: 'الفحص البصري الأخير من عند الباب لاكتشاف أي زجاجات منسية أو أدراج مفتوحة أو عيوب قبل المغادرة.',
  },
];

export const EXECUTIVE_RECOMMENDATIONS: {
  num: string;
  titleEn: string;
  titleAr: string;
  detailEn: string;
  detailAr: string;
}[] = [
  {
    num: '01',
    titleEn: 'Enforce Pre-Shift 3.5x Par-Stock Lock (7:45 AM)',
    titleAr: 'تثبيت فحص المخزون القياسي للعربات الساعة 7:45 صباحاً',
    detailEn: 'Prevent unnecessary hallway closet walks that erode 6–8 minutes per suite.',
    detailAr: 'لمنع رحلات الموظفين المتكررة لمخزن الطابق وما تسببه من هدر زمني.',
  },
  {
    num: '02',
    titleEn: 'Mandate Digital 10-Point Doorway Audits on Tablets',
    titleAr: 'إلزام قائمة الـ 10 نقاط الرقمية قبل اعتماد الغرفة',
    detailEn: 'Eliminate forgotten spray bottles, open drawers, tilted shades, and floor clutter.',
    detailAr: 'لمنع وصول أي خطأ بصري أو أداة تنظيف منسية إلى النزيل.',
  },
  {
    num: '03',
    titleEn: 'Protect the 60-Minute AM ↔ PM Handover (3:30–4:30 PM)',
    titleAr: 'حماية ساعة التسليم والتسلم (3:30 – 4:30 عصراً)',
    detailEn: 'Sign off DND lists, engineering tickets, and keycards digitally between teams.',
    detailAr: 'لتمرير غرف عدم الإزعاج وبلاغات الصيانة والمفاتيح إلكترونياً دون أي فجوة.',
  },
  {
    num: '04',
    titleEn: 'Audit 4-Color Microfiber & 60s Dwell Time Weekly',
    titleAr: 'مراجعة أسبوعية لنظام الألوان الأربعة وزمن التلامس',
    detailEn: 'Combine seasonal staff retraining with random ATP swab tests (< 250 RLU).',
    detailAr: 'مع تدريب عملي للموظفين الجدد وفحص عشوائي بجهاز ATP.',
  },
  {
    num: '05',
    titleEn: 'Launch 1:30 PM Express Linen Batch & 2-Person Rush Pairs',
    titleAr: 'تشغيل دفعة المغسلة السريعة 1:30 ظهراً وثنائيات الذروة',
    detailEn: 'Compress 2–4 PM arrival pressure while holding turnaround at 27–34 minutes.',
    detailAr: 'لمواجهة ضغط التسكين بين 2:00 و4:00 عصراً والحفاظ على سرعة التجهيز.',
  },
  {
    num: '06',
    titleEn: 'Deploy Ergonomic Mattress Wedges & Zero-Plastic Fleet',
    titleAr: 'توفير أدوات رفع المراتب المريحة والأسطول الكهربائي الصامت',
    detailEn: 'Lower physical turnover fatigue while cutting single-use amenity waste.',
    detailAr: 'لحماية صحة الموظفين وتقليل الهدر البيئي دون الإبطاء في جودة الخمس نجوم.',
  },
];

export const PRESENTATION_QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    questionEn: 'In the 4-color microfiber system, which cloth color is restricted strictly to toilet surfaces?',
    questionAr: 'في نظام الألوان الأربعة للمايكروفايبر، أي لون مخصص حصرياً لأسطح المراحيض لمنع نقل الجراثيم؟',
    options: [
      { id: 'a', textEn: 'Blue cloth', textAr: 'الفوطة الزرقاء' },
      { id: 'b', textEn: 'Red cloth', textAr: 'الفوطة الحمراء' },
      { id: 'c', textEn: 'Turquoise cloth', textAr: 'الفوطة الفيروزية' },
    ],
    correctOptionId: 'b',
    explanationEn: 'Red is locked exclusively to toilet zones; turquoise handles furniture and blue polishes glass.',
    explanationAr: 'اللون الأحمر محصور تماماً بالمرحاض، بينما الفيروزي لأثاث الغرفة والأزرق للزجاج.',
  },
  {
    id: 'q2',
    questionEn: 'What is the mandatory AM ↔ PM formal handover window connecting daytime and evening housekeeping crews?',
    questionAr: 'ما هي الفترة الزمنية الرسمية المخصصة للتسليم والتسلم بين فريقي الصباح والمساء؟',
    options: [
      { id: 'a', textEn: '3:30 PM – 4:30 PM (60 min)', textAr: '3:30 عصراً – 4:30 عصراً (60 دقيقة)' },
      { id: 'b', textEn: '12:00 PM – 12:15 PM (15 min)', textAr: '12:00 ظهراً – 12:15 ظهراً (15 دقيقة)' },
      { id: 'c', textEn: '8:00 PM – 9:00 PM (60 min)', textAr: '8:00 مساءً – 9:00 مساءً (60 دقيقة)' },
    ],
    correctOptionId: 'a',
    explanationEn: 'From 3:30 PM to 4:30 PM, supervisors execute the 4-step PMS, keycard, trolley, and VIP handover briefing.',
    explanationAr: 'من 3:30 إلى 4:30 عصراً تُنفذ خطوات التسليم الأربع للغرف والمفاتيح والعربات وكبار الشخصيات.',
  },
  {
    id: 'q3',
    questionEn: 'When a morning trolley starts with incomplete linen par-stock, what is the primary operational cost?',
    questionAr: 'عند تحرك عربة الخدمة صباحاً بمخزون ناقص، ما الأثر التشغيلي المباشر؟',
    options: [
      { id: 'a', textEn: 'Extra closet trips add 6–8 minutes per suite, pulling Staff Efficiency down', textAr: 'رحلات إضافية للمخزن تضيع 6–8 دقائق لكل غرفة وتخفض الكفاءة' },
      { id: 'b', textEn: 'Flatwork steam ironers overheat automatically', textAr: 'ارتفاع حرارة مكابس البخار تلقائياً' },
      { id: 'c', textEn: 'PMS system switches off Do-Not-Disturb alerts', textAr: 'توقف تنبيهات عدم الإزعاج على النظام' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Repeated pantry trips waste 6–8 minutes per suite, dragging Efficiency below the 95% benchmark.',
    explanationAr: 'العودة المتكررة للمخزن تستهلك 6–8 دقائق من وقت كل غرفة وتخفض كفاءة الفريق.',
  },
  {
    id: 'q4',
    questionEn: 'What ATP bioluminescence threshold confirms scientific hygiene compliance on high-touch surfaces?',
    questionAr: 'ما الحد الآمن في فحص التلوث البيولوجي (ATP) لاعتماد تعقيم نقاط اللمس العالية؟',
    options: [
      { id: 'a', textEn: 'Below 250 RLU', textAr: 'أقل من 250 وحدة (RLU)' },
      { id: 'b', textEn: 'Between 800 and 1,200 RLU', textAr: 'بين 800 و1200 وحدة' },
      { id: 'c', textEn: 'Over 2,000 RLU', textAr: 'أكثر من 2000 وحدة' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Readings strictly under 250 RLU verify adequate 60-second sanitizer contact dwell time.',
    explanationAr: 'القراءة الأقل من 250 وحدة تؤكد فاعلية زمن بقاء المعقم (60 ثانية فأكثر).',
  },
  {
    id: 'q5',
    questionEn: 'Which supervisor practice eliminates the #1 guest bathroom complaint (white streaks on shower glass)?',
    questionAr: 'ما الإجراء الذي يقضي تماماً على الشكوى الأكثر شيوعاً في الحمام (خطوط المياه على زجاج الدش)؟',
    options: [
      { id: 'a', textEn: 'Vertical silicone squeegee pass + dry microfiber buffing', textAr: 'السحب العمودي بممسحة السيليكون ثم التلميع بفوطة جافة' },
      { id: 'b', textEn: 'Leaving the bathroom fan off to air-dry slowly', textAr: 'إطفاء الشفاط وترك الزجاج يجف تلقائياً بالهواء' },
      { id: 'c', textEn: 'Spraying furniture wax directly on glass', textAr: 'رش ملمع الأثاث مباشرة على الزجاج' },
    ],
    correctOptionId: 'a',
    explanationEn: 'Squeegee drying removes mineral droplets immediately before hard-water spotting forms on frameless glass.',
    explanationAr: 'السحب الفوري بممسحة السيليكون يزيل قطرات الماء والأملاح قبل تكون بقع الكلس.',
  },
];
