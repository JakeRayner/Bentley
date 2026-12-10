// The design system, in three parts: Foundations, Components, Examples.
// Every component is shown in three themes (Brand, In-car, Crystal) with the switch at the top of the page.
export const NAV = [
  ['Foundations', [
    [null, [['/brand/colour', 'Colour'], ['/brand/typography', 'Typography'], ['/brand/logo', 'Logo'], ['/brand/icons', 'Icons'], ['/brand/imagery', 'Imagery'], ['/brand/tone', 'Tone of voice'], ['/tokens', 'Tokens and themes'], ['/accessibility', 'Accessibility']]],
    ['In-car', [['/hmi/drive-modes', 'Drive modes'], ['/hmi/materials', 'Materials'], ['/hmi/layout', 'Layout and the crease'], ['/hmi/telltales', 'Telltales']]],
    ['Crystal', [['/glass', 'Glass material'], ['/glass/capture', 'Glass capture'], ['/glass/accessibility', 'Glass accessibility']]],
  ]],
  ['Components', [
    ['Actions', [['/components/button', 'Button'], ['/components/icon-button', 'Icon button'], ['/components/link', 'Link'], ['/components/chip', 'Chip']]],
    ['Inputs', [['/components/input', 'Input'], ['/components/search-field', 'Search field'], ['/components/text-area', 'Text area'], ['/components/select', 'Select'], ['/components/checkbox', 'Checkbox'], ['/components/radio', 'Radio'], ['/components/toggle', 'Toggle'], ['/components/slider', 'Slider'], ['/components/stepper', 'Stepper'], ['/components/segmented-control', 'Segmented control']]],
    ['Content', [['/components/card', 'Card'], ['/components/list-row', 'List row'], ['/components/badge', 'Badge'], ['/components/banner', 'Banner'], ['/components/progress', 'Progress'], ['/components/dialog', 'Dialog']]],
    ['Navigation', [['/components/tab-bar', 'Tab bar'], ['/components/navigation-bar', 'Navigation bar']]],
    ['In-car only', [['/hmi/cell', 'Cell'], ['/hmi/menu-row', 'Menu row'], ['/hmi/mode-selector', 'Mode selector'], ['/hmi/gauge', 'Gauge'], ['/hmi/climate-bar', 'Climate bar']]],
  ]],
  ['Examples', [
    [null, [['/examples', 'Screens'], ['/prototype/in-car', 'In-car home'], ['/prototype/app', 'App'], ['/prototype/web', 'Website']]],
  ]],
]
export const REDIRECTS = { '/brand': '/brand/colour', '/hmi': '/hmi/drive-modes', '/icons': '/brand/icons', '/logos': '/brand/logo', '/components': '/components/button' }
export const FLAT = NAV.flatMap(([s, groups]) => groups.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g: s, sub: g }))))
