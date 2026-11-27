/**
 * Root class → component. New DS component = one line here.
 * selector: the component's root class (no BEM element `__` or modifier).
 * doc: docs route without the leading slash. story: Storybook story id.
 * First match wins (TextField's .nf-field is shared by Select and RadioGroup).
 */
export interface ComponentDef {
  selector: string;
  name: string;
  doc?: string;
  story?: string;
  source: string;
}

export const components: ComponentDef[] = [
  { selector: '.nf-header', name: 'Header', doc: 'components/header', story: 'components-header--standard', source: 'src/components/Header' },
  // exception: the drawer is portalled out of .nf-header
  { selector: '.nf-header__drawer', name: 'Header', doc: 'components/header', story: 'components-header--standard', source: 'src/components/Header' },
  { selector: '.nf-navigation', name: 'Navigation', story: 'components-navigation--bar', source: 'src/components/Navigation' },
  { selector: '.nf-hero', name: 'Hero', doc: 'components/hero', story: 'components-hero--standard', source: 'src/components/Hero' },
  { selector: '.nf-button', name: 'Button', doc: 'components/button', story: 'components-button--primary', source: 'src/components/Button' },
  { selector: '.nf-link', name: 'Link', doc: 'components/link', story: 'components-link--default', source: 'src/components/Link' },
  { selector: '.nf-card', name: 'Card', doc: 'components/card', story: 'components-card--linked', source: 'src/components/Card' },
  { selector: '.nf-carousel', name: 'Carousel', doc: 'components/carousel', story: 'components-carousel--default', source: 'src/components/Carousel' },
  { selector: '.nf-tabs', name: 'Tabs', doc: 'components/tabs', story: 'components-tabs--default', source: 'src/components/Tabs' },
  { selector: '.nf-accordion', name: 'Accordion', doc: 'components/accordion', story: 'components-accordion--default', source: 'src/components/Accordion' },
  { selector: '.nf-select', name: 'Select', doc: 'components/select', story: 'components-select--default', source: 'src/components/Select' },
  { selector: '.nf-radio-group', name: 'RadioGroup', doc: 'components/radio-group', story: 'components-radiogroup--default', source: 'src/components/Radio' },
  { selector: '.nf-radio', name: 'Radio', doc: 'components/radio-group', story: 'components-radiogroup--default', source: 'src/components/Radio' },
  { selector: '.nf-checkbox', name: 'Checkbox', doc: 'components/checkbox', story: 'components-checkbox--default', source: 'src/components/Checkbox' },
  { selector: '.nf-field', name: 'TextField', doc: 'components/text-field', story: 'components-textfield--default', source: 'src/components/TextField' },
  // exception: Dialog has no root class (Base UI portal); the popup stands for it
  { selector: '.nf-dialog__popup', name: 'Dialog', doc: 'components/dialog', story: 'components-dialog--default', source: 'src/components/Dialog' },
  { selector: '.nf-footer', name: 'Footer', doc: 'components/footer', story: 'components-footer--standard', source: 'src/components/Footer' },
  { selector: '.nf-noctiluca', name: 'Noctiluca', doc: 'effects/noctiluca', story: 'effects-noctiluca--default', source: 'src/effects' },
  { selector: '.nf-komorebi', name: 'Komorebi', doc: 'effects/komorebi', story: 'effects-komorebi--default', source: 'src/effects' },
];

/** Categorical colour (0–8, see devtools.css) per component name, in table order. */
const TONE_COUNT = 9;
const names = [...new Set(components.map((c) => c.name))];
export const toneOf = (def: ComponentDef) => String(names.indexOf(def.name) % TONE_COUNT);

export const STORYBOOK_URL = 'http://localhost:6016';
