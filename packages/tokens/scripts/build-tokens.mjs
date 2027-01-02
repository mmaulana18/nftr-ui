import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const rawPath = path.join(pkgRoot, 'src', 'figma-export.json');
const w3cDir = path.join(pkgRoot, 'src', 'w3c');
const distDir = path.join(pkgRoot, 'dist');

fs.mkdirSync(w3cDir, { recursive: true });
fs.mkdirSync(distDir, { recursive: true });

const data = JSON.parse(fs.readFileSync(rawPath, 'utf8'));

function slug(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function setNested(obj, pathParts, leaf) {
  let curr = obj;
  for (let i = 0; i < pathParts.length - 1; i++) {
    const key = pathParts[i];
    if (!curr[key] || typeof curr[key] !== 'object' || '$value' in curr[key]) {
      curr[key] = {};
    }
    curr = curr[key];
  }
  curr[pathParts[pathParts.length - 1]] = leaf;
}

function isUnitlessNumber(colName, varName) {
  const n = varName.toLowerCase();
  if (n.includes('weight')) return true;
  if (n.includes('opacity') || n.includes('alpha')) return true;
  if (n.includes('ratio') || n.includes('scale') || n.includes('z-index') || n.includes('columns')) return true;
  if (n.includes('icon-stroke')) return true;
  if (n.includes('smoothing')) return true;
  return false;
}

function formatFloat(val) {
  if (typeof val !== 'number') return String(val);
  const rounded = Number(val.toFixed(4));
  return String(rounded);
}

function formatCssValue(colName, v) {
  if (v.resolvedType === 'COLOR') {
    return v.resolved?.css || '#000000';
  }
  if (v.resolvedType === 'FLOAT') {
    const num = formatFloat(v.resolved);
    return isUnitlessNumber(colName, v.name) ? num : `${num}px`;
  }
  if (v.resolvedType === 'STRING') {
    const s = String(v.resolved ?? '');
    if (colName === 'typography' && v.name.includes('family')) {
      return `"${s}"`;
    }
    return s;
  }
  return String(v.resolved);
}

function w3cType(colName, v) {
  if (v.resolvedType === 'COLOR') return 'color';
  if (v.resolvedType === 'STRING') {
    return v.name.includes('family') ? 'fontFamily' : 'string';
  }
  if (v.resolvedType === 'FLOAT') {
    if (v.name.includes('weight')) return 'fontWeight';
    if (isUnitlessNumber(colName, v.name)) return 'number';
    return 'dimension';
  }
  return 'string';
}

function w3cValue(colName, v) {
  if (v.alias) {
    const refPath = [v.alias.collection, ...v.alias.name.split('/')].join('.');
    return `{${refPath}}`;
  }
  if (v.resolvedType === 'COLOR') return v.resolved?.hex || v.resolved?.css;
  if (v.resolvedType === 'FLOAT') {
    const num = Number(v.resolved.toFixed(4));
    return isUnitlessNumber(colName, v.name) ? num : `${num}px`;
  }
  return v.resolved;
}

// 1. Generate W3C DTCG JSON files per collection + bundle
const bundle = {
  $metadata: {
    sourceFile: data.sourceFile,
    exportedAt: data.exportedAt,
    counts: data.counts,
    standard: 'W3C Design Tokens Community Group (DTCG)'
  }
};

for (const col of data.collections) {
  const tree = {};
  for (const v of col.variables) {
    const leaf = {
      $type: w3cType(col.name, v),
      $value: w3cValue(col.name, v)
    };
    if (v.description) leaf.$description = v.description;
    if (v.alias) {
      leaf.$extensions = {
        'com.nftr.resolved': v.resolvedType === 'COLOR' ? v.resolved?.css : v.resolved
      };
    }
    setNested(tree, v.name.split('/'), leaf);
  }
  bundle[col.name] = tree;
  fs.writeFileSync(
    path.join(w3cDir, `${slug(col.name)}.tokens.json`),
    JSON.stringify({ [col.name]: tree }, null, 2) + '\n'
  );
}

// Export Text Styles & Effect Styles as W3C JSON too
const fontWeightMap = {
  Thin: 100,
  'Extra Light': 200,
  Light: 300,
  Regular: 400,
  Medium: 500,
  'Semi Bold': 600,
  SemiBold: 600,
  Bold: 700,
  'Extra Bold': 800,
  Black: 900
};

function effectToCss(effects) {
  const shadows = [];
  let backdropBlur = null;
  let layerBlur = null;

  for (const e of effects) {
    if (e.visible === false) continue;
    if (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW') {
      const inset = e.type === 'INNER_SHADOW' ? 'inset ' : '';
      const x = formatFloat(e.offset?.x ?? 0);
      const y = formatFloat(e.offset?.y ?? 0);
      const r = formatFloat(e.radius ?? 0);
      const s = formatFloat(e.spread ?? 0);
      const color = e.color?.css || 'rgba(0, 0, 0, 0.1)';
      shadows.push(`${inset}${x}px ${y}px ${r}px ${s}px ${color}`);
    } else if (e.type === 'BACKGROUND_BLUR') {
      backdropBlur = `blur(${formatFloat(e.radius ?? 0)}px)`;
    } else if (e.type === 'LAYER_BLUR') {
      layerBlur = `blur(${formatFloat(e.radius ?? 0)}px)`;
    }
  }
  return {
    boxShadow: shadows.length > 0 ? shadows.join(', ') : 'none',
    backdropBlur,
    layerBlur
  };
}

const stylesTree = { typographyStyles: {}, effectStyles: {} };
for (const ts of data.textStyles) {
  const lh = ts.lineHeight?.unit === 'PIXELS' ? `${formatFloat(ts.lineHeight.value)}px` : 'normal';
  const ls =
    ts.letterSpacing?.unit === 'PIXELS'
      ? `${formatFloat(ts.letterSpacing.value)}px`
      : ts.letterSpacing?.unit === 'PERCENT'
        ? `${formatFloat(ts.letterSpacing.value / 100)}em`
        : '0px';
  setNested(stylesTree.typographyStyles, ts.name.split('/'), {
    $type: 'typography',
    $value: {
      fontFamily: ts.fontFamily,
      fontWeight: fontWeightMap[ts.fontStyle] ?? 400,
      fontSize: `${formatFloat(ts.fontSize)}px`,
      lineHeight: lh,
      letterSpacing: ls
    }
  });
}
for (const es of data.effectStyles) {
  const parsed = effectToCss(es.effects);
  setNested(stylesTree.effectStyles, es.name.split('/'), {
    $type: 'shadow',
    $value: parsed.boxShadow,
    ...(parsed.backdropBlur ? { $extensions: { 'com.nftr.backdropFilter': parsed.backdropBlur } } : {})
  });
}
bundle.styles = stylesTree;

fs.writeFileSync(path.join(w3cDir, 'styles.tokens.json'), JSON.stringify(stylesTree, null, 2) + '\n');
fs.writeFileSync(path.join(w3cDir, 'nftr-all.tokens.json'), JSON.stringify(bundle, null, 2) + '\n');

// 2. Generate dist/nftr-tokens.css
const css = [];
css.push(`/* ==========================================================================`);
css.push(` * NFTR Design System — Generated CSS Tokens (v3.3)`);
css.push(` * Source: Figma "${data.sourceFile}" (${data.counts.variables} variables, ${data.counts.textStyles} text styles, ${data.counts.effectStyles} effect styles)`);
css.push(` * Auto-generated by packages/tokens/scripts/build-tokens.mjs — DO NOT EDIT MANUALLY`);
css.push(` * ========================================================================== */`);
css.push('');
css.push(':root {');
css.push('  color-scheme: light;');
css.push('  --nftr-font-sans: "Inter", -apple-system, BlinkMacSystemFont, "SF Pro", system-ui, sans-serif;');
css.push('  --nftr-font-mono: "JetBrains Mono", "SF Mono", ui-monospace, SFMono-Regular, monospace;');

for (const col of data.collections) {
  css.push('');
  css.push(`  /* --- Collection: ${col.name} (${col.count}) --- */`);
  for (const v of col.variables) {
    const varName = `--nftr-${slug(col.name)}-${slug(v.name)}`;
    if (v.alias) {
      const targetName = `--nftr-${slug(v.alias.collection)}-${slug(v.alias.name)}`;
      css.push(`  ${varName}: var(${targetName});`);
    } else {
      css.push(`  ${varName}: ${formatCssValue(col.name, v)};`);
    }
  }
}

// Semantic Shorthand Aliases (Light default)
const semCol = data.collections.find(c => c.name === 'semantic');
css.push('');
css.push('  /* --- Active Semantic Aliases (Light Mode Default) --- */');
for (const v of semCol.variables) {
  const shortName = `--nftr-${slug(v.name)}`;
  const fullName = `--nftr-semantic-${slug(v.name)}`;
  css.push(`  ${shortName}: var(${fullName});`);
}

// Effect Style Variables
css.push('');
css.push('  /* --- Effect Styles (14 Figma Local Effect Styles) --- */');
for (const es of data.effectStyles) {
  const parsed = effectToCss(es.effects);
  const key = slug(es.name);
  if (parsed.boxShadow !== 'none') {
    css.push(`  --nftr-effect-${key}: ${parsed.boxShadow};`);
  }
  if (parsed.backdropBlur) {
    css.push(`  --nftr-blur-${key}: ${parsed.backdropBlur};`);
  }
}

// Default Density = Normal (can be switched via data-density="tight" | "normal" | "relaxed")
css.push('');
css.push('  /* --- Active Density Tokens (Default: normal) --- */');
css.push('  --nftr-card-padding: var(--nftr-dimensions-density-normal-card-padding);');
css.push('  --nftr-card-gap: var(--nftr-dimensions-density-normal-card-gap);');
css.push('  --nftr-section-gap: var(--nftr-dimensions-density-normal-section-gap);');
css.push('  --nftr-page-margin: var(--nftr-dimensions-density-normal-page-margin);');
css.push('  --nftr-grid-gutter: var(--nftr-dimensions-density-normal-grid-gutter);');
css.push('  --nftr-control-padding-x: var(--nftr-dimensions-density-normal-control-padding-x);');
css.push('  --nftr-icon-stroke: var(--nftr-dimensions-density-normal-icon-stroke);');
css.push('  --nftr-icon-stroke-thin: var(--nftr-dimensions-density-relaxed-icon-stroke-thin);');
for (const sz of [12, 13, 14, 16, 18, 20, 24, 28, 32]) {
  css.push(`  --nftr-leading-${sz}: var(--nftr-typography-leading-normal-${sz});`);
}

// shadcn/ui interoperability bridge
css.push('');
css.push('  /* --- shadcn/ui Compatibility Bridge --- */');
css.push('  --background: var(--nftr-surface-canvas);');
css.push('  --foreground: var(--nftr-text-strong);');
css.push('  --card: var(--nftr-surface-elevated);');
css.push('  --card-foreground: var(--nftr-text-strong);');
css.push('  --popover: var(--nftr-surface-elevated);');
css.push('  --popover-foreground: var(--nftr-text-strong);');
css.push('  --primary: var(--nftr-brand-primary);');
css.push('  --primary-foreground: var(--nftr-text-inverse);');
css.push('  --secondary: var(--nftr-surface-control);');
css.push('  --secondary-foreground: var(--nftr-text-strong);');
css.push('  --muted: var(--nftr-surface-subtle);');
css.push('  --muted-foreground: var(--nftr-text-secondary);');
css.push('  --accent: var(--nftr-surface-control);');
css.push('  --accent-foreground: var(--nftr-text-strong);');
css.push('  --destructive: var(--nftr-status-critical);');
css.push('  --destructive-foreground: var(--nftr-text-inverse);');
css.push('  --border: var(--nftr-border-default);');
css.push('  --input: var(--nftr-border-default);');
css.push('  --ring: var(--nftr-border-focus);');
css.push('  --radius: var(--nftr-dimensions-macos-radius-md, 8px);');
css.push('}');
css.push('');

// Density overrides
for (const mode of ['tight', 'normal', 'relaxed']) {
  css.push(`[data-density="${mode}"] {`);
  css.push(`  --nftr-card-padding: var(--nftr-dimensions-density-${mode}-card-padding);`);
  css.push(`  --nftr-card-gap: var(--nftr-dimensions-density-${mode}-card-gap);`);
  css.push(`  --nftr-section-gap: var(--nftr-dimensions-density-${mode}-section-gap);`);
  css.push(`  --nftr-page-margin: var(--nftr-dimensions-density-${mode}-page-margin);`);
  css.push(`  --nftr-grid-gutter: var(--nftr-dimensions-density-${mode}-grid-gutter);`);
  css.push(`  --nftr-control-padding-x: var(--nftr-dimensions-density-${mode}-control-padding-x);`);
  css.push(`  --nftr-icon-stroke: var(--nftr-dimensions-density-${mode}-icon-stroke);`);
  if (mode === 'relaxed') {
    css.push(`  --nftr-icon-stroke-thin: var(--nftr-dimensions-density-relaxed-icon-stroke-thin);`);
  }
  for (const sz of [12, 13, 14, 16, 18, 20, 24, 28, 32]) {
    css.push(`  --nftr-leading-${sz}: var(--nftr-typography-leading-${mode}-${sz});`);
  }
  css.push('}');
  css.push('');
}

// Calibrated Dark Mode (companion to Figma Free 1-Mode Light semantic tokens)
css.push(`/* ==========================================================================`);
css.push(` * Dark Mode Calibration (NFTR v3.3 Companion to Figma Light Semantic Tokens)`);
css.push(` * ========================================================================== */`);
css.push(`.dark,`);
css.push(`[data-theme="dark"] {`);
css.push(`  color-scheme: dark;`);
css.push(`  --nftr-surface-canvas: #0B0B0E;`);
css.push(`  --nftr-surface-subtle: #131318;`);
css.push(`  --nftr-surface-flat: #121216;`);
css.push(`  --nftr-surface-elevated: #17171D;`);
css.push(`  --nftr-surface-glass: rgba(23, 23, 29, 0.74);`);
css.push(`  --nftr-surface-control: #1E1E26;`);
css.push(`  --nftr-surface-control-hover: #282832;`);
css.push(`  --nftr-surface-linked-record: rgba(45, 127, 249, 0.16);`);
css.push(`  --nftr-surface-scrim: rgba(0, 0, 0, 0.65);`);
css.push('');
css.push(`  --nftr-text-strong: #F5F5F7;`);
css.push(`  --nftr-text-primary: #E4E4EA;`);
css.push(`  --nftr-text-control: #D4D4DC;`);
css.push(`  --nftr-text-secondary: #A1A1AE;`);
css.push(`  --nftr-text-muted: #767685;`);
css.push(`  --nftr-text-inverse: #FFFFFF;`);
css.push('');
css.push(`  --nftr-border-default: #272730;`);
css.push(`  --nftr-border-subtle: #1D1D25;`);
css.push(`  --nftr-border-avatar: #2C2C36;`);
css.push(`  --nftr-border-dialog: rgba(255, 255, 255, 0.12);`);
css.push(`  --nftr-border-focus: #9B6BFF;`);
css.push(`  --nftr-border-glass: rgba(255, 255, 255, 0.14);`);
css.push('');
css.push(`  --nftr-brand-primary: #8B46FF;`);
css.push(`  --nftr-brand-primary-hover: #9E63FF;`);
css.push(`  --nftr-brand-accent: #A78BFA;`);
css.push(`  --nftr-action-primary: #4C96FF;`);
css.push('');
css.push(`  --nftr-sidebar-bg: #101014;`);
css.push(`  --nftr-sidebar-border: #1D1D25;`);
css.push(`  --nftr-sidebar-item-hover: #1B1B22;`);
css.push(`  --nftr-sidebar-item-active: #202029;`);
css.push(`  --nftr-sidebar-item-active-text: #F5F5F7;`);
css.push(`  --nftr-sidebar-text: #D4D4DC;`);
css.push(`  --nftr-sidebar-text-muted: #8E8E9E;`);
css.push('');
css.push(`  --nftr-status-positive: #34D947;`);
css.push(`  --nftr-status-warning: #FBC02D;`);
css.push(`  --nftr-status-warning-subtle: rgba(252, 180, 0, 0.16);`);
css.push(`  --nftr-status-critical: #FF4D79;`);
css.push(`  --nftr-status-critical-subtle: rgba(239, 48, 97, 0.18);`);
css.push('');
css.push(`  --nftr-chart-1: #9B6BFF;`);
css.push(`  --nftr-chart-2: #C4B5FD;`);
css.push(`  --nftr-chart-3: #818CF8;`);
css.push(`  --nftr-chart-4: #60A5FA;`);
css.push(`  --nftr-chart-5: #94A3B8;`);
css.push('');
css.push(`  --nftr-effect-card-elevated-soft: 0px 1px 2px 0px rgba(0, 0, 0, 0.4), 0px 8px 24px -4px rgba(0, 0, 0, 0.45);`);
css.push(`  --nftr-effect-button-secondary-tactile: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.08), 0px 1px 2px 0px rgba(0, 0, 0, 0.35);`);
css.push(`  --nftr-effect-glass-surface: inset 0px 1px 0px 0px rgba(255, 255, 255, 0.14), 0px 8px 20px -4px rgba(0, 0, 0, 0.45);`);
css.push(`}`);
css.push('');

// 3 Surface Looks Helper Classes
css.push(`/* ==========================================================================`);
css.push(` * 3 Official NFTR Surface Looks (flat | elevated | glass)`);
css.push(` * ========================================================================== */`);
css.push(`.nftr-surface-flat {`);
css.push(`  background-color: var(--nftr-surface-flat);`);
css.push(`  border: 1px solid var(--nftr-border-subtle);`);
css.push(`  box-shadow: none;`);
css.push(`}`);
css.push('');
css.push(`.nftr-surface-elevated {`);
css.push(`  background-color: var(--nftr-surface-elevated);`);
css.push(`  border: 1px solid var(--nftr-border-default);`);
css.push(`  box-shadow: var(--nftr-effect-card-elevated-soft);`);
css.push(`}`);
css.push('');
css.push(`.nftr-surface-glass {`);
css.push(`  background-color: var(--nftr-surface-glass);`);
css.push(`  border: 1px solid transparent;`);
css.push(`  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.9), inset 0 0 0 1px var(--nftr-border-glass), 0 0 0 1px rgba(24, 24, 27, 0.07), 0 10px 28px -8px rgba(15, 23, 42, 0.14);`);
css.push(`  backdrop-filter: blur(24px) saturate(1.6);`);
css.push(`  -webkit-backdrop-filter: blur(24px) saturate(1.6);`);
css.push(`}`);
css.push('');

// Typography Classes
css.push(`/* ==========================================================================`);
css.push(` * Typography Utility Classes (34 Figma Local Text Styles)`);
css.push(` * ========================================================================== */`);
for (const ts of data.textStyles) {
  const cls = `.nftr-text-${slug(ts.name)}`;
  const fam = ts.fontFamily.toLowerCase().includes('mono') ? 'var(--nftr-font-mono)' : 'var(--nftr-font-sans)';
  const weight = fontWeightMap[ts.fontStyle] ?? 400;
  const lh = ts.lineHeight?.unit === 'PIXELS' ? `${formatFloat(ts.lineHeight.value)}px` : 'normal';
  const ls =
    ts.letterSpacing?.unit === 'PIXELS' && Math.abs(ts.letterSpacing.value) > 0.001
      ? `${formatFloat(ts.letterSpacing.value)}px`
      : '0px';
  css.push(`${cls} {`);
  css.push(`  font-family: ${fam};`);
  css.push(`  font-size: ${formatFloat(ts.fontSize)}px;`);
  css.push(`  font-weight: ${weight};`);
  css.push(`  line-height: ${lh};`);
  css.push(`  letter-spacing: ${ls};`);
  css.push(`}`);
}
css.push('');

fs.writeFileSync(path.join(distDir, 'nftr-tokens.css'), css.join('\n'));

// 3. Generate Tailwind v4 @theme bridge
const tw = [];
tw.push(`/* NFTR Design System — Tailwind CSS v4 Theme Bridge */`);
tw.push(`@import "./nftr-tokens.css";`);
tw.push('');
tw.push('@theme inline {');
tw.push('  --font-sans: var(--nftr-font-sans);');
tw.push('  --font-mono: var(--nftr-font-mono);');
tw.push('  --color-background: var(--background);');
tw.push('  --color-foreground: var(--foreground);');
tw.push('  --color-card: var(--card);');
tw.push('  --color-card-foreground: var(--card-foreground);');
tw.push('  --color-popover: var(--popover);');
tw.push('  --color-popover-foreground: var(--popover-foreground);');
tw.push('  --color-primary: var(--primary);');
tw.push('  --color-primary-foreground: var(--primary-foreground);');
tw.push('  --color-secondary: var(--secondary);');
tw.push('  --color-secondary-foreground: var(--secondary-foreground);');
tw.push('  --color-muted: var(--muted);');
tw.push('  --color-muted-foreground: var(--muted-foreground);');
tw.push('  --color-accent: var(--accent);');
tw.push('  --color-accent-foreground: var(--accent-foreground);');
tw.push('  --color-destructive: var(--destructive);');
tw.push('  --color-destructive-foreground: var(--destructive-foreground);');
tw.push('  --color-border: var(--border);');
tw.push('  --color-input: var(--input);');
tw.push('  --color-ring: var(--ring);');
tw.push('  --color-chart-1: var(--nftr-chart-1);');
tw.push('  --color-chart-2: var(--nftr-chart-2);');
tw.push('  --color-chart-3: var(--nftr-chart-3);');
tw.push('  --color-chart-4: var(--nftr-chart-4);');
tw.push('  --color-chart-5: var(--nftr-chart-5);');
tw.push('  --color-sidebar: var(--nftr-sidebar-bg);');
tw.push('  --color-sidebar-border: var(--nftr-sidebar-border);');
tw.push('  --color-sidebar-foreground: var(--nftr-sidebar-text);');
tw.push('  --color-sidebar-accent: var(--nftr-sidebar-item-active);');
tw.push('  --color-sidebar-accent-foreground: var(--nftr-sidebar-item-active-text);');
tw.push('  --shadow-elevated: var(--nftr-effect-card-elevated-soft);');
tw.push('  --shadow-button-primary: var(--nftr-effect-button-primary-tactile);');
tw.push('  --shadow-button-secondary: var(--nftr-effect-button-secondary-tactile);');
tw.push('  --shadow-glass: var(--nftr-effect-glass-surface);');
tw.push('}');
tw.push('');

fs.writeFileSync(path.join(distDir, 'nftr-tailwind.css'), tw.join('\n'));

console.log(`Built NFTR tokens successfully:`);
console.log(`- W3C JSON: ${data.collections.length} collections + styles + nftr-all.tokens.json (${data.counts.variables} variables)`);
console.log(`- CSS: dist/nftr-tokens.css (${css.length} lines) + dist/nftr-tailwind.css`);
