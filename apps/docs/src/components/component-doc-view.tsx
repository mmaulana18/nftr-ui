'use client';

import * as React from 'react';
import Link from 'next/link';
import { CheckIcon, SparklesIcon } from '@nftr/icons';
import { DocsShell } from '@/components/docs-shell';
import { Button, Kbd, PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DemoControls } from '@/components/demo-controls';
import { DemoStage } from '@/components/demo-stage';
import { useNftr } from '@/components/nftr-provider';
import { getComponentDoc } from '@/data/component-docs';
import { getComponentGuide, getSurfaceThemeCss } from '@/data/component-guides';
import { cn } from '@/lib/utils';

// Components that already render their own card/container surface directly on DemoStage
const SELF_CONTAINED_SLUGS = new Set([
  'app-sidebar',
  'card',
  'kpi-card',
  'onboarding-auth-card',
  'app-integration-card',
  'info-member-tile',
  'accordion',
  'collapsible',
  'empty',
  'alert',
  'toast',
  'command',
  'calendar',
  'chat-thread-row',
  'switch',
  'checkbox',
  'data-table',
  'step-line-chart-card',
  'vertical-bar-chart-card',
  'combo-bar-line-chart-card',
  'area-chart-card',
  'gauge-rings-card',
  'heatmap-grid-card',
  'sankey-scatter-card',
  'acquisition-funnel-card'
]);

