import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function ArcText({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn('arc-text', className)}>{children}<svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true"><path d="M3 17 Q145 -5 297 13" pathLength="1" /></svg></span>;
}