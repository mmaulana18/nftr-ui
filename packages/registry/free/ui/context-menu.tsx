'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ContextMenuItem {
  id: string;
  label: string;
  shortcut?: string;
  destructive?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export interface ContextMenuProps {
  items: ContextMenuItem[];
  density?: 'tight' | 'normal' | 'relaxed';
  children: React.ReactNode;
  className?: string;
}

export function ContextMenu({
  items,
  density = 'relaxed',
  children,
  className
}: ContextMenuProps) {
  const [pos, setPos] = React.useState<{ x: number; y: number } | null>(null);
  const wrapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!pos) return;
    const close = () => setPos(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPos(null);
    };
    window.addEventListener('mousedown', close);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', close);
      window.removeEventListener('keydown', onKey);
    };
  }, [pos]);

  const handleContext = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={wrapRef}
      data-nftr-component="context-menu"
      onContextMenu={handleContext}
      className={cn('relative inline-block', className)}
    >
      {children}
      {pos && (
        <div
          role="menu"
          onMouseDown={e => e.stopPropagation()}
          style={{ left: pos.x, top: pos.y }}
          className="absolute z-50 min-w-[200px] rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] p-1.5 shadow-[var(--nftr-effect-shadow-lg)]"
        >
          {items.map(it => (
            <React.Fragment key={it.id}>
              {it.separatorBefore && (
                <div className="my-1 h-px bg-[rgba(15,15,20,0.08)] dark:bg-[rgba(255,255,255,0.1)]" />
              )}
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  it.onSelect?.();
                  setPos(null);
                }}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between gap-3 rounded-[7px] text-left text-[13px] transition-colors',
                  density === 'tight' ? 'h-8 px-2.5' : 'h-9 px-3',
                  it.destructive
                    ? 'text-[var(--nftr-status-critical)] hover:bg-[var(--nftr-status-critical-subtle)]'
                    : 'text-[var(--nftr-text-primary)] hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                <span>{it.label}</span>
                {it.shortcut && (
                  <kbd className="font-mono text-[11px] text-[var(--nftr-text-muted)]">
                    {it.shortcut}
                  </kbd>
                )}
              </button>
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
}
