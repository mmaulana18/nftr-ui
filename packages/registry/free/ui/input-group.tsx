import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputGroupProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  actionLabel?: string;
  onActionClick?: () => void;
  density?: 'tight' | 'normal' | 'relaxed';
}

export const InputGroup = React.forwardRef<HTMLInputElement, InputGroupProps>(
  (
    {
      className,
      prefix,
      suffix,
      actionLabel,
      onActionClick,
      density = 'relaxed',
      disabled,
      ...props
    },
    ref
  ) => {
    const padX = density === 'tight' ? 'px-2.5' : density === 'normal' ? 'px-3' : 'px-3.5';

    return (
      <div
        data-nftr-component="input-group"
        data-density={density}
        className={cn(
          'flex h-9 w-full items-stretch overflow-hidden rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] transition-all',
          'focus-within:border-[var(--nftr-border-focus)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring)]',
          disabled && 'opacity-55',
          className
        )}
      >
        {prefix && (
          <span
            className={cn(
              'inline-flex shrink-0 items-center border-r border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] font-mono text-[12px] text-[var(--nftr-text-muted)]',
              padX
            )}
          >
            {prefix}
          </span>
        )}
        <input
          ref={ref}
          disabled={disabled}
          className={cn(
            'min-w-0 flex-1 border-0 bg-transparent text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]',
            padX
          )}
          {...props}
        />
        {suffix && (
          <span
            className={cn(
              'inline-flex shrink-0 items-center border-l border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] font-mono text-[12px] text-[var(--nftr-text-muted)]',
              padX
            )}
          >
            {suffix}
          </span>
        )}
        {actionLabel && (
          <button
            type="button"
            disabled={disabled}
            onClick={onActionClick}
            className={cn(
              'inline-flex shrink-0 cursor-pointer items-center border-l border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] text-[13px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[var(--nftr-surface-control)]',
              padX
            )}
          >
            {actionLabel}
          </button>
        )}
      </div>
    );
  }
);

InputGroup.displayName = 'InputGroup';
