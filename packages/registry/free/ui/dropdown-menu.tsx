'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface DropdownMenuItemSpec {
  id: string;
  label: string;
  icon?: React.ReactNode;
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  selected?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export function DropdownMenuItem({
  item,
  density = 'relaxed',
  onClose
}: {
  item: DropdownMenuItemSpec;
  density?: 'tight' | 'normal' | 'relaxed';
  onClose?: () => void;
}) {
  return (
    <>
      {item.separatorBefore && (
        <div className="my-1 h-px bg-[rgba(15,15,20,0.08)] dark:bg-[rgba(255,255,255,0.1)]" />
      )}
      <button
        type="button"
        role="menuitem"
        disabled={item.disabled}
        onClick={() => {
          item.onSelect?.();
          onClose?.();
        }}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[7px] text-left text-[13px] transition-colors outline-none',
          'disabled:pointer-events-none disabled:opacity-45',
          density === 'tight' ? 'h-8 px-2.5' : 'h-9 px-3',
          item.destructive
            ? 'text-[var(--nftr-status-critical)] hover:bg-[var(--nftr-status-critical-subtle)]'
            : item.selected
              ? 'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-text-strong)]'
              : 'text-[var(--nftr-text-primary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]'
        )}
      >
        <span className="inline-flex min-w-0 items-center gap-2.5">
          {item.icon && (
            <span
              className={
                item.destructive
                  ? 'text-[var(--nftr-status-critical)]'
                  : item.selected
                    ? 'text-[var(--nftr-brand-primary)]'
                    : 'text-[var(--nftr-text-muted)]'
              }
            >
              {item.icon}
            </span>
          )}
          <span className="truncate">{item.label}</span>
        </span>
        {item.shortcut && (
          <kbd className="font-mono text-[11px] text-[var(--nftr-text-muted)]">{item.shortcut}</kbd>
        )}
      </button>
    </>
  );
}

export interface DropdownMenuProps {
  trigger: React.ReactNode;
  heading?: string;
  items: DropdownMenuItemSpec[];
  align?: 'start' | 'end';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function DropdownMenu({
  trigger,
  heading,
  items,
  align = 'start',
  density = 'relaxed',
  className
}: DropdownMenuProps) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLDivElement>(null);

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

  return (
    <div ref={ref} data-nftr-component="dropdown-menu" className={cn('relative inline-block', className)}>
      <div onClick={() => setOpen(o => !o)} className="inline-flex">
        {trigger}
      </div>
      {open && (
        <div
          role="menu"
          className={cn(
            'absolute top-full z-40 mt-2 min-w-[220px] rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-1.5 shadow-[var(--nftr-effect-shadow-lg)]',
            align === 'end' ? 'right-0' : 'left-0'
          )}
        >
          {heading && (
            <div className="px-2.5 py-1.5 text-[11px] font-medium tracking-[0.03em] text-[var(--nftr-text-muted)]">
              {heading}
            </div>
          )}
          {items.map(item => (
            <DropdownMenuItem
              key={item.id}
              item={item}
              density={density}
              onClose={() => setOpen(false)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
