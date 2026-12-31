import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const avatarVariants = cva(
  'relative inline-flex shrink-0 items-center justify-center rounded-full border border-[var(--nftr-border-avatar)] font-medium select-none',
  {
    variants: {
      size: {
        xs: 'h-6 w-6 text-[10px]',
        sm: 'h-8 w-8 text-[11px]',
        md: 'h-10 w-10 text-[13px]',
        lg: 'h-12 w-12 text-[15px]',
        xl: 'h-16 w-16 text-[18px]'
      },
      tone: {
        neutral: 'bg-[var(--nftr-surface-control)] text-[var(--nftr-text-strong)]',
        purple: 'bg-[var(--nftr-primitives-color-purple-light-2)] text-[var(--nftr-primitives-color-token-ink-purple)] dark:bg-[var(--nftr-brand-primary)]/20 dark:text-[var(--nftr-brand-accent)]',
        blue: 'bg-[var(--nftr-primitives-color-blue-light-2)] text-[var(--nftr-primitives-color-token-ink-blue)] dark:bg-[var(--nftr-action-primary)]/20 dark:text-[var(--nftr-action-primary)]',
        green: 'bg-[var(--nftr-primitives-color-green-light-2)] text-[var(--nftr-primitives-color-token-ink-green)] dark:bg-[var(--nftr-status-positive)]/20 dark:text-[var(--nftr-status-positive)]'
      }
    },
    defaultVariants: {
      size: 'md',
      tone: 'neutral'
    }
  }
);

export interface AvatarProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  alt?: string;
  initials?: string;
  showOnlineDot?: boolean;
  showAddBadge?: boolean;
}

export function Avatar({
  className,
  size = 'md',
  tone = 'neutral',
  src,
  alt = '',
  initials = 'NF',
  showOnlineDot = false,
  showAddBadge = false,
  ...props
}: AvatarProps) {
  return (
    <span
      data-nftr-component="avatar"
      className={cn(avatarVariants({ size, tone }), className)}
      {...props}
    >
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="h-full w-full rounded-full object-cover"
        />
      ) : (
        <span>{initials}</span>
      )}

      {showOnlineDot && (
        <span
          aria-label="Online"
          className="absolute right-0 bottom-0 h-2.5 w-2.5 rounded-full border-2 border-[var(--nftr-surface-canvas)] bg-[var(--nftr-status-positive)]"
        />
      )}

      {showAddBadge && (
        <span
          aria-hidden="true"
          className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[var(--nftr-surface-canvas)] bg-[var(--nftr-brand-primary)] text-[10px] font-semibold leading-none text-[var(--nftr-text-inverse)]"
        >
          +
        </span>
      )}
    </span>
  );
}
