'use client';

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const toggleVariants = cva(
  [
    'inline-flex items-center justify-center gap-2 rounded-[7px] text-[13px] font-medium leading-4',
    'transition-all duration-150 select-none cursor-pointer outline-none',
    'disabled:pointer-events-none disabled:opacity-45',
    'focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
    '[&_svg]:shrink-0 [&_svg]:pointer-events-none'
  ],
  {
    variants: {
      variant: {
        default:
          'border border-transparent bg-transparent text-[var(--nftr-text-secondary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)] data-[state=on]:bg-[var(--nftr-surface-control)] data-[state=on]:text-[var(--nftr-text-strong)]',
        outline:
          'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-secondary)] shadow-[var(--nftr-effect-button-secondary-tactile)] hover:bg-[var(--nftr-surface-subtle)] hover:text-[var(--nftr-text-strong)] data-[state=on]:border-[var(--nftr-brand-primary)] data-[state=on]:bg-[var(--nftr-primitives-color-purple-light-2)] data-[state=on]:text-[var(--nftr-brand-primary)] dark:data-[state=on]:bg-[var(--nftr-brand-primary)]/20'
      },
      density: {
        tight: 'h-7 px-2',
        normal: 'h-8 px-2.5',
        relaxed: 'h-9 px-3.5'
      }
    },
    defaultVariants: {
      variant: 'outline',
      density: 'relaxed'
    }
  }
);

export interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'>,
    VariantProps<typeof toggleVariants> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      className,
      variant,
      density,
      pressed: controlledPressed,
      defaultPressed = false,
      onPressedChange,
      onClick,
      ...props
    },
    ref
  ) => {
    const [internalPressed, setInternalPressed] = React.useState(defaultPressed);
    const isPressed = controlledPressed ?? internalPressed;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const next = !isPressed;
      if (controlledPressed === undefined) setInternalPressed(next);
      onPressedChange?.(next);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isPressed}
        data-state={isPressed ? 'on' : 'off'}
        data-nftr-component="toggle"
        data-density={density ?? undefined}
        onClick={handleClick}
        className={cn(toggleVariants({ variant, density }), className)}
        {...props}
      />
    );
  }
);

Toggle.displayName = 'Toggle';

export { toggleVariants };
