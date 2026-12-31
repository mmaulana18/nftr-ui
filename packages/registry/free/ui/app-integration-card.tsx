'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AppIntegrationCardProps {
  appName: string;
  category: string;
  description: string;
  logo?: React.ReactNode;
  status?: 'connected' | 'available';
  onStatusToggle?: (nextStatus: 'connected' | 'available') => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function AppIntegrationCard({
  appName,
  category,
  description,
  logo,
  status: controlledStatus,
  onStatusToggle,
  density = 'relaxed',
  className
}: AppIntegrationCardProps) {
  const [internal, setInternal] = React.useState<'connected' | 'available'>(
    controlledStatus ?? 'available'
  );
  const current = controlledStatus ?? internal;
  const isConnected = current === 'connected';

  const toggle = () => {
    const next = isConnected ? 'available' : 'connected';
    if (controlledStatus === undefined) setInternal(next);
    onStatusToggle?.(next);
  };

  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="app-integration-card"
      data-density={density}
      className={cn(
        'nftr-surface-elevated flex flex-col justify-between gap-4 rounded-[12px]',
        pad,
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-subtle)] text-[var(--nftr-brand-primary)]">
            {logo ?? <span className="font-mono text-[13px] font-semibold">{appName.slice(0, 2).toUpperCase()}</span>}
          </div>
          <div>
            <h4 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">{appName}</h4>
            <p className="text-[12px] text-[var(--nftr-text-muted)]">{category}</p>
          </div>
        </div>

        <span className="inline-flex h-6 items-center gap-1.5 rounded-full border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-2.5 text-[11px] font-medium text-[var(--nftr-text-strong)]">
          <span
            className={cn(
              'h-1.5 w-1.5 rounded-full',
              isConnected ? 'bg-[var(--nftr-status-positive)]' : 'bg-[var(--nftr-text-muted)]'
            )}
          />
          {isConnected ? 'Connected' : 'Available'}
        </span>
      </div>

      <p className="text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
        {description}
      </p>

      <div className="flex items-center justify-end border-t border-[var(--nftr-border-subtle)] pt-3">
        <button
          type="button"
          onClick={toggle}
          className={cn(
            'inline-flex h-8 cursor-pointer items-center justify-center rounded-[7px] px-3.5 text-[12px] font-medium transition-all',
            isConnected
              ? 'border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] hover:bg-[var(--nftr-surface-subtle)]'
              : 'bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)] hover:bg-[var(--nftr-brand-primary-hover)]'
          )}
        >
          {isConnected ? 'Manage' : 'Connect'}
        </button>
      </div>
    </div>
  );
}
