'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ToggleGroupItemSpec {
  value: string;
  label: string;
  icon?: React.ReactNode;
  disabled?: boolean;
}

export interface ToggleGroupProps {
  type?: 'single' | 'multiple';
  items: ToggleGroupItemSpec[];
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function ToggleGroup({
  type = 'single',
  items,
  value: controlledValue,
  defaultValue,
  onValueChange,
  density = 'relaxed',
  className
}: ToggleGroupProps) {
  const initial: string[] = React.useMemo(() => {
    if (defaultValue !== undefined) {
      return Array.isArray(defaultValue) ? defaultValue : [defaultValue];
    }
    return items[0] ? [items[0].value] : [];
  }, [defaultValue, items]);

  const [internal, setInternal] = React.useState<string[]>(initial);
  const selected =
    controlledValue !== undefined
      ? Array.isArray(controlledValue)
        ? controlledValue
        : [controlledValue]
      : internal;

  const toggleItem = (val: string) => {
    let next: string[];
    if (type === 'single') {
      next = [val];
    } else {
      next = selected.includes(val) ? selected.filter(v => v !== val) : [...selected, val];
    }
    if (controlledValue === undefined) setInternal(next);
    onValueChange?.(type === 'single' ? (next[0] ?? '') : next);
  };

  const padClass = density === 'tight' ? 'h-7 px-2.5' : density === 'normal' ? 'h-8 px-3' : 'h-9 px-3.5';

  return (
    <div
      role="group"
      data-nftr-component="toggle-group"
      data-density={density}
      className={cn(
        'inline-flex items-center gap-1 rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] p-1',
        className
      )}
    >
      {items.map(item => {
        const active = selected.includes(item.value);
        return (
          <button
            key={item.value}
            type="button"
            disabled={item.disabled}
            aria-pressed={active}
            onClick={() => toggleItem(item.value)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] text-[13px] font-medium transition-all select-none',
              'disabled:pointer-events-none disabled:opacity-45',
              padClass,
              active
                ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
            )}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
