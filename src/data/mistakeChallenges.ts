export interface MistakeSpot {
  id: number;
  xPercent: number;
  yPercent: number;
  label: string;
  labelAr: string;
  mistake: string;
  mistakeAr: string;
  solution: string;
  solutionAr: string;
}

export interface RoomAuditZone {
  id: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  objectName: string;
  objectNameAr: string;
  status: 'mistake' | 'compliant';
  whyEn: string;
  whyAr: string;
  fixEn: string;
  fixAr: string;
  linkedMistakeId?: number;
}

export interface MistakeChallengeScenario {
  id: string;
  indexLabel: string;
  title: string;
  titleAr: string;
  zoneLabel: string;
  zoneLabelAr: string;
  imageSrc: string;
  fixedImageSrc: string;
  imageAlt: string;
  fixedImageAlt: string;
  audiencePrompt: string;
  audiencePromptAr: string;
  mistakes: MistakeSpot[];
  auditZones: RoomAuditZone[];
  preventionRule: string;
  preventionRuleAr: string;
}

export interface PointAuditFinding {
  zoneId: string;
  objectName: string;
  objectNameAr: string;
  status: 'mistake' | 'compliant';
  whyEn: string;
  whyAr: string;
  fixEn: string;
  fixAr: string;
  linkedMistakeId?: number;
}

const QUESTION_STOPWORDS = new Set([
  'the',
  'and',
  'for',
  'are',
  'why',
  'this',
  'that',
  'with',
  'what',
  'how',
  'wrong',
  'mistake',
  'fix',
  'correct',
  'photo',
  'image',
  'spot',
  'عن',
  'في',
  'من',
  'على',
  'ليه',
  'ايه',
  'إيه',
  'غلط',
  'صح',
  'الصورة',
  'ده',
  'دي',
  'ازاي',
  'إزاي',
  'نصلح',
  'نصلحه',
  'المشكلة',
  'الخطأ',
  'الحل',
]);

const BILINGUAL_AUDIT_SYNONYMS: Array<{ keys: string[]; boosts: string[] }> = [
  { keys: ['زجاجة', 'كيميائي', 'منظف', 'بخاخ', 'كوب', 'bottle', 'spray', 'chemical', 'glass'], boosts: ['bottle', 'chemical', 'spray', 'زجاجة', 'منظف'] },
  { keys: ['درج', 'كومود', 'فوطة', 'drawer', 'rag', 'cloth', 'nightstand'], boosts: ['drawer', 'hanging', 'درج', 'كومود'] },
  { keys: ['اباجورة', 'أباجورة', 'لمبة', 'مصباح', 'lamp', 'lampshade', 'shade'], boosts: ['lampshade', 'crooked', 'أباجورة'] },
  { keys: ['لوحة', 'برواز', 'صورة', 'حائط', 'frame', 'painting', 'artwork', 'wall'], boosts: ['frame', 'painting', 'لوحة'] },
  { keys: ['روب', 'كرسي', 'robe', 'bathrobe', 'armchair', 'chair'], boosts: ['bathrobe', 'armchair', 'روب'] },
  { keys: ['لحاف', 'سرير', 'مفرش', 'مخدة', 'وسادة', 'duvet', 'bed', 'pillow', 'sheet'], boosts: ['duvet', 'pillow', 'لحاف', 'وسادة'] },
  { keys: ['صينية', 'اكل', 'أكل', 'طعام', 'tray', 'food', 'plate'], boosts: ['tray', 'room-service', 'صينية'] },
  { keys: ['مقعد', 'قهوة', 'بطانية', 'coffee', 'bench', 'cup', 'throw'], boosts: ['bench', 'coffee', 'مقعد', 'قهوة'] },
  { keys: ['سجادة', 'سجاد', 'rug', 'carpet', 'curled', 'trip'], boosts: ['rug', 'curled', 'سجادة'] },
  { keys: ['جاروف', 'مقشة', 'سلك', 'فرشاة', 'dustpan', 'broom', 'cord', 'wire'], boosts: ['dustpan', 'cord', 'جاروف', 'سلك'] },
  { keys: ['شباك', 'نافذة', 'ورق', 'مناديل', 'window', 'tissue', 'core', 'sill'], boosts: ['window', 'tissue', 'نافذة', 'مناديل'] },
  { keys: ['مساحة', 'ممسحة', 'mop', 'wet'], boosts: ['mop', 'wet', 'ممسحة'] },
  { keys: ['دش', 'صابون', 'زجاج', 'بقع', 'shower', 'soap', 'scum', 'puddle', 'brush'], boosts: ['shower', 'soap', 'brush', 'دش', 'صابون'] },
  { keys: ['زبالة', 'سلة', 'قمامة', 'مهملات', 'trash', 'bin', 'waste'], boosts: ['trash', 'bin', 'سلة', 'نفايات'] },
  { keys: ['منشفة', 'فوطة', 'towel', 'rack', 'vanity'], boosts: ['towel', 'rack', 'منشفة'] },
  { keys: ['مرآة', 'مراية', 'معجون', 'صنبور', 'mirror', 'toothpaste', 'soap', 'pump'], boosts: ['mirror', 'pump', 'مرآة'] },
  { keys: ['مكنسة', 'vacuum'], boosts: ['vacuum', 'مكنسة'] },
  { keys: ['عربة', 'ترولي', 'trolley', 'cart', 'hamper', '314', 'door', 'باب'], boosts: ['trolley', 'cart', '314', 'العربة', 'الباب'] },
  { keys: ['تحذير', 'لوحة', 'علامة', 'sign', 'caution', 'boxes', 'كرتون'], boosts: ['sign', 'cardboard', 'تحذير', 'كرتون'] },
];

export function analyzeScenarioPoint(
  scenario: MistakeChallengeScenario,
  xPercent: number,
  yPercent: number,
  questionText = ''
): PointAuditFinding {
  const q = questionText.trim().toLowerCase();

  if (q) {
    const rawTokens = q
      .replace(/[?!.,،؟]/g, ' ')
      .split(/\s+/)
      .filter((token) => token.length >= 2 && !QUESTION_STOPWORDS.has(token));

    const expandedTokens = new Set<string>(rawTokens);
    for (const token of rawTokens) {
      for (const group of BILINGUAL_AUDIT_SYNONYMS) {
        if (group.keys.some((k) => token.includes(k) || k.includes(token))) {
          for (const b of group.boosts) expandedTokens.add(b);
        }
      }
    }

    if (expandedTokens.size > 0) {
      let bestZone: RoomAuditZone | null = null;
      let bestScore = 0;

      for (const z of scenario.auditZones) {
        const hay = `${z.objectName} ${z.objectNameAr} ${z.whyEn} ${z.whyAr}`.toLowerCase();
        let score = 0;
        for (const t of expandedTokens) {
          if (hay.includes(t)) score += 1;
        }
        if (score > bestScore) {
          bestScore = score;
          bestZone = z;
        }
      }

      if (bestZone && bestScore > 0) {
        return {
          zoneId: bestZone.id,
          objectName: bestZone.objectName,
          objectNameAr: bestZone.objectNameAr,
          status: bestZone.status,
          whyEn: bestZone.whyEn,
          whyAr: bestZone.whyAr,
          fixEn: bestZone.fixEn,
          fixAr: bestZone.fixAr,
          linkedMistakeId: bestZone.linkedMistakeId,
        };
      }
    }
  }

  const regionMatch = scenario.auditZones.find(
    (z) =>
      xPercent >= z.xMin &&
      xPercent <= z.xMax &&
      yPercent >= z.yMin &&
      yPercent <= z.yMax
  );
  if (regionMatch) {
    return {
      zoneId: regionMatch.id,
      objectName: regionMatch.objectName,
      objectNameAr: regionMatch.objectNameAr,
      status: regionMatch.status,
      whyEn: regionMatch.whyEn,
      whyAr: regionMatch.whyAr,
      fixEn: regionMatch.fixEn,
      fixAr: regionMatch.fixAr,
      linkedMistakeId: regionMatch.linkedMistakeId,
    };
  }

  let nearestSpot = scenario.mistakes[0];
  let bestDist = Infinity;
  for (const m of scenario.mistakes) {
    const dist = Math.hypot(m.xPercent - xPercent, m.yPercent - yPercent);
    if (dist < bestDist) {
      bestDist = dist;
      nearestSpot = m;
    }
  }

  if (bestDist <= 20 && nearestSpot) {
    return {
      zoneId: `near-mistake-${nearestSpot.id}`,
      objectName: nearestSpot.label,
      objectNameAr: nearestSpot.labelAr,
      status: 'mistake',
      whyEn: nearestSpot.mistake,
      whyAr: nearestSpot.mistakeAr,
      fixEn: nearestSpot.solution,
      fixAr: nearestSpot.solutionAr,
      linkedMistakeId: nearestSpot.id,
    };
  }

  if (q && nearestSpot) {
    return {
      zoneId: `qa-focus-${nearestSpot.id}`,
      objectName: `${scenario.title} · Checkpoint #${nearestSpot.id}: ${nearestSpot.label}`,
      objectNameAr: `${scenario.titleAr} · النقطة رقم ${nearestSpot.id}: ${nearestSpot.labelAr}`,
      status: 'mistake',
      whyEn: `${nearestSpot.mistake} (General audit rule: ${scenario.preventionRule})`,
      whyAr: `${nearestSpot.mistakeAr} — القاعدة العامة للتدقيق: ${scenario.preventionRuleAr}`,
      fixEn: nearestSpot.solution,
      fixAr: nearestSpot.solutionAr,
      linkedMistakeId: nearestSpot.id,
    };
  }

  return {
    zoneId: 'general-surface',
    objectName: `Selected Surface (${Math.round(xPercent)}%, ${Math.round(yPercent)}%)`,
    objectNameAr: `النقطة المختارة (${Math.round(xPercent)}%، ${Math.round(yPercent)}%)`,
    status: 'compliant',
    whyEn:
      'No critical defect sits at this exact spot—this architectural zone meets visual presentation. Inspect nearby checkpoints or ask about any item by name.',
    whyAr:
      'لا يوجد خطأ حرج في هذه النقطة تحديداً—هذا الجزء مطابق للمظهر القياسي. يمكنك الضغط على النقاط القريبة أو كتابة سؤالك حول أي عنصر.',
    fixEn: scenario.preventionRule,
    fixAr: scenario.preventionRuleAr,
  };
}

