'use client';

import * as React from 'react';
import { DensitySwitcher } from '@/components/density-switcher';
import { useNftr, type NftrSurface } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const SURFACES: { id: NftrSurface; label: string; hint: string }[] = [
  { id: 'soft', label: 'Soft', hint: 'Fill-driven look without component strokes' },
  { id: 'crisp', label: 'Crisp', hint: 'Hairline strokes with tactile elevation' },
  { id: 'glass', label: 'Glass', hint: 'Translucent frosted glass over gradient backdrop' }
];

export interface DemoControlsProps {
  showDensity?: boolean;
  showSurface?: boolean;
  className?: string;
}

export function DemoControls({
  showDensity = true,
  showSurface = true,
  className
}: DemoControlsProps) {
  const { surface, setSurface } = useNftr();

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
                title={s.hint}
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
    </div>
  );
}
