'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  ActivityIcon,
  BarChart2Icon,
  BellIcon,
  CalendarIcon,
  CommandIcon,
  CpuIcon,
  GlobeIcon,
  HomeIcon,
  LockIcon,
  SearchIcon,
  ServerIcon,
  SettingsIcon,
  SparklesIcon,
  ZapIcon
} from '@nftr/icons';
import { CopyButton } from '@/components/copy-button';
import { DemoStage } from '@/components/demo-stage';
import { useNftr, type NftrDensity, type NftrSurface } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const COLOR_TOKENS = [
  { name: 'Brand Primary', token: '--nftr-brand-primary', hex: '#7C39ED' },
  { name: 'Chart Violet', token: '--nftr-chart-2', hex: '#A78BFA' },
  { name: 'Chart Indigo', token: '--nftr-chart-3', hex: '#6366F1' },
  { name: 'Chart Sky', token: '--nftr-chart-4', hex: '#60A5FA' },
  { name: 'Status Positive', token: '--nftr-status-positive', hex: '#20C933' },
  { name: 'Status Warning', token: '--nftr-status-warning', hex: '#FCB400' },
  { name: 'Status Critical', token: '--nftr-status-critical', hex: '#EF3061' }
];

const BENTO_ICONS = [
  GlobeIcon,
  CpuIcon,
  ServerIcon,
  ZapIcon,
  SparklesIcon,
  HomeIcon,
  SearchIcon,
  BellIcon,
  SettingsIcon,
  CommandIcon,
  BarChart2Icon,
  CalendarIcon,
  LockIcon,
  ActivityIcon
];