export function ComponentDocView({ slug }: { slug: string }) {
  const doc = getComponentDoc(slug);
  const { density, surface, theme } = useNftr();
  const [sandboxTab, setSandboxTab] = React.useState<'preview' | 'code' | 'tokens'>('preview');
  const [installTab, setInstallTab] = React.useState<'cli' | 'manual' | 'mcp'>('cli');
  const [promptCopied, setPromptCopied] = React.useState(false);

  if (!doc) return null;

  const guide = getComponentGuide(doc);
  const surfaceCss = getSurfaceThemeCss(surface, theme);
  const relatedDocs = guide.relatedSlugs
    .map(s => getComponentDoc(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const fullAgentPrompt = `Install and wire NFTR UI "${doc.title}" (${doc.tier === 'pro' ? '@nftr-pro' : '@nftr'}):
1. Run: ${doc.installCmd}
2. Keep data-density="${density}" and surface look "${surface}" using --nftr-* tokens from nftr-tokens.css (0 hardcoded hex).
3. ${doc.aiPrompt}`;

  const copyAiPrompt = async () => {
    try {
      await navigator.clipboard.writeText(fullAgentPrompt);
      setPromptCopied(true);
      setTimeout(() => setPromptCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const isSelfContained = SELF_CONTAINED_SLUGS.has(doc.slug);

  return (
    <DocsShell
      toc={[
        { id: 'overview', label: 'Overview' },
        { id: 'preview', label: 'Interactive Preview' },
        { id: 'guidelines', label: 'Usage Guidelines' },
        { id: 'installation', label: 'Installation' },
        { id: 'prompt', label: 'AI Agent Prompt' },
        { id: 'api', label: 'API Reference' },
        { id: 'accessibility', label: 'Accessibility & Keys' },
        { id: 'theme-css', label: 'Active Surface CSS' },
        { id: 'related', label: 'Companion Components' }
      ]}
    >
      <div className="flex flex-col gap-9">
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
            <p className="max-w-[620px] text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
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

        {/* Interactive Preview Sandbox (no overflow-hidden so DatePicker / Popover / Combobox never clip) */}
        <section
          id="preview"
          className="relative rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)] shadow-[var(--nftr-effect-card-elevated-soft)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-t-[12px] border-b border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-4 py-2.5">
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
            <DemoStage className="flex min-h-[290px] items-center justify-center rounded-b-[12px] bg-[var(--nftr-surface-canvas)] px-6 py-10 sm:px-10">
              {isSelfContained ? (
                <div className="flex w-full items-center justify-center">
                  {doc.renderPreview(density)}
                </div>
              ) : (
                <div className="nftr-demo-surface-target flex w-fit max-w-full items-center justify-center rounded-[16px] border border-[var(--nftr-border-default)] px-7 py-6 transition-all sm:px-9 sm:py-7">
                  {doc.renderPreview(density)}
                </div>
              )}
            </DemoStage>
          )}

          {sandboxTab === 'code' && (
            <pre className="overflow-x-auto rounded-b-[12px] bg-[var(--nftr-surface-canvas)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)]">
              <code>{doc.codeSnippet}</code>
            </pre>
          )}

          {sandboxTab === 'tokens' && (
            <pre className="overflow-x-auto rounded-b-[12px] bg-[var(--nftr-surface-canvas)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-secondary)]">
              <code>{doc.tokensSummary}</code>
            </pre>
          )}
        </section>

        {/* Usage Guidelines (NFTR 2-column Best Practices vs Avoid) */}
        <section id="guidelines" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            Usage Guidelines
          </h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="nftr-surface-flat flex flex-col gap-3 rounded-[12px] p-5">
              <PillBadge tone="green" showDot className="w-fit">
                Best Practices
              </PillBadge>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[13px] leading-[20px] text-[var(--nftr-text-secondary)]">
                {guide.bestPractices.map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nftr-status-positive)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="nftr-surface-flat flex flex-col gap-3 rounded-[12px] p-5">
              <PillBadge tone="red" showDot className="w-fit">
                Avoid
              </PillBadge>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[13px] leading-[20px] text-[var(--nftr-text-secondary)]">
                {guide.avoid.map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nftr-status-critical)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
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

          <div className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
            <code className="overflow-x-auto font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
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
                    : fullAgentPrompt
              }
            />
          </div>
        </section>

        {/* AI Agent Prompt (Copy-Ready Instruction Box) */}
        <section id="prompt" className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
              AI Agent Prompt
            </h2>
            <PillBadge tone="purple" showDot>
              Cursor · Claude Code · Antigravity
            </PillBadge>
          </div>
          <div className="nftr-surface-flat flex flex-col gap-3 rounded-[12px] p-4">
            <div className="flex items-start justify-between gap-4">
              <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-[12px] leading-6 text-[var(--nftr-text-secondary)]">
                <code>{fullAgentPrompt}</code>
              </pre>
              <CopyButton value={fullAgentPrompt} />
            </div>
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

        {/* Accessibility & Keyboard */}
        <section id="accessibility" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            Accessibility &amp; Keyboard
          </h2>
          <div className="overflow-hidden rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-elevated)]">
            <div className="divide-y divide-[var(--nftr-border-subtle)]">
              {guide.keyboard.map(row => (
                <div
                  key={row.action}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-[13px]"
                >
                  <div className="flex items-center gap-1.5">
                    {row.keys.map(k => (
                      <Kbd key={k} tone="outline">
                        {k}
                      </Kbd>
                    ))}
                  </div>
                  <span className="text-[var(--nftr-text-secondary)]">{row.action}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-[var(--nftr-border-subtle)] bg-[var(--nftr-surface-flat)] px-5 py-3.5">
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0 text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
                {guide.a11yNotes.map(note => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="text-[var(--nftr-brand-primary)]">•</span>
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Active Surface CSS (Syncs live with Soft | Crisp | Glass & Light | Dark) */}
        <section id="theme-css" className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Active Surface CSS
              </h2>
              <p className="mt-0.5 text-[13px] text-[var(--nftr-text-secondary)]">
                Updates dynamically with your selected look (<strong>{surface}</strong> ·{' '}
                <strong>{theme}</strong>).
              </p>
            </div>
            <CopyButton value={surfaceCss} />
          </div>
          <pre className="overflow-x-auto rounded-[12px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] p-5 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)]">
            <code>{surfaceCss}</code>
          </pre>
        </section>

        {/* Companion Components */}
        {relatedDocs.length > 0 && (
          <section id="related" className="flex flex-col gap-3">
            <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
              Companion Components
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {relatedDocs.map(rel => (
                <Link
                  key={rel.slug}
                  href={`/docs/components/${rel.slug}`}
                  className="nftr-surface-elevated flex flex-col justify-between gap-3 rounded-[12px] p-4 transition-all hover:border-[var(--nftr-border-focus)] no-underline"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                      {rel.title}
                    </span>
                    <PillBadge tone={rel.tier === 'pro' ? 'purple' : 'green'} showDot>
                      {rel.tier === 'pro' ? 'Pro' : 'Free'}
                    </PillBadge>
                  </div>
                  <p className="text-[12px] leading-[18px] text-[var(--nftr-text-secondary)]">
                    {rel.description}
                  </p>
                  <span className="text-[12px] font-medium text-[var(--nftr-brand-primary)]">
                    Explore {rel.title} →
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </DocsShell>
  );
}
