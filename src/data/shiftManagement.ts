export type ShiftPhaseCategory = 'am' | 'handover' | 'pm' | 'night';

export interface ShiftDutyItem {
  id: string;
  timeWindow: string;
  title: string;
  titleAr: string;
  detail: string;
  detailAr: string;
}

export interface HousekeepingShift {
  id: string;
  code: string;
  phase: ShiftPhaseCategory;
  title: string;
  titleAr: string;
  teamSummary: string;
  teamSummaryAr: string;
  startTime: string;
  endTime: string;
  startHourFromDawn: number; // Hours elapsed since 6:00 AM hotel day start (0..25)
  durationHours: number;
  handoverLink: string;
  handoverLinkAr: string;
  primaryDuties: ShiftDutyItem[];
}

export interface HandoverProcedureStep {
  id: string;
  stepNumber: string;
  timeSlot: string;
  durationMinutes: number;
  directionLabel: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  artifact: string;
  artifactAr: string;
}

export interface TimelineGeometry {
  leftPercent: number;
  widthPercent: number;
}

export const TIMELINE_WINDOW_HOURS = 25; // 6:00 AM -> 7:00 AM (+1 day)

export const TIMELINE_HOUR_MARKERS: { hourOffset: number; label: string }[] = [
  { hourOffset: 0, label: '6 AM' },
  { hourOffset: 3, label: '9 AM' },
  { hourOffset: 6, label: '12 PM' },
  { hourOffset: 9, label: '3 PM' },
  { hourOffset: 12, label: '6 PM' },
  { hourOffset: 15, label: '9 PM' },
  { hourOffset: 18, label: '12 AM' },
  { hourOffset: 21, label: '3 AM' },
  { hourOffset: 24, label: '6 AM' },
];

export function calculateShiftTimelineGeometry(
  startHourFromDawn: number,
  durationHours: number,
  totalWindowHours = TIMELINE_WINDOW_HOURS
): TimelineGeometry {
  const safeWindow = Math.max(1, totalWindowHours);
  const clampedStart = Math.max(0, Math.min(safeWindow, startHourFromDawn));
  const maxAvailable = safeWindow - clampedStart;
  const clampedDuration = Math.max(0.5, Math.min(maxAvailable, durationHours));

  return {
    leftPercent: Number(((clampedStart / safeWindow) * 100).toFixed(2)),
    widthPercent: Number(((clampedDuration / safeWindow) * 100).toFixed(2)),
  };
}

export function formatShiftDuration(durationHours: number): string {
  if (durationHours < 1) {
    return `${Math.round(durationHours * 60)} min`;
  }
  const rounded = Number.isInteger(durationHours)
    ? String(durationHours)
    : durationHours.toFixed(1);
  return `${rounded} ${durationHours === 1 ? 'hr' : 'hrs'}`;
}

export function filterShiftsByPhase(
  shifts: HousekeepingShift[],
  filter: 'all' | ShiftPhaseCategory
): HousekeepingShift[] {
  if (filter === 'all') return shifts;
  return shifts.filter((shift) => shift.phase === filter);
}

export function buildShiftSpeechSummary(shift: HousekeepingShift): string {
  const dutiesText = shift.primaryDuties
    .map((duty) => `${duty.timeWindow}, ${duty.title}: ${duty.detail}`)
    .join(' ');
  return `${shift.title}. Operating from ${shift.startTime} to ${shift.endTime}, total duration ${formatShiftDuration(shift.durationHours)}, staffed by ${shift.teamSummary}. Primary duties include: ${dutiesText} Handover protocol: ${shift.handoverLink}`;
}

export function formatArabicClock(timeStr: string): string {
  return timeStr
    .replace(/\b(12:\d{2}|\d{1,2}:\d{2})\s*AM\b/gi, (_, hhmm: string) => {
      const hour = Number(hhmm.split(':')[0]);
      if (hour >= 1 && hour <= 4) return `${hhmm} فجراً`;
      if (hour === 12) return `${hhmm} منتصف الليل`;
      return `${hhmm} صباحاً`;
    })
    .replace(/\b(12:\d{2}|\d{1,2}:\d{2})\s*PM\b/gi, (_, hhmm: string) => {
      const hour = Number(hhmm.split(':')[0]);
      if (hour === 12 || hour === 1) return `${hhmm} ظهراً`;
      if (hour >= 2 && hour <= 5) return `${hhmm} عصراً`;
      return `${hhmm} مساءً`;
    });
}

