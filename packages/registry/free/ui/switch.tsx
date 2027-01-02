'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  label?: string;
  platform?: 'macos' | 'ios';
  density?: 'tight' | 'normal' | 'relaxed';
  disabled?: boolean;
  className?: string;
}

export function Switch({
  checked: controlledChecked,
  defaultChecked = false,
  onCheckedChange,
  label,
  platform = 'macos',
  density = 'relaxed',
  disabled = false,
  className
}: SwitchProps) {
  const [internal, setInternal] = React.useState(defaultChecked);
  const isChecked = controlledChecked ?? internal;

  const toggle = () => {
    if (disabled) return;
    const next = !isChecked;
    if (controlledChecked === undefined) setInternal(next);
    onCheckedChange?.(next);
  };

  const isIos = platform === 'ios';

  return (
    <label
      data-nftr-component="switch"
      data-density={density}
      className={cn(
        'inline-flex cursor-pointer items-center gap-2.5 select-none',
        disabled && 'cursor-not-allowed opacity-45',
        className
      )}
    >
      <button
        type="button"
        role="switch"
        aria-checked={isChecked}
        disabled={disabled}
        onClick={toggle}
        className={cn(
          'relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors outline-none',
          'focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
          isIos ? 'h-7 w-12' : 'h-6 w-10',
          isChecked
            ? 'bg-[var(--nftr-brand-primary)]'
            : 'bg-[#D4D4DC] dark:bg-[#3A3A46]'
        )}
      >
        <span
          className={cn(
            'block rounded-full bg-[var(--nftr-text-inverse)] shadow-sm transition-transform',
            isIos ? 'h-6 w-6' : 'h-5 w-5',
            isChecked ? (isIos ? 'translate-x-5' : 'translate-x-4') : 'translate-x-0'
          )}
        />
      </button>
      {label && <span className="text-[13px] font-medium text-[var(--nftr-text-strong)]">{label}</span>}
    </label>
  );
}
