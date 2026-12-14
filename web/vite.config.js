import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
import { fileURLToPath } from 'node:url'

// Glass capture: any file named facet, edge or caustic (jpg, jpeg, png or webp) in
// public/assets/glass-capture is picked up automatically. Dropping the photographs in is the only step.
const dir = fileURLToPath(new URL('./public/assets/glass-capture/', import.meta.url))
function writeGlassManifest() {
  const files = fs.existsSync(dir) ? fs.readdirSync(dir) : []
  const images = ['facet', 'edge', 'caustic'].map(role => {
    const file = files.find(f => new RegExp('^' + role + '\\.(jpe?g|png|webp)$', 'i').test(f))
    return file ? { role, file } : null
  }).filter(Boolean)
  const out = JSON.stringify({ images }, null, 2) + '\n', p = dir + 'manifest.json'
  if (!fs.existsSync(p) || fs.readFileSync(p, 'utf8') !== out) fs.writeFileSync(p, out)
}
const glassManifest = () => ({
  name: 'glass-manifest',
  buildStart() { writeGlassManifest() },
  configureServer(server) { writeGlassManifest(); server.watcher.add(dir); server.watcher.on('add', writeGlassManifest); server.watcher.on('unlink', writeGlassManifest) },
})
export default defineConfig({ base: './', plugins: [react(), glassManifest()], server: { fs: { allow: ['..'] } },
  // two design systems: the main one (index.html) and Solid Light (solid.html)
  build: { rollupOptions: { input: { main: fileURLToPath(new URL('./index.html', import.meta.url)), solid: fileURLToPath(new URL('./solid.html', import.meta.url)) } } } })
