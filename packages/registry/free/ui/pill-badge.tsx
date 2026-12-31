import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const pillBadgeVariants = cva(
  'inline-flex items-center gap-1.5 font-medium whitespace-nowrap select-none transition-colors',
  {
    variants: {
      shape: {
        outline: 'rounded-full border bg-[var(--nftr-surface-elevated)]',
        pill: 'rounded-full border border-transparent',
        rounded: 'rounded-[6px] border border-transparent'
      },
      tone: {
        neutral: 'border-[var(--nftr-border-default)] text-[var(--nftr-text-secondary)]',
        purple: 'border-[var(--nftr-border-default)] text-[var(--nftr-text-strong)]',
        green: 'border-[var(--nftr-border-default)] text-[var(--nftr-text-strong)]',
        blue: 'border-[var(--nftr-border-default)] text-[var(--nftr-text-strong)]',
        yellow: 'border-[var(--nftr-border-default)] text-[var(--nftr-text-strong)]',
        red: 'border-[var(--nftr-border-default)] text-[var(--nftr-text-strong)]'
      },
      density: {
        normal: 'h-6 px-2.5 text-[12px] leading-[16px]',
        relaxed: 'h-6 px-3 text-[12px] leading-[16px]'
      }
    },
    defaultVariants: {
      shape: 'outline',
      tone: 'neutral',
      density: 'relaxed'
    }
  }
);

const dotColors: Record<NonNullable<VariantProps<typeof pillBadgeVariants>['tone']>, string> = {
  neutral: 'bg-[var(--nftr-text-muted)]',
  purple: 'bg-[var(--nftr-brand-primary)]',
  green: 'bg-[var(--nftr-status-positive)]',
  blue: 'bg-[var(--nftr-action-primary)]',
  yellow: 'bg-[var(--nftr-status-warning)]',
  red: 'bg-[var(--nftr-status-critical)]'
};

export interface PillBadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof pillBadgeVariants> {
  showDot?: boolean;
}

export function PillBadge({
  className,
  shape,
  tone = 'neutral',
  density,
  showDot = true,
  children,
  ...props
}: PillBadgeProps) {
  return (
    <span
      data-nftr-component="pill-badge"
      className={cn(pillBadgeVariants({ shape, tone, density }), className)}
      {...props}
    >
      {showDot && <span className={cn('h-1.5 w-1.5 rounded-full shrink-0', dotColors[tone ?? 'neutral'])} />}
      {children}
    </span>
  );
}
