'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CollapsibleProps {
  heading: string;
  badge?: string;
  defaultOpen?: boolean;
  density?: 'tight' | 'normal' | 'relaxed';
  children: React.ReactNode;
  className?: string;
}

export function Collapsible({
  heading,
  badge,
  defaultOpen = true,
  density = 'relaxed',
  children,
  className
}: CollapsibleProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  const pad = density === 'tight' ? 'px-3.5 py-2.5' : 'px-4 py-3';

  return (
    <div
      data-nftr-component="collapsible"
      data-state={open ? 'open' : 'closed'}
      data-density={density}
      className={cn(
        'overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]',
        className
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between gap-3 bg-[var(--nftr-surface-flat)] text-left text-[13px] font-medium text-[var(--nftr-text-strong)]',
          pad
        )}
      >
        <span className="inline-flex items-center gap-2">
          <span>{heading}</span>
          {badge && (
            <span className="rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--nftr-text-secondary)]">
              {badge}
            </span>
          )}
        </span>
        <svg
          aria-hidden="true"
          width="15"
          height="15"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="var(--nftr-icon-stroke, 1.25)"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn('text-[var(--nftr-text-muted)] transition-transform', open && 'rotate-180')}
        >
          <path d="M5 7.5 L10 12.5 L15 7.5" />
        </svg>
      </button>
      {open && (
        <div className={cn('border-t border-[var(--nftr-border-subtle)]', pad)}>{children}</div>
      )}
    </div>
  );
}
