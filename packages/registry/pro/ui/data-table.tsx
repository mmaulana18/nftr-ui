'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface TableToolbarProps {
  title: string;
  subtitle?: string;
  searchValue: string;
  onSearchChange: (v: string) => void;
  filters?: string[];
  activeFilter?: string;
  onFilterChange?: (f: string) => void;
  cta?: React.ReactNode;
  density?: 'tight' | 'normal' | 'relaxed';
}

export function TableToolbar({
  title,
  subtitle,
  searchValue,
  onSearchChange,
  filters = [],
  activeFilter,
  onFilterChange,
  cta,
  density = 'relaxed'
}: TableToolbarProps) {
  const pad = density === 'tight' ? 'px-4 py-3' : density === 'normal' ? 'px-5 py-3.5' : 'px-6 py-4';

  return (
    <div
      data-nftr-component="table-toolbar"
      className={cn(
        'flex flex-col gap-3 border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-elevated)]',
        pad
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-[15px] font-semibold text-[var(--nftr-text-strong)]">{title}</h3>
          {subtitle && <p className="text-[12px] text-[var(--nftr-text-muted)]">{subtitle}</p>}
        </div>
        {cta}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {filters.map(f => {
            const active = f === activeFilter;
            return (
              <button
                key={f}
                type="button"
                onClick={() => onFilterChange?.(f)}
                className={cn(
                  'h-7 cursor-pointer rounded-[6px] border px-2.5 text-[12px] font-medium transition-colors',
                  active
                    ? 'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-shadow-xs)]'
                    : 'border-transparent bg-transparent text-[var(--nftr-text-secondary)] hover:bg-[var(--nftr-surface-control)]'
                )}
              >
                {f}
              </button>
            );
          })}
        </div>

        <input
          type="search"
          value={searchValue}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search rows..."
          className="h-8 w-[220px] rounded-[7px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-3 text-[12px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)] focus:border-[var(--nftr-border-focus)] focus:shadow-[var(--nftr-effect-macos-focus-ring)]"
        />
      </div>
    </div>
  );
}

export interface DataTableRecord {
  id: string;
  primary: string;
  category: string;
  status: 'Healthy' | 'Warning' | 'Degraded';
  date: string;
  amount: string;
  numericValue: number;
}

export function TableRow({
  row,
  selected,
  onToggle,
  density = 'relaxed'
}: {
  row: DataTableRecord;
  selected: boolean;
  onToggle: () => void;
  density?: 'tight' | 'normal' | 'relaxed';
}) {
  const padY = density === 'tight' ? 'py-2' : density === 'normal' ? 'py-3' : 'py-3.5';
  const dotColor =
    row.status === 'Healthy'
      ? 'bg-[var(--nftr-status-positive)]'
      : row.status === 'Warning'
        ? 'bg-[var(--nftr-status-warning)]'
        : 'bg-[var(--nftr-status-critical)]';

  return (
    <tr
      data-nftr-component="table-row"
      className={cn(
        'border-b border-[var(--nftr-border-subtle)] transition-colors last:border-b-0',
        selected ? 'bg-[var(--nftr-sidebar-item-active)]' : 'hover:bg-[var(--nftr-surface-flat)]'
      )}
    >
      <td className={cn('w-10 pl-5', padY)}>
        <input
          type="checkbox"
          checked={selected}
          onChange={onToggle}
          aria-label={`Select ${row.primary}`}
          className="h-4 w-4 cursor-pointer accent-[var(--nftr-brand-primary)]"
        />
      </td>
      <td className={cn('px-4 font-medium text-[var(--nftr-text-strong)]', padY)}>
        <div>{row.primary}</div>
        <div className="text-[11px] font-normal text-[var(--nftr-text-muted)]">{row.category}</div>
      </td>
      <td className={cn('px-4', padY)}>
        <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-2.5 text-[11px] font-medium text-[var(--nftr-text-strong)]">
          <span className={cn('h-1.5 w-1.5 rounded-full', dotColor)} />
          {row.status}
        </span>
      </td>
      <td className={cn('px-4 font-mono text-[12px] text-[var(--nftr-text-secondary)]', padY)}>
        {row.date}
      </td>
      <td className={cn('pr-6 pl-4 text-right font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]', padY)}>
        {row.amount}
      </td>
    </tr>
  );
}

export interface DataTableProps {
  title?: string;
  subtitle?: string;
  rows: DataTableRecord[];
  density?: 'tight' | 'normal' | 'relaxed';
  showToolbar?: boolean;
  showFooter?: boolean;
  className?: string;
}

export function DataTable({
  title = 'Cluster Telemetry Streams',
  subtitle = 'Live inference throughput and spend across active GPU pools.',
  rows,
  density = 'relaxed',
  showToolbar = true,
  showFooter = true,
  className
}: DataTableProps) {
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('All clusters');
  const [sortAsc, setSortAsc] = React.useState(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  const categories = React.useMemo(
    () => ['All clusters', ...Array.from(new Set(rows.map(r => r.category)))],
    [rows]
  );

  const visible = React.useMemo(() => {
    return rows
      .filter(r => (filter === 'All clusters' ? true : r.category === filter))
      .filter(r =>
        search.trim()
          ? r.primary.toLowerCase().includes(search.toLowerCase()) ||
            r.category.toLowerCase().includes(search.toLowerCase())
          : true
      )
      .sort((a, b) => (sortAsc ? a.numericValue - b.numericValue : b.numericValue - a.numericValue));
  }, [rows, filter, search, sortAsc]);

  const toggleId = (id: string) => {
    setSelectedIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  };

  return (
    <div
      data-nftr-component="data-table"
      data-density={density}
      className={cn(
        'nftr-surface-elevated w-full overflow-hidden rounded-[12px]',
        className
      )}
    >
      {showToolbar && (
        <TableToolbar
          title={title}
          subtitle={subtitle}
          searchValue={search}
          onSearchChange={setSearch}
          filters={categories}
          activeFilter={filter}
          onFilterChange={setFilter}
          density={density}
        />
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-[13px]">
          <thead>
            <tr className="border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] text-[11px] font-medium tracking-[0.03em] text-[var(--nftr-text-muted)]">
              <th className="w-10 py-2.5 pl-5" />
              <th className="px-4 py-2.5">CLUSTER</th>
              <th className="px-4 py-2.5">STATUS</th>
              <th className="px-4 py-2.5">UPDATED</th>
              <th className="py-2.5 pr-6 pl-4 text-right">
                <button
                  type="button"
                  onClick={() => setSortAsc(s => !s)}
                  className="cursor-pointer font-medium text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]"
                >
                  SPEND {sortAsc ? '↑' : '↓'}
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-[13px] text-[var(--nftr-text-muted)]">
                  No clusters match your filter.
                </td>
              </tr>
            ) : (
              visible.map(row => (
                <TableRow
                  key={row.id}
                  row={row}
                  selected={selectedIds.includes(row.id)}
                  onToggle={() => toggleId(row.id)}
                  density={density}
                />
              ))
            )}
          </tbody>
        </table>
      </div>

      {showFooter && (
        <div className="flex items-center justify-between border-t border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-6 py-3 text-[12px] text-[var(--nftr-text-secondary)]">
          <span>
            {selectedIds.length > 0
              ? `${selectedIds.length} of ${visible.length} selected`
              : `Showing ${visible.length} of ${rows.length} streams`}
          </span>
          <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">
            Sorted by spend ({sortAsc ? 'asc' : 'desc'})
          </span>
        </div>
      )}
    </div>
  );
}