export function FoundationBento() {
  const { density, setDensity, surface, setSurface, strokeLabel, theme } = useNftr();
  const [activeToken, setActiveToken] = React.useState(COLOR_TOKENS[0]);
  const [copiedToken, setCopiedToken] = React.useState(false);

  const copyToken = async (tok: (typeof COLOR_TOKENS)[number]) => {
    setActiveToken(tok);
    try {
      await navigator.clipboard.writeText(`var(${tok.token})`);
      setCopiedToken(true);
      setTimeout(() => setCopiedToken(false), 1400);
    } catch {
      // ignore
    }
  };

  return (
    <DemoStage
      className={cn(
        'transition-all',
        surface === 'glass'
          ? 'rounded-[18px] p-4 sm:p-5'
          : '!bg-transparent !border-transparent p-0'
      )}
    >
      <div className="grid min-h-[calc(100vh-250px)] grid-cols-1 gap-4 md:grid-cols-12 md:auto-rows-[minmax(145px,1fr)]">
        {/* 1. Hero Foundation Overview Tile (Top-Left, Wide + Tall) */}
        <div
          className={cn(
            'flex flex-col justify-between gap-4 rounded-[16px] p-6 md:col-span-6 md:row-span-2',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-[var(--nftr-text-muted)]">
            <span>NFTR Foundation · v1.0</span>
            <span className="font-mono text-[11px]">
              {theme === 'dark' ? 'Dark' : 'Light'} · {surface} · {density}
            </span>
          </div>

          <div>
            <h3 className="text-[28px] font-semibold leading-[34px] tracking-[-0.03em] text-[var(--nftr-text-strong)] sm:text-[34px] sm:leading-[40px]">
              One token engine.
              <br />
              66 open-code components.
            </h3>
            <p className="mt-3 max-w-[440px] text-[14px] leading-[22px] text-[var(--nftr-text-secondary)]">
              Synced from Figma <strong>NFTR COMPONENT</strong> into W3C DTCG JSON and CSS
              variables—zero raw hex values, zero runtime lock-in.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex items-center gap-2 rounded-[10px] bg-[var(--nftr-surface-elevated)] py-1.5 pr-2 pl-3">
              <code className="font-mono text-[12px] font-medium text-[var(--nftr-text-strong)]">
                npx shadcn add @nftr/theme
              </code>
              <CopyButton value="npx shadcn add @nftr/theme" />
            </div>
            <Link
              href="/docs/installation"
              className="text-[13px] font-medium text-[var(--nftr-brand-primary)] no-underline hover:underline"
            >
              Read token spec →
            </Link>
          </div>
        </div>

        {/* 2. Color Tokens Interactive Tile (Tall Vertical Pill Stack) */}
        <div
          className={cn(
            'flex flex-col justify-between gap-3 rounded-[16px] p-5 md:col-span-3 md:row-span-2',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                Color Tokens
              </h3>
              <p className="text-[12px] text-[var(--nftr-text-muted)]">541 Figma Variables</p>
            </div>
            <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">Light + Dark</span>
          </div>

          <div className="flex flex-col gap-1.5">
            {COLOR_TOKENS.map(tok => {
              const isSelected = activeToken.token === tok.token;
              return (
                <button
                  key={tok.token}
                  type="button"
                  onClick={() => copyToken(tok)}
                  onMouseEnter={() => setActiveToken(tok)}
                  className={cn(
                    'flex w-full cursor-pointer items-center justify-between gap-2 rounded-[8px] px-2 py-1.5 text-left transition-colors',
                    isSelected
                      ? 'bg-[var(--nftr-surface-elevated)]'
                      : 'hover:bg-[var(--nftr-surface-elevated)]/60'
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span
                      className="h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: `var(${tok.token})` }}
                    />
                    <span className="truncate text-[12px] font-medium text-[var(--nftr-text-strong)]">
                      {tok.name}
                    </span>
                  </span>
                  <span className="font-mono text-[10.5px] text-[var(--nftr-text-muted)]">
                    {tok.hex}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between rounded-[8px] bg-[var(--nftr-surface-elevated)] px-2.5 py-1.5 font-mono text-[11px]">
            <span className="truncate text-[var(--nftr-brand-primary)]">
              {copiedToken ? 'Copied!' : `var(${activeToken.token})`}
            </span>
          </div>
        </div>

        {/* 3. Typography Specimen Tile (Aa + 34 Styles) */}
        <div
          className={cn(
            'flex flex-col justify-between gap-3 rounded-[16px] p-5 md:col-span-3',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                Typography
              </h3>
              <p className="text-[12px] text-[var(--nftr-text-muted)]">34 Text Styles</p>
            </div>
            <span className="text-[32px] font-semibold leading-none tracking-[-0.04em] text-[var(--nftr-brand-primary)]">
              Aa
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex items-baseline justify-between text-[12px]">
              <span className="font-medium text-[var(--nftr-text-strong)]">SF Pro / Inter</span>
              <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">UI Sans</span>
            </div>
            <div className="flex items-baseline justify-between text-[12px]">
              <span className="font-mono font-medium text-[var(--nftr-text-strong)]">JetBrains Mono</span>
              <span className="font-mono text-[11px] text-[var(--nftr-text-muted)]">Tabular</span>
            </div>
          </div>
        </div>

        {/* 4. 57 Core Icons Tile */}
        <Link
          href="/icons"
          className={cn(
            'group flex flex-col justify-between gap-3 rounded-[16px] p-5 transition-colors no-underline md:col-span-3',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
                Core Icons
              </h3>
              <p className="text-[12px] text-[var(--nftr-text-muted)]">
                Stroke: {strokeLabel}
              </p>
            </div>
            <span className="text-[28px] font-semibold leading-none tracking-[-0.03em] text-[var(--nftr-text-strong)]">
              57
            </span>
          </div>

          <div className="grid grid-cols-7 gap-1.5">
            {BENTO_ICONS.map((Icon, idx) => (
              <span
                key={idx}
                className="flex h-7 w-7 items-center justify-center rounded-[6px] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)]"
              >
                <Icon size={14} />
              </span>
            ))}
          </div>
        </Link>

        {/* 5. 3 Surface Looks Switcher Tile (Soft | Crisp | Glass) */}
        <div
          className={cn(
            'flex flex-col justify-between gap-3 rounded-[16px] p-5 md:col-span-4',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div>
            <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
              3 Official Surface Looks
            </h3>
            <p className="text-[12px] text-[var(--nftr-text-muted)]">
              Switch Soft, Crisp, or Glass live across all cards
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'soft', label: 'Soft', sub: 'Fill-only', previewCls: 'bg-[var(--nftr-surface-elevated)]' },
                { id: 'crisp', label: 'Crisp', sub: '1px Stroke', previewCls: 'border border-[#E4E4E7] dark:border-[#3A3A46] bg-[var(--nftr-surface-elevated)]' },
                { id: 'glass', label: 'Glass', sub: '24px Blur', previewCls: 'bg-gradient-to-br from-[#C7D5F8]/70 to-[#FBE6DC]/80 dark:from-[#3B3068] dark:to-[#1F2948]' }
              ] as { id: NftrSurface; label: string; sub: string; previewCls: string }[]
            ).map(item => {
              const active = surface === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSurface(item.id)}
                  className={cn(
                    'flex cursor-pointer flex-col gap-1 rounded-[10px] p-2.5 text-left transition-all',
                    item.previewCls,
                    active && 'ring-2 ring-[var(--nftr-brand-primary)]'
                  )}
                >
                  <span className="text-[12px] font-semibold text-[var(--nftr-text-strong)]">
                    {item.label}
                  </span>
                  <span className="text-[10.5px] text-[var(--nftr-text-muted)]">{item.sub}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 6. Multi-Density & 4px Grid Tile */}
        <div
          className={cn(
            'flex flex-col justify-between gap-3 rounded-[16px] p-5 md:col-span-4',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div className="flex items-baseline justify-between">
            <div>
              <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                Multi-Density Ergonomics
              </h3>
              <p className="text-[12px] text-[var(--nftr-text-muted)]">
                4px grid + calibrated stroke weights
              </p>
            </div>
            <span className="font-mono text-[11px] font-medium capitalize text-[var(--nftr-brand-primary)]">
              {density}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'tight', label: 'Tight', meta: '32px · 1.75px' },
                { id: 'normal', label: 'Normal', meta: '36px · 1.5px' },
                { id: 'relaxed', label: 'Relaxed', meta: '40px · 1.25px' }
              ] as { id: NftrDensity; label: string; meta: string }[]
            ).map(d => {
              const active = density === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDensity(d.id)}
                  className={cn(
                    'flex cursor-pointer flex-col gap-1 rounded-[9px] p-2.5 text-left transition-all',
                    active
                      ? 'bg-[var(--nftr-primitives-color-purple-light-2)]/70 ring-1 ring-[var(--nftr-brand-primary)] dark:bg-[var(--nftr-brand-primary)]/20'
                      : 'bg-[var(--nftr-surface-elevated)] hover:opacity-90'
                  )}
                >
                  <span className="text-[12px] font-semibold text-[var(--nftr-text-strong)]">
                    {d.label}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--nftr-text-muted)]">
                    {d.meta}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 7. AI-Agent Native & MCP Tile */}
        <Link
          href="/docs/mcp"
          className={cn(
            'group flex flex-col justify-between gap-3 rounded-[16px] p-5 transition-colors no-underline md:col-span-4',
            surface === 'soft' && 'bg-[#F4F4F6] dark:bg-[#1A1A21]',
            surface === 'crisp' && 'border border-[var(--nftr-border-default)] bg-[#FAFAFA] dark:bg-[#18181F]',
            surface === 'glass' && 'nftr-surface-elevated'
          )}
        >
          <div className="flex items-center justify-between text-[12px] font-medium text-[var(--nftr-text-muted)]">
            <span>MCP + SKILL.md</span>
            <span className="group-hover:text-[var(--nftr-brand-primary)]">Guide →</span>
          </div>
          <div>
            <h3 className="text-[14px] font-semibold text-[var(--nftr-text-strong)] group-hover:text-[var(--nftr-brand-primary)]">
              AI-Agent Native Registry
            </h3>
            <p className="mt-1 text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
              Cursor, Claude Code, and Antigravity install verified NFTR tokens &amp; components
              directly via shadcn MCP.
            </p>
          </div>
        </Link>
      </div>
    </DemoStage>
  );
}
