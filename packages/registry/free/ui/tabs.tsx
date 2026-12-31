'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TabItem {
  value: string;
  label: string;
  badge?: string | number;
  disabled?: boolean;
}

export interface TabsProps {
  type?: 'segmented' | 'underline';
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Tabs({
  type = 'segmented',
  items,
  value: controlledValue,
  defaultValue,
  onValueChange,
  density = 'relaxed',
  className
}: TabsProps) {
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value ?? '');
  const current = controlledValue ?? internal;

  const select = (val: string) => {
    if (controlledValue === undefined) setInternal(val);
    onValueChange?.(val);
  };

  if (type === 'underline') {
    return (
      <div
        role="tablist"
        data-nftr-component="tabs"
        data-density={density}
        className={cn(
          'flex items-center border-b border-[var(--nftr-border-subtle)]',
          density === 'tight' ? 'gap-4' : 'gap-6',
          className
        )}
      >
        {items.map(item => {
          const active = item.value === current;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              disabled={item.disabled}
              aria-selected={active}
              onClick={() => select(item.value)}
              className={cn(
                'inline-flex cursor-pointer items-center gap-1.5 border-b-2 pb-2.5 text-[13px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-45',
                active
                  ? 'border-[var(--nftr-brand-primary)] text-[var(--nftr-brand-primary)]'
                  : 'border-transparent text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
              )}
            >
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-[var(--nftr-surface-control)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--nftr-text-secondary)]">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="tablist"
      data-nftr-component="tabs"
      data-density={density}
      className={cn(
        'inline-flex items-center gap-1 rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1',
        className
      )}
    >
      {items.map(item => {
        const active = item.value === current;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            disabled={item.disabled}
            aria-selected={active}
            onClick={() => select(item.value)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] text-[13px] font-medium transition-all disabled:pointer-events-none disabled:opacity-45',
              density === 'tight' ? 'px-2.5 py-1' : 'px-3 py-1',
              active
                ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
            )}
          >
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
