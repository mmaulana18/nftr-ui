'use client';

import * as React from 'react';
import manifest from '@nftr/icons/manifest';
import { SearchIcon } from '@nftr/icons';
import { PillBadge } from '@/components/nftr';
import { DemoControls } from '@/components/demo-controls';
import { DemoStage } from '@/components/demo-stage';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

export default function IconsCatalogPage() {
  const { strokeLabel } = useNftr();
  const [query, setQuery] = React.useState('');
  const [iconSize, setIconSize] = React.useState<number>(20);
  const [copiedName, setCopiedName] = React.useState<string | null>(null);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return manifest.icons;
    return manifest.icons.filter(
      ic => ic.name.toLowerCase().includes(q) || ic.category.toLowerCase().includes(q)
    );
  }, [query]);

  const grouped = React.useMemo(() => {
    const map = new Map<string, typeof manifest.icons>();
    for (const ic of filtered) {
      const list = map.get(ic.category) ?? [];
      list.push(ic);
      map.set(ic.category, list);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const handleCopy = async (componentName: string, name: string) => {
    const snippet = `import { ${componentName} } from '@nftr/icons';`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedName(name);
      setTimeout(() => setCopiedName(null), 1600);
    } catch {
      // ignore
    }
  };

  return (
    <main className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-6 py-10 lg:px-10">
      <header className="flex flex-col gap-5">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
              57 Stroke-Only Core Icons
            </h1>
            <PillBadge tone="purple" showDot>
              Active Stroke: {iconSize <= 14 ? '1px (thin)' : strokeLabel}
            </PillBadge>
          </div>
          <p className="mt-2 text-[14px] text-[var(--nftr-text-secondary)]">
            Exported directly from Figma NFTR COMPONENT. Click any icon to copy its React import.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="relative flex h-9 w-[290px] items-center rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3 focus-within:border-[var(--nftr-border-focus)] focus-within:shadow-[var(--nftr-effect-macos-focus-ring)]">
            <SearchIcon size={15} className="mr-2 text-[var(--nftr-text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search 57 icons or categories..."
              className="w-full border-0 bg-transparent text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)]"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2.5">
            <DemoControls />
            <div className="inline-flex rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
              {[14, 20, 24].map(sz => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setIconSize(sz)}
                  className={cn(
                    'cursor-pointer rounded-[6px] px-2.5 py-1 font-mono text-[12px] font-medium transition-all',
                    iconSize === sz
                      ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                      : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                  )}
                >
                  {sz}px
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <DemoStage className="flex flex-col gap-8 rounded-[16px] p-1">
        {grouped.map(([category, items]) => (
          <section key={category} className="flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                {category}
              </h2>
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                {items.length} icons
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
              {items.map(ic => (
                <button
                  key={ic.name}
                  type="button"
                  onClick={() => handleCopy(ic.componentName, ic.name)}
                  className={cn(
                    'nftr-demo-surface-target flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[10px] border bg-[var(--nftr-surface-elevated)] px-2.5 py-4 text-[var(--nftr-text-strong)] transition-all hover:border-[var(--nftr-brand-primary)]',
                    copiedName === ic.name
                      ? 'border-[var(--nftr-status-positive)]'
                      : 'border-[var(--nftr-border-default)]'
                  )}
                >
                  <svg
                    width={iconSize}
                    height={iconSize}
                    viewBox="0 0 20 20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={
                      iconSize <= 14
                        ? 'var(--nftr-icon-stroke-thin, 1)'
                        : 'var(--nftr-icon-stroke, 1.25)'
                    }
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    {ic.paths.map((d, idx) => (
                      <path key={idx} d={d} />
                    ))}
                  </svg>
                  <span className="font-mono text-[11px] text-[var(--nftr-text-secondary)]">
                    {copiedName === ic.name ? 'Copied!' : ic.name}
                  </span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </DemoStage>
    </main>
  );
}
