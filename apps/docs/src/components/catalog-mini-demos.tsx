'use client';

import * as React from 'react';
import { BellIcon, CheckIcon, SparklesIcon, ZapIcon } from '@nftr/icons';
import {
  Avatar,
  Button,
  Command,
  ContextMenu,
  Dialog,
  Drawer,
  DropdownMenu,
  HoverCard,
  IconButton,
  PillBadge,
  Popover,
  Sheet
} from '@/components/nftr';
import type { NftrDensity } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

export function MiniButtonDemo({ density }: { density: NftrDensity }) {
  const [count, setCount] = React.useState(0);
  return (
    <div className="flex items-center gap-2.5">
      <Button variant="primary" size="md" density={density} onClick={() => setCount(c => c + 1)}>
        {count > 0 ? <CheckIcon size={15} /> : <SparklesIcon size={15} />}
        {count > 0 ? `Deployed (${count})` : 'Deploy'}
      </Button>
      <Button variant="secondary" size="md" density={density} onClick={() => setCount(0)}>
        Reset
      </Button>
    </div>
  );
}

export function MiniIconButtonDemo({ density }: { density: NftrDensity }) {
  const [badge, setBadge] = React.useState(true);
  const [lit, setLit] = React.useState(false);
  return (
    <div className="flex items-center gap-2.5">
      <IconButton
        variant="outline"
        density={density}
        showBadge={badge}
        aria-label="Toggle notification badge"
        onClick={() => setBadge(b => !b)}
      >
        <BellIcon size={16} />
      </IconButton>
      <IconButton
        variant="primary"
        density={density}
        forceFocus={lit}
        aria-label="Toggle focus ring"
        onClick={() => setLit(v => !v)}
      >
        <SparklesIcon size={16} />
      </IconButton>
      <IconButton variant="outline" density={density} aria-label="Pulse" onClick={() => setBadge(true)}>
        <ZapIcon size={16} />
      </IconButton>
    </div>
  );
}

export function MiniDialogDemo({ density }: { density: NftrDensity }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="secondary" size="sm" density={density} onClick={() => setOpen(true)}>
        Open Dialog
      </Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        density={density}
        title="Rotate API Key"
        subtitle="Old keys remain valid during a 15-minute grace period."
        footer={
          <Button variant="primary" size="sm" density={density} onClick={() => setOpen(false)}>
            Rotate Key
          </Button>
        }
      />
    </>
  );
}

export function MiniDrawerDemo({ density }: { density: NftrDensity }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="secondary" size="sm" density={density} onClick={() => setOpen(true)}>
        Open Drawer
      </Button>
      <Drawer open={open} onOpenChange={setOpen} density={density} title="Cluster Metrics" subtitle="Live H100 telemetry">
        <p className="text-[13px] text-[var(--nftr-text-secondary)]">
          US-West H100 pool running at 84% utilization with 38ms P95 latency.
        </p>
      </Drawer>
    </>
  );
}

export function MiniSheetDemo({ density }: { density: NftrDensity }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="secondary" size="sm" density={density} onClick={() => setOpen(true)}>
        Open Side Sheet
      </Button>
      <Sheet open={open} onOpenChange={setOpen} density={density} side="right" title="Inspector Panel" subtitle="NFTR token bindings">
        <p className="text-[13px] text-[var(--nftr-text-secondary)]">
          All surfaces inside this sheet bind directly to semantic CSS variables.
        </p>
      </Sheet>
    </>
  );
}

export function MiniPopoverDemo({ density }: { density: NftrDensity }) {
  return (
    <Popover
      trigger={
        <Button variant="secondary" size="sm" density={density}>
          Open Filter Popover
        </Button>
      }
      title="Region Filter"
    >
      <p className="text-[12px] text-[var(--nftr-text-secondary)]">
        Showing 14 healthy regions across US, EU, and AP.
      </p>
    </Popover>
  );
}