export const HOUSEKEEPING_SHIFTS: HousekeepingShift[] = [
  {
    id: 'am-public',
    code: 'AM · 01',
    phase: 'am',
    title: 'AM Public Areas & Atrium Readiness',
    titleAr: 'الشيفت الصباحي · جاهزية المناطق العامة والبهو',
    teamSummary: '5–6 Public Area Attendants + 1 Lobby Lead',
    teamSummaryAr: '5–6 موظفي مناطق عامة + قائد فريق البهو',
    startTime: '6:00 AM',
    endTime: '2:30 PM',
    startHourFromDawn: 0,
    durationHours: 8.5,
    handoverLink:
      'Receives dawn logbook from Night Crew (6:00 AM – 6:30 AM); briefs afternoon Lobby Lead at 2:00 PM – 2:30 PM.',
    handoverLinkAr:
      'يستلم سجل الفجر من فريق الليل (6:00 صباحاً – 6:30 صباحاً) ويسلم تقرير المناطق العامة الساعة 2:00 – 2:30 عصراً.',
    primaryDuties: [
      {
        id: 'am-pub-1',
        timeWindow: '6:00 AM – 7:30 AM',
        title: 'Sunrise Pool, Marble & Glass Detail',
        titleAr: 'تفاصيل المسبح والرخام والزجاج',
        detail:
          'Skim indoor reflection pool, buff honed travertine floors, and polish atrium glass panels before breakfast traffic.',
        detailAr:
          'كشط المسبح الداخلي، وتلميع رخام الترافرتين، ومسح الواجهات الزجاجية قبل إفطار النزلاء.',
      },
      {
        id: 'am-pub-2',
        timeWindow: '7:30 AM – 12:00 PM',
        title: 'High-Touch Lobby & Terrace Loops',
        titleAr: 'جولات البهو والشرفات عالية اللمس',
        detail:
          'Sanitize elevator call buttons, reception counters, and terrace restrooms every 90 minutes during morning checkouts.',
        detailAr:
          'تعقيم أزرار المصاعد، وطاولات الاستقبال، ودورات المياه كل 90 دقيقة أثناء ذروة المغادرة.',
      },
      {
        id: 'am-pub-3',
        timeWindow: '12:00 PM – 2:30 PM',
        title: 'Pre-Arrival Refresh & Afternoon Log',
        titleAr: 'تنسيق ما قبل التسكين وتسليم المساء',
        detail:
          'Re-align lounge chairs symmetrically, restock public restroom amenities, and sign the 2:30 PM floor readiness log.',
        detailAr:
          'إعادة تنسيق المقاعد بتناظر، وتزويد مستلزمات الحمامات العامة، وتوقيع سجل التسليم الساعة 2:30 عصراً.',
      },
    ],
  },
  {
    id: 'am-rooms',
    code: 'AM · 02',
    phase: 'am',
    title: 'AM Room Attendants & QA Supervisors',
    titleAr: 'الشيفت الصباحي · تنظيف الأجنحة وتدقيق الجودة',
    teamSummary: '16 Room Attendants + 2 Housemen + 4 Supervisors',
    teamSummaryAr: '16 مضيف غرف + 2 عامل ممرات + 4 مشرفي طوابق',
    startTime: '8:00 AM',
    endTime: '4:30 PM',
    startHourFromDawn: 2,
    durationHours: 8.5,
    handoverLink:
      'Mandatory 60-minute AM → PM Handover from 3:30 PM to 4:30 PM covering DND rooms, maintenance tickets, and carts.',
    handoverLinkAr:
      'فترة تسليم وتسلم إلزامية لمدة 60 دقيقة (3:30 عصراً – 4:30 عصراً) للغرف المتبقية وبلاغات الصيانة والعربات.',
    primaryDuties: [
      {
        id: 'am-rm-1',
        timeWindow: '8:00 AM – 9:30 AM',
        title: 'Briefing, Trolley Par Stock & Early Departures',
        titleAr: 'الاجتماع الصباحي وتجهيز العربات',
        detail:
          'Conduct 8:00 AM shift briefing, load exact par-stock linens & color-coded caddies, and prioritize early departures.',
        detailAr:
          'عقد اجتماع 8:00 صباحاً، وتجهيز المخزون القياسي وأدوات التعقيم الملونة، والبدء بغرف المغادرة المبكرة.',
      },
      {
        id: 'am-rm-2',
        timeWindow: '9:30 AM – 2:30 PM',
        title: 'Checkout & Stayover Suite Execution',
        titleAr: 'تنظيف غرف المغادرة والإقامة',
        detail:
          'Complete 12–14 suites per attendant (35 min checkout / 20 min stayover) with white-glove supervisor PMS sign-off.',
        detailAr:
          'إنجاز 12–14 جناحاً لكل موظف (35 دقيقة للمغادرة / 20 دقيقة للإقامة) مع اعتماد المشرف عبر نظام PMS.',
      },
      {
        id: 'am-rm-3',
        timeWindow: '2:30 PM – 4:30 PM',
        title: 'VIP Rush Release & AM → PM Transition',
        titleAr: 'تسليم أجنحة VIP وبداية التسليم للمساء',
        detail:
          'Clear last-minute check-ins by 3:00 PM, strip soiled bags, and execute the formal 3:30 PM – 4:30 PM AM-to-PM handover.',
        detailAr:
          'إنهاء الغرف العاجلة قبل 3:00 مساءً، وتفريغ أكياس المتسخ، وتنفيذ التسليم الرسمي مع شيفت المساء (3:30 – 4:30 مساءً).',
      },
    ],
  },
  {
    id: 'handover-window',
    code: 'AM ↔ PM',
    phase: 'handover',
    title: 'AM → PM Formal Handover Window',
    titleAr: 'نافذة التسليم والتسلم بين الصباح والمساء',
    teamSummary: 'Outgoing AM Leads + Incoming PM Duty Team',
    teamSummaryAr: 'مشرفو الصباح المغادرون + فريق المساء المستلم',
    startTime: '3:30 PM',
    endTime: '4:30 PM',
    startHourFromDawn: 9.5,
    durationHours: 1.0,
    handoverLink:
      'Bridge interval ensuring zero service gaps between daytime room cleaning and evening turndown.',
    handoverLinkAr:
      'ساعة الترابط التنظيمي التي تضمن عدم وجود أي فجوة خدمة بين تنظيف النهار والخدمة المسائية.',
    primaryDuties: [
      {
        id: 'ho-1',
        timeWindow: '3:30 PM – 3:50 PM',
        title: 'PMS Status Lock & DND Escalation',
        titleAr: 'تثبيت حالة الغرف على PMS وقائمة عدم الإزعاج',
        detail:
          'Reconcile all remaining Do-Not-Disturb rooms, open engineering tickets, and late checkout ETAs in PMS.',
        detailAr:
          'مراجعة الغرف التي تحمل علامة "عدم الإزعاج" وبلاغات الصيانة المفتوحة وحالات المغادرة المتأخرة.',
      },
      {
        id: 'ho-2',
        timeWindow: '3:50 PM – 4:15 PM',
        title: 'Keycard Custody & Trolley Turndown Reset',
        titleAr: 'تسليم البطاقات الذكية وإعادة تجهيز العربات',
        detail:
          'Sign off floor master keycards, restock trolleys for turndown baskets, and swap fresh evening amenity trays.',
        detailAr:
          'تسليم مفاتيح الطوابق والتابلت بالتوقيع، وتجهيز سلال الخدمة المسائية والشوكولاتة والمياه.',
      },
      {
        id: 'ho-3',
        timeWindow: '4:15 PM – 4:30 PM',
        title: 'Joint Floor Huddle & VIP Priority Dispatch',
        titleAr: 'الإحاطة المشتركة وتوزيع أولويات كبار الشخصيات',
        detail:
          'Align on evening VIP arrivals, allergy preferences, and guest special requests before PM teams hit floors.',
        detailAr:
          'مراجعة وصولات VIP وطلبات الحساسية والضيافة الخاصة قبل انطلاق فريق المساء للطوابق.',
      },
    ],
  },
  {
    id: 'pm-evening',
    code: 'PM · 03',
    phase: 'pm',
    title: 'PM Evening Turndown & Suite Refresh',
    titleAr: 'الشيفت المسائي · خدمة التجهيز المسائي للنوم',
    teamSummary: '7–8 Turndown Attendants + 1 Evening Duty Supervisor',
    teamSummaryAr: '7–8 موظفي خدمة مسائية + مشرف وردية مسائية',
    startTime: '4:00 PM',
    endTime: '11:30 PM',
    startHourFromDawn: 10,
    durationHours: 7.5,
    handoverLink:
      'Overlaps AM team at 4:00 PM – 4:30 PM, then conducts 11:00 PM – 11:30 PM handover to the overnight Night Crew.',
    handoverLinkAr:
      'يتداخل مع شيفت الصباح من 4:00 – 4:30 مساءً ثم يسلم الوردية لفريق الليل من 11:00 إلى 11:30 مساءً.',
    primaryDuties: [
      {
        id: 'pm-1',
        timeWindow: '4:00 PM – 5:45 PM',
        title: 'PM Handover & Afternoon Service Requests',
        titleAr: 'استلام الوردية وطلبات بعد الظهيرة',
        detail:
          'Complete joint AM/PM briefing, handle cleared daytime DND rooms, and deliver extra pillows, cribs, or robes.',
        detailAr:
          'إتمام استلام الوردية وتنظيف غرف عدم الإزعاج المتاحة وتوصيل طلبات النزلاء الإضافية.',
      },
      {
        id: 'pm-2',
        timeWindow: '6:00 PM – 9:30 PM',
        title: 'Signature Twilight Turndown Rounds',
        titleAr: 'جولة التجهيز المسائي عند الغروب',
        detail:
          'Refresh 25–30 occupied suites per attendant (~10 min each): draw curtains, dim lamps, fold duvet 45°, place chocolates.',
        detailAr:
          'تجهيز 25–30 جناحاً لكل موظف (~10 دقائق/غرفة): إغلاق الستائر، ضبط الإضاءة، طي اللحاف 45°، وتقديم الشوكولاتة.',
      },
      {
        id: 'pm-3',
        timeWindow: '9:30 PM – 11:30 PM',
        title: 'Guest Express Support & Night Handover',
        titleAr: 'الاستجابة السريعة وتسليم فريق الليل',
        detail:
          'Handle late arrival resets, sanitize public restrooms, lock pantries, and transfer urgent guest notes at 11:00 PM – 11:30 PM.',
        detailAr:
          'تجهيز الوصولات المتأخرة، إغلاق مخازن الطوابق، وتسليم الملاحظات العاجلة لفريق الليل الساعة 11:00 – 11:30 مساءً.',
      },
    ],
  },
  {
    id: 'night-crew',
    code: 'NIGHT · 04',
    phase: 'night',
    title: 'Overnight Public & Deep-Clean Crew',
    titleAr: 'الشيفت الليلي · التعقيم العميق وصيانة البهو',
    teamSummary: '2–3 Night Cleaners + 1 Overnight Houseman',
    teamSummaryAr: '2–3 موظفي نظافة ليلية + 1 عامل ليلي',
    startTime: '11:00 PM',
    endTime: '7:00 AM',
    startHourFromDawn: 17,
    durationHours: 8.0,
    handoverLink:
      'Overlaps PM team (11:00 PM – 11:30 PM) and hands clean lobby & electric carts back to AM team at 6:00 AM – 7:00 AM.',
    handoverLinkAr:
      'يتداخل مع فريق المساء (11:00 – 11:30 مساءً) ويسلم البهو والعربات المشحونة لشيفت الصباح (6:00 – 7:00 صباحاً).',
    primaryDuties: [
      {
        id: 'nt-1',
        timeWindow: '11:00 PM – 1:30 AM',
        title: 'PM Handover & Express Guest Requests',
        titleAr: 'استلام المساء وطلبات منتصف الليل',
        detail:
          'Sign 11:00 PM key log, service overnight check-in arrivals, and charge electric utility carts and scrubbers.',
        detailAr:
          'توقيع سجل 11:00 مساءً، وتلبية طلبات الوصول المتأخر، وشحن العربات الكهربائية وماكينات التنظيف.',
      },
      {
        id: 'nt-2',
        timeWindow: '1:30 AM – 5:30 AM',
        title: 'Heavy Marble Buffing & Pantry Sanitization',
        titleAr: 'تلميع الرخام وتعقيم غرف الخدمة',
        detail:
          'Run rotary marble burnishers across quiet corridors and lobby, and deep-sanitize service pantries and chutes.',
        detailAr:
          'تشغيل ماكينات تلميع الرخام في الممرات والبهو أثناء هدوء الفندق، وتعقيم غرف الخدمة بالكامل.',
      },
      {
        id: 'nt-3',
        timeWindow: '5:30 AM – 7:00 AM',
        title: 'Dawn Briefing Pack & AM Crew Handoff',
        titleAr: 'تقرير الفجر والتسليم لفريق الصباح',
        detail:
          'Stage morning linen drops on service landings and brief incoming 6:00 AM Public Area attendants.',
        detailAr:
          'توزيع دفعات المفروشات الصباحية وإطلاع فريق الصباح على حالة المناطق العامة عند 6:00 صباحاً.',
      },
    ],
  },
];

