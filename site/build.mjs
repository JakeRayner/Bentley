// Build the Bentley Digital docs site and the Figma boards from one source.
// Usage: node site/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
import { fileURLToPath } from 'node:url';
const SITE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SITE, '..');
const DIST = path.join(SITE, 'dist');
const TOKFILE = [path.join(ROOT, 'design-system/tokens.json'), path.join(SITE, 'tokens.json')].find(f => fs.existsSync(f));
const tok = JSON.parse(fs.readFileSync(TOKFILE, 'utf8'));
const L = require('./src/lib.js');

/* ---------- resolve tokens ---------- */
const THEMES = tok.color.themes.map(t => t.id);
const D = Object.fromEntries(tok.color.tokens.map(t => [t.name, t.value]));
const res = (n, th) => { let v = D[n]; if (typeof v !== 'string') v = v[th] ?? v[THEMES[0]]; const m = v.match(/^\{(.+)\}$/); return m ? res(m[1], th) : v; };
const prim = {}, sem = {}, usage = {};
for (const t of tok.color.tokens) {
  usage[t.name] = t.usage.replace(/^\[(Brand book|Proposal)\]\s*/, '');
  if (typeof t.value === 'string') prim[t.name] = res(t.name, 'bentley');
  else sem[t.name] = Object.fromEntries(THEMES.map(th => [th, res(t.name, th)]));
}
const shadowVal = (t, th) => typeof t.value === 'string' ? t.value : (t.value[th] ?? t.value.bentley);
const hexA = (h, a) => { const n = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); return `rgba(${n.join(',')},${a})`; };
let css = ':root{\n';
for (const [k, v] of Object.entries(prim)) css += `  --${k}:${v};\n`;
for (const k of ['spacing', 'radius', 'blur', 'duration', 'easing', 'borderWidth', 'opacity', 'layout', 'surface']) for (const x of (tok[k] || { tokens: [] }).tokens) css += `  --${x.name}:${x.value};\n`;
for (const m of (tok.material || { tokens: [] }).tokens) for (const k of ['fill', 'edge', 'text']) css += `  --${m.name}-${k}:${m[k]};\n`;
css += '}\n';
for (const th of THEMES) {
  css += `.t-${th}{color-scheme:${th.startsWith('daylight') ? 'light' : 'dark'};\n`;
  for (const [k, v] of Object.entries(sem)) css += `  --${k}:${v[th]};\n`;
  for (const s of tok.shadow.tokens) css += `  --${s.name}:${shadowVal(s, th)};\n`;
  for (const a of [10, 14, 18, 20, 22, 34, 60]) css += `  --accent-a${a}:${hexA(sem.accent[th], a / 100)};\n`;
  css += '}\n';
}
const TOKENS = { prim, sem, usage, themes: tok.color.themes, type: tok.type, spacing: tok.spacing.tokens, radius: tok.radius.tokens, blur: tok.blur.tokens, duration: tok.duration.tokens, durationNote: tok.duration.note, easing: tok.easing.tokens, layout: tok.layout.tokens, surface: tok.surface ? tok.surface.tokens : [], surfaceNote: tok.surface ? tok.surface.note : '', material: tok.material ? tok.material.tokens : [], materialNote: tok.material ? tok.material.note : '', themeRoles: tok.themeRoles || null };

/* ---------- assets ---------- */
const FONTDIR = path.join(ROOT, 'Bentley Fonts/Bentley update WEB/WOFF-TT/Fonts');
const FONTS = [['Bentley-Light.woff', 300], ['Bentley-Regular.woff', 400]];
const LOGODIR = path.join(ROOT, 'Bentley Logo');
const b64 = f => fs.readFileSync(f).toString('base64');
// The Bentley typeface and Wings are licensed brand files: used only when present locally, never committed.
const HAS_BRAND = fs.existsSync(FONTDIR) && fs.existsSync(LOGODIR);
fs.mkdirSync(path.join(DIST, 'fonts'), { recursive: true });
fs.mkdirSync(path.join(DIST, 'assets'), { recursive: true });
if (HAS_BRAND) {
  for (const [f] of FONTS) fs.copyFileSync(path.join(FONTDIR, f), path.join(DIST, 'fonts', f));
  fs.copyFileSync(path.join(LOGODIR, 'Simplified Negative.svg'), path.join(DIST, 'assets/wings-negative.svg'));
  fs.copyFileSync(path.join(LOGODIR, 'Simplified Positive.svg'), path.join(DIST, 'assets/wings-positive.svg'));
}
const fontCss = inline => !HAS_BRAND ? '' : FONTS.map(([f, w]) => `@font-face{font-family:"Bentley";font-weight:${w};font-style:normal;font-display:swap;src:url(${inline ? 'data:font/woff;base64,' + b64(path.join(FONTDIR, f)) : 'fonts/' + f}) format("woff")}`).join('\n');

