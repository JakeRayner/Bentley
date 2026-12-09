import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'node:fs'
// The Bentley typeface is licensed and is not in the repo. If the files are present locally in
// public/fonts they are used; a public build (PUBLIC_BUILD=1) never references them.
const hasFonts = process.env.PUBLIC_BUILD !== '1' && fs.existsSync(new URL('./public/fonts/Bentley-Light.woff', import.meta.url))
export default defineConfig({ base: './', plugins: [react()], server: { fs: { allow: ['..'] } }, define: { __HAS_FONTS__: JSON.stringify(hasFonts) } })
