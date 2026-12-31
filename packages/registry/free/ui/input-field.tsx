import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputFieldProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  variant?: 'default' | 'search' | 'composer';
  size?: 'md' | 'lg';
  density?: 'tight' | 'normal' | 'relaxed';
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  shortcut?: string;
  error?: boolean;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
  (
    {
      className,
      variant = 'default',
      size = 'md',
      density = 'relaxed',
      leftIcon,
      rightIcon,
      shortcut,
      error = false,
      disabled,
      ...props
    },
    ref
  ) => {
    const heightClass = size === 'lg' ? 'h-10' : 'h-9';
    const padClass = density === 'tight' ? 'px-2.5' : density === 'normal' ? 'px-3' : 'px-3.5';

    return (
      <div
        data-nftr-component="input-field"
        data-density={density}
        className={cn(
          'flex w-full items-center gap-2 rounded-[8px] border bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] transition-all',
          heightClass,
          padClass,
          variant === 'composer' && 'rounded-[12px] shadow-[var(--nftr-effect-shadow-xs)]',
          error
            ? 'border-[var(--nftr-status-critical)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring-destructive)]'
            : 'border-[var(--nftr-border-default)] focus-within:border-[var(--nftr-border-focus)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring)]',
          disabled && 'cursor-not-allowed bg-[var(--nftr-surface-subtle)] opacity-55',
          className
        )}
      >
        {leftIcon && <span className="shrink-0 text-[var(--nftr-text-muted)]">{leftIcon}</span>}
        <input
          ref={ref}
          disabled={disabled}
          className="h-full min-w-0 flex-1 border-0 bg-transparent text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)] disabled:cursor-not-allowed"
          {...props}
        />
        {shortcut && (
          <kbd className="shrink-0 rounded-[4px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--nftr-text-secondary)]">
            {shortcut}
          </kbd>
        )}
        {rightIcon && <span className="shrink-0 text-[var(--nftr-text-muted)]">{rightIcon}</span>}
      </div>
    );
  }
);

InputField.displayName = 'InputField';
