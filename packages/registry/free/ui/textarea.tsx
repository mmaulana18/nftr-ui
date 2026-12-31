'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  errorText?: string;
  showCounter?: boolean;
  size?: 'sm' | 'md' | 'lg';
  density?: 'tight' | 'normal' | 'relaxed';
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      label,
      helperText,
      errorText,
      showCounter = false,
      maxLength,
      size = 'md',
      density = 'relaxed',
      value,
      defaultValue,
      onChange,
      disabled,
      id,
      ...props
    },
    ref
  ) => {
    const [len, setLen] = React.useState(
      typeof value === 'string'
        ? value.length
        : typeof defaultValue === 'string'
          ? defaultValue.length
          : 0
    );

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      setLen(e.target.value.length);
      onChange?.(e);
    };

    const minH = size === 'sm' ? 'min-h-[72px]' : size === 'lg' ? 'min-h-[136px]' : 'min-h-[100px]';
    const pad = density === 'tight' ? 'p-2.5' : density === 'normal' ? 'p-3' : 'p-3.5';
    const hasError = Boolean(errorText);

    return (
      <div
        data-nftr-component="textarea"
        data-density={density}
        className={cn('flex w-full flex-col gap-1.5', disabled && 'opacity-55', className)}
      >
        {label && (
          <label
            htmlFor={id}
            className="text-[13px] font-medium leading-4 text-[var(--nftr-text-strong)]"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={id}
          maxLength={maxLength}
          value={value}
          defaultValue={defaultValue}
          disabled={disabled}
          onChange={handleChange}
          aria-invalid={hasError ? true : undefined}
          className={cn(
            'w-full resize-y rounded-[8px] border bg-[var(--nftr-surface-elevated)] text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-strong)] outline-none transition-all placeholder:text-[var(--nftr-text-muted)] disabled:cursor-not-allowed disabled:bg-[var(--nftr-surface-subtle)]',
            minH,
            pad,
            hasError
              ? 'border-[var(--nftr-status-critical)] focus:shadow-[var(--nftr-effect-macos-focus-ring-destructive)]'
              : 'border-[var(--nftr-border-default)] focus:border-[var(--nftr-border-focus)] focus:shadow-[var(--nftr-effect-macos-focus-ring)]'
          )}
          {...props}
        />
        {(helperText || errorText || showCounter) && (
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span
              className={
                hasError ? 'text-[var(--nftr-status-critical)]' : 'text-[var(--nftr-text-muted)]'
              }
            >
              {errorText ?? helperText ?? ''}
            </span>
            {showCounter && (
              <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">
                {typeof value === 'string' ? value.length : len}
                {maxLength ? `/${maxLength}` : ''}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
