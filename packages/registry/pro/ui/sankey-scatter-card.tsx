'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SankeyScatterCardProps {
  title?: string;
  metricValue?: string;
  type?: 'sankey' | 'scatter';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const SCATTER_PTS = [
  { label: 'US-East A10G', latency: '68 ms', throughput: '4.1k req/s', x: 42, y: 108, r: 5.5, c: 'var(--nftr-chart-4)' },
  { label: 'EU-West L40S', latency: '54 ms', throughput: '6.8k req/s', x: 78, y: 92, r: 6.5, c: 'var(--nftr-chart-3)' },
  { label: 'US-West H100', latency: '38 ms', throughput: '11.4k req/s', x: 118, y: 74, r: 7.5, c: 'var(--nftr-chart-1)' },
  { label: 'AP-East Edge', latency: '49 ms', throughput: '7.9k req/s', x: 162, y: 84, r: 5.5, c: 'var(--nftr-chart-2)' },
  { label: 'EU-Central H100', latency: '29 ms', throughput: '14.2k req/s', x: 210, y: 48, r: 8.5, c: 'var(--nftr-chart-1)' },
  { label: 'US-Central L40S', latency: '36 ms', throughput: '12.1k req/s', x: 265, y: 58, r: 6.5, c: 'var(--nftr-chart-3)' },
  { label: 'US-West Burst', latency: '21 ms', throughput: '18.6k req/s', x: 318, y: 32, r: 7.5, c: 'var(--nftr-chart-1)' },
  { label: 'Global Rerank', latency: '26 ms', throughput: '15.9k req/s', x: 355, y: 42, r: 5.5, c: 'var(--nftr-chart-4)' }
];

const SANKEY_FLOWS = [
  {
    label: 'API Gateway → H100 Pool',
    value: '7.8k req/s',
    share: '55% of traffic',
    d: 'M 20 34 C 150 34, 240 30, 370 30',
    stroke: 'var(--nftr-chart-1)',
    width: 26
  },
  {
    label: 'API Gateway → L40S Batch',
    value: '3.9k req/s',
    share: '27% of traffic',
    d: 'M 20 58 C 150 58, 240 74, 370 74',
    stroke: 'var(--nftr-chart-3)',
    width: 18
  },
  {
    label: 'Edge Proxy → Rerankers',
    value: '2.5k req/s',
    share: '18% of traffic',
    d: 'M 20 98 C 150 98, 240 108, 370 108',
    stroke: 'var(--nftr-chart-4)',
    width: 16
  }
];

export function SankeyScatterCard({
  title = 'Traffic Flow & Latency Distribution',
  metricValue = '14.2k req/s',
  type = 'sankey',
  density = 'relaxed',
  className
}: SankeyScatterCardProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  const activeScatter = type === 'scatter' && hoveredIdx !== null ? SCATTER_PTS[hoveredIdx] : null;
  const activeFlow = type === 'sankey' && hoveredIdx !== null ? SANKEY_FLOWS[hoveredIdx] : null;

  return (
    <div
      data-nftr-component="sankey-scatter-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
      onMouseLeave={() => setHoveredIdx(null)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
          {activeScatter ? `${title} · ${activeScatter.label}` : activeFlow ? activeFlow.label : title}
        </p>
        <p className="mt-1 text-[24px] font-semibold leading-7 tabular-nums text-[var(--nftr-text-strong)]">
          {activeScatter ? activeScatter.throughput : activeFlow ? activeFlow.value : metricValue}
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--nftr-text-muted)]">
          {activeScatter
            ? `P95 Latency: ${activeScatter.latency}`
            : activeFlow
              ? activeFlow.share
              : type === 'scatter'
                ? 'Hover any cluster node to inspect latency'
                : 'Hover any flow band to inspect traffic share'}
        </p>
      </div>

      {type === 'scatter' ? (
        <div className="relative pt-3">
          {activeScatter && (
            <div
              style={{ left: `${Math.min(Math.max((activeScatter.x / 390) * 100, 18), 82)}%` }}
              className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[var(--nftr-text-strong)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm"
            >
              {activeScatter.label} · {activeScatter.latency}
            </div>
          )}
          <svg viewBox="0 0 390 130" className="h-[140px] w-full overflow-visible">
            {[25, 60, 95, 125].map(y => (
              <line key={y} x1="0" y1={y} x2="390" y2={y} stroke="var(--nftr-border-subtle)" strokeWidth="1" />
            ))}
            {SCATTER_PTS.map((pt, i) => {
              const isHovered = hoveredIdx === i;
              const isDimmed = hoveredIdx !== null && !isHovered;
              return (
                <g key={pt.label} className="cursor-pointer" onMouseEnter={() => setHoveredIdx(i)}>
                  <circle cx={pt.x} cy={pt.y} r={pt.r + 8} fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isHovered ? pt.r + 2.5 : pt.r}
                    fill={pt.c}
                    fillOpacity={isDimmed ? 0.3 : 0.9}
                    stroke={isHovered ? 'var(--nftr-surface-elevated)' : 'none'}
                    strokeWidth="2"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      ) : (
        <svg viewBox="0 0 390 130" className="h-[140px] w-full">
          <rect x="8" y="14" width="12" height="58" rx="4" fill="var(--nftr-chart-1)" />
          <rect x="8" y="80" width="12" height="36" rx="4" fill="var(--nftr-chart-4)" />
          <rect x="370" y="10" width="12" height="44" rx="4" fill="var(--nftr-chart-1)" />
          <rect x="370" y="60" width="12" height="32" rx="4" fill="var(--nftr-chart-3)" />
          <rect x="370" y="98" width="12" height="22" rx="4" fill="var(--nftr-chart-5)" />
          {SANKEY_FLOWS.map((flow, i) => {
            const isHovered = hoveredIdx === i;
            const isDimmed = hoveredIdx !== null && !isHovered;
            return (
              <path
                key={flow.label}
                d={flow.d}
                fill="none"
                stroke={flow.stroke}
                strokeWidth={flow.width}
                strokeOpacity={isHovered ? 0.56 : isDimmed ? 0.1 : 0.25}
                className="cursor-pointer transition-opacity duration-150"
                onMouseEnter={() => setHoveredIdx(i)}
              />
            );
          })}
        </svg>
      )}
    </div>
  );
}
