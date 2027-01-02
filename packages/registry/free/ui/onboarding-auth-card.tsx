'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';

export type OnboardingStep = 'login' | 'register' | 'verify-otp' | 'workspace-setup';

export interface OnboardingAuthCardProps {
  brandName?: string;
  step?: OnboardingStep;
  defaultStep?: OnboardingStep;
  onStepChange?: (step: OnboardingStep) => void;
  showOAuth?: boolean;
  showStepProgress?: boolean;
  showSecurityBadges?: boolean;
  density?: 'tight' | 'normal' | 'relaxed';
  className?: string;
}

const STEPS: { id: OnboardingStep; title: string; subtitle: string; cta: string }[] = [
  { id: 'login', title: 'Sign in to workspace', subtitle: 'Access live telemetry, clusters, and billing controls.', cta: 'Continue with Email' },
  { id: 'register', title: 'Create your account', subtitle: 'Start streaming inference metrics across 14 global regions.', cta: 'Create Account' },
  { id: 'verify-otp', title: 'Verify your email', subtitle: 'Enter the 6-digit passcode sent to ops@pulsegrid.dev.', cta: 'Verify & Continue' },
  { id: 'workspace-setup', title: 'Name your workspace', subtitle: 'Configure your default region and Relaxed density preset.', cta: 'Launch Workspace' }
];

export function OnboardingAuthCard({
  brandName = 'PulseGrid',
  step: controlledStep,
  defaultStep = 'login',
  onStepChange,
  showOAuth = true,
  showStepProgress = true,
  showSecurityBadges = true,
  density = 'relaxed',
  className
}: OnboardingAuthCardProps) {
  const [internal, setInternal] = React.useState<OnboardingStep>(defaultStep);
  const current = controlledStep ?? internal;
  const stepIdx = STEPS.findIndex(s => s.id === current);
  const meta = STEPS[stepIdx] ?? STEPS[0];

  const goTo = (next: OnboardingStep) => {
    if (controlledStep === undefined) setInternal(next);
    onStepChange?.(next);
  };

  const pad = density === 'tight' ? 'p-5' : density === 'normal' ? 'p-6' : 'p-7';

  return (
    <div
      data-nftr-component="onboarding-auth-card"
      data-density={density}
      className={cn(
        'nftr-surface-elevated flex w-full max-w-[400px] flex-col gap-5 rounded-[16px]',
        pad,
        className
      )}
    >
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[var(--nftr-brand-primary)] font-mono text-[12px] font-semibold text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)]">
            {brandName.slice(0, 1)}
          </span>
          <span className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
            {brandName}
          </span>
        </div>
        {showStepProgress && (
          <div className="flex items-center gap-1.5">
            {STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                aria-label={s.title}
                onClick={() => goTo(s.id)}
                className={cn(
                  'h-1.5 cursor-pointer rounded-full transition-all',
                  idx === stepIdx
                    ? 'w-5 bg-[var(--nftr-brand-primary)]'
                    : 'w-2 bg-[#D4D4DC] dark:bg-[#3A3A46] hover:bg-[var(--nftr-text-muted)]'
                )}
              />
            ))}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">{meta.title}</h3>
        <p className="mt-1 text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
          {meta.subtitle}
        </p>
      </div>

      {showOAuth && (current === 'login' || current === 'register') && (
        <>
          <div className="grid grid-cols-2 gap-2.5">
            {['Google', 'GitHub'].map(provider => (
              <button
                key={provider}
                type="button"
                className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-[13px] font-medium text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)] hover:bg-[var(--nftr-surface-subtle)]"
              >
                {provider}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <span className="h-px flex-1 bg-[rgba(15,15,20,0.08)] dark:bg-[rgba(255,255,255,0.1)]" />
            <span className="text-[11px] font-medium text-[var(--nftr-text-muted)]">OR</span>
            <span className="h-px flex-1 bg-[rgba(15,15,20,0.08)] dark:bg-[rgba(255,255,255,0.1)]" />
          </div>
        </>
      )}

      {current === 'verify-otp' ? (
        <div className="flex justify-between gap-2">
          {['4', '8', '2', '9', '', ''].map((d, i) => (
            <input
              key={i}
              defaultValue={d}
              maxLength={1}
              aria-label={`Code digit ${i + 1}`}
              className="h-11 w-11 rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] text-center font-mono text-[16px] font-semibold text-[var(--nftr-text-strong)] outline-none focus:border-[var(--nftr-border-focus)] focus:shadow-[var(--nftr-effect-macos-focus-ring)]"
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <input
            type={current === 'workspace-setup' ? 'text' : 'email'}
            placeholder={
              current === 'workspace-setup' ? 'e.g. Core Inference Ops' : 'name@company.com'
            }
            className="h-9 w-full rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3.5 text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)] focus:border-[var(--nftr-border-focus)] focus:shadow-[var(--nftr-effect-macos-focus-ring)]"
          />
          {current !== 'workspace-setup' && (
            <input
              type="password"
              placeholder="Password"
              className="h-9 w-full rounded-[8px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] px-3.5 text-[13px] text-[var(--nftr-text-strong)] outline-none placeholder:text-[var(--nftr-text-muted)] focus:border-[var(--nftr-border-focus)] focus:shadow-[var(--nftr-effect-macos-focus-ring)]"
            />
          )}
        </div>
      )}

      <button
        type="button"
        onClick={() => goTo(STEPS[(stepIdx + 1) % STEPS.length].id)}
        className="h-9 w-full cursor-pointer rounded-[8px] bg-[var(--nftr-brand-primary)] text-[14px] font-medium text-[var(--nftr-text-inverse)] shadow-[var(--nftr-effect-button-primary-tactile)] transition-colors hover:bg-[var(--nftr-brand-primary-hover)]"
      >
        {meta.cta}
      </button>

      {showSecurityBadges && (
        <div className="flex items-center justify-center gap-3 text-[11px] text-[var(--nftr-text-muted)]">
          <span>SOC2 Type II</span>
          <span>·</span>
          <span>SSO Ready</span>
          <span>·</span>
          <span>Zero Lock-in</span>
        </div>
      )}
    </div>
  );
}
