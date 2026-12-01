import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Lightbulb,
  ShieldAlert,
  TrendingUp,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  buildStrategicEvaluationSpeech,
  STRATEGIC_EVALUATION_PILLARS,
} from '../../data/strategicEvaluation';

interface SwotAndEvaluationSlideProps {
  showArabic: boolean;
}

const APPLIED_OPPORTUNITIES = [
  {
    id: 'opp-tablet',
    titleEn: 'Digital 10-Point Doorway Tablet Gates',
    titleAr: 'بوابة التحقق الرقمي بـ 10 نقاط قبل التسليم',
    detailEn:
      'Replace manual memory under pressure with mandatory tablet photo & doorway confirmation before Front Desk room release.',
    detailAr:
      'استبدال الاعتماد على التذكر بقائمة تابلت رقمية تمنع نسيان الزجاجات أو الأدراج قبل إتاحة الغرفة للاستقبال.',
    metric: 'Zero-Defect PMS Gate',
  },
  {
    id: 'opp-ergo',
    titleEn: 'Ergonomic Lifters & 2-Person Rush Pairs',
    titleAr: 'أدوات رفع المراتب المريحة وثنائيات الذروة',
    detailEn:
      'Pair attendants on check-in peak suites (2–4 PM) and standardize mattress lifters to cut strain and speed turnaround.',
    detailAr:
      'تشكيل ثنائيات عمل وقت الذروة مع تعميم أدوات رفع المراتب لتخفيف الإجهاد وتسريع الإنجاز.',
    metric: '27–34m Turnaround',
  },
  {
    id: 'opp-eco',
    titleEn: 'Automated Dilution & 1:30 PM Express Batch',
    titleAr: 'محطات التخفيف الذكية ودفعة المغسلة 1:30 ظهراً',
    detailEn:
      'Lock chemical dosing stations and fire express steam-press cycles before 2:00 PM arrivals for cost and eco balance.',
    detailAr:
      'ضبط تركيز المعقمات آلياً وتشغيل دورة كي سريعة قبل وصول النزلاء لحماية الجودة وتوفير الطاقة.',
    metric: '180°C Express SLA',
  },
];

