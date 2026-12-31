# NFTR UI

**Design-system precision, owned in your codebase.**

NFTR UI is an open-code React + Tailwind CSS v4 design system synced directly from the **`NFTR COMPONENT`** Figma library—featuring **541 design tokens**, **65 multi-density components** (`tight | normal | relaxed`), **3 calibrated surface looks** (`flat | elevated | glass`), **57 stroke-only Core Icons**, and native **shadcn CLI + AI MCP** distribution.

## Highlights

- **100% Open Code (`@nftr` MIT + `@nftr-pro`):** Copy components directly into your repository via `npx shadcn@latest add @nftr/...` with zero opaque npm lock-in.
- **Multi-Density System:** Toggle `data-density="tight | normal | relaxed"` globally—including calibrated `1–1.25px` relaxed icon strokes.
- **Light + Dark Mode:** Calibrated Light tokens straight from Figma Free (1 Mode/Collection) paired with a high-contrast neutral-ink Dark Mode in `nftr-tokens.css`.
- **AI-Agent Native:** Ships with `skills/nftr-ui/SKILL.md` and `shadcn`-compatible MCP endpoints (`/r/index.json` & `/r/pro/index.json`).

## Quick Start (Local Development)

```bash
npm install
npm run tokens:build    # Export W3C JSON + nftr-tokens.css + nftr-tailwind.css
npm run icons:build     # Generate 57 SVGs + typed React icons (@nftr/icons)
npm run registry:build  # Build 53 @nftr + 10 @nftr-pro registry JSON items
npm run docs:dev        # Start docs site at http://localhost:3100
```

## Monorepo Structure

```text
nftr-ui/
├── apps/docs/           # Official Next.js 15 + Tailwind v4 docs & PulseGrid showcase (72 pages)
├── packages/tokens/     # 541 Figma Variables -> W3C JSON -> Light/Dark CSS
├── packages/icons/      # 57 stroke-only Core Icons (SVG + React)
├── packages/registry/   # shadcn-compatible @nftr (Free) & @nftr-pro (Pro) sources
└── skills/nftr-ui/      # Official SKILL.md for AI coding agents
```

## License

- Core tokens, 57 icons, and 53 `@nftr` components are licensed under the [MIT License](./LICENSE).
- `@nftr-pro` charts, Data Table, PulseGrid templates, and the Master Figma file are licensed under the NFTR Pro Commercial License.
