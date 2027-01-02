import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const iconButtonVariants = cva(
  [
    'relative inline-flex shrink-0 items-center justify-center',
    'transition-all duration-150 select-none cursor-pointer outline-none',
    'disabled:pointer-events-none disabled:opacity-45',
    '[&_svg]:shrink-0 [&_svg]:pointer-events-none'
  ],
  {
    variants: {
      variant: {
        outline: [
          'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)]',
          'shadow-[var(--nftr-effect-button-secondary-tactile)]',
          'hover:bg-[var(--nftr-surface-subtle)] hover:border-[#A1A1AA] dark:hover:border-[#525262]',
          'focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]'
        ],
        primary: [
          'bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]',
          'shadow-[var(--nftr-effect-button-primary-tactile)]',
          'hover:bg-[var(--nftr-brand-primary-hover)]',
          'focus-visible:shadow-[var(--nftr-effect-button-primary-focus)]'
        ],
        ghost: [
          'bg-transparent text-[var(--nftr-text-secondary)]',
          'hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]',
          'focus-visible:border focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]'
        ]
      },
      size: {
        sm: 'h-8 w-8 rounded-[6px]',
        md: 'h-9 w-9 rounded-[8px]',
        lg: 'h-10 w-10 rounded-[8px]'
      }
    },
    defaultVariants: {
      variant: 'outline',
      size: 'md'
    }
  }
);

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof iconButtonVariants> {
  density?: 'tight' | 'normal' | 'relaxed';
  showBadge?: boolean;
  forceFocus?: boolean;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, variant = 'outline', size = 'md', density = 'relaxed', showBadge = false, forceFocus = false, children, ...props }, ref) => {
    const focusOverride = forceFocus
      ? variant === 'primary'
        ? 'shadow-[var(--nftr-effect-button-primary-focus)]'
        : 'border-[var(--nftr-border-focus)] shadow-[var(--nftr-effect-macos-focus-ring)]'
      : undefined;

    return (
      <button
        ref={ref}
        type={props.type ?? 'button'}
        data-nftr-component="icon-button"
        data-density={density}
        className={cn(iconButtonVariants({ variant, size }), focusOverride, className)}
        {...props}
      >
        {children}
        {showBadge && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 right-1.5 h-2 w-2 rounded-full border border-[var(--nftr-surface-canvas)] bg-[var(--nftr-status-critical)]"
          />
        )}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

export { iconButtonVariants };
