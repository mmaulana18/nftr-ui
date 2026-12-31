'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps {
  variant?: 'form-select' | 'dropdown' | 'inline-icon' | 'inline-status' | 'date-nav';
  options: SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  leadingIcon?: React.ReactNode;
  showDot?: boolean;
  density?: 'tight' | 'normal' | 'relaxed';
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

export function Select({
  variant = 'form-select',
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  leadingIcon,
  showDot = false,
  density = 'relaxed',
  disabled = false,
  className,
  'aria-label': ariaLabel = 'Select option'
}: SelectProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? '');
  const current = controlledValue ?? internal;

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value;
    if (controlledValue === undefined) setInternal(next);
    onValueChange?.(next);
  };

  const isInline = variant === 'inline-icon' || variant === 'inline-status';
  const heightClass = isInline ? 'h-8 rounded-[6px]' : 'h-9 rounded-[8px]';
  const padClass = density === 'tight' ? 'pl-2.5 pr-7' : density === 'normal' ? 'pl-3 pr-8' : 'pl-3.5 pr-8';

  return (
    <div
      data-nftr-component="select"
      data-density={density}
      className={cn(
        'relative inline-flex items-center border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] transition-all',
        'focus-within:border-[var(--nftr-border-focus)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring)]',
        heightClass,
        disabled && 'cursor-not-allowed opacity-50',
        className
      )}
    >
      {showDot && (
        <span className="pointer-events-none ml-3 h-2 w-2 shrink-0 rounded-full bg-[var(--nftr-status-positive)]" />
      )}
      {leadingIcon && (
        <span className="pointer-events-none ml-2.5 shrink-0 text-[var(--nftr-text-secondary)]">
          {leadingIcon}
        </span>
      )}
      <select
        aria-label={ariaLabel}
        value={current}
        disabled={disabled}
        onChange={handleChange}
        className={cn(
          'h-full w-full cursor-pointer appearance-none border-0 bg-transparent text-[13px] font-medium text-[var(--nftr-text-strong)] outline-none disabled:cursor-not-allowed',
          showDot || leadingIcon ? 'pl-2 pr-8' : padClass
        )}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <svg
        aria-hidden="true"
        width="14"
        height="14"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="var(--nftr-icon-stroke-thin, 1.25)"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="pointer-events-none absolute right-2.5 text-[var(--nftr-text-muted)]"
      >
        <path d="M5 7.5 L10 12.5 L15 7.5" />
      </svg>
    </div>
  );
}
