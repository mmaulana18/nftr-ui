'use client';

import * as React from 'react';
import { Calendar } from './calendar';
import { cn } from '@/lib/utils';

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export interface DatePickerProps {
  type?: 'single' | 'range';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function DatePicker({
  type = 'single',
  density = 'relaxed',
  className
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false);
  const [selected, setSelected] = React.useState<{
    day: number;
    endDay: number | null;
    month: number;
    year: number;
  }>({ day: 12, endDay: 18, month: 0, year: 2027 });
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [open]);

  const formatted =
    type === 'range'
      ? selected.endDay !== null
        ? `${SHORT_MONTHS[selected.month]} ${selected.day} – ${SHORT_MONTHS[selected.month]} ${selected.endDay}, ${selected.year}`
        : `${SHORT_MONTHS[selected.month]} ${selected.day} – ...`
      : `${SHORT_MONTHS[selected.month]} ${selected.day}, ${selected.year}`;

  return (
    <div ref={ref} data-nftr-component="date-picker" className={cn('relative inline-block', className)}>
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className={cn(
          'inline-flex h-9 cursor-pointer items-center gap-2.5 rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[13px] font-medium text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] outline-none transition-all hover:bg-[var(--nftr-surface-subtle)] hover:border-[#A1A1AA] dark:hover:border-[#525262] focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
          density === 'tight' ? 'px-3' : 'px-3.5'
        )}
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="var(--nftr-icon-stroke, 1.25)"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-[var(--nftr-text-muted)]"
        >
          <rect x="2.5" y="3.5" width="15" height="14" rx="2" />
          <path d="M6.5 2 V5 M13.5 2 V5 M2.5 8 H17.5" />
        </svg>
        <span>{formatted}</span>
      </button>

      {open && (
        <div className="absolute top-full left-1/2 z-40 mt-2 -translate-x-1/2">
          <Calendar
            mode={type}
            density={density}
            year={selected.year}
            month={selected.month}
            selectedDay={selected.day}
            rangeEndDay={selected.endDay}
            onSelectDay={(day, month, year) => {
              if (type === 'single') {
                setSelected({ day, endDay: null, month, year });
                setOpen(false);
              }
            }}
            onSelectRange={(startDay, endDay, month, year) => {
              setSelected({ day: startDay, endDay, month, year });
            }}
          />
        </div>
      )}
    </div>
  );
}
