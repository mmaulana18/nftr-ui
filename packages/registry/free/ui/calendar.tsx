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
  rangeEndDay?: number | null;
  onSelectDay?: (day: number, month: number, year: number) => void;
  onSelectRange?: (startDay: number, endDay: number | null, month: number, year: number) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Calendar({
  mode = 'single',
  year: initYear = 2027,
  month: initMonth = 0,
  selectedDay: controlledDay,
  rangeEndDay: controlledEndDay,
  onSelectDay,
  onSelectRange,
  density = 'relaxed',
  className
}: CalendarProps) {
  const [viewYear, setViewYear] = React.useState(initYear);
  const [viewMonth, setViewMonth] = React.useState(initMonth);
  const [internalDay, setInternalDay] = React.useState(controlledDay ?? 12);
  const [internalEndDay, setInternalEndDay] = React.useState<number | null>(
    controlledEndDay !== undefined ? controlledEndDay : mode === 'range' ? 18 : null
  );
  const [hoveredDay, setHoveredDay] = React.useState<number | null>(null);

  const activeDay = controlledDay ?? internalDay;
  const activeEndDay = controlledEndDay !== undefined ? controlledEndDay : internalEndDay;

  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const shiftMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  const pick = (day: number) => {
    if (mode === 'range') {
      if (activeEndDay !== null || activeDay === undefined) {
        if (controlledDay === undefined) setInternalDay(day);
        if (controlledEndDay === undefined) setInternalEndDay(null);
        onSelectRange?.(day, null, viewMonth, viewYear);
      } else {
        const start = Math.min(activeDay, day);
        const end = Math.max(activeDay, day);
        if (controlledDay === undefined) setInternalDay(start);
        if (controlledEndDay === undefined) setInternalEndDay(end);
        onSelectRange?.(start, end, viewMonth, viewYear);
      }
      onSelectDay?.(day, viewMonth, viewYear);
      return;
    }

    if (controlledDay === undefined) setInternalDay(day);
    onSelectDay?.(day, viewMonth, viewYear);
  };

  const pad = density === 'tight' ? 'p-3' : 'p-4';
  const previewEnd =
    mode === 'range' ? (activeEndDay !== null ? activeEndDay : hoveredDay) : null;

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

      <div className="grid grid-cols-7 gap-1 text-center" onMouseLeave={() => setHoveredDay(null)}>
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
          const isEnd = mode === 'range' && previewEnd !== null && day === previewEnd;
          const inRange =
            mode === 'range' &&
            previewEnd !== null &&
            day > Math.min(activeDay, previewEnd) &&
            day < Math.max(activeDay, previewEnd);

          return (
            <button
              key={day}
              type="button"
              onClick={() => pick(day)}
              onMouseEnter={() => setHoveredDay(day)}
              className={cn(
                'flex h-8 w-full cursor-pointer items-center justify-center rounded-[7px] font-mono text-[12px] transition-colors',
                isStart || isEnd
                  ? 'bg-[var(--nftr-brand-primary)] font-semibold text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]'
                  : inRange
                    ? 'bg-[var(--nftr-brand-primary-soft)] text-[var(--nftr-brand-primary)]'
                    : 'text-[var(--nftr-text-primary)] hover:bg-[#DCDCE4] dark:hover:bg-[#363644]'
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
