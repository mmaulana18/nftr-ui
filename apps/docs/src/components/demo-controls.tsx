'use client';

import * as React from 'react';
import { DensitySwitcher } from '@/components/density-switcher';
import { useNftr, type NftrSurface } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const SURFACES: { id: NftrSurface; label: string }[] = [
  { id: 'flat', label: 'Flat' },
  { id: 'elevated', label: 'Elevated' },
  { id: 'glass', label: 'Glass' }
];

export interface DemoControlsProps {
  showDensity?: boolean;
  showSurface?: boolean;
  showStroke?: boolean;
  className?: string;
}

export function DemoControls({
  showDensity = true,
  showSurface = true,
  showStroke = true,
  className
}: DemoControlsProps) {
  const { surface, setSurface, strokeEnabled, toggleStroke } = useNftr();

  return (
    <div className={cn('flex flex-wrap items-center gap-2', className)}>
      {showDensity && <DensitySwitcher />}

      {showSurface && (
        <div
          role="group"
          aria-label="Demo surface look"
          className="inline-flex items-center gap-1 rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1"
        >
          {SURFACES.map(s => {
            const active = surface === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSurface(s.id)}
                className={cn(
                  'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium leading-4 transition-all',
                  active
                    ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                    : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      )}

      {showStroke && (
        <button
          type="button"
          role="switch"
          aria-checked={strokeEnabled}
          onClick={toggleStroke}
          title="Toggle component border/stroke visibility inside demo"
          className={cn(
            'inline-flex h-[34px] cursor-pointer items-center gap-2 rounded-[8px] border px-2.5 text-[12px] font-medium transition-all',
            strokeEnabled
              ? 'border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
              : 'border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] text-[var(--nftr-text-muted)]'
          )}
        >
          <span
            className={cn(
              'h-2 w-2 rounded-full transition-colors',
              strokeEnabled ? 'bg-[var(--nftr-brand-primary)]' : 'bg-[var(--nftr-text-muted)]/50'
            )}
          />
          <span>Stroke: {strokeEnabled ? 'On' : 'Off'}</span>
        </button>
      )}
    </div>
  );
}
