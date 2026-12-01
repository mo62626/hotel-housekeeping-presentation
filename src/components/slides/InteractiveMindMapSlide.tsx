import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Compass,
  Play,
  Square,
  Wrench,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  HOUSEKEEPING_MIND_MAP_NODES,
  RESEARCH_TITLE_LINK,
} from '../../data/performanceMetrics';
import { INTER_DEPARTMENT_NODES } from '../../data/presentationDeck';
import { SafeImage } from '../SafeImage';

interface InteractiveMindMapSlideProps {
  mode: 'kpi' | 'network';
  showArabic: boolean;
  onJumpToSlide?: (slideId: number) => void;
}

export function InteractiveMindMapSlide({
  mode,
  showArabic,
  onJumpToSlide,
}: InteractiveMindMapSlideProps) {
  const [zoom, setZoom] = useState(1);
  const [filterGroup, setFilterGroup] = useState<'all' | 'left' | 'right'>('all');
  const [netFilter, setNetFilter] = useState<'all' | 'guest' | 'support' | 'sustainability'>('all');
  const [autoTour, setAutoTour] = useState(false);

  const [selectedKpiNodeId, setSelectedKpiNodeId] = useState(HOUSEKEEPING_MIND_MAP_NODES[1].id);
  const [selectedNetNodeId, setSelectedNetNodeId] = useState(INTER_DEPARTMENT_NODES[1].id);

  // Auto-Tour cycling through nodes smoothly every 3.2 seconds
  useEffect(() => {
    if (!autoTour) return;
    const list =
      mode === 'kpi'
        ? HOUSEKEEPING_MIND_MAP_NODES.map((n) => n.id)
        : INTER_DEPARTMENT_NODES.map((n) => n.id);
    const id = window.setInterval(() => {
      if (mode === 'kpi') {
        setSelectedKpiNodeId((prev) => {
          const idx = list.indexOf(prev);
          return list[(idx + 1) % list.length];
        });
      } else {
        setSelectedNetNodeId((prev) => {
          const idx = list.indexOf(prev);
          return list[(idx + 1) % list.length];
        });
      }
    }, 3200);
    return () => window.clearInterval(id);
  }, [autoTour, mode]);

  if (mode === 'kpi') {
    const visibleNodes = HOUSEKEEPING_MIND_MAP_NODES.filter((n) =>
      filterGroup === 'all' ? true : n.side === filterGroup
    );
    const activeNode =
      HOUSEKEEPING_MIND_MAP_NODES.find((n) => n.id === selectedKpiNodeId) ??
      HOUSEKEEPING_MIND_MAP_NODES[0];

    const leftNodes = visibleNodes.filter((n) => n.side === 'left');
    const rightNodes = visibleNodes.filter((n) => n.side === 'right');

    return (
      <div className="space-y-3">
        {/* Toolbar: Filter | Zoom | Auto-Tour */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-900/10 bg-[#FAF9F6] px-3.5 py-2 dark:border-white/10 dark:bg-[#070B14]">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: 'All 6 Branches · كل الفروع' },
                { id: 'left', label: 'Operations & Rooms · الغرف والتعقيم' },
                { id: 'right', label: 'QA, Shifts & Eco · الجودة والورديات' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilterGroup(f.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  filterGroup === f.id
                    ? 'bg-emerald-600 text-white dark:bg-[#39FF14] dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out mind map"
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:border-emerald-500 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-200"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <span className="font-outfit text-[11px] font-bold text-slate-600 dark:text-slate-300">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.2, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in mind map"
              className="rounded-lg border border-slate-200 bg-white p-1.5 text-slate-700 hover:border-emerald-500 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-200"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setAutoTour((v) => !v)}
              aria-pressed={autoTour}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-[11px] font-extrabold transition-colors ${
                autoTour
                  ? 'bg-[#39FF14] text-slate-950 shadow-[0_0_14px_rgba(57,255,20,0.65)]'
                  : 'border border-emerald-600/35 bg-emerald-500/10 text-emerald-700 dark:text-[#39FF14]'
              }`}
            >
              {autoTour ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              <span>{autoTour ? 'Stop Tour · إيقاف' : 'Auto-Tour · جولة'}</span>
            </button>
          </div>
        </div>

        {/* Interactive SVG Branch Canvas */}
        <div className="overflow-hidden rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-3.5 dark:border-white/10 dark:bg-[#070B14]">
          <div
            className="relative grid grid-cols-1 items-center gap-3 transition-transform duration-200 lg:grid-cols-12"
            style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
          >
            {/* Dashed SVG Curves Desktop Layer */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 320"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
            >
              {[58, 160, 262].map((y, idx) => (
                <g key={y}>
                  {(filterGroup === 'all' || filterGroup === 'left') && (
                    <path
                      d={`M 365 160 C 315 160, 315 ${y}, 268 ${y}`}
                      fill="none"
                      stroke={selectedKpiNodeId === leftNodes[idx]?.id ? '#39FF14' : 'rgba(14,165,233,0.4)'}
                      strokeWidth={selectedKpiNodeId === leftNodes[idx]?.id ? 2.5 : 1.5}
                      strokeDasharray="5 4"
                    />
                  )}
                  {(filterGroup === 'all' || filterGroup === 'right') && (
                    <path
                      d={`M 635 160 C 685 160, 685 ${y}, 732 ${y}`}
                      fill="none"
                      stroke={selectedKpiNodeId === rightNodes[idx]?.id ? '#39FF14' : 'rgba(22,163,74,0.4)'}
                      strokeWidth={selectedKpiNodeId === rightNodes[idx]?.id ? 2.5 : 1.5}
                      strokeDasharray="5 4"
                    />
                  )}
                </g>
              ))}
            </svg>

            {/* Left Column Branches */}
            <div className="relative z-10 space-y-2 lg:col-span-4">
              {leftNodes.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setSelectedKpiNodeId(node.id)}
                    onClick={() => {
                      setAutoTour(false);
                      setSelectedKpiNodeId(node.id);
                    }}
                    className={`w-full rounded-xl border p-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-500/12 ring-2 ring-[#39FF14]/60 dark:bg-[#39FF14]/15'
                        : 'border-slate-200 bg-white hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#0B131E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold">
                      <span className="font-outfit text-sky-700 dark:text-sky-300">{node.slidesRef}</span>
                      <span className="text-emerald-700 dark:text-[#39FF14]">{node.kpiImpact}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-white">
                      {node.title}
                    </p>
                    {showArabic && (
                      <p dir="rtl" className="mt-0.5 text-right text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {node.titleAr}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Center Hub: Research Title */}
            <div className="relative z-10 flex flex-col justify-center rounded-2xl border border-emerald-600/35 bg-gradient-to-br from-emerald-50 to-sky-50 p-4 text-center shadow-sm lg:col-span-4 dark:border-[#39FF14]/40 dark:from-[#0B1A16] dark:to-[#0B1522]">
              <span className="text-[10.5px] font-extrabold text-emerald-700 dark:text-[#39FF14]">
                Research Title · عنوان البحث الرئيسي
              </span>
              <h3 className="mt-1 text-base font-extrabold text-slate-900 dark:text-white">
                {RESEARCH_TITLE_LINK.titleEn}
              </h3>
              {showArabic && (
                <p dir="rtl" className="mt-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {RESEARCH_TITLE_LINK.titleAr}
                </p>
              )}
              <p className="mt-1.5 text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                {RESEARCH_TITLE_LINK.subtitleEn}
              </p>
            </div>

            {/* Right Column Branches */}
            <div className="relative z-10 space-y-2 lg:col-span-4">
              {rightNodes.map((node) => {
                const isSelected = node.id === activeNode.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setSelectedKpiNodeId(node.id)}
                    onClick={() => {
                      setAutoTour(false);
                      setSelectedKpiNodeId(node.id);
                    }}
                    className={`w-full rounded-xl border p-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-emerald-600 bg-emerald-500/12 ring-2 ring-[#39FF14]/60 dark:bg-[#39FF14]/15'
                        : 'border-slate-200 bg-white hover:border-emerald-500/50 dark:border-white/10 dark:bg-[#0B131E]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 text-[10.5px] font-bold">
                      <span className="font-outfit text-sky-700 dark:text-sky-300">{node.slidesRef}</span>
                      <span className="text-emerald-700 dark:text-[#39FF14]">{node.kpiImpact}</span>
                    </div>
                    <p className="mt-0.5 text-xs font-extrabold text-slate-900 dark:text-white">
                      {node.title}
                    </p>
                    {showArabic && (
                      <p dir="rtl" className="mt-0.5 text-right text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                        {node.titleAr}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Active Node Explanation Panel: Link to Research + How to Use + 3-Step Fix */}
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-3.5 md:grid-cols-3 dark:border-white/10 dark:bg-[#070B14]">
          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-sky-700 dark:text-sky-300">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Relation to Research · العلاقة بالبحث</span>
            </p>
            <p className="text-[11.5px] text-slate-700 dark:text-slate-200">{activeNode.researchLinkEn}</p>
            {showArabic && (
              <p dir="rtl" className="text-right text-[11px] font-medium text-sky-700 dark:text-sky-300">
                {activeNode.researchLinkAr}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-700 dark:text-[#39FF14]">
              <Compass className="h-3.5 w-3.5" />
              <span>How to Use KPI · كيف نستخدم المؤشر</span>
            </p>
            <p className="text-[11.5px] text-slate-700 dark:text-slate-200">{activeNode.howToUseEn}</p>
            {showArabic && (
              <p dir="rtl" className="text-right text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                {activeNode.howToUseAr}
              </p>
            )}
          </div>

          <div className="space-y-1">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-amber-700 dark:text-amber-300">
              <Wrench className="h-3.5 w-3.5" />
              <span>If Problem Occurs · لو حصلت مشكلة نصلحها إزاي؟</span>
            </p>
            <p className="text-[11.5px] font-semibold text-amber-700 dark:text-amber-200">
              {activeNode.problemSignalEn} → {activeNode.fixActionEn}
            </p>
            {showArabic && (
              <p dir="rtl" className="text-right text-[11px] font-medium text-slate-700 dark:text-slate-200">
                {activeNode.problemSignalAr} — {activeNode.fixActionAr}
              </p>
            )}
            {onJumpToSlide && (
              <button
                type="button"
                onClick={() => onJumpToSlide(13)}
                className="mt-1 inline-flex items-center gap-1 rounded-lg bg-emerald-600/10 px-2.5 py-1 text-[11px] font-extrabold text-emerald-700 hover:bg-emerald-600/20 dark:bg-[#39FF14]/15 dark:text-[#39FF14]"
              >
                <span>Test in Radar Simulator (Slide 13) →</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Slide 12: Inter-Department Relationship SVG Network Map
  const filteredNet = INTER_DEPARTMENT_NODES.filter((n) =>
    netFilter === 'all' ? true : n.group === 'core' || n.group === netFilter
  );
  const activeNet =
    INTER_DEPARTMENT_NODES.find((n) => n.id === selectedNetNodeId) ??
    INTER_DEPARTMENT_NODES[0];

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <div className="space-y-3 rounded-2xl border border-slate-900/10 bg-[#FAF9F6] p-4 lg:col-span-7 dark:border-white/10 dark:bg-[#070B14]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1">
            {(
              [
                { id: 'all', label: 'All Units' },
                { id: 'guest', label: 'Front Office' },
                { id: 'support', label: 'Tech & Laundry' },
                { id: 'sustainability', label: 'Eco Fleet' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setNetFilter(f.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  netFilter === f.id
                    ? 'bg-sky-600 text-white dark:bg-sky-400 dark:text-slate-950'
                    : 'border border-slate-200 bg-white text-slate-600 dark:border-white/10 dark:bg-[#0B131E] dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setAutoTour((v) => !v)}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-extrabold ${
              autoTour
                ? 'bg-[#39FF14] text-slate-950'
                : 'border border-emerald-600/35 bg-emerald-500/10 text-emerald-700 dark:text-[#39FF14]'
            }`}
          >
            {autoTour ? <Square className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoTour ? 'Stop' : 'Auto-Tour'}</span>
          </button>
        </div>

        {/* SVG Relationship Graph Canvas */}
        <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-200/90 bg-white dark:border-white/10 dark:bg-[#0B131E]">
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {filteredNet
              .filter((n) => n.id !== 'hk-hub')
              .map((node) => (
                <line
                  key={`edge-${node.id}`}
                  x1="50"
                  y1="50"
                  x2={node.xPercent}
                  y2={node.yPercent}
                  stroke={node.id === activeNet.id ? '#39FF14' : '#0EA5E9'}
                  strokeOpacity={node.id === activeNet.id ? 0.95 : 0.35}
                  strokeWidth={node.id === activeNet.id ? 1.1 : 0.6}
                  strokeDasharray="2 1.5"
                />
              ))}
          </svg>

          {filteredNet.map((node) => {
            const isSelected = node.id === activeNet.id;
            return (
              <button
                key={node.id}
                type="button"
                onMouseEnter={() => setSelectedNetNodeId(node.id)}
                onClick={() => {
                  setAutoTour(false);
                  setSelectedNetNodeId(node.id);
                }}
                style={{ left: `${node.xPercent}%`, top: `${node.yPercent}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-xl border px-3 py-2 text-center shadow-sm transition-all ${
                  isSelected
                    ? 'z-20 border-emerald-600 bg-emerald-600 text-white ring-2 ring-[#39FF14] dark:bg-[#39FF14] dark:text-slate-950'
                    : node.id === 'hk-hub'
                      ? 'z-10 border-sky-500/50 bg-sky-50 text-slate-900 dark:bg-sky-950/60 dark:text-white'
                      : 'z-10 border-slate-300 bg-[#FAF9F6] text-slate-800 hover:border-emerald-500 dark:border-white/15 dark:bg-[#070B14] dark:text-slate-100'
                }`}
              >
                <p className="whitespace-nowrap text-[11px] font-extrabold">{node.titleEn}</p>
                {showArabic && (
                  <p dir="rtl" className="whitespace-nowrap text-[10px] font-semibold opacity-90">
                    {node.titleAr}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Node Details */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-3.5 dark:border-white/10 dark:bg-[#0B131E]">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs font-extrabold text-slate-900 dark:text-white">
              {activeNet.titleEn}
            </h3>
            <span className="font-outfit rounded bg-emerald-600/12 px-2 py-0.5 text-[10.5px] font-bold text-emerald-700 dark:bg-[#39FF14]/15 dark:text-[#39FF14]">
              {activeNet.slaEn}
            </span>
          </div>
          {showArabic && (
            <p dir="rtl" className="mt-0.5 text-right text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
              {activeNet.titleAr} · {activeNet.slaAr}
            </p>
          )}
          <p className="mt-1.5 text-[11.5px] text-slate-700 dark:text-slate-200">
            {activeNet.roleEn}
          </p>
          {showArabic && (
            <p dir="rtl" className="mt-1 text-right text-[11px] text-slate-600 dark:text-slate-300">
              {activeNet.roleAr}
            </p>
          )}
          <p className="mt-2 flex items-start gap-1.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              Sync Break Risk: {activeNet.failureImpactEn}
              {showArabic ? ` — ${activeNet.failureImpactAr}` : ''}
            </span>
          </p>
        </div>
      </div>

      {/* Right 5 Cols: Eco Fleet Visual */}
      <div className="lg:col-span-5">
        <SafeImage
          src="/src/assets/images/hk_eco_team_operations_1795939046412.jpg"
          alt="Electric housekeeping eco utility cart stocked with crisp folded towels"
          figureLabel="FIG 4.3 · ZERO-EMISSION MOBILITY"
          caption="Quiet electric service carts link laundry docks, eco closets, and floor teams without corridor noise."
          captionAr="العربات الكهربائية الصامتة تربط المغسلة ومخازن الطوابق دون أي ضوضاء للنزلاء."
          showArabic={showArabic}
          imgClassName="h-56 sm:h-64 lg:h-[310px]"
        />
      </div>
    </div>
  );
}
