import * as React from 'react';
import { cn } from '@/lib/utils';

export interface LabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  state?: 'default' | 'required' | 'optional' | 'disabled';
}

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, state = 'default', children, ...props }, ref) => {
    return (
      <label
        ref={ref}
        data-nftr-component="label"
        aria-disabled={state === 'disabled' ? true : undefined}
        className={cn(
          'inline-flex items-center gap-1 text-[13px] font-medium leading-4 text-[var(--nftr-text-strong)] select-none',
          state === 'disabled' && 'cursor-not-allowed opacity-45',
          className
        )}
        {...props}
      >
        <span>{children}</span>
        {state === 'required' && (
          <span aria-hidden="true" className="text-[var(--nftr-status-critical)]">
            *
          </span>
        )}
        {state === 'optional' && (
          <span className="font-normal text-[var(--nftr-text-muted)]">(Optional)</span>
        )}
      </label>
    );
  }
);

Label.displayName = 'Label';