export function MiniHoverCardDemo() {
  return (
    <HoverCard
      trigger={
        <button
          type="button"
          className="flex cursor-pointer items-center gap-2 rounded-[9px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3 py-2 text-[12px] font-medium text-[var(--nftr-text-strong)]"
        >
          <Avatar size="sm" tone="purple" initials="PG" />
          <span>Hover @pulsegrid</span>
        </button>
      }
      title="PulseGrid Telemetry"
      subtitle="@pulsegrid · Enterprise"
      description="Multi-region GPU observability built with NFTR UI."
    />
  );
}

export function MiniDropdownDemo({ density }: { density: NftrDensity }) {
  const [picked, setPicked] = React.useState<string | null>(null);
  return (
    <div className="flex flex-col items-center gap-2">
      <DropdownMenu
        density={density}
        trigger={
          <Button variant="secondary" size="sm" density={density}>
            Actions ▾
          </Button>
        }
        items={[
          { id: 'copy', label: 'Copy Endpoint', shortcut: '⌘C', onSelect: () => setPicked('Copied') },
          { id: 'scale', label: 'Add Burst Nodes', shortcut: '⌘B', onSelect: () => setPicked('Scaled') },
          { id: 'drain', label: 'Drain Cluster', destructive: true, onSelect: () => setPicked('Drained') }
        ]}
      />
      {picked && <span className="text-[11px] text-[var(--nftr-brand-primary)]">{picked} ✓</span>}
    </div>
  );
}

export function MiniContextMenuDemo() {
  const [picked, setPicked] = React.useState('Right-click here');
  return (
    <ContextMenu
      items={[
        { id: 'inspect', label: 'Inspect Tokens', shortcut: '⌘I', onSelect: () => setPicked('Inspecting tokens ✓') },
        { id: 'copy', label: 'Copy CLI Command', shortcut: '⌘C', onSelect: () => setPicked('Copied CLI ✓') }
      ]}
    >
      <div className="cursor-context-menu rounded-[8px] border border-dashed border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-4 py-3 text-[12px] text-[var(--nftr-text-secondary)]">
        {picked}
      </div>
    </ContextMenu>
  );
}

export function MiniCommandDemo() {
  return (
    <div className="w-[240px]">
      <Command
        density="tight"
        items={[
          { id: 'theme', label: 'Add @nftr/theme', group: 'Registry', shortcut: '⌘T' },
          { id: 'chart', label: 'Add Step-Line Chart', group: 'Pro', shortcut: '⌘P' }
        ]}
      />
    </div>
  );
}

export function MiniCalendarDemo() {
  const [selected, setSelected] = React.useState(13);
  return (
    <div className="flex items-center gap-1.5 font-mono text-[12px]">
      {[12, 13, 14, 15, 16].map(day => (
        <button
          key={day}
          type="button"
          onClick={() => setSelected(day)}
          className={cn(
            'flex h-8 w-8 cursor-pointer items-center justify-center rounded-[7px] transition-colors',
            selected === day
              ? 'bg-[var(--nftr-brand-primary)] font-semibold text-[var(--nftr-text-inverse)]'
              : 'border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] hover:border-[var(--nftr-brand-primary)]'
          )}
        >
          {day}
        </button>
      ))}
    </div>
  );
}

export function MiniDataTableDemo() {
  const [desc, setDesc] = React.useState(true);
  const rows = [
    { name: 'us-west-h100', val: 48200, text: '$48,200' },
    { name: 'eu-l40s', val: 24910, text: '$24,910' },
    { name: 'ap-edge', val: 9480, text: '$9,480' }
  ].sort((a, b) => (desc ? b.val - a.val : a.val - b.val));

  return (
    <div className="nftr-surface-elevated w-[250px] overflow-hidden rounded-[8px] border border-[var(--nftr-border-default)] text-[11px]">
      <div className="flex justify-between border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-3 py-1.5 font-medium text-[var(--nftr-text-muted)]">
        <span>CLUSTER</span>
        <button
          type="button"
          onClick={() => setDesc(d => !d)}
          className="cursor-pointer font-semibold text-[var(--nftr-brand-primary)]"
        >
          SPEND {desc ? '↓' : '↑'}
        </button>
      </div>
      {rows.map(r => (
        <div key={r.name} className="flex justify-between border-b border-[var(--nftr-border-subtle)] px-3 py-1.5 last:border-b-0 text-[var(--nftr-text-strong)]">
          <span>{r.name}</span>
          <span className="font-mono">{r.text}</span>
        </div>
      ))}
    </div>
  );
}

