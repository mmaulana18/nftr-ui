import * as React from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: 'line' | 'avatar' | 'card' | 'table-row';
}

export function Skeleton({ className, shape = 'line', ...props }: SkeletonProps) {
  const pulse = 'animate-pulse motion-reduce:animate-none bg-[var(--nftr-surface-control)]';

  if (shape === 'avatar') {
    return (
      <div
        aria-hidden="true"
        data-nftr-component="skeleton"
        className={cn('h-10 w-10 rounded-full', pulse, className)}
        {...props}
      />
    );
  }

  if (shape === 'card') {
    return (
      <div
        aria-hidden="true"
        data-nftr-component="skeleton"
        className={cn(
          'flex w-full max-w-[320px] flex-col gap-3 rounded-[12px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-elevated)] p-5',
          className
        )}
        {...props}
      >
        <div className="flex items-center gap-3">
          <div className={cn('h-9 w-9 rounded-full', pulse)} />
          <div className="flex flex-1 flex-col gap-2">
            <div className={cn('h-3.5 w-2/3 rounded-[6px]', pulse)} />
            <div className={cn('h-3 w-1/3 rounded-[6px]', pulse)} />
          </div>
        </div>
        <div className={cn('h-3 w-full rounded-[6px]', pulse)} />
        <div className={cn('h-3 w-4/5 rounded-[6px]', pulse)} />
      </div>
    );
  }

  if (shape === 'table-row') {
    return (
      <div
        aria-hidden="true"
        data-nftr-component="skeleton"
        className={cn(
          'flex h-[52px] w-full items-center gap-4 border-b border-[var(--nftr-border-subtle)] px-4',
          className
        )}
        {...props}
      >
        <div className={cn('h-4 w-4 rounded-[4px]', pulse)} />
        <div className={cn('h-3.5 w-1/3 rounded-[6px]', pulse)} />
        <div className={cn('h-3.5 w-1/5 rounded-[6px]', pulse)} />
        <div className={cn('ml-auto h-3.5 w-16 rounded-[6px]', pulse)} />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      data-nftr-component="skeleton"
      className={cn('h-4 w-60 rounded-[6px]', pulse, className)}
      {...props}
    />
  );
}
