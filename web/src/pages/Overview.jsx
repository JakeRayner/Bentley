import React from 'react'
const TILES = [['Foundations', '#/foundations/colour', null], ['Components', '#/components/controls', './img/web-torcal.jpg'], ['Examples', '#/examples', './deck/s/01.jpg']]
export default function Overview() {
  return (
    <div className="home">
      <div className="home-hero" role="img" aria-label="The Bentley Torcal in light green, driving" style={{ backgroundImage: 'url(./img/web-hero.jpg)' }} />
      <section className="home-band"><h1>Bentley Design System</h1></section>
      <div className="home-tiles">
        {TILES.map(([t, h, im]) => (
          <a key={t} href={h} className={'home-tile' + (im ? '' : ' spec')} style={im ? { backgroundImage: `url(${im})` } : undefined}>
            {!im && <span className="specimen" aria-hidden="true"><span>Bentley Light</span><span style={{ fontWeight: 400 }}>Bentley Regular</span><span style={{ fontWeight: 600 }}>Bentley SemiBold</span><span className="x">Bentley Expanded</span></span>}
            <span className="tx"><b>{t}</b></span>
          </a>
        ))}
      </div>
    </div>
  )
}
