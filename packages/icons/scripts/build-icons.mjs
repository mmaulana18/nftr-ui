import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const rawPath = path.join(pkgRoot, 'src', 'figma-icons-export.json');
const svgDir = path.join(pkgRoot, 'src', 'svg');
const reactDir = path.join(pkgRoot, 'src', 'react');
const previewDir = path.join(pkgRoot, 'preview');

fs.mkdirSync(svgDir, { recursive: true });
fs.mkdirSync(reactDir, { recursive: true });
fs.mkdirSync(previewDir, { recursive: true });

const data = JSON.parse(fs.readFileSync(rawPath, 'utf8'));

function fmt(n) {
  const r = Number(n.toFixed(3));
  return Object.is(r, -0) ? '0' : String(r);
}

function toPascal(name) {
  return (
    name
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean)
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join('') + 'Icon'
  );
}

/**
 * Translates an absolute Figma SVG vectorPath string by (tx, ty) and rounds noise.
 * Figma vectorPaths always emit uppercase commands (M, L, C, Q, Z).
 */
function translatePath(d, tx, ty) {
  const tokens = d.match(/[a-zA-Z]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g);
  if (!tokens) return d;

  const out = [];
  let i = 0;
  let cmd = '';

  while (i < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[i])) {
      cmd = tokens[i++];
      out.push(cmd);
      if (cmd === 'Z' || cmd === 'z') continue;
    }

    const num = () => Number(tokens[i++]);

    switch (cmd) {
      case 'M':
      case 'L':
      case 'T': {
        const x = num() + tx;
        const y = num() + ty;
        out.push(fmt(x), fmt(y));
        break;
      }
      case 'H': {
        out.push(fmt(num() + tx));
        break;
      }
      case 'V': {
        out.push(fmt(num() + ty));
        break;
      }
      case 'C': {
        const x1 = num() + tx, y1 = num() + ty;
        const x2 = num() + tx, y2 = num() + ty;
        const x = num() + tx, y = num() + ty;
        out.push(fmt(x1), fmt(y1), fmt(x2), fmt(y2), fmt(x), fmt(y));
        break;
      }
      case 'S':
      case 'Q': {
        const x1 = num() + tx, y1 = num() + ty;
        const x = num() + tx, y = num() + ty;
        out.push(fmt(x1), fmt(y1), fmt(x), fmt(y));
        break;
      }
      case 'A': {
        const rx = num(), ry = num(), rot = num(), la = num(), sw = num();
        const x = num() + tx, y = num() + ty;
        out.push(fmt(rx), fmt(ry), fmt(rot), String(la), String(sw), fmt(x), fmt(y));
        break;
      }
      default: {
        // Relative commands or unexpected tokens: preserve safely
        out.push(tokens[i++]);
        break;
      }
    }
  }
  return out.join(' ');
}

// Clean old generated svg/tsx files
for (const dir of [svgDir, reactDir]) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.svg') || f.endsWith('.tsx') || f.endsWith('.ts')) {
      fs.unlinkSync(path.join(dir, f));
    }
  }
}

// Write shared React icon helper
const helperSource = `import * as React from 'react';

export interface NftrIconProps extends React.SVGProps<SVGSVGElement> {
  /** Icon width & height in px (default: 20) */
  size?: number | string;
  /** Override stroke width. Defaults to NFTR density token (--nftr-icon-stroke, or --nftr-icon-stroke-thin when size <= 14) */
  strokeWidth?: number | string;
}

export function createNftrIcon(displayName: string, paths: readonly string[]) {
  const Icon = React.forwardRef<SVGSVGElement, NftrIconProps>(
    ({ size = 20, strokeWidth, className, ...props }, ref) => {
      const numericSize = typeof size === 'number' ? size : Number.parseFloat(String(size));
      const resolvedStroke =
        strokeWidth ??
        (!Number.isNaN(numericSize) && numericSize <= 14
          ? 'var(--nftr-icon-stroke-thin, 1)'
          : 'var(--nftr-icon-stroke, 1.5)');

      return (
        <svg
          ref={ref}
          xmlns="http://www.w3.org/2000/svg"
          width={size}
          height={size}
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={resolvedStroke}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden={props['aria-label'] ? undefined : true}
          className={className}
          {...props}
        >
          {paths.map((d, idx) => (
            <path key={idx} d={d} />
          ))}
        </svg>
      );
    }
  );
  Icon.displayName = displayName;
  return Icon;
}
`;

fs.writeFileSync(path.join(reactDir, 'create-nftr-icon.tsx'), helperSource);

const manifest = [];
const exportsLines = [
  `export { createNftrIcon, type NftrIconProps } from './create-nftr-icon';`,
  ''
];

