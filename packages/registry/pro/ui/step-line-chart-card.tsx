'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type ChartHorizon = 'daily' | 'weekly' | 'monthly' | 'yearly';

interface StepPoint {
  label: string;
  currentVal: string;
  previousVal: string;
  delta: string;
  x: number;
  y: number;
  prevY: number;
}

interface HorizonSeries {
  headline: string;
  delta: string;
  subtitle: string;
  points: StepPoint[];
}

const HORIZON_DATA: Record<ChartHorizon, HorizonSeries> = {
  daily: {
    headline: '$2,340',
    delta: '+6.1%',
    subtitle: 'vs. $2,205 yesterday',
    points: [
      { label: '00:00', currentVal: '$184', previousVal: '$170', delta: '+8.2%', x: 0, y: 132, prevY: 144 },
      { label: '04:00', currentVal: '$226', previousVal: '$202', delta: '+11.9%', x: 95, y: 118, prevY: 134 },
      { label: '08:00', currentVal: '$318', previousVal: '$284', delta: '+12.0%', x: 190, y: 88, prevY: 108 },
      { label: '12:00', currentVal: '$374', previousVal: '$338', delta: '+10.7%', x: 285, y: 62, prevY: 86 },
      { label: '16:00', currentVal: '$412', previousVal: '$368', delta: '+12.0%', x: 380, y: 44, prevY: 72 },
      { label: '20:00', currentVal: '$348', previousVal: '$312', delta: '+11.5%', x: 475, y: 74, prevY: 92 },
      { label: '23:59', currentVal: '$278', previousVal: '$256', delta: '+8.6%', x: 570, y: 102, prevY: 116 }
    ]
  },
  weekly: {
    headline: '$12,480',
    delta: '+9.4%',
    subtitle: 'vs. $11,408 last week',
    points: [
      { label: 'Mon', currentVal: '$1,420', previousVal: '$1,310', delta: '+8.4%', x: 0, y: 124, prevY: 136 },
      { label: 'Tue', currentVal: '$1,790', previousVal: '$1,620', delta: '+10.5%', x: 95, y: 98, prevY: 118 },
      { label: 'Wed', currentVal: '$1,680', previousVal: '$1,540', delta: '+9.1%', x: 190, y: 106, prevY: 124 },
      { label: 'Thu', currentVal: '$2,110', previousVal: '$1,890', delta: '+11.6%', x: 285, y: 72, prevY: 96 },
      { label: 'Fri', currentVal: '$2,340', previousVal: '$2,074', delta: '+12.8%', x: 380, y: 46, prevY: 78 },
      { label: 'Sat', currentVal: '$1,920', previousVal: '$1,780', delta: '+7.9%', x: 475, y: 68, prevY: 90 },
      { label: 'Sun', currentVal: '$1,220', previousVal: '$1,194', delta: '+2.2%', x: 570, y: 114, prevY: 128 }
    ]
  },
  monthly: {
    headline: '$54,920',
    delta: '+14.2%',
    subtitle: 'vs. $48,091 last month',
    points: [
      { label: 'W1', currentVal: '$6,420', previousVal: '$5,810', delta: '+10.5%', x: 0, y: 138, prevY: 146 },
      { label: 'W2', currentVal: '$7,840', previousVal: '$6,920', delta: '+13.3%', x: 95, y: 110, prevY: 126 },
      { label: 'W3', currentVal: '$9,120', previousVal: '$7,850', delta: '+16.2%', x: 190, y: 84, prevY: 104 },
      { label: 'W4', currentVal: '$10,640', previousVal: '$9,140', delta: '+16.4%', x: 285, y: 54, prevY: 84 },
      { label: 'W5', currentVal: '$9,880', previousVal: '$8,690', delta: '+13.7%', x: 380, y: 64, prevY: 90 },
      { label: 'W6', currentVal: '$11,020', previousVal: '$9,681', delta: '+13.8%', x: 475, y: 48, prevY: 78 },
      { label: 'W7', currentVal: '$9,410', previousVal: '$8,410', delta: '+11.9%', x: 570, y: 66, prevY: 94 }
    ]
  },
  yearly: {
    headline: '$642,890',
    delta: '+28.6%',
    subtitle: 'vs. $499,914 last year',
    points: [
      { label: 'Jan', currentVal: '$48,200', previousVal: '$39,400', delta: '+22.3%', x: 0, y: 142, prevY: 150 },
      { label: 'Mar', currentVal: '$62,800', previousVal: '$51,200', delta: '+22.7%', x: 95, y: 122, prevY: 136 },
      { label: 'May', currentVal: '$84,100', previousVal: '$67,800', delta: '+24.0%', x: 190, y: 96, prevY: 118 },
      { label: 'Jul', currentVal: '$98,400', previousVal: '$76,900', delta: '+28.0%', x: 285, y: 76, prevY: 100 },
      { label: 'Sep', currentVal: '$118,900', previousVal: '$88,200', delta: '+34.8%', x: 380, y: 48, prevY: 84 },
      { label: 'Nov', currentVal: '$124,600', previousVal: '$94,800', delta: '+31.4%', x: 475, y: 38, prevY: 72 },
      { label: 'Dec', currentVal: '$105,890', previousVal: '$81,614', delta: '+29.7%', x: 570, y: 52, prevY: 88 }
    ]
  }
};

