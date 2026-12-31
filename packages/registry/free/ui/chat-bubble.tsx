import * as React from 'react';
import { cn } from '@/lib/utils';

export interface ChatBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  sender?: string;
  message: string;
  time?: string;
  direction?: 'incoming' | 'outgoing';
  density?: 'tight' | 'normal' | 'relaxed';
}

export function ChatBubble({
  sender,
  message,
  time,
  direction = 'incoming',
  density = 'relaxed',
  className,
  ...props
}: ChatBubbleProps) {
  const isOut = direction === 'outgoing';
  const pad = density === 'tight' ? 'px-3 py-2' : density === 'normal' ? 'px-3.5 py-2.5' : 'px-4 py-3';

  return (
    <div
      data-nftr-component="chat-bubble"
      data-direction={direction}
      data-density={density}
      className={cn('flex w-full flex-col gap-1', isOut ? 'items-end' : 'items-start', className)}
      {...props}
    >
      {(sender || time) && (
        <div className="flex items-center gap-2 px-1 text-[11px] text-[var(--nftr-text-muted)]">
          {sender && <span className="font-medium text-[var(--nftr-text-secondary)]">{sender}</span>}
          {time && <span className="font-mono">{time}</span>}
        </div>
      )}
      <div
        className={cn(
          'max-w-[360px] rounded-[12px] text-[13px] leading-[var(--nftr-leading-13)]',
          pad,
          isOut
            ? 'rounded-br-[4px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]'
            : 'rounded-bl-[4px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-primary)] shadow-[var(--nftr-effect-shadow-xs)]'
        )}
      >
        {message}
      </div>
    </div>
  );
}
