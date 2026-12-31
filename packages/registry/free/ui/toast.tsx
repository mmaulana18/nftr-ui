import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  message?: string;
  tone?: 'neutral' | 'positive' | 'warning' | 'critical' | 'glass';
  actionLabel?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  density?: 'tight' | 'normal' | 'relaxed';
}

const DOT_TONES: Record<NonNullable<ToastProps['tone']>, string> = {
  neutral: 'bg-[var(--nftr-text-muted)]',
  positive: 'bg-[var(--nftr-status-positive)]',
  warning: 'bg-[var(--nftr-status-warning)]',
  critical: 'bg-[var(--nftr-status-critical)]',
  glass: 'bg-[var(--nftr-brand-primary)]'
};

export function Toast({
  title,
  message,
  tone = 'neutral',
  actionLabel,
  onAction,
  onDismiss,
  density = 'relaxed',
  className,
  ...props
}: ToastProps) {
  const pad = density === 'tight' ? 'px-3.5 py-2.5' : density === 'normal' ? 'px-4 py-3' : 'px-4 py-3.5';

  return (
    <div
      role="status"
      data-nftr-component="toast"
      data-tone={tone}
      data-density={density}
      className={cn(
        'flex w-full max-w-[380px] items-start justify-between gap-3 rounded-[12px]',
        tone === 'glass' ? 'nftr-surface-glass' : 'nftr-surface-elevated',
        pad,
        className
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span className={cn('mt-1.5 h-2 w-2 shrink-0 rounded-full', DOT_TONES[tone])} />
        <div className="min-w-0">
          <div className="text-[13px] font-semibold text-[var(--nftr-text-strong)]">{title}</div>
          {message && (
            <div className="mt-0.5 text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
              {message}
            </div>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {actionLabel && (
          <button
            type="button"
            onClick={onAction}
            className="h-7 cursor-pointer rounded-[6px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] px-2.5 text-[12px] font-medium text-[var(--nftr-text-strong)] hover:bg-[var(--nftr-surface-control)]"
          >
            {actionLabel}
          </button>
        )}
        {onDismiss && (
          <button
            type="button"
            aria-label="Dismiss toast"
            onClick={onDismiss}
            className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-[6px] text-[var(--nftr-text-muted)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]"
          >
            <svg width="13" height="13" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="var(--nftr-icon-stroke, 1.5)" strokeLinecap="round">
              <path d="M5 5 L15 15 M15 5 L5 15" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
