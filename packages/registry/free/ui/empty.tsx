import * as React from 'react';
import { cn } from '@/lib/utils';

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description: string;
  icon?: React.ReactNode;
  size?: 'default' | 'compact';
  density?: 'tight' | 'normal' | 'relaxed';
  actions?: React.ReactNode;
}

export function EmptyState({
  title,
  description,
  icon,
  size = 'default',
  density = 'relaxed',
  actions,
  className,
  ...props
}: EmptyStateProps) {
  const pad = size === 'compact' ? 'px-6 py-8' : density === 'tight' ? 'px-6 py-10' : 'px-8 py-14';

  return (
    <div
      data-nftr-component="empty"
      data-density={density}
      className={cn(
        'flex w-full flex-col items-center justify-center rounded-[12px] border border-dashed border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] text-center',
        pad,
        className
      )}
      {...props}
    >
      {icon && (
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-brand-primary)] shadow-[var(--nftr-effect-shadow-xs)]">
          {icon}
        </div>
      )}
      <h3 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">{title}</h3>
      <p className="mt-1.5 max-w-[380px] text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
        {description}
      </p>
      {actions && <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">{actions}</div>}
    </div>
  );
}
