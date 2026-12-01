import type { ReactNode } from 'react';

interface RotatingFrameProps {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}

/**
 * Animated rotating conic-gradient neon frame wrapping cover and slide stages.
 */
export function RotatingFrame({
  children,
  className = '',
  innerClassName = '',
}: RotatingFrameProps) {
  return (
    <div className={`rotating-conic-frame ${className}`}>
      <div
        className={`rotating-conic-inner bg-white/95 dark:bg-[#0F1625] text-slate-900 dark:text-slate-100 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}
