---
name: nftr-ui
description: Build interfaces with NFTR Design System (541 tokens, 65 multi-density React components, 57 stroke-only icons, 3 surface looks, shadcn-compatible @nftr and @nftr-pro registries).
---

# NFTR UI — Official AI Agent Skill (v1.0)

Follow these exact rules whenever generating or editing UI with **NFTR UI**.

## 1. Core Design Principles (Non-Negotiable)
- **Zero Hardcoded Hex:** Always use `--nftr-*` variables from `nftr-tokens.css` (or Tailwind CSS v4 tokens via `nftr-tailwind.css`). Never write raw `#hex` colors inside components.
- **Default Density (`relaxed`):** Set `data-density="relaxed"` on `<html>` (or pass `density="relaxed"` to NFTR components) for modern desktop apps unless the user explicitly asks for `normal` or `tight`.
- **Calibrated Icon Strokes:** In Relaxed Mode, icons MUST be stroke-only at **`1.25px`** (`var(--nftr-icon-stroke)`) for `16–24px` icons and **`1px`** (`var(--nftr-icon-stroke-thin)`) for `<=14px` icons. Prefer `@nftr/icons` (`57` stroke-only Core Icons).
- **3 Official Surface Looks:**
  - `flat` (`.nftr-surface-flat`): quiet background (`--nftr-surface-flat`) + subtle hairline (`--nftr-border-subtle`).
  - `elevated` (`.nftr-surface-elevated`): primary card (`--nftr-surface-elevated`) + `--nftr-border-default` + `--nftr-effect-card-elevated-soft`.
  - `glass` (`.nftr-surface-glass`): translucent blur (`backdrop-filter: blur(16px)`) + `--nftr-border-glass` + `--nftr-effect-glass-surface`.
- **Tactile Controls & Double-Ring Focus:** Primary buttons use `--nftr-effect-button-primary-tactile` and `--nftr-effect-button-primary-focus` (2px white canvas offset + 2px crisp brand ring).
- **Quiet Sidebar Active State:** Default sidebar active rows use `--nftr-sidebar-item-active` (`#F2F2F2`) + strong text (`#0F0F0F`) + brand purple icon (`#7C39ED`).
- **Default Badges:** `PillBadge` defaults to `shape="outline"` with a 6px semantic status dot (`showDot={true}`).
- **Non-Neon Chart Palette:** Use `--nftr-chart-1` through `--nftr-chart-5` (`#7C39ED`, `#A78BFA`, `#6366F1`, `#60A5FA`, `#94A3B8`).

## 2. Registry Setup (`components.json`)
```json
{
  "registries": {
    "@nftr": "https://nftr-ui.emwaiem18.workers.dev/r/{name}.json",
    "@nftr-pro": "https://nftr-ui.emwaiem18.workers.dev/r/pro/{name}.json"
  }
}
```
Install tokens first:
```bash
npx shadcn@latest add @nftr/theme
```

## 3. Complete Component Catalog (65/65 Figma Masters)

### Free Open-Source (`@nftr` — 53 Registry Items)
- **Foundation:** `theme`, `utils`
- **Pure Atoms (7):** `avatar`, `kbd`, `label`, `separator`, `skeleton`, `slider`, `spinner`
- **Core Controls (6):** `button`, `icon-button`, `toggle`, `toggle-group`, `button-group`, `pill-badge`
- **Forms (9):** `input-field`, `select`, `textarea`, `checkbox`, `switch`, `radio`, `field`, `input-group`, `input-otp`
- **Navigation (5):** `sidebar-nav-item`, `top-rail-switcher`, `breadcrumb`, `tabs`, `pagination`
- **Cards & Content (9 packages / 10 masters):** `card`, `kpi-card`, `alert`, `app-integration-card`, `info-member-tile`, `accordion` (`Accordion` + `AccordionItem`), `collapsible`, `empty`, `onboarding-auth-card`
- **Overlays & Feedback (7):** `dialog`, `drawer`, `sheet`, `toast`, `popover`, `hover-card`, `tooltip`
- **Menus, Pickers & Chat (8 packages / 9 masters):** `dropdown-menu` (`DropdownMenu` + `DropdownMenuItem`), `context-menu`, `command`, `combobox`, `calendar`, `date-picker`, `chat-thread-row`, `chat-bubble`

### Pro Tier (`@nftr-pro` — 10 Registry Items / 12 Masters)
- **Tables & Meters:** `data-table` (`DataTable`, `TableToolbar`, `TableRow`), `progress-meters`
- **8 Chart Cards:** `step-line-chart-card`, `vertical-bar-chart-card`, `combo-bar-line-chart-card`, `area-chart-card`, `gauge-rings-card`, `heatmap-grid-card`, `sankey-scatter-card`, `acquisition-funnel-card`
