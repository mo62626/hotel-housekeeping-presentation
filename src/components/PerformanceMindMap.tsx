import { GitBranch, HelpCircle, Link2, Sparkles, Wrench } from 'lucide-react';
import {
  HOUSEKEEPING_MIND_MAP_NODES,
  RESEARCH_TITLE_LINK,
  type KpiGuideId,
  type MindMapNodeItem,
} from '../data/performanceMetrics';

interface PerformanceMindMapProps {
  selectedNodeId: string;
  onSelectNode: (node: MindMapNodeItem) => void;
  onInspectKpi?: (kpiId: KpiGuideId) => void;
  showArabic: boolean;
}

export function PerformanceMindMap({
  selectedNodeId,
  onSelectNode,
  onInspectKpi,
  showArabic,
}: PerformanceMindMapProps) {
  const leftNodes = HOUSEKEEPING_MIND_MAP_NODES.filter((n) => n.side === 'left').sort(
    (a, b) => a.order - b.order
  );
  const rightNodes = HOUSEKEEPING_MIND_MAP_NODES.filter((n) => n.side === 'right').sort(
    (a, b) => a.order - b.order
  );
  const activeNode =
    HOUSEKEEPING_MIND_MAP_NODES.find((n) => n.id === selectedNodeId) ??
    HOUSEKEEPING_MIND_MAP_NODES[0];

  const renderNodeButton = (node: MindMapNodeItem) => {
    const isActive = node.id === activeNode.id;
    return (
      <button
        key={node.id}
        type="button"
        data-testid={`mindmap-node-${node.id}`}
        aria-pressed={isActive}
        onClick={() => onSelectNode(node)}
        className={`relative z-10 w-full rounded-2xl border p-3.5 text-left transition-colors ${
          isActive
            ? 'border-teal-300/75 bg-teal-400/12 text-white shadow-[0_12px_32px_-14px_rgba(45,212,191,0.45)]'
            : 'border-white/10 bg-[#060B12]/90 text-slate-200 hover:border-white/25 hover:bg-[#0B131F]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-teal-300">{node.slidesRef}</span>
          <span className="text-xs font-medium text-[#F5DFB5]">{node.kpiImpact}</span>
        </div>
        <p className="mt-1 text-sm font-semibold text-white">{node.title}</p>
        {showArabic && (
          <div dir="rtl" className="mt-1 space-y-0.5 text-right">
            <p className="text-xs font-semibold text-[#F5DFB5]">{node.titleAr}</p>
            <p className="text-[11px] text-teal-200/85">{node.kpiImpactAr}</p>
          </div>
        )}
      </button>
    );
  };

  return (
    <div
      data-testid="performance-mind-map"
      className="space-y-5 rounded-2xl border border-white/[0.08] bg-[#0A1320]/90 p-5 sm:p-6"
    >
      {/* Mind Map Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-semibold text-teal-300">
            <GitBranch className="h-4 w-4" aria-hidden="true" />
            <span>Research Title &amp; Operations Mind Map</span>
          </div>
          {showArabic && (
            <p dir="rtl" className="mt-1 text-left text-xs text-[#F5DFB5] sm:text-sm">
              الخريطة الذهنية: كيف ترتبط فروع عنوان البحث (عمليات الإشراف الداخلي) بمؤشرات الأداء وكيف نصلح أي خلل
            </p>
          )}
        </div>
        <span className="text-xs font-medium text-slate-400">
          {showArabic ? 'اضغط على أي فرع في الخريطة للشرح' : 'Click any branch to inspect'}
        </span>
      </div>

      {/* Interactive Radial Constellation (Desktop 3-Column With SVG Connectors · Mobile Clean Stacked) */}
      <div className="relative grid grid-cols-1 items-center gap-4 lg:grid-cols-12 lg:gap-6">
        {/* Desktop SVG Connector Lines Layer */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 380"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
        >
          {/* Left 3 branches curving from center hub (500, 190) to left column right edge (330, y) */}
          {[
            { id: 'public-trolley', y: 62 },
            { id: 'sanitization-wet', y: 190 },
            { id: 'suite-laundry', y: 318 },
          ].map((b) => {
            const active = activeNode.id === b.id;
            return (
              <path
                key={`svg-left-${b.id}`}
                d={`M 412 190 C 370 190, 365 ${b.y}, 322 ${b.y}`}
                fill="none"
                stroke={active ? '#7DD8CD' : 'rgba(255,255,255,0.16)'}
                strokeWidth={active ? 2.4 : 1.4}
                strokeDasharray={active ? undefined : '5 5'}
              />
            );
          })}

          {/* Right 3 branches curving from center hub (588, 190) to right column left edge (678, y) */}
          {[
            { id: 'qa-audit', y: 62 },
            { id: 'shift-handover', y: 190 },
            { id: 'guest-eco', y: 318 },
          ].map((b) => {
            const active = activeNode.id === b.id;
            return (
              <path
                key={`svg-right-${b.id}`}
                d={`M 588 190 C 630 190, 635 ${b.y}, 678 ${b.y}`}
                fill="none"
                stroke={active ? '#EADCC3' : 'rgba(255,255,255,0.16)'}
                strokeWidth={active ? 2.4 : 1.4}
                strokeDasharray={active ? undefined : '5 5'}
              />
            );
          })}
        </svg>

        {/* Left Operational Branches */}
        <div className="space-y-3 lg:col-span-4">{leftNodes.map(renderNodeButton)}</div>

        {/* Center Research Title Hub */}
        <div className="relative z-10 flex flex-col items-center justify-center rounded-2xl border border-[#EADCC3]/35 bg-[#0D1827] p-5 text-center shadow-[0_0_32px_-14px_rgba(234,220,195,0.22)] lg:col-span-4">
          <span className="text-xs font-semibold text-[#EADCC3]">
            Core Research Title · عنوان البحث
          </span>
          <h4 className="font-display mt-2 text-2xl font-bold text-white">
            Housekeeping Operations
          </h4>
          {showArabic && (
            <p dir="rtl" className="mt-1 text-sm font-bold text-teal-200">
              عمليات الإشراف الداخلي في إدارة الضيافة
            </p>
          )}
          <div
            aria-hidden="true"
            className="my-3 h-px w-24 bg-gradient-to-r from-transparent via-teal-300/50 to-transparent"
          />
          <p className="text-xs font-medium leading-relaxed text-slate-300">
            {RESEARCH_TITLE_LINK.subtitleEn}
          </p>
          {showArabic && (
            <p dir="rtl" className="mt-2 text-xs font-medium leading-relaxed text-[#EADCC3]/95">
              {RESEARCH_TITLE_LINK.subtitleAr}
            </p>
          )}
        </div>

        {/* Right Operational & Control Branches */}
        <div className="space-y-3 lg:col-span-4">{rightNodes.map(renderNodeButton)}</div>
      </div>

      {/* Selected Mind Map Branch Explanation + Usage + Problem Fix */}
      <div
        data-testid="mindmap-detail-panel"
        className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#09121D] p-4 sm:p-5 lg:grid-cols-3"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5DFB5]">
            <Link2 className="h-3.5 w-3.5 text-teal-300" aria-hidden="true" />
            <span>Relation to Research Title · علاقته بالبحث</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-200">{activeNode.researchLinkEn}</p>
          {showArabic && (
            <p dir="rtl" className="text-xs leading-relaxed text-teal-200/90">
              {activeNode.researchLinkAr}
            </p>
          )}
        </div>

        <div className="space-y-1.5 border-t border-white/[0.08] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-300">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>How to Use Metric · كيفية الاستخدام</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-200">{activeNode.howToUseEn}</p>
          {showArabic && (
            <p dir="rtl" className="text-xs leading-relaxed text-[#F5DFB5]">
              {activeNode.howToUseAr}
            </p>
          )}
        </div>

        <div className="space-y-2 border-t border-white/[0.08] pt-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-200">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            <span>If Problem Occurs · عند حدوث مشكلة</span>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">{activeNode.problemSignalEn}</p>
          {showArabic && (
            <p dir="rtl" className="text-xs leading-relaxed text-rose-200/90">
              {activeNode.problemSignalAr}
            </p>
          )}
          <p className="text-xs font-medium text-teal-200">{activeNode.fixActionEn}</p>
          {showArabic && (
            <p dir="rtl" className="text-xs font-medium text-[#F5DFB5]">
              {activeNode.fixActionAr}
            </p>
          )}
          {onInspectKpi && (
            <button
              type="button"
              onClick={() => onInspectKpi(activeNode.linkedKpiId)}
              className="mt-1 inline-flex items-center gap-1.5 rounded-lg border border-teal-300/35 bg-teal-400/15 px-3 py-1.5 text-xs font-semibold text-teal-200 transition-colors hover:bg-teal-400/25"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {showArabic ? 'فتح خطوات إصلاح المؤشر المرتبط' : 'Open Linked KPI Fix Guide'}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
