import { useMemo, useState } from 'react';
import { BookOpen, Search, Volume2 } from 'lucide-react';
import { GLOSSARY_ENTRIES, type GlossaryEntry } from '../../data/presentationDeck';

interface GlossarySlideProps {
  showArabic: boolean;
}

type CategoryFilter = 'all' | GlossaryEntry['category'];

const CATEGORY_TABS: { id: CategoryFilter; labelEn: string; labelAr: string }[] = [
  { id: 'all', labelEn: 'All Terms (10)', labelAr: 'الكل' },
  { id: 'operations', labelEn: 'Operations', labelAr: 'العمليات' },
  { id: 'hygiene', labelEn: 'Sanitization', labelAr: 'التعقيم' },
  { id: 'laundry', labelEn: 'Room & Laundry', labelAr: 'المغسلة' },
  { id: 'quality', labelEn: 'Quality Assurance', labelAr: 'الجودة' },
];

export function GlossarySlide({ showArabic }: GlossarySlideProps) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<CategoryFilter>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.termEn.toLowerCase().includes(q) ||
        entry.phonetic.toLowerCase().includes(q) ||
        entry.definitionEn.toLowerCase().includes(q) ||
        entry.definitionAr.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const pronounce = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="space-y-3.5" data-testid="glossary-slide">
      {/* Search + Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-3 dark:border-white/10 dark:bg-[#070B14]">
        <div className="relative min-w-[230px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term, phonetic, or Arabic meaning..."
            aria-label="Search glossary terms"
            className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs font-medium text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none dark:border-white/15 dark:bg-[#0B131E] dark:text-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORY_TABS.map((tab) => {
            const active = tab.id === category;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`rounded-xl px-2.5 py-1.5 text-[11px] font-bold transition-colors ${
                  active
                    ? 'bg-emerald-600 text-white dark:ring-1 dark:ring-[#39FF14]/60'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-emerald-500/40 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
                }`}
              >
                <span>{tab.labelEn}</span>
                {showArabic && <span className="ml-1 opacity-85">· {tab.labelAr}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Glossary Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-8 text-center dark:border-white/10 dark:bg-[#070B14]">
          <BookOpen className="mx-auto h-6 w-6 text-slate-400" />
          <p className="mt-2 text-xs font-bold text-slate-700 dark:text-slate-200">
            No matching hospitality terminology found for "{query}".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-3.5 transition-all hover:border-emerald-500/45 dark:border-white/10 dark:bg-[#070B14]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-outfit text-sm font-extrabold text-slate-900 dark:text-white">
                      {item.termEn}
                    </h3>
                    <span className="font-outfit text-[11px] font-medium text-sky-700 dark:text-sky-300">
                      {item.phonetic}
                    </span>
                  </div>
                  <span className="mt-1 inline-block rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-teal-600 dark:text-[#EADCC3]">
                    {item.categoryLabelEn}
                    {showArabic ? ` · ${item.categoryLabelAr}` : ''}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => pronounce(item.termEn)}
                  aria-label={`Pronounce ${item.termEn}`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-emerald-700 hover:border-emerald-500 dark:border-white/10 dark:bg-[#0B131E] dark:text-[#39FF14]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mt-2 text-[11.5px] font-medium leading-relaxed text-slate-700 dark:text-slate-200">
                {item.definitionEn}
              </p>
              {showArabic && (
                <p
                  dir="rtl"
                  className="mt-1 text-right text-[11.5px] font-medium leading-relaxed text-emerald-700 dark:text-emerald-300"
                >
                  {item.definitionAr}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
