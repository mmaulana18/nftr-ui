'use client';

import * as React from 'react';
import { CheckIcon, CopyIcon } from '@nftr/icons';
import { cn } from '@/lib/utils';

export function CopyButton({
  value,
  label,
  className
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={label ? `Copy ${label}` : 'Copy to clipboard'}
      className={cn(
        'inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-[7px] px-2 text-[12px] font-medium text-[var(--nftr-text-secondary)] transition-colors hover:bg-[var(--nftr-surface-control)] hover:text-[var(--nftr-text-strong)]',
        className
      )}
    >
      {copied ? (
        <CheckIcon size={14} className="text-[var(--nftr-status-positive)]" />
      ) : (
        <CopyIcon size={14} />
      )}
      {label ? <span>{copied ? 'Copied' : label}</span> : null}
    </button>
  );
}
