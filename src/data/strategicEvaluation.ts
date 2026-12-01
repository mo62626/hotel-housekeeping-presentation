export type StrategicPillarCategory = 'strengths' | 'weaknesses' | 'challenges';

export interface StrategicPoint {
  id: string;
  title: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  detailEn: string;
  detailAr: string;
  metricTag: string;
  metricTagAr: string;
}

export interface StrategicPillar {
  id: StrategicPillarCategory;
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  accentTone: 'teal' | 'sand' | 'amber';
  points: StrategicPoint[];
}

export const STRATEGIC_EVALUATION_PILLARS: StrategicPillar[] = [
  {
    id: 'strengths',
    title: 'Key Strengths',
    titleAr: 'نقاط القوة الأساسية',
    subtitle: 'What keeps guest cleanliness and shift flow consistently above 97%',
    subtitleAr: 'العوامل التي تحافظ على جودة النظافة فوق 97% واستقرار العمل اليومي',
    accentTone: 'teal',
    points: [
      {
        id: 'str-hygiene',
        title: '4-Color Hygiene & Scientific Verification',
        titleAr: 'نظام الألوان الأربعة والتعقيم الموثق',
        summaryEn:
          'Separating red bathroom cloths from turquoise vanity cloths stops germs from spreading between rooms.',
        summaryAr:
          'فصل فوط الحمام الحمراء عن فوط الغرفة الفيروزية يمنع انتقال الجراثيم تماماً بين المناطق.',
        detailEn:
          'Combined with ATP surface swab checks and proper disinfectant contact time, guests receive scientifically verified hygiene instead of quick surface wiping.',
        detailAr:
          'مع الالتزام بزمن بقاء المعقم على الأسطح واستخدام جهاز فحص البكتيريا (ATP)، نضمن تعقيماً حقيقياً وليس مجرد تلميع ظاهري.',
        metricTag: '97.8% Avg Cleanliness',
        metricTagAr: '97.8% متوسط النظافة',
      },
      {
        id: 'str-shifts',
        title: 'Connected 12-Hour AM & PM Shifts',
        titleAr: 'ترابط ورديات الصباح والمساء بـ 4 خطوات',
        summaryEn:
          'A dedicated 60-minute handover from 3:30 PM to 4:30 PM links morning cleaners and evening turndown staff.',
        summaryAr:
          'ساعة تسليم مخصصة (3:30 – 4:30 مساءً) تربط فريق الصباح بفريق المساء دون انقطاع.',
        detailEn:
          'Supervisors pass DND room lists, maintenance alerts, and signed keycards digitally so nothing gets forgotten when shifts change.',
        detailAr:
          'يتم تسليم قوائم الغرف المؤجلة وبلاغات الصيانة والمفاتيح إلكترونياً عبر التابلت حتى يبدأ فريق المساء عمله فوراً دون إضاعة وقت.',
        metricTag: '60-Min Handover Sync',
        metricTagAr: 'تسليم منظم 60 دقيقة',
      },
      {
        id: 'str-laundry-eco',
        title: 'In-House Steam Laundry & Quiet Eco Carts',
        titleAr: 'المغسلة الحرارية الداخلية والعربات الصامتة',
        summaryEn:
          'Pressing linens on-site at 180°C and moving supplies on quiet electric carts speeds up room readiness.',
        summaryAr:
          'كيّ المفروشات داخل المنشأة عند 180 درجة ونقلها بعربات كهربائية صامتة يسرّع تجهيز الغرف.',
        detailEn:
          'Zero-emission carts cut hallway noise at dawn while refillable glass bottles reduce single-use plastic across all floors.',
        detailAr:
          'العربات الكهربائية تمنع الضوضاء فجراً، والزجاجات القابلة لإعادة التعبئة تقلل البلاستيك وتحافظ على بيئة الضيافة النظيفة.',
        metricTag: '27–34m Turnaround',
        metricTagAr: '27–34 دقيقة للتجهيز',
      },
    ],
  },
  {
    id: 'weaknesses',
    title: 'Operational Weaknesses',
    titleAr: 'نقاط الضعف التشغيلية',
    subtitle: 'Internal gaps that lower scores when workload increases',
    subtitleAr: 'ثغرات داخلية قد تؤثر على التقييم وقت الضغط إذا لم تُعالج فوراً',
    accentTone: 'sand',
    points: [
      {
        id: 'weak-manual',
        title: 'Dependence on Manual Memory Under Rush',
        titleAr: 'الاعتماد على التذكر اليدوي وقت الذروة',
        summaryEn:
          'When rooms pile up, staff occasionally leave spray bottles, open drawers, or crooked pillows behind.',
        summaryAr:
          'عند ضغط تسليم الغرف، قد ينسى الموظف زجاجة منظف أو يترك درجاً مفتوحاً أو وسادة غير متوازنة.',
        detailEn:
          'Without a strict doorway final scan, small visual mistakes pass directly to guests and trigger avoidable complaints.',
        detailAr:
          'غياب الفحص البصري الأخير من عند الباب يسمح بمرور أخطاء بسيطة للنزيل تضر بالانطباع الأول وتخفض تقييم الجودة.',
        metricTag: '10 Common Visual Errors',
        metricTagAr: '10 أخطاء بصرية شائعة',
      },
      {
        id: 'weak-parstock',
        title: 'Trolley Restocking & Closet Bottlenecks',
        titleAr: 'نقص مخزون العربة وتأخر الإمداد',
        summaryEn:
          'If morning trolleys leave without full towel par-stock, attendants lose time walking back to closets.',
        summaryAr:
          'إذا تحركت العربة صباحاً بمخزون ناقص، يضيع وقت الموظف في العودة المتكررة لمخزن الطابق.',
        detailEn:
          'Each extra hallway trip adds 6 to 8 minutes per suite, pulling Staff Efficiency below the 90% target during busy mornings.',
        detailAr:
          'كل رحلة إضافية للمخزن تستهلك 6 إلى 8 دقائق من وقت الغرفة، مما يهبط بكفاءة الفريق تحت هدف 90%.',
        metricTag: 'Target ≥ 90% Efficiency',
        metricTagAr: 'حساسية الكفاءة ≥ 90%',
      },
      {
        id: 'weak-training',
        title: 'New Staff Gaps on Contact Time & Corners',
        titleAr: 'تفاوت تدريب الموظفين الجدد',
        summaryEn:
          'Seasonal workers sometimes wipe disinfectant too fast or skip 45-degree hospital bed corners.',
        summaryAr:
          'بعض الموظفين الجدد يمسحون المعقم قبل انتهاء زمن التلامس أو يتجاهلون طي زوايا السرير بدقة.',
        detailEn:
          'Rushing wet-zone drying leaves water spots on shower glass and chrome taps—the number one guest complaint area.',
        detailAr:
          'التسرع في تجفيف الحمام يترك بقع ماء على الزجاج والصنابير، وهي أكثر نقطة يلاحظها النزلاء عند دخول الغرفة.',
        metricTag: '12–15m Bath Standard',
        metricTagAr: 'معيار الحمام 12–15 د',
      },
    ],
  },
  {
    id: 'challenges',
    title: 'External & Daily Challenges',
    titleAr: 'التحديات اليومية والتشغيلية',
    subtitle: 'Real-world pressures balanced every day by housekeeping leaders',
    subtitleAr: 'ضغوط العمل الواقعية التي يوازن بينها فريق الإشراف الداخلي يومياً',
    accentTone: 'amber',
    points: [
      {
        id: 'chal-peak',
        title: '2:00 PM – 4:00 PM Check-In Compression',
        titleAr: 'ضغط ذروة التسكين (2:00 – 4:00 مساءً)',
        summaryEn:
          'Late checkouts overlap directly with early guest arrivals, leaving a narrow window to turn suites.',
        summaryAr:
          'تأخر مغادرة النزلاء يتقاطع مباشرة مع وصول نزلاء جدد، مما يضغط وقت تجهيز الغرف.',
        detailEn:
          'Coordinating Front Desk priority alerts and pairing two attendants on large suites is essential to prevent reception queues.',
        detailAr:
          'يتطلب ذلك تنسيقاً لحظياً مع الاستقبال وإرسال ثنائيات للأجنحة الكبيرة حتى لا ينتظر النزيل عند الوصول.',
        metricTag: '35m Checkout Window',
        metricTagAr: 'نافذة 35 دقيقة للمغادرة',
      },
      {
        id: 'chal-fatigue',
        title: 'Physical Workload & Staff Retention',
        titleAr: 'الإجهاد البدني وضغط 12–14 غرفة يومياً',
        summaryEn:
          'Cleaning 12 to 14 suites per shift—lifting heavy mattresses and pushing carts—causes fatigue.',
        summaryAr:
          'تنظيف 12 إلى 14 جناحاً في الوردية مع رفع المراتب ودفع العربات يسبب إرهاقاً بدنياً كبيراً.',
        detailEn:
          'Ergonomic mattress lifters, floor housemen stripping soiled linen early, and clear breaks protect worker health and keep turnover low.',
        detailAr:
          'توفير أدوات رفع المراتب المريحة ومساعدي الممرات لسحب الغسيل الثقيل يحمي صحة الموظف ويحافظ على استقرار الفريق.',
        metricTag: '12–14 Suites / Shift',
        metricTagAr: '12–14 جناحاً / وردية',
      },
      {
        id: 'chal-eco-speed',
        title: 'Balancing Eco Goals With Five-Star Speed',
        titleAr: 'الموازنة بين الاستدامة وسرعة الجودة',
        summaryEn:
          'Saving water, energy, and plastic must never slow down spotless room presentation or freshness.',
        summaryAr:
          'ترشيد المياه والكهرباء ومنع البلاستيك يجب ألا يؤثر أبداً على سرعة الإنجاز أو فخامة الغرفة.',
        detailEn:
          'Smart chemical dilution stations, moisture-sensing dryers, and pre-filled glass kits solve both cost control and five-star quality.',
        detailAr:
          'محطات التخفيف الآلية والمجففات الذكية والعبوات الزجاجية الجاهزة تحقق التوفير البيئي مع الحفاظ على أعلى مستوى جودة.',
        metricTag: 'Zero Single-Use Plastic',
        metricTagAr: 'تقليل البلاستيك لأدنى حد',
      },
    ],
  },
];

export function buildStrategicEvaluationSpeech(): string {
  const sections = STRATEGIC_EVALUATION_PILLARS.map((pillar) => {
    const pointLines = pillar.points
      .map((p, idx) => `${idx + 1}: ${p.title}. ${p.summaryEn} ${p.detailEn}`)
      .join(' ');
    return `${pillar.title}. ${pointLines}`;
  });
  return `Housekeeping Operations Strategic Evaluation: Strengths, Weaknesses, and Challenges. ${sections.join(' ')} By combining digital tablet checklists, full morning trolley restocking, and ergonomic teamwork, the department turns daily challenges into reliable five-star hospitality.`;
}
