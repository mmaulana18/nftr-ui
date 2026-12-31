import * as React from 'react';
import { cn } from '@/lib/utils';

export interface GaugeRingsCardProps {
  title?: string;
  headlineValue?: string;
  type?: 'concentric-rings' | 'semi-gauge';
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function GaugeRingsCard({
  title = 'GPU Capacity Utilization',
  headlineValue = '78%',
  type = 'concentric-rings',
  density = 'relaxed',
  className
}: GaugeRingsCardProps) {
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="gauge-rings-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
    >
      <div>
        <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
        <p className="mt-1 text-[26px] font-semibold leading-8 text-[var(--nftr-text-strong)]">
          {headlineValue}
        </p>
      </div>

      <div className="flex items-center justify-around gap-4 py-1">
        {type === 'semi-gauge' ? (
          <svg viewBox="0 0 180 105" className="h-[115px] w-[180px]">
            <path
              d="M 20 90 A 70 70 0 0 1 160 90"
              fill="none"
              stroke="var(--nftr-surface-control)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 20 90 A 70 70 0 0 1 142 44"
              fill="none"
              stroke="var(--nftr-chart-1)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <text
              x="90"
              y="84"
              textAnchor="middle"
              fill="var(--nftr-text-strong)"
              fontSize="22"
              fontWeight="600"
            >
              {headlineValue}
            </text>
          </svg>
        ) : (
          <svg viewBox="0 0 140 140" className="h-[130px] w-[130px] -rotate-90">
            {[
              { r: 56, pct: 0.78, color: 'var(--nftr-chart-1)' },
              { r: 42, pct: 0.62, color: 'var(--nftr-chart-3)' },
              { r: 28, pct: 0.45, color: 'var(--nftr-chart-4)' }
            ].map(ring => {
              const circ = 2 * Math.PI * ring.r;
              return (
                <g key={ring.r}>
                  <circle
                    cx="70"
                    cy="70"
                    r={ring.r}
                    fill="none"
                    stroke="var(--nftr-surface-control)"
                    strokeWidth="8"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={ring.r}
                    fill="none"
                    stroke={ring.color}
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${circ * ring.pct} ${circ}`}
                  />
                </g>
              );
            })}
          </svg>
        )}

        <div className="flex flex-col gap-2 text-[12px]">
          {[
            { label: 'H100 Pool', val: '78%', color: 'bg-[var(--nftr-chart-1)]' },
            { label: 'L40S Batch', val: '62%', color: 'bg-[var(--nftr-chart-3)]' },
            { label: 'Edge Nodes', val: '45%', color: 'bg-[var(--nftr-chart-4)]' }
          ].map(row => (
            <div key={row.label} className="flex items-center gap-2">
              <span className={cn('h-2 w-2 rounded-full', row.color)} />
              <span className="text-[var(--nftr-text-secondary)]">{row.label}</span>
              <span className="font-mono font-medium text-[var(--nftr-text-strong)]">{row.val}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
