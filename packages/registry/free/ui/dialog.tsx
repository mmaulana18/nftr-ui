'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  type?: 'default' | 'destructive' | 'with-form' | 'loading' | 'glass';
  density?: 'tight' | 'normal' | 'relaxed';
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Dialog({
  open,
  onOpenChange,
  title,
  subtitle,
  type = 'default',
  density = 'relaxed',
  footer,
  children,
  className
}: DialogProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-nftr-component="dialog"
      data-density={density}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className="fixed inset-0 bg-[var(--nftr-surface-scrim)] backdrop-blur-[2px]"
      />
      <div
        className={cn(
          'relative z-10 flex w-full max-w-[460px] flex-col overflow-hidden rounded-[14px]',
          type === 'glass'
            ? 'nftr-surface-glass'
            : 'border border-[var(--nftr-border-dialog)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-shadow-xl)]',
          className
        )}
      >
        <div className={cn('flex items-start justify-between gap-4', pad, 'pb-3')}>
          <div className="flex flex-col gap-1">
            <h3
              className={cn(
                'text-[16px] font-semibold leading-5',
                type === 'destructive'
                  ? 'text-[var(--nftr-status-critical)]'
                  : 'text-[var(--nftr-text-strong)]'
              )}
            >
              {title}
            </h3>
            {subtitle && (
              <p className="text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={() => onOpenChange(false)}
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[7px] text-[var(--nftr-text-muted)] transition-colors hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]"
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="var(--nftr-icon-stroke, 1.5)" strokeLinecap="round">
              <path d="M5 5 L15 15 M15 5 L5 15" />
            </svg>
          </button>
        </div>

        {children && <div className={cn(pad, 'pt-2')}>{children}</div>}

        {footer && (
          <div
            className={cn(
              'flex items-center justify-end gap-2.5 border-t border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)]',
              density === 'tight' ? 'px-4 py-3' : 'px-6 py-3.5'
            )}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
