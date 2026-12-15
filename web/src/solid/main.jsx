// Bentley Glass Design System: the same site as the brand design system (pages, components, examples),
// with the glass theme on top (glass-system.css).
import React from 'react'
import { createRoot } from 'react-dom/client'
import '../../../tokens/tokens.css'
import '../fonts.css'
import '../styles.css'
import '../shell.css'
import '../bb.css'
import '../materials.css'
import '../glass/glass.css'
import '../ds/CutLight.css'
import './glass-system.css'
import App from '../App.jsx'
createRoot(document.getElementById('root')).render(<App system="glass" />)
