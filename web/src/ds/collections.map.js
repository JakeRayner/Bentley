// In-car parts grouped onto one page each (14 Dec, Jake: condense the in-car components).
// [collection id, menu name, line under the title, [part routes]]. The old single-part routes redirect here.
const IC = '/components/in-car/', KB = '/components/kombi/', AL = '/components/alerts/'
export const GROUPS = [
  ['iod', 'IOD', 'Driver information messages in the Kombi: red, amber, info, confirm and mode, and the slots they sit in. Each is an in-car glass card with a coloured edge.', [KB + 'iod-red', KB + 'iod-amber', KB + 'iod-info', KB + 'iod-confirm', KB + 'iod-mode', KB + 'iod-slot']],
  ['alerts', 'Alerts and Messages', 'Everything that tells the driver something: toast, alert, notification card and the Kombi message.', [AL + 'toast', AL + 'alert', AL + 'notification-card', IC + 'kombi-message']],
  ['vehicle-controls', 'Vehicle Controls', 'The controls that set the car: quick setting tiles, slider, battery slab, battery slab 3D, charge cable, segmented buttons, pill toggle, doors and roof.', [AL + 'quick-setting-tile', AL + 'slider', AL + 'battery-slab', AL + 'battery-slab-3d', AL + 'charge-cable', AL + 'segmented-buttons', IC + 'pill-toggle', AL + 'door-control-tile', AL + 'roof-shade-option', AL + 'roof-visual']],
  ['drive-mode', 'Drive Mode', 'One drive mode, off or on, and the selector that picks it.', [IC + 'mode', IC + 'mode-selector']],
  ['menus', 'Menus and Headings', 'Menu rows, the settings rail and rows, headings, the overlay header and the accent divider.', [IC + 'menu-row', IC + 'settings-rail-item', IC + 'settings-row', IC + 'heading', IC + 'overlay-header', IC + 'accent-divider']],
  ['screen', 'Screen Furniture', 'What every screen carries. Head unit: the status bar, the climate strip, the page indicator, the app dock and the curved zone. Kombi: range, time, mode, gear and the camera area.', [IC + 'status-bar', IC + 'climate-strip', IC + 'page-dots', IC + 'app-dock', IC + 'curved-zone', '/components/templates/kombi-range', '/components/templates/kombi-time', '/components/templates/kombi-mode', '/components/templates/kombi-gear', '/components/templates/kombi-camera']],
  ['light', 'Light and Stage', 'The light behind the screens: lit background, Kombi ambient, light stream, the car stage and the Detox wings.', [IC + 'light-background', IC + 'kombi-ambient', IC + 'light-stream', IC + 'stage', IC + 'detox-wings']],
  ['environment', 'Labels', 'The labels on the environment screens: dock item, launcher item and hotspot marker.', [IC + 'env-dock-item', IC + 'env-launcher-item', IC + 'env-hotspot-marker']],
]
export const GROUP_OF = Object.fromEntries(GROUPS.flatMap(([id, , , rs]) => rs.map(r => [r, '/components/collections/' + id])))
