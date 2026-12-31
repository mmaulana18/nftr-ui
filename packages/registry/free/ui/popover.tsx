'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface PopoverProps {
  trigger: React.ReactNode;
  title?: string;
  description?: string;
  type?: 'content' | 'filter-form' | 'glass';
  density?: 'tight' | 'normal' | 'relaxed';
  align?: 'start' | 'center' | 'end';
  children: React.ReactNode;
  className?: string;
}

export function Popover({
  trigger,
  title,
  description,
  type = 'content',
  density = 'relaxed',
  align = 'center',
  children,
  className
}: PopoverProps) {
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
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

  const alignClass =
    align === 'start' ? 'left-0' : align === 'end' ? 'right-0' : 'left-1/2 -translate-x-1/2';
  const pad = density === 'tight' ? 'p-3.5' : density === 'normal' ? 'p-4' : 'p-5';

  return (
    <div ref={wrapRef} data-nftr-component="popover" className={cn('relative inline-block', className)}>
      <div onClick={() => setOpen(o => !o)} className="inline-flex">
        {trigger}
      </div>

      {open && (
        <div
          role="dialog"
          className={cn(
            'absolute top-full z-40 mt-2 w-[300px] rounded-[12px]',
            alignClass,
            type === 'glass'
              ? 'nftr-surface-glass'
              : 'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-shadow-lg)]',
            pad
          )}
        >
          {(title || description) && (
            <div className="mb-3">
              {title && <h4 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">{title}</h4>}
              {description && <p className="mt-0.5 text-[12px] text-[var(--nftr-text-secondary)]">{description}</p>}
            </div>
          )}
          {children}
        </div>
      )}
    </div>
  );
}
