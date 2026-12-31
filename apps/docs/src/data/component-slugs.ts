export const COMPONENT_SLUGS = [
  'button',
  'icon-button',
  'toggle',
  'toggle-group',
  'button-group',
  'pill-badge',
  'input-field',
  'select',
  'textarea',
  'checkbox',
  'switch',
  'radio',
  'field',
  'input-group',
  'input-otp',
  'avatar',
  'kbd',
  'label',
  'separator',
  'skeleton',
  'slider',
  'spinner'
] as const;

export type ComponentSlug = (typeof COMPONENT_SLUGS)[number];
