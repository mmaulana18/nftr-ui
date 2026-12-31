import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AlertProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
  date?: string;
  tone?: 'warning' | 'critical';
  layout?: 'inline-banner' | 'alert-card' | 'compact-inline';
  density?: 'tight' | 'normal' | 'relaxed';
  action?: React.ReactNode;
}

export function Alert({
  title,
  description,
  date,
  tone = 'warning',
  layout = 'alert-card',
  density = 'relaxed',
  action,
  className,
  ...props
}: AlertProps) {
  const isCritical = tone === 'critical';
  const iconBg = isCritical
    ? 'bg-[var(--nftr-status-critical-subtle)] text-[var(--nftr-status-critical)]'
    : 'bg-[var(--nftr-status-warning-subtle)] text-[var(--nftr-status-warning)]';

  const pad =
    layout === 'compact-inline'
      ? 'px-3.5 py-2.5'
      : density === 'tight'
        ? 'p-4'
        : density === 'normal'
          ? 'p-5'
          : 'p-6';

  const iconEl = (
    <span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px]', iconBg)}>
      <svg
        width="15"
        height="15"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="var(--nftr-icon-stroke, 1.5)"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="10" cy="10" r="7.5" />
        <path d="M10 6.5 V10.5" />
        <path d="M10 13.5 H10.01" />
      </svg>
    </span>
  );

  if (layout === 'alert-card') {
    return (
      <div
        role="alert"
        data-nftr-component="alert"
        data-tone={tone}
        data-density={density}
        className={cn(
          'nftr-surface-elevated flex flex-col gap-3 rounded-[12px]',
          pad,
          className
        )}
        {...props}
      >
        <div className="flex items-center justify-between gap-2">
          {iconEl}
          {date && <span className="text-[12px] text-[var(--nftr-text-muted)]">{date}</span>}
        </div>
        <div className="flex flex-col gap-1">
          <h4 className="text-[14px] font-semibold leading-5 text-[var(--nftr-text-strong)]">
            {title}
          </h4>
          {description && (
            <p className="text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
              {description}
            </p>
          )}
        </div>
        {action && <div>{action}</div>}
      </div>
    );
  }

  return (
    <div
      role="alert"
      data-nftr-component="alert"
      data-tone={tone}
      data-density={density}
      className={cn(
        'nftr-surface-elevated flex items-center justify-between gap-3 rounded-[10px]',
        pad,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-center gap-3">
        {iconEl}
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-[var(--nftr-text-strong)]">{title}</div>
          {description && (
            <div className="truncate text-[12px] text-[var(--nftr-text-secondary)]">
              {description}
            </div>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {date && <span className="text-[12px] text-[var(--nftr-text-muted)]">{date}</span>}
        {action}
      </div>
    </div>
  );
}
