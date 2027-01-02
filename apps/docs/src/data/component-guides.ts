import type { ComponentDocSpec } from '@/data/component-docs';
import type { NftrSurface, NftrTheme } from '@/components/nftr-provider';

export interface ComponentGuide {
  bestPractices: string[];
  avoid: string[];
  keyboard: { keys: string[]; action: string }[];
  a11yNotes: string[];
  relatedSlugs: string[];
}

const SLUG_OVERRIDES: Record<string, Partial<ComponentGuide>> = {
  'app-sidebar': {
    bestPractices: [
      'Separate overview links, collapsible Foundation groups, and Product Modules so large apps stay scannable.',
      'Keep only the active section expanded by default and expose Quick Search (⌘K) for instant jumps.'
    ],
    avoid: [
      'Do not flatten 30+ items into one ungrouped list without collapsible parents or search.'
    ],
    keyboard: [
      { keys: ['⌘', 'K'], action: 'Focus the sidebar Quick Search input' },
      { keys: ['Enter', 'Space'], action: 'Expand or collapse a parent group' }
    ],
    a11yNotes: [
      'Uses aria-expanded on collapsible group triggers and semantic <nav> landmarks.',
      'Bottom collapse button includes accessible labels for screen readers.'
    ],
    relatedSlugs: ['sidebar-nav-item', 'top-rail-switcher', 'command']
  },
  switch: {
    bestPractices: [
      'Use for binary settings that take effect immediately without a Save button.',
      'Pair with a concise title and 1-line helper description inside a settings list.',
      'Choose platform="ios" (48×28) for touch-first layouts and "macos" (40×24) for dense toolbars.'
    ],
    avoid: [
      'Do not use Switch inside multi-select forms that require a final Submit button — use Checkbox instead.',
      'Do not put opposing verbs on both sides of the track; use one clear positive label.'
    ],
    keyboard: [
      { keys: ['Space'], action: 'Toggle switch on or off' },
      { keys: ['Tab'], action: 'Move focus to the next setting control' }
    ],
    a11yNotes: [
      'Renders a native <button role="switch"> with live aria-checked state.',
      'Focus ring uses --nftr-effect-macos-focus-ring so keyboard navigation stays crisp in Soft, Crisp, and Glass looks.'
    ],
    relatedSlugs: ['checkbox', 'toggle', 'radio']
  },
  checkbox: {
    bestPractices: [
      'Use for multi-select lists, consent confirmations, or parent/child trees with indeterminate state.',
      'Keep labels short and action-oriented; place longer context in a secondary line.'
    ],
    avoid: [
      'Do not use Checkbox for instant on/off preferences — prefer Switch.',
      'Do not use Checkbox for mutually exclusive options — use RadioGroup.'
    ],
    keyboard: [
      { keys: ['Space'], action: 'Toggle checked / unchecked state' },
      { keys: ['Tab'], action: 'Move focus between checkboxes' }
    ],
    a11yNotes: [
      'Uses role="checkbox" with aria-checked="true | false | mixed" for indeterminate parent groups.',
      'Clicking anywhere on the row label toggles the control.'
    ],
    relatedSlugs: ['switch', 'radio', 'toggle-group']
  },
  textarea: {
    bestPractices: [
      'Use for multi-line notes, prompts, or incident summaries where 2+ lines are expected.',
      'Enable showCounter + maxLength when users need clear character budget feedback.'
    ],
    avoid: [
      'Do not use Textarea for single-line values like emails, names, or search queries — use InputField.'
    ],
    keyboard: [
      { keys: ['Enter'], action: 'Insert a new line inside the text area' },
      { keys: ['Tab'], action: 'Move focus out to the next form field' }
    ],
    a11yNotes: [
      'Sets aria-invalid="true" automatically when errorText is provided.',
      'Uses Soft fill-stepping (#F1F1F4 / #2E2E38) when strokes are off so the typing area stays unmistakable.'
    ],
    relatedSlugs: ['input-field', 'field', 'input-group']
  },
  'date-picker': {
    bestPractices: [
      'Use type="range" for analytics telemetry windows and billing periods.',
      'Use type="single" for scheduled releases, expirations, or due dates.'
    ],
    avoid: [
      'Do not force DatePicker for simple preset windows like Daily/Weekly/Monthly — use ToggleGroup or Tabs.'
    ],
    keyboard: [
      { keys: ['Enter', 'Space'], action: 'Open or close the floating calendar' },
      { keys: ['Esc'], action: 'Dismiss calendar without changing selection' }
    ],
    a11yNotes: [
      'Floating calendar closes cleanly on outside click and Escape.',
      'Icon stroke scales automatically with NFTR density (1.25px in Relaxed mode).'
    ],
    relatedSlugs: ['calendar', 'select', 'combobox']
  },
  button: {
    bestPractices: [
      'Use one Primary CTA per section; pair secondary actions with variant="secondary" or "subtle".',
      'Match density prop ("tight" | "normal" | "relaxed") to the surrounding container.'
    ],
    avoid: [
      'Do not place multiple Primary purple buttons side-by-side in the same toolbar.'
    ],
    keyboard: [
      { keys: ['Enter', 'Space'], action: 'Activate button action' },
      { keys: ['Tab'], action: 'Focus next interactive control' }
    ],
    a11yNotes: [
      'Primary buttons use NFTR double-ring focus (--nftr-effect-button-primary-focus) for high contrast.',
      'Disabled state blocks pointer events and softens contrast cleanly.'
    ],
    relatedSlugs: ['icon-button', 'button-group', 'toggle']
  }
};

