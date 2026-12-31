import * as React from 'react';
import { cn } from '@/lib/utils';

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  label: string;
  htmlFor?: string;
  required?: boolean;
  optional?: boolean;
  helperText?: string;
  errorText?: string;
  state?: 'default' | 'error' | 'disabled';
  density?: 'tight' | 'normal' | 'relaxed';
}

export function Field({
  label,
  htmlFor,
  required,
  optional,
  helperText,
  errorText,
  state = 'default',
  density = 'relaxed',
  className,
  children,
  ...props
}: FieldProps) {
  const isError = state === 'error' || Boolean(errorText);
  const isDisabled = state === 'disabled';

  return (
    <div
      data-nftr-component="field"
      data-density={density}
      className={cn(
        'flex w-full flex-col',
        density === 'tight' ? 'gap-1' : 'gap-1.5',
        isDisabled && 'opacity-55',
        className
      )}
      {...props}
    >
      <label
        htmlFor={htmlFor}
        className="inline-flex items-center gap-1 text-[13px] font-medium leading-4 text-[var(--nftr-text-strong)]"
      >
        <span>{label}</span>
        {required && <span className="text-[var(--nftr-status-critical)]">*</span>}
        {optional && <span className="font-normal text-[var(--nftr-text-muted)]">(Optional)</span>}
      </label>
      {children}
      {(errorText || helperText) && (
        <span
          className={cn(
            'text-[12px] leading-4',
            isError ? 'text-[var(--nftr-status-critical)]' : 'text-[var(--nftr-text-muted)]'
          )}
        >
          {errorText ?? helperText}
        </span>
      )}
    </div>
  );
}
