import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'header-divider' | 'flush-table' | 'flat' | 'elevated' | 'glass';
  density?: 'tight' | 'normal' | 'relaxed';
  title?: string;
  description?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  footerMeta?: string;
}

export function Card({
  variant = 'elevated',
  density = 'relaxed',
  title,
  description,
  action,
  footer,
  footerMeta,
  className,
  children,
  ...props
}: CardProps) {
  const surfaceClass =
    variant === 'flat'
      ? 'nftr-surface-flat'
      : variant === 'glass'
        ? 'nftr-surface-glass'
        : variant === 'default'
          ? 'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]'
          : 'nftr-surface-elevated';

  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const hasHeader = Boolean(title || description || action);
  const showDivider = variant === 'header-divider' || variant === 'flush-table';

  return (
    <div
      data-nftr-component="card"
      data-variant={variant}
      data-density={density}
      className={cn('flex flex-col overflow-hidden rounded-[12px]', surfaceClass, className)}
      {...props}
    >
      {hasHeader && (
        <div
          className={cn(
            'flex items-start justify-between gap-4',
            pad,
            showDivider ? 'border-b border-[var(--nftr-border-subtle)]' : children ? 'pb-0' : ''
          )}
        >
          <div className="flex flex-col gap-1">
            {title && (
              <h3 className="text-[16px] font-semibold leading-5 text-[var(--nftr-text-strong)]">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
                {description}
              </p>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}

      {children && (
        <div className={cn(variant === 'flush-table' ? 'p-0' : pad, hasHeader && !showDivider && 'pt-4')}>
          {children}
        </div>
      )}

      {(footer || footerMeta) && (
        <div
          className={cn(
            'flex items-center justify-between gap-3 border-t border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)]/60 text-[12px] text-[var(--nftr-text-muted)]',
            density === 'tight' ? 'px-4 py-2.5' : density === 'normal' ? 'px-5 py-3' : 'px-6 py-3.5'
          )}
        >
          <span>{footerMeta}</span>
          {footer}
        </div>
      )}
    </div>
  );
}
