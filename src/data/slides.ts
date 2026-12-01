export type SlideMediaKind = 'video' | 'image';

export type LivingVideoEffect = 'caustics' | 'mist' | 'steam' | 'breeze' | 'twilight';

export type MotionPreset = 'zoom-in' | 'zoom-out' | 'pan-gentle';

export interface SlideHotspot {
  id: number;
  xPercent: number;
  yPercent: number;
  arXPercent?: number;
  arYPercent?: number;
  label: string;
  labelAr: string;
  whatToPointAt: string;
  whatToPointAtAr: string;
  englishPhrase: string;
  englishPhraseAr: string;
}

export interface VocabItem {
  term: string;
  phonetic: string;
  meaning: string;
  meaningAr: string;
}

export interface OperationalSpecs {
  equipment: string;
  equipmentAr: string;
  shiftSchedule: string;
  shiftScheduleAr: string;
  staffing: string;
  staffingAr: string;
}

export interface SpeakerCoachGuide {
  cyclePhase: string;
  cyclePhaseAr: string;
  topic: string;
  topicAr: string;
  stageLabel: string;
  stageLabelAr: string;
  openingHook: string;
  openingHookAr: string;
  coreExplanation: string;
  coreExplanationAr: string;
  transitionLine: string;
  transitionLineAr: string;
  deliveryTip: string;
  deliveryTipAr: string;
  operations: OperationalSpecs;
  vocabulary: VocabItem[];
  hotspots: SlideHotspot[];
}

export interface PresentationSlide {
  id: number;
  indexLabel: string;
  kind: SlideMediaKind;
  durationSec: number;
  imageSrc: string;
  imageAlt: string;
  videoSrc?: string;
  arImageSrc?: string;
  videoEffect?: LivingVideoEffect;
  motionPreset: MotionPreset;
  coach: SpeakerCoachGuide;
}

