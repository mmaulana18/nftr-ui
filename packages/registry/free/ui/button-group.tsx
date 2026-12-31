import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ButtonGroupAction {
  label: string;
  icon?: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export interface ButtonGroupProps {
  type?: 'actions' | 'split-primary';
  actions?: ButtonGroupAction[];
  primaryLabel?: string;
  primaryIcon?: React.ReactNode;
  onPrimaryClick?: () => void;
  onSplitMenuClick?: () => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function ButtonGroup({
  type = 'actions',
  actions = [],
  primaryLabel = 'Deploy',
  primaryIcon,
  onPrimaryClick,
  onSplitMenuClick,
  density = 'relaxed',
  className
}: ButtonGroupProps) {
  const padClass = density === 'tight' ? 'h-8 px-2.5' : density === 'normal' ? 'h-9 px-3.5' : 'h-9 px-4';

  if (type === 'split-primary') {
    return (
      <div
        role="group"
        data-nftr-component="button-group"
        data-density={density}
        className={cn(
          'inline-flex items-stretch overflow-hidden rounded-[8px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]',
          className
        )}
      >
        <button
          type="button"
          onClick={onPrimaryClick}
          className={cn(
            'inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium transition-colors hover:bg-[var(--nftr-brand-primary-hover)]',
            padClass
          )}
        >
          {primaryIcon}
          <span>{primaryLabel}</span>
        </button>
        <span aria-hidden="true" className="w-px bg-[var(--nftr-primitives-color-alpha-white-22)]" />
        <button
          type="button"
          aria-label="More options"
          onClick={onSplitMenuClick}
          className="inline-flex w-9 cursor-pointer items-center justify-center transition-colors hover:bg-[var(--nftr-brand-primary-hover)]"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="var(--nftr-icon-stroke-thin, 1.25)"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 7.5 L10 12.5 L15 7.5" />
          </svg>
        </button>
      </div>
    );
  }

  return (
    <div
      role="group"
      data-nftr-component="button-group"
      data-density={density}
      className={cn(
        'inline-flex items-stretch divide-x divide-[var(--nftr-border-default)] overflow-hidden rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-button-secondary-tactile)]',
        className
      )}
    >
      {actions.map(action => (
        <button
          key={action.label}
          type="button"
          disabled={action.disabled}
          onClick={action.onClick}
          className={cn(
            'inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[var(--nftr-surface-subtle)] disabled:pointer-events-none disabled:opacity-45',
            padClass
          )}
        >
          {action.icon}
          <span>{action.label}</span>
        </button>
      ))}
    </div>
  );
}