const styles = fs.readFileSync(path.join(SITE, 'src/styles.css'), 'utf8');
const libSrc = fs.readFileSync(path.join(SITE, 'src/lib.js'), 'utf8');
const appSrc = fs.readFileSync(path.join(SITE, 'src/app.js'), 'utf8');

/* ---------- site ---------- */
const shell = `<header class="top">
  <button class="chip-btn menu-btn" aria-label="Open navigation">${L.icon('menu', 20)}</button>
  <a class="top__brand" href="#intro"><img class="wings-neg" src="assets/wings-negative.svg" alt="Bentley"><img class="wings-pos" src="assets/wings-positive.svg" alt="Bentley"><span class="top__name">Bentley Digital</span><span class="top__ver">v2.0</span></a>
  <span class="top__spacer"></span>
  <label class="top__search">${L.icon('search', 18)}<input id="nav-q" placeholder="Search the system" aria-label="Search the system"></label>
  <div class="top__ctrl"><button class="chip-btn" id="mood-btn" title="Change Curation mode"><span class="mood-dot"></span><span class="lbl" id="mood-lbl">Bentley</span></button><button class="chip-btn" id="chrome-btn" title="Light or dark"></button></div>
</header>
<div class="shell"><nav class="side" id="side" aria-label="Design system"></nav><main id="main"></main></div>`;
const siteBody = `<title>Bentley Digital</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
${fontCss(false)}
${css}
${styles}
</style>
${shell}
<script>window.TOKENS=${JSON.stringify(TOKENS)};window.LOGO_NEG="assets/wings-negative.svg";window.LOGO_POS="assets/wings-positive.svg";</script>
<script>${libSrc}</script>
<script>${appSrc}</script>`;
// Online build: no licensed brand files (typeface, Wings). Arial fallback (the Brand Book's fallback font) and a text wordmark.
const mark = fill => 'data:image/svg+xml;base64,' + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="168" height="36" viewBox="0 0 168 36"><text x="84" y="24" text-anchor="middle" font-family="Arial, sans-serif" font-size="17" letter-spacing="6" fill="${fill}">BENTLEY</text></svg>`).toString('base64');
const onlineBody = (HAS_BRAND ? siteBody.replace(fontCss(false), '/* The Bentley typeface is licensed for official Bentley use and is not bundled online. */') : siteBody)
  .replaceAll('assets/wings-negative.svg', mark('#fbfaf5'))
  .replaceAll('assets/wings-positive.svg', mark('#040404'));
fs.writeFileSync(path.join(DIST, 'artifact.html'), onlineBody);
const fullDoc = body => `<!doctype html>\n<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body class="t-daylight">\n${body}\n</body></html>`;
fs.writeFileSync(path.join(DIST, 'online.html'), fullDoc(onlineBody));
fs.writeFileSync(path.join(DIST, 'index.html'), HAS_BRAND ? `<!doctype html>\n<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"></head><body class="t-daylight">\n${siteBody}\n</body></html>` : fullDoc(onlineBody));