export function SwotAndEvaluationSlide({ showArabic }: SwotAndEvaluationSlideProps) {
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const strengths = STRATEGIC_EVALUATION_PILLARS.find((p) => p.id === 'strengths')!;
  const weaknesses = STRATEGIC_EVALUATION_PILLARS.find((p) => p.id === 'weaknesses')!;
  const challenges = STRATEGIC_EVALUATION_PILLARS.find((p) => p.id === 'challenges')!;

  const handleToggleSpeech = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(buildStrategicEvaluationSpeech());
    utterance.lang = 'en-US';
    utterance.rate = 0.96;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="space-y-3" data-testid="swot-slide">
      {/* Smart Executive Speech Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 px-4 py-2.5 dark:border-[#39FF14]/30 dark:bg-[#070B14]">
        <div className="space-y-0.5">
          <p className="text-xs font-extrabold text-teal-700 dark:text-teal-300">
            Executive Delivery · Clear, Detailed Strengths, Weaknesses &amp; Challenges
          </p>
          {showArabic && (
            <p dir="rtl" className="text-right text-[11px] font-medium text-slate-600 dark:text-slate-300">
              ملخص المتحدث الذكي: يقرأ نقاط القوة ونقاط الضعف والتحديات بأسلوب واضح ومفصل واحترافي
            </p>
          )}
        </div>
        <button
          type="button"
          data-testid="swot-speak-btn"
          onClick={handleToggleSpeech}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all ${
            speaking
              ? 'bg-red-600 text-white shadow-md'
              : 'bg-emerald-600 text-white hover:bg-emerald-500 dark:ring-1 dark:ring-[#39FF14]/60'
          }`}
        >
          {speaking ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          <span>{speaking ? 'Stop Smart Narrator' : 'Speak SWOT Summary'}</span>
        </button>
      </div>

      {/* 4-Quadrant SWOT Grid */}
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
        {/* Quadrant 1: Strengths (Emerald) */}
        <section className="rounded-2xl border border-emerald-500/30 bg-[#FAF9F6] p-4 dark:border-[#39FF14]/30 dark:bg-[#070B14]">
          <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600/15 text-emerald-700 dark:bg-[#39FF14]/15 dark:text-[#39FF14]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                  S · {strengths.title}
                </h3>
                {showArabic && (
                  <p dir="rtl" className="text-right text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {strengths.titleAr}
                  </p>
                )}
              </div>
            </div>
            <span className="font-outfit rounded-md bg-emerald-600/10 px-2 py-0.5 text-[10.5px] font-bold text-teal-700 dark:text-teal-300">
              97%+ Core
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            {strengths.points.map((pt) => (
              <div
                key={pt.id}
                className="rounded-xl border border-slate-200/90 bg-white p-2.5 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {pt.title}
                  </p>
                  <span className="font-outfit shrink-0 rounded bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-bold text-teal-700 dark:text-teal-300">
                    {pt.metricTag}
                  </span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {pt.titleAr}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pt.summaryEn} {pt.detailEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] text-slate-600/95 dark:text-slate-300/90 leading-relaxed">
                    {pt.summaryAr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Quadrant 2: Weaknesses (Amber) */}
        <section className="rounded-2xl border border-amber-500/30 bg-[#FAF9F6] p-4 dark:border-amber-400/30 dark:bg-[#070B14]">
          <div className="flex items-center justify-between gap-2 border-b border-amber-500/20 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-500/15 text-amber-700 dark:text-amber-300">
                <AlertTriangle className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                  W · {weaknesses.title}
                </h3>
                {showArabic && (
                  <p dir="rtl" className="text-right text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {weaknesses.titleAr}
                  </p>
                )}
              </div>
            </div>
            <span className="font-outfit rounded-md bg-amber-500/10 px-2 py-0.5 text-[10.5px] font-bold text-amber-700 dark:text-amber-300">
              Internal Gaps
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            {weaknesses.points.map((pt) => (
              <div
                key={pt.id}
                className="rounded-xl border border-slate-200/90 bg-white p-2.5 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {pt.title}
                  </p>
                  <span className="font-outfit shrink-0 rounded bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                    {pt.metricTag}
                  </span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] font-bold text-amber-700 dark:text-amber-300">
                    {pt.titleAr}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pt.summaryEn} {pt.detailEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] text-slate-600/95 dark:text-slate-300/90 leading-relaxed">
                    {pt.summaryAr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Quadrant 3: Opportunities & Applied Methods (Sky Cyan) */}
        <section className="rounded-2xl border border-sky-500/30 bg-[#FAF9F6] p-4 dark:border-sky-400/30 dark:bg-[#070B14]">
          <div className="flex items-center justify-between gap-2 border-b border-sky-500/20 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/15 text-sky-700 dark:text-sky-300">
                <Lightbulb className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                  O · Opportunities &amp; Applied Solutions
                </h3>
                {showArabic && (
                  <p dir="rtl" className="text-right text-[11px] font-bold text-sky-700 dark:text-sky-300">
                    فرص التطوير والحلول الميدانية التطبيقية
                  </p>
                )}
              </div>
            </div>
            <span className="font-outfit inline-flex items-center gap-1 rounded-md bg-sky-500/10 px-2 py-0.5 text-[10.5px] font-bold text-sky-700 dark:text-sky-300">
              <TrendingUp className="h-3 w-3" />
              <span>Upgrade</span>
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            {APPLIED_OPPORTUNITIES.map((opp) => (
              <div
                key={opp.id}
                className="rounded-xl border border-slate-200/90 bg-white p-2.5 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {opp.titleEn}
                  </p>
                  <span className="font-outfit shrink-0 rounded bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-bold text-sky-700 dark:text-sky-300">
                    {opp.metric}
                  </span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] font-bold text-sky-700 dark:text-sky-300">
                    {opp.titleAr}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {opp.detailEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] text-slate-600/95 dark:text-slate-300/90 leading-relaxed">
                    {opp.detailAr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Quadrant 4: External & Daily Challenges / Threats (Indigo/Teal) */}
        <section className="rounded-2xl border border-indigo-500/30 bg-[#FAF9F6] p-4 dark:border-indigo-400/30 dark:bg-[#070B14]">
          <div className="flex items-center justify-between gap-2 border-b border-indigo-500/20 pb-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-700 dark:text-indigo-300">
                <ShieldAlert className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
                  T · {challenges.title}
                </h3>
                {showArabic && (
                  <p dir="rtl" className="text-right text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                    {challenges.titleAr}
                  </p>
                )}
              </div>
            </div>
            <span className="font-outfit rounded-md bg-indigo-500/10 px-2 py-0.5 text-[10.5px] font-bold text-indigo-700 dark:text-indigo-300">
              Field Pressures
            </span>
          </div>

          <div className="mt-2.5 space-y-2">
            {challenges.points.map((pt) => (
              <div
                key={pt.id}
                className="rounded-xl border border-slate-200/90 bg-white p-2.5 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {pt.title}
                  </p>
                  <span className="font-outfit shrink-0 rounded bg-indigo-500/10 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700 dark:text-indigo-300">
                    {pt.metricTag}
                  </span>
                </div>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] font-bold text-indigo-700 dark:text-indigo-300">
                    {pt.titleAr}
                  </p>
                )}
                <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pt.summaryEn} {pt.detailEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] text-slate-600/95 dark:text-slate-300/90 leading-relaxed">
                    {pt.summaryAr}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