export const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 1,
    indexLabel: '01',
    kind: 'video',
    durationSec: 8,
    imageSrc: '/src/assets/images/hk_aquatic_lobby_1795937939073.jpg',
    imageAlt: 'Spotless coastal resort atrium lobby with indoor pool and travertine marble floor reflecting sunrise light',
    videoSrc: '/assets/aistudio/Resort_lobby_and_pool_sunrise_0ce40d78__1080p_b1fa2a7f.mp4',
    videoEffect: 'caustics',
    motionPreset: 'zoom-in',
    coach: {
      cyclePhase: 'Public Areas',
      cyclePhaseAr: 'المناطق العامة',
      topic: 'Introduction & Public Area Readiness',
      topicAr: 'مقدمة وجاهزية المناطق العامة',
      stageLabel: 'Slide 01 · Front-of-House First Impression',
      stageLabelAr: 'الشريحة 01 · الانطباع الأول في واجهة الفندق',
      openingHook:
        'Welcome to Housekeeping Operations. Step inside this sunrise lobby atrium—where precision hospitality creates spotless calm before the first guest awakens.',
      openingHookAr:
        'أهلاً بكم في عرض عمليات الإشراف الداخلي (Housekeeping Operations). تأملوا هذا البهو الفندقي وقت الشروق—حيث تصنع الدقة الفندقية هدوءاً ونظافة مثالية قبل استيقاظ أول نزيل.',
      coreExplanation:
        'At 6:00 AM, five morning public-area attendants receive handover from the 11:00 PM to 7:00 AM night crew. Using telescopic pool skimmers, rotary marble burnishers, 80-centimeter microfiber dust mops, and streak-free squeegees, they polish travertine floors and align every lounge symmetrically.',
      coreExplanationAr:
        'في 6:00 صباحاً، يتسلم 5 موظفي مناطق عامة الوردية من فريق الليل (11:00 مساءً – 7:00 صباحاً). وباستخدام شباك المسبح التلسكوبية وماكينة تلميع الرخام ومماسح المايكروفايبر 80 سم وممسحة الزجاج، يصقلون الرخام وينسقون الصالة بتناظر دقيق.',
      transitionLine:
        'With the lobby radiant and welcoming, let us step backstage to see how our mobile service trolley is engineered.',
      transitionLineAr:
        'وبعد جاهزية البهو وإشراقه، دعونا ننتقل خلف الكواليس لنرى كيف تُجهز عربة الخدمة المتنقلة.',
      deliveryTip: 'Speak calmly and let the sunrise reflection across the pool play for two seconds before pointing at the marble floor.',
      deliveryTipAr: 'تحدث بهدوء واترك انعكاس الشمس على الماء يظهر لثانيتين قبل الإشارة إلى الأرضية الرخامية.',
      operations: {
        equipment: 'Low-speed rotary marble burnisher, 80 cm microfiber dust mops, telescopic pool skimmer, glass squeegee, wet-floor safety cones.',
        equipmentAr: 'ماكينة تلميع رخام دوارة منخفضة السرعة، مماسح مايكروفايبر 80 سم، شبكة كشط المسبح التلسكوبية، ممسحة زجاج، أقماع تحذير.',
        shiftSchedule: 'Morning Shift: 6:00 AM – 2:30 PM · Night Shift: 11:00 PM – 7:00 AM (30-min dawn logbook handover at 6:00 AM – 6:30 AM).',
        shiftScheduleAr: 'الشيفت الصباحي: 6:00 صباحاً – 2:30 مساءً · الشيفت الليلي: 11:00 مساءً – 7:00 صباحاً (تسليم الوردية من 6:00 إلى 6:30 صباحاً).',
        staffing: '5–6 Public Area Attendants per morning shift + 2 Night Cleaners + 1 Lobby Team Leader.',
        staffingAr: '5–6 موظفي مناطق عامة في الشيفت الصباحي + 2 موظف نظافة ليلي + قائد فريق البهو.',
      },
      vocabulary: [
        {
          term: 'Front-of-house',
          phonetic: '/frʌnt əv haʊs/',
          meaning: 'Guest-facing public spaces such as lobbies, lounges, and pool decks',
          meaningAr: 'المناطق الأمامية المواجهة للنزلاء مثل البهو وصالات الاستقبال',
        },
        {
          term: 'Preventive upkeep',
          phonetic: '/prɪˈventɪv ˈʌpkiːp/',
          meaning: 'Scheduled cleaning and care performed before dirt or wear shows',
          meaningAr: 'الصيانة والتنظيف الوقائي المنتظم قبل ظهور الأوساخ أو التلف',
        },
        {
          term: 'First impression',
          phonetic: '/fɜːrst ɪmˈpreʃən/',
          meaning: 'The immediate perception of cleanliness a guest forms upon arrival',
          meaningAr: 'الانطباع الفوري للنظافة والجودة الذي يكوّنه النزيل عند الوصول',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 50,
          yPercent: 53,
          label: 'Indoor Reflection Pool',
          labelAr: 'المسبح الداخلي العاكس',
          whatToPointAt: 'The calm turquoise pool water shimmering in sunrise light',
          whatToPointAtAr: 'المياه الهادئة المتلألئة تحت ضوء الشروق',
          englishPhrase:
            'First, notice the indoor pool water and perimeter grates—public area staff skim the surface, balance water clarity, and wipe surrounding ledges at dawn so reflections stay crystal clear.',
          englishPhraseAr:
            'أولاً، لاحظوا سطح المسبح الداخلي والحواف المحيطة—يقوم فريق المناطق العامة بكشط السطح وضبط نقاء المياه ومسح الحواف عند الفجر لتبقى الانعكاسات صافية تماماً.',
        },
        {
          id: 2,
          xPercent: 50,
          yPercent: 83,
          label: 'Honed Travertine Floor',
          labelAr: 'أرضية رخام الترافرتين المصقولة',
          whatToPointAt: 'The mirror-like marble stone tiles in the foreground',
          whatToPointAtAr: 'بلاط الرخام اللامع في مقدمة الصورة',
          englishPhrase:
            'Second, look at the foreground marble floor: overnight dry dust-mopping followed by low-moisture buffing removes footprints while keeping the stone safe and non-slippery.',
          englishPhraseAr:
            'ثانياً، انظروا إلى الأرضية الرخامية في المقدمة: المسح الجاف الليلي يتبعه تلميع خفيف الرطوبة لإزالة آثار الأقدام مع بقاء الرخام آمناً غير زلق.',
        },
        {
          id: 3,
          xPercent: 79,
          yPercent: 39,
          label: 'Sunlit Glass Facade & Loungers',
          labelAr: 'الواجهة الزجاجية ومقاعد الاسترخاء',
          whatToPointAt: 'The tall sunlit atrium glass partitions and poolside lounge seating',
          whatToPointAtAr: 'الواجهات الزجاجية المضيئة ومقاعد الاسترخاء بجانب المسبح',
          englishPhrase:
            'Third, every poolside lounger and towering atrium glass panel is wiped streak-free and spaced symmetrically before guests step downstairs for breakfast.',
          englishPhraseAr:
            'ثالثاً، كل مقعد استرخاء ولوح زجاجي في البهو يُمسح دون أي خطوط ويُرتب بمسافات متساوية قبل نزول النزلاء للإفطار.',
        },
      ],
    },
  },
  {
    id: 2,
    indexLabel: '02',
    kind: 'image',
    durationSec: 9,
    imageSrc: '/src/assets/images/hk_trolley_corridor_1795937940781.jpg',
    arImageSrc: '/src/assets/images/hk_ar_trolley_hud_1795939758085.jpg',
    imageAlt: 'Organized brushed-steel housekeeping service trolley in a sunlit coastal hotel corridor',
    motionPreset: 'pan-gentle',
    coach: {
      cyclePhase: 'Trolley Setup',
      cyclePhaseAr: 'تجهيز العربة',
      topic: 'Trolley Logistics & Corridor Etiquette',
      topicAr: 'لوجستيات عربة الخدمة وآداب الممرات',
      stageLabel: 'Slide 02 · Mobile Workstation & Par Stock',
      stageLabelAr: 'الشريحة 02 · محطة العمل المتنقلة والمخزون القياسي',
      openingHook:
        'Five-star efficiency begins in the corridor. Meet the brushed-steel housekeeping trolley—a complete mobile command station built for an entire shift.',
      openingHookAr:
        'كفاءة الخمس نجوم تبدأ من الممر. تعرفوا على عربة الخدمة المصقولة—محطة عمل متنقلة متكاملة لطوال الوردية.',
      coreExplanation:
        'After the 7:45 AM briefing, sixteen room attendants—covering twelve to fourteen suites each—plus two housemen launch the 8:00 AM to 4:30 PM day shift. Every trolley carries a silent HEPA vacuum, color-coded chemical caddy, and exact par-stock linens parked cleanly against the wall.',
      coreExplanationAr:
        'بعد اجتماع 7:45 صباحاً، يبدأ 16 مضيف غرف (بمعدل 12–14 جناحاً لكل موظف) و2 عامل ممرات شيفت النهار من 8:00 صباحاً حتى 4:30 مساءً. تحمل كل عربة مكنسة HEPA صامتة، وصندوق منظفات ملون، ومخزوناً قياسياً بمحاذاة الجدار.',
      transitionLine:
        'Now let us witness how our sanitization protocol delivers verified hygiene on every high-touch suite surface.',
      transitionLineAr:
        'والآن لنشاهد كيف يحقق بروتوكول التعقيم نظافة علمية موثوقة على كل سطح داخل الجناح.',
      deliveryTip: 'Toggle Spatial AR here to show the 3D wireframe par-stock scan around the trolley shelves.',
      deliveryTipAr: 'فعّل زر الواقع المعزز (Spatial AR) هنا لعرض المسح ثلاثي الأبعاد للمخزون فوق أرفف العربة.',
      operations: {
        equipment: 'Brushed-steel service trolley with rubber bumpers, HEPA silent vacuum (<58 dB), color-coded caddy, locked soiled-linen & waste bags.',
        equipmentAr: 'عربة خدمة ستانلس ستيل بمصدات مطاطية، مكنسة HEPA صامتة (<58 ديسيبل)، سلة منظفات ملونة، وأكياس مغلقة للغسيل المتسخ.',
        shiftSchedule: '7:45 AM Briefing · Daytime Room Shift: 8:00 AM – 4:30 PM · Afternoon handover: 3:30 PM – 4:30 PM.',
        shiftScheduleAr: '7:45 صباحاً اجتماع الصباح · شيفت الغرف النهاري: 8:00 صباحاً – 4:30 مساءً · تسليم المساء: 3:30 مساءً – 4:30 مساءً.',
        staffing: '14–18 Room Attendants (12–14 suites/attendant) + 2 Floor Housemen + 1 Linen Runner.',
        staffingAr: '14–18 مضيف غرف (12–14 جناحاً للموظف) + 2 عامل ممرات (Housemen) + موظف إمداد مفروشات.',
      },
      vocabulary: [
        {
          term: 'Housekeeping trolley',
          phonetic: '/ˈhaʊskiːpɪŋ ˈtrɒli/',
          meaning: 'Wheeled service cart engineered to carry room linens, chemicals, and amenities',
          meaningAr: 'عربة الخدمة المزودة بعجلات لحمل المفروشات والمنظفات ومستلزمات الغرف',
        },
        {
          term: 'Par stock',
          phonetic: '/pɑːr stɒk/',
          meaning: 'Standardized supply inventory level required for one attendant shift',
          meaningAr: 'المخزون القياسي المحدد من المناشف والمستلزمات اللازم لوردية واحدة',
        },
        {
          term: 'Corridor etiquette',
          phonetic: '/ˈkɒrɪdɔːr ˈetɪkət/',
          meaning: 'Silent, courteous positioning of carts and tools around passing guests',
          meaningAr: 'آداب العمل في الممرات بهدوء وترك مساحة مريحة لمرور النزلاء',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 49,
          yPercent: 34,
          arXPercent: 61,
          arYPercent: 25,
          label: 'Top Amenity & Bottle Deck',
          labelAr: 'الرف العلوي للمستلزمات والزجاجات',
          whatToPointAt: 'The neatly arranged amenity bottles and clear dispensers on top',
          whatToPointAtAr: 'الزجاجات والعبوات المرتبة على الرف العلوي',
          englishPhrase:
            'On the top deck, refillable glass bottles, soaps, and labeled amenity kits are grouped upright so room replenishment takes seconds without searching.',
          englishPhraseAr:
            'في الرف العلوي، تُرتب الزجاجات القابلة لإعادة التعبئة والصابون ومستلزمات الضيافة بشكل عمودي منظم لتسريع إعادة التزويد دون عناء.',
        },
        {
          id: 2,
          xPercent: 41,
          yPercent: 51,
          arXPercent: 44,
          arYPercent: 47,
          label: 'Folded Linen Par Stock',
          labelAr: 'مخزون المناشف المطوية',
          whatToPointAt: 'The crisp white folded towels stacked on the middle teak shelf',
          whatToPointAtAr: 'المناشف البيضاء المطوية بدقة على الرف الأوسط',
          englishPhrase:
            'In the center shelves, bath sheets and hand towels are stacked with folded edges facing inward so clean textiles never brush against corridor walls.',
          englishPhraseAr:
            'في الأرفف الوسطى، تُرص مناشف الاستحمام بحيث تواجه الحواف المطوية الداخل لحماية الأنسجة النظيفة من ملامسة جدران الممر.',
        },
        {
          id: 3,
          xPercent: 20,
          yPercent: 62,
          arXPercent: 21,
          arYPercent: 58,
          label: 'Clear Walkway & Safety',
          labelAr: 'الممر المفتوح وسلامة الحركة',
          whatToPointAt: 'The wide sunlit passage beside the parked trolley',
          whatToPointAtAr: 'الممر الواسع والمفتوح بجانب العربة المركونة',
          englishPhrase:
            'Notice how the cart hugs the service side of the hallway, keeping emergency exits clear and letting guests pass comfortably with luggage.',
          englishPhraseAr:
            'لاحظوا كيف تلتصق العربة بجانب الخدمة من الممر لتبقى مخارج الطوارئ مفتوحة ويمر النزلاء بحقائبهم بكل راحة.',
        },
      ],
    },
  },
  {
    id: 3,
    indexLabel: '03',
    kind: 'video',
    durationSec: 8,
    imageSrc: '/src/assets/images/hk_sanitization_protocol_1795939043817.jpg',
    imageAlt: 'Gloved hand spraying fine sanitization mist beside stacked turquoise microfiber cloths on marble vanity',
    videoSrc: '/assets/aistudio/_____________________________050db2c1__1080p_9be08556.mp4',
    videoEffect: 'mist',
    motionPreset: 'zoom-in',
    coach: {
      cyclePhase: 'Sanitization',
      cyclePhaseAr: 'التعقيم',
      topic: 'Hygiene & Surface Sanitization Protocol',
      topicAr: 'بروتوكول النظافة وتعقيم الأسطح',
      stageLabel: 'Slide 03 · Disinfection Science',
      stageLabelAr: 'الشريحة 03 · علم التطهير والوقاية',
      openingHook:
        'True five-star cleanliness is not just about what looks shiny to the eye—it is about scientifically verified hygiene on every high-touch surface.',
      openingHookAr:
        'النظافة الفندقية الحقيقية لا تتعلق فقط بالبريق الظاهري، بل بالتعقيم العلمي الموثوق على كل سطح يلمسه النزيل.',
      coreExplanation:
        'During the 8:00 AM–4:30 PM room shift and 4:00 PM–11:30 PM evening refresh, each attendant and 2 deep-sanitization specialists equip themselves with powder-free nitrile gloves, calibrated electrostatic atomizer sprayers, an automated chemical dilution station, four-color microfiber cloths, and ATP bioluminescence swab testers to verify contact-time microbe elimination.',
      coreExplanationAr:
        'خلال شيفت الغرف (8:00 صباحاً – 4:30 مساءً) وتجديد المساء (4:00 مساءً – 11:30 مساءً)، يستخدم كل موظف وفريق التعقيم العميق (موظفان متخصصان) قفازات النيتريل، وبخاخات الرذاذ الكهروستاتيكي، ومحطة تخفيف المعقمات الآلية، وفوط المايكروفايبر بأربعة ألوان، وجهاز فحص البكتيريا (ATP Swab) للتحقق العلمي من فعالية زمن التلامس.',
      transitionLine:
        'After every handle, counter, and switch is sanitized, the attendant moves into the heart of the suite to craft the guest bed.',
      transitionLineAr:
        'بعد تعقيم جميع المقابض والأسطح، ينتقل الموظف إلى قلب الجناح لتجهيز السرير بمعايير الفخامة.',
      deliveryTip: 'Point out the protective black glove and the floating mist droplets catching the warm side light.',
      deliveryTipAr: 'أشر إلى القفاز الواقي ورذاذ التعقيم الدقيق المضاء بالضوء الجانبي.',
      operations: {
        equipment: 'Electrostatic mist atomizer, 4-color microfiber system (red/blue/green/yellow), nitrile gloves, automated chemical dispenser, ATP hygiene meter.',
        equipmentAr: 'بخاخ رذاذ كهروستاتيكي، فوط مايكروفايبر بأربعة ألوان، قفازات نيتريل، وحدة تخفيف كيماويات آلية، ومقياس نظافة ATP.',
        shiftSchedule: 'Continuous per-room cycle (8:00 AM – 4:30 PM) · High-touch public rounds every 2 hours until 11:30 PM handover.',
        shiftScheduleAr: 'تطبيق مستمر لكل غرفة (8:00 صباحاً – 4:30 مساءً) · جولات تعقيم الأسطح كل ساعتين حتى تسليم 11:30 مساءً.',
        staffing: 'All 16 Room Attendants + 2 Deep-Sanitization Technicians + 1 Hygiene Compliance Supervisor.',
        staffingAr: 'جميع مضيفي الغرف (16 موظفاً) + 2 فني تعقيم عميق + مشرف جودة التعقيم.',
      },
      vocabulary: [
        {
          term: 'Sanitization',
          phonetic: '/ˌsænɪtaɪˈzeɪʃən/',
          meaning: 'Reducing bacteria and viruses on surfaces to verified hospitality safety standards',
          meaningAr: 'تقليل الجراثيم والميكروبات على الأسطح وفق أعلى معايير السلامة الفندقية',
        },
        {
          term: 'Contact time',
          phonetic: '/ˈkɒntækt taɪm/',
          meaning: 'The exact seconds a disinfectant must remain wet on a surface before wiping',
          meaningAr: 'المدة الزمنية التي يجب أن يبقى فيها المعقم رطباً على السطح لضمان فعاليته',
        },
        {
          term: 'Cross-contamination',
          phonetic: '/krɒs kənˌtæmɪˈneɪʃən/',
          meaning: 'Accidental transfer of germs prevented by color-coded microfiber cloths',
          meaningAr: 'انتقال الجراثيم بين المناطق، ويُمنع باستخدام فوط ملونة مخصصة لكل منطقة',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 18,
          yPercent: 28,
          label: 'Gloved Hand & Atomizer',
          labelAr: 'القفاز الواقي وبخاخ التعقيم الدقيق',
          whatToPointAt: 'The black-gloved hand holding the precision spray bottle on the left',
          whatToPointAtAr: 'اليد المرتدية للقفاز الأسود وهي تضغط على زجاجة الرذاذ',
          englishPhrase:
            'Look at the upper left: wearing disposable nitrile gloves protects both staff and guests while the calibrated nozzle releases an ultra-fine uniform mist.',
          englishPhraseAr:
            'انظروا إلى أعلى اليسار: ارتداء القفازات الواقية يحمي الموظف والنزيل معاً بينما يوزع البخاخ الدقيق رذاذاً متجانساً.',
        },
        {
          id: 2,
          xPercent: 73,
          yPercent: 45,
          label: 'Color-Coded Microfiber Stack',
          labelAr: 'فوط المايكروفايبر المرمّزة بالألوان',
          whatToPointAt: 'The stack of folded turquoise microfiber towels on the right',
          whatToPointAtAr: 'مجموعة فوط المايكروفايبر الفيروزية المطوية على اليمين',
          englishPhrase:
            'On the right, turquoise microfiber cloths are reserved strictly for vanities and fixtures—never mixed with bedroom cloths—eliminating cross-contamination.',
          englishPhraseAr:
            'على اليمين، تُخصص فوط المايكروفايبر الفيروزية للرخام والأحواض فقط ولا تُستخدم مطلقاً في غرفة النوم لمنع التلوث المتبادل.',
        },
        {
          id: 3,
          xPercent: 46,
          yPercent: 52,
          label: 'Active Mist & Contact Time',
          labelAr: 'الرذاذ النشط وزمن التلامس',
          whatToPointAt: 'The glowing mist settling gently onto the white marble surface',
          whatToPointAtAr: 'الرذاذ المضيء المتساقط بهدوء فوق سطح الرخام',
          englishPhrase:
            'Allowing the mist to sit across the marble for proper contact time ensures real sanitization instead of quick cosmetic wiping.',
          englishPhraseAr:
            'ترك الرذاذ على الرخام طوال زمن التلامس الموصى به يضمن تعقيماً حقيقياً وليس مجرد مسح سريع.',
        },
      ],
    },
  },
  {
    id: 4,
    indexLabel: '04',
    kind: 'image',
    durationSec: 9,
    imageSrc: '/src/assets/images/hk_suite_linen_1795937939730.jpg',
    arImageSrc: '/src/assets/images/hk_ar_suite_scan_1795939757523.jpg',
    imageAlt: 'Freshly prepared ocean-view luxury hotel suite with crisp white cotton bed and sea-teal runner',
    motionPreset: 'zoom-out',
    coach: {
      cyclePhase: 'Suite Craft',
      cyclePhaseAr: 'تجهيز الغرفة',
      topic: 'Guest Room & Bed-Making Craft',
      topicAr: 'فن إعداد الغرفة وتنسيق السرير',
      stageLabel: 'Slide 04 · Suite Preparation Standards',
      stageLabelAr: 'الشريحة 04 · معايير إعداد الأجنحة الفندقية',
      openingHook:
        'When a traveler steps into a hotel suite, their eyes go straight to the bed. It is the visual anchor of comfort and craftsmanship.',
      openingHookAr:
        'عندما يخطو المسافر داخل الجناح الفندقي، تتجه أنظاره فوراً إلى السرير—فهو عنوان الراحة وإتقان الخدمة.',
      coreExplanation:
        'Operating in pairs on king suites—targeting 35 minutes per checkout and 20 minutes per stayover during the 8:00 AM–4:30 PM shift—attendants use ergonomic mattress lifters, handheld fabric steamers, lint rollers, and crevice vacuum nozzles to ventilate the room, follow a clockwise workflow, and craft tight triple sheeting with 45-degree hospital corners.',
      coreExplanationAr:
        'يعمل الموظفون بنظام الثنائيات للأجنحة الكبيرة بمعدل 35 دقيقة لغرفة المغادرة (Checkout) و20 دقيقة للإقامة المستمرة (Stayover) خلال شيفت 8:00 صباحاً – 4:30 مساءً؛ باستخدام رافعة مراتب مريحة، ومكواة بخار يدوية، وأسطوانة إزالة الوبر، وفوهة شقوق دقيقة لتطبيق الطبقات الثلاث وطيّ الزوايا بزاوية 45 درجة.',
      transitionLine:
        'Now let us step into one of the strictest hygiene zones in the entire property: the oceanfront spa bathroom.',
      transitionLineAr:
        'والآن ننتقل إلى أكثر منطقة يركز النزلاء على نظافتها بدقة بالغة: حمام السبا المطل على البحر.',
      deliveryTip: 'Activate Spatial AR to reveal the futuristic AR spatial headset mesh scanning the bed and suite.',
      deliveryTipAr: 'فعّل وضع الواقع المعزز (Spatial AR) لعرض المسح الشبكي الفوري للسرير والوسائد.',
      operations: {
        equipment: 'Ergonomic mattress lifter wedge, handheld upholstery steamer, crevice vacuum tool, upholstery brush, lint roller.',
        equipmentAr: 'أداة رفع المراتب المريحة، مكواة بخار يدوية للمفروشات، فوهة مكنسة للشقوق، فرشاة أقمشة، ورول إزالة الوبر.',
        shiftSchedule: 'Checkout Priority: 10:00 AM – 3:00 PM · Stayover Window: 9:00 AM – 2:00 PM · Status handover at 3:45 PM.',
        shiftScheduleAr: 'أولوية غرف المغادرة: 10:00 صباحاً – 3:00 مساءً · غرف الإقامة: 9:00 صباحاً – 2:00 مساءً · تسليم التقرير 3:45 مساءً.',
        staffing: '2 Attendants paired on VIP suites (35 min checkout / 20 min stayover); 1 Attendant on standard rooms.',
        staffingAr: 'موظفان معاً لأجنحة VIP (35 دقيقة مغادرة / 20 دقيقة إقامة)؛ موظف واحد للغرف القياسية.',
      },
      vocabulary: [
        {
          term: 'Triple sheeting',
          phonetic: '/ˈtrɪpəl ˈʃiːtɪŋ/',
          meaning: 'Enclosing the duvet cleanly between crisp freshly laundered flat sheets',
          meaningAr: 'تغليف اللحاف بين ملاءات قطنية نظيفة ومكوية حديثاً لضمان أعلى نظافة',
        },
        {
          term: 'Hospital corners',
          phonetic: '/ˈhɒspɪtl ˈkɔːrnərz/',
          meaning: 'Tightly tucked 45-degree sheet folds that prevent wrinkling',
          meaningAr: 'ثنيات محكمة بزاوية 45 درجة تحفظ شدّ الملاءة دون تجاعيد',
        },
        {
          term: 'Clockwise workflow',
          phonetic: '/ˈklɒkwaɪz ˈwɜːrkfloʊ/',
          meaning: 'Cleaning top-to-bottom around the room in one circular direction',
          meaningAr: 'منهجية التنظيف الدائرية باتجاه عقارب الساعة لضمان شمول الغرفة بالكامل',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 46,
          yPercent: 55,
          arXPercent: 56,
          arYPercent: 58,
          label: 'Crisp Triple-Sheeted Bed',
          labelAr: 'السرير المجهز بالطبقات الثلاث',
          whatToPointAt: 'The center of the king bed and symmetrically fluffed pillows',
          whatToPointAtAr: 'منتصف السرير الكبير والوسائد المنتفخة بتناظر',
          englishPhrase:
            'Every pillow is chopped lightly for volume and lined up symmetrically, while triple sheeting guarantees freshly pressed cotton meets the guest on top and bottom.',
          englishPhraseAr:
            'كل وسادة تُنفش وتُرتب بتناظر دقيق، بينما يضمن نظام الطبقات الثلاث ملامسة قطن مغسول ومكوي حديثاً لبشرة النزيل.',
        },
        {
          id: 2,
          xPercent: 54,
          yPercent: 72,
          arXPercent: 35,
          arYPercent: 76,
          label: 'Coastal Runner & Corners',
          labelAr: 'وشاح السرير والزوايا المشدودة',
          whatToPointAt: 'The teal runner draped evenly across the foot of the bed',
          whatToPointAtAr: 'الوشاح الفيروزي المفرود بتوازن عند طرف السرير',
          englishPhrase:
            'The ocean-teal bed runner adds color harmony and sits centered cleanly over taut 45-degree hospital corners.',
          englishPhraseAr:
            'يضيف وشاح السرير الفيروزي لمسة لونية متناسقة فوق زوايا الطي المشدودة بزاوية 45 درجة.',
        },
        {
          id: 3,
          xPercent: 76,
          yPercent: 46,
          arXPercent: 59,
          arYPercent: 30,
          label: 'Ventilation & Sheer Drapery',
          labelAr: 'التهوية الطبيعية والستائر الشفافة',
          whatToPointAt: 'The airy sheer curtains framing the turquoise ocean balcony',
          whatToPointAtAr: 'الستائر الشفافة المنسدلة أمام شرفة المحيط',
          englishPhrase:
            'Attendants open balcony doors during room reset for natural ventilation and adjust sheer curtains evenly to frame the ocean horizon.',
          englishPhraseAr:
            'يفتح الموظفون أبواب الشرفة أثناء التنظيف لتجديد الهواء، ثم يضبطون الستائر الشفافة لإبراز منظر المحيط.',
        },
      ],
    },
  },
  {
    id: 5,
    indexLabel: '05',
    kind: 'image',
    durationSec: 9,
    imageSrc: '/src/assets/images/hk_spa_bathroom_1795937942385.jpg',
    arImageSrc: '/src/assets/images/hk_ar_bathroom_scan_1795941325283.jpg',
    imageAlt: 'Spotless oceanfront spa bathroom with frameless glass rainfall shower and rolled white cotton towels',
    motionPreset: 'zoom-in',
    coach: {
      cyclePhase: 'Wet Zone',
      cyclePhaseAr: 'تلميع الحمام',
      topic: 'Bathroom & Spa Wet-Area Detailing',
      topicAr: 'تفاصيل تنظيف الحمام ومنطقة السبا',
      stageLabel: 'Slide 05 · Zero-Spot Wet Zone',
      stageLabelAr: 'الشريحة 05 · منطقة رطبة خالية من البقع',
      openingHook:
        'In hospitality evaluations, guests judge hotel hygiene most critically inside the bathroom—a single water spot can ruin an entire impression.',
      openingHookAr:
        'في تقييمات الضيافة، يحكم النزلاء على نظافة الفندق بدقة قصوى داخل الحمام—بقعة ماء واحدة قد تفسد الانطباع الكامل.',
      coreExplanation:
        'Allocating 12 to 15 minutes per bathroom within the morning shift, attendants deploy red color-coded microfiber tools exclusively for wet zones, soft-bristle grout brushes, neutral stone descalers, silicone shower squeegees, and dry chamois cloths—leaving frameless glass and chrome fixtures spotless before rolling spa towels.',
      coreExplanationAr:
        'يُخصص 12 إلى 15 دقيقة لتفاصيل كل حمام ضمن الشيفت الصباحي، حيث يستخدم الموظفون فوطاً مخصصة باللون الأحمر للمناطق الرطبة، وفرشاة فواصل البلاط، ومزيل ترسبات متعادل للرخام، وممسحة سيليكون لزجاج الدش، وقماش شَمواه جاف لتلميع الكروم قبل لف مناشف السبا.',
      transitionLine:
        'Supplying hundreds of pristine white towels every single morning depends on an extraordinary backstage engine—our in-house laundry atelier.',
      transitionLineAr:
        'توفير مئات المناشف البيضاء الناصعة كل صباح يعتمد على محرك قوي خلف الكواليس: مغسلة الفندق الداخلية.',
      deliveryTip: 'Toggle Spatial AR to inspect the 3D LiDAR mesh scanning the shower glass, vanity edge, and rolled towels.',
      deliveryTipAr: 'فعّل الواقع المعزز (Spatial AR) لعرض المسح الليزري الدقيق لزجاج الدش والمناشف الملفوفة.',
      operations: {
        equipment: 'Silicone glass squeegee, dry chamois chrome cloth, red color-coded sanitary brushes, stone-safe descaler, drain enzyme flush.',
        equipmentAr: 'ممسحة سيليكون للزجاج، قماش شمواه لتلميع الكروم، فرش صحية مرمزة بالأحمر، مزيل ترسبات آمن للرخام، ومنظف مصارف.',
        shiftSchedule: 'Morning Wet-Zone Cycle: 8:30 AM – 4:00 PM (12–15 min/bath) · Evening refresh: 4:30 PM – 10:30 PM.',
        shiftScheduleAr: 'دورة الحمامات الصباحية: 8:30 صباحاً – 4:00 مساءً (12–15 دقيقة/حمام) · تجديد المناشف المسائي: 4:30 مساءً – 10:30 مساءً.',
        staffing: 'Handled by assigned Suite Attendant + 1 Floater Specialist for deep marble & glass descaling.',
        staffingAr: 'ينفذه مضيف الجناح المسؤول + 1 فني متخصص متنقل لإزالة ترسبات الرخام والزجاج.',
      },
      vocabulary: [
        {
          term: 'Streak-free glass',
          phonetic: '/striːk friː ɡlɑːs/',
          meaning: 'Shower glass dried with a squeegee and microfiber so no mineral rings remain',
          meaningAr: 'زجاج دش مجفف بدقة دون أي بقع أملاح أو خطوط',
        },
        {
          term: 'Chrome detailing',
          phonetic: '/kroʊm ˈdiːteɪlɪŋ/',
          meaning: 'Final dry polishing of metallic faucets, handles, and shower heads',
          meaningAr: 'تلميع نهائي جاف لصنابير الكروم والمقابض حتى تلمع كالمرآة',
        },
        {
          term: 'Replenishment',
          phonetic: '/rɪˈplenɪʃmənt/',
          meaning: 'Replacing used towels, soap dispensers, tissues, and drinking glassware',
          meaningAr: 'إعادة تزويد الحمام بالمناشف الطازجة والصابون والأكواب النظيفة',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 78,
          yPercent: 48,
          arXPercent: 28,
          arYPercent: 44,
          label: 'Frameless Rainfall Shower',
          labelAr: 'زجاج الدش المطري الشفاف',
          whatToPointAt: 'The crystal-clear glass shower partition on the right',
          whatToPointAtAr: 'اللوح الزجاجي الشفاف لكابينة الدش',
          englishPhrase:
            'Right after descaling and rinsing, attendants wipe every inch of frameless shower glass with a rubber squeegee and dry cloth so zero hard-water marks appear.',
          englishPhraseAr:
            'بعد إزالة الترسبات والشطف، يُمسح كل جزء من زجاج الدش بممسحة مطاطية وفوطة جافة لمنع تكوّن أي بقع مائية.',
        },
        {
          id: 2,
          xPercent: 45,
          yPercent: 64,
          arXPercent: 71,
          arYPercent: 61,
          label: 'Rolled Spa Towel Pyramid',
          labelAr: 'هرم مناشف السبا الملفوفة',
          whatToPointAt: 'The tightly rolled white cotton towels on the limestone vanity',
          whatToPointAtAr: 'المناشف القطنية البيضاء الملفوفة فوق رخام الحوض',
          englishPhrase:
            'Rolled spa towels save vanity space while displaying uniform thickness, clean seams hidden underneath, and plush hotel softness.',
          englishPhraseAr:
            'المناشف الملفوفة بأسلوب السبا توفر المساحة وتُظهر سماكة موحدة ونعومة فندقية مع إخفاء الأطراف للأسفل.',
        },
        {
          id: 3,
          xPercent: 57,
          yPercent: 55,
          arXPercent: 85,
          arYPercent: 57,
          label: 'Polished Chrome Fixtures',
          labelAr: 'صنابير الكروم المصقولة',
          whatToPointAt: 'The brushed chrome sink taps and mirror edge',
          whatToPointAtAr: 'صنابير الحوض المصقولة وحافة المرآة',
          englishPhrase:
            'Quality inspectors always check underneath the faucet spout—thorough chrome detailing guarantees both visible and hidden surfaces shine.',
          englishPhraseAr:
            'مفتشو الجودة يفحصون دائماً أسفل فوهة الصنبور—التلميع الدقيق يضمن لمعان الأجزاء الظاهرة والمخفية على حد سواء.',
        },
      ],
    },
  },
  {
    id: 6,
    indexLabel: '06',
    kind: 'video',
    durationSec: 8,
    imageSrc: '/src/assets/images/hk_laundry_steam_1795937941775.jpg',
    imageAlt: 'Modern hotel laundry atelier with flatwork thermal steam press releasing steam beside clean towel carts',
    videoSrc: '/assets/aistudio/________________________de44d714__1080p_4dfcf868.mp4',
    videoEffect: 'steam',
    motionPreset: 'zoom-out',
    coach: {
      cyclePhase: 'Laundry',
      cyclePhaseAr: 'المغسلة',
      topic: 'On-Premises Laundry & Thermal Steam Flow',
      topicAr: 'المغسلة الداخلية والتعقيم بالبخار الحراري',
      stageLabel: 'Slide 06 · Textile Lifecycle & Steam',
      stageLabelAr: 'الشريحة 06 · دورة حياة المفروشات والبخار',
      openingHook:
        'Watch the steam lift off this flatwork press—this on-premises laundry facility is where textile care meets industrial precision.',
      openingHookAr:
        'شاهدوا البخار المتصاعد من مكبس الكي الحراري—في هذه المغسلة الداخلية تجتمع العناية بالأقمشة مع الدقة الصناعية.',
      coreExplanation:
        'Running across two overlapping shifts—7:00 AM–3:30 PM and 2:00 PM–10:30 PM with a 30-minute machine-load handover—our laundry team of 7 technicians operates 60-kilogram programmable washer-extractors, automated chemical dosing pumps, moisture-sensing tumble dryers, and 180-degree Celsius flatwork steam ironers, separating soiled bags from sealed clean linen carts.',
      coreExplanationAr:
        'تعمل المغسلة بنظام ورديتين متداخلتين (7:00 صباحاً – 3:30 مساءً و2:00 مساءً – 10:30 مساءً مع فترة تسليم وتسلم 30 دقيقة لموازنة الأحمال) بفريق من 7 فنيين يشغّلون غسالات سعة 60 كجم، ومضخات حقن منظفات آلية، ومجففات بحساس رطوبة، ومكبس كي بالبخار عند 180 درجة مئوية مع فصل مسار المتسخ عن عربات النظيف.',
      transitionLine:
        'Once freshly pressed linens reach the rooms and attendants finish cleaning, management performs a strict final audit before releasing the room.',
      transitionLineAr:
        'وما إن تصل المفروشات المكوية إلى الغرف وينتهي التنظيف، تجري الإدارة تدقيق جودة صارماً قبل تسليم الغرفة للاستقبال.',
      deliveryTip: 'Point directly at the opening steam press plate while explaining thermal sanitization.',
      deliveryTipAr: 'أشر إلى مكبس البخار أثناء ارتفاعه لشرح مفهوم التعقيم الحراري بالبخار.',
      operations: {
        equipment: '60–100 kg programmable washer-extractors, auto-dosing chemical pumps, moisture-sensor dryers, 180°C flatwork steam press, soiled/clean carts.',
        equipmentAr: 'غسالات صناعية مبرمجة (60–100 كجم)، مضخات كيماويات آلية، مجففات بحساس رطوبة، مكبس بخار 180°م، وعربات مفصولة.',
        shiftSchedule: 'Shift A: 7:00 AM – 3:30 PM · Shift B: 2:00 PM – 10:30 PM (90-min overlap & 2:00 PM batch handover).',
        shiftScheduleAr: 'الشيفت الأول: 7:00 صباحاً – 3:30 مساءً · الشيفت الثاني: 2:00 مساءً – 10:30 مساءً (تداخل 90 دقيقة وتسليم 2:00 مساءً).',
        staffing: '6–8 Laundry Technicians per day (2 Washers, 3 Press/Folder Operators, 2 Linen Sorters/Runners) + 1 Laundry Lead.',
        staffingAr: '6–8 فنيي مغسلة يومياً (2 للغسيل، 3 للكي والطي، 2 للفرز والتوزيع) + مشرف المغسلة.',
      },
      vocabulary: [
        {
          term: 'On-premises laundry',
          phonetic: '/ɒn ˈpremɪsɪz ˈlɔːndri/',
          meaning: 'Dedicated in-house washing, drying, and pressing operation within the resort',
          meaningAr: 'مغسلة داخلية متكاملة داخل الفندق للغسيل والكي والتعقيم',
        },
        {
          term: 'Thermal sanitization',
          phonetic: '/ˈθɜːrməl ˌsænɪtaɪˈzeɪʃən/',
          meaning: 'Using controlled high-temperature water and steam to neutralize microbes',
          meaningAr: 'استخدام درجات حرارة وبخار مضبوطة لتعقيم الأنسجة وقتل الجراثيم',
        },
        {
          term: 'Linen turnaround',
          phonetic: '/ˈlɪnɪn ˈtɜːrnəraʊnd/',
          meaning: 'Total cycle speed from soiled collection back to room-ready stacks',
          meaningAr: 'سرعة دورة المفروشات من جمعها متسخة حتى عودتها نظيفة وجاهزة للغرف',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 48,
          yPercent: 36,
          label: 'Thermal Flatwork Steam Press',
          labelAr: 'مكبس البخار الحراري للملاءات',
          whatToPointAt: 'The rising sunlit steam plume above the stainless press',
          whatToPointAtAr: 'سحابة البخار المتصاعدة فوق المكبس المعدني',
          englishPhrase:
            'Calibrated thermal steam presses flatten and sanitize king-size cotton sheets in seconds without scorching natural fibers.',
          englishPhraseAr:
            'تقوم مكابس البخار الحراري بفرد وتعقيم ملاءات الكينج في ثوانٍ معدودة دون إتلاف ألياف القطن.',
        },
        {
          id: 2,
          xPercent: 15,
          yPercent: 64,
          label: 'Dedicated Clean Linen Carts',
          labelAr: 'عربات المفروشات النظيفة المنفصلة',
          whatToPointAt: 'The wheeled stainless carts stacked with pressed towels on the left',
          whatToPointAtAr: 'العربات المعدنية المحملة بالمناشف المطوية على اليسار',
          englishPhrase:
            'Pressed towels are counted and moved onto dedicated clean carts—strictly separated from soiled laundry bags to maintain pure hygiene.',
          englishPhraseAr:
            'تُعد المناشف المكوية وتُوضع في عربات مخصصة للنظيف فقط، منفصلة تماماً عن أكياس الغسيل المتسخ.',
        },
        {
          id: 3,
          xPercent: 85,
          yPercent: 48,
          label: 'High-Capacity Washers',
          labelAr: 'صف الغسالات الصناعية عالية الكفاءة',
          whatToPointAt: 'The row of commercial stainless washers along the right wall',
          whatToPointAtAr: 'صف الغسالات الصناعية المصطف على الجدار الأيمن',
          englishPhrase:
            'Commercial programmable washers dose biodegradable detergents automatically, guaranteeing fast linen turnaround during peak hotel occupancy.',
          englishPhraseAr:
            'تضخ الغسالات المبرمجة المنظفات الصديقة للبيئة تلقائياً لضمان سرعة تجهيز المفروشات في أوقات الذروة.',
        },
      ],
    },
  },
  {
    id: 7,
    indexLabel: '07',
    kind: 'image',
    durationSec: 9,
    imageSrc: '/src/assets/images/hk_room_inspection_1795939043823.jpg',
    arImageSrc: '/src/assets/images/hk_ar_inspection_scan_1795941326140.jpg',
    imageAlt: 'Housekeeping supervisor wearing white cotton inspection glove checking mitered bed corner beside dark glass tablet',
    motionPreset: 'zoom-in',
    coach: {
      cyclePhase: 'QA Audit',
      cyclePhaseAr: 'فحص الجودة',
      topic: 'Digital Quality Assurance & White-Glove Audit',
      topicAr: 'ضمان الجودة الرقمي وفحص القفاز الأبيض',
      stageLabel: 'Slide 07 · Supervisor Verification',
      stageLabelAr: 'الشريحة 07 · تدقيق المشرف والاعتماد الرقمي',
      openingHook:
        'In luxury housekeeping operations, a room is never considered finished until an independent supervisor inspects every single detail.',
      openingHookAr:
        'في عمليات الإشراف الفاخر، لا تُعد الغرفة جاهزة أبداً إلا بعد تدقيق مستقل من مشرف الجودة لكل تفصيل.',
      coreExplanation:
        'Each floor supervisor—4 to 5 supervisors covering roughly 35 suites apiece—carries white cotton inspection gloves, an LED inspection flashlight, a compact UV blacklight, and a PMS tablet. From 3:30 PM to 4:00 PM, supervisors sign the afternoon handover log, passing DND rooms, maintenance tickets, and VIP arrivals directly to the evening shift.',
      coreExplanationAr:
        'يتولى 4 إلى 5 مشرفي طوابق (بمعدل مشرف لكل 35 جناحاً) فحص الغرف مرتدين القفاز القطني الأبيض، ومزودين بكشاف LED، وضوء UV دقيق، وتابلت نظام إدارة الفندق (PMS). ومن 3:30 مساءً إلى 4:00 مساءً يتم توثيق تسليم الوردية للغرف ذات علامة "عدم الإزعاج" وبلاغات الصيانة للشيفت المسائي.',
      transitionLine:
        'Once the suite earns 100% on the digital checklist, housekeeping adds the welcoming touches that turn cleanliness into genuine hospitality.',
      transitionLineAr:
        'وبمجرد اجتياز الجناح قائمة الفحص بنسبة 100%، يضيف الفريق لمسات الترحيب التي تحول النظافة إلى ضيافة دافئة.',
      deliveryTip: 'Toggle Spatial AR to show the inspector wearing AR glasses scanning the crisp mitered bed geometry.',
      deliveryTipAr: 'فعّل الواقع المعزز (Spatial AR) لإظهار فحص المشرف عبر نظارة الواقع المعزز لزوايا السرير.',
      operations: {
        equipment: 'Digital PMS inspection tablet, white cotton inspection gloves, pocket LED & UV blacklight, laser thermometer, maintenance log app.',
        equipmentAr: 'تابلت فحص متصل بنظام PMS، قفازات قطنية بيضاء، كشاف LED وضوء فحص UV، ميزان حرارة ليزري، وتطبيق الصيانة.',
        shiftSchedule: 'Day Supervisor Shift: 8:30 AM – 5:00 PM · Day-to-Evening PMS Handover Window: 3:30 PM – 4:00 PM.',
        shiftScheduleAr: 'شيفت مشرف النهار: 8:30 صباحاً – 5:00 مساءً · نافذة التسليم والتسلم على النظام: 3:30 مساءً – 4:00 مساءً.',
        staffing: '4–5 Floor Supervisors (1 Supervisor per 30–40 rooms) reporting to the Executive Housekeeper.',
        staffingAr: '4–5 مشرفي طوابق (مشرف واحد لكل 30–40 غرفة) يتبعون مدير الإشراف الداخلي.',
      },
      vocabulary: [
        {
          term: 'Quality assurance',
          phonetic: '/ˈkwɒlɪti əˈʃʊərəns/',
          meaning: 'Systematic multi-point audit verifying every suite meets brand standards',
          meaningAr: 'فحص منهجي متعدد النقاط للتأكد من مطابقة الغرفة لمعايير الفندق',
        },
        {
          term: 'White-glove inspection',
          phonetic: '/waɪt ɡlʌv ɪnˈspekʃən/',
          meaning: 'Meticulous tactile check of high ledges, corners, lampshades, and linens',
          meaningAr: 'فحص دقيق بالقفاز الأبيض للحواف المرتفعة والزوايا وتفاصيل المفروشات',
        },
        {
          term: 'PMS room sync',
          phonetic: '/piː em es ruːm sɪŋk/',
          meaning: 'Instant digital status update notifying Front Desk that a room is Inspected',
          meaningAr: 'مزامنة فورية لحالة الغرفة على النظام الرقمي لإعلام الاستقبال بجاهزيتها',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 74,
          yPercent: 66,
          arXPercent: 37,
          arYPercent: 75,
          label: 'White-Glove Corner Check',
          labelAr: 'فحص الزاوية بالقفاز الأبيض',
          whatToPointAt: 'The white-gloved hand testing the taut bed corner fold',
          whatToPointAtAr: 'اليد المرتدية للقفاز الأبيض وهي تفحص طية السرير المشدودة',
          englishPhrase:
            'The supervisor inspects sheet crispness, fabric stitching, and mitered corner tension with a spotless white glove.',
          englishPhraseAr:
            'يتحقق المشرف بالقفاز الأبيض من تماسك الطية الزاوية وخلو الأقمشة من أي خيط سائب أو تجعيد.',
        },
        {
          id: 2,
          xPercent: 39,
          yPercent: 76,
          arXPercent: 76,
          arYPercent: 70,
          label: 'Digital PMS Tablet',
          labelAr: 'الجهاز اللوحي لإدارة الغرف',
          whatToPointAt: 'The sleek dark glass tablet resting on the wooden bench tray',
          whatToPointAtAr: 'الجهاز اللوحي الداكن الموضوع على المقعد الخشبي',
          englishPhrase:
            'Via the digital inspection tablet, a completed checklist instantly flips the room status to Inspected for the reception team.',
          englishPhraseAr:
            'عبر الجهاز اللوحي، بمجرد إتمام قائمة الفحص تتحدث حالة الغرفة فوراً أمام مكتب الاستقبال.',
        },
        {
          id: 3,
          xPercent: 17,
          yPercent: 62,
          arXPercent: 44,
          arYPercent: 31,
          label: 'Sill & Glass Inspection',
          labelAr: 'فحص حافة النافذة والإضاءة الطبيعية',
          whatToPointAt: 'The sunlit white floral accent and spotless glass sill',
          whatToPointAtAr: 'الأزهار البيضاء وحافة الزجاج النظيفة في ضوء الشمس',
          englishPhrase:
            'Even bright window sills are checked in direct daylight—because sunlight reveals smudges or dust missed in soft lighting.',
          englishPhraseAr:
            'حتى حواف النوافذ تُفحص في ضوء الشمس المباشر لأن الإضاءة القوية تكشف أي غبار دقيق.',
        },
      ],
    },
  },
  {
    id: 8,
    indexLabel: '08',
    kind: 'image',
    durationSec: 9,
    imageSrc: '/src/assets/images/hk_guest_enjoying_day_1795939756439.jpg',
    imageAlt: 'Happy guest relaxing in crisp white waffle robe on sunlit oceanfront suite terrace beside fresh orchids, citrus water carafe, and rolled towels',
    motionPreset: 'pan-gentle',
    coach: {
      cyclePhase: 'Guest Delight',
      cyclePhaseAr: 'تجربة النزيل',
      topic: 'Guest Welcome Styling & Personalization',
      topicAr: 'تنسيق الترحيب وتجربة النزيل النهارية',
      stageLabel: 'Slide 08 · Arrival & Daytime Comfort',
      stageLabelAr: 'الشريحة 08 · تجربة الوصول وراحة النزيل',
      openingHook:
        'Cleaning removes dirt, but thoughtful housekeeping creates unforgettable emotion—here is the real payoff of every standard we uphold.',
      openingHookAr:
        'التنظيف يزيل الأوساخ، لكن الإشراف الداخلي المتقن يصنع مشاعر لا تُنسى—وهذه هي النتيجة الحقيقية لكل معاييرنا.',
      coreExplanation:
        'Coordinated 30 minutes prior to the 2:00 PM–3:00 PM check-in rush, 2 VIP guest-experience coordinators pair with concierge runners using insulated terrace beverage trays, floral hydration misters, and lint-free garment steamers so chilled citrus water, living orchids, and waffle robes await effortlessly when the guest arrives.',
      coreExplanationAr:
        'قبل ذروة التسكين (2:00 مساءً – 3:00 مساءً) بـ 30 دقيقة، ينسق منسقا تجربة كبار الشخصيات (2 موظفين) مع فريق الاستقبال باستخدام صواني مشروبات معزولة حرارياً، وبخاخ ترطيب الزهور، ومكواة بخار للأرواب لتجهيز الأوركيد والمياه المبردة والروب القطني قبل دخول النزيل بلحظات.',
      transitionLine:
        'And housekeeping care does not end at sunset—as evening falls, our team performs one of luxury hospitality’s signature rituals: turndown service.',
      transitionLineAr:
        'ولا تنتهي عناية الإشراف الداخلي عند غروب الشمس—فمع حلول المساء ينفذ الفريق أحد أجمل طقوس الضيافة: خدمة التجهيز المسائي (Turndown).',
      deliveryTip: 'Smile warmly here—contrast the technical checklists from Slide 07 with genuine guest happiness on Slide 08.',
      deliveryTipAr: 'ابتسم بثقة هنا واربط بين صرامة الفحص في الشريحة السابقة وسعادة النزيل في هذه الشريحة.',
      operations: {
        equipment: 'Insulated terrace tray, botanical floral mister, handheld garment steamer for robes, pre-chilled glass carafes, linen tie ribbons.',
        equipmentAr: 'صينية ضيافة معزولة حرارياً، بخاخ ترطيب للزهور، مكواة بخار للأرواب، أباريق زجاجية مبردة، وأشرطة ربط كتان.',
        shiftSchedule: 'VIP Arrival Readiness Check: 1:00 PM – 3:00 PM (30 min pre-arrival) · Daytime Terrace Refresh: 11:00 AM – 5:00 PM.',
        shiftScheduleAr: 'فحص جاهزية وصول VIP: 1:00 مساءً – 3:00 مساءً (قبل الوصول بـ 30 دقيقة) · تجديد الشرفات: 11:00 صباحاً – 5:00 مساءً.',
        staffing: '2 VIP Amenity Coordinators + Floor Runner working jointly with Front Office Concierge.',
        staffingAr: '2 منسق ضيافة VIP + موظف توصيل طوابق بالتعاون المباشر مع الكونسيرج.',
      },
      vocabulary: [
        {
          term: 'Guest personalization',
          phonetic: '/ˌpɜːrsənəlaɪˈzeɪʃən/',
          meaning: 'Customizing robes, refreshments, and florals to delight each guest',
          meaningAr: 'تخصيص الأرواب والضيافة والزهور بما يناسب ذوق وراحة كل نزيل',
        },
        {
          term: 'Arrival styling',
          phonetic: '/əˈraɪvəl ˈstaɪlɪŋ/',
          meaning: 'Thoughtful visual arrangement of welcome comforts on tables and terraces',
          meaningAr: 'التنسيق الجمالي لمستلزمات الترحيب فوق الطاولات والشرفات',
        },
        {
          term: 'Guest satisfaction',
          phonetic: '/ɡest ˌsætɪsˈfækʃən/',
          meaning: 'The emotional comfort and loyalty created by seamless room care',
          meaningAr: 'رضا النزيل وراحته النفسية الناتجة عن جودة الخدمة غير المرئية',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 72,
          yPercent: 52,
          label: 'Fresh Waffle Robe Comfort',
          labelAr: 'راحة الروب القطني الفاخر',
          whatToPointAt: 'The guest relaxing comfortably in the crisp white waffle robe',
          whatToPointAtAr: 'النزيلة المسترخية بالروب القطني الأبيض الناصع',
          englishPhrase:
            'Notice the spotless white waffle robe—freshly pressed, breathable cotton makes the guest feel relaxed within minutes of arrival.',
          englishPhraseAr:
            'لاحظوا الروب القطني الأبيض المكوي بعناية—نسيجه المنعش يمنح النزيل شعوراً بالاسترخاء فور الوصول.',
        },
        {
          id: 2,
          xPercent: 33,
          yPercent: 60,
          label: 'Living Orchids & Citrus Water',
          labelAr: 'الأوركيد الطازج ومياه الحمضيات',
          whatToPointAt: 'The white orchids and chilled citrus carafe on the teak side table',
          whatToPointAtAr: 'أزهار الأوركيد البيضاء وإبريق المياه المنعشة بالليمون',
          englishPhrase:
            'Freshly hydrated white orchids and chilled citrus-mint water demonstrate proactive hospitality detail rather than basic room cleaning.',
          englishPhraseAr:
            'الأوركيد الطازج والمياه المبردة بالنعناع تعكس اهتماماً استباقياً بتفاصيل الضيافة يتجاوز مجرد التنظيف التقليدي.',
        },
        {
          id: 3,
          xPercent: 24,
          yPercent: 77,
          label: 'Ribbon-Tied Terrace Towels',
          labelAr: 'المناشف المربوطة بأناقة',
          whatToPointAt: 'The rolled white towels tied neatly with natural linen ribbon',
          whatToPointAtAr: 'المناشف البيضاء الملفوفة والمربوطة بشريط كتان',
          englishPhrase:
            'Even outdoor terrace towels are rolled tightly and ribbon-tied so wind never blows them out of place.',
          englishPhraseAr:
            'حتى مناشف الشرفة الخارجية تُلف وتُربط بشريط أنيق لتظل مرتبة وثابتة أمام نسيم البحر.',
        },
      ],
    },
  },
  {
    id: 9,
    indexLabel: '09',
    kind: 'video',
    durationSec: 8,
    imageSrc: '/src/assets/images/hk_evening_turndown_1795937942349.jpg',
    imageAlt: 'Twilight oceanfront suite after evening housekeeping turndown service with swaying sheer curtains, glowing alabaster lamp, and folded duvet corner',
    videoSrc: '/assets/aistudio/_________________81578cdd.mp4',
    videoEffect: 'twilight',
    motionPreset: 'zoom-out',
    coach: {
      cyclePhase: 'Turndown',
      cyclePhaseAr: 'الخدمة المسائية',
      topic: 'Evening Turndown Service',
      topicAr: 'خدمة التجهيز المسائي للنوم (Turndown)',
      stageLabel: 'Slide 09 · Twilight Guest Care',
      stageLabelAr: 'الشريحة 09 · رعاية النزيل عند الغسق',
      openingHook:
        'As ocean twilight settles and guests dine out, our evening team returns silently to craft the signature turndown ritual.',
      openingHookAr:
        'مع حلول الغسق فوق المحيط وخروج النزلاء للعشاء، يعود فريق المساء بهدوء لتقديم طقس التجهيز المسائي.',
      coreExplanation:
        'At 4:00 PM handover, seven evening attendants take over until 11:30 PM, refreshing twenty-five to thirty suites each in ten minutes. Armed with silent baskets, slippers, chocolates, and chilled water, they draw curtains, dim lighting, and fold the duvet cleanly.',
      coreExplanationAr:
        'عند تسليم الساعة 4:00 مساءً، يتولى 7 موظفي مساء العمل حتى 11:30 مساءً بمعدل 25–30 غرفة لكل موظف خلال 10 دقائق. وبسلاتهم الصامتة والماء والشوكولاتة، يغلقون الستائر ويضبطون الإضاءة ويطوون اللحاف بأناقة.',
      transitionLine:
        'Finally, let us zoom out at sunrise to see how sustainable engineering and twenty-four-hour teamwork power the entire resort.',
      transitionLineAr:
        'أخيراً، لننظر عند الشروق كيف تقود التقنية المستدامة وعمل الفريق المتواصل تميز المنتجع على مدار الساعة.',
      deliveryTip: 'Lower your vocal pace slightly to match the calm swaying curtains and ocean twilight glow.',
      deliveryTipAr: 'اخفض نبرة صوتك قليلاً لتنسجم مع هدوء الستائر المتحركة وضوء الغسق فوق البحر.',
      operations: {
        equipment: 'Lightweight silent turndown basket, replacement towel pack, bedside water & chocolate tray, master keycard tablet, soft-soled silent shoes.',
        equipmentAr: 'سلة خدمة مسائية خفيفة وصامتة، حزمة مناشف بديلة، صينية مياه وشوكولاتة، جهاز متابعة الغرف، وأحذية صامتة.',
        shiftSchedule: 'Evening Shift: 4:00 PM – 11:30 PM (4:00 PM handover; peak visits 6:00 PM – 9:00 PM; 11:30 PM night handover).',
        shiftScheduleAr: 'الشيفت المسائي: 4:00 مساءً – 11:30 مساءً (استلام 4:00 مساءً؛ ذروة الزيارات 6:00 – 9:00 مساءً؛ تسليم 11:30 مساءً لشيفت الليل).',
        staffing: '6–8 Turndown Attendants (25–30 rooms/attendant @ ~10 min/room) + 1 Evening Duty Supervisor.',
        staffingAr: '6–8 موظفي خدمة مسائية (25–30 غرفة للموظف بمعدل ~10 دقائق للغرفة) + مشرف وردية مسائية.',
      },
      vocabulary: [
        {
          term: 'Turndown service',
          phonetic: '/ˈtɜːrndaʊn ˈsɜːrvɪs/',
          meaning: 'Evening housekeeping visit that refreshes the room and prepares the bed for sleep',
          meaningAr: 'الزيارة المسائية لتجديد الغرفة وتهيئة السرير للنوم',
        },
        {
          term: 'Ambient lighting',
          phonetic: '/ˈæmbiənt ˈlaɪtɪŋ/',
          meaning: 'Soft warm bedside illumination replacing harsh daytime lights',
          meaningAr: 'الإضاءة المحيطية الدافئة الهادئة بدلاً من الإضاءة النهارية الساطعة',
        },
        {
          term: 'Drapery calibration',
          phonetic: '/ˈdreɪpəri ˌkælɪˈbreɪʃən/',
          meaning: 'Drawing sheer and blackout curtains gracefully at dusk for privacy',
          meaningAr: 'ضبط وإغلاق الستائر الشفافة والمعتمة عند الغروب لخصوصية النزيل',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 78,
          yPercent: 74,
          label: '45-Degree Turned-Down Duvet',
          labelAr: 'طيّة اللحاف المسائية بزاوية 45 درجة',
          whatToPointAt: 'The neatly folded triangle corner on top of the white duvet',
          whatToPointAtAr: 'المثلث المطوي بعناية على زاوية اللحاف الأبيض',
          englishPhrase:
            'The crisp 45-degree fold opens the bed invitingly on the guest’s preferred side while keeping pillows smooth and supportive.',
          englishPhraseAr:
            'تفتح الطيّة المثلثية الدقيقة السرير بترحيب أنيق مع الحفاظ على ترتيب الوسائد ونعومتها.',
        },
        {
          id: 2,
          xPercent: 52,
          yPercent: 56,
          label: 'Warm Bedside Lamp & Chocolates',
          labelAr: 'مصباح السرير الدافئ وضيافة المساء',
          whatToPointAt: 'The glowing alabaster bedside lamp beside the small evening plate',
          whatToPointAtAr: 'المصباح الدافئ وبجانبه طبق الشوكولاتة المسائية',
          englishPhrase:
            'Warm alabaster lamp light replaces overhead glare, paired with curated evening chocolates and fresh bedside drinking water.',
          englishPhraseAr:
            'يحل ضوء المصباح الدافئ محل الإضاءة القوية مع تقديم شوكولاتة مسائية ومياه شرب طازجة بجانب السرير.',
        },
        {
          id: 3,
          xPercent: 24,
          yPercent: 45,
          label: 'Swaying Curtains & Dusk Sea',
          labelAr: 'الستائر المنسدلة وأفق الغسق',
          whatToPointAt: 'The gentle sheer curtains moving softly against the twilight ocean',
          whatToPointAtAr: 'الستائر الشفافة المتحركة بلطف أمام البحر وقت الغسق',
          englishPhrase:
            'Evening attendants time room entry carefully around sunset to close privacy draperies while preserving a calm coastal ambiance.',
          englishPhraseAr:
            'ينسق موظفو المساء توقيت الدخول مع الغروب لإغلاق ستائر الخصوصية مع الحفاظ على سكون الأجواء الساحلية.',
        },
      ],
    },
  },
  {
    id: 10,
    indexLabel: '10',
    kind: 'image',
    durationSec: 9,
    imageSrc: '/src/assets/images/hk_eco_team_operations_1795939046412.jpg',
    imageAlt: 'Modern electric eco-housekeeping vehicle stocked with crisp white towels along a coastal infinity-pool walkway at sunrise',
    motionPreset: 'zoom-in',
    coach: {
      cyclePhase: 'Final SWOT',
      cyclePhaseAr: 'التقييم الختامي',
      topic: 'Eco Operations, Strengths, Weaknesses & Challenges',
      topicAr: 'الاستدامة ونقاط القوة والضعف والتحديات',
      stageLabel: 'Slide 10 · Final Evaluation & Eco Future',
      stageLabelAr: 'الشريحة 10 · التقييم الشامل للعمليات والمستقبل الأخضر',
      openingHook:
        'To close our presentation, let us review our eco-friendly operations alongside an honest look at our strengths, weaknesses, and daily challenges.',
      openingHookAr:
        'في ختام عرضنا، نستعرض عملياتنا الصديقة للبيئة مع تقييم صريح ومفصل لنقاط القوة ونقاط الضعف والتحديات اليومية في الإشراف الداخلي.',
      coreExplanation:
        'Thirty-eight staff run linked shifts—6:00 AM, 8:00 AM, 4:00 PM, and 11:00 PM—using silent electric carts and refillable glass bottles. Let us examine three key operational pillars in clear detail.',
      coreExplanationAr:
        'يعمل 38 موظفاً عبر ورديات مترابطة (6:00 صباحاً، 8:00 صباحاً، 4:00 مساءً، و11:00 مساءً) باستخدام عربات كهربائية صامتة وزجاجات قابلة لإعادة التعبئة. وإليكم ملخص الركائز الثلاث بتفصيل واضح.',
      transitionLine:
        'With digital checklists, pre-stocked carts, and smart scheduling, we turn challenges into five-star quality. Thank you for listening.',
      transitionLineAr:
        'ومع قوائم الفحص الرقمية وتجهيز العربات مسبقاً وتنظيم الجدول، نحوّل التحديات إلى جودة خمس نجوم. شكراً لاستماعكم.',
      deliveryTip: 'Pause briefly between Strengths, Weaknesses, and Challenges so every point lands clearly.',
      deliveryTipAr: 'توقف لحظة قصيرة بين نقاط القوة والضعف والتحديات لتصل كل فكرة بوضوح تام.',
      operations: {
        equipment: 'Zero-emission electric utility buggies, refillable glass spray bottles, closed-loop dilution stations, solar-charged equipment dock.',
        equipmentAr: 'عربات خدمة كهربائية عديمة الانبعاثات، عبوات زجاجية قابلة لإعادة التعبئة، محطات تخفيف مغلقة، ومنصة شحن بالطاقة الشمسية.',
        shiftSchedule: 'Continuous Coverage: Morning (6:00 AM–2:30 PM) · Day (8:00 AM–4:30 PM) · Evening (4:00 PM–11:30 PM) · Night (11:00 PM–7:00 AM).',
        shiftScheduleAr: 'تغطية مستمرة: صباحي (6:00 ص – 2:30 م) · نهاري (8:00 ص – 4:30 م) · مسائي (4:00 م – 11:30 م) · ليلي (11:00 م – 7:00 ص).',
        staffing: 'Total Department (~38 Staff): 16 Room Attendants, 7 Laundry, 6 Public Area, 7 Evening Turndown/Night, 5 Supervisors & Exec Housekeeper.',
        staffingAr: 'إجمالي القسم (~38 موظفاً): 16 للغرف، 7 للمغسلة، 6 للمناطق العامة، 7 للمساء والليل، و5 مشرفين ومدير القسم.',
      },
      vocabulary: [
        {
          term: 'Operational strengths',
          phonetic: '/ˌɒpəˈreɪʃənəl streŋθs/',
          meaning: '4-color hygiene cloths, 60-minute AM/PM handover, steam laundry, and 97.8% cleanliness scores',
          meaningAr: 'نقاط القوة: نظام الفوط الملونة، تسليم 60 دقيقة، المغسلة الحرارية، ونظافة تتجاوز 97%',
        },
        {
          term: 'Process weaknesses',
          phonetic: '/ˈprəʊses ˈwiːknəsɪz/',
          meaning: 'Manual doorway memory slips under rush, incomplete cart par-stock, and new-hire training gaps',
          meaningAr: 'نقاط الضعف: النسيان اليدوي وقت الضغط، نقص مخزون العربة، وتفاوت تدريب الموظفين الجدد',
        },
        {
          term: 'Peak-hour challenges',
          phonetic: '/piːk ˈaʊər ˈtʃælɪndʒɪz/',
          meaning: '2:00 PM–4:00 PM check-in rush, physical strain across 12–14 suites, and balancing eco savings with speed',
          meaningAr: 'التحديات: ضغط التسكين 2:00–4:00 مساءً، الإجهاد البدني لـ 12–14 غرفة، وتوازن الاستدامة مع السرعة',
        },
      ],
      hotspots: [
        {
          id: 1,
          xPercent: 84,
          yPercent: 56,
          label: 'Strengths · نقاط القوة',
          labelAr: 'نقاط القوة الأساسية في التشغيل',
          whatToPointAt: 'The silent electric cart and standardized linen & eco equipment',
          whatToPointAtAr: 'العربة الكهربائية الصامتة والمعدات القياسية المنظمة',
          englishPhrase:
            'First, our Strengths: four-color cloths block germs, a sixty-minute AM-PM handover prevents missed rooms, in-house steam laundry speeds turnaround, and quiet electric carts keep cleanliness above ninety-seven percent.',
          englishPhraseAr:
            'أولاً، نقاط القوة: الفوط ذات الألوان الأربعة تمنع انتقال الجراثيم، وساعة التسليم (60 دقيقة) تمنع نسيان الغرف، والمغسلة الداخلية تسرّع التجهيز، والعربات الكهربائية الصامتة تحافظ على نظافة تفوق 97%.',
        },
        {
          id: 2,
          xPercent: 91,
          yPercent: 77,
          label: 'Weaknesses · نقاط الضعف',
          labelAr: 'نقاط الضعف التي تحتاج متابعة',
          whatToPointAt: 'The supply caddies and manual checklist dependency during busy shifts',
          whatToPointAtAr: 'سلال المستلزمات والاعتماد على الفحص اليدوي وقت الذروة',
          englishPhrase:
            'Second, our Weaknesses: busy hours cause manual misses like open drawers or stray bottles, low cart stock wastes walking time, and new staff sometimes rush disinfectant contact time or bed corners.',
          englishPhraseAr:
            'ثانياً، نقاط الضعف: أثناء الزحام قد تُنسى أخطاء يدوية مثل درج مفتوح أو زجاجة منظف، ونقص مخزون العربة يضيع الوقت في الذهاب للمخزن، والموظف الجديد قد يستعجل في زمن المعقم أو طي الزوايا.',
        },
        {
          id: 3,
          xPercent: 32,
          yPercent: 56,
          label: 'Challenges · التحديات',
          labelAr: 'التحديات اليومية وتوازن الاستدامة',
          whatToPointAt: 'The broad coastal operation balancing speed, workload, and sustainability',
          whatToPointAtAr: 'توازن سرعة التسكين مع الإجهاد البدني وحماية البيئة',
          englishPhrase:
            'Third, our Challenges: two to four PM check-in overlap squeezes turnaround time, cleaning twelve to fourteen suites causes physical fatigue, and cutting water and plastic must never slow five-star speed.',
          englishPhraseAr:
            'ثالثاً، التحديات: ضغط التسكين بين 2:00 و4:00 مساءً يضيق وقت التجهيز، وتنظيف 12 إلى 14 جناحاً يسبب إرهاقاً بدنياً، وتقليل المياه والبلاستيك يجب ألا يبطئ سرعة الخدمة الفندقية.',
        },
      ],
    },
  },
];
