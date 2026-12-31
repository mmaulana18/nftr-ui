import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SeparatorProps extends React.HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical' | 'with-label';
  label?: string;
}

export function Separator({
  className,
  orientation = 'horizontal',
  label,
  ...props
}: SeparatorProps) {
  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        data-nftr-component="separator"
        className={cn('inline-block h-6 w-px shrink-0 bg-[var(--nftr-border-default)]', className)}
        {...props}
      />
    );
  }

  if (orientation === 'with-label' || label) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        data-nftr-component="separator"
        className={cn('flex w-full items-center gap-3', className)}
        {...props}
      >
        <span className="h-px flex-1 bg-[var(--nftr-border-default)]" />
        <span className="text-[12px] font-medium leading-4 text-[var(--nftr-text-muted)]">
          {label ?? 'OR'}
        </span>
        <span className="h-px flex-1 bg-[var(--nftr-border-default)]" />
      </div>
    );
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      data-nftr-component="separator"
      className={cn('h-px w-full bg-[var(--nftr-border-default)]', className)}
      {...props}
    />
  );
}
