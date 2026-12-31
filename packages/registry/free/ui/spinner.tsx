import * as React from 'react';
import { cn } from '@/lib/utils';

const SIZE_MAP = {
  sm: 16,
  md: 20,
  lg: 24
} as const;

export interface SpinnerProps extends React.SVGProps<SVGSVGElement> {
  size?: keyof typeof SIZE_MAP;
  tone?: 'primary' | 'muted';
  label?: string;
}

export function Spinner({
  size = 'md',
  tone = 'primary',
  label = 'Loading',
  className,
  ...props
}: SpinnerProps) {
  const px = SIZE_MAP[size];

  return (
    <svg
      role="status"
      aria-label={label}
      data-nftr-component="spinner"
      width={px}
      height={px}
      viewBox="0 0 20 20"
      fill="none"
      className={cn(
        'animate-spin motion-reduce:animate-none',
        tone === 'primary'
          ? 'text-[var(--nftr-brand-primary)]'
          : 'text-[var(--nftr-text-muted)]',
        className
      )}
      {...props}
    >
      <circle
        cx="10"
        cy="10"
        r="7.5"
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="var(--nftr-icon-stroke, 1.5)"
      />
      <path
        d="M17.5 10a7.5 7.5 0 0 0-7.5-7.5"
        stroke="currentColor"
        strokeWidth="var(--nftr-icon-stroke, 1.5)"
        strokeLinecap="round"
      />
    </svg>
  );
}
