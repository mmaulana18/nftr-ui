import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ChatThreadRowProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  name: string;
  preview: string;
  time: string;
  initials?: string;
  state?: 'default' | 'active' | 'unread';
  density?: 'tight' | 'normal' | 'relaxed';
}

export function ChatThreadRow({
  name,
  preview,
  time,
  initials,
  state = 'default',
  density = 'relaxed',
  className,
  ...props
}: ChatThreadRowProps) {
  const pad = density === 'tight' ? 'px-3 py-2' : density === 'normal' ? 'px-3.5 py-2.5' : 'px-4 py-3';
  const monogram = initials ?? name.slice(0, 2).toUpperCase();

  return (
    <button
      type={props.type ?? 'button'}
      data-nftr-component="chat-thread-row"
      data-state={state}
      data-density={density}
      className={cn(
        'flex w-full cursor-pointer items-center gap-3 rounded-[10px] text-left transition-colors',
        pad,
        state === 'active'
          ? 'bg-[var(--nftr-sidebar-item-active)]'
          : 'hover:bg-[var(--nftr-surface-flat)]',
        className
      )}
      {...props}
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--nftr-border-avatar)] bg-[var(--nftr-primitives-color-purple-light-2)] text-[12px] font-semibold text-[var(--nftr-primitives-color-token-ink-purple)]">
        {monogram}
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className={cn(
              'truncate text-[13px] text-[var(--nftr-text-strong)]',
              state === 'unread' || state === 'active' ? 'font-semibold' : 'font-medium'
            )}
          >
            {name}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-[var(--nftr-text-muted)]">
            {time}
          </span>
        </div>
        <div className="mt-0.5 flex items-center justify-between gap-2">
          <span
            className={cn(
              'truncate text-[12px]',
              state === 'unread'
                ? 'font-medium text-[var(--nftr-text-primary)]'
                : 'text-[var(--nftr-text-secondary)]'
            )}
          >
            {preview}
          </span>
          {state === 'unread' && (
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--nftr-brand-primary)]" />
          )}
        </div>
      </div>
    </button>
  );
}