function buildStepPath(points: StepPoint[], usePrev = false): string {
  const stepWidth = 95;
  let d = '';
  points.forEach((pt, idx) => {
    const y = usePrev ? pt.prevY : pt.y;
    const xEnd = idx === points.length - 1 ? 640 : pt.x + stepWidth;
    if (idx === 0) {
      d += `M ${pt.x} ${y} H ${xEnd}`;
    } else {
      d += ` V ${y} H ${xEnd}`;
    }
  });
  return d;
}

export interface StepLineChartCardProps {
  title?: string;
  period?: ChartHorizon;
  defaultPeriod?: ChartHorizon;
  onPeriodChange?: (p: ChartHorizon) => void;
  showLegend?: boolean;
  showTooltip?: boolean;
  showFooter?: boolean;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function StepLineChartCard({
  title = 'API Inference Spend',
  period: controlledPeriod,
  defaultPeriod = 'weekly',
  onPeriodChange,
  showLegend = true,
  showTooltip = true,
  showFooter = true,
  density = 'relaxed',
  className
}: StepLineChartCardProps) {
  const [internal, setInternal] = React.useState<ChartHorizon>(defaultPeriod);
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const [csvFeedback, setCsvFeedback] = React.useState(false);

  const current = controlledPeriod ?? internal;
  const series = HORIZON_DATA[current];
  const currentPath = React.useMemo(() => buildStepPath(series.points, false), [series.points]);
  const previousPath = React.useMemo(() => buildStepPath(series.points, true), [series.points]);

  const activePoint = hoveredIdx !== null ? series.points[hoveredIdx] : null;
  const highlightPoint = activePoint ?? series.points[4];

  const select = (p: ChartHorizon) => {
    if (controlledPeriod === undefined) setInternal(p);
    setHoveredIdx(null);
    onPeriodChange?.(p);
  };

  const handleExportCsv = () => {
    const rows = [
      'Period,Current,Previous,Delta',
      ...series.points.map(p => `${p.label},${p.currentVal},${p.previousVal},${p.delta}`)
    ].join('\n');
    try {
      navigator.clipboard?.writeText(rows);
    } catch {
      // ignore
    }
    setCsvFeedback(true);
    setTimeout(() => setCsvFeedback(false), 1800);
  };

  const pad = density === 'tight' ? 'p-4' : density === 'normal' ? 'p-5' : 'p-6';
  const dotCenterX = highlightPoint.x + (highlightPoint.x === 570 ? 35 : 47.5);
  const tooltipPct = Math.min(Math.max((dotCenterX / 640) * 100, 14), 86);

  return (
    <div
      data-nftr-component="step-line-chart-card"
      data-density={density}
      className={cn(
        'nftr-surface-elevated flex w-full flex-col justify-between gap-5 rounded-[12px]',
        pad,
        className
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[13px] font-medium text-[var(--nftr-text-secondary)]">
            {activePoint ? `${title} · ${activePoint.label}` : title}
          </p>
          <p className="mt-1 text-[28px] font-semibold leading-8 tracking-[-0.02em] tabular-nums text-[var(--nftr-text-strong)]">
            {activePoint ? activePoint.currentVal : series.headline}
          </p>
          <p className="mt-1.5 text-[12px] text-[var(--nftr-text-secondary)]">
            <span className="font-medium text-[var(--nftr-status-positive)]">
              {activePoint ? activePoint.delta : series.delta}
            </span>{' '}
            {activePoint ? `vs. ${activePoint.previousVal} prev period` : series.subtitle}
          </p>
        </div>

        <div className="flex flex-col items-end gap-2">
          <div className="inline-flex rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
            {(['daily', 'weekly', 'monthly', 'yearly'] as const).map(h => (
              <button
                key={h}
                type="button"
                onClick={() => select(h)}
                className={cn(
                  'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium capitalize transition-all',
                  current === h
                    ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                    : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                {h}
              </button>
            ))}
          </div>

          {showLegend && (
            <div className="flex items-center gap-4 text-[12px] text-[var(--nftr-text-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-1)]" />
                Current period
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--nftr-chart-4)]" />
                Previous period
              </span>
            </div>
          )}
        </div>
      </div>

      <div
        className="relative pt-5"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {showTooltip && (
          <div
            style={{ left: `${tooltipPct}%` }}
            className="pointer-events-none absolute top-0 z-10 -translate-x-1/2 whitespace-nowrap rounded-[6px] bg-[var(--nftr-text-strong)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--nftr-surface-canvas)] shadow-sm transition-all duration-150"
          >
            {highlightPoint.currentVal} · {highlightPoint.label} ({highlightPoint.delta})
          </div>
        )}
        <svg viewBox="0 0 640 165" className="h-[175px] w-full overflow-visible">
          {[32, 74, 116, 158].map(y => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="640"
              y2={y}
              stroke="var(--nftr-border-subtle)"
              strokeWidth="1"
            />
          ))}

          {/* Active vertical guide */}
          <line
            x1={dotCenterX}
            y1="14"
            x2={dotCenterX}
            y2="160"
            stroke="var(--nftr-brand-primary)"
            strokeWidth="1"
            strokeDasharray="3 3"
            strokeOpacity={activePoint ? '0.65' : '0.28'}
          />

          <path d={previousPath} fill="none" stroke="var(--nftr-chart-4)" strokeWidth="1.5" />
          <path d={currentPath} fill="none" stroke="var(--nftr-chart-1)" strokeWidth="2.2" />

          {/* Previous point marker */}
          <circle
            cx={dotCenterX}
            cy={highlightPoint.prevY}
            r={activePoint ? '4' : '3'}
            fill="var(--nftr-chart-4)"
            stroke="var(--nftr-surface-canvas)"
            strokeWidth="1.5"
          />

          {/* Active current point marker */}
          <circle
            cx={dotCenterX}
            cy={highlightPoint.y}
            r={activePoint ? '5.5' : '4.5'}
            fill="var(--nftr-chart-1)"
            stroke="var(--nftr-surface-canvas)"
            strokeWidth="2"
          />

          {/* Interactive full-height hover bands */}
          {series.points.map((pt, idx) => {
            const w = idx === series.points.length - 1 ? 70 : 95;
            return (
              <rect
                key={pt.label}
                x={pt.x}
                y={0}
                width={w}
                height={165}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoveredIdx(idx)}
              />
            );
          })}
        </svg>

        <div className="mt-2 grid grid-cols-7 text-center text-[11px]">
          {series.points.map((pt, idx) => (
            <button
              key={pt.label}
              type="button"
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              className={cn(
                'cursor-pointer rounded px-1 py-0.5 transition-colors',
                hoveredIdx === idx
                  ? 'font-semibold text-[var(--nftr-brand-primary)]'
                  : 'text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]'
              )}
            >
              {pt.label}
            </button>
          ))}
        </div>
      </div>

      {showFooter && (
        <div className="flex items-center justify-between border-t border-[var(--nftr-border-subtle)] pt-3.5 text-[13px]">
          <button
            type="button"
            onClick={() => setHoveredIdx(prev => (prev === null ? 0 : (prev + 1) % series.points.length))}
            className="cursor-pointer font-medium text-[var(--nftr-text-strong)] transition-colors hover:text-[var(--nftr-brand-primary)]"
          >
            Inspect next period →
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="cursor-pointer text-[var(--nftr-text-secondary)] transition-colors hover:text-[var(--nftr-text-strong)]"
          >
            {csvFeedback ? 'CSV copied ✓' : 'Download CSV'}
          </button>
        </div>
      )}
    </div>
  );
}
