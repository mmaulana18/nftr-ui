import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InfoMemberTileProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: 'member-tile' | 'key-value-row';
  title: string;
  subtitle?: string;
  value?: string;
  initials?: string;
  density?: 'tight' | 'normal' | 'relaxed';
}

export function InfoMemberTile({
  type = 'member-tile',
  title,
  subtitle,
  value,
  initials = 'NF',
  density = 'relaxed',
  className,
  ...props
}: InfoMemberTileProps) {
  const pad = density === 'tight' ? 'px-3 py-2' : density === 'normal' ? 'px-4 py-2.5' : 'px-4 py-3.5';

  if (type === 'key-value-row') {
    return (
      <div
        data-nftr-component="info-member-tile"
        data-density={density}
        className={cn(
          'flex w-full items-center justify-between gap-4 border-b border-[var(--nftr-border-subtle)] last:border-b-0',
          pad,
          className
        )}
        {...props}
      >
        <div className="min-w-0">
          <div className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</div>
          {subtitle && <div className="text-[12px] text-[var(--nftr-text-muted)]">{subtitle}</div>}
        </div>
        {value && (
          <span className="shrink-0 font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
            {value}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      data-nftr-component="info-member-tile"
      data-density={density}
      className={cn(
        'flex w-full items-center justify-between gap-3 rounded-[10px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-elevated)]',
        pad,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--nftr-border-avatar)] bg-[var(--nftr-primitives-color-purple-light-2)] text-[12px] font-semibold text-[var(--nftr-primitives-color-token-ink-purple)]">
          {initials}
        </span>
        <div className="min-w-0">
          <div className="truncate text-[13px] font-semibold text-[var(--nftr-text-strong)]">
            {title}
          </div>
          {subtitle && (
            <div className="truncate text-[12px] text-[var(--nftr-text-muted)]">{subtitle}</div>
          )}
        </div>
      </div>
      {value && (
        <span className="shrink-0 rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--nftr-text-secondary)]">
          {value}
        </span>
      )}
    </div>
  );
}
