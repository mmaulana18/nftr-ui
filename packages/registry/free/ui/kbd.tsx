import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const kbdVariants = cva(
  'inline-flex h-5 min-w-[20px] items-center justify-center rounded-[4px] px-1.5 font-mono text-[11px] font-medium leading-none select-none',
  {
    variants: {
      tone: {
        subtle:
          'border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] text-[var(--nftr-text-secondary)]',
        outline:
          'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-shadow-xs)]',
        dark:
          'border border-transparent bg-[var(--nftr-text-strong)] text-[var(--nftr-surface-canvas)]'
      }
    },
    defaultVariants: {
      tone: 'outline'
    }
  }
);

export interface KbdProps
  extends React.HTMLAttributes<HTMLElement>,
    VariantProps<typeof kbdVariants> {}

export function Kbd({ className, tone, children, ...props }: KbdProps) {
  return (
    <kbd data-nftr-component="kbd" className={cn(kbdVariants({ tone }), className)} {...props}>
      {children}
    </kbd>
  );
}
