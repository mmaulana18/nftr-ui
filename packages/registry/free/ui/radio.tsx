'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  name: string;
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  type?: 'standard' | 'card';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function RadioGroup({
  name,
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  type = 'standard',
  density = 'relaxed',
  className
}: RadioGroupProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? options[0]?.value ?? '');
  const selected = controlledValue ?? internal;

  const select = (val: string) => {
    if (controlledValue === undefined) setInternal(val);
    onValueChange?.(val);
  };

  return (
    <div
      role="radiogroup"
      aria-label={name}
      data-nftr-component="radio"
      data-density={density}
      className={cn('flex flex-col', density === 'tight' ? 'gap-2' : 'gap-3', className)}
    >
      {options.map(opt => {
        const active = selected === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={opt.disabled}
            onClick={() => select(opt.value)}
            className={cn(
              'flex cursor-pointer items-start gap-3 text-left transition-all outline-none',
              'focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
              'disabled:cursor-not-allowed disabled:opacity-45',
              type === 'card' &&
                cn(
                  'rounded-[10px] border',
                  density === 'tight' ? 'p-3' : density === 'normal' ? 'p-3.5' : 'p-4',
                  active
                    ? 'border-[var(--nftr-brand-primary)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-shadow-xs)]'
                    : 'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] hover:bg-[var(--nftr-surface-subtle)]'
                )
            )}
          >
            <span
              className={cn(
                'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors',
                active
                  ? 'border-[var(--nftr-brand-primary)] bg-[var(--nftr-brand-primary)]'
                  : 'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-canvas)]'
              )}
            >
              {active && <span className="h-1.5 w-1.5 rounded-full bg-[var(--nftr-text-inverse)]" />}
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="text-[13px] font-medium leading-4 text-[var(--nftr-text-strong)]">
                {opt.label}
              </span>
              {opt.description && (
                <span className="text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
                  {opt.description}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
