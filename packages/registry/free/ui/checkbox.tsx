'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type CheckedState = boolean | 'indeterminate';

export interface CheckboxProps {
  checked?: CheckedState;
  defaultChecked?: CheckedState;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  disabled?: boolean;
  className?: string;
}

export function Checkbox({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label,
  density = 'relaxed',
  disabled = false,
  className
}: CheckboxProps) {
  const [internal, setInternal] = React.useState<CheckedState>(defaultChecked);
  const state = controlledChecked ?? internal;
  const isOn = state === true || state === 'indeterminate';

  const toggle = () => {
    if (disabled) return;
    const next = state !== true;
    if (controlledChecked === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <label
      data-nftr-component="checkbox"
      data-density={density}
      className={cn(
        'inline-flex cursor-pointer items-center select-none',
        density === 'tight' ? 'gap-2' : 'gap-2.5',
        disabled && 'cursor-not-allowed opacity-45',
        className
      )}
    >
      <button
        type="button"
        role="checkbox"
        aria-checked={state === 'indeterminate' ? 'mixed' : state}
        disabled={disabled}
        onClick={toggle}
        className={cn(
          'flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border transition-all outline-none',
          'focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
          isOn
            ? 'border-[var(--nftr-brand-primary)] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]'
            : 'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] hover:border-[var(--nftr-border-focus)]'
        )}
      >
        {state === true && (
          <svg
            width="11"
            height="11"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4.5 10.5 L8.2 14.2 L15.5 6.5" />
          </svg>
        )}
        {state === 'indeterminate' && (
          <svg width="10" height="10" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <path d="M4 10 H16" />
          </svg>
        )}
      </button>
      {label && <span className="text-[13px] font-medium text-[var(--nftr-text-strong)]">{label}</span>}
    </label>
  );
}
