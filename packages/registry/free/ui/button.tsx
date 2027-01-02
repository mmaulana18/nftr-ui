import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const nftrButtonVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium',
    'transition-all duration-150 select-none cursor-pointer',
    'disabled:pointer-events-none disabled:opacity-45',
    'outline-none [&_svg]:shrink-0 [&_svg]:pointer-events-none'
  ],
  {
    variants: {
      variant: {
        primary: [
          'bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]',
          'shadow-[var(--nftr-effect-button-primary-tactile)]',
          'hover:bg-[var(--nftr-brand-primary-hover)]',
          'focus-visible:shadow-[var(--nftr-effect-button-primary-focus)]'
        ],
        secondary: [
          'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)]',
          'border border-[var(--nftr-border-default)]',
          'shadow-[var(--nftr-effect-button-secondary-tactile)]',
          'hover:bg-[var(--nftr-surface-subtle)] hover:border-[#A1A1AA] dark:hover:border-[#525262]',
          'focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]'
        ],
        subtle: [
          'bg-[var(--nftr-surface-control)] text-[var(--nftr-text-strong)]',
          'hover:bg-[var(--nftr-surface-control-hover)]',
          'focus-visible:border focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]'
        ],
        ghost: [
          'bg-transparent text-[var(--nftr-text-secondary)]',
          'hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]',
          'focus-visible:border focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]'
        ],
        destructive: [
          'bg-[var(--nftr-status-critical)] text-[var(--nftr-text-inverse)]',
          'shadow-[var(--nftr-effect-button-secondary-tactile)]',
          'hover:opacity-90',
          'focus-visible:shadow-[var(--nftr-effect-macos-focus-ring-destructive)]'
        ]
      },
      size: {
        sm: 'h-8 rounded-[7px] text-[13px] leading-[16px]',
        md: 'h-9 rounded-[8px] text-[14px] leading-[20px]',
        lg: 'h-10 rounded-[10px] text-[14px] leading-[20px]'
      },
      density: {
        tight: 'px-3',
        normal: 'px-4',
        relaxed: 'px-5'
      }
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
      density: 'relaxed'
    }
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof nftrButtonVariants> {
  /** Force visual focus ring state (useful for docs previews) */
  forceFocus?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, density, forceFocus, ...props }, ref) => {
    const focusOverride = forceFocus
      ? variant === 'primary' || !variant
        ? 'shadow-[var(--nftr-effect-button-primary-focus)]'
        : 'border-[var(--nftr-border-focus)] shadow-[var(--nftr-effect-macos-focus-ring)]'
      : undefined;

    return (
      <button
        ref={ref}
        data-nftr-component="button"
        data-density={density ?? undefined}
        className={cn(nftrButtonVariants({ variant, size, density }), focusOverride, className)}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export { nftrButtonVariants };
