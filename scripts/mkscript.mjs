// From the repo root: node scripts/mkscript.mjs .   (writes deck/script.md from web/src/deck-script.js)
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
const root = process.argv[2]
const { SCRIPT } = await import(pathToFileURL(root + '/web/src/deck-script.js').href)
let t = 0
const out = ['# The script: final, 16 Dec', '', 'Written to be spoken. About 15 minutes with the demos inside the time. The same words are the speaker notes in the deck (press N). Source: `web/src/deck-script.js`.', '']
SCRIPT.forEach((s, i) => {
  const [m, sec] = s.time.split(':').map(Number)
  const at = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`
  t += m * 60 + sec
  out.push(`## Slide ${i + 1}: ${s.title}`, '', `Starts at ${at}, runs ${s.time}.`, '')
  s.say.forEach((p, k) => out.push((k === s.cut ? '*Cut if over time:* ' : '') + p, ''))
  if (s.cue) out.push(`**Click:** ${s.cue}`, '')
  if (s.demo) out.push(`**Demo:** ${s.demo}`, '')
  ;(s.check || []).forEach(c => out.push(`**Check before you say it:** ${c}`, ''))
})
out.push(`Total: ${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`, '')
writeFileSync(root + '/deck/script.md', out.join('\n'))
const words = SCRIPT.flatMap(s => s.say).join(' ').split(/\s+/).length
console.log('total', t, 'seconds;', words, 'spoken words')
