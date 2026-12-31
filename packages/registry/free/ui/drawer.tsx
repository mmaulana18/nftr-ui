'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  subtitle?: string;
  detent?: 'medium' | 'large';
  density?: 'tight' | 'normal' | 'relaxed';
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

export function Drawer({
  open,
  onOpenChange,
  title,
  subtitle,
  detent = 'medium',
  density = 'relaxed',
  footer,
  children,
  className
}: DrawerProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onOpenChange(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onOpenChange]);

  if (!open) return null;

  const pad = density === 'tight' ? 'px-4 py-3' : density === 'normal' ? 'px-5 py-4' : 'px-6 py-5';

  return (
    <div role="dialog" aria-modal="true" aria-label={title} data-nftr-component="drawer" className="fixed inset-0 z-50 flex items-end justify-center">
      <div aria-hidden="true" onClick={() => onOpenChange(false)} className="fixed inset-0 bg-[var(--nftr-surface-scrim)] backdrop-blur-[2px]" />
      <div
        className={cn(
          'relative z-10 flex w-full max-w-[640px] flex-col rounded-t-[16px] border border-b-0 border-[var(--nftr-border-dialog)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-shadow-xl)]',
          detent === 'large' ? 'min-h-[60vh]' : 'min-h-[34vh]',
          className
        )}
      >
        <div className="flex justify-center pt-2.5 pb-1">
          <span className="h-1 w-10 rounded-full bg-[var(--nftr-border-default)]" />
        </div>
        <div className={cn('flex items-start justify-between gap-4 border-b border-[var(--nftr-border-subtle)]', pad)}>
          <div>
            <h3 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">{title}</h3>
            {subtitle && <p className="mt-0.5 text-[13px] text-[var(--nftr-text-secondary)]">{subtitle}</p>}
          </div>
          <button
            type="button"
            aria-label="Close drawer"
            onClick={() => onOpenChange(false)}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-[var(--nftr-text-muted)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]"
          >
            <svg width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="var(--nftr-icon-stroke, 1.5)" strokeLinecap="round">
              <path d="M5 5 L15 15 M15 5 L5 15" />
            </svg>
          </button>
        </div>
        <div className={cn('flex-1 overflow-y-auto', pad)}>{children}</div>
        {footer && (
          <div className="flex items-center justify-end gap-2.5 border-t border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-6 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
