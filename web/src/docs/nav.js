// One system, two expressions: a shared foundation, then the Brand expression (app and web, light and dark)
// and the Glass expression (in-car).
export const NAV = [
  ['Introduction', [['/', 'Overview']]],
  ['The story', [['/today', 'Today'], ['/directions', 'Directions']]],
  ['Shared foundation', [['/tokens', 'Tokens and themes'], ['/brand/colour', 'Colour'], ['/brand/typography', 'Typography'], ['/brand/logo', 'Logo'], ['/brand/imagery', 'Imagery'], ['/brand/tone', 'Tone of voice'], ['/brand/icons', 'Icons'], ['/accessibility', 'Accessibility']]],
  ['Brand expression', [['/components/button', 'Button'], ['/components/input', 'Input'], ['/components/toggle', 'Toggle'], ['/components/chip', 'Chip'], ['/components/segmented-control', 'Segmented control'], ['/components/list-row', 'List row'], ['/components/card', 'Card'], ['/components/tab-bar', 'Tab bar']]],
  ['Glass expression', [['/hmi/drive-modes', 'Drive modes'], ['/hmi/materials', 'Materials'], ['/hmi/layout', 'Layout and the crease'], ['/hmi/telltales', 'Telltales'], ['/hmi/menu-row', 'Menu row'], ['/hmi/cell', 'Cell'], ['/hmi/mode-selector', 'Mode selector'], ['/hmi/gauge', 'Gauge'], ['/hmi/climate-bar', 'Climate bar'], ['/glass', 'Cut, not frosted'], ['/glass/capture', 'Glass capture'], ['/glass/accessibility', 'Glass accessibility']]],
  ['Prototypes', [['/prototype/in-car', 'In-car'], ['/prototype/app', 'App'], ['/prototype/web', 'Website'], ['/deck', 'Presentation']]],
]
export const REDIRECTS = { '/brand': '/brand/colour', '/hmi': '/hmi/drive-modes', '/icons': '/brand/icons', '/logos': '/brand/logo', '/components': '/components/button' }
export const FLAT = NAV.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g })))