function getCategoryDefaults(doc: ComponentDocSpec): ComponentGuide {
  switch (doc.category) {
    case 'Forms':
      return {
        bestPractices: [
          `Pair ${doc.title} with @nftr/field when you need consistent labels, required asterisks, and validation messages.`,
          'Keep density aligned with sibling form controls ("relaxed" for settings pages, "tight" for dense toolbars).'
        ],
        avoid: [
          'Avoid mixing raw hex colors; rely on --nftr-* tokens so Soft, Crisp, and Glass looks stay automatic.'
        ],
        keyboard: [
          { keys: ['Tab'], action: 'Move focus to or from the control' },
          { keys: ['Enter', 'Space'], action: 'Interact or commit selection' }
        ],
        a11yNotes: [
          'Supports keyboard focus rings (--nftr-effect-macos-focus-ring) across Light and Dark themes.',
          'Automatically steps surface contrast in Soft mode so input boundaries remain clear without 1px strokes.'
        ],
        relatedSlugs: ['field', 'input-field', 'button']
      };
    case 'Pro Tables & Charts':
      return {
        bestPractices: [
          `Use ${doc.title} inside PulseGrid or executive analytics grids with NFTR non-neon chart tokens (--nftr-chart-1..5).`,
          'Hover data points or bars to surface exact period metrics without cluttering the resting view.'
        ],
        avoid: [
          'Do not override chart series with saturated neon hex colors; stick to NFTR calibrated violet/slate tokens.'
        ],
        keyboard: [
          { keys: ['Tab'], action: 'Cycle through interactive horizons, bars, or table controls' },
          { keys: ['Enter'], action: 'Activate timeframe switch or row sort' }
        ],
        a11yNotes: [
          'Interactive chart segments and legend buttons are keyboard-focusable.',
          'Tabular numbers (tabular-nums) prevent layout jitter when hover metrics update.'
        ],
        relatedSlugs: ['step-line-chart-card', 'data-table', 'kpi-card']
      };
    case 'Overlays & Feedback':
      return {
        bestPractices: [
          `Use ${doc.title} for focused confirmations, non-blocking status feedback, or contextual inspectors.`,
          'Dismiss cleanly via Escape or outside click so users never feel trapped.'
        ],
        avoid: [
          'Avoid stacking multiple modal overlays simultaneously; prefer a single Sheet or Drawer.'
        ],
        keyboard: [
          { keys: ['Esc'], action: 'Close the active overlay or dismiss notice' },
          { keys: ['Tab'], action: 'Navigate actions inside the overlay' }
        ],
        a11yNotes: [
          'Uses semantic dialog/alert roles and high-contrast scrims (--nftr-surface-scrim).',
          'Supports translucent Glass surface look out of the box.'
        ],
        relatedSlugs: ['dialog', 'sheet', 'toast']
      };
    case 'Menus, Pickers & Chat':
      return {
        bestPractices: [
          `Use ${doc.title} for fast keyboard-first selection, command palettes, or real-time AI messaging streams.`,
          'Keep item labels scannable with trailing shortcuts or timestamps.'
        ],
        avoid: [
          'Do not nest more than one floating menu level deep on compact viewports.'
        ],
        keyboard: [
          { keys: ['↑', '↓'], action: 'Move between options or items' },
          { keys: ['Enter'], action: 'Confirm selection' },
          { keys: ['Esc'], action: 'Close floating menu' }
        ],
        a11yNotes: [
          'Includes Escape dismissal, click-outside handling, and clear active-row contrast.',
          'Icons scale automatically to 1px–1.25px stroke weights.'
        ],
        relatedSlugs: ['command', 'combobox', 'dropdown-menu']
      };
    default:
      return {
        bestPractices: [
          `Compose ${doc.title} with NFTR semantic tokens so density and Light/Dark modes stay synchronized.`,
          'Use "relaxed" density by default for calm, breathable product surfaces.'
        ],
        avoid: [
          'Avoid hardcoding pixel paddings or borders outside --nftr-* variables.'
        ],
        keyboard: [
          { keys: ['Tab'], action: 'Move focus between interactive elements' },
          { keys: ['Enter', 'Space'], action: 'Trigger primary interaction' }
        ],
        a11yNotes: [
          'Zero-dependency open-code React + Tailwind CSS v4 markup.',
          'Calibrated contrast in both Light and Dark themes.'
        ],
        relatedSlugs: ['button', 'card', 'pill-badge']
      };
  }
}