export const AM_PM_HANDOVER_STEPS: HandoverProcedureStep[] = [
  {
    id: 'step-pms-sync',
    stepNumber: '01',
    timeSlot: '3:30 PM – 3:45 PM',
    durationMinutes: 15,
    directionLabel: 'AM → PMS → PM',
    title: 'Digital PMS Status Lock & DND Queue',
    titleAr: 'تثبيت حالة الغرف على PMS وقائمة عدم الإزعاج',
    summary:
      'AM Floor Supervisors close daytime inspection audits, tag any remaining Do-Not-Disturb suites for evening follow-up, and escalate open engineering tickets so PM staff know every room’s exact status.',
    summaryAr:
      'يغلق مشرفو الصباح تقارير الفحص النهارية، ويضعون علامة متابعة على غرف "عدم الإزعاج" المتبقية، ويرحلون بلاغات الصيانة المفتوحة لفريق المساء.',
    artifact: 'PMS End-of-Day Variance Report',
    artifactAr: 'تقرير مطابقة حالة الغرف على النظام',
  },
  {
    id: 'step-keys-tablets',
    stepNumber: '02',
    timeSlot: '3:45 PM – 4:00 PM',
    durationMinutes: 15,
    directionLabel: 'AM Lead → PM Lead',
    title: 'Master Keycard, Radio & Tablet Custody Sign-Off',
    titleAr: 'تسليم البطاقات الرئيسية وأجهزة اللاسلكي والتابلت',
    summary:
      'Face-to-face hardware audit at the Housekeeping Control Desk: master floor keycards, encrypted radios, and charged PMS inspection tablets are counted and signed over with zero unaccounted keys.',
    summaryAr:
      'جرد وتسليم مباشر في مكتب التحكم: عدّ بطاقات الطوابق الرئيسية، وأجهزة الاتصال اللاسلكي، وأجهزة التابلت المشحونة بالتوقيع الرسمي.',
    artifact: 'Signed Custody & Key Control Ledger',
    artifactAr: 'سجل عهدة المفاتيح والأجهزة الموقع',
  },
  {
    id: 'step-trolley-reset',
    stepNumber: '03',
    timeSlot: '4:00 PM – 4:15 PM',
    durationMinutes: 15,
    directionLabel: 'AM Attendants → Pantry',
    title: 'Trolley Reset & Evening Turndown Par Staging',
    titleAr: 'تصفير العربات وتجهيز مستلزمات المساء',
    summary:
      'Outgoing AM attendants empty soiled linen bags to the laundry chute, dock vacuum cords cleanly, and restock silent turndown baskets with folded slippers, chilled water bottles, and evening chocolates.',
    summaryAr:
      'يقوم موظفو الصباح بتفريغ أكياس الغسيل المتسخ، وتنظيف المكانس، وتعبئة سلال الخدمة المسائية بالنعال وزجاجات المياه والشوكولاتة.',
    artifact: 'Turndown Caddy Readiness Check',
    artifactAr: 'فحص جاهزية سلة الخدمة المسائية',
  },
  {
    id: 'step-briefing-vip',
    stepNumber: '04',
    timeSlot: '4:15 PM – 4:30 PM',
    durationMinutes: 15,
    directionLabel: 'Joint AM + PM Team',
    title: 'Joint 15-Min Huddle & VIP Arrival Briefing',
    titleAr: 'الاجتماع المشترك وإحاطة وصولات VIP',
    summary:
      'Both Duty Supervisors conduct a crisp standing briefing covering evening VIP arrivals, late checkouts, hypoallergenic bedding requests, and quiet zones before PM attendants launch 4:30 PM floor rounds.',
    summaryAr:
      'يعقد المشرفان اجتماعاً سريعاً لمدة 15 دقيقة لمراجعة وصولات كبار الشخصيات، وطلبات المفروشات المضادة للحساسية، والغرف الحساسة للهدوء قبل بدء جولات 4:30 مساءً.',
    artifact: 'Evening VIP & Special Request Sheet',
    artifactAr: 'كشف وصولات كبار الشخصيات والطلبات الخاصة',
  },
];