for (const icon of data.icons) {
  const translatedPaths = [];
  for (const el of icon.elements) {
    const tx = el.mat[0][2];
    const ty = el.mat[1][2];
    for (const p of el.paths || []) {
      translatedPaths.push(translatePath(p.data, tx, ty));
    }
  }

  // 1. Standalone SVG file
  const svgMarkup = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${icon.width}" height="${icon.height}" viewBox="0 0 ${icon.width} ${icon.height}" fill="none" stroke="currentColor" stroke-width="var(--nftr-icon-stroke, 1.5)" stroke-linecap="round" stroke-linejoin="round">`,
    ...translatedPaths.map(d => `  <path d="${d}" />`),
    `</svg>`
  ].join('\n') + '\n';
  fs.writeFileSync(path.join(svgDir, `${icon.name}.svg`), svgMarkup);

  // 2. React component file
  const componentName = toPascal(icon.name);
  const reactSource = `import { createNftrIcon } from './create-nftr-icon';

export const ${componentName} = createNftrIcon('${componentName}', ${JSON.stringify(translatedPaths)} as const);
`;
  fs.writeFileSync(path.join(reactDir, `${icon.name}.tsx`), reactSource);
  exportsLines.push(`export { ${componentName} } from './${icon.name}';`);

  manifest.push({
    name: icon.name,
    componentName,
    category: icon.category,
    figmaId: icon.id,
    width: icon.width,
    height: icon.height,
    paths: translatedPaths
  });
}

fs.writeFileSync(path.join(reactDir, 'index.ts'), exportsLines.join('\n') + '\n');
fs.writeFileSync(
  path.join(pkgRoot, 'src', 'manifest.json'),
  JSON.stringify(
    {
      exportedAt: data.exportedAt,
      count: manifest.length,
      icons: manifest
    },
    null,
    2
  ) + '\n'
);

