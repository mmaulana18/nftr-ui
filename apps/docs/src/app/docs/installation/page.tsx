import Link from 'next/link';
import { DocsShell } from '@/components/docs-shell';
import { PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';

const COMPONENTS_JSON = `{
  "registries": {
    "@nftr": "https://nftr-ui.emwaiem18.workers.dev/r/{name}.json",
    "@nftr-pro": "https://nftr-ui.emwaiem18.workers.dev/r/pro/{name}.json"
  }
}`;

const CSS_IMPORT = `@import "tailwindcss";
@import "./styles/nftr-tailwind.css";`;

export default function InstallationPage() {
  return (
    <DocsShell
      toc={[
        { id: 'overview', label: 'Overview' },
        { id: 'registry', label: '1. Configure Registry' },
        { id: 'theme', label: '2. Install Theme Tokens' },
        { id: 'components', label: '3. Add Components' },
        { id: 'density', label: '4. Enable Relaxed Mode' }
      ]}
    >
      <div className="flex flex-col gap-7">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-[13px] text-[var(--nftr-text-muted)]">
          <Link href="/" className="hover:text-[var(--nftr-text-strong)] no-underline">
            Docs
          </Link>
          <span>/</span>
          <span className="font-medium text-[var(--nftr-text-strong)]">Installation</span>
        </div>

        <header id="overview" className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
              Installation
            </h1>
            <PillBadge tone="green" showDot>
              shadcn CLI Compatible
            </PillBadge>
          </div>
          <p className="text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
            NFTR UI distributes open-code components through a standard shadcn-compatible JSON
            registry. Once added, every file lives directly inside your project.
          </p>
        </header>

        <section id="registry" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            1. Add @nftr to components.json
          </h2>
          <p className="text-[14px] text-[var(--nftr-text-secondary)]">
            Register the <code>@nftr</code> namespace so the shadcn CLI and MCP server can discover
            NFTR components automatically:
          </p>
          <div className="overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)]">
            <div className="flex items-center justify-between border-b border-[var(--nftr-border-subtle)] px-4 py-2">
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">
                components.json
              </span>
              <CopyButton value={COMPONENTS_JSON} />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-5 text-[var(--nftr-text-strong)]">
              <code>{COMPONENTS_JSON}</code>
            </pre>
          </div>
        </section>

        <section id="theme" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            2. Install NFTR Theme Tokens (541 Variables)
          </h2>
          <div className="flex items-center justify-between rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
            <code className="font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
              npx shadcn@latest add @nftr/theme
            </code>
            <CopyButton value="npx shadcn@latest add @nftr/theme" />
          </div>
          <p className="text-[14px] text-[var(--nftr-text-secondary)]">
            Then import the Tailwind CSS v4 bridge inside your global stylesheet:
          </p>
          <div className="flex items-center justify-between rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
            <pre className="font-mono text-[12px] leading-5 text-[var(--nftr-text-strong)]">
              <code>{CSS_IMPORT}</code>
            </pre>
            <CopyButton value={CSS_IMPORT} />
          </div>
        </section>

        <section id="components" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            3. Add Your First Component
          </h2>
          <div className="flex items-center justify-between rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
            <code className="font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
              npx shadcn@latest add @nftr/button
            </code>
            <CopyButton value="npx shadcn@latest add @nftr/button" />
          </div>
          <p className="text-[13px] text-[var(--nftr-text-muted)]">
            Registry JSON endpoints are live at{' '}
            <Link href="/r/index.json" className="text-[var(--nftr-brand-primary)] underline">
              /r/index.json
            </Link>
            ,{' '}
            <Link href="/r/theme.json" className="text-[var(--nftr-brand-primary)] underline">
              /r/theme.json
            </Link>
            , and{' '}
            <Link href="/r/button.json" className="text-[var(--nftr-brand-primary)] underline">
              /r/button.json
            </Link>
            .
          </p>
        </section>

        <section id="density" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            4. Enable Multi-Density (Relaxed Default)
          </h2>
          <p className="text-[14px] text-[var(--nftr-text-secondary)]">
            Set <code>data-density=&quot;relaxed&quot;</code> on your root <code>&lt;html&gt;</code>{' '}
            element to activate generous card padding (24px), calm line-heights, and calibrated{' '}
            <code>1–1.25px</code> icon strokes globally.
          </p>
        </section>
      </div>
    </DocsShell>
  );
}
