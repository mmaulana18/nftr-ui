'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CommandEntry {
  id: string;
  group: string;
  label: string;
  shortcut?: string;
  icon?: React.ReactNode;
  onSelect?: () => void;
}

export interface CommandProps {
  items: CommandEntry[];
  placeholder?: string;
  emptyText?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Command({
  items,
  placeholder = 'Type a command or search...',
  emptyText = 'No matching commands found.',
  density = 'relaxed',
  className
}: CommandProps) {
  const [query, setQuery] = React.useState('');

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      i => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups = React.useMemo(() => {
    const map = new Map<string, CommandEntry[]>();
    for (const item of filtered) {
      const list = map.get(item.group) ?? [];
      list.push(item);
      map.set(item.group, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <div
      data-nftr-component="command"
      data-density={density}
      className={cn(
        'nftr-surface-elevated flex w-full max-w-[460px] flex-col overflow-hidden rounded-[12px] shadow-[var(--nftr-effect-shadow-lg)]',
        className
      )}
    >
      <div className="flex items-center gap-2.5 border-b border-[var(--nftr-border-subtle)] px-3.5 py-2.5">
        <svg
          width="15"
          height="15"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="var(--nftr-icon-stroke, 1.5)"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 text-[var(--nftr-text-muted)]"
        >
          <circle cx="9" cy="9" r="6" />
          <path d="M13.5 13.5 L17.5 17.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder={placeholder}
          className="h-7 w-full border-0 bg-transparent text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]"
        />
      </div>

      <div className="max-h-[280px] overflow-y-auto p-1.5">
        {groups.length === 0 ? (
          <div className="py-8 text-center text-[13px] text-[var(--nftr-text-muted)]">
            {emptyText}
          </div>
        ) : (
          groups.map(([groupName, entries]) => (
            <div key={groupName} className="mb-1.5 last:mb-0">
              <div className="px-2.5 py-1.5 text-[11px] font-medium tracking-[0.04em] text-[var(--nftr-text-muted)]">
                {groupName}
              </div>
              {entries.map(entry => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={entry.onSelect}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[7px] text-left text-[13px] text-[var(--nftr-text-primary)] transition-colors hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]',
                    density === 'tight' ? 'h-8 px-2.5' : 'h-9 px-3'
                  )}
                >
                  <span className="inline-flex items-center gap-2.5">
                    {entry.icon && <span className="text-[var(--nftr-text-muted)]">{entry.icon}</span>}
                    <span>{entry.label}</span>
                  </span>
                  {entry.shortcut && (
                    <kbd className="rounded-[4px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-1.5 py-0.5 font-mono text-[11px] leading-none text-[var(--nftr-text-muted)]">
                      {entry.shortcut}
                    </kbd>
                  )}
                </button>
              ))}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
