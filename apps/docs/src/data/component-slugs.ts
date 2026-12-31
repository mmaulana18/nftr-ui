export const COMPONENT_SLUGS = [
  'button',
  'icon-button',
  'toggle',
  'toggle-group',
  'button-group',
  'pill-badge',
  'avatar',
  'kbd',
  'label',
  'separator',
  'skeleton',
  'slider',
  'spinner'
] as const;

export type ComponentSlug = (typeof COMPONENT_SLUGS)[number];
