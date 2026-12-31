import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SidebarNavItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  state?: 'default' | 'active' | 'active-brand';
  density?: 'tight' | 'normal' | 'relaxed';
}

export const SidebarNavItem = React.forwardRef<HTMLButtonElement, SidebarNavItemProps>(
  (
    {
      className,
      label,
      icon,
      badge,
      state = 'default',
      density = 'relaxed',
      ...props
    },
    ref
  ) => {
    const heightClass = density === 'tight' ? 'h-8 px-2' : density === 'normal' ? 'h-9 px-2.5' : 'h-10 px-3';

    return (
      <button
        ref={ref}
        type={props.type ?? 'button'}
        aria-current={state === 'active' || state === 'active-brand' ? 'page' : undefined}
        data-nftr-component="sidebar-nav-item"
        data-state={state}
        data-density={density}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-[8px] text-[14px] transition-colors outline-none select-none',
          'focus-visible:shadow-[var(--nftr-effect-macos-focus-ring)]',
          heightClass,
          state === 'default' &&
            'text-[var(--nftr-sidebar-text)] hover:bg-[var(--nftr-sidebar-item-hover)] hover:text-[var(--nftr-text-strong)]',
          state === 'active' &&
            'bg-[var(--nftr-sidebar-item-active)] font-medium text-[var(--nftr-sidebar-item-active-text)]',
          state === 'active-brand' &&
            'bg-[var(--nftr-brand-primary)] font-medium text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]',
          className
        )}
        {...props}
      >
        <span className="inline-flex min-w-0 items-center gap-2.5">
          {icon && (
            <span
              className={cn(
                'shrink-0',
                state === 'active' && 'text-[var(--nftr-brand-primary)]',
                state === 'active-brand' && 'text-[var(--nftr-text-inverse)]',
                state === 'default' && 'text-[var(--nftr-sidebar-text-muted)]'
              )}
            >
              {icon}
            </span>
          )}
          <span className="truncate">{label}</span>
        </span>
        {badge !== undefined && (
          <span
            className={cn(
              'shrink-0 rounded-full px-2 py-0.5 font-mono text-[11px] leading-none',
              state === 'active-brand'
                ? 'bg-[var(--nftr-primitives-color-alpha-white-22)] text-[var(--nftr-text-inverse)]'
                : 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-secondary)]'
            )}
          >
            {badge}
          </span>
        )}
      </button>
    );
  }
);

SidebarNavItem.displayName = 'SidebarNavItem';
