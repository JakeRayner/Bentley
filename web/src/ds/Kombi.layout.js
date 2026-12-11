// Kombi base layout, after Figma "Kombi / Base" (349:27787), 1920 x 506. Matches the real car:
// lighting at the far left, rising up the left end, driver assistance and chassis under the left dial,
// time and general warnings under the right dial, seat belt, airbag, brakes, hazard, gear and mode up the right end.
// The camera notch at the bottom centre (637.5 to 1282.5) stays empty.
// Telltales are 28 px on a 44 px pitch. Rows (top edge): 456 bottom, then 412, 368, 324 rising up the ends.
export const TT_SIZE = 28
export const TT_SLOTS = [
  // left end, rising: the column steps in as it climbs
  ['Turn signal left', 56, 324],
  ['Low battery', 56, 368], ['Ready', 100, 368],
  ['Front fog', 56, 412], ['Rear fog', 100, 412],
  ['Position lamps', 56, 456], ['Dipped beam', 100, 456], ['Main beam', 144, 456],
  // under the left dial, left of the camera
  ['Adaptive cruise', 330, 456], ['Lane assist', 374, 456], ['Stability control', 418, 456], ['ABS', 462, 456], ['Tyre pressure', 506, 456], ['Steering fault', 550, 456], ['Frost', 594, 456],
  // under the right dial, right of the camera (the time comes first)
  ['High-voltage fault', 1384, 456], ['Engine malfunction', 1428, 456], ['Oil pressure', 1472, 456], ['Coolant temperature', 1516, 456], ['Service', 1560, 456],
  // right end, rising
  ['Turn signal right', 1836, 324],
  ['Door open', 1792, 368], ['Seat belt', 1836, 368],
  ['Battery charging', 1792, 412], ['Airbag', 1836, 412],
  ['Parking brake', 1748, 456], ['Brake system', 1792, 456], ['Hazard warning', 1836, 456],
]
// Shared slots: these light in the slot of the telltale named, never at the same time as it.
export const TT_SHARED = {
  'Cruise control': 'Adaptive cruise', 'Stability control off': 'Stability control', 'Charging cable': 'Ready',
  'Low fuel': 'Low battery', 'Reduced power': 'Low battery', 'Key not detected': 'Door open', 'Washer fluid': 'Service',
}
// Range, time, mode and gear
export const K_TEXT = { range: [58, 278], time: [1300, 455], mode: [1648, 328], gear: [1648, 354] }
// Zones, as on the Figma zones frame (66:329): [x, y, w, h, label, label x, label y]
export const K_ZONES = [
  [48, 316, 132, 176, 'Telltales', 140, 144.5],
  [322, 448, 308, 44, 'Telltales', 0, -25],
  [1376, 448, 220, 44, 'Telltales', 0, -25],
  [1740, 316, 132, 176, 'Telltales', -60, 144.5],
  [50, 270, 119, 46, 'Range', 125, 12],
  [1292, 447, 72, 46, 'Time', 0, -25],
  [1640, 320, 93, 88, 'Mode and gear', 0, 94],
]
