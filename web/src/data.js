export const MODES = [
  { id: 'bentley', name: 'Bentley', desc: 'A signature balance of performance and comfort', light: 'daylight', icon: 'b' },
  { id: 'comfort', name: 'Comfort', desc: 'A cocoon of extraordinary calm', light: 'daylight-comfort', icon: 'comfort' },
  { id: 'sport', name: 'Sport', desc: 'Precision and power for an exhilarating drive', light: 'daylight-sport', icon: 'sport' },
  { id: 'refresh', name: 'Refresh', desc: 'A natural boost for body and mind', light: 'daylight-refresh', icon: 'refresh' },
  { id: 'dirt-trail', name: 'Dirt and Trail', desc: 'Optimised stability and clearance for rugged terrain', light: null, icon: 'dirt' },
  { id: 'snow-grass', name: 'Snow and Grass', desc: 'Enhanced traction and control on slippery surfaces', light: null, icon: 'snow' },
]
export const themeFor = (modeId, light) => {
  const m = MODES.find(x => x.id === modeId) || MODES[0]
  return light && m.light ? m.light : m.id
}
