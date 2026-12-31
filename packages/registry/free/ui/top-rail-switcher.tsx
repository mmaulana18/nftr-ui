'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface RailItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

export interface TopRailSwitcherProps {
  items: RailItem[];
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function TopRailSwitcher({
  items,
  activeId: controlledActive,
  defaultActiveId,
  onActiveChange,
  density = 'relaxed',
  className
}: TopRailSwitcherProps) {
  const [internal, setInternal] = React.useState(defaultActiveId ?? items[0]?.id ?? '');
  const current = controlledActive ?? internal;

  const select = (id: string) => {
    if (controlledActive === undefined) setInternal(id);
    onActiveChange?.(id);
  };

  return (
    <div
      role="tablist"
      aria-label="Workspace rail switcher"
      data-nftr-component="top-rail-switcher"
      data-density={density}
      className={cn(
        'inline-flex items-center gap-1 rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1',
        className
      )}
    >
      {items.map(item => {
        const active = item.id === current;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => select(item.id)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] text-[13px] font-medium transition-all select-none',
              density === 'tight' ? 'h-7 px-2' : 'h-7 px-2.5',
              active
                ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
            )}
          >
            <span className={active ? 'text-[var(--nftr-brand-primary)]' : undefined}>
              {item.icon}
            </span>
            {active && <span>{item.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