/* ---------- Figma boards ---------- */
L.figma = true;
const nm = L.nm;
const LOGO_NEG = HAS_BRAND ? 'data:image/svg+xml;base64,' + b64(path.join(LOGODIR, 'Simplified Negative.svg')) : mark('#fbfaf5');
const LOGO_POS = HAS_BRAND ? 'data:image/svg+xml;base64,' + b64(path.join(LOGODIR, 'Simplified Positive.svg')) : mark('#040404');
const lum = h => { const c = [1, 3, 5].map(i => { let v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
const fgOn = h => lum(h) > .35 ? '#040404' : '#fbfaf5';
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)).join(' ');

const board = (num, kicker, title, lead, width, body, mode = 'daylight') => `<section class="board t-${mode}" style="width:${width}px"${nm(`${num} ${title}`, `mode:${mode};bg:surface-canvas`)}>
  <div class="board__head"${nm('Header')}><span class="board__kicker"${nm('Kicker', 'fg:text-secondary')}>${num}  ${kicker}</span><span class="board__title"${nm('Title', 'fg:text-primary')}>${title}</span>${lead ? `<span class="board__lead"${nm('Lead', 'fg:text-secondary')}>${lead}</span>` : ''}</div>
  ${body}
</section>`;
const part = (title, desc, body) => `<div class="part"${nm(title)}><div class="part__head"${nm('Section header')}><span class="part__title"${nm('Title', 'fg:text-primary')}>${title}</span>${desc ? `<span class="part__desc"${nm('Description', 'fg:text-secondary')}>${desc}</span>` : ''}</div>${body}</div>`;
const stg = (mode, label, html, cls = '') => `<div class="fstage t-${mode} ${cls}"${nm('Stage / ' + label, `mode:${mode};bg:${mode === 'daylight' ? 'surface-raised' : 'surface-canvas'};bd:stroke-hairline`)}><span class="fstage__label"${nm('Label', 'fg:text-secondary')}>${label}</span><div class="fstage__body ${cls}"${nm('Content')}>${html}</div></div>`;
const pair = (label, html, cls = '') => `<div class="fpair"${nm(label)}>${stg('bentley', 'Dark', html, cls)}${stg('daylight', 'Light', html, cls)}</div>`;
const cap = L.cap;

const B = [];
// 00 Cover
B.push(`<section class="board board--cover t-bentley" style="width:2400px"${nm('00 Cover', 'mode:bentley;bg:surface-canvas')}>
  <i class="cover__bloom"${nm('Light bloom')}></i>
  <div class="cover__top"${nm('Top')}><img src="${LOGO_NEG}" alt="Bentley"${nm('Bentley Wings')}><span class="board__kicker"${nm('Meta', 'fg:text-secondary')}>Design system, version 2.0, concept</span></div>
  <div class="cover__mid"${nm('Title block')}><span class="cover__title"${nm('Title', 'fg:text-primary')}>Bentley Digital</span><span class="board__lead"${nm('Lead', 'fg:text-secondary')}>One design system for every Bentley screen: the in-car displays, the My Bentley app and bentleymotors.com. One set of tokens, on the Bentley Brand Book.</span></div>
  <div class="cover__row"${nm('Principles')}>${[['One brand, many surfaces', 'Colour, type and motion are fixed. Layout and density adapt.'], ['Mood changes light, never legibility', 'Curation modes change the accent only.'], ['Effortless first', 'One clear action per view. Status is prioritised.'], ['Crafted, not decorated', 'Quiet surfaces, real photography, light as material.']].map(([t, d]) => `<div class="cover__card"${nm('Principle', 'bg:frosted;bd:stroke-hairline;blur:md')}><span class="part__title"${nm('Title', 'fg:text-primary')}>${t}</span><span class="part__desc"${nm('Body', 'fg:text-secondary')}>${d}</span></div>`).join('')}</div>
  <div class="cover__toc"${nm('Contents', 'fg:text-secondary')}>${['Colour', 'Themes', 'Typography', 'Layout', 'Icons', 'Buttons', 'Inputs', 'Selection', 'Content', 'In-car', 'Screens'].map((x, i) => `<span>${String(i + 1).padStart(2, '0')} ${x}</span>`).join('')}</div>
</section>`);
// 01 Colour
B.push(board('01', 'Foundations', 'Colour', 'Four brand colours from the Brand Book, warm neutral scales derived from them in OKLCH, and one accent per Curation mode.', 2800,
  part('Primary colours', 'Brand Book values. Exact, never sampled.', `<div class="frow"${nm('Swatches')}>${[['brand-green', 'Bentley Green'], ['brand-heritage', 'Heritage White'], ['brand-white', 'White'], ['brand-black', 'Black']].map(([n, t]) => { const h = prim[n], f = fgOn(h); return `<div class="fsw" style="background:${h};color:${f}"${nm(t, 'bg:' + n.replace('-', '/') + '!prim')}><span class="fsw__pill" style="border-color:${f}"${nm('Tag')}>Brand book</span><span class="fsw__name"${nm('Name')}>${t}</span><span class="fsw__meta"${nm('Values')}>HEX ${h.toUpperCase()}\nRGB ${rgb(h)}\nToken ${n}</span></div>`; }).join('')}</div>`) +
  part('Tonal scales', 'Green 800, Heritage 200 and Ink 0 are the brand colours themselves.', [['green', ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']], ['heritage', ['50', '100', '200', '300', '400', '500', '600', '700']], ['ink', ['0', '50', '100', '200', '300', '400']]].map(([f, st]) => `<div class="fscale"${nm('Scale / ' + cap(f))}><span class="part__sub"${nm('Name', 'fg:text-primary')}>${cap(f)}</span><div class="fstrip"${nm('Strip')}>${st.map(s => { const h = prim[f + '-' + s]; return `<div style="background:${h};color:${fgOn(h)}"${nm(f + '/' + s, 'bg:' + f + '/' + s + '!prim')}><b>${s}</b><span>${h.toUpperCase()}</span></div>`; }).join('')}</div></div>`).join('')) +
  part('Curation moods', 'The only colours that change between modes.', `<div class="frow"${nm('Moods')}>${L.moods.map(([k, n]) => `<div class="fmood t-${k}"${nm('Mood / ' + n, 'mode:' + k)}><i${nm('Bloom')}></i><span class="fmood__dot"${nm('Swatch', 'bg:accent')}></span><span class="fsw__name"${nm('Name')}>${n}</span><span class="fsw__meta"${nm('Value')}>mood-${k}  ${prim['mood-' + k].toUpperCase()}</span></div>`).join('')}</div>`) +
  part('Status', 'One set with the telltales: the bright colours are the R121 telltale colours, used on dark; Daylight uses the same hues darkened to pass AA on white. Always with an icon or a label.', `<div class="fstrip fstrip--tall"${nm('Status strip')}>${['green', 'yellow', 'red', 'blue'].map(k => [prim['signal-' + k], 'signal/' + k, { green: 'Success', yellow: 'Warning', red: 'Error', blue: 'Info' }[k]]).concat(['green', 'yellow', 'red', 'blue'].map(k => [prim['signal-' + k + '-dark'], 'signal/' + k + '-dark', 'On Daylight'])).map(([h, v, t]) => `<div style="background:${h};color:${fgOn(h)}"${nm(v, 'bg:' + v + '!prim')}><b>${t}</b><span>${h.toUpperCase()}</span></div>`).join('')}</div>`)));
// 02 Themes
B.push(board('02', 'Foundations', 'Themes and Curation', 'Three themes: Light (the Brand Book), Glass (leads: the car and the app default) and Dark (flat and accessible). The Curation Engine sits on every theme: the mood changes the light and the accent, never the legibility.', 2800,
  `<div class="frow"${nm('Themes')}>${['bentley', 'comfort', 'sport', 'refresh', 'daylight'].map(t => `<div class="ftheme t-${t}"${nm('Theme / ' + cap(t), 'mode:' + t + ';bg:surface-canvas;bd:stroke-hairline')}><span class="part__title"${nm('Name', 'fg:text-primary')}>${cap(t)}</span>${['surface-canvas', 'surface-raised', 'surface-sunken', 'stroke-hairline', 'text-primary', 'text-secondary', 'accent', 'action-primary', 'frosted', 'status-success', 'status-error'].map(n => `<div class="ftheme__row"${nm('Token')}><i style="background:var(--${n})"${nm('Swatch', 'bg:' + n.replace('-', '/') + ';bd:stroke-hairline')}></i><span${nm('Name', 'fg:text-primary')}>${n}</span></div>`).join('')}<div class="ftheme__demo"${nm('Demo')}>${L.button({ size: 'sm', label: 'Unlock' })}${L.switch({ on: true })}${L.tag({ label: 'Charging', icon: 'bolt' })}</div></div>`).join('')}</div>`));
// 03 Typography
const typeCol = g => `<div class="ftype"${nm('Scale / ' + g.name.split(' (')[0])}><span class="part__sub"${nm('Platform', 'fg:text-primary')}>${g.name}</span>${g.styles.map(s => `<div class="ftype__row"${nm(s.name)}><span class="ftype__meta"${nm('Spec', 'fg:text-secondary')}>${s.name}\n${s.fontSize} / ${s.lineHeight}, ${s.fontWeight === 300 ? 'Light' : 'Regular'}</span><span style="font-size:${s.fontSize};line-height:${s.lineHeight};font-weight:${s.fontWeight};letter-spacing:${s.letterSpacing || 'normal'};${/label/.test(s.name) ? 'text-transform:uppercase;' : ''}white-space:nowrap"${nm('Sample', 'fg:text-primary')}>${s.sample}</span></div>`).join('')}</div>`;
B.push(board('03', 'Foundations', 'Typography', 'The Bentley typeface. Light for display and hero values, Regular for everything else. Uppercase only for navigation, buttons and retailer names.', 3000,
  `<div class="frow"${nm('Specimen')}><div class="faa"${nm('Light', 'bg:surface-raised;bd:stroke-hairline')}><span class="faa__g" style="font-weight:300"${nm('Glyph', 'fg:text-primary')}>Aa</span><span class="part__title"${nm('Name', 'fg:text-primary')}>Bentley Light</span><span class="part__desc" style="font-weight:300"${nm('Characters', 'fg:text-secondary')}>ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789 °%</span></div><div class="faa"${nm('Regular', 'bg:surface-raised;bd:stroke-hairline')}><span class="faa__g"${nm('Glyph', 'fg:text-primary')}>Aa</span><span class="part__title"${nm('Name', 'fg:text-primary')}>Bentley Regular</span><span class="part__desc"${nm('Characters', 'fg:text-secondary')}>ABCDEFGHIJKLMNOPQRSTUVWXYZ\nabcdefghijklmnopqrstuvwxyz\n0123456789 °%</span></div></div>` +
  part('Three platform scales', 'In-car sizes for the 1668 x 1592 centre display at about 188 ppi. App sizes scale with Dynamic Type.', `<div class="frow frow--top"${nm('Scales')}>${tok.type.groups.map(typeCol).join('')}</div>`)));
// 04 Layout
B.push(board('04', 'Foundations', 'Layout, radius and blur', '4px spacing base. Radius 0 on every surface and control; full only where round is the meaning. Glass always uses the glass blur (24).', 2600,
  part('Spacing', null, `<div class="fspc"${nm('Spacing scale')}>${tok.spacing.tokens.map(s => `<div class="fspc__i"${nm(s.name)}><i style="width:${parseInt(s.value)}px;height:${parseInt(s.value)}px"${nm('Block', 'bg:accent')}></i><span${nm('Name', 'fg:text-secondary')}>${s.name.replace('space-', '')}\n${s.value}</span></div>`).join('')}</div>`) +
  part('Radius', null, `<div class="frow"${nm('Radius scale')}>${tok.radius.tokens.map(r => `<div class="frad"${nm(r.name)}><i style="border-radius:${Math.min(parseInt(r.value), 80)}px"${nm('Shape', 'bg:frosted;bd:text-primary')}></i><span class="part__sub"${nm('Name', 'fg:text-primary')}>${r.name.replace('radius-', '')}  ${parseInt(r.value) > 999 ? 'full' : r.value}</span><span class="part__desc"${nm('Usage', 'fg:text-secondary')}>${r.usage}</span></div>`).join('')}</div>`) +
  part('Frosted surfaces and blur', null, `<div class="ffrost"${nm('Frost demo')}><i class="ffrost__a"></i><i class="ffrost__b"></i><i class="ffrost__c"></i>${tok.blur.tokens.map((b, i) => `<div class="frost" style="background:rgba(251,250,245,${[.05, .08, .14][i]});backdrop-filter:blur(${b.value})"${nm('Frosted / ' + b.name, 'blur:' + ['sm', 'md', 'lg'][i])}><b>${b.name}</b><span>${b.value}</span></div>`).join('')}</div>`)));
// 05 Icons
B.push(board('05', 'Assets', 'Icons', `${Object.keys(L.icons).length} line icons on a 24px grid, 1.5px stroke, round caps. Each is a component, swapped into buttons with an instance-swap property. A proposal, to be checked against any internal Bentley set.`, 2600,
  L.iconGroups.map(([g, list]) => part(g, null, `<div class="ficons"${nm('Grid')}>${list.map(n => `<div class="fic"${nm('Tile', 'bg:surface-raised;bd:stroke-hairline')}>${L.icon(n, 24, 'comp:Icon / ' + L.iconTitle(n) + ';fg:text-primary')}<span${nm('Name', 'fg:text-secondary')}>${n}</span></div>`).join('')}</div>`)).join('') +
  part('Sizes', '16 dense, 20 buttons, 24 default, 48 in-car.', `<div class="frow frow--center"${nm('Sizes')}>${[16, 20, 24, 32, 48].map(s => `<div class="fic fic--auto"${nm('Size ' + s, 'bg:surface-raised;bd:stroke-hairline;fg:text-primary')}>${L.icon('lock', s)}<span>${s}</span></div>`).join('')}</div>`)));
// 06 Buttons
const SZ = { sm: 'Compact', md: 'Medium', car: 'In-car' };
B.push(board('06', 'Components', 'Buttons', 'One set everywhere. Light: Bentley Green primary. Dark: solid white primary. Glass: the bright glass block, with a quieter grey glass secondary. Radius 0. Properties: Label, Show icon, Icon (instance swap).', 3400,
  part('Button, main component', 'Variant × Size × State. Built on the dark stage; place it in any mode.', stg('bentley', 'Main component', `<div class="fbtn-grid"${nm('Variants')}>${['sm', 'md', 'car'].map(s => `<div class="fbtn-row"${nm(SZ[s])}>${['primary', 'secondary', 'tertiary'].map(v => ['default', 'pressed', 'disabled'].map(st => L.button({ variant: v, size: s, state: st, comp: true, icon: 'arrow-right', iconEnd: true }))).flat().join('')}</div>`).join('')}</div>`, 'fstage--start')) +
  part('In context', 'The same buttons in Bentley and Daylight.', pair('Context', L.button({ label: 'Unlock', icon: 'unlock' }) + L.button({ variant: 'secondary', label: 'Pre-condition' }) + L.button({ variant: 'tertiary', label: 'Details' }))) +
  part('Icon button', 'For actions known by their icon. Needs an accessible name.', stg('bentley', 'Main component', `<div class="frow frow--center"${nm('Variants')}>${['primary', 'secondary', 'tertiary'].map(v => ['md', 'car'].map(s => L.iconButton({ variant: v, size: s, icon: 'lock', comp: true }))).flat().join('')}</div>`)) +
  part('Button pure', 'A text link with an arrow, for stories and cards.', pair('Pure', L.pure({ comp: false }) + L.pure({ label: 'Configure your Torcal', size: 'lg' })))));
// 07 Inputs
B.push(board('07', 'Components', 'Inputs', 'Label above, value inside, help or message below. The border carries state; an icon always accompanies colour.', 2800,
  part('Text field, main component', null, stg('daylight', 'Main component', `<div class="frow"${nm('States')}>${[['default', 'Registration', '', 'As shown on your V5C'], ['focus', 'Registration', 'BN26 TRC', ''], ['error', 'Email', 'alex@example', 'Add the full email address'], ['success', 'Retailer code', 'MAN-014', 'Bentley Manchester'], ['disabled', 'VIN', 'Locked to this car', '']].map(([st, l, v, m]) => L.field({ state: st, label: l, value: v, placeholder: 'For example AB26 CDE', description: st === 'default' ? m : '', message: (st === 'error' || st === 'success') ? m : '', comp: true })).join('')}</div>`)) +
  part('Variants on dark', null, stg('bentley', 'Dark', `<div class="frow"${nm('Examples')}>${L.field({ label: 'Charge limit', value: '80', unit: '%', icon: 'bolt' })}${L.field({ label: 'Destination', placeholder: 'Where to?', icon: 'pin', clear: true })}${L.field({ label: 'Email', value: 'alex@example', state: 'error', message: 'Add the full email address' })}</div>`)) +
  part('Search and select', null, pair('Search and select', L.search({ comp: true }) + L.search({ value: 'Bentley Manchester' }) + L.select({ comp: true }) + L.select({ open: true, value: 'Comfort', comp: true }), 'fstage--top'))));
// 08 Selection
B.push(board('08', 'Components', 'Selection', 'Switches act immediately and take the mood accent when on. Checkboxes and radios for forms. Segmented controls switch views.', 2800,
  part('Switch', null, pair('Switch', L.switch({ label: 'Seat heating', comp: true }) + L.switch({ on: true, label: 'Pre-condition', comp: true }) + L.switch({ on: true, label: 'Digital detox', disabled: true, comp: true }))) +
  part('Checkbox and radio', null, pair('Checkbox and radio', L.checkbox({ comp: true }) + L.checkbox({ checked: true, label: 'Send me service reminders', comp: true }) + L.radio({ checked: true, label: 'Collect from home', comp: true }) + L.radio({ label: 'Drop off at retailer', comp: true }))) +
  part('Segmented control', null, pair('Segmented', L.segmented({ comp: true }) + L.segmented({ items: ['Bentley', 'Comfort', 'Sport', 'Refresh'], selected: 1 }))) +
  part('Tags and status badges', 'Status uses a dot and a word, never colour alone.', pair('Tags', L.tag({ label: 'All', selected: true, comp: true }) + L.tag({ label: 'Charging', icon: 'bolt', comp: true }) + ['success', 'warning', 'error', 'info'].map(s => L.badge({ status: s, comp: true, label: { success: 'Charged', warning: 'Low range', error: 'Door open', info: 'Update ready' }[s] })).join('')))));
// 09 Content
B.push(board('09', 'Components', 'Content and feedback', 'Cards hold one idea. List rows lead somewhere. Notifications confirm a remote command or raise something that needs attention.', 2800,
  part('Status cards and list rows', null, pair('Cards', L.statCard({ comp: true }) + L.statCard({ icon: 'gauge', label: 'Range', value: '231', unit: 'miles', meta: 'At current consumption' }) + `<div class="fcol"${nm('Rows')}>${L.listRow({ comp: true })}${L.listRow({ icon: 'bolt', title: 'Charging schedule', sub: 'Off-peak, 00:30 to 05:30', trail: 'On' })}</div>`, 'fstage--top')) +
  part('Notifications', null, pair('Notifications', `<div class="fcol"${nm('Stack')}>${L.toast({ comp: true })}${L.toast({ status: 'warning', title: 'Range below 30 miles', text: 'Three chargers within two miles of you.', comp: true })}${L.toast({ status: 'error', title: 'Could not lock', text: 'The driver door is open.', comp: true })}</div>`)) +
  part('Navigation', 'Web tabs and the app tab bar.', pair('Navigation', `<div class="fcol"${nm('Nav')}>${L.tabs({ comp: true })}${L.tabbar({ comp: true })}</div>`))));
// 10 In-car components
B.push(board('10', 'In-car', 'In-car components', 'Sized for the 1668 x 1592 centre display at real pixels. Climate status sits above the physical controls; widgets show live state.', 3600,
  part('Climate bar', null, stg('bentley', 'Dark', L.climate({ comp: true }))) +
  part('Widgets', 'Navigation, media, range and Curation. Content can be chosen and ordered; colour comes from the mood.', stg('bentley', 'Dark', `<div class="fwidgets"${nm('Widgets')}>${L.widgetNav()}${L.widgetMedia()}${L.widgetRange()}${L.widgetCuration()}</div>`)) +
  part('App tiles and buttons', null, stg('bentley', 'Dark', `<div class="frow"${nm('Tiles')}>${[['navigate', 'Navigation'], ['music', 'Media'], ['phone', 'Phone'], ['car', 'Vehicle'], ['grid', 'All apps']].map(([i, t], k) => `<div style="width:260px">${L.carTile({ icon: i, label: t, comp: k === 0 })}</div>`).join('')}${L.button({ size: 'car', label: 'Start route', icon: 'navigate' })}${L.iconButton({ size: 'car', icon: 'volume' })}</div>`))));
// 11 Screens: in-car home in four moods
B.push(board('11', 'Screens', 'In-car home', 'The Torcal centre display at 1668 x 1592. Live widgets replace the app grid; climate status is always visible. Shown in all four Curation modes. Sample data.', 7200,
  `<div class="frow frow--top"${nm('Moods')}>${L.moods.map(([k]) => L.inCarHome({ mood: k })).join('')}</div>`, 'bentley'));
// 12 App and web
B.push(board('12', 'Screens', 'App and web', 'My Bentley home for an EV, in dark and Daylight, and the bentleymotors.com Torcal page. Sample data; photography slots are for official Bentley media.', 2600,
  `<div class="frow frow--top"${nm('App')}>${L.appHome({ theme: 'bentley' })}${L.appHome({ theme: 'comfort' })}${L.appHome({ theme: 'daylight' })}</div>` + `<div${nm('Web')}>${L.webModel({ logo: LOGO_NEG })}</div>`));

const boardCss = `
body{margin:0;background:#e7e5de;font-family:var(--font)}
.wrap{display:flex;gap:200px;align-items:flex-start;padding:200px}
.board{flex:none;display:flex;flex-direction:column;gap:120px;padding:120px;border-radius:0;background:var(--surface-canvas);color:var(--text-primary)}
.board__head{display:flex;flex-direction:column;gap:24px}
.board__kicker{font-size:14px;letter-spacing:.1em;color:var(--text-secondary)}
.board__title{font-size:104px;line-height:1;letter-spacing:-.015em;font-weight:300}
.board__lead{font-size:24px;line-height:1.4;color:var(--text-secondary);max-width:1200px}
.part{display:flex;flex-direction:column;gap:40px}
.part__head{display:flex;flex-direction:column;gap:12px}
.part__title{font-size:40px;line-height:1.15;letter-spacing:-.015em;font-weight:300}
.part__sub{font-size:24px;line-height:1.3}
.part__desc{font-size:18px;line-height:1.5;color:var(--text-secondary);max-width:900px;white-space:pre-line}
.frow{display:flex;gap:32px;align-items:stretch}
.frow--top{align-items:flex-start}
.frow--center{align-items:center;justify-content:center}
.frow>*{flex:1}
.frow--top>*,.frow--center>*{flex:none}
.fcol{display:flex;flex-direction:column;gap:12px}
.fpair{display:flex;gap:32px}
.fpair>*{flex:1}
.fstage{display:flex;flex-direction:column;gap:32px;padding:56px;border-radius:0;background:var(--surface-canvas);border:1px solid var(--stroke-hairline);position:relative;overflow:hidden}
.t-daylight.fstage{background:var(--surface-raised)}
.fstage__label{font-size:13px;color:var(--text-primary)}
.fstage__body{display:flex;flex-wrap:wrap;gap:24px;align-items:center;justify-content:center}
.fstage__body.fstage--start{justify-content:flex-start}
.fstage__body.fstage--top{align-items:flex-start}
.fsw{flex:1;height:640px;border-radius:0;padding:44px;display:flex;flex-direction:column;justify-content:space-between;border:1px solid rgba(4,4,4,.08)}
.fsw__pill{align-self:flex-start;font-size:13px;border:1px solid;border-radius:0;padding:8px 14px;opacity:.8}
.fsw__name{font-size:56px;line-height:1.05;letter-spacing:-.015em;font-weight:300}
.fsw__meta{font-size:18px;line-height:1.6;white-space:pre-line;opacity:.85}
.fscale{display:flex;flex-direction:column;gap:16px}
.fstrip{display:flex;border-radius:0;overflow:hidden;border:1px solid var(--stroke-hairline)}
.fstrip>div{flex:1;height:220px;padding:24px;display:flex;flex-direction:column;justify-content:flex-end;gap:4px}
.fstrip b{font-weight:400;font-size:24px}.fstrip span{font-size:13px;opacity:.8}
.fstrip--tall>div{height:200px}
.fmood{flex:1;position:relative;overflow:hidden;height:460px;border-radius:0;padding:40px;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;background:#040404;color:#fbfaf5}
.fmood>i{position:absolute;width:640px;height:640px;left:50%;top:-260px;margin-left:-320px;background:radial-gradient(closest-side,var(--accent-a60),transparent)}
.fmood>*{position:relative}
.fmood__dot{width:80px;height:80px;border-radius:50%;background:var(--accent);margin-bottom:auto}
.ftheme{flex:1;display:flex;flex-direction:column;gap:14px;padding:36px;border-radius:0;background:var(--surface-canvas);border:1px solid var(--stroke-hairline);color:var(--text-primary)}
.ftheme__row{display:flex;align-items:center;gap:14px;font-size:16px}
.ftheme__row i{width:44px;height:44px;border-radius:0;border:1px solid var(--stroke-hairline);flex:none}
.ftheme__demo{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:16px}
.faa{flex:1;display:flex;flex-direction:column;gap:16px;padding:56px;border-radius:0;background:var(--surface-raised);border:1px solid var(--stroke-hairline)}
.faa__g{font-size:240px;line-height:1;letter-spacing:-.015em}
.ftype{flex:1;display:flex;flex-direction:column}
.ftype__row{display:flex;flex-direction:column;gap:8px;padding:24px 0;border-bottom:1px solid var(--stroke-hairline)}
.ftype__meta{font-size:14px;color:var(--text-secondary);white-space:pre-line}
.fspc{display:flex;gap:40px;align-items:flex-end}
.fspc__i{display:flex;flex-direction:column;gap:12px;align-items:center;font-size:14px;color:var(--text-secondary);text-align:center;white-space:pre-line}
.fspc__i i{background:var(--accent);border-radius:0;min-width:2px;min-height:2px}
.frad{display:flex;flex-direction:column;gap:12px}
.frad i{height:160px;background:var(--frosted);border:1.5px solid var(--text-primary)}
.ffrost{position:relative;overflow:hidden;height:420px;border-radius:0;display:flex;gap:32px;align-items:center;justify-content:center;background:#0f0e0b}
.ffrost>i{position:absolute;border-radius:50%}
.ffrost__a{width:700px;height:500px;left:200px;top:-60px;background:radial-gradient(closest-side,#ebba7e,transparent)}
.ffrost__b{width:700px;height:500px;left:900px;top:60px;background:radial-gradient(closest-side,#87ddd2,transparent)}
.ffrost__c{width:600px;height:400px;left:1300px;top:-100px;background:radial-gradient(closest-side,#dcd8c0,transparent)}
.ffrost .frost{position:relative;width:300px}
.ficons{display:flex;flex-wrap:wrap;gap:16px}
.fic{width:140px;height:140px;border-radius:0;background:var(--surface-raised);border:1px solid var(--stroke-hairline);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;font-size:13px;color:var(--text-secondary)}
.fic .bd-icon{color:var(--text-primary)}
.fic--auto{width:auto;height:auto;padding:28px 36px}
.fbtn-grid{display:flex;flex-direction:column;gap:40px}
.fbtn-row{display:flex;flex-wrap:wrap;gap:24px;align-items:center}
.fwidgets{display:grid;grid-template-columns:762px 762px;grid-auto-rows:560px;gap:28px}
.board--cover{position:relative;overflow:hidden;height:1500px;padding:120px 140px;justify-content:space-between;gap:0}
.cover__bloom{position:absolute;width:2200px;height:1400px;left:900px;top:-300px;background:radial-gradient(closest-side,rgba(220,216,192,.2),transparent)}
.board--cover>*{position:relative}
.cover__top{display:flex;justify-content:space-between;align-items:center}
.cover__top img{height:90px;width:auto}
.cover__mid{display:flex;flex-direction:column;gap:32px}
.cover__title{font-size:200px;line-height:1;letter-spacing:-.015em;font-weight:300}
.cover__row{display:flex;gap:32px}
.cover__card{flex:1;display:flex;flex-direction:column;gap:16px;padding:40px;border-radius:0;background:var(--frosted);border:1px solid var(--stroke-hairline)}
.cover__card .part__title{font-size:28px}
.cover__toc{display:flex;gap:40px;font-size:15px;letter-spacing:.06em;color:var(--text-secondary)}
`;
const figma = `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><title>Bentley Digital boards</title><style>
${fontCss(true)}
${css}
${styles}
${boardCss}
</style></head><body><div class="wrap">${B.join('\n')}</div></body></html>`;
fs.writeFileSync(path.join(DIST, 'figma-boards.html'), figma);
console.log('site', (fs.statSync(path.join(DIST, 'artifact.html')).size / 1024).toFixed(0) + 'KB', 'figma', (figma.length / 1024).toFixed(0) + 'KB', 'boards', B.length);
