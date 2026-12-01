import { useState } from 'react';
import { RotateCw, X } from 'lucide-react';

/**
 * Shown only on small portrait mobile screens to suggest horizontal viewing
 * without blocking mobile scrolling.
 */
export function MobileRotatePrompt() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="no-print mb-3 flex items-center justify-between gap-2 rounded-xl border border-amber-500/35 bg-amber-50/90 px-3 py-2 text-[11px] font-semibold text-amber-900 sm:hidden dark:border-amber-400/35 dark:bg-amber-950/40 dark:text-amber-200">
      <div className="flex items-center gap-2">
        <RotateCw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>Rotate horizontally for full-stage slides · يُفضل تدوير الهاتف أفقياً</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss rotate suggestion"
        className="shrink-0 rounded p-0.5 hover:bg-amber-500/20"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
