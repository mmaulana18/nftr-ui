# Changelog

All notable changes to **NFTR UI** are documented in this file.

## [1.0.0] — 2026-12-31

### Added
- **Design Tokens (`@nftr/tokens`):** Automated W3C DTCG JSON & CSS pipeline exported from Figma `NFTR COMPONENT` (`541` Local Variables, `34` Text Styles, `15` Effect Styles including double-ring `button/primary-focus`, calibrated Light + Dark Mode, Multi-Density `tight | normal | relaxed`, 3 Surface Looks `flat | elevated | glass`, and Tailwind CSS v4 `@theme inline` bridge).
- **Stroke-Only Core Icons (`@nftr/icons`):** All `57` NFTR Core Icons across 5 categories exported to standalone SVGs and typed React components bound to `--nftr-icon-stroke` (`1.25px` relaxed, `1px` thin at `<=14px`).
- **Free Open-Source Registry (`@nftr` — 53 Items):** Complete `shadcn`-compatible static JSON registry covering `theme`, `utils`, and all **53 Free Figma Masters** (7 Pure Atoms, 6 Core Controls, 9 Forms, 5 Navigation, 10 Cards & Content, 7 Overlays & Feedback, 9 Menus/Pickers/Chat).
- **Pro Registry (`@nftr-pro` — 10 Packages / 12 Masters):** `DataTable` (`TableToolbar`, `TableRow`), `ProgressMeters`, and all **8 Chart Cards** (`StepLineChartCard`, `VerticalBarChartCard`, `ComboBarLineChartCard`, `AreaChartCard`, `GaugeRingsCard`, `HeatmapGridCard`, `SankeyScatterCard`, `AcquisitionFunnelCard`).
- **Official Docs & Live Showcase (`apps/docs` — 72 Static Pages):** Landing Page Beta (`/`), 3-Column Docs Shell (`/docs/installation`, `/docs/mcp`, `/docs/components/[slug]`), Searchable Catalog (`/components`), 57 Core Icons Explorer (`/icons`), 3 Full Interactive `PulseGrid Telemetry` Screens (`/blocks`), and Pricing (`/pricing`).
- **AI Coding Agent Ecosystem (`skills/nftr-ui/SKILL.md`):** Production Agent Skill & MCP setup guide for Cursor, Claude Code, Antigravity, and VS Code.
