import React from 'react'
import { createRoot } from 'react-dom/client'
import '../../tokens/tokens.css'
import './styles.css'
import './glass/glass.css'
import App from './App.jsx'
if (__HAS_FONTS__) {
  const s = document.createElement('style')
  s.textContent = "@font-face{font-family:Bentley;src:url('./fonts/Bentley-Light.woff') format('woff');font-weight:300;font-display:swap}@font-face{font-family:Bentley;src:url('./fonts/Bentley-Regular.woff') format('woff');font-weight:400;font-display:swap}"
  document.head.appendChild(s)
}
createRoot(document.getElementById('root')).render(<App />)
