import { useMemo, useState } from 'react';
import { Award, CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import {
  EXECUTIVE_RECOMMENDATIONS,
  PRESENTATION_QUIZ_QUESTIONS,
} from '../../data/presentationDeck';
import { gradePresentationQuiz } from '../../utils/presentationLogic';

interface QuizSlideProps {
  showArabic: boolean;
}

export function QuizSlide({ showArabic }: QuizSlideProps) {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const quizResult = useMemo(
    () => gradePresentationQuiz(PRESENTATION_QUIZ_QUESTIONS, selectedAnswers),
    [selectedAnswers]
  );

  const answeredCount = Object.keys(selectedAnswers).length;

  const handleSelect = (qId: string, optionId: string) => {
    if (submitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [qId]: optionId }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="space-y-4" data-testid="quiz-finale-slide">
      {/* Top 6 Executive Recommendations Grid */}
      <div className="rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-3.5 dark:border-white/10 dark:bg-[#070B14]">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <h3 className="text-xs font-extrabold text-teal-600 dark:text-teal-300">
            Six Field-Ready Operational Recommendations
          </h3>
          {showArabic && (
            <span dir="rtl" className="text-xs font-bold text-sky-700 dark:text-sky-300">
              التوصيات التنفيذية الست للارتقاء بعمليات الإشراف الداخلي
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {EXECUTIVE_RECOMMENDATIONS.map((rec) => (
            <div
              key={rec.num}
              className="rounded-xl border border-slate-200/90 bg-white p-2.5 dark:border-white/10 dark:bg-[#0B131E]"
            >
              <div className="flex items-center gap-1.5">
                <span className="font-outfit rounded bg-emerald-600/10 px-1.5 py-0.5 text-[10.5px] font-extrabold text-emerald-700 dark:bg-[#39FF14]/15 dark:text-[#39FF14]">
                  {rec.num}
                </span>
                <p className="text-[11.5px] font-extrabold text-slate-900 dark:text-white leading-snug">
                  {rec.titleEn}
                </p>
              </div>
              {showArabic && (
                <p dir="rtl" className="mt-1 text-right text-[11px] font-bold text-emerald-700 dark:text-emerald-300 leading-snug">
                  {rec.titleAr}
                </p>
              )}
              <p className="mt-1 text-[10.5px] text-slate-600 dark:text-slate-300 leading-snug">
                {rec.detailEn}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive 5-Question Assessment */}
      <div className="rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 dark:border-white/10 dark:bg-[#070B14]">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-900/10 pb-2.5 dark:border-white/10">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="h-4 w-4 text-emerald-600 dark:text-[#39FF14]" />
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
              Interactive Knowledge Assessment ({answeredCount} / {PRESENTATION_QUIZ_QUESTIONS.length} Answered)
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              data-testid="quiz-submit-btn"
              onClick={() => setSubmitted(true)}
              disabled={answeredCount === 0}
              className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors hover:bg-emerald-500 disabled:opacity-45"
            >
              Submit &amp; Grade Quiz
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-white/15 dark:bg-[#0B131E] dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Result Banner */}
        {submitted && (
          <div
            data-testid="quiz-score-banner"
            className="mb-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#39FF14]/50 bg-emerald-500/10 p-3 dark:bg-[#39FF14]/15"
          >
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-teal-600 dark:text-teal-300" />
              <div>
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                  Score: <span className="font-outfit">{quizResult.scorePercent}%</span> ({quizResult.correctCount} / {quizResult.totalQuestions}) — {quizResult.tierEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="text-right text-[11.5px] font-bold text-emerald-700 dark:text-emerald-300">
                    {quizResult.tierAr}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 5 Questions Grid */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {PRESENTATION_QUIZ_QUESTIONS.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            const isCorrect = chosen === q.correctOptionId;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200/90 bg-white p-3 dark:border-white/10 dark:bg-[#0B131E]"
              >
                <p className="text-xs font-extrabold text-slate-900 dark:text-white">
                  <span className="font-outfit mr-1.5 text-teal-600 dark:text-teal-300">
                    Q{qIdx + 1}.
                  </span>
                  {q.questionEn}
                </p>
                {showArabic && (
                  <p dir="rtl" className="mt-0.5 text-right text-[11px] font-bold text-sky-700 dark:text-sky-300">
                    {q.questionAr}
                  </p>
                )}

                <div className="mt-2 space-y-1.5">
                  {q.options.map((opt) => {
                    const isPicked = chosen === opt.id;
                    const showRight = submitted && opt.id === q.correctOptionId;
                    const showWrong = submitted && isPicked && !isCorrect;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelect(q.id, opt.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] font-semibold transition-all ${
                          showRight
                            ? 'border-emerald-600 bg-emerald-500/15 text-emerald-900 dark:border-[#39FF14] dark:text-white'
                            : showWrong
                              ? 'border-red-500 bg-red-500/15 text-red-900 dark:text-red-200'
                              : isPicked
                                ? 'border-emerald-600 bg-emerald-500/10 text-emerald-800 dark:border-[#39FF14]/70 dark:text-[#39FF14]'
                                : 'border-slate-200 bg-[#FAF9F6] text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#070B14] dark:text-slate-200'
                        }`}
                      >
                        <div className="flex-1">
                          <span>{opt.textEn}</span>
                          {showArabic && (
                            <span dir="rtl" className="block text-right text-[10.5px] opacity-85">
                              {opt.textAr}
                            </span>
                          )}
                        </div>
                        {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#39FF14]" />}
                        {showWrong && <XCircle className="h-4 w-4 shrink-0 text-red-500" />}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-2 rounded-lg bg-slate-100 p-2 text-[10.5px] dark:bg-white/[0.04]">
                    <p className="font-semibold text-slate-700 dark:text-slate-200">
                      {q.explanationEn}
                    </p>
                    {showArabic && (
                      <p dir="rtl" className="mt-0.5 text-right text-emerald-700 dark:text-emerald-300">
                        {q.explanationAr}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
