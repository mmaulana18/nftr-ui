'use client';

import * as React from 'react';
import Link from 'next/link';
import { CheckIcon, PlusIcon, SparklesIcon } from '@nftr/icons';
import { DocsShell } from '@/components/docs-shell';
import { Button, PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DensitySwitcher } from '@/components/density-switcher';
import { useNftr } from '@/components/nftr-provider';
import { cn } from '@/lib/utils';

const BUTTON_CODE_SNIPPET = `import { Button } from '@/components/nftr/button';
import { SparklesIcon } from '@nftr/icons';

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button variant="primary" density="relaxed">
        <SparklesIcon size={16} />
        Deploy Cluster
      </Button>
      <Button variant="secondary" density="relaxed">
        Add Endpoint
      </Button>
    </div>
  );
}`;

const AI_PROMPT = `Install and use the NFTR UI Button component (@nftr/button) with density="relaxed", tactile shadows (--nftr-effect-button-primary-tactile), WCAG double-ring focus (--nftr-effect-button-primary-focus), and 1.25px stroke icons from @nftr/icons. Never hardcode hex colors.`;

const TOKEN_SUMMARY = `--nftr-brand-primary: #7C39ED
--nftr-effect-button-primary-tactile: inset 0 1px 1px white/22, ...
--nftr-effect-button-primary-focus: 0 0 0 2px #FFFFFF, 0 0 0 4px #7C39ED
--nftr-control-padding-x (relaxed): 20px
--nftr-icon-stroke (relaxed): 1.25`;

