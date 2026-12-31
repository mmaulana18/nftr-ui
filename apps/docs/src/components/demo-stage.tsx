'use client';

import * as React from 'react';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

export interface DemoStageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Wrap inner content inside an interactive surface-preview container card */
  framed?: boolean;
}

export function DemoStage({
  framed = false,
  className,
  children,
  ...props
}: DemoStageProps) {
  const { density, surface, strokeEnabled } = useNftr();

  return (
    <div
      data-density={density}
      data-demo-surface={surface}
      data-demo-stroke={strokeEnabled ? 'on' : 'off'}
      className={cn('nftr-demo-stage', className)}
      {...props}
    >
      {framed ? (
        <div
          className={cn(
            'nftr-demo-surface-target flex w-full items-center justify-center rounded-[14px] border border-[var(--nftr-border-default)] p-6 transition-all'
          )}
        >
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
