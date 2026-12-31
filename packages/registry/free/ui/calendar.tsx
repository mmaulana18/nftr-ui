'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export interface CalendarProps {
  mode?: 'single' | 'range';
  year?: number;
  month?: number; // 0-indexed
  selectedDay?: number;
  rangeEndDay?: number;
  onSelectDay?: (day: number, month: number, year: number) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Calendar({
  mode = 'single',
  year: initYear = 2027,
  month: initMonth = 0,
  selectedDay: controlledDay,
  rangeEndDay = 18,
  onSelectDay,
  density = 'relaxed',
  className
}: CalendarProps) {
  const [viewYear, setViewYear] = React.useState(initYear);
  const [viewMonth, setViewMonth] = React.useState(initMonth);
  const [internalDay, setInternalDay] = React.useState(controlledDay ?? 12);
  const activeDay = controlledDay ?? internalDay;

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const pick = (day: number) => {
    if (controlledDay === undefined) setInternalDay(day);
    onSelectDay?.(day, viewMonth, viewYear);
  };

  const pad = density === 'tight' ? 'p-3' : 'p-4';

  return (
    <div
      data-nftr-component="calendar"
      data-density={density}
      className={cn(
        'nftr-surface-elevated w-[296px] rounded-[12px] select-none',
        pad,
        className
      )}
    >
      <div className="mb-3 flex items-center justify-between">
        <button
          type="button"
          aria-label="Previous month"
          onClick={() => shiftMonth(-1)}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] hover:bg-[var(--nftr-surface-subtle)]"
        >
          ‹
        </button>
        <span className="text-[13px] font-semibold text-[var(--nftr-text-strong)]">
          {MONTHS[viewMonth]} {viewYear}
        </span>
        <button
          type="button"
          aria-label="Next month"
          onClick={() => shiftMonth(1)}
          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] hover:bg-[var(--nftr-surface-subtle)]"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map(w => (
          <span key={w} className="py-1 text-[11px] font-medium text-[var(--nftr-text-muted)]">
            {w}
          </span>
        ))}
        {Array.from({ length: firstWeekday }).map((_, i) => (
          <span key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map(day => {
          const isStart = day === activeDay;
          const isEnd = mode === 'range' && day === rangeEndDay;
          const inRange =
            mode === 'range' &&
            day > Math.min(activeDay, rangeEndDay) &&
            day < Math.max(activeDay, rangeEndDay);

          return (
            <button
              key={day}
              type="button"
              onClick={() => pick(day)}
              className={cn(
                'flex h-8 w-full cursor-pointer items-center justify-center rounded-[7px] font-mono text-[12px] transition-colors',
                isStart || isEnd
                  ? 'bg-[var(--nftr-brand-primary)] font-semibold text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]'
                  : inRange
                    ? 'bg-[var(--nftr-primitives-color-purple-light-2)] text-[var(--nftr-brand-primary)] dark:bg-[var(--nftr-brand-primary)]/20'
                    : 'text-[var(--nftr-text-primary)] hover:bg-[var(--nftr-surface-control)]'
              )}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
