import * as React from 'react';
import { cn } from '@/lib/utils';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItem[];
  density?: 'tight' | 'normal' | 'relaxed';
}

export function Breadcrumb({
  items,
  density = 'relaxed',
  className,
  ...props
}: BreadcrumbProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      data-nftr-component="breadcrumb"
      data-density={density}
      className={cn(
        'inline-flex flex-wrap items-center text-[13px] leading-4',
        density === 'tight' ? 'gap-1.5' : 'gap-2',
        className
      )}
      {...props}
    >
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={`${item.label}-${idx}`}>
            {idx > 0 && (
              <svg
                aria-hidden="true"
                width="13"
                height="13"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="var(--nftr-icon-stroke-thin, 1.25)"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[var(--nftr-text-muted)]"
              >
                <path d="M7.5 5 L12.5 10 L7.5 15" />
              </svg>
            )}
            {isLast || !item.href ? (
              <span
                aria-current={isLast ? 'page' : undefined}
                className={
                  isLast
                    ? 'font-medium text-[var(--nftr-text-strong)]'
                    : 'text-[var(--nftr-text-secondary)]'
                }
              >
                {item.label}
              </span>
            ) : (
              <a
                href={item.href}
                className="text-[var(--nftr-text-secondary)] transition-colors hover:text-[var(--nftr-text-strong)] no-underline"
              >
                {item.label}
              </a>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}
