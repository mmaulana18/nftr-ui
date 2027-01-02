'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CheckIcon, GlobeIcon, SparklesIcon, ZapIcon } from '@nftr/icons';
import { AppSidebar, Button, Kbd } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';
import { DemoControls } from '@/components/demo-controls';
import { DemoStage } from '@/components/demo-stage';
import { DOCS_SIDEBAR_SECTIONS } from '@/components/docs-shell';
import { useNftr } from '@/components/nftr-provider';
import { getComponentDoc } from '@/data/component-docs';
import { getComponentGuide, getSurfaceThemeCss } from '@/data/component-guides';
import { cn } from '@/lib/utils';

type PkgManager = 'npm' | 'pnpm' | 'bun';

export function ComponentDocView({ slug }: { slug: string }) {
  const pathname = usePathname();
  const doc = getComponentDoc(slug);
  const { density, surface, theme, toggleTheme } = useNftr();
  const [collapsed, setCollapsed] = React.useState(true);
  const [sandboxTab, setSandboxTab] = React.useState<'preview' | 'code' | 'tokens'>('preview');
  const [installTab, setInstallTab] = React.useState<'cli' | 'manual' | 'mcp'>('cli');
  const [pkgManager, setPkgManager] = React.useState<PkgManager>('npm');
  const [promptCopied, setPromptCopied] = React.useState(false);

  if (!doc) return null;

  const guide = getComponentGuide(doc);
  const surfaceCss = getSurfaceThemeCss(surface, theme);
  const relatedDocs = guide.relatedSlugs
    .map(s => getComponentDoc(s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  const pkgPrefix =
    pkgManager === 'pnpm' ? 'pnpm dlx' : pkgManager === 'bun' ? 'bunx --bun' : 'npx';
  const cliCommand = doc.installCmd.replace(/^npx\b/, pkgPrefix);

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

  return (
    <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 lg:grid-cols-[auto_1fr]">
      {/* Left Full-Height Icon-Only Collapsible Sidebar */}
      <div className="hidden lg:block">
        <AppSidebar
          sections={DOCS_SIDEBAR_SECTIONS}
          activeId={pathname}
          collapsed={collapsed}
          onCollapsedChange={setCollapsed}
          searchPlaceholder="Search..."
          className="sticky top-0 h-screen"
          header={
            <Link href="/" className="flex items-center gap-2 text-[var(--nftr-text-strong)] no-underline">
              <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[var(--nftr-brand-primary)] text-[var(--nftr-text-inverse)]">
                <ZapIcon size={13} />
              </span>
              <span className="text-[15px] font-semibold tracking-[-0.01em]">NFTR UI</span>
            </Link>
          }
          footer={
            <span className="text-[11px] font-medium text-[var(--nftr-text-muted)]">
              NFTR v1.0
            </span>
          }
          renderLink={({ href, className, children: linkChildren, onClick, title }) => (
            <Link href={href} className={className} onClick={onClick} title={title}>
              {linkChildren}
            </Link>
          )}
        />
      </div>

      {/* Right Pane: Sticky Top Bar + Centered Editorial Full View */}
      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 bg-[var(--nftr-surface-canvas)]/88 px-6 backdrop-blur-md lg:px-10">
          <Link
            href="/components"
            className="inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-[13px] font-medium text-[var(--nftr-text-secondary)] transition-colors hover:bg-[#F4F4F6] hover:text-[var(--nftr-text-strong)] dark:hover:bg-[#262630] no-underline"
          >
            <span>←</span>
            <span>All Components</span>
          </Link>

          <div className="flex shrink-0 items-center gap-2">
            <nav aria-label="Quick links" className="hidden items-center gap-4 pr-2 text-[13px] font-medium md:flex">
              <Link href="/docs/installation" className="text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)] no-underline">
                Docs
              </Link>
              <Link href="/icons" className="text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)] no-underline">
                Icons
              </Link>
              <Link href="/blocks" className="text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)] no-underline">
                Blocks
              </Link>
            </nav>

            <button
              type="button"
              onClick={toggleTheme}
              title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
              aria-label={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} mode`}
              className="flex h-8.5 w-8.5 cursor-pointer items-center justify-center rounded-[8px] bg-[#F4F4F6] text-[var(--nftr-text-strong)] transition-colors hover:bg-[#EAEAEF] dark:bg-[#1A1A21] dark:hover:bg-[#262630]"
            >
              <GlobeIcon size={15} />
            </button>

            <Link
              href="/pricing"
              className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] bg-[#F4F4F6] px-3 text-[12.5px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[#EAEAEF] dark:bg-[#1A1A21] dark:hover:bg-[#262630] no-underline"
            >
              <SparklesIcon size={13} className="text-[var(--nftr-brand-primary)]" />
              <span>Get Pro</span>
            </Link>

            <Link href="/docs/installation" className="no-underline">
              <Button variant="primary" size="sm" density="normal">
                Get Started
              </Button>
            </Link>
          </div>
        </header>

        {/* Centered Editorial Documentation Column */}
        <main className="mx-auto flex w-full max-w-[820px] flex-col gap-12 px-6 pb-20 pt-6">
          {/* 1. Breadcrumb + Hero Title + Inline CLI Bar */}
          <header id="overview" className="flex flex-col gap-4">
            <div className="flex items-center gap-2 text-[12.5px] text-[var(--nftr-text-muted)]">
              <Link href="/components" className="hover:text-[var(--nftr-text-strong)] no-underline">
                Components
              </Link>
              <span>›</span>
              <span className="capitalize">{doc.tier === 'pro' ? 'Data & Charts' : 'UI Component'}</span>
              <span>›</span>
              <span className="font-medium text-[var(--nftr-text-strong)]">{doc.title}</span>
            </div>

            <div>
              <h1 className="text-[32px] font-semibold leading-10 tracking-[-0.03em] text-[var(--nftr-text-strong)]">
                {doc.title}
              </h1>
              <p className="mt-2 max-w-[640px] text-[15px] leading-[24px] text-[var(--nftr-text-secondary)]">
                {doc.description}
              </p>
            </div>

            {/* Inline Quick Install + AI Prompt Action Strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 rounded-[10px] bg-[#F4F4F6] py-1.5 pr-1.5 pl-3.5 dark:bg-[#18181E]">
                <code className="truncate font-mono text-[12.5px] text-[var(--nftr-text-strong)]">
                  $ {cliCommand}
                </code>
                <CopyButton value={cliCommand} />
              </div>

              <button
                type="button"
                onClick={copyAiPrompt}
                className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-[10px] bg-[#F4F4F6] px-3.5 text-[12.5px] font-medium text-[var(--nftr-text-strong)] transition-colors hover:bg-[#E4E4EC] dark:bg-[#18181E] dark:hover:bg-[#262630]"
              >
                {promptCopied ? (
                  <CheckIcon size={14} className="text-[var(--nftr-status-positive)]" />
                ) : (
                  <SparklesIcon size={14} />
                )}
                <span>{promptCopied ? 'Prompt Copied' : 'Copy AI Prompt'}</span>
              </button>
            </div>
          </header>

          {/* 2. Full-Width Interactive Stage (NFTR 2-Zone Soft Tray + Pure Preview Canvas) */}
          <section
            id="preview"
            className="flex flex-col rounded-[18px] bg-[#F4F4F6] p-1.5 dark:bg-[#18181E]"
          >
            {/* Stage Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-2.5 py-2">
              <div className="inline-flex rounded-[9px] bg-[#EAEAEF] p-1 dark:bg-[#111115]">
                {(['preview', 'code', 'tokens'] as const).map(tab => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSandboxTab(tab)}
                    className={cn(
                      'cursor-pointer rounded-[7px] px-3 py-1 text-[12px] font-medium capitalize transition-all',
                      sandboxTab === tab
                        ? 'bg-[#FFFFFF] text-[var(--nftr-text-strong)] shadow-xs dark:bg-[#22222B]'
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

            {/* Stage Canvas */}
            {sandboxTab === 'preview' && (
              <DemoStage
                className={cn(
                  'flex min-h-[360px] items-center justify-center rounded-[13px] px-6 py-12 transition-colors sm:px-10',
                  surface === 'glass'
                    ? 'bg-white/75 backdrop-blur-md dark:bg-[#111115]/75'
                    : '!bg-[#FFFFFF] dark:!bg-[#111115]',
                  surface === 'crisp' && 'border border-[#E4E4E7] dark:border-[#2D2D38]'
                )}
              >
                <div className="flex w-full items-center justify-center">
                  {doc.renderPreview(density)}
                </div>
              </DemoStage>
            )}

            {sandboxTab === 'code' && (
              <pre className="m-0 overflow-x-auto rounded-[13px] bg-[#FFFFFF] p-5 font-mono text-[12.5px] leading-6 text-[var(--nftr-text-strong)] dark:bg-[#111115]">
                <code>{doc.codeSnippet}</code>
              </pre>
            )}

            {sandboxTab === 'tokens' && (
              <pre className="m-0 overflow-x-auto rounded-[13px] bg-[#FFFFFF] p-5 font-mono text-[12.5px] leading-6 text-[var(--nftr-text-secondary)] dark:bg-[#111115]">
                <code>{doc.tokensSummary}</code>
              </pre>
            )}
          </section>

          {/* 3. When to use / When not to use */}
          <section id="guidelines" className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                When to use
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[13.5px] leading-[21px] text-[var(--nftr-text-secondary)]">
                {guide.bestPractices.map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nftr-brand-primary)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="text-[16px] font-semibold text-[var(--nftr-text-strong)]">
                When not to use
              </h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0 text-[13.5px] leading-[21px] text-[var(--nftr-text-secondary)]">
                {guide.avoid.map(item => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nftr-text-muted)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 4. Installation */}
          <section id="installation" className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Installation
              </h2>
              <div className="inline-flex rounded-[8px] bg-[#F4F4F6] p-1 dark:bg-[#18181E]">
                {(['cli', 'manual', 'mcp'] as const).map(k => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setInstallTab(k)}
                    className={cn(
                      'cursor-pointer rounded-[6px] px-2.5 py-1 text-[12px] font-medium uppercase transition-all',
                      installTab === k
                        ? 'bg-[#FFFFFF] text-[var(--nftr-text-strong)] shadow-xs dark:bg-[#22222B]'
                        : 'text-[var(--nftr-text-secondary)] hover:text-[var(--nftr-text-strong)]'
                    )}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col rounded-[16px] bg-[#F4F4F6] p-1.5 dark:bg-[#18181E]">
              {installTab === 'cli' && (
                <div className="flex items-center gap-1 px-2.5 py-1.5">
                  {(['npm', 'pnpm', 'bun'] as PkgManager[]).map(pm => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => setPkgManager(pm)}
                      className={cn(
                        'cursor-pointer rounded-[6px] px-2.5 py-1 font-mono text-[11.5px] font-medium transition-colors',
                        pkgManager === pm
                          ? 'bg-[#FFFFFF] text-[var(--nftr-text-strong)] dark:bg-[#22222B]'
                          : 'text-[var(--nftr-text-muted)] hover:text-[var(--nftr-text-strong)]'
                      )}
                    >
                      {pm}
                    </button>
                  ))}
                </div>
              )}

              <div className="flex items-center justify-between gap-3 rounded-[11px] bg-[#FFFFFF] px-4 py-3 dark:bg-[#111115]">
                <code className="overflow-x-auto font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
                  {installTab === 'cli' && cliCommand}
                  {installTab === 'manual' &&
                    `GET /r/${doc.tier === 'pro' ? 'pro/' : ''}${doc.slug}.json -> src/components/nftr/${doc.slug}.tsx`}
                  {installTab === 'mcp' &&
                    `Add @nftr${doc.tier === 'pro' ? '-pro' : ''}/${doc.slug} to my current screen`}
                </code>
                <CopyButton
                  value={
                    installTab === 'cli'
                      ? cliCommand
                      : installTab === 'manual'
                        ? `https://nftr-ui.emwaiem18.workers.dev/r/${doc.tier === 'pro' ? 'pro/' : ''}${doc.slug}.json`
                        : fullAgentPrompt
                  }
                />
              </div>
            </div>
          </section>

          {/* 5. Usage & AI Agent Prompt */}
          <section id="usage" className="flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">Usage</h2>
            <div className="flex flex-col rounded-[16px] bg-[#F4F4F6] p-1.5 dark:bg-[#18181E]">
              <div className="flex items-center justify-between px-3 py-1.5">
                <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                  example.tsx
                </span>
                <CopyButton value={doc.codeSnippet} />
              </div>
              <pre className="m-0 overflow-x-auto rounded-[11px] bg-[#FFFFFF] p-4 font-mono text-[12.5px] leading-6 text-[var(--nftr-text-strong)] dark:bg-[#111115]">
                <code>{doc.codeSnippet}</code>
              </pre>
            </div>
          </section>

          <section id="prompt" className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                AI Agent Prompt
              </h2>
              <span className="text-[12px] text-[var(--nftr-text-muted)]">
                Cursor · Claude Code · Antigravity
              </span>
            </div>
            <div className="flex items-start justify-between gap-4 rounded-[14px] bg-[#F4F4F6] p-4 dark:bg-[#18181E]">
              <pre className="m-0 overflow-x-auto whitespace-pre-wrap font-mono text-[12px] leading-6 text-[var(--nftr-text-secondary)]">
                <code>{fullAgentPrompt}</code>
              </pre>
              <CopyButton value={fullAgentPrompt} />
            </div>
          </section>

          {/* 6. API Reference */}
          <section id="api" className="flex flex-col gap-3">
            <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
              API Reference
            </h2>
            <div className="overflow-x-auto rounded-[14px] bg-[#F4F4F6] p-1.5 dark:bg-[#18181E]">
              <table className="w-full border-collapse overflow-hidden rounded-[10px] bg-[#FFFFFF] text-left text-[13px] dark:bg-[#111115]">
                <thead>
                  <tr className="border-b border-[var(--nftr-border-subtle)] text-[12px] text-[var(--nftr-text-muted)]">
                    <th className="px-5 py-3 font-medium">Prop</th>
                    <th className="px-5 py-3 font-medium">Type</th>
                    <th className="px-5 py-3 font-medium">Default</th>
                    <th className="px-5 py-3 font-medium">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--nftr-border-subtle)]">
                  {doc.props.map(([prop, type, def, desc]) => (
                    <tr key={prop}>
                      <td className="px-5 py-3 font-mono text-[12px] font-semibold text-[var(--nftr-text-strong)]">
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

          {/* 7. Keyboard Interactions & Accessibility */}
          <section id="accessibility" className="flex flex-col gap-4">
            <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
              Keyboard &amp; Accessibility
            </h2>
            <div className="flex flex-col gap-2">
              {guide.keyboard.map(row => (
                <div
                  key={row.action}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[#F4F4F6] px-4 py-2.5 text-[13px] dark:bg-[#18181E]"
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
            <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[13px] leading-[20px] text-[var(--nftr-text-secondary)]">
              {guide.a11yNotes.map(note => (
                <li key={note} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--nftr-brand-primary)]" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 8. Active Surface CSS */}
          <section id="theme-css" className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                  Active Surface CSS
                </h2>
                <p className="mt-0.5 text-[13px] text-[var(--nftr-text-secondary)]">
                  Synced to <strong>{surface}</strong> · <strong>{theme}</strong> mode.
                </p>
              </div>
              <CopyButton value={surfaceCss} />
            </div>
            <pre className="m-0 overflow-x-auto rounded-[14px] bg-[#F4F4F6] p-4 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)] dark:bg-[#18181E]">
              <code>{surfaceCss}</code>
            </pre>
          </section>

          {/* 9. Related Components (2-Zone Soft Cards matching /components) */}
          {relatedDocs.length > 0 && (
            <section id="related" className="flex flex-col gap-4">
              <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
                Related
              </h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {relatedDocs.slice(0, 2).map(rel => (
                  <Link
                    key={rel.slug}
                    href={`/docs/components/${rel.slug}`}
                    className="group flex flex-col justify-between rounded-[18px] border border-transparent bg-[#F4F4F6] p-1.5 transition-all hover:border-[#D4D4DC] hover:bg-[#ECECF0] dark:bg-[#18181E] dark:hover:border-[#343442] dark:hover:bg-[#1F1F27] no-underline"
                  >
                    <div className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[13px] bg-[#FFFFFF] px-4 py-4 dark:bg-[#111115]">
                      {rel.renderPreview(density)}
                    </div>
                    <div className="flex items-center justify-between gap-3 px-3 pb-2 pt-3">
                      <div className="min-w-0">
                        <h3 className="truncate text-[14px] font-semibold text-[var(--nftr-text-strong)]">
                          {rel.title}
                        </h3>
                        <p className="truncate text-[12px] text-[var(--nftr-text-muted)]">
                          {rel.description}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#FFFFFF] text-[12px] font-medium text-[var(--nftr-text-secondary)] transition-colors group-hover:bg-[var(--nftr-brand-primary)] group-hover:text-[var(--nftr-text-inverse)] dark:bg-[#24242E]">
                        →
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
