// Typography: the Figma board "02 Typography" (light 35:2, dark 381:21278) set in live type.
import React from 'react'
import './board.css'
import './Typography.css'

const SPECIMENS = [['Bentley Light', 300], ['Bentley Regular', 400]]

// [token, size / line height, weight name, sample, extra style]
const L = 300, R = 400
const tight = '-0.015em'
const s = (size, line, weight, more) => ({ fontSize: size, lineHeight: line + 'px', fontWeight: weight, ...more })
const SCALES = [
  ['In-car (1668 x 1592 centre display, 188 ppi)', [
    ['car-display', '112px / 120px', 'Light', '0 mph', s(112, 120, L, { letterSpacing: tight })],
    ['car-headline', '64px / 72px', 'Light', '22.5°', s(64, 72, L, { letterSpacing: tight })],
    ['car-title', '44px / 52px', 'Regular', 'Good evening, Jake', s(44, 52, R)],
    ['car-body', '32px / 44px', 'Regular', 'Next: The Ivy, Manchester', s(32, 44, R)],
    ['car-label', '28px / 36px', 'Regular', 'Auto', s(28, 36, R, { letterSpacing: '1.68px', textTransform: 'uppercase' })],
    ['car-caption', '24px / 32px', 'Regular', 'Updated just now', s(24, 32, R)],
  ]],
  ['App (iOS and Android, 1x)', [
    ['app-display', '44px / 48px', 'Light', '231 miles', s(44, 48, L, { letterSpacing: tight })],
    ['app-title', '32px / 38px', 'Light', 'Good afternoon', s(32, 38, L, { letterSpacing: tight })],
    ['app-headline', '20px / 26px', 'Light', 'Your Torcal', s(20, 26, L, { letterSpacing: tight })],
    ['app-body', '17px / 24px', 'Light', 'Vehicle locked', s(17, 24, L)],
    ['app-label', '13px / 16px', 'Regular', 'Lock', s(13, 16, R, { letterSpacing: '1.04px', textTransform: 'uppercase' })],
    ['app-caption', '13px / 18px', 'Regular', 'Last updated 2 min ago', s(13, 18, R)],
  ]],
  ['Web', [
    ['web-display', '104px / 104px', 'Light', 'Extraordinary', s(104, 104, L, { letterSpacing: tight })],
    ['web-h1', '64px / 68px', 'Light', 'Introducing the Torcal', s(64, 68, L, { letterSpacing: tight })],
    ['web-h2', '40px / 46px', 'Light', 'Performance', s(40, 46, L, { letterSpacing: tight })],
    ['web-h3', '24px / 32px', 'Light', 'Range and charging', s(24, 32, L, { letterSpacing: tight })],
    ['web-body', '18px / 28px', 'Light', 'Body copy at a clearly legible size.', s(18, 28, L)],
    ['web-label', '14px / 20px', 'Regular', 'Configure', s(14, 20, R, { letterSpacing: '1.4px', textTransform: 'uppercase' })],
    ['web-caption', '14px / 20px', 'Regular', 'Images for illustration only', s(14, 20, R)],
  ]],
]

export default function Typography() {
  return (
    <article className="bd typ">
      <header><h1>Typography</h1></header>

      <section className="bd-sec" aria-label="Specimen">
        <div className="typ-spec">
          {SPECIMENS.map(([name, weight]) => (
            <div key={name} className="bd-box typ-card" style={{ fontWeight: weight }}>
              <p className="typ-glyph" aria-hidden="true">Aa</p>
              <h2 className="typ-name">{name}</h2>
              <p className="typ-chars">
                <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
                <span>abcdefghijklmnopqrstuvwxyz</span>
                <span>0123456789 ° %</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bd-sec">
        <h2>Three Platform Scales</h2>
        <div className="bd-scroll" tabIndex={0} role="group" aria-label="Three platform scales, scroll sideways for all three">
          <div className="typ-scales">
            {SCALES.map(([platform, rows]) => (
              <div key={platform} className="typ-scale">
                <h3 className="typ-platform">{platform}</h3>
                <dl className="typ-rows">
                  {rows.map(([token, size, weight, sample, style]) => (
                    <div key={token} className="typ-row">
                      <dt className="typ-specline">{token} {size}, {weight}</dt>
                      <dd className="typ-sample" style={style}>{sample}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>
    </article>
  )
}
