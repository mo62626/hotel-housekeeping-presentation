import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Mic,
  ShieldCheck,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  buildStrategicEvaluationSpeech,
  STRATEGIC_EVALUATION_PILLARS,
  type StrategicPillarCategory,
} from '../data/strategicEvaluation';
import { speakInstantText, stopInstantSpeech } from '../utils/speechUtils';

interface StrategicEvaluationSectionProps {
  showArabic: boolean;
  speechRate?: number;
  onLaunchFinalSlideSmartSpeaker?: () => void;
}

type PillarFilter = 'all' | StrategicPillarCategory;

const PILLAR_FILTERS: { id: PillarFilter; labelEn: string; labelAr: string }[] = [
  { id: 'all', labelEn: 'All 3 Pillars', labelAr: 'الكل (قوة · ضعف · تحديات)' },
  { id: 'strengths', labelEn: 'Strengths', labelAr: 'نقاط القوة' },
  { id: 'weaknesses', labelEn: 'Weaknesses', labelAr: 'نقاط الضعف' },
  { id: 'challenges', labelEn: 'Challenges', labelAr: 'التحديات' },
];

export function StrategicEvaluationSection({
  showArabic,
  speechRate = 1,
  onLaunchFinalSlideSmartSpeaker,
}: StrategicEvaluationSectionProps) {
  const [filter, setFilter] = useState<PillarFilter>('all');
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    return () => stopInstantSpeech();
  }, []);

  const visiblePillars =
    filter === 'all'
      ? STRATEGIC_EVALUATION_PILLARS
      : STRATEGIC_EVALUATION_PILLARS.filter((p) => p.id === filter);

  const toggleAudio = () => {
    if (isSpeaking) {
      stopInstantSpeech();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    speakInstantText(buildStrategicEvaluationSpeech(), {
      rate: speechRate,
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
      onError: () => setIsSpeaking(false),
    });
  };

  return (
    <section
      id="strategic-evaluation"
      aria-label="Housekeeping Strengths, Weaknesses, and Challenges"
      data-testid="strategic-evaluation-section"
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0D1624]/82 p-5 shadow-[0_24px_64px_-24px_rgba(0,0,0,0.7)] backdrop-blur-md sm:p-9"
    >
      <div className="space-y-7">
        {/* Clean Editorial Header */}
        <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/[0.08] pb-6">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#EADCC3]">
              Final Presentation Assessment · Slide 10 Smart Speaker Summary
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Strengths, Weaknesses &amp; Operational Challenges
            </h2>
            {showArabic && (
              <p dir="rtl" className="mt-2 text-left text-sm font-medium text-teal-200/90">
                نقاط القوة والضعف والتحديات بأسلوب واضح ومفصّل — ويذكرها المتحدث الذكي كاملةً في الشريحة الأخيرة (10)
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="tablist"
              aria-label="Filter strategic pillars"
              className="flex flex-wrap items-center gap-1 rounded-xl border border-white/10 bg-[#09121D] p-1"
            >
              {PILLAR_FILTERS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    data-testid={`swot-filter-${opt.id}`}
                    aria-selected={active}
                    onClick={() => setFilter(opt.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-teal-300/20 text-teal-100'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {showArabic ? opt.labelAr : opt.labelEn}
                  </button>
                );
              })}
            </div>

            {onLaunchFinalSlideSmartSpeaker && (
              <button
                type="button"
                data-testid="launch-slide10-speaker-btn"
                onClick={onLaunchFinalSlideSmartSpeaker}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#EADCC3]/45 bg-[#EADCC3]/15 px-4 text-xs font-semibold text-[#F4EAD5] transition-colors hover:bg-[#EADCC3]/25 whitespace-nowrap shrink-0"
              >
                <Mic className="h-4 w-4" aria-hidden="true" />
                <span>{showArabic ? 'تشغيل المتحدث في الشريحة 10' : 'Play on Final Slide 10'}</span>
              </button>
            )}

            <button
              type="button"
              onClick={toggleAudio}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-teal-300 px-4 text-xs font-bold text-slate-950 transition-colors hover:bg-teal-200 whitespace-nowrap shrink-0"
            >
              {isSpeaking ? (
                <>
                  <VolumeX className="h-4 w-4" aria-hidden="true" />
                  <span>Stop Audio</span>
                </>
              ) : (
                <>
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                  <span>Hear Full Breakdown</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* 3-Column Clean Strategic Breakdown */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            visiblePillars.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-3'
          }`}
        >
          {visiblePillars.map((pillar) => {
            const Icon =
              pillar.id === 'strengths'
                ? ShieldCheck
                : pillar.id === 'weaknesses'
                  ? AlertTriangle
                  : Compass;
            const headingTone =
              pillar.id === 'strengths'
                ? 'text-teal-200'
                : pillar.id === 'weaknesses'
                  ? 'text-[#EADCC3]'
                  : 'text-sky-200';
            const borderTone =
              pillar.id === 'strengths'
                ? 'border-teal-300/25'
                : pillar.id === 'weaknesses'
                  ? 'border-[#EADCC3]/25'
                  : 'border-sky-300/25';

            return (
              <div
                key={pillar.id}
                data-testid={`strategic-pillar-${pillar.id}`}
                className={`flex flex-col justify-between rounded-2xl border ${borderTone} bg-[#09121D]/90 p-5 sm:p-6`}
              >
                <div>
                  <div className="border-b border-white/[0.08] pb-4">
                    <div className={`flex items-center gap-2 text-base font-bold ${headingTone}`}>
                      <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span>{pillar.title}</span>
                    </div>
                    {showArabic && (
                      <p dir="rtl" className="mt-1 text-right text-sm font-bold text-white">
                        {pillar.titleAr}
                      </p>
                    )}
                    <p className="mt-1.5 text-xs font-medium text-slate-300">{pillar.subtitle}</p>
                    {showArabic && (
                      <p dir="rtl" className="mt-1 text-right text-xs text-slate-400">
                        {pillar.subtitleAr}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 divide-y divide-white/[0.08]">
                    {pillar.points.map((pt, idx) => (
                      <div key={pt.id} className="py-4 first:pt-1 last:pb-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-sm font-bold text-white">
                            {idx + 1}. {pt.title}
                          </span>
                          <span className={`text-xs font-semibold ${headingTone}`}>
                            {pt.metricTag}
                          </span>
                        </div>

                        {showArabic && (
                          <p dir="rtl" className="mt-1 text-right text-xs font-bold text-[#EADCC3]">
                            {pt.titleAr} · {pt.metricTagAr}
                          </p>
                        )}

                        <p className="mt-2 text-xs font-medium leading-relaxed text-slate-200">
                          {pt.summaryEn}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                          {pt.detailEn}
                        </p>

                        {showArabic && (
                          <div
                            dir="rtl"
                            className="mt-2.5 space-y-1 rounded-xl border border-white/[0.06] bg-[#0D1726]/85 p-3 text-right"
                          >
                            <p className="text-xs font-semibold leading-relaxed text-teal-100">
                              {pt.summaryAr}
                            </p>
                            <p className="text-xs leading-relaxed text-slate-300">
                              {pt.detailAr}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-white/[0.08] pt-3 text-xs font-semibold text-teal-200/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {showArabic
                      ? 'مذكورة بتفصيل واضح في السرد الصوتي للشريحة 10'
                      : 'Covered clearly in Slide 10 Smart Speaker script'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
