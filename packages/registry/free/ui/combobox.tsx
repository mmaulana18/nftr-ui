'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ComboboxOption {
  value: string;
  label: string;
  hint?: string;
}

export interface ComboboxProps {
  options: ComboboxOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Combobox({
  options,
  value: controlledValue,
  defaultValue,
  onValueChange,
  placeholder = 'Select region...',
  searchPlaceholder = 'Filter options...',
  density = 'relaxed',
  className
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [internal, setInternal] = React.useState(defaultValue ?? '');
  const ref = React.useRef<HTMLDivElement>(null);

  const current = controlledValue ?? internal;
  const activeOption = options.find(o => o.value === current);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const filtered = options.filter(o =>
    o.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const choose = (val: string) => {
    if (controlledValue === undefined) setInternal(val);
    onValueChange?.(val);
    setOpen(false);
    setQuery('');
  };

  return (
    <div ref={ref} data-nftr-component="combobox" className={cn('relative w-full max-w-[280px]', className)}>
      <button
        type="button"
        role="combobox"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className={cn(
          'flex h-9 w-full cursor-pointer items-center justify-between gap-2 rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[13px] shadow-[var(--nftr-effect-button-secondary-tactile)] transition-all',
          'focus-visible:border-[var(--nftr-border-focus)] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
          density === 'tight' ? 'px-2.5' : 'px-3.5'
        )}
      >
        <span
          className={
            activeOption
              ? 'font-medium text-[var(--nftr-text-strong)]'
              : 'text-[var(--nftr-text-muted)]'
          }
        >
          {activeOption ? activeOption.label : placeholder}
        </span>
        <svg
          width="14"
          height="14"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="var(--nftr-icon-stroke-thin, 1.25)"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[var(--nftr-text-muted)]"
        >
          <path d="M5 7.5 L10 12.5 L15 7.5" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 z-40 mt-2 w-full overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-shadow-lg)]">
          <div className="border-b border-[var(--nftr-border-subtle)] p-2">
            <input
              type="search"
              autoFocus
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-8 w-full rounded-[6px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-2.5 text-[12px] text-[var(--nftr-text-strong)] outline-none focus:border-[var(--nftr-border-focus)]"
            />
          </div>
          <div className="max-h-[200px] overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <div className="py-4 text-center text-[12px] text-[var(--nftr-text-muted)]">
                No match found.
              </div>
            ) : (
              filtered.map(opt => {
                const selected = opt.value === current;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => choose(opt.value)}
                    className={cn(
                      'flex h-8 w-full cursor-pointer items-center justify-between rounded-[6px] px-2.5 text-left text-[13px] transition-colors',
                      selected
                        ? 'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-text-strong)]'
                        : 'text-[var(--nftr-text-primary)] hover:bg-[var(--nftr-surface-control)]'
                    )}
                  >
                    <span>{opt.label}</span>
                    {selected && (
                      <span className="text-[var(--nftr-brand-primary)]">✓</span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
