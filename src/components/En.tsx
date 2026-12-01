import type { ReactNode } from 'react';

interface EnProps {
  children: ReactNode;
  className?: string;
}

/**
 * BiDi-safe numeric & English token wrapper using Outfit tabular numerals.
 */
export function En({ children, className = '' }: EnProps) {
  return (
    <span
      dir="ltr"
      className={`font-outfit inline-block px-1 font-bold tabular-nums tracking-normal ${className}`}
    >
      {children}
    </span>
  );
}
