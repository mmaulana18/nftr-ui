'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface HoverCardProps {
  trigger: React.ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  badge?: string;
  initials?: string;
  type?: 'user-profile' | 'workspace-entity';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function HoverCard({
  trigger,
  title,
  subtitle,
  description,
  badge,
  initials = 'NF',
  type = 'user-profile',
  density = 'relaxed',
  className
}: HoverCardProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <div
      data-nftr-component="hover-card"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className={cn('relative inline-block', className)}
    >
      <div className="inline-flex">{trigger}</div>

      {open && (
        <div
          className={cn(
            'nftr-surface-elevated absolute top-full left-1/2 z-40 mt-2 w-[300px] -translate-x-1/2 rounded-[12px] shadow-[var(--nftr-effect-shadow-lg)]',
            density === 'tight' ? 'p-3.5' : 'p-4'
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  'flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--nftr-border-avatar)] bg-[var(--nftr-primitives-color-purple-light-2)] text-[12px] font-semibold text-[var(--nftr-primitives-color-token-ink-purple)]',
                  type === 'user-profile' ? 'rounded-full' : 'rounded-[8px]'
                )}
              >
                {initials}
              </span>
              <div>
                <div className="text-[13px] font-semibold text-[var(--nftr-text-strong)]">{title}</div>
                {subtitle && <div className="text-[12px] text-[var(--nftr-text-muted)]">{subtitle}</div>}
              </div>
            </div>
            {badge && (
              <span className="rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-2 py-0.5 text-[11px] font-medium text-[var(--nftr-text-secondary)]">
                {badge}
              </span>
            )}
          </div>
          <p className="mt-2.5 text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}
