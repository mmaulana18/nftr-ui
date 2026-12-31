'use client';

import * as React from 'react';
import Link from 'next/link';
import { CheckIcon, SparklesIcon, ZapIcon } from '@nftr/icons';
import { Accordion, Button, PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const PRO_CONFIG_SNIPPET = `{
  "registries": {
    "@nftr": "https://nftr-ui.emwaiem18.workers.dev/r/{name}.json",
    "@nftr-pro": {
      "url": "https://nftr-ui.emwaiem18.workers.dev/r/pro/{name}.json",
      "headers": {
        "Authorization": "Bearer \${NFTR_PRO_LICENSE_KEY}"
      }
    }
  }
}`;

const TIERS = [
  {
    name: 'Free Open Source',
    badge: '@nftr · MIT',
    price: '$0',
    regularPrice: undefined as string | undefined,
    period: 'Forever free',
    desc: 'Everything you need to build clean, multi-density apps with zero lock-in.',
    featured: false,
    cta: 'Start Free',
    href: '/docs/installation',
    external: false,
    features: [
      '541 Figma Variables (Light + Dark CSS)',
      '57 Stroke-Only Core Icons (@nftr/icons)',
      '53 Core Components (Atoms, Forms, Nav, Cards, Overlays, Chat)',
      'Tight / Normal / Relaxed Density Switcher',
      'shadcn CLI & MCP Server + SKILL.md included'
    ]
  },
  {
    name: 'Pro Individual',
    badge: 'Tester Access · @nftr-pro',
    price: '$1',
    regularPrice: '$99',
    period: 'Tester pricing · One-time',
    desc: 'Full data visualization suite, PulseGrid screens, and the Figma Master file at early tester pricing.',
    featured: true,
    cta: 'Get Tester Access ($1)',
    href: 'https://buy.polar.sh/polar_cl_qpi5rJxmgYJEdQBQSvXa8xlOq2ORsFCzsr75r1GcWSv',
    external: true,
    features: [
      'Everything in Free Open Source',
      'All 8 Pro Chart Cards (incl. 4-Horizon Step-Line Chart)',
      'Advanced Data Table, Toolbar, Row & Progress Meters',
      '3 Full PulseGrid Telemetry Screens (/blocks)',
      'Master Figma File (NFTR COMPONENT · 65 Masters / 631 Variants)'
    ]
  },
  {
    name: 'Pro Team',
    badge: 'Tester · Up to 10 Devs',
    price: '$1',
    regularPrice: '$299',
    period: 'Tester pricing · One-time',
    desc: 'For product teams testing multiple dashboards and client workspaces during public beta.',
    featured: false,
    cta: 'Get Team Tester ($1)',
    href: 'https://buy.polar.sh/polar_cl_KUbQLs7Vw10RImcIqzMkidD72KB8gwPjlVcN24YO23l',
    external: true,
    features: [
      'Everything in Pro Individual',
      'Licensed for up to 10 engineers & designers',
      'Shared team @nftr-pro registry license key',
      'Upcoming Insurtech CRM (8 screens) included free',
      'Priority GitHub issue support & commercial use'
    ]
  }
];

export default function PricingPage() {
  const { density } = useNftr();
  const [checkoutSuccess, setCheckoutSuccess] = React.useState(false);

  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('checkout') === 'success') {
      setCheckoutSuccess(true);
    }
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-[1200px] flex-col gap-14 px-6 py-14 lg:px-10">
      {checkoutSuccess && (
        <div className="nftr-surface-elevated flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--nftr-brand-primary)] px-5 py-4">
          <div className="flex items-center gap-3">
            <PillBadge tone="green" showDot>
              Payment Confirmed
            </PillBadge>
            <p className="text-[14px] font-medium text-[var(--nftr-text-strong)]">
              Thank you for testing NFTR Pro! Check your email from Polar.sh for your instant
              License Key and follow the setup below.
            </p>
          </div>
          <a
            href="#license-setup"
            className="text-[13px] font-medium text-[var(--nftr-brand-primary)] no-underline hover:underline"
          >
            Activate key ↓
          </a>
        </div>
      )}
      {/* Header */}
      <header className="flex flex-col items-center text-center">
        <PillBadge tone="purple" showDot>
          Beta Tester Pricing · $1 One-Time Pro Access
        </PillBadge>
        <h1 className="mt-4 max-w-[700px] text-[36px] font-semibold leading-[44px] tracking-[-0.03em] text-[var(--nftr-text-strong)] sm:text-[42px] sm:leading-[50px]">
          Start free with 53 components.
          <br />
          Test @nftr-pro today for $1.
        </h1>
        <p className="mt-4 max-w-[580px] text-[15px] leading-[var(--nftr-leading-16)] text-[var(--nftr-text-secondary)]">
          Public beta tester pricing while we validate checkout and license delivery. Pay once, own
          the source code forever.
        </p>
      </header>

      {/* 3 Pricing Cards */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {TIERS.map(tier => (
          <div
            key={tier.name}
            className={cn(
              'flex flex-col justify-between gap-6 rounded-[16px] p-7',
              tier.featured
                ? 'nftr-surface-elevated border-2 border-[var(--nftr-brand-primary)]'
                : 'nftr-surface-flat'
            )}
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                  {tier.name}
                </h2>
                <PillBadge tone={tier.featured ? 'purple' : 'neutral'} showDot={tier.featured}>
                  {tier.badge}
                </PillBadge>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-[38px] font-semibold leading-none tracking-[-0.03em] text-[var(--nftr-text-strong)]">
                  {tier.price}
                </span>
                {tier.regularPrice && (
                  <span className="text-[16px] font-medium text-[var(--nftr-text-muted)] line-through">
                    {tier.regularPrice}
                  </span>
                )}
                <span className="text-[13px] text-[var(--nftr-text-muted)]">{tier.period}</span>
              </div>

              <p className="text-[13px] leading-[var(--nftr-leading-13)] text-[var(--nftr-text-secondary)]">
                {tier.desc}
              </p>

              <ul className="mt-2 flex flex-col gap-2.5 text-[13px] text-[var(--nftr-text-primary)]">
                {tier.features.map(f => (
                  <li key={f} className="flex items-start gap-2.5">
                    <CheckIcon
                      size={15}
                      className="mt-0.5 shrink-0 text-[var(--nftr-brand-primary)]"
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {tier.external ? (
              <a
                href={tier.href}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                <Button
                  variant={tier.featured ? 'primary' : 'secondary'}
                  size="lg"
                  density={density}
                  className="w-full"
                >
                  {tier.featured && <SparklesIcon size={15} />}
                  {tier.cta}
                </Button>
              </a>
            ) : (
              <Link href={tier.href} className="no-underline">
                <Button
                  variant={tier.featured ? 'primary' : 'secondary'}
                  size="lg"
                  density={density}
                  className="w-full"
                >
                  {tier.featured && <SparklesIcon size={15} />}
                  {tier.cta}
                </Button>
              </Link>
            )}
          </div>
        ))}
      </section>

      {/* Zero-Friction License Activation */}
      <section
        id="license-setup"
        className="nftr-surface-elevated grid grid-cols-1 gap-6 rounded-[16px] p-7 lg:grid-cols-[1fr_1.15fr]"
      >
        <div className="flex flex-col justify-center gap-3">
          <PillBadge tone="green" showDot className="w-fit">
            Instant License Delivery · Powered by Polar.sh
          </PillBadge>
          <h2 className="text-[20px] font-semibold text-[var(--nftr-text-strong)]">
            Install @nftr-pro straight into your codebase
          </h2>
          <p className="text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
            After checkout, Polar.sh emails your instant license key and gives you a self-service
            customer portal for invoices and downloads. Add the key to{' '}
            <code>components.json</code> and run:
          </p>
          <div className="flex items-center justify-between rounded-[9px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-3.5 py-2.5">
            <code className="font-mono text-[12px] font-medium text-[var(--nftr-text-strong)]">
              npx shadcn@latest add @nftr-pro/step-line-chart-card
            </code>
            <CopyButton value="npx shadcn@latest add @nftr-pro/step-line-chart-card" />
          </div>
        </div>

        <div className="overflow-hidden rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)]">
          <div className="flex items-center justify-between border-b border-[var(--nftr-border-subtle)] px-4 py-2.5">
            <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--nftr-text-muted)]">
              <ZapIcon size={13} className="text-[var(--nftr-brand-primary)]" />
              components.json
            </span>
            <CopyButton value={PRO_CONFIG_SNIPPET} />
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)]">
            <code>{PRO_CONFIG_SNIPPET}</code>
          </pre>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto flex w-full max-w-[780px] flex-col gap-5">
        <div className="text-center">
          <h2 className="text-[22px] font-semibold text-[var(--nftr-text-strong)]">
            Frequently Asked Questions
          </h2>
        </div>
        <Accordion
          density={density}
          items={[
            {
              id: 'own',
              question: 'Do I own the source code after purchasing @nftr-pro?',
              answer:
                'Yes. All Pro charts, Data Tables, and PulseGrid templates install as readable TypeScript + Tailwind CSS v4 source files directly in your repository. You can use them across unlimited commercial projects.'
            },
            {
              id: 'figma',
              question: 'Is the Figma NFTR COMPONENT file included?',
              answer:
                'Yes. Both Pro Individual and Pro Team include the complete Figma file (541 Variables, 65 Masters / 631 Variants, 57 Core Icons, and PulseGrid Telemetry) structured to work even on Figma Free (1 Mode per Collection).'
            },
            {
              id: 'ai',
              question: 'Can Cursor, Claude Code, and Antigravity install NFTR components automatically?',
              answer:
                'Yes. NFTR ships with a full SKILL.md agent skill and shadcn-compatible MCP registry endpoints so AI coding assistants know every NFTR token, density rule, and component prop.'
            },
            {
              id: 'updates',
              question: 'Are future updates and templates included?',
              answer:
                'Yes—lifetime updates are included with your one-time license, including future chart refinements and upcoming dashboard templates.'
            }
          ]}
        />
      </section>
    </main>
  );
}
