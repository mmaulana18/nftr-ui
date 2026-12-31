import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ComboBarLineChartCardProps {
  title?: string;
  metricValue?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const BARS = [44, 62, 58, 86, 74, 92, 78];
const LINE_PTS = '24,104 82,82 140,86 198,54 256,62 314,34 372,46';
const LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];

export function ComboBarLineChartCard({
  title = 'Throughput vs. SLA Target',
  metricValue = '99.94%',
  density = 'relaxed',
  className
}: ComboBarLineChartCardProps) {
  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';

  return (
    <div
      data-nftr-component="combo-bar-line-chart-card"
      data-density={density}
      className={cn('nftr-surface-elevated flex w-full flex-col gap-4 rounded-[12px]', pad, className)}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">{title}</p>
          <p className="mt-1 text-[26px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
            {metricValue}
          </p>
        </div>
        <div className="flex items-center gap-3 text-[11px] text-[var(--nftr-text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-2)]" />
            Volume
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-1)]" />
            SLA Trend
          </span>
        </div>
      </div>

      <svg viewBox="0 0 400 140" className="h-[155px] w-full overflow-visible">
        {[25, 60, 95, 130].map(y => (
          <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="var(--nftr-border-subtle)" strokeWidth="1" />
        ))}
        {BARS.map((v, i) => {
          const h = (v / 100) * 105;
          return (
            <rect
              key={i}
              x={12 + i * 58}
              y={130 - h}
              width="24"
              height={h}
              rx="5"
              fill="var(--nftr-chart-2)"
              fillOpacity="0.45"
            />
          );
        })}
        <polyline
          points={LINE_PTS}
          fill="none"
          stroke="var(--nftr-chart-1)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {LINE_PTS.split(' ').map((pt, i) => {
          const [cx, cy] = pt.split(',');
          return (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="var(--nftr-chart-1)"
              stroke="var(--nftr-surface-elevated)"
              strokeWidth="1.5"
            />
          );
        })}
      </svg>

      <div className="flex justify-between px-3 text-[11px] text-[var(--nftr-text-muted)]">
        {LABELS.map(l => (
          <span key={l}>{l}</span>
        ))}
      </div>
    </div>
  );
}