export default function ButtonDocsPage() {
  const { density } = useNftr();
  const [sandboxTab, setSandboxTab] = React.useState<'preview' | 'code' | 'tokens'>('preview');
  const [installTab, setInstallTab] = React.useState<'cli' | 'manual' | 'mcp'>('cli');
  const [promptCopied, setPromptCopied] = React.useState(false);

  const copyAiPrompt = async () => {
    try {
      await navigator.clipboard.writeText(AI_PROMPT);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <DocsShell
      toc={[
        { id: 'overview', label: 'Overview' },
        { id: 'preview', label: 'Interactive Preview' },
        { id: 'installation', label: 'Installation' },
        { id: 'api', label: 'API Reference' }
      ]}
    >
      <div className="flex flex-col gap-7">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] text-[var(--nftr-text-muted)]">
          <Link href="/docs/installation" className="hover:text-[var(--nftr-text-strong)] no-underline">
            Docs
          </Link>
          <span>›</span>
          <Link href="/components" className="hover:text-[var(--nftr-text-strong)] no-underline">
            Components
          </Link>
          <span>›</span>
          <span className="font-medium text-[var(--nftr-text-strong)]">Button</span>
        </div>

        {/* Component Header Row */}
        <header id="overview" className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3">
              <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
                Button
              </h1>
              <PillBadge tone="green" showDot>
                @nftr · Free MIT
              </PillBadge>
            </div>
            <p className="max-w-[580px] text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
              Tactile action triggers calibrated for Tight, Normal, and Relaxed densities with
              double-ring WCAG focus and 1.25px stroke icons.
            </p>
          </div>

          <Button variant="secondary" size="md" density={density} onClick={copyAiPrompt}>
            {promptCopied ? (
              <CheckIcon size={15} className="text-[var(--nftr-status-positive)]" />
            ) : (
              <SparklesIcon size={15} />
            )}
            {promptCopied ? 'Prompt Copied' : 'Copy AI Prompt'}
          </Button>
        </header>

        {/* Interactive Preview Sandbox */}
        <section
          id="preview"
          className="overflow-hidden rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-4 py-2.5">
            <div className="inline-flex rounded-[8px] border border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-control)] p-1">
              {(['preview', 'code', 'tokens'] as const).map(tab => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSandboxTab(tab)}
                  className={cn(
                    'cursor-pointer rounded-[6px] px-3 py-1 text-[12px] font-medium capitalize transition-all',
                    sandboxTab === tab
                      ? 'bg-[var(--nftr-surface-elevated)] text-[var(--nftr-text-strong)] shadow-[var(--nftr-effect-button-secondary-tactile)]'
                      : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <DensitySwitcher />
              <CopyButton value={BUTTON_CODE_SNIPPET} />
            </div>
          </div>

          {sandboxTab === 'preview' && (
            <div className="flex flex-col items-center justify-center gap-5 bg-[var(--nftr-surface-canvas)] px-8 py-12">
              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Button variant="primary" size="md" density={density}>
                  <SparklesIcon size={16} />
                  Deploy Cluster
                </Button>
                <Button variant="secondary" size="md" density={density}>
                  <PlusIcon size={16} />
                  Add Endpoint
                </Button>
                <Button variant="subtle" size="md" density={density}>
                  Subtle Action
                </Button>
                <Button variant="ghost" size="md" density={density}>
                  Ghost
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3.5">
                <Button variant="primary" size="sm" density={density}>
                  Small
                </Button>
                <Button variant="primary" size="md" density={density} forceFocus>
                  Focused
                </Button>
                <Button variant="primary" size="lg" density={density}>
                  Large Tactile
                </Button>
                <Button variant="primary" size="md" density={density} disabled>
                  Disabled
                </Button>
              </div>
            </div>
          )}

          {sandboxTab === 'code' && (
            <pre className="overflow-x-auto bg-[var(--nftr-surface-canvas)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)]">
              <code>{BUTTON_CODE_SNIPPET}</code>
            </pre>
          )}

          {sandboxTab === 'tokens' && (
            <pre className="overflow-x-auto bg-[var(--nftr-surface-canvas)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-secondary)]">
              <code>{TOKEN_SUMMARY}</code>
            </pre>
          )}
        </section>

        {/* Installation */}
        <section id="installation" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">Installation</h2>
          <div className="flex gap-6 border-b border-[var(--nftr-border-subtle)]">
            {(
              [
                ['cli', 'CLI (Recommended)'],
                ['manual', 'Manual Registry JSON'],
                ['mcp', 'MCP Prompt']
              ] as const
            ).map(([k, lbl]) => (
              <button
                key={k}
                type="button"
                onClick={() => setInstallTab(k)}
                className={cn(
                  'cursor-pointer border-b-2 pb-2 text-[13px] font-medium transition-colors',
                  installTab === k
                    ? 'border-[var(--nftr-brand-primary)] text-[var(--nftr-brand-primary)]'
                    : 'border-transparent text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                )}
              >
                {lbl}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
            <code className="font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
              {installTab === 'cli' && 'npx shadcn@latest add @nftr/button'}
              {installTab === 'manual' && 'GET /r/button.json -> src/components/nftr/button.tsx'}
              {installTab === 'mcp' && 'Add @nftr/button with density="relaxed" to my page'}
            </code>
            <CopyButton
              value={
                installTab === 'cli'
                  ? 'npx shadcn@latest add @nftr/button'
                  : installTab === 'manual'
                    ? 'https://nftr.ui/r/button.json'
                    : AI_PROMPT
              }
            />
          </div>
        </section>

        {/* API Reference */}
        <section id="api" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">API Reference</h2>
          <div className="overflow-hidden rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]">
            <table className="w-full border-collapse text-left text-[13px]">
              <thead>
                <tr className="border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] text-[12px] text-[var(--nftr-text-muted)]">
                  <th className="px-5 py-3 font-medium">Prop</th>
                  <th className="px-5 py-3 font-medium">Type</th>
                  <th className="px-5 py-3 font-medium">Default</th>
                  <th className="px-5 py-3 font-medium">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--nftr-border-subtle)]">
                {[
                  [
                    'variant',
                    '"primary" | "secondary" | "subtle" | "ghost" | "destructive"',
                    '"primary"',
                    'Visual style with calibrated tactile depth tokens'
                  ],
                  [
                    'density',
                    '"tight" | "normal" | "relaxed"',
                    '"relaxed"',
                    'Controls horizontal padding & icon stroke thickness'
                  ],
                  [
                    'size',
                    '"sm" | "md" | "lg"',
                    '"md"',
                    'Height scale aligned to Apple HIG 4px grid'
                  ],
                  [
                    'disabled',
                    'boolean',
                    'false',
                    'Disables interaction and softens visual contrast'
                  ]
                ].map(([prop, type, def, desc]) => (
                  <tr key={prop}>
                    <td className="px-5 py-3 font-mono text-[12px] font-medium text-[var(--nftr-brand-primary)]">
                      {prop}
                    </td>
                    <td className="px-5 py-3 font-mono text-[12px] text-[var(--nftr-text-secondary)]">
                      {type}
                    </td>
                    <td className="px-5 py-3 font-mono text-[12px] text-[var(--nftr-text-strong)]">
                      {def}
                    </td>
                    <td className="px-5 py-3 text-[var(--nftr-text-secondary)]">{desc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </DocsShell>
  );
}
