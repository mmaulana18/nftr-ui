# NFTR UI

Design System & Open-Code Component Registry berbasis Figma **`NFTR COMPONENT`** (Apple HIG Dual-Platform `macOS` + `iOS`, Multi-Density `tight | normal | relaxed`, 3 Surface Looks `flat | elevated | glass`).

## Struktur Folder

- `apps/docs/` — Website resmi dokumentasi, katalog komponen, preview `Normal ↔ Relaxed`, dan showcase `PulseGrid`.
- `packages/tokens/` — Pipeline ekspor `541` Figma Variables → W3C `.tokens.json` → `nftr-tokens.css` (Light + Dark).
- `packages/icons/` — `57` Core Icons NFTR stroke-only (mengikuti token `--nftr-icon-stroke`).
- `packages/registry/` — Rak katalog digital kompatibel `shadcn` CLI untuk namespace `@nftr` (Free MIT) dan `@nftr-pro` (Pro).
- `skills/nftr-ui/` — Paket Agent Skill (`SKILL.md`) untuk AI coding agent (Cursor, Claude Code, Antigravity, dll.).

## Perintah Utama

```bash
npm run tokens:build    # Generate nftr-tokens.css dari W3C JSON
npm run icons:build     # Generate komponen React dari SVG Core Icons
npm run registry:build  # Build katalog JSON /r/{name}.json
npm run docs:dev        # Jalankan website dokumentasi lokal
```
