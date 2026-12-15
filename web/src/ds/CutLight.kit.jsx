// Cut Light: small React wrappers over the classes in CutLight.css.
// Wrap patterns in <Tone> (dark or light, and the drive mode); every pattern reads its colours from there.
import React from 'react'
import './CutLight.css'
import { useGlass } from '../glass/CutGlass.jsx'

const cx = (...a) => a.filter(Boolean).join(' ')
export const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]

// The captured photographs from web/public/assets/glass-capture, read from its manifest (facet)
export const useCapture = () => useGlass().images || {}

export function Tone({ dark, mode, as: T = 'div', className, children, ...rest }) {
  return <T className={cx(dark ? 'cl-dark' : 'cl-light', className)} data-cl-mode={mode} {...rest}>{children}</T>
}

// Facet Field: the background material. Text sits on <Emboss> cards, never on the field.
export function FacetField({ app, as: T = 'div', className, style, children, ...rest }) {
  const photo = useCapture().facet
  return <T className={cx('cl-facet-field', app && 'is-app', photo && 'has-photo', className)} style={photo ? { ...style, '--cl-photo': `url("${photo}")` } : style} {...rest}>{children}</T>
}
// A flat card raised out of the field. pressed: sunk into it, the selected state.
export const Emboss = ({ as: T = 'div', pressed, className, children, ...rest }) =>
  <T className={cx('cl-emboss', pressed && 'is-pressed', className)} {...rest}>{children}</T>

// Ambient: the drive mode light washed across the whole surface behind Solid Light blocks.
export const Ambient = ({ as: T = 'div', className, children, ...rest }) => <T className={cx('cl-ambient', className)} {...rest}>{children}</T>
// Solid Light: the frosted block. One focal block per screen; quiet for the blocks around it.
export const SolidLight = ({ as: T = 'div', quiet, className, children, ...rest }) =>
  <T className={cx('cl-solid-light', quiet && 'is-quiet', className)} {...rest}>{children}</T>

// Chrome Rim: round and pill controls. glass: a blurred glass fill inside the ring.
export const ChromeRim = ({ as: T = 'div', glass, className, children, ...rest }) =>
  <T className={cx('cl-chrome-rim', glass && 'is-glass', className)} {...rest}>{children}</T>
