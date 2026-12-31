'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputOTPProps {
  length?: number;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  helperText?: string;
  errorText?: string;
  density?: 'tight' | 'normal' | 'relaxed';
  disabled?: boolean;
  className?: string;
}

export function InputOTP({
  length = 6,
  value: controlledValue,
  defaultValue = '',
  onValueChange,
  helperText,
  errorText,
  density = 'relaxed',
  disabled = false,
  className
}: InputOTPProps) {
  const [internal, setInternal] = React.useState(defaultValue);
  const current = (controlledValue ?? internal).slice(0, length);
  const refs = React.useRef<(HTMLInputElement | null)[]>([]);
  const hasError = Boolean(errorText);

  const commit = (next: string) => {
    const clean = next.replace(/[^0-9a-zA-Z]/g, '').slice(0, length);
    if (controlledValue === undefined) setInternal(clean);
    onValueChange?.(clean);
  };

  const handleInput = (idx: number, char: string) => {
    const digits = current.padEnd(length, ' ').split('');
    digits[idx] = char.slice(-1) || ' ';
    const joined = digits.join('').replace(/\s+$/g, '');
    commit(joined);
    if (char && idx < length - 1) refs.current[idx + 1]?.focus();
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !current[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData('text');
    commit(pasted);
    const targetIdx = Math.min(length - 1, pasted.length);
    refs.current[targetIdx]?.focus();
  };

  return (
    <div data-nftr-component="input-otp" data-density={density} className={cn('flex flex-col gap-2', className)}>
      <div className={cn('inline-flex items-center', density === 'tight' ? 'gap-1.5' : 'gap-2.5')}>
        {Array.from({ length }).map((_, idx) => (
          <input
            key={idx}
            ref={el => {
              refs.current[idx] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            disabled={disabled}
            aria-label={`Digit ${idx + 1}`}
            value={current[idx]?.trim() ?? ''}
            onChange={e => handleInput(idx, e.target.value)}
            onKeyDown={e => handleKeyDown(idx, e)}
            onPaste={handlePaste}
            className={cn(
              'h-11 w-10 rounded-[8px] border bg-[var(--nftr-surface-elevated)] text-center font-mono text-[16px] font-semibold text-[var(--nftr-text-strong)] outline-none transition-all disabled:opacity-50',
              hasError
                ? 'border-[var(--nftr-status-critical)] focus:shadow-[var(--nftr-effect-macos-focus-ring-destructive)]'
                : 'border-[var(--nftr-border-default)] focus:border-[var(--nftr-border-focus)] focus:shadow-[var(--nftr-effect-macos-focus-ring)]'
            )}
          />
        ))}
      </div>
      {(errorText || helperText) && (
        <span
          className={cn(
            'text-[12px]',
            hasError ? 'text-[var(--nftr-status-critical)]' : 'text-[var(--nftr-text-muted)]'
          )}
        >
          {errorText ?? helperText}
        </span>
      )}
    </div>
  );
}