export function getComponentGuide(doc: ComponentDocSpec): ComponentGuide {
  const base = getCategoryDefaults(doc);
  const override = SLUG_OVERRIDES[doc.slug];
  if (!override) return base;
  return {
    bestPractices: override.bestPractices ?? base.bestPractices,
    avoid: override.avoid ?? base.avoid,
    keyboard: override.keyboard ?? base.keyboard,
    a11yNotes: override.a11yNotes ?? base.a11yNotes,
    relatedSlugs: (override.relatedSlugs ?? base.relatedSlugs).filter(s => s !== doc.slug)
  };
}

export function getSurfaceThemeCss(surface: NftrSurface, theme: NftrTheme): string {
  if (surface === 'soft') {
    return theme === 'dark'
      ? `/* NFTR Look: Soft (Fill-Driven, Zero Strokes) · Dark */
.dark [data-nftr-look="soft"] {
  --nftr-surface-canvas: #121216;
  --nftr-surface-elevated: #202027;
  --nftr-surface-control: #2E2E38;
  --nftr-border-default: transparent;
  --nftr-border-subtle: rgba(255, 255, 255, 0.07);
}`
      : `/* NFTR Look: Soft (Fill-Driven, Zero Strokes) · Light */
[data-nftr-look="soft"] {
  --nftr-surface-canvas: #ECECEF;
  --nftr-surface-elevated: #FFFFFF;
  --nftr-surface-control: #F1F1F4;
  --nftr-border-default: transparent;
  --nftr-border-subtle: rgba(15, 15, 20, 0.06);
}`;
  }

  if (surface === 'glass') {
    return theme === 'dark'
      ? `/* NFTR Look: Glass (24px Blur + 1.6 Saturate) · Dark */
.dark .nftr-surface-glass {
  background: rgba(34, 34, 44, 0.62);
  border: 1px solid transparent;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 0 0 1px rgba(255, 255, 255, 0.09), 0 14px 34px -8px rgba(0, 0, 0, 0.50);
  backdrop-filter: blur(24px) saturate(1.6);
}`
      : `/* NFTR Look: Glass (24px Blur + 1.6 Saturate) · Light */
.nftr-surface-glass {
  background: rgba(255, 255, 255, 0.68);
  border: 1px solid transparent;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.92), inset 0 0 0 1px rgba(255, 255, 255, 0.55), 0 12px 28px -8px rgba(15, 23, 42, 0.14);
  backdrop-filter: blur(24px) saturate(1.6);
}`;
  }

  return theme === 'dark'
    ? `/* NFTR Look: Crisp (Hairline Stroke + Tactile Elevation) · Dark */
.dark .nftr-surface-elevated {
  background: #17171D;
  border: 1px solid #272730;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
}`
    : `/* NFTR Look: Crisp (Hairline Stroke + Tactile Elevation) · Light */
.nftr-surface-elevated {
  background: #FFFFFF;
  border: 1px solid #E5E5E5;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px -2px rgba(15, 23, 42, 0.05);
}`;
}
