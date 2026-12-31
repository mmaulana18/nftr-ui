'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TooltipProps {
  label: string;
  shortcut?: string;
  tone?: 'dark' | 'light';
  side?: 'top' | 'bottom';
  density?: 'tight' | 'normal' | 'relaxed';
  children: React.ReactNode;
  className?: string;
}

export function Tooltip({
  label,
  shortcut,
  tone = 'dark',
  side = 'top',
  density = 'relaxed',
  children,
  className
}: TooltipProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <span
      data-nftr-component="tooltip"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className={cn('relative inline-flex', className)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={cn(
            'pointer-events-none absolute left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-[7px] text-[12px] font-medium shadow-[var(--nftr-effect-shadow-md)]',
            density === 'tight' ? 'px-2 py-1' : 'px-2.5 py-1.5',
            side === 'top' ? 'bottom-full mb-2' : 'top-full mt-2',
            tone === 'dark'
              ? 'bg-[var(--nftr-text-strong)] text-[var(--nftr-surface-canvas)]'
              : 'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)]'
          )}
        >
          <span>{label}</span>
          {shortcut && (
            <kbd
              className={cn(
                'rounded-[4px] px-1 py-0.5 font-mono text-[10px] leading-none',
                tone === 'dark'
                  ? 'bg-[var(--nftr-primitives-color-alpha-white-22)] text-[var(--nftr-surface-canvas)]'
                  : 'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] text-[var(--nftr-text-secondary)]'
              )}
            >
              {shortcut}
            </kbd>
          )}
        </span>
      )}
    </span>
  );
}
