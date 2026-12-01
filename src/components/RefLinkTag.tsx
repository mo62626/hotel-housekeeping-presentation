interface RefLinkTagProps {
  refNumber: number;
  onJumpToReference: (refNumber: number) => void;
}

/**
 * Discreet bidirectional citation link "(Ref X)" that jumps directly to the
 * References slide and illuminates the linked source card.
 */
export function RefLinkTag({ refNumber, onJumpToReference }: RefLinkTagProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onJumpToReference(refNumber);
      }}
      title={`Jump to Reference ${refNumber} / الانتقال إلى المرجع ${refNumber}`}
      className="font-outfit ml-1.5 inline-flex items-center rounded border border-emerald-600/20 bg-emerald-500/5 px-1.5 py-0.5 text-[9.5px] font-bold text-slate-600/80 opacity-80 transition-all hover:border-[#39FF14]/60 hover:bg-emerald-500/15 hover:text-emerald-700 hover:opacity-100 focus-visible:outline-2 focus-visible:outline-[#39FF14] dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300/80 dark:hover:text-[#39FF14]"
    >
      Ref {refNumber} · مرجع {refNumber}
    </button>
  );
}
