'use client';

import { useNftr, type NftrDensity } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const MODES: { id: NftrDensity; label: string }[] = [
  { id: 'tight', label: 'Tight' },
  { id: 'normal', label: 'Normal' },
  { id: 'relaxed', label: 'Relaxed' }
];

export function DensitySwitcher({ className }: { className?: string }) {
  const { density, setDensity } = useNftr();

  return (
    <div
      role="group"
      aria-label="Density switcher"
      className={cn(
        'inline-flex items-center gap-1 rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1',
        className
      )}
    >
      {MODES.map(m => {
        const active = density === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => setDensity(m.id)}
            className={cn(
              'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium leading-4 transition-all',
              active
                ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
            )}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}
