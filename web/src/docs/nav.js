export const NAV = [
  ['Introduction', [['/', 'Overview'], ['/tokens', 'Tokens and themes']]],
  ['Brand design system', [['/brand/colour', 'Colour'], ['/brand/typography', 'Typography'], ['/brand/logo', 'Logo'], ['/brand/imagery', 'Imagery'], ['/brand/tone', 'Tone of voice'], ['/brand/icons', 'Icons']]],
  ['Components', [['/components/button', 'Button'], ['/components/input', 'Input'], ['/components/toggle', 'Toggle'], ['/components/chip', 'Chip'], ['/components/segmented-control', 'Segmented control'], ['/components/list-row', 'List row'], ['/components/card', 'Card'], ['/components/tab-bar', 'Tab bar']]],
  ['In-car design system', [['/hmi/drive-modes', 'Drive modes'], ['/hmi/materials', 'Materials'], ['/hmi/layout', 'Layout and the crease'], ['/hmi/telltales', 'Telltales']]],
  ['In-car components', [['/hmi/menu-row', 'Menu row'], ['/hmi/cell', 'Cell'], ['/hmi/mode-selector', 'Mode selector'], ['/hmi/gauge', 'Gauge'], ['/hmi/climate-bar', 'Climate bar']]],
  ['Foundations', [['/accessibility', 'Accessibility'], ['/glass', 'Glass, future direction']]],
  ['Prototypes', [['/prototype/in-car', 'In-car'], ['/prototype/app', 'App'], ['/prototype/web', 'Website'], ['/deck', 'Presentation']]],
]
export const REDIRECTS = { '/brand': '/brand/colour', '/hmi': '/hmi/drive-modes', '/icons': '/brand/icons', '/logos': '/brand/logo', '/components': '/components/button' }
export const FLAT = NAV.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g })))
