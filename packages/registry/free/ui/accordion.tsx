'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export interface AccordionItemProps {
  question: string;
  answer: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function AccordionItem({
  question,
  answer,
  open: controlledOpen,
  defaultOpen = false,
  onOpenChange,
  density = 'relaxed',
  className
}: AccordionItemProps) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const isOpen = controlledOpen ?? internal;

  const toggle = () => {
    const next = !isOpen;
    if (controlledOpen === undefined) setInternal(next);
    onOpenChange?.(next);
  };

  const pad = density === 'tight' ? 'px-4 py-3' : density === 'normal' ? 'px-5 py-3.5' : 'px-5 py-4';

  return (
    <div
      data-nftr-component="accordion-item"
      data-state={isOpen ? 'open' : 'closed'}
      data-density={density}
      className={cn('border-b border-[var(--nftr-border-subtle)] last:border-b-0', className)}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={toggle}
        className={cn(
          'flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[14px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[var(--nftr-surface-flat)]',
          pad
        )}
      >
        <span>{question}</span>
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="var(--nftr-icon-stroke, 1.25)"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            'shrink-0 text-[var(--nftr-text-muted)] transition-transform duration-150',
            isOpen && 'rotate-180 text-[var(--nftr-brand-primary)]'
          )}
        >
          <path d="M5 7.5 L10 12.5 L15 7.5" />
        </svg>
      </button>
      {isOpen && (
        <div
          className={cn(
            'text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]',
            density === 'tight' ? 'px-4 pb-3' : 'px-5 pb-4'
          )}
        >
          {answer}
        </div>
      )}
    </div>
  );
}

export interface AccordionEntry {
  id: string;
  question: string;
  answer: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionEntry[];
  type?: 'single' | 'multiple';
  defaultOpenIds?: string[];
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

export function Accordion({
  items,
  type = 'single',
  defaultOpenIds,
  density = 'relaxed',
  className
}: AccordionProps) {
  const [openIds, setOpenIds] = React.useState<string[]>(
    defaultOpenIds ?? (items[0] ? [items[0].id] : [])
  );

  const toggle = (id: string) => {
    setOpenIds(prev => {
      const has = prev.includes(id);
      if (type === 'single') return has ? [] : [id];
      return has ? prev.filter(x => x !== id) : [...prev, id];
    });
  };

  return (
    <div
      data-nftr-component="accordion"
      data-density={density}
      className={cn(
        'overflow-hidden rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]',
        className
      )}
    >
      {items.map(item => (
        <AccordionItem
          key={item.id}
          question={item.question}
          answer={item.answer}
          open={openIds.includes(item.id)}
          onOpenChange={() => toggle(item.id)}
          density={density}
        />
      ))}
    </div>
  );
}
