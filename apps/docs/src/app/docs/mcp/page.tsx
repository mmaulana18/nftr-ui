import Link from 'next/link';
import { DocsShell } from '@/components/docs-shell';
import { PillBadge } from '@/components/nftr';
import { CopyButton } from '@/components/copy-button';

const MCP_JSON = `{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["-y", "shadcn@latest", "mcp"]
    }
  }
}`;

const REGISTRY_JSON = `{
  "registries": {
    "@nftr": "https://nftr-ui.emwaiem18.workers.dev/r/{name}.json",
    "@nftr-pro": "https://nftr-ui.emwaiem18.workers.dev/r/pro/{name}.json"
  }
}`;

const SKILL_INSTALL = `npx skills add https://github.com/mmaulana18/nftr-ui`;

const SAMPLE_PROMPT = `Build an AI observability dashboard screen using NFTR UI (@nftr and @nftr-pro):
- Use data-density="relaxed" with 1.25px stroke icons from @nftr/icons (1px for <=14px)
- Use 0 hardcoded hex colors (only --nftr-* variables from nftr-tokens.css)
- Top row: 3 KpiCard instances (with-icon & sparkline)
- Main row: StepLineChartCard (weekly) aligned with Alert + Cluster Allocation ProgressMeters
- Bottom: DataTable with live search, cluster filter, and spend sort`;

export default function McpAndAgentDocsPage() {
  return (
    <DocsShell
      toc={[
        { id: 'overview', label: 'Overview' },
        { id: 'mcp', label: '1. Connect MCP Server' },
        { id: 'skill', label: '2. Install Agent Skill' },
        { id: 'prompts', label: '3. Example Prompts' }
      ]}
    >
      <div className="flex flex-col gap-7">
        <div className="flex items-center gap-2 text-[13px] text-[var(--nftr-text-muted)]">
          <Link href="/docs/installation" className="hover:text-[var(--nftr-text-strong)] no-underline">
            Docs
          </Link>
          <span>›</span>
          <span className="font-medium text-[var(--nftr-text-strong)]">AI Agent &amp; MCP</span>
        </div>

        <header id="overview" className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-[28px] font-semibold leading-8 tracking-[-0.02em] text-[var(--nftr-text-strong)]">
              AI Agent &amp; MCP Setup
            </h1>
            <PillBadge tone="purple" showDot>
              Cursor · Claude Code · Antigravity · VS Code
            </PillBadge>
          </div>
          <p className="text-[14px] leading-[var(--nftr-leading-14)] text-[var(--nftr-text-secondary)]">
            Teach your AI coding assistant every NFTR token, Multi-Density rule, and all 65
            components so it installs real NFTR primitives instead of generating generic UI.
          </p>
        </header>

        <section id="mcp" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            1. Configure @nftr Registry &amp; shadcn MCP
          </h2>
          <p className="text-[14px] text-[var(--nftr-text-secondary)]">
            First, ensure <code>components.json</code> registers <code>@nftr</code>:
          </p>
          <div className="overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)]">
            <div className="flex items-center justify-between border-b border-[var(--nftr-border-subtle)] px-4 py-2">
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">components.json</span>
              <CopyButton value={REGISTRY_JSON} />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-5 text-[var(--nftr-text-strong)]">
              <code>{REGISTRY_JSON}</code>
            </pre>
          </div>

          <p className="text-[14px] text-[var(--nftr-text-secondary)]">
            Then add the official shadcn MCP server to your editor (or run{' '}
            <code>npx shadcn@latest mcp init</code>):
          </p>
          <div className="overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)]">
            <div className="flex items-center justify-between border-b border-[var(--nftr-border-subtle)] px-4 py-2">
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">mcp.json</span>
              <CopyButton value={MCP_JSON} />
            </div>
            <pre className="overflow-x-auto p-4 font-mono text-[12px] leading-5 text-[var(--nftr-text-strong)]">
              <code>{MCP_JSON}</code>
            </pre>
          </div>
        </section>

        <section id="skill" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            2. Install the NFTR Agent Skill (SKILL.md)
          </h2>
          <p className="text-[14px] text-[var(--nftr-text-secondary)]">
            Install <code>skills/nftr-ui/SKILL.md</code> so AI agents enforce NFTR Relaxed Mode
            (<code>1–1.25px</code> stroke), 3 Surface Looks, and zero hardcoded hex colors automatically:
          </p>
          <div className="flex items-center justify-between rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)] px-4 py-3">
            <code className="font-mono text-[13px] font-medium text-[var(--nftr-text-strong)]">
              {SKILL_INSTALL}
            </code>
            <CopyButton value={SKILL_INSTALL} />
          </div>
        </section>

        <section id="prompts" className="flex flex-col gap-3">
          <h2 className="text-[18px] font-semibold text-[var(--nftr-text-strong)]">
            3. Ready-to-Use AI Prompt
          </h2>
          <div className="overflow-hidden rounded-[10px] border border-[var(--nftr-border-default)] bg-[var(--nftr-surface-flat)]">
            <div className="flex items-center justify-between border-b border-[var(--nftr-border-subtle)] px-4 py-2">
              <span className="font-mono text-[12px] text-[var(--nftr-text-muted)]">Prompt Example</span>
              <CopyButton value={SAMPLE_PROMPT} label="Copy Prompt" />
            </div>
            <pre className="overflow-x-auto whitespace-pre-wrap p-4 font-mono text-[12px] leading-6 text-[var(--nftr-text-strong)]">
              <code>{SAMPLE_PROMPT}</code>
            </pre>
          </div>
        </section>
      </div>
    </DocsShell>
  );
}
