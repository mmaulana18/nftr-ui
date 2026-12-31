import * as React from 'react';

export interface NftrIconProps extends React.SVGProps<SVGSVGElement> {
  /** Icon width & height in px (default: 20) */
  size?: number | string;
  /** Override stroke width. Defaults to NFTR density token (--nftr-icon-stroke, or --nftr-icon-stroke-thin when size <= 14) */
  strokeWidth?: number | string;
}

export function createNftrIcon(displayName: string, paths: readonly string[]) {
  const Icon = React.forwardRef<SVGSVGElement, NftrIconProps>(
    ({ size = 20, strokeWidth, className, ...props }, ref) => {
      const numericSize = typeof size === 'number' ? size : Number.parseFloat(String(size));
      const resolvedStroke =
        strokeWidth ??
        (!Number.isNaN(numericSize) && numericSize <= 14
          ? 'var(--nftr-icon-stroke-thin, 1)'
          : 'var(--nftr-icon-stroke, 1.5)');

      return (
        <svg
          ref={ref}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={resolvedStroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden={props['aria-label'] ? undefined : true}
          className={className}
          {...props}
        >
          {paths.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </svg>
      );
    }
  );
  Icon.displayName = displayName;
  return Icon;
}
