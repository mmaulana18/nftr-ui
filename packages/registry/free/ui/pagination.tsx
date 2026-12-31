'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface PaginationProps {
  page?: number;
  defaultPage?: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Pagination({
  page: controlledPage,
  defaultPage = 1,
  totalPages,
  onPageChange,
  density = 'relaxed',
  className
}: PaginationProps) {
  const [internal, setInternal] = React.useState(defaultPage);
  const current = Math.min(totalPages, Math.max(1, controlledPage ?? internal));

  const go = (next: number) => {
    const clamped = Math.min(totalPages, Math.max(1, next));
    if (controlledPage === undefined) setInternal(clamped);
    onPageChange?.(clamped);
  };

  const pages: (number | 'ellipsis')[] = React.useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (current <= 3) return [1, 2, 3, 'ellipsis', totalPages];
    if (current >= totalPages - 2) return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages];
    return [1, 'ellipsis', current, 'ellipsis', totalPages];
  }, [current, totalPages]);

  const btnBase =
    'inline-flex h-8 cursor-pointer items-center justify-center rounded-[7px] border text-[13px] font-medium transition-all disabled:pointer-events-none disabled:opacity-45';

  return (
    <nav
      aria-label="Pagination"
      data-nftr-component="pagination"
      data-density={density}
      className={cn(
        'flex w-full flex-wrap items-center justify-between gap-4 border-t border-[var(--nftr-border-subtle)] pt-3',
        className
      )}
    >
      <span className="text-[13px] text-[var(--nftr-text-secondary)]">
        Page <strong className="font-medium text-[var(--nftr-text-strong)]">{current}</strong> of{' '}
        <strong className="font-medium text-[var(--nftr-text-strong)]">{totalPages}</strong>
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={current <= 1}
          onClick={() => go(current - 1)}
          className={cn(
            btnBase,
            'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3 text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] hover:bg-[var(--nftr-surface-subtle)]'
          )}
        >
          Previous
        </button>

        {pages.map((p, idx) =>
          p === 'ellipsis' ? (
            <span
              key={`e-${idx}`}
              className="inline-flex h-8 w-8 items-center justify-center text-[13px] text-[var(--nftr-text-muted)]"
            >
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={p === current ? 'page' : undefined}
              onClick={() => go(p)}
              className={cn(
                btnBase,
                'w-8 font-mono text-[12px]',
                p === current
                  ? 'border-[var(--nftr-brand-primary)] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]'
                  : 'border-transparent bg-transparent text-[var(--nftr-text-secondary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]'
              )}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          disabled={current >= totalPages}
          onClick={() => go(current + 1)}
          className={cn(
            btnBase,
            'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3 text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] hover:bg-[var(--nftr-surface-subtle)]'
          )}
        >
          Next
        </button>
      </div>
    </nav>
  );
}