// 3. Interactive Visual QA Preview HTML (uses @nftr/tokens CSS, 0 hardcoded hex)
const previewHtml = `<!DOCTYPE html>
<html lang="en" data-density="relaxed" data-theme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>NFTR UI — 57 Core Icons Visual QA</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../tokens/dist/nftr-tokens.css" />
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: var(--nftr-font-sans);
      background: var(--nftr-surface-canvas);
      color: var(--nftr-text-primary);
      padding: var(--nftr-page-margin);
      transition: background 180ms ease, color 180ms ease;
    }
    .shell { max-width: 1180px; margin: 0 auto; display: flex; flex-direction: column; gap: var(--nftr-section-gap); }
    .topbar {
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
      gap: 16px; padding: var(--nftr-card-padding); border-radius: 14px;
    }
    .topbar h1 { color: var(--nftr-text-strong); }
    .topbar p { color: var(--nftr-text-secondary); margin-top: 4px; }
    .controls { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; }
    .search {
      height: 36px; padding: 0 12px; border-radius: 8px;
      border: 1px solid var(--nftr-border-default);
      background: var(--nftr-surface-elevated); color: var(--nftr-text-strong);
      font-family: inherit; font-size: 13px; min-width: 200px;
    }
    .seg {
      display: inline-flex; padding: 4px; border-radius: 10px;
      background: var(--nftr-surface-control); border: 1px solid var(--nftr-border-subtle); gap: 2px;
    }
    .seg button {
      border: 0; background: transparent; color: var(--nftr-text-secondary);
      font-family: inherit; font-size: 12px; font-weight: 500;
      padding: 6px 10px; border-radius: 7px; cursor: pointer;
    }
    .seg button.active {
      background: var(--nftr-surface-elevated); color: var(--nftr-text-strong);
      box-shadow: var(--nftr-effect-button-secondary-tactile);
    }
    .cat-section { display: flex; flex-direction: column; gap: 12px; }
    .cat-head { display: flex; align-items: baseline; justify-content: space-between; }
    .cat-head h2 { color: var(--nftr-text-strong); }
    .cat-head span { font-family: var(--nftr-font-mono); font-size: 12px; color: var(--nftr-text-muted); }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(136px, 1fr));
      gap: 12px;
    }
    .tile {
      display: flex; flex-direction: column; align-items: center; justify-content: center;
      gap: 10px; padding: 18px 10px; border-radius: 12px;
      border: 1px solid var(--nftr-border-default);
      background: var(--nftr-surface-elevated);
      color: var(--nftr-text-strong);
      cursor: pointer; transition: border-color 140ms ease, transform 140ms ease;
    }
    .tile:hover { border-color: var(--nftr-brand-primary); transform: translateY(-1px); }
    .tile svg {
      width: var(--preview-size, 20px);
      height: var(--preview-size, 20px);
      fill: none;
      stroke: currentColor;
      stroke-width: var(--preview-stroke, var(--nftr-icon-stroke));
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .tile span {
      font-family: var(--nftr-font-mono); font-size: 11px;
      color: var(--nftr-text-secondary); text-align: center; word-break: break-word;
    }
    .toast {
      position: fixed; bottom: 24px; right: 24px; padding: 10px 16px; border-radius: 10px;
      background: var(--nftr-text-strong); color: var(--nftr-surface-canvas);
      font-size: 13px; font-weight: 500; opacity: 0; pointer-events: none; transition: opacity 160ms ease;
    }
    .toast.show { opacity: 1; }
  </style>
</head>
<body>
  <main class="shell">
    <header class="topbar nftr-surface-elevated">
      <div>
        <h1 class="nftr-text-macos-title-1-relaxed">NFTR Core Icons — 57 Stroke-Only Icons</h1>
        <p class="nftr-text-macos-body-relaxed">Bound to <code>--nftr-icon-stroke</code> · Click any icon to copy React import</p>
      </div>
      <div class="controls">
        <input id="search" class="search" type="search" placeholder="Search 57 icons..." />
        <div class="seg" role="group" aria-label="Stroke Density">
          <button type="button" data-density-btn="tight">1.75</button>
          <button type="button" data-density-btn="normal">1.5</button>
          <button type="button" data-density-btn="relaxed" class="active">1.25</button>
          <button type="button" data-density-btn="thin">1.0</button>
        </div>
        <div class="seg" role="group" aria-label="Size">
          <button type="button" data-size-btn="14">14px</button>
          <button type="button" data-size-btn="20" class="active">20px</button>
          <button type="button" data-size-btn="24">24px</button>
        </div>
        <div class="seg" role="group" aria-label="Theme">
          <button type="button" data-theme-btn="light" class="active">Light</button>
          <button type="button" data-theme-btn="dark">Dark</button>
        </div>
      </div>
    </header>
    <div id="catalog" style="display:flex;flex-direction:column;gap:var(--nftr-section-gap)"></div>
  </main>
  <div id="toast" class="toast"></div>
  <script>
    const ICONS = ${JSON.stringify(manifest)};
    const catalog = document.getElementById('catalog');
    const search = document.getElementById('search');
    const toast = document.getElementById('toast');
    const html = document.documentElement;
    let toastTimer;

    function showToast(msg) {
      toast.textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 1800);
    }

    function render(q = '') {
      const term = q.trim().toLowerCase();
      const filtered = term ? ICONS.filter(i => i.name.includes(term) || i.category.toLowerCase().includes(term)) : ICONS;
      const groups = new Map();
      for (const ic of filtered) {
        if (!groups.has(ic.category)) groups.set(ic.category, []);
        groups.get(ic.category).push(ic);
      }
      catalog.innerHTML = '';
      for (const [cat, items] of groups.entries()) {
        const sec = document.createElement('section');
        sec.className = 'cat-section';
        sec.innerHTML = \`<div class="cat-head"><h2 class="nftr-text-macos-title-2-relaxed">\${cat}</h2><span>\${items.length} icons</span></div><div class="grid"></div>\`;
        const grid = sec.querySelector('.grid');
        for (const ic of items) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'tile';
          btn.innerHTML = \`<svg viewBox="0 0 20 20">\${ic.paths.map(d => \`<path d="\${d}"/>\`).join('')}</svg><span>\${ic.name}</span>\`;
          btn.addEventListener('click', () => {
            const snippet = \`import { \${ic.componentName} } from '@nftr/icons';\`;
            navigator.clipboard?.writeText(snippet);
            showToast('Copied: ' + snippet);
          });
          grid.appendChild(btn);
        }
        catalog.appendChild(sec);
      }
    }

    search.addEventListener('input', e => render(e.target.value));
    document.querySelectorAll('[data-density-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const v = btn.dataset.densityBtn;
        if (v === 'thin') {
          html.setAttribute('data-density', 'relaxed');
          html.style.setProperty('--preview-stroke', 'var(--nftr-icon-stroke-thin)');
        } else {
          html.setAttribute('data-density', v);
          html.style.removeProperty('--preview-stroke');
        }
        document.querySelectorAll('[data-density-btn]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
    document.querySelectorAll('[data-size-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        html.style.setProperty('--preview-size', btn.dataset.sizeBtn + 'px');
        document.querySelectorAll('[data-size-btn]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.themeBtn;
        html.setAttribute('data-theme', t);
        html.classList.toggle('dark', t === 'dark');
        document.querySelectorAll('[data-theme-btn]').forEach(b => b.classList.toggle('active', b === btn));
      });
    });
    render();
  </script>
</body>
</html>
`;

fs.writeFileSync(path.join(previewDir, 'index.html'), previewHtml);

console.log(`Built NFTR Core Icons successfully:`);
console.log(`- ${manifest.length} SVG files in packages/icons/src/svg/`);
console.log(`- ${manifest.length} React components + index.ts in packages/icons/src/react/`);
console.log(`- Visual QA preview in packages/icons/preview/index.html`);
