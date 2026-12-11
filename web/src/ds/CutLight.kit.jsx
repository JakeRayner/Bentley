// Cut Light: small React wrappers over the classes in CutLight.css.
// Wrap patterns in <Tone> (dark or light, and the drive mode); every pattern reads its colours from there.
import React from 'react'
import './CutLight.css'
import { useGlass } from '../glass/CutGlass.jsx'

const cx = (...a) => a.filter(Boolean).join(' ')
export const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]

// The captured photographs from web/public/assets/glass-capture, read from its manifest (facet, edge, caustic)
export const useCapture = () => useGlass().images || {}

export function Tone({ dark, mode, as: T = 'div', className, children, ...rest }) {
  return <T className={cx(dark ? 'cl-dark' : 'cl-light', className)} data-cl-mode={mode} {...rest}>{children}</T>
}

export function FacetField({ app, as: T = 'div', className, style, children, ...rest }) {
  const photo = useCapture().facet
  return <T className={cx('cl-facet-field', app && 'is-app', photo && 'has-photo', className)} style={photo ? { ...style, '--cl-photo': `url("${photo}")` } : style} {...rest}>{children}</T>
}
export const Plate = ({ as: T = 'div', className, children, ...rest }) => <T className={cx('cl-plate', className)} {...rest}>{children}</T>

export const SpectralEdge = ({ as: T = 'div', drift, lit, className, children, ...rest }) =>
  <T className={cx('cl-spectral-edge', drift && 'is-drift', lit && 'is-lit', className)} {...rest}>{children}</T>

export function PrismSweep({ play, className, ...rest }) {
  const photo = useCapture().caustic
  return (
    <div className={cx('cl-prism-sweep', play && 'is-play', className)} role="img" aria-label="Prism sweep" {...rest}>
      {photo ? <i className="cl-ps-photo" style={{ '--cl-photo': `url("${photo}")` }} /> : null}
      <i className="cl-ps-caustic" /><i className="cl-ps-beam" /><i className="cl-ps-fan" /><i className="cl-ps-prism" />
    </div>
  )
}

export const SolidLight = ({ as: T = 'div', className, children, ...rest }) => <T className={cx('cl-solid-light', className)} {...rest}>{children}</T>

export const ChromeRim = ({ as: T = 'div', className, children, ...rest }) => <T className={cx('cl-chrome-rim', className)} {...rest}>{children}</T>

export const CutGlassTile = ({ as: T = 'div', car, solid, className, children, ...rest }) =>
  <T className={cx('cl-cut-glass', car && 'is-car', solid && 'is-solid', className)} {...rest}>{children}</T>