export const MISTAKE_CHALLENGES: MistakeChallengeScenario[] = [
  {
    id: 'suite-audit',
    indexLabel: '01',
    title: 'Guest Suite Audit',
    titleAr: 'تدقيق الجناح الفندقي',
    zoneLabel: 'Suite Preparation & Safety (10 Errors)',
    zoneLabelAr: 'تجهيز الغرفة وسلامة النزيل (10 أخطاء)',
    imageSrc: '/src/assets/images/hk_mistake_suite_ten_1796046916997.jpg',
    fixedImageSrc: '/src/assets/images/hk_fixed_suite_inspect_1796039844380.jpg',
    imageAlt:
      'Ocean-view suite with 10 visible mistakes: spray bottle next to glass, open drawer with cloth, tilted bedside lampshade, crooked back wall ocean frame, crumpled bathrobe on armchair, wrinkled duvet, leftover room-service tray on bed, coffee cup and bottles on bench, curled jute rug corner, and yellow dustpan with broom and cord on floor',
    fixedImageAlt:
      'Corrected spotless ocean-view suite with chemical bottle removed, drawer shut, straight lampshade and artwork, clean armchair, crisp tucked duvet, neat bench throw, and clean flat floor',
    audiencePrompt:
      'Find all 10 suite mistakes: tap ANY pin (1–10) or any defect in the photo to see why it fails, Arabic execution steps, and apply the fixed photo.',
    audiencePromptAr:
      'اكتشف الأخطاء العشرة في الجناح: اضغط على أي رقم (1–10) أو أي عنصر بالصورة لمعرفة السبب وخطوات التنفيذ الصحيح وتطبيق الحل.',
    mistakes: [
      {
        id: 1,
        xPercent: 92,
        yPercent: 68,
        label: 'Chemical Bottle Beside Drinking Glass',
        labelAr: 'زجاجة منظف كيميائي بجانب كوب الشرب',
        mistake:
          'A blue chemical spray bottle sits directly beside the uncovered guest water glass on the nightstand—a poisoning and contamination hazard.',
        mistakeAr:
          'تُركت زجاجة منظف كيميائية زرقاء فوق الكومود ملاصقة لكوب مياه الشرب المفتوح، مما يمثل خطر تسمم وتلوث فوري.',
        solution:
          'Step 1: Return the bottle to the locked caddy. Step 2: Replace with a sealed carafe & coaster. Step 3: Sanitize the wood tray.',
        solutionAr:
          '1) إبعاد زجاجة المنظف فوراً للعربة. 2) وضع كراف معقم بغطاء وكوستر. 3) تعقيم وتجفيف سطح الكومود.',
      },
      {
        id: 2,
        xPercent: 80,
        yPercent: 79,
        label: 'Half-Open Drawer With Hanging Rag',
        labelAr: 'درج الكومود مفتوح وبداخله فوطة متدلية',
        mistake:
          'The dark wood nightstand drawer was left half-open with a soiled white cleaning cloth hanging out.',
        mistakeAr:
          'تُرك درج الكومود مفتوحاً مع تدلي فوطة تنظيف متسخة منه مما يشوه الغرفة ويعيق الحركة.',
        solution:
          'Step 1: Collect the cloth for laundry. Step 2: Check drawer cleanliness inside. Step 3: Push the drawer completely flush shut.',
        solutionAr:
          '1) وضع الفوطة في كيس الغسيل. 2) فحص نظافة الدرج من الداخل. 3) إغلاق الدرج بالكامل بمحاذاة الخشب.',
      },
      {
        id: 3,
        xPercent: 92,
        yPercent: 40,
        label: 'Tilted Bedside Lampshade',
        labelAr: 'غطاء أباجورة السرير مائل وغير متزن',
        mistake:
          'The beige lampshade on the ceramic bedside lamp sits visibly crooked at an angle instead of level and centered.',
        mistakeAr:
          'غطاء الأباجورة البيج فوق الكومود الأيمن مائل بشكل ملحوظ بدلاً من استوائه وضبطه أثناء التنظيف.',
        solution:
          'Step 1: Dust the bulb & harp safely. Step 2: Level the lampshade horizontally. Step 3: Align the shade seam toward the wall.',
        solutionAr:
          '1) مسح المصباح والقاعدة. 2) تعديل وضبط استواء غطاء الأباجورة أفقياً. 3) توجيه خط الوصل باتجاه الحائط.',
      },
      {
        id: 4,
        xPercent: 53,
        yPercent: 28,
        label: 'Crooked Framed Ocean Artwork',
        labelAr: 'لوحة الحائط الخلفية معلقة بشكل مائل',
        mistake:
          'The framed coastal painting on the beige wall is hanging visibly tilted at a 15-degree angle.',
        mistakeAr:
          'البرواز الزجاجي المعلق على الجدار الخلفي مائل بزاوية واضحة تشوه التناسق البصري للجناح.',
        solution:
          'Step 1: Hold frame edges with gloved hands. Step 2: Level horizontally against ceiling trim. Step 3: Wipe glass frame spotless.',
        solutionAr:
          '1) مسك البرواز بقفاز نظيف. 2) ضبط استوائه أفقياً بمحاذاة السقف. 3) تلميع الزجاج من أي بصمات.',
      },
      {
        id: 5,
        xPercent: 42,
        yPercent: 41,
        label: 'Crumpled Bathrobe Dumped on Armchair',
        labelAr: 'روب حمام مجعد ملقى على كرسي الزاوية',
        mistake:
          'A damp crumpled white waffle bathrobe was left dumped awkwardly across the corner accent armchair.',
        mistakeAr:
          'تُرك روب استحمام أبيض مبعثر ومكرمش فوق كرسي الزاوية بدلاً من تعليقه أو استبداله بروب نظيف.',
        solution:
          'Step 1: Send used robe to laundry. Step 2: Hang a freshly steamed robe on the wardrobe hook. Step 3: Smooth chair cushions and blue throw.',
        solutionAr:
          '1) إرسال الروب المستعمل للمغسلة. 2) تعليق روب نظيف ومكوي داخل الدولاب. 3) ترتيب وسادة ومفرش الكرسي.',
      },
      {
        id: 6,
        xPercent: 63,
        yPercent: 60,
        label: 'Wrinkled Duvet & Crooked Pillow',
        labelAr: 'لحاف متجعد غير مشدود ووسادة مائلة',
        mistake:
          'The white duvet cuff is bunched unevenly with deep wrinkles while the front lumbar pillow sits crookedly.',
        mistakeAr:
          'ثنية اللحاف متكتلة ومجعدة والوسادة الأمامية مائلة خارج المنتصف بدلاً من الشد الفندقي المتناسق.',
        solution:
          'Step 1: Tuck sheets with 45-degree hospital corners. Step 2: Steam duvet creases flat. Step 3: Center all pillows symmetrically.',
        solutionAr:
          '1) شد الملاءة بزوايا 45 درجة. 2) فرد تجاعيد اللحاف بالبخار. 3) توسيط جميع الوسائد بتناظر.',
      },
      {
        id: 7,
        xPercent: 49,
        yPercent: 51,
        label: 'Leftover Food Tray on Bed Mattress',
        labelAr: 'صينية طعام متروكة فوق مرتبة السرير',
        mistake:
          'A room-service tray holding half-eaten pastries and coffee cups was left directly on top of the white bed duvet.',
        mistakeAr:
          'صينية خدمة الغرف بأطباق وبقايا طعام وأكواب متروكة مباشرة فوق مفرش السرير الأبيض مما يعرضه للبقع.',
        solution:
          'Step 1: Clear dirty room-service tray to hallway runner. Step 2: Inspect duvet for crumbs/stains. Step 3: Replace linen if stained.',
        solutionAr:
          '1) رفع صينية الطعام فوراً وتسليمها لمسؤول الممرات. 2) فحص اللحاف من الفتات أو البقع. 3) تغيير المفرش إذا لزم.',
      },
      {
        id: 8,
        xPercent: 28,
        yPercent: 63,
        label: 'Coffee Cup, Bottles & Tangled Throw on Bench',
        labelAr: 'أكواب وزجاجات فارغة ومفرش مبعثر على المقعد',
        mistake:
          'Used plastic water bottles, a takeaway coffee cup, and a tangled grey throw blanket clutter the foot-of-bed bench.',
        mistakeAr:
          'تُركت زجاجات مياه فارغة وكوب قهوة مستعمل مع بطانية رمادية مبعثرة فوق مقعد نهاية السرير.',
        solution:
          'Step 1: Discard trash cup & bottles. Step 2: Brush bench upholstery clean. Step 3: Fold the grey throw neatly at the left edge.',
        solutionAr:
          '1) التخلص من الأكواب والزجاجات. 2) تنظيف قماش المقعد. 3) طي المفرش الرمادي بشكل مستطيل أنيق على الطرف.',
      },
      {
        id: 9,
        xPercent: 12,
        yPercent: 69,
        label: 'Curled Jute Rug Tripping Corner',
        labelAr: 'طرف سجادة مثني يشكل خطر تعثر',
        mistake:
          'The woven jute rug corner is curled upward into a dangerous tripping fold along the window walkway.',
        mistakeAr:
          'زاوية السجادة المنسوجة مثنية للأعلى مما يسبب خطر تعثر للنزيل أثناء المشي بجانب النافذة.',
        solution:
          'Step 1: Vacuum underneath the curled edge. Step 2: Apply non-slip corner pad. Step 3: Press rug completely flat against floor.',
        solutionAr:
          '1) الكنس أسفل طرف السجادة. 2) تثبيت لاصق مانع للانزلاق. 3) فرد الزاوية لتستوي تماماً على الأرض.',
      },
      {
        id: 10,
        xPercent: 12,
        yPercent: 89,
        label: 'Yellow Dustpan, Broom & Cord on Floor',
        labelAr: 'جاروف أصفر وفرشاة وسلك متشابك على الأرضية',
        mistake:
          'A bright yellow dustpan, hand broom, and coiled black power cord were left lying on the dark hardwood floor.',
        mistakeAr:
          'تُرك جاروف أصفر وفرشاة وسلك كهربائي متشابك على الأرضية الخشبية أمام السرير بعد انتهاء التنظيف.',
        solution:
          'Step 1: Coil the cord and stow tools on the trolley. Step 2: Microfiber damp-mop the hardwood corner. Step 3: Do a doorway tool sweep.',
        solutionAr:
          '1) لف السلك وإعادة الجاروف والفرشاة للعربة. 2) مسح الأرضية الخشبية. 3) فحص الغرفة من عند الباب قبل المغادرة.',
      },
    ],
    auditZones: [
      {
        id: 'nightstand-chemical',
        xMin: 86,
        xMax: 100,
        yMin: 56,
        yMax: 78,
        objectName: 'Blue Spray Bottle & Uncovered Water Glass',
        objectNameAr: 'زجاجة المنظف الكيميائي بجانب كوب الماء',
        status: 'mistake',
        whyEn: 'Chemical spray bottles must never sit beside guest drinking glassware.',
        whyAr: 'ترك المنظف الكيميائي بجانب كوب الشرب يمثل خطر تسمم وتلوث.',
        fixEn: 'Move spray bottle to cart, provide sealed carafe & coaster, and wipe tray.',
        fixAr: '1) إبعاد الزجاجة للعربة. 2) وضع كراف نظيف بغطاء. 3) تعقيم سطح الكومود.',
        linkedMistakeId: 1,
      },
      {
        id: 'nightstand-drawer',
        xMin: 74,
        xMax: 86,
        yMin: 68,
        yMax: 94,
        objectName: 'Half-Open Drawer & Hanging Cloth',
        objectNameAr: 'درج الكومود المفتوح والفوطة المتدلية',
        status: 'mistake',
        whyEn: 'An open drawer with a hanging cloth creates a bump hazard and sloppy reset.',
        whyAr: 'ترك الدرج مفتوحاً وتدلي فوطة التنظيف يشير لعدم إتمام العمل.',
        fixEn: 'Remove rag to laundry, check inside drawer, and push flush shut.',
        fixAr: '1) جمع الفوطة للغسيل. 2) فحص الدرج. 3) إغلاق الدرج بالكامل.',
        linkedMistakeId: 2,
      },
      {
        id: 'bedside-lampshade',
        xMin: 85,
        xMax: 100,
        yMin: 28,
        yMax: 55,
        objectName: 'Crooked Bedside Lampshade',
        objectNameAr: 'غطاء الأباجورة المائل',
        status: 'mistake',
        whyEn: 'The lamp shade tilts visibly off-axis from rushed dusting.',
        whyAr: 'ميلان غطاء الأباجورة يشوه المنظر العام للسرير والكومود.',
        fixEn: 'Straighten the shade level and align the back seam.',
        fixAr: '1) ضبط استواء غطاء الأباجورة. 2) إخفاء خط الوصل للخلف.',
        linkedMistakeId: 3,
      },
      {
        id: 'crooked-wall-frame',
        xMin: 46,
        xMax: 61,
        yMin: 18,
        yMax: 40,
        objectName: 'Tilted Ocean Wall Painting',
        objectNameAr: 'لوحة الحائط المائلة',
        status: 'mistake',
        whyEn: 'The framed picture hangs visibly crooked by roughly 15 degrees.',
        whyAr: 'اللوحة معلقة بشكل مائل واضح يكسر توازن الغرفة.',
        fixEn: 'Level frame horizontally and wipe glass free of fingerprints.',
        fixAr: '1) ضبط استواء اللوحة أفقياً. 2) مسح الزجاج.',
        linkedMistakeId: 4,
      },
      {
        id: 'armchair-robe',
        xMin: 37,
        xMax: 48,
        yMin: 35,
        yMax: 48,
        objectName: 'Crumpled Bathrobe on Armchair',
        objectNameAr: 'الروب المبعثر على الكرسي',
        status: 'mistake',
        whyEn: 'A damp wrinkled bathrobe was dumped on the corner chair instead of hung neatly.',
        whyAr: 'ترك الروب مكرمشاً على الكرسي يعطي انطباعاً بأن الغرفة غير مجهزة.',
        fixEn: 'Replace with steamed robe on closet hook and straighten armchair cushions.',
        fixAr: '1) استبدال الروب بآخر نظيف بالدولاب. 2) تنسيق الكرسي.',
        linkedMistakeId: 5,
      },
      {
        id: 'duvet-bedding',
        xMin: 52,
        xMax: 76,
        yMin: 42,
        yMax: 84,
        objectName: 'Wrinkled Duvet & Crooked Pillow',
        objectNameAr: 'اللحاف المتجعد والوسادة المائلة',
        status: 'mistake',
        whyEn: 'Uneven duvet folds and tilted pillow fail 5-star bed presentation.',
        whyAr: 'كرمشة اللحاف وميلان الوسادة يخالفان معيار تجهيز السرير.',
        fixEn: 'Tension sheets at 45° corners, steam duvet, and center pillows.',
        fixAr: '1) شد الزوايا 45 درجة. 2) فرد اللحاف بالبخار. 3) توسيط الوسائد.',
        linkedMistakeId: 6,
      },
      {
        id: 'bed-roomservice-tray',
        xMin: 40,
        xMax: 52,
        yMin: 45,
        yMax: 58,
        objectName: 'Room-Service Food Tray on Bed',
        objectNameAr: 'صينية الطعام فوق السرير',
        status: 'mistake',
        whyEn: 'Dirty plates and cups on clean bedding risk grease stains and crumbs.',
        whyAr: 'وجود بقايا الطعام على اللحاف الأبيض يعرض المفروشات للبقع.',
        fixEn: 'Clear tray to corridor cart and inspect/replace top duvet sheet.',
        fixAr: '1) رفع الصينية فوراً. 2) فحص نظافة اللحاف.',
        linkedMistakeId: 7,
      },
      {
        id: 'bench-clutter',
        xMin: 21,
        xMax: 41,
        yMin: 56,
        yMax: 78,
        objectName: 'Bench Coffee Cup, Bottles & Messy Throw',
        objectNameAr: 'كوب القهوة والزجاجات والمفرش على المقعد',
        status: 'mistake',
        whyEn: 'Empty takeaway cup, water bottles, and bunched throw cover the bench.',
        whyAr: 'ترك مخلفات الشرب والمفرش مبعثراً على المقعد يفسد المظهر.',
        fixEn: 'Discard trash, brush seat, and fold grey throw neatly on bench corner.',
        fixAr: '1) إزالة المخلفات. 2) تنظيف المقعد. 3) طي المفرش بأناقة.',
        linkedMistakeId: 8,
      },
      {
        id: 'curled-rug',
        xMin: 4,
        xMax: 23,
        yMin: 60,
        yMax: 78,
        objectName: 'Curled Jute Rug Corner',
        objectNameAr: 'طرف السجادة المثني',
        status: 'mistake',
        whyEn: 'Buckled jute rug corner creates a high-risk trip hazard.',
        whyAr: 'انثناء السجادة للأعلى يعرض النزيل للسقوط والتعثر.',
        fixEn: 'Vacuum edge, apply non-slip anchor tape, and press flat.',
        fixAr: '1) كنس الحافة. 2) تثبيت لاصق مانع للانزلاق. 3) فرد السجادة.',
        linkedMistakeId: 9,
      },
      {
        id: 'floor-dustpan-cord',
        xMin: 2,
        xMax: 22,
        yMin: 80,
        yMax: 99,
        objectName: 'Yellow Dustpan, Broom & Tangled Cord',
        objectNameAr: 'الجاروف الأصفر والفرشاة والسلك على الأرض',
        status: 'mistake',
        whyEn: 'Abandoned cleaning tools and loose cord obstruct walking safety.',
        whyAr: 'نسيان أدوات التنظيف والأسلاك على الأرض مخالفة سلامة واضحة.',
        fixEn: 'Stow dustpan/cord back on cart and buff floor clean.',
        fixAr: '1) إعادة الأدوات للعربة. 2) مسح الأرضية الخشبية.',
        linkedMistakeId: 10,
      },
    ],
    preventionRule:
      'Complete a 10-point doorway scan—wall frames, lamps, chairs, bed, bench, drawers, and floors—before marking any suite Ready.',
    preventionRuleAr:
      'تنفيذ فحص الـ 10 نقاط من عند الباب: اللوحات، الإضاءة، الكراسي، السرير، المقعد، الأدراج، والأرضيات قبل اعتماد الغرفة.',
  },
  {
    id: 'bathroom-audit',
    indexLabel: '02',
    title: 'Spa Bathroom Audit',
    titleAr: 'تدقيق حمام السبا',
    zoneLabel: 'Wet-Zone Hygiene & Safety (10 Errors)',
    zoneLabelAr: 'نظافة الحمام والتنسيق النهائي (10 أخطاء)',
    imageSrc: '/src/assets/images/hk_mistake_bathroom_ten_1796046918601.jpg',
    fixedImageSrc: '/src/assets/images/hk_fixed_bathroom_spots_1796039843667.jpg',
    imageAlt:
      'Luxury marble hotel bathroom showing 10 defects: empty cardboard roll and crumpled tissue on window ledge, wet mop leaning left, spray bottle and sponge on shower stool, soap scum streaks on shower glass, blue brush in soapy shower puddle, overflowing trash bin on floor, slipped crooked towel on wall rack, open vanity drawer, crumpled towel on counter, and toothpaste smeared mirror with crooked soap pump and plastic wrapper',
    fixedImageAlt:
      'Corrected spotless marble hotel spa bathroom with empty clean window sill, mop removed, empty shower stool, crystal clear shower glass, dry clean floor, neatly hung rack towels, closed vanity drawer, rolled counter spa towels, and gleaming mirror',
    audiencePrompt:
      'Spot all 10 bathroom mistakes: tap ANY pin (1–10) or surface across the window, shower, floor, rack, drawer, or mirror to inspect & fix.',
    audiencePromptAr:
      'اكتشف الأخطاء العشرة في الحمام: اضغط على أي رقم (1–10) أو أي منطقة بالصورة لمشاهدة السبب وخطوات التنفيذ الصحيح.',
    mistakes: [
      {
        id: 1,
        xPercent: 5,
        yPercent: 62,
        label: 'Empty TP Core & Crumpled Tissue on Sill',
        labelAr: 'بكرة ورق فارغة ومناديل مستعملة على حافة النافذة',
        mistake:
          'An empty cardboard toilet-paper core and crumpled tissues were left sitting conspicuously on the limestone window sill.',
        mistakeAr:
          'تُركت بكرة ورق كرتونية فارغة ومناديل مكرمشة على حافة النافذة الرخامية اليسرى.',
        solution:
          'Step 1: Discard core & used tissues into lined waste bag. Step 2: Sanitize window stone ledge. Step 3: Restock sealed spare toilet roll.',
        solutionAr:
          '1) إزالة البكرة الفارغة والمناديل للنفايات. 2) مسح وتعقيم حافة النافذة. 3) تزويد لفة ورق جديدة مختومة.',
      },
      {
        id: 2,
        xPercent: 26,
        yPercent: 92,
        label: 'Dirty Wet Mop Left Leaning on Floor',
        labelAr: 'ممسحة أرضية متسخة متروكة داخل الحمام',
        mistake:
          'A long-handled dirty string mop rests wetly on the white marble bathroom floor beside the glass shower entry.',
        mistakeAr:
          'ممسحة خيوط مبللة ومتسخة متروكة مستندة إلى الجدار وعلى أرضية الرخام أمام الدش.',
        solution:
          'Step 1: Remove wet mop immediately to utility closet. Step 2: Dry marble floor with chamois cloth. Step 3: Place non-slip bath mat cleanly.',
        solutionAr:
          '1) إخراج الممسحة فوراً لمخزن المعدات. 2) تجفيف الرخام تماماً من الرطوبة. 3) التحقق من خلو المدخل من الانزلاق.',
      },
      {
        id: 3,
        xPercent: 26,
        yPercent: 65,
        label: 'Chemical Spray & Sponge on Shower Stool',
        labelAr: 'زجاجة منظف وإسفنجة فوق مقعد الدش',
        mistake:
          'A blue chemical spray bottle and dirty yellow scrub sponge sit abandoned on the wooden shower bench.',
        mistakeAr:
          'تُركت زجاجة المنظف الكيميائية الزرقاء وإسفنجة الفرك الصفراء فوق المقعد الخشبي داخل الدش.',
        solution:
          'Step 1: Return spray and sponge to locked trolley caddy. Step 2: Rinse and wipe teak bench dry. Step 3: Verify tool count.',
        solutionAr:
          '1) إرجاع البخاخ والإسفنجة للعربة. 2) شطف وتجفيف المقعد الخشبي. 3) التأكد من عدم ترك أي أداة.',
      },
      {
        id: 4,
        xPercent: 41,
        yPercent: 58,
        label: 'Soap Scum & Streaks on Shower Glass',
        labelAr: 'بقع صابون وخطوط مائية على زجاج الدش',
        mistake:
          'Dried white soap scum and vertical water streaks cloud the frameless shower glass because it was not squeegeed.',
        mistakeAr:
          'خطوط بيضاء وآثار صابون جافة تغطي زجاج كابينة الدش لعدم تجفيفه بممسحة السيليكون.',
        solution:
          'Step 1: Mist neutral stone-safe descaler. Step 2: Squeegee top-to-bottom. Step 3: Buff spotless with dry microfiber.',
        solutionAr:
          '1) رش مزيل ترسبات آمن على الرخام. 2) السحب بممسحة السيليكون. 3) تلميع الزجاج بفوطة مايكروفايبر جافة.',
      },
      {
        id: 5,
        xPercent: 45,
        yPercent: 86,
        label: 'Scrub Brush & Soapy Puddle on Shower Floor',
        labelAr: 'فرشاة تنظيف زرقاء ورغوة صابون بأرضية الدش',
        mistake:
          'A bright blue scrub brush sits inside an unrinsed soapy foam puddle along the bottom glass track inside the shower.',
        mistakeAr:
          'فرشاة تنظيف زرقاء متروكة وسط بركة رغوة صابون لم تُشطف على أرضية الدش عند الحافة السفلية.',
        solution:
          'Step 1: Remove scrub brush to red wet-zone caddy. Step 2: Flush drain and rinse soap suds thoroughly. Step 3: Squeegee shower floor dry.',
        solutionAr:
          '1) سحب الفرشاة لسلة الحمام الحمراء. 2) شطف الرغوة بالكامل وتنظيف المصرف. 3) تجفيف أرضية الدش.',
      },
      {
        id: 6,
        xPercent: 57,
        yPercent: 91,
        label: 'Overflowing Unlined Floor Trash Bin',
        labelAr: 'سلة مهملات ممتلئة دون كيس على الأرضية',
        mistake:
          'A small mesh trash basket sits overflowing with crumpled used paper towels without a clean sanitary liner.',
        mistakeAr:
          'سلة المهملات ممتلئة بمناديل مستعملة متناثرة دون كيس صحي مبطن بين الدش والخزانة.',
        solution:
          'Step 1: Empty all waste into sealed trolley bag. Step 2: Sanitize the mesh bin & dry it. Step 3: Fit a fresh crisp liner and tuck neatly under vanity.',
        solutionAr:
          '1) تفريغ النفايات في كيس العربة المغلق. 2) تعقيم السلة وتجفيفها. 3) تركيب كيس جديد وإعادتها تحت المغسلة.',
      },
      {
        id: 7,
        xPercent: 69,
        yPercent: 34,
        label: 'Slipped Crooked Towel on Chrome Wall Rack',
        labelAr: 'منشفة متدلية ومائلة على حامل الجدار',
        mistake:
          'The bath towel on the wall chrome warmer hangs crookedly, bunched sideways instead of folded straight in thirds.',
        mistakeAr:
          'المنشفة البيضاء المعلقة على الحامل المعدني الجداري متدلية بشكل مائل ومكرمش غير منتظم.',
        solution:
          'Step 1: Inspect towel for cleanliness. Step 2: Fold bath sheet lengthwise in neat thirds. Step 3: Hang straight with hidden rear seams.',
        solutionAr:
          '1) فحص نظافة المنشفة. 2) طيها طولياً إلى ثلاثة أجزاء متساوية. 3) تعليقها باستقامة تامة.',
      },
      {
        id: 8,
        xPercent: 69,
        yPercent: 83,
        label: 'Half-Open Vanity Cabinet Drawer',
        labelAr: 'درج خزانة المغسلة مفتوح جزئياً',
        mistake:
          'The dark wood vanity drawer beneath the marble counter was left visibly pulled open.',
        mistakeAr:
          'تُرك درج الخزانة الخشبية أسفل الحوض مفتوحاً مما يشوه التنظيم ويعرض النزيل للاصطدام.',
        solution:
          'Step 1: Check inside drawer for hair or stray items. Step 2: Wipe chrome pull knob. Step 3: Push drawer flush shut.',
        solutionAr:
          '1) فحص الدرج من الداخل. 2) تعقيم وتلميع المقبض. 3) إغلاق الدرج بالكامل.',
      },
      {
        id: 9,
        xPercent: 77,
        yPercent: 68,
        label: 'Crumpled Wet Towel on Marble Counter',
        labelAr: 'منشفة مبللة ومجعدة على رخام المغسلة',
        mistake:
          'A damp crumpled towel sprawls across the marble sink vanity instead of tightly rolled fresh spa towels.',
        mistakeAr:
          'تُركت منشفة مستعملة مجعدة على سطح الرخام بدلاً من تقديم مناشف نظيفة ملفوفة بإحكام.',
        solution:
          'Step 1: Bag used towel for laundry. Step 2: Sanitize and dry the marble counter. Step 3: Stage two neatly rolled white spa towels.',
        solutionAr:
          '1) نقل المنشفة لكيس الغسيل. 2) تعقيم وتجفيف الرخام. 3) رص منشفتين نظيفتين ملفوفتين بتناسق.',
      },
      {
        id: 10,
        xPercent: 91,
        yPercent: 43,
        label: 'Smeared Mirror, Tilted Soap Pump & Wrapper',
        labelAr: 'بقع معجون على المرآة وموزع صابون مائل وغلاف',
        mistake:
          'White toothpaste splashes coat the right vanity mirror above a crooked soap dispenser and leftover plastic wrapper.',
        mistakeAr:
          'لطخات معجون أسنان على المرآة، وموزع صابون مائل، وغلاف بلاستيكي متروك بجانب الحوض.',
        solution:
          'Step 1: Trash plastic wrapper. Step 2: Polish mirror glass streak-free. Step 3: Clean and center soap dispenser forward.',
        solutionAr:
          '1) إزالة الغلاف البلاستيكي. 2) تلميع المرآة دون خطوط. 3) تنظيف ومحاذاة موزع الصابون للأمام.',
      },
    ],
    auditZones: [
      {
        id: 'window-tp-core',
        xMin: 0,
        xMax: 12,
        yMin: 48,
        yMax: 72,
        objectName: 'Empty TP Core & Crumpled Tissue on Window Ledge',
        objectNameAr: 'بكرة ورق فارغة ومناديل على حافة النافذة',
        status: 'mistake',
        whyEn: 'Used tissues and empty cardboard roll remain visibly on the left sill.',
        whyAr: 'ترك البكرة الفارغة والمناديل المستعملة على النافذة مخالفة نظافة واضحة.',
        fixEn: 'Discard trash, wipe ledge dry, and replenish fresh wrapped roll.',
        fixAr: '1) إزالة المخلفات. 2) مسح الحافة. 3) وضع بكرة جديدة مغلفة.',
        linkedMistakeId: 1,
      },
      {
        id: 'wet-mop-floor',
        xMin: 12,
        xMax: 33,
        yMin: 78,
        yMax: 99,
        objectName: 'Dirty Wet Mop on Marble Floor',
        objectNameAr: 'الممسحة المتسخة على أرضية الرخام',
        status: 'mistake',
        whyEn: 'A wet string mop left leaning in the guest bathroom drips dirty water.',
        whyAr: 'ترك الممسحة المبللة داخل الحمام يسبب بلل الأرضية وخطر الانزلاق.',
        fixEn: 'Remove mop to service pantry and dry the marble floor.',
        fixAr: '1) إخراج الممسحة لمخزن الخدمة. 2) تجفيف الرخام بالكامل.',
        linkedMistakeId: 2,
      },
      {
        id: 'shower-bench-chemical',
        xMin: 18,
        xMax: 32,
        yMin: 52,
        yMax: 76,
        objectName: 'Spray Bottle & Sponge on Shower Stool',
        objectNameAr: 'زجاجة المنظف والإسفنجة على مقعد الدش',
        status: 'mistake',
        whyEn: 'Cleaning chemicals and sponge were forgotten inside the shower stall.',
        whyAr: 'نسيان المنظفات والإسفنجة داخل كابينة الدش خطأ سلامة جسيم.',
        fixEn: 'Return bottle & sponge to trolley and dry teak bench.',
        fixAr: '1) إرجاع الأدوات للعربة. 2) تجفيف المقعد الخشبي.',
        linkedMistakeId: 3,
      },
      {
        id: 'shower-glass-door',
        xMin: 33,
        xMax: 58,
        yMin: 15,
        yMax: 76,
        objectName: 'Soap Scum Streaks on Shower Glass',
        objectNameAr: 'خطوط الصابون والأملاح على زجاج الدش',
        status: 'mistake',
        whyEn: 'Dried soap trails remain because glass was not squeegeed dry.',
        whyAr: 'بقايا الصابون على الزجاج تدل على إغفال السحب بالممسحة المطاطية.',
        fixEn: 'Apply stone-safe descaler, squeegee vertically, and buff clear.',
        fixAr: '1) رش مزيل الترسبات. 2) السحب بممسحة السيليكون. 3) التلميع.',
        linkedMistakeId: 4,
      },
      {
        id: 'shower-floor-brush',
        xMin: 36,
        xMax: 52,
        yMin: 77,
        yMax: 96,
        objectName: 'Blue Scrub Brush & Soapy Puddle',
        objectNameAr: 'فرشاة التنظيف ورغوة الصابون بالدش',
        status: 'mistake',
        whyEn: 'A floor brush sits in unrinsed soap suds inside the shower curb.',
        whyAr: 'ترك فرشاة التنظيف وسط رغوة صابون لم تُشطف في أرضية الدش.',
        fixEn: 'Collect brush, flush soap suds thoroughly, and dry floor.',
        fixAr: '1) سحب الفرشاة للعربة. 2) شطف الرغوة بالكامل وتجفيف الأرضية.',
        linkedMistakeId: 5,
      },
      {
        id: 'overflowing-trash-bin',
        xMin: 52,
        xMax: 63,
        yMin: 80,
        yMax: 99,
        objectName: 'Overflowing Mesh Trash Bin',
        objectNameAr: 'سلة النفايات الممتلئة دون كيس',
        status: 'mistake',
        whyEn: 'Unlined trash basket overflows onto the white marble floor.',
        whyAr: 'امتلاء سلة القمامة وتناثر المناديل دون كيس يسيء لنظافة الحمام.',
        fixEn: 'Empty bin, sanitize mesh, insert fresh liner, and stow under vanity.',
        fixAr: '1) تفريغ وتعقيم السلة. 2) تركيب كيس جديد.',
        linkedMistakeId: 6,
      },
      {
        id: 'wall-rack-towel',
        xMin: 62,
        xMax: 76,
        yMin: 20,
        yMax: 56,
        objectName: 'Crooked Slipped Towel on Wall Rack',
        objectNameAr: 'منشفة متدلية بشكل مائل على الحامل',
        status: 'mistake',
        whyEn: 'Towel hangs unevenly off the heated wall bar.',
        whyAr: 'المنشفة معلقة بعشوائية وميلان على الحامل الجداري.',
        fixEn: 'Fold bath towel neatly in thirds and hang straight.',
        fixAr: '1) طي المنشفة بانتظام. 2) تعليقها باستقامة.',
        linkedMistakeId: 7,
      },
      {
        id: 'vanity-open-drawer',
        xMin: 63,
        xMax: 76,
        yMin: 74,
        yMax: 98,
        objectName: 'Half-Open Vanity Drawer',
        objectNameAr: 'درج خزانة المغسلة المفتوح',
        status: 'mistake',
        whyEn: 'Drawer pulled open beneath basin obstructs walkway.',
        whyAr: 'ترك الدرج مفتوحاً قد يسبب اصطدام النزيل.',
        fixEn: 'Check drawer interior, wipe knob, and push flush shut.',
        fixAr: '1) فحص الدرج. 2) إغلاقه بإحكام.',
        linkedMistakeId: 8,
      },
      {
        id: 'vanity-crumpled-towel',
        xMin: 64,
        xMax: 85,
        yMin: 57,
        yMax: 74,
        objectName: 'Crumpled Wet Towel on Marble Vanity',
        objectNameAr: 'منشفة مبللة مجعدة على الرخام',
        status: 'mistake',
        whyEn: 'Damp crumpled towel looks like uncollected guest laundry.',
        whyAr: 'ترك منشفة مبللة مكرمشة يظهر الحمام غير جاهز للاستقبال.',
        fixEn: 'Remove to soiled laundry, dry marble, and roll 2 crisp spa towels.',
        fixAr: '1) رفع المنشفة للغسيل. 2) تجفيف الرخام. 3) لف منشفتين نظيفتين.',
        linkedMistakeId: 9,
      },
      {
        id: 'mirror-soap-pump',
        xMin: 83,
        xMax: 100,
        yMin: 8,
        yMax: 68,
        objectName: 'Smeared Mirror, Crooked Soap Pump & Wrapper',
        objectNameAr: 'المرآة الملطخة وموزع الصابون المائل والغلاف',
        status: 'mistake',
        whyEn: 'Toothpaste smears, tilted dispenser, and plastic trash clutter mirror zone.',
        whyAr: 'بقع المعجون على المرآة مع موزع مائل وغلاف بلاستيكي مهمل.',
        fixEn: 'Discard wrapper, buff mirror crystal clear, and center dispenser.',
        fixAr: '1) رمي الغلاف. 2) تلميع المرآة. 3) تعديل موزع الصابون.',
        linkedMistakeId: 10,
      },
    ],
    preventionRule:
      'Inspect window ledges, shower floor & glass, trash liners, towel alignment, vanity drawers, and mirror reflections before exit.',
    preventionRuleAr:
      'فحص حواف النوافذ، أرضية وزجاج الدش، سلال النفايات، تعليق المناشف، الأدراج، وانعكاس المرآة قبل المغادرة.',
  },
  {
    id: 'corridor-audit',
    indexLabel: '03',
    title: 'Corridor Safety Audit',
    titleAr: 'تدقيق سلامة الممرات',
    zoneLabel: 'Hallway Egress & Cart Hygiene (10 Errors)',
    zoneLabelAr: 'سلامة الممر وعربة الخدمة (10 أخطاء)',
    imageSrc: '/src/assets/images/hk_mistake_corridor_ten_1796046918241.jpg',
    fixedImageSrc: '/src/assets/images/hk_fixed_corridor_block_1796039844741.jpg',
    imageAlt:
      'Luxury hotel corridor showing 10 violations: abandoned vacuum in background walkway, leaning wet mop on left wall, dirty room-service tray on carpet, tangled black cord across walkway, knocked-over yellow Wet Floor sign, spilled coffee puddle and paper cup with dropped yellow rag, open cardboard boxes on side table, tipped blue spray bottle on cart top, messy linens hanging from clean shelf, and overflowing soiled towels plus open floor trash bag blocking Door 314',
    fixedImageAlt:
      'Corrected spotless hotel corridor with clear walkway, clean unstained carpet, aligned trolley parallel to wall, crisp folded clean towels, enclosed soiled hamper, and upright chemical caddy',
    audiencePrompt:
      'Spot all 10 corridor violations: tap ANY pin (1–10) or hazard on the carpet, walkway, side table, trolley, or Door 314 to fix.',
    audiencePromptAr:
      'اكتشف المخالفات العشر في الممر: اضغط على أي رقم (1–10) أو أي نقطة بالصورة لمعرفة الخطأ وخطوات التنفيذ الصحيح.',
    mistakes: [
      {
        id: 1,
        xPercent: 21,
        yPercent: 39,
        label: 'Abandoned Vacuum in Sunlit Walkway',
        labelAr: 'مكنسة كهربائية متروكة وسط الممر المضيء',
        mistake:
          'An upright commercial vacuum cleaner was abandoned unattended in the far corridor walkway, obstructing guest passage.',
        mistakeAr:
          'تُركت مكنسة كهربائية عمودية مهملة وسط الممر البعيد مما يعيق حركة النزلاء وعربات الحقائب.',
        solution:
          'Step 1: Unplug and roll vacuum back to utility closet or cart hook. Step 2: Check carpet pile lines. Step 3: Keep corridor unobstructed.',
        solutionAr:
          '1) فصل المكنسة وإعادتها لغرفة المعدات أو خطاف العربة. 2) مراجعة نظافة السجادة. 3) إبقاء الممر مفتوحاً.',
      },
      {
        id: 2,
        xPercent: 19,
        yPercent: 59,
        label: 'Wet Mop Leaning Against Left Table',
        labelAr: 'ممسحة مبللة مستندة على طاولة الممر اليسرى',
        mistake:
          'A damp string mop leans precariously against the left decorative wall table and mirror, dripping onto the runner carpet.',
        mistakeAr:
          'ممسحة أرضية مبللة متروكة بشكل مائل على طاولة الزينة اليسرى، مما يعرض النزلاء للبلل والسقوط.',
        solution:
          'Step 1: Return mop upright to pantry sink clamp. Step 2: Wipe console leg dry. Step 3: Spot-dry damp carpet fibers.',
        solutionAr:
          '1) إرجاع الممسحة لحامل المخزن عمودياً. 2) تجفيف الطاولة والخشب. 3) تجفيف السجادة فوراً.',
      },
      {
        id: 3,
        xPercent: 16,
        yPercent: 72,
        label: 'Dirty Room-Service Tray on Hallway Floor',
        labelAr: 'صينية طعام متسخة بأكواب على سجادة الممر',
        mistake:
          'A metal room-service tray with soiled plates and wine glasses sits directly on the corridor floor in the walking lane.',
        mistakeAr:
          'صينية طعام بأطباق متسخة وكؤوس زجاجية متروكة مباشرة على أرضية الممر مما يعرضها للكسر والتعثر.',
        solution:
          'Step 1: Lift tray onto service runner cart immediately. Step 2: Log room pickup on PMS app. Step 3: Inspect hallway carpet for crumbs.',
        solutionAr:
          '1) رفع الصينية فوراً على عربة الخدمة المخصصة. 2) تسجيل الاستلام في النظام. 3) تنظيف السجادة من أي فتات.',
      },
      {
        id: 4,
        xPercent: 14,
        yPercent: 86,
        label: 'Tangled Black Power Cord Across Carpet',
        labelAr: 'سلك كهربائي متشابك يقطع مسار الممر',
        mistake:
          'Loops of tangled black power cord snake across the entire width of the guest carpet—an immediate trip hazard.',
        mistakeAr:
          'سلك كهربائي طويل متشابك وممدود بعرض سجادة مرور النزلاء، ما يمثل خطر تعثر وإصابة خطير.',
        solution:
          'Step 1: Unplug cord from wall socket immediately. Step 2: Wind cord neatly onto cart bracket. Step 3: Never stretch cords across walkways.',
        solutionAr:
          '1) فصل السلك من المقبس فوراً. 2) لفه بإحكام على حامل العربة. 3) منع مد أي أسلاك بعرض الممر.',
      },
      {
        id: 5,
        xPercent: 31,
        yPercent: 57,
        label: 'Knocked-Over Wet Floor Caution Sign',
        labelAr: 'لوحة تحذير أرضية مبللة ملقاة على جانبها',
        mistake:
          'A bright yellow Wet Floor A-frame caution sign lies flat on its side in the middle of the hallway, becoming a trip hazard itself.',
        mistakeAr:
          'لوحة التحذير الصفراء مقلوبة على جانبها وسط الممر بدلاً من وقوفها بشكل سليم أو رفعها بعد الجفاف.',
        solution:
          'Step 1: Stand sign upright only while floor is wet. Step 2: Dry hardwood/carpet safely. Step 3: Fold and stow sign on trolley once dry.',
        solutionAr:
          '1) إقامة اللوحة عمودياً فقط أثناء الرطوبة. 2) تجفيف الأرضية بأمان. 3) طي اللوحة وتخزينها بالعربة بعد الجفاف.',
      },
      {
        id: 6,
        xPercent: 33,
        yPercent: 91,
        label: 'Coffee Spill, Cup & Dropped Yellow Rag',
        labelAr: 'بقعة قهوة مسكوبة وكوب وفوطة صفراء على السجادة',
        mistake:
          'Dark spilled coffee, an overturned paper cup, and a dropped yellow floor rag stain the foreground guest carpet.',
        mistakeAr:
          'قهوة مسكوبة وكوب ورقي مقلوب مع فوطة تنظيف صفراء ملقاة مباشرة فوق سجاد الممر.',
        solution:
          'Step 1: Pick up cup & soiled yellow rag. Step 2: Blot and spot-extract coffee stain immediately. Step 3: Place upright cone until dry.',
        solutionAr:
          '1) رفع الكوب والفوطة الصفراء للغسيل. 2) معالجة بقعة القهوة بمزيل البقع فوراً. 3) وضع قمع تحذير حتى تمام الجفاف.',
      },
      {
        id: 7,
        xPercent: 38,
        yPercent: 34,
        label: 'Open Cardboard Supply Boxes on Hall Table',
        labelAr: 'صناديق كرتون مفتوحة ومكدسة على طاولة الممر',
        mistake:
          'Sloppy opened brown cardboard boxes sit stacked directly on the decorative hallway console table in guest view.',
        mistakeAr:
          'صناديق كرتونية مفتوحة ومبعثرة موضوعة فوق طاولة الضيافة الجانبية أمام غرف النزلاء.',
        solution:
          'Step 1: Unpack supplies into pantry closet. Step 2: Flatten cardboard boxes flat. Step 3: Route cardboard to back-of-house recycling.',
        solutionAr:
          '1) نقل المستلزمات إلى مخزن الطابق. 2) طي الكرتون وتسطيحه. 3) إرساله لإعادة التدوير خلف الكواليس.',
      },
      {
        id: 8,
        xPercent: 55,
        yPercent: 32,
        label: 'Tipped Chemical Bottle on Trolley Top Deck',
        labelAr: 'زجاجة منظف مقلوبة أفقياً بالرف العلوي',
        mistake:
          'An unlocked blue spray bottle lies sideways on top of sponges where disinfectant can leak onto amenities.',
        mistakeAr:
          'زجاجة بخاخ كيميائي ملقاة أفقياً فوق الإسفنج، مما يسبب تسرب الكيماويات أو سقوطها.',
        solution:
          'Step 1: Lock spray trigger shut. Step 2: Stand every chemical bottle upright inside the divided caddy. Step 3: Wipe deck dry.',
        solutionAr:
          '1) إغلاق قفل البخاخ. 2) وضع جميع الزجاجات عمودياً في السلة المقسمة. 3) مسح الرف العلوي.',
      },
      {
        id: 9,
        xPercent: 48,
        yPercent: 58,
        label: 'Messy Linen Hanging Out of Clean Shelf',
        labelAr: 'مفروشات مبعثرة تخرج من رف المناشف النظيفة',
        mistake:
          'Unfolded rumpled white sheets spill out of the clean middle deck, brushing corridor air and trolley wheels.',
        mistakeAr:
          'ملاءات مبعثرة متدلية من الرف الأوسط النظيف وتلامس عجلات العربة وغبار الممر.',
        solution:
          'Step 1: Re-launder any exposed/wheel-grazed linen. Step 2: Fold towels with smooth edges facing inward. Step 3: Keep clean shelf enclosed.',
        solutionAr:
          '1) إرجاع القطع المكشوفة للمغسلة. 2) طي المناشف بحيث تتجه الحواف للداخل. 3) تنظيم الرف النظيف.',
      },
      {
        id: 10,
        xPercent: 67,
        yPercent: 53,
        label: 'Overflowing Laundry & Trash Blocking Door 314',
        labelAr: 'غسيل فائض وكيس قمامة يسدان باب الغرفة 314',
        mistake:
          'Soiled laundry overflows from the side bag while an untied floor trash bag and cart block guest doorway 314.',
        mistakeAr:
          'مناشف متسخة تفيض من الكيس الجانبي مع كيس قمامة مفتوح على الأرض وعربة تغلق مخرج الغرفة 314.',
        solution:
          'Step 1: Tie & stow trash inside cart chute and empty soiled bag at 60%. Step 2: Park cart flush along solid wall. Step 3: Clear Door 314 100%.',
        solutionAr:
          '1) ربط كيس القمامة داخل الحاوية وتفريغ المتسخ عند 60%. 2) ركن العربة بمحاذاة الجدار. 3) إخلاء باب 314 تماماً.',
      },
    ],
    auditZones: [
      {
        id: 'far-vacuum',
        xMin: 15,
        xMax: 27,
        yMin: 28,
        yMax: 49,
        objectName: 'Abandoned Upright Vacuum in Hallway',
        objectNameAr: 'المكنسة المتروكة وسط الممر',
        status: 'mistake',
        whyEn: 'Unattended vacuum cleaner narrows the sunlit corridor path.',
        whyAr: 'ترك المكنسة وسط الممر يعيق حركة النزلاء.',
        fixEn: 'Store vacuum neatly in service pantry when unattended.',
        fixAr: '1) إرجاع المكنسة لغرفة المعدات فوراً.',
        linkedMistakeId: 1,
      },
      {
        id: 'leaning-mop',
        xMin: 10,
        xMax: 24,
        yMin: 50,
        yMax: 65,
        objectName: 'Wet Mop Leaning on Left Wall Table',
        objectNameAr: 'الممسحة المبللة المستندة على الطاولة',
        status: 'mistake',
        whyEn: 'Wet mop head drips onto runner carpet and risks tipping over.',
        whyAr: 'الممسحة المبللة تشوه الممر وقد تسبب الانزلاق.',
        fixEn: 'Stow mop upright inside service closet and dry carpet.',
        fixAr: '1) تخزين الممسحة بالمخزن. 2) تجفيف الممر.',
        linkedMistakeId: 2,
      },
      {
        id: 'floor-room-service-tray',
        xMin: 8,
        xMax: 26,
        yMin: 66,
        yMax: 79,
        objectName: 'Room-Service Tray With Glasses on Carpet',
        objectNameAr: 'صينية الطعام المتسخة على أرضية الممر',
        status: 'mistake',
        whyEn: 'Dirty plates and stemmed wine glasses on the floor create breakage hazards.',
        whyAr: 'بقاء الصينية والكؤوس على السجادة يهدد بالكسر والتعثر.',
        fixEn: 'Remove tray on service cart and check carpet.',
        fixAr: '1) رفع الصينية فوراً لعربة الخدمة.',
        linkedMistakeId: 3,
      },
      {
        id: 'tangled-cord',
        xMin: 5,
        xMax: 27,
        yMin: 80,
        yMax: 95,
        objectName: 'Tangled Black Vacuum Cord Across Walkway',
        objectNameAr: 'السلك الكهربائي المتشابك على السجادة',
        status: 'mistake',
        whyEn: 'Coiled black cable spans the walkway where guests roll suitcases.',
        whyAr: 'السلك المتشابك بعرض الممر يعرض النزلاء للتعثر.',
        fixEn: 'Unplug and wind cable tightly onto cart hook.',
        fixAr: '1) فصل ولف السلك بإحكام على العربة.',
        linkedMistakeId: 4,
      },
      {
        id: 'toppled-wet-sign',
        xMin: 25,
        xMax: 37,
        yMin: 49,
        yMax: 65,
        objectName: 'Knocked-Over Yellow Wet Floor Sign',
        objectNameAr: 'لوحة التحذير الصفراء المقلوبة',
        status: 'mistake',
        whyEn: 'A fallen safety sign blocks the aisle instead of warning cleanly.',
        whyAr: 'سقوط لوحة التحذير وسط الممر يحولها لعائق تعثر.',
        fixEn: 'Stand upright while drying or fold away onto cart once dry.',
        fixAr: '1) إقامة اللوحة أو طيها بعد تجفيف الأرضية.',
        linkedMistakeId: 5,
      },
      {
        id: 'coffee-spill-rag',
        xMin: 27,
        xMax: 56,
        yMin: 82,
        yMax: 99,
        objectName: 'Coffee Spill, Cup & Dropped Yellow Rag',
        objectNameAr: 'بقعة القهوة والكوب والفوطة الصفراء على الأرض',
        status: 'mistake',
        whyEn: 'Spilled coffee stain, paper cup, and dirty rag sit in foreground path.',
        whyAr: 'بقعة القهوة المسكوبة والفوطة المتسخة تشوه مدخل الممر.',
        fixEn: 'Pick up cup & rag and spot-extract coffee stain immediately.',
        fixAr: '1) رفع الكوب والفوطة. 2) تنظيف بقعة القهوة فوراً.',
        linkedMistakeId: 6,
      },
      {
        id: 'cardboard-boxes',
        xMin: 32,
        xMax: 44,
        yMin: 22,
        yMax: 46,
        objectName: 'Open Cardboard Supply Boxes on Hall Table',
        objectNameAr: 'صناديق الكرتون المفتوحة على الطاولة الجانبية',
        status: 'mistake',
        whyEn: 'Cardboard delivery cartons should never be unpacked in guest hallways.',
        whyAr: 'يُمنع وضع كراتين التوريد المفتوحة على طاولات ممرات النزلاء.',
        fixEn: 'Unpack inside linen pantry and flatten boxes for recycling.',
        fixAr: '1) نقل الصناديق للمخزن. 2) طي الكرتون لإعادة التدوير.',
        linkedMistakeId: 7,
      },
      {
        id: 'trolley-top-caddy',
        xMin: 44,
        xMax: 65,
        yMin: 22,
        yMax: 41,
        objectName: 'Tipped Spray Bottle on Trolley Top Deck',
        objectNameAr: 'زجاجة المنظف المقلوبة بالرف العلوي',
        status: 'mistake',
        whyEn: 'Sideways chemical bottle risks leaks onto sponges and amenities.',
        whyAr: 'الزجاجة المقلوبة قد تسرب المنظفات فوق الإسفنج.',
        fixEn: 'Lock spray trigger and stand upright inside divided caddy.',
        fixAr: '1) إغلاق القفل. 2) وضع الزجاجة عمودياً في السلة.',
        linkedMistakeId: 8,
      },
      {
        id: 'trolley-middle-linen',
        xMin: 39,
        xMax: 55,
        yMin: 42,
        yMax: 78,
        objectName: 'Messy Unfolded Sheets on Clean Shelf',
        objectNameAr: 'ملاءات مبعثرة متدلية من الرف النظيف',
        status: 'mistake',
        whyEn: 'Hanging sheets collect corridor dust and graze trolley wheels.',
        whyAr: 'تدلي الملاءات يعرضها للتلوث وتلامس العجلات.',
        fixEn: 'Re-launder exposed linens and fold remaining towels inward.',
        fixAr: '1) إعادة القطع المكشوفة للغسيل. 2) طي ورص المناشف للداخل.',
        linkedMistakeId: 9,
      },
      {
        id: 'door314-egress-trash',
        xMin: 56,
        xMax: 80,
        yMin: 40,
        yMax: 99,
        objectName: 'Overflowing Soiled Laundry & Trash Bag Blocking Door 314',
        objectNameAr: 'الغسيل الفائض وكيس النفايات أمام الباب 314',
        status: 'mistake',
        whyEn: 'Overflowing hamper, untied floor trash bag, and cart block Door 314.',
        whyAr: 'تراكم المتسخ وكيس القمامة على الأرض يسدان مخرج الغرفة 314.',
        fixEn: 'Tie waste inside cart, empty hamper at 60%, and park along solid wall.',
        fixAr: '1) ربط القمامة وتفريغ المتسخ عند 60%. 2) ركن العربة بمحاذاة الجدار.',
        linkedMistakeId: 10,
      },
    ],
    preventionRule:
      'Keep hallways 100% free of cords, trays, spilled cups, cartons, mops, and fallen signs; park parallel to solid walls only.',
    preventionRuleAr:
      'إبقاء الممر خالياً تماماً من الأسلاك والصواني والكراتين والمماسح ولوحات السقوط مع ركن العربة بمحاذاة الجدار.',
  },
];
