'use client';

import * as React from 'react';
import Link from 'next/link';
import { CheckIcon, SparklesIcon } from '@nftr/icons';
import { DocsShell } from '@/components/docs-shell';
import { Button, PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DemoControls } from '@/components/demo-controls';
import { DemoStage } from '@/components/demo-stage';
import { useNftr } from '@/components/nftr-provider';
import { getComponentDoc } from '@/data/component-docs';
import { cn } from '@/lib/utils';

export function ComponentDocView({ slug }: { slug: string }) {
  const doc = getComponentDoc(slug);
  const { density } = useNftr();
  const [sandboxTab, setSandboxTab] = React.useState<'preview' | 'code' | 'tokens'>('preview');
  const [installTab, setInstallTab] = React.useState<'cli' | 'manual' | 'mcp'>('cli');
  const [promptCopied, setPromptCopied] = React.useState(false);

  if (!doc) return null;

  const copyAiPrompt = async () => {
    try {
      await navigator.clipboard.writeText(doc.aiPrompt);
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
          <span className="font-medium text-[var(--nftr-text-strong)]">{doc.title}</span>
        </div>

        {/* Header Row */}
        <header id="overview" className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
                {doc.title}
              </h1>
              <PillBadge tone={doc.tier === 'pro' ? 'purple' : 'green'} showDot>
                {doc.tier === 'pro' ? '@nftr-pro' : '@nftr · Free MIT'}
              </PillBadge>
            </div>
            <p className="max-w-[600px] text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
              {doc.description}
            </p>
          </div>

          <Button variant="secondary" size="md" density="relaxed" onClick={copyAiPrompt}>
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

            <div className="flex flex-wrap items-center gap-2">
              <DemoControls />
              <CopyButton value={doc.codeSnippet} />
            </div>
          </div>

          {sandboxTab === 'preview' && (
            <DemoStage className="flex min-h-[260px] items-center justify-center bg-[var(--nftr-surface-canvas)] px-6 py-10 sm:px-10">
              {doc.category === 'Pro Tables & Charts' && doc.slug !== 'progress-meters' ? (
                <div className="flex w-full max-w-[780px] items-center justify-center">
                  {doc.renderPreview(density)}
                </div>
              ) : ['card', 'kpi-card', 'onboarding-auth-card', 'app-integration-card'].includes(
                  doc.slug
                ) ? (
                <div className="flex w-full max-w-[780px] items-center justify-center">
                  {doc.renderPreview(density)}
                </div>
              ) : (
                <div className="nftr-demo-surface-target flex w-full max-w-[780px] items-center justify-center rounded-[16px] border border-[var(--nftr-border-default)] px-6 py-9 transition-all sm:px-10">
                  {doc.renderPreview(density)}
                </div>
              )}
            </DemoStage>
          )}

          {sandboxTab === 'code' && (
            <pre className="overflow-x-auto bg-[var(--nftr-surface-canvas)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)]">
              <code>{doc.codeSnippet}</code>
            </pre>
          )}

          {sandboxTab === 'tokens' && (
            <pre className="overflow-x-auto bg-[var(--nftr-surface-canvas)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-secondary)]">
              <code>{doc.tokensSummary}</code>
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
              {installTab === 'cli' && doc.installCmd}
              {installTab === 'manual' &&
                `GET /r/${doc.tier === 'pro' ? 'pro/' : ''}${doc.slug}.json -> src/components/nftr/${doc.slug}.tsx`}
              {installTab === 'mcp' &&
                `Add @nftr${doc.tier === 'pro' ? '-pro' : ''}/${doc.slug} to my current screen`}
            </code>
            <CopyButton
              value={
                installTab === 'cli'
                  ? doc.installCmd
                  : installTab === 'manual'
                    ? `https://nftr-ui.emwaiem18.workers.dev/r/${doc.tier === 'pro' ? 'pro/' : ''}${doc.slug}.json`
                    : doc.aiPrompt
              }
            />
          </div>
        </section>

        {/* API Reference */}
        <section id="api" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">API Reference</h2>
          <div className="overflow-x-auto rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]">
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
                {doc.props.map(([prop, type, def, desc]) => (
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