export function MiniOnboardingDemo() {
  const [step, setStep] = React.useState<'Login' | 'Register' | 'OTP' | 'Setup'>('Login');
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="inline-flex gap-1 rounded-[7px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
        {(['Login', 'Register', 'OTP', 'Setup'] as const).map(s => (
          <button
            key={s}
            type="button"
            onClick={() => setStep(s)}
            className={cn(
              'cursor-pointer rounded-[5px] px-2 py-0.5 text-[11px] font-medium transition-all',
              step === s
                ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-brand-primary)] shadow-xs'
                : 'text-[var(--nftr-text-secondary)]'
            )}
          >
            {s}
          </button>
        ))}
      </div>
      <span className="text-[12px] text-[var(--nftr-text-secondary)]">Active flow: {step} step</span>
    </div>
  );
}

export function MiniStepLineDemo() {
  const pts = [
    { lbl: 'Mon', val: '$1,420', y: 44 },
    { lbl: 'Tue', val: '$1,790', y: 32 },
    { lbl: 'Wed', val: '$1,680', y: 36 },
    { lbl: 'Thu', val: '$2,110', y: 20 },
    { lbl: 'Fri', val: '$2,340', y: 12 }
  ];
  const [idx, setIdx] = React.useState<number | null>(null);
  const active = idx !== null ? pts[idx] : null;
  return (
    <div
      className="nftr-surface-elevated w-[250px] rounded-[10px] border border-[var(--nftr-border-default)] p-3"
      onMouseLeave={() => setIdx(null)}
    >
      <div className="flex items-center justify-between text-[11px] text-[var(--nftr-text-secondary)]">
        <span>{active ? `Spend · ${active.lbl}` : 'Inference Spend'}</span>
        <PillBadge tone="purple">{active ? active.val : '$12,480'}</PillBadge>
      </div>
      <svg viewBox="0 0 200 54" className="mt-2 h-12 w-full overflow-visible">
        <path d="M 0 44 H 40 V 32 H 80 V 36 H 120 V 20 H 160 V 12 H 200" fill="none" stroke="var(--nftr-chart-1)" strokeWidth="2.2" />
        {pts.map((p, i) => (
          <g key={p.lbl} onMouseEnter={() => setIdx(i)} className="cursor-crosshair">
            <rect x={i * 40} y={0} width={40} height={54} fill="transparent" />
            <circle
              cx={i * 40 + 20}
              cy={p.y}
              r={idx === i ? 4.5 : 2.5}
              fill="var(--nftr-chart-1)"
              stroke="var(--nftr-surface-elevated)"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function MiniBarDemo() {
  const bars = [
    { lbl: 'Mon', val: 42 },
    { lbl: 'Tue', val: 68 },
    { lbl: 'Wed', val: 54 },
    { lbl: 'Thu', val: 96 },
    { lbl: 'Fri', val: 78 },
    { lbl: 'Sat', val: 60 }
  ];
  const [idx, setIdx] = React.useState<number | null>(null);
  return (
    <div className="flex w-[220px] flex-col gap-2" onMouseLeave={() => setIdx(null)}>
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[var(--nftr-text-secondary)]">{idx !== null ? bars[idx].lbl : 'Hover bars'}</span>
        <span className="font-mono font-semibold text-[var(--nftr-text-strong)]">
          {idx !== null ? `${bars[idx].val}k req` : '482k'}
        </span>
      </div>
      <div className="flex h-20 items-end justify-between gap-2">
        {bars.map((b, i) => (
          <button
            key={b.lbl}
            type="button"
            onMouseEnter={() => setIdx(i)}
            className="h-full flex-1 cursor-pointer bg-transparent p-0 flex items-end"
          >
            <span
              className="w-full rounded-t-[4px] transition-all"
              style={{
                height: `${b.val}%`,
                backgroundColor: idx === i || (idx === null && i === 3) ? 'var(--nftr-chart-1)' : 'var(--nftr-chart-2)',
                opacity: idx !== null && idx !== i ? 0.35 : 1
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export function MiniComboDemo() {
  const items = [
    { m: 'Jan', sla: '99.82%', v: 44 },
    { m: 'Feb', sla: '99.89%', v: 64 },
    { m: 'Mar', sla: '99.94%', v: 88 },
    { m: 'Apr', sla: '99.98%', v: 94 }
  ];
  const [idx, setIdx] = React.useState<number | null>(null);
  const cur = idx !== null ? items[idx] : null;
  return (
    <div className="flex w-[220px] flex-col items-center gap-2" onMouseLeave={() => setIdx(null)}>
      <PillBadge tone="purple">{cur ? `${cur.m} · ${cur.sla}` : '99.94% SLA'}</PillBadge>
      <div className="flex h-14 w-full items-end justify-around gap-2">
        {items.map((it, i) => (
          <button
            key={it.m}
            type="button"
            onMouseEnter={() => setIdx(i)}
            className="flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1"
          >
            <span
              className="w-6 rounded-t-[4px] transition-all"
              style={{
                height: `${it.v}%`,
                backgroundColor: idx === i ? 'var(--nftr-chart-1)' : 'var(--nftr-chart-2)',
                opacity: idx === i ? 0.9 : 0.45
              }}
            />
            <span className="text-[10px] text-[var(--nftr-text-muted)]">{it.m}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export function MiniAreaDemo() {
  const pts = [
    { t: '00h', v: '11.2M', x: 8, y: 46 },
    { t: '08h', v: '17.8M', x: 70, y: 26 },
    { t: '16h', v: '22.4M', x: 130, y: 22 },
    { t: '24h', v: '24.2M', x: 178, y: 14 }
  ];
  const [idx, setIdx] = React.useState<number | null>(null);
  const cur = idx !== null ? pts[idx] : null;
  return (
    <div className="flex w-[210px] flex-col gap-1.5" onMouseLeave={() => setIdx(null)}>
      <div className="flex justify-between text-[11px]">
        <span className="text-[var(--nftr-text-muted)]">{cur ? cur.t : 'Throughput'}</span>
        <span className="font-mono font-semibold text-[var(--nftr-text-strong)]">{cur ? cur.v : '18.6M/hr'}</span>
      </div>
      <svg viewBox="0 0 185 58" className="h-14 w-full overflow-visible">
        <path d="M 8 46 C 30 40, 48 29, 70 26 C 92 23, 110 25, 130 22 C 150 19, 162 15, 178 14" fill="none" stroke="var(--nftr-chart-1)" strokeWidth="2.2" />
        <path d="M 8 53 C 30 48, 48 39, 70 37 C 92 35, 110 37, 130 34 C 150 31, 162 27, 178 26" fill="none" stroke="var(--nftr-chart-4)" strokeWidth="1.6" />
        {pts.map((p, i) => (
          <g key={p.t} onMouseEnter={() => setIdx(i)} className="cursor-crosshair">
            <rect x={i * 46} y={0} width={46} height={58} fill="transparent" />
            <circle cx={p.x} cy={p.y} r={idx === i ? 4.5 : 2.5} fill="var(--nftr-chart-1)" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function MiniGaugeDemo() {
  const pools = [
    { name: 'H100 Pool', pct: '78%' },
    { name: 'L40S Batch', pct: '62%' },
    { name: 'Edge Nodes', pct: '45%' }
  ];
  const [idx, setIdx] = React.useState(0);
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        onClick={() => setIdx(i => (i + 1) % pools.length)}
        className="flex h-14 w-14 cursor-pointer items-center justify-center rounded-full border-4 border-[var(--nftr-chart-1)] font-mono text-[13px] font-semibold text-[var(--nftr-text-strong)] transition-transform hover:scale-105"
      >
        {pools[idx].pct}
      </button>
      <div className="flex flex-col gap-0.5 text-[11px]">
        {pools.map((p, i) => (
          <button
            key={p.name}
            type="button"
            onMouseEnter={() => setIdx(i)}
            className={cn(
              'cursor-pointer text-left',
              idx === i ? 'font-semibold text-[var(--nftr-brand-primary)]' : 'text-[var(--nftr-text-secondary)]'
            )}
          >
            {p.name} · {p.pct}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MiniHeatmapDemo() {
  const cells = [18, 42, 86, 61, 94, 31, 38, 72, 92, 81, 52, 24];
  const [idx, setIdx] = React.useState<number | null>(null);
  return (
    <div className="flex flex-col items-center gap-2" onMouseLeave={() => setIdx(null)}>
      <span className="font-mono text-[11px] font-medium text-[var(--nftr-text-strong)]">
        {idx !== null ? `Slot #${idx + 1}: ${cells[idx]}% load` : 'Peak: 94% · Hover cells'}
      </span>
      <div className="grid grid-cols-6 gap-1.5">
        {cells.map((v, i) => (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setIdx(i)}
            className={cn(
              'h-5 w-5 cursor-pointer rounded-[4px] transition-transform',
              idx === i && 'scale-115 ring-2 ring-[var(--nftr-text-strong)]'
            )}
            style={{ backgroundColor: 'var(--nftr-chart-1)', opacity: Math.max(0.15, v / 100) }}
          />
        ))}
      </div>
    </div>
  );
}

export function MiniSankeyDemo() {
  const flows = [
    { label: 'Gateway → H100', val: '7.8k/s', d: 'M 8 14 C 60 14, 100 12, 152 12', c: 'var(--nftr-chart-1)', w: 10 },
    { label: 'Edge → Rerank', val: '4.2k/s', d: 'M 8 36 C 60 36, 100 42, 152 42', c: 'var(--nftr-chart-4)', w: 8 }
  ];
  const [idx, setIdx] = React.useState<number | null>(null);
  return (
    <div className="flex w-[195px] flex-col gap-1" onMouseLeave={() => setIdx(null)}>
      <span className="text-center font-mono text-[11px] text-[var(--nftr-text-secondary)]">
        {idx !== null ? `${flows[idx].label} (${flows[idx].val})` : '14.2k req/s · Hover flow'}
      </span>
      <svg viewBox="0 0 160 52" className="h-12 w-full">
        {flows.map((f, i) => (
          <path
            key={f.label}
            d={f.d}
            fill="none"
            stroke={f.c}
            strokeWidth={f.w}
            strokeOpacity={idx === i ? 0.62 : 0.28}
            className="cursor-pointer transition-opacity"
            onMouseEnter={() => setIdx(i)}
          />
        ))}
      </svg>
    </div>
  );
}

export function MiniFunnelDemo() {
  const stages = [
    { lbl: 'Visitors', val: '24.8k', w: 100 },
    { lbl: 'CLI Installed', val: '6.4k', w: 72 },
    { lbl: 'Workspace', val: '2.1k', w: 46 },
    { lbl: 'Pro Upgrade', val: '412', w: 24 }
  ];
  const [idx, setIdx] = React.useState<number | null>(null);
  return (
    <div className="flex w-[210px] flex-col gap-1.5" onMouseLeave={() => setIdx(null)}>
      <div className="flex justify-between text-[11px]">
        <span className="text-[var(--nftr-text-secondary)]">{idx !== null ? stages[idx].lbl : 'Hover funnel'}</span>
        <span className="font-mono font-semibold text-[var(--nftr-text-strong)]">
          {idx !== null ? `${stages[idx].val} (${stages[idx].w}%)` : '19.2%'}
        </span>
      </div>
      {stages.map((s, i) => (
        <button
          key={s.lbl}
          type="button"
          onMouseEnter={() => setIdx(i)}
          className="h-3 w-full cursor-pointer rounded-[4px] bg-[var(--nftr-surface-control)] p-0 text-left"
        >
          <div
            className="h-full rounded-[4px] transition-all"
            style={{
              width: `${s.w}%`,
              backgroundColor: `var(--nftr-chart-${i + 1})`,
              opacity: idx !== null && idx !== i ? 0.35 : 1
            }}
          />
        </button>
      ))}
    </div>
  );
}
