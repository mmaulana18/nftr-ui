'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SliderProps {
  label?: string;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  platform?: 'macos' | 'ios';
  disabled?: boolean;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function Slider({
  label,
  value: controlledValue,
  defaultValue = 64,
  min = 0,
  max = 100,
  step = 1,
  unit = '%',
  platform = 'macos',
  disabled = false,
  onValueChange,
  className
}: SliderProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = controlledValue ?? internal;
  const pct = Math.min(100, Math.max(0, ((current - min) / (max - min || 1)) * 100));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(e.target.value);
    if (controlledValue === undefined) setInternal(next);
    onValueChange?.(next);
  };

  return (
    <div
      data-nftr-component="slider"
      data-platform={platform}
      className={cn('flex w-full max-w-[320px] flex-col gap-2', disabled && 'opacity-45', className)}
    >
      {label && (
        <div className="flex items-center justify-between text-[13px]">
          <span className="font-medium text-[var(--nftr-text-strong)]">{label}</span>
          <span className="font-mono text-[12px] text-[var(--nftr-text-secondary)]">
            {current}
            {unit}
          </span>
        </div>
      )}

      <div className={cn('relative flex items-center', platform === 'ios' ? 'h-7' : 'h-5')}>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--nftr-surface-control)]">
          <div
            className="h-full rounded-full bg-[var(--nftr-brand-primary)]"
            style={{ width: `${pct}%` }}
          />
        </div>

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -translate-x-1/2 rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-button-secondary-tactile)]',
            platform === 'ios' ? 'h-6 w-6' : 'h-4 w-4'
          )}
          style={{ left: `${pct}%` }}
        />

        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={current}
          disabled={disabled}
          aria-label={label ?? 'Slider'}
          onChange={handleChange}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
}
