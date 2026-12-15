/* Bentley Digital component library.
   Pure string renderers shared by the docs site (browser) and the Figma board build (Node).
   In Figma mode every element carries an aria-label that becomes its layer name, with
   {hints} that the import script turns into variable bindings and components. */
(function (root) {
  const L = { figma: false };
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const nm = (name, hints) => {
    if (!L.figma || !name) return '';
    return ` aria-label="${name}${hints ? ' {' + hints + '}' : ''}"`;
  };
  L.nm = nm;
  L.cap = cap;

  /* ---------- Icons: 24px grid, 1.5px stroke, round caps. [Proposal] ---------- */
  const I = {
    home: '<path d="M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.4-4.4"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    'chevron-right': '<path d="m9.5 6 6 6-6 6"/>',
    'chevron-left': '<path d="m14.5 6-6 6 6 6"/>',
    'chevron-down': '<path d="m6 9.5 6 6 6-6"/>',
    'chevron-up': '<path d="m6 14.5 6-6 6 6"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    external: '<path d="M14 5h5v5M19 5l-8 8M17 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    unlock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 7.7-1.5"/>',
    key: '<circle cx="8" cy="14" r="4"/><path d="m11 11 8.5-8.5M16.5 5.5 19 8M14 8l2 2"/>',
    car: '<path d="M4.5 16v-3.5l1.8-4.6A2 2 0 0 1 8.2 6.6h7.6a2 2 0 0 1 1.9 1.3l1.8 4.6V16"/><path d="M3.5 16h17v2.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V18h-9v.5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1z"/><path d="M4.5 12.5h15M7 14.5h1.5M15.5 14.5H17"/>',
    bolt: '<path d="M13 3 6 13.5h5.5L10.5 21 18 10.5h-5.5z"/>',
    battery: '<rect x="3" y="8" width="16" height="8" rx="2"/><path d="M21.5 11v2M6.5 11v2M9.5 11v2M12.5 11v2"/>',
    plug: '<path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0z"/><path d="M12 16v5"/>',
    thermometer: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a3.5 3.5 0 1 1-4 0z"/><path d="M12 10v6.5"/>',
    airflow: '<path d="M3 9h10.5a2.5 2.5 0 1 0-2.5-2.5M3 15h14.5a2.5 2.5 0 1 1-2.5 2.5M3 12h7"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 6l2.5-1.5M9.5 19.5 12 18l2.5 1.5"/>',
    seat: '<path d="M8.5 4h3l1.5 9h4.5a1.5 1.5 0 0 1 1.5 1.5V18H10a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M9 21h10"/>',
    'seat-heat': '<path d="M10 4h3l1.5 9H18a1.5 1.5 0 0 1 1.5 1.5V18h-8a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M10.5 21h9M5 8.5c1 1 1 2 0 3s-1 2 0 3"/>',
    steering: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M3.5 10.5 9.5 12M14.5 12l6-1.5M12 14.5V21"/>',
    gauge: '<path d="M4.5 17a8.5 8.5 0 1 1 15 0"/><path d="m12 13.5 4-4.5"/><circle cx="12" cy="14" r="1.2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    moon: '<path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>',
    diamond: '<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 7.5 16.5 12 12 16.5 7.5 12z"/>',
    leaf: '<path d="M5 19C5 11 10 6 19 5c0 9-5 14-14 14z"/><path d="M5 19l7-7"/>',
    'eye-off': '<path d="M4 4l16 16M10 5.7a9.6 9.6 0 0 1 2-.2c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5a9 9 0 0 0 4.4-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.5"/>',
    navigate: '<path d="M12 3l7 18-7-4-7 4z"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h7.5a3.5 3.5 0 0 0 0-7h-7a3.5 3.5 0 0 1 0-7H16"/>',
    play: '<path d="M8 5.5v13l10.5-6.5z"/>',
    pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
    'skip-next': '<path d="M6 6v12l9-6zM18 6v12"/>',
    'skip-prev': '<path d="M18 6v12l-9-6zM6 6v12"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
    volume: '<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4"/>',
    wifi: '<path d="M4.5 10a11 11 0 0 1 15 0M7.5 13.2a6.5 6.5 0 0 1 9 0M10.5 16.3a2 2 0 0 1 3 0"/><path d="M12 19.3v.2"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/>',
    wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.2 5.2L4 17v3h3l5.5-5.5a4 4 0 0 0 5.2-5.2l-2.4 2.4-2.5-.5-.5-2.5z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.4"/>',
    success: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16 9.8"/>',
    warning: '<path d="M12 4 21 19.5H3z"/><path d="M12 10v4.5M12 17v.3"/>',
    error: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>'
  };
  L.icons = I;
  L.iconGroups = [
    ['Navigation', ['home', 'grid', 'menu', 'search', 'bell', 'user', 'sliders', 'close', 'plus', 'minus', 'check', 'chevron-right', 'chevron-left', 'chevron-down', 'chevron-up', 'arrow-right', 'arrow-left', 'external']],
    ['Vehicle', ['lock', 'unlock', 'key', 'car', 'bolt', 'battery', 'plug', 'steering', 'gauge', 'wrench', 'calendar']],
    ['Climate and comfort', ['thermometer', 'airflow', 'snow', 'seat', 'seat-heat', 'sun', 'moon', 'bulb', 'diamond', 'leaf', 'eye-off']],
    ['Journey and media', ['pin', 'navigate', 'route', 'play', 'pause', 'skip-prev', 'skip-next', 'music', 'volume', 'phone', 'mic', 'wifi']],
    ['Status', ['info', 'success', 'warning', 'error']]
  ];
  const iconTitle = n => n.split('-').map(cap).join(' ');
  L.iconTitle = iconTitle;
  L.icon = (name, size = 24, hints) =>
    `<svg${nm('Icon / ' + iconTitle(name), hints)} class="bd-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(I[name] || '').replace(/<(path|circle|rect|line|polyline|polygon|ellipse)\b/g, '<$1 vector-effect="non-scaling-stroke"')}</svg>`;

  /* ---------- Buttons ---------- */
  const BTN = {
    primary: { bg: 'action-primary', pbg: 'action-primary-pressed', fg: 'text-on-action' },
    secondary: { bg: 'frosted', pbg: 'frosted-strong', fg: 'text-primary', blur: 1 },
    tertiary: { bd: 'stroke-strong', pbg: 'frosted-soft', fg: 'text-primary' }
  };
  const SZ = { sm: 'Compact', md: 'Medium', lg: 'Large', car: 'In-car' };
  const ICS = { sm: 16, md: 20, lg: 20, car: 40 };
  L.btnVariants = ['primary', 'secondary', 'tertiary'];
  L.btnSizes = SZ;
  L.button = (o = {}) => {
    const v = o.variant || 'primary', s = o.size || 'md', st = o.state || 'default', m = BTN[v];
    const label = o.label === undefined ? 'Button' : o.label;
    const h = [];
    const bg = st === 'pressed' ? m.pbg : m.bg;
    if (bg) h.push('bg:' + bg);
    if (m.bd) h.push('bd:' + m.bd);
    h.push('fg:' + m.fg);
    if (m.blur) h.push('blur:md');
    if (st === 'disabled') h.push('op:38');
    if (o.comp) h.unshift(`comp:Button;v:Variant=${cap(v)}, Size=${SZ[s]}, State=${cap(st)}`);
    const ic = o.icon ? `<span class="bd-btn__icon"${nm('Icon slot')}>${L.icon(o.icon, ICS[s])}</span>` : '';
    const lab = label ? `<span class="bd-btn__label"${nm('Label')}>${label}</span>` : '';
    const cls = `bd-btn bd-btn--${v} bd-btn--${s}${st !== 'default' ? ' is-' + st : ''}${!label ? ' bd-btn--icon-only' : ''}`;
    return `<button type="button" class="${cls}"${st === 'disabled' ? ' disabled' : ''}${nm('Button', h.join(';'))}>${o.iconEnd ? lab + ic : ic + lab}</button>`;
  };
  L.iconButton = (o = {}) => {
    const v = o.variant || 'secondary', s = o.size || 'md', st = o.state || 'default', m = BTN[v];
    const h = [];
    const bg = st === 'pressed' ? m.pbg : m.bg;
    if (bg) h.push('bg:' + bg);
    if (m.bd) h.push('bd:' + m.bd);
    h.push('fg:' + m.fg);
    if (m.blur) h.push('blur:md');
    if (o.comp) h.unshift(`comp:Icon button;v:Variant=${cap(v)}, Size=${SZ[s]}`);
    return `<button type="button" class="bd-ibtn bd-btn--${v} bd-ibtn--${s}${st !== 'default' ? ' is-' + st : ''}" ${L.figma ? nm('Icon button', h.join(';')) : ` aria-label="${o.label || iconTitle(o.icon || 'plus')}"`}>${L.icon(o.icon || 'plus', ICS[s] + (s === 'car' ? 8 : 4))}</button>`;
  };
  L.pure = (o = {}) => `<a class="bd-pure${o.size === 'lg' ? ' bd-pure--lg' : ''}" href="#"${nm('Button pure', (o.comp ? 'comp:Button pure;' : '') + 'fg:text-primary')}><span${nm('Label')}>${o.label || 'Read the story'}</span>${L.icon(o.icon || 'arrow-right', o.size === 'lg' ? 24 : 20)}</a>`;

  /* ---------- Inputs ---------- */
  const FIELD_BD = { default: 'stroke-strong', hover: 'text-secondary', focus: 'text-primary', error: 'status-error', success: 'status-success', disabled: 'stroke-hairline' };
  L.field = (o = {}) => {
    const st = o.state || 'default';
    const val = o.value || '';
    const ph = o.placeholder || 'Placeholder';
    const id = o.id || ('f' + Math.random().toString(36).slice(2, 8));
    const msgIcon = st === 'error' ? 'error' : st === 'success' ? 'success' : 'info';
    const control = L.figma
      ? `<span class="bd-field__value${val ? '' : ' is-ph'}"${nm('Value', 'fg:' + (val ? 'text-primary' : 'text-tertiary'))}>${val || ph}</span>`
      : `<input id="${id}" class="bd-field__input" value="${val}" placeholder="${ph}"${st === 'disabled' ? ' disabled' : ''}${o.type ? ` type="${o.type}"` : ''}>`;
    const h = [`bg:surface-sunken;bd:${FIELD_BD[st]}`];
    return `<div class="bd-field is-${st}"${nm('Text field', (o.comp ? `comp:Text field;v:State=${cap(st)}` : '') + (st === 'disabled' ? (o.comp ? ';' : '') + 'op:38' : ''))}>
      <label class="bd-field__label" for="${id}"${nm('Label', 'fg:text-primary')}>${o.label || 'Label'}</label>
      <span class="bd-field__control"${nm('Control', h.join(';'))}>${o.icon ? L.icon(o.icon, 20, 'fg:text-secondary') : ''}${control}${o.unit ? `<span class="bd-field__unit"${nm('Unit', 'fg:text-secondary')}>${o.unit}</span>` : ''}${o.clear ? L.icon('close', 18, 'fg:text-secondary') : ''}</span>
      ${o.message ? `<span class="bd-field__msg is-${st}"${nm('Message', 'fg:' + (st === 'error' ? 'status-error' : st === 'success' ? 'status-success' : 'text-secondary'))}>${L.icon(msgIcon, 16)}<span>${o.message}</span></span>` : o.description ? `<span class="bd-field__desc"${nm('Description', 'fg:text-secondary')}>${o.description}</span>` : ''}
    </div>`;
  };
  L.search = (o = {}) => `<div class="bd-search"${nm('Search', (o.comp ? 'comp:Search;' : '') + 'bg:frosted;blur:md;fg:text-primary')}>${L.icon('search', 20)}${L.figma ? `<span class="bd-search__value${o.value ? '' : ' is-ph'}"${nm('Value', 'fg:' + (o.value ? 'text-primary' : 'text-secondary'))}>${o.value || 'Search'}</span>` : `<input class="bd-search__input" placeholder="${o.placeholder || 'Search'}" value="${o.value || ''}" aria-label="Search">`}${o.value ? `<span class="bd-search__clear"${nm('Clear')}>${L.icon('close', 16)}</span>` : ''}</div>`;
  L.select = (o = {}) => {
    const opts = o.options || ['Bentley', 'Comfort', 'Sport', 'Refresh'];
    const val = o.value || opts[0];
    return `<div class="bd-select${o.open ? ' is-open' : ''}"${nm('Select', o.comp ? 'comp:Select;v:State=' + (o.open ? 'Open' : 'Closed') : '')}>
      <span class="bd-field__label"${nm('Label', 'fg:text-primary')}>${o.label || 'Curation mode'}</span>
      <button type="button" class="bd-select__control" aria-haspopup="listbox" aria-expanded="${o.open ? 'true' : 'false'}"${nm('Control', 'bg:surface-sunken;bd:' + (o.open ? 'text-primary' : 'stroke-strong') + ';fg:text-primary')}><span${nm('Value')}>${val}</span>${L.icon(o.open ? 'chevron-up' : 'chevron-down', 20)}</button>
      ${o.open ? `<div class="bd-select__list" role="listbox"${nm('Listbox', 'bg:surface-overlay;bd:stroke-hairline;fg:text-primary')}>${opts.map(x => `<div class="bd-select__opt${x === val ? ' is-sel' : ''}" role="option" aria-selected="${x === val}"${nm('Option', x === val ? 'bg:frosted' : '')}><span${nm('Text')}>${x}</span>${x === val ? L.icon('check', 18) : ''}</div>`).join('')}</div>` : ''}
    </div>`;
  };

  /* ---------- Selection ---------- */
  L.switch = (o = {}) => {
    const on = !!o.on;
    const h = on ? 'bg:accent' : 'bg:frosted-strong;bd:stroke-strong';
    return `<label class="bd-switch-row${o.disabled ? ' is-disabled' : ''}"${nm('Switch row', o.comp ? `comp:Switch;v:State=${on ? 'On' : 'Off'}${o.disabled ? ', Disabled=True' : ', Disabled=False'}` + (o.disabled ? ';op:38' : '') : '')}>
      <button type="button" role="switch" aria-checked="${on}" class="bd-switch${on ? ' is-on' : ''}"${o.disabled ? ' disabled' : ''}${nm('Track', h)}><span class="bd-switch__thumb"${nm('Thumb', on ? 'bg:text-on-accent' : 'bg:text-secondary')}></span></button>
      ${o.label ? `<span class="bd-switch__label"${nm('Label', 'fg:text-primary')}>${o.label}</span>` : ''}
    </label>`;
  };
  L.checkbox = (o = {}) => `<label class="bd-check${o.disabled ? ' is-disabled' : ''}"${nm('Checkbox', o.comp ? `comp:Checkbox;v:Checked=${o.checked ? 'True' : 'False'}` : '')}><span class="bd-check__box${o.checked ? ' is-on' : ''}" role="checkbox" aria-checked="${!!o.checked}" tabindex="0"${nm('Box', o.checked ? 'bg:action-primary;fg:text-on-action' : 'bd:stroke-strong')}>${o.checked ? L.icon('check', 16) : ''}</span><span${nm('Label', 'fg:text-primary')}>${o.label || 'Remember this car'}</span></label>`;
  L.radio = (o = {}) => `<label class="bd-check bd-radio${o.disabled ? ' is-disabled' : ''}"${nm('Radio', o.comp ? `comp:Radio;v:Selected=${o.checked ? 'True' : 'False'}` : '')}><span class="bd-radio__dot${o.checked ? ' is-on' : ''}" role="radio" aria-checked="${!!o.checked}" tabindex="0"${nm('Dot', o.checked ? 'bd:text-primary' : 'bd:stroke-strong')}>${o.checked ? `<span class="bd-radio__in"${nm('Inner', 'bg:text-primary')}></span>` : ''}</span><span${nm('Label', 'fg:text-primary')}>${o.label || 'Option'}</span></label>`;
  L.segmented = (o = {}) => {
    const items = o.items || ['Day', 'Week', 'Month'];
    const sel = o.selected === undefined ? 0 : o.selected;
    return `<div class="bd-seg" role="tablist"${nm('Segmented control', (o.comp ? 'comp:Segmented control;' : '') + 'bg:frosted;blur:md')}>${items.map((x, i) => `<button type="button" role="tab" aria-selected="${i === sel}" class="bd-seg__item${i === sel ? ' is-sel' : ''}"${nm('Segment', i === sel ? 'bg:action-primary;fg:text-on-action' : 'fg:text-primary')}>${x}</button>`).join('')}</div>`;
  };
  L.tag = (o = {}) => `<span class="bd-tag${o.selected ? ' is-sel' : ''}"${nm('Tag', (o.comp ? `comp:Tag;v:Selected=${o.selected ? 'True' : 'False'};` : '') + (o.selected ? 'bg:action-primary;fg:text-on-action' : 'bg:frosted;fg:text-primary;blur:md'))}>${o.icon ? L.icon(o.icon, 16) : ''}<span${nm('Label')}>${o.label || 'Tag'}</span></span>`;
  const STATUS = { success: ['status-success', 'success'], warning: ['status-warning', 'warning'], error: ['status-error', 'error'], info: ['status-info', 'info'], neutral: ['text-secondary', 'info'] };
  L.badge = (o = {}) => {
    const s = o.status || 'success';
    return `<span class="bd-badge bd-badge--${s}"${nm('Status badge', (o.comp ? `comp:Status badge;v:Status=${cap(s)};` : '') + 'bg:frosted;fg:text-primary')}><span class="bd-badge__dot"${nm('Dot', 'bg:' + STATUS[s][0])}></span><span${nm('Label')}>${o.label || cap(s)}</span></span>`;
  };

  /* ---------- Content ---------- */
  L.ring = (pct, size = 120, stroke = 8, hint) => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return `<svg class="bd-ring" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"${nm('Charge ring', hint)}><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" style="stroke:var(--gauge-track)" stroke-width="${stroke}"${nm('Track','bd:gauge-track')}/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" style="stroke:var(--accent)" stroke-width="${stroke}" stroke-linecap="round"${nm('Progress','bd:accent')} stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${off.toFixed(2)}" transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  };
  L.statCard = (o = {}) => `<div class="bd-card bd-stat"${nm('Status card', (o.comp ? 'comp:Status card;' : '') + 'bg:surface-raised;bd:stroke-hairline')}>
    <div class="bd-stat__top"><span class="bd-stat__icon"${nm('Icon', 'fg:accent')}>${L.icon(o.icon || 'bolt', 22)}</span><span class="bd-stat__label"${nm('Label', 'fg:text-secondary')}>${o.label || 'Charge'}</span></div>
    <div class="bd-stat__value"${nm('Value', 'fg:text-primary')}><span>${o.value || '78'}</span><small>${o.unit || '%'}</small></div>
    <div class="bd-stat__meta"${nm('Meta', 'fg:text-secondary')}>${o.meta || 'Charging, full by 06:40'}</div>
  </div>`;
  L.listRow = (o = {}) => `<div class="bd-row"${nm('List row', (o.comp ? 'comp:List row;' : '') + 'fg:text-primary')}>
    <span class="bd-row__icon"${nm('Icon tile', 'bg:frosted;fg:text-primary')}>${L.icon(o.icon || 'wrench', 20)}</span>
    <span class="bd-row__text"><span class="bd-row__title"${nm('Title', 'fg:text-primary')}>${o.title || 'Service due in 21 days'}</span><span class="bd-row__sub"${nm('Subtitle', 'fg:text-secondary')}>${o.sub || 'Bentley Manchester can collect your car'}</span></span>
    ${o.trail ? `<span class="bd-row__trail"${nm('Trailing', 'fg:text-secondary')}>${o.trail}</span>` : ''}${L.icon('chevron-right', 20, 'fg:text-secondary')}
  </div>`;
  L.toast = (o = {}) => {
    const s = o.status || 'success';
    return `<div class="bd-toast"${nm('Notification', (o.comp ? `comp:Notification;v:Status=${cap(s)};` : '') + 'bg:surface-overlay;bd:stroke-hairline')}><span class="bd-toast__icon"${nm('Status icon', 'fg:' + STATUS[s][0])}>${L.icon(STATUS[s][1], 24)}</span><span class="bd-toast__text"><span class="bd-toast__title"${nm('Title', 'fg:text-primary')}>${o.title || 'Torcal locked'}</span><span class="bd-toast__desc"${nm('Description', 'fg:text-secondary')}>${o.text || 'All doors and the boot are secure.'}</span></span><span class="bd-toast__close"${nm('Close', 'fg:text-secondary')}>${L.icon('close', 18)}</span></div>`;
  };
  L.tabbar = (o = {}) => {
    const items = o.items || [['home', 'Home'], ['car', 'Car'], ['pin', 'Journeys'], ['bell', 'Inbox'], ['user', 'Account']];
    const a = o.active || 0;
    return `<nav class="bd-tabbar"${nm('Tab bar', (o.comp ? 'comp:Tab bar;' : '') + 'bg:frosted-strong;blur:md')}>${items.map(([ic, t], i) => `<a href="#" class="bd-tabbar__item${i === a ? ' is-active' : ''}"${nm('Tab', 'fg:' + (i === a ? 'accent' : 'text-secondary'))}>${L.icon(ic, 24)}<span>${t}</span></a>`).join('')}</nav>`;
  };
  L.tabs = (o = {}) => {
    const items = o.items || ['Overview', 'Performance', 'Interior', 'Specifications'];
    const a = o.active || 0;
    return `<div class="bd-tabs" role="tablist"${nm('Tabs', (o.comp ? 'comp:Tabs;' : '') + 'bd:stroke-hairline')}>${items.map((t, i) => `<button type="button" role="tab" aria-selected="${i === a}" class="bd-tabs__item${i === a ? ' is-active' : ''}"${nm('Tab', 'fg:' + (i === a ? 'text-primary' : 'text-secondary'))}>${t}</button>`).join('')}</div>`;
  };

  /* ---------- In-car ---------- */
  L.climate = (o = {}) => {
    const side = (t, mirror) => `<div class="bd-climate__side${mirror ? ' is-r' : ''}"${nm(mirror ? 'Passenger' : 'Driver')}>
      <span class="bd-climate__temp"${nm('Temperature', 'fg:text-primary')}>${t}<small>°</small></span>
      <span class="bd-climate__chip"${nm('Mode', 'bg:frosted;fg:text-primary')}>Auto</span>
      <span class="bd-climate__icon is-on"${nm('Seat heat', 'fg:accent')}>${L.icon('seat-heat', 44)}<i class="bd-climate__level"><b></b><b></b><b class="off"></b></i></span>
    </div>`;
    return `<div class="bd-climate"${nm('Climate bar', (o.comp ? 'comp:Climate bar;' : '') + 'bg:surface-sunken;bd:stroke-hairline')}>${side(o.left || '22.5')}<div class="bd-climate__mid"${nm('Fan', 'fg:text-primary')}>${L.icon('airflow', 44)}<span class="bd-climate__fan"><b></b><b></b><b></b><b class="off"></b><b class="off"></b></span></div>${side(o.right || '21.0', true)}</div>`;
  };
  L.statusBar = (o = {}) => `<div class="bd-sbar"${nm('Status bar', 'fg:text-primary')}><span class="bd-sbar__l"${nm('Profile')}>${L.icon('user', 32)}<span>${o.name || 'Alex'}</span></span><span class="bd-sbar__c"${nm('Mood', 'fg:accent')}>${L.icon('diamond', 28)}<span>${o.mood || 'Bentley'}</span></span><span class="bd-sbar__r"${nm('System', 'fg:text-primary')}>${L.icon('wifi', 30)}<span>5G</span><span class="bd-sbar__time">${o.time || '18:42'}</span></span></div>`;
  L.widgetMedia = () => `<div class="bd-widget bd-w-media"${nm('Widget / Media', 'bg:surface-raised;bd:stroke-hairline')}>
    <div class="bd-w-media__art"${nm('Artwork')}></div>
    <div class="bd-w-media__meta"><span class="bd-w-kicker"${nm('Source', 'fg:text-secondary')}>${L.icon('music', 26)} Now playing</span><span class="bd-w-title"${nm('Title', 'fg:text-primary')}>Clair de lune</span><span class="bd-w-sub"${nm('Artist', 'fg:text-secondary')}>Claude Debussy</span>
    <div class="bd-w-progress"${nm('Progress', 'bg:gauge-track')}><b${nm('Fill', 'bg:accent')}></b></div>
    <div class="bd-w-media__ctrls"${nm('Controls', 'fg:text-primary')}>${L.icon('skip-prev', 44)}<span class="bd-w-media__play"${nm('Play', 'bg:action-primary;fg:text-on-action')}>${L.icon('pause', 44)}</span>${L.icon('skip-next', 44)}</div></div>
  </div>`;
  L.widgetNav = () => `<div class="bd-widget bd-w-nav"${nm('Widget / Navigation', 'bg:surface-raised;bd:stroke-hairline')}>
    <span class="bd-w-kicker"${nm('Kicker', 'fg:text-secondary')}>${L.icon('navigate', 26)} Next turn</span>
    <div class="bd-w-nav__turn"><span class="bd-w-nav__arrow"${nm('Arrow', 'bg:accent;fg:text-on-accent')}>${L.icon('arrow-right', 56)}</span><span><span class="bd-w-big"${nm('Distance', 'fg:text-primary')}>400<small> yards</small></span><span class="bd-w-sub"${nm('Road', 'fg:text-secondary')}>onto Deansgate</span></span></div>
    <div class="bd-w-nav__eta"${nm('Arrival', 'fg:text-primary')}><span><b>19:06</b> arrival</span><span><b>11</b> min</span><span><b>4.2</b> miles</span></div>
  </div>`;
  L.widgetRange = (o = {}) => `<div class="bd-widget bd-w-range"${nm('Widget / Range', 'bg:surface-raised;bd:stroke-hairline')}>
    <span class="bd-w-kicker"${nm('Kicker', 'fg:text-secondary')}>${L.icon('bolt', 26)} Range</span>
    <div class="bd-w-range__body">${L.ring(o.pct || 74, 220, 14)}<span class="bd-w-range__val"><span class="bd-w-big"${nm('Range', 'fg:text-primary')}>${o.range || '231'}<small> miles</small></span><span class="bd-w-sub"${nm('Charge', 'fg:text-secondary')}>${o.pct || 74}% charged</span></span></div>
  </div>`;
  const MOODS = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']];
  L.moods = MOODS;
  L.widgetCuration = (o = {}) => {
    const cur = o.mood || 'bentley';
    return `<div class="bd-widget bd-w-cur"${nm('Widget / Curation', 'bg:surface-raised;bd:stroke-hairline')}>
    <span class="bd-w-kicker"${nm('Kicker', 'fg:text-secondary')}>${L.icon('diamond', 26)} Curation</span>
    <span class="bd-w-title"${nm('Mood', 'fg:text-primary')}>${MOODS.find(m => m[0] === cur)[1]}</span>
    <div class="bd-w-cur__opts">${MOODS.map(([k, n]) => `<span class="bd-w-cur__opt t-${k}${k === cur ? ' is-on' : ''}"${nm('Mood / ' + n, k === cur ? 'bd:accent' : 'bd:stroke-hairline')}><i></i>${n}</span>`).join('')}</div>
  </div>`;
  };
  L.carTile = (o = {}) => `<div class="bd-ctile"${nm('App tile', (o.comp ? 'comp:App tile;' : '') + 'bg:surface-raised;bd:stroke-hairline;fg:text-primary')}>${L.icon(o.icon || 'navigate', 48)}<span>${o.label || 'Navigation'}</span></div>`;

  /* ---------- Widget library (BY-26 712-1524, 16 Dec) ----------
     Anatomy: icon, label, one value, one line of context, one action. Sizes S 1x1, M 2x1, L 2x2.
     Theme comes from the surface it sits on: Light (paper), Glass, Dark (solid). */
  L.WIDGETS = [
    ['Drive', [['Navigation', 'navigate', ['S', 'M', 'L'], '11 min', 'The Ivy, Manchester', 'Start route'], ['Range and charge', 'bolt', ['S', 'M'], '231 miles', '74% charged, full by 06:40', 'Charge settings'], ['Trip energy', 'route', ['S'], '21.4 kWh/100 km', 'This trip, 42 miles', 'Trips'], ['Next appointment', 'calendar', ['M'], '10:00', 'Bentley Manchester, service', 'Send to car'], ['Charge limit', 'bolt', ['S'], '80%', 'Daily driving', 'Change'], ['Scheduled charging', 'plug', ['M'], '00:30', 'Off-peak, until 05:30', 'Edit']]],
    ['Comfort', [['Cabin', 'thermometer', ['S', 'M'], '21°C', 'Pre-conditioning until 07:30', 'Climate'], ['Climate', 'snow', ['M'], '22.5°', 'Auto, fan 3', 'Open'], ['Massage', 'seat-heat', ['S'], 'Wave', 'Driver, medium', 'Change'], ['Air quality', 'airflow', ['S'], 'Good', 'Cabin filter on', 'Details']]],
    ['Curation', [['Curation mood', 'diamond', ['S', 'M'], 'Comfort', 'Softer light, warmer air', 'Change mood'], ['Prepare my Torcal', 'car', ['L'], 'Ready at 07:30', 'Comfort, 21°C, your morning playlist', 'Edit'], ['Fragrance', 'leaf', ['S'], 'On', 'Intensity low', 'Change'], ['Crystal light', 'bulb', ['S'], '60%', 'Follows the mood', 'Adjust'], ['Wellbeing', 'user', ['M'], 'Calm', 'Proposal: seat sensor data', 'Details']]],
    ['Media and people', [['Now playing', 'music', ['M', 'L'], 'Clair de lune', 'Claude Debussy', 'Pause'], ['Favourites', 'user', ['M'], 'Three contacts', 'Most called this week', 'Open'], ['Phone', 'phone', ['S'], 'Connected', 'iPhone', 'Call']]],
    ['Car and home', [['Torcal', 'car', ['L'], 'Locked', 'All doors closed, updated two minutes ago', 'Unlock'], ['Tyres', 'gauge', ['S'], 'All good', '2.6 bar front, 2.8 rear', 'Details'], ['Service', 'wrench', ['S'], '21 days', 'Collection available', 'Book'], ['Weather at destination', 'sun', ['S'], '9°C', 'Light rain on arrival', 'Forecast'], ['Home gate', 'home', ['S'], 'Closed', 'Opens as you arrive', 'Open'], ['Location', 'pin', ['M', 'L'], 'Deansgate', 'Parked, 0.4 miles away', 'Directions']]]
  ];
  L.widgetCard = (o = {}) => {
    const sz = o.size || 'S';
    return `<div class="bd-wcard bd-wcard--${sz}"${nm('Widget / ' + (o.label || 'Widget') + ' / ' + sz)}><span class="bd-wcard__top"><span class="bd-wcard__icon">${L.icon(o.icon || 'grid', 24)}</span><span class="bd-wcard__label">${o.label || 'Widget'}</span></span><span class="bd-wcard__value">${o.value || ''}</span><span class="bd-wcard__ctx">${o.ctx || ''}</span>${sz === 'L' ? '<span class="bd-wcard__visual" aria-hidden="true"></span>' : ''}<span class="bd-wcard__act">${o.action || 'Open'}${L.icon('chevron-right', 16)}</span></div>`;
  };

  /* ---------- Patterns ---------- */
  L.inCarHome = (o = {}) => `<div class="bd-incar t-${o.mood || 'bentley'}"${nm('In-car home / ' + cap(o.mood || 'bentley'), 'mode:' + (o.mood || 'bentley') + ';bg:surface-canvas')}>
    ${L.statusBar({ mood: cap(o.mood || 'bentley') })}
    <div class="bd-incar__greet"${nm('Greeting', 'fg:text-primary')}><span class="bd-incar__hello">Good evening, Alex</span><span class="bd-incar__sub"${nm('Context', 'fg:text-secondary')}>Dinner at 19:15. Leave now to arrive on time.</span></div>
    <div class="bd-incar__grid">${L.widgetNav()}${L.widgetMedia()}${L.widgetRange()}${L.widgetCuration({ mood: o.mood })}</div>
    <div class="bd-incar__dock"${nm('Dock')}>${[['navigate', 'Navigation'], ['music', 'Media'], ['phone', 'Phone'], ['car', 'Vehicle'], ['grid', 'All apps']].map(([i, t]) => L.carTile({ icon: i, label: t })).join('')}</div>
    ${L.climate()}
  </div>`;
  L.appHome = (o = {}) => `<div class="bd-phone ${o.theme ? 't-' + o.theme : ''}"${nm('App home / ' + cap(o.theme || 'bentley'), 'mode:' + (o.theme || 'bentley') + ';bg:surface-canvas')}>
    <div class="bd-phone__status"${nm('iOS status bar', 'fg:text-primary')}><span>9:41</span><span class="bd-phone__sys">${L.icon('wifi', 16)}${L.icon('battery', 18)}</span></div>
    <div class="bd-app__head"><span><span class="bd-app__kicker"${nm('Kicker', 'fg:text-secondary')}>Good afternoon</span><span class="bd-app__title"${nm('Title', 'fg:text-primary')}>Torcal</span></span>${L.iconButton({ icon: 'bell', variant: 'secondary', size: 'md' })}</div>
    <div class="bd-app__hero"${nm('Vehicle image slot', 'bg:surface-raised')}><span class="bd-app__heroicon"${nm('Placeholder', 'fg:text-tertiary')}>${L.icon('car', 64)}<span>Official vehicle render</span></span><span class="bd-app__fresh"${nm('Freshness')}>${L.badge({ status: 'success', label: 'Updated two minutes ago' })}</span></div>
    <div class="bd-app__lock">${L.button({ variant: 'primary', size: 'md', label: 'Unlock', icon: 'unlock' })}${L.iconButton({ icon: 'lock', variant: 'secondary' })}</div>
    <div class="bd-app__grid">${L.statCard({ icon: 'bolt', label: 'Charge', value: '78', unit: '%', meta: 'Full by 06:40' })}${L.statCard({ icon: 'thermometer', label: 'Cabin', value: '21', unit: '°C', meta: 'Pre-conditioning' })}</div>
    <div class="bd-app__mood bd-card"${nm('Curation preset', 'bg:surface-raised;bd:stroke-hairline')}><span class="bd-app__moodtxt"><span class="bd-app__kicker"${nm('Kicker', 'fg:text-secondary')}>Before you get in</span><span class="bd-app__moodt"${nm('Title', 'fg:text-primary')}>Set the cabin to Comfort</span></span>${L.switch({ on: true })}</div>
    ${L.listRow({ icon: 'wrench', title: 'Service in 21 days', sub: 'We can collect your car on 14 December' })}
    ${L.tabbar({ active: 0 })}
  </div>`;

  L.webModel = (o = {}) => {
    const mood = (k, n, d) => `<div class="bd-web__mood t-${k}"${nm('Mood / ' + n, 'mode:' + k + ';bg:surface-raised;bd:stroke-hairline')}><i${nm('Bloom')}></i><span class="bd-web__dot"${nm('Dot', 'bg:accent')}></span><span class="bd-web__h2"${nm('Name', 'fg:text-primary')}>${n}</span><span class="bd-web__body"${nm('Description', 'fg:text-secondary')}>${d}</span></div>`;
    return `<div class="bd-web t-bentley"${nm('Web / Torcal model page', 'mode:bentley;bg:surface-canvas')}>
    <div class="bd-web__nav"${nm('Navigation', 'bd:stroke-hairline')}><span class="bd-web__links bd-web__links--l"${nm('Links', 'fg:text-secondary')}>${['MODELS', 'TORCAL', 'OWNERSHIP'].map(x => `<span>${x}</span>`).join('')}</span><img src="${o.logo || ''}" alt="Bentley"${nm('Bentley Wings')}><span class="bd-web__links bd-web__links--r"${nm('Links right', 'fg:text-secondary')}><span>MULLINER</span><span>EXPERIENCES</span>${L.button({ variant: 'secondary', size: 'sm', label: 'Enquire' })}</span></div>
    <div class="bd-web__hero"${nm('Hero')}><span class="bd-web__label"${nm('Kicker', 'fg:accent')}>Torcal</span><span class="bd-web__display"${nm('Headline', 'fg:text-primary')}>Electric. Entirely Bentley.</span><span class="bd-web__lead"${nm('Lead', 'fg:text-secondary')}>Performance and comfort, fused. A cabin that changes its light to suit you.</span><span class="bd-web__cta"${nm('Actions')}>${L.button({ size: 'lg', label: 'Discover the Torcal' })}${L.button({ variant: 'secondary', size: 'lg', label: 'Find a retailer' })}</span><span class="bd-web__slot"${nm('Photo note', 'fg:text-tertiary')}>Hero photography slot: official Bentley media only</span></div>
    <div class="bd-web__figs"${nm('Key figures')}>${['Range (WLTP)', '0 - 60 mph', 'Power', 'Charging'].map(x => `<div class="bd-web__fig"${nm('Figure')}><span class="bd-web__num"${nm('Value', 'fg:text-tertiary')}>000</span><span class="bd-web__label"${nm('Label', 'fg:text-secondary')}>${x}</span><span class="bd-web__cap"${nm('Note', 'fg:text-tertiary')}>Figure to be confirmed</span></div>`).join('')}</div>
    <div class="bd-web__bento"${nm('Bento')}>
      <div class="bd-web__card bd-web__card--big"${nm('Card / Crystal', 'bg:surface-raised;bd:stroke-hairline')}><i${nm('Bloom')}></i><span class="bd-web__label"${nm('Kicker', 'fg:accent')}>The story</span><span class="bd-web__h1"${nm('Title', 'fg:text-primary')}>Light, cut by hand</span><span class="bd-web__body"${nm('Body', 'fg:text-secondary')}>For the Torcal's display graphics, Bentley filmed light passing through hand-cut crystal made by Cumbria Crystal. The startup graphic is real footage, not an animation.</span>${L.pure()}</div>
      <div class="bd-web__col">
        <div class="bd-web__card t-daylight"${nm('Card / Controls', 'mode:daylight;bg:surface-raised;bd:stroke-hairline')}><span class="bd-web__h2"${nm('Title', 'fg:text-primary')}>Touch where it helps. Physical where it matters.</span><span class="bd-web__body"${nm('Body', 'fg:text-secondary')}>Climate, volume and a rotary dial stay below the screen.</span></div>
        <div class="bd-web__card t-sport"${nm('Card / Curation', 'mode:sport;bg:surface-raised;bd:stroke-hairline')}><i${nm('Bloom')}></i><span class="bd-web__h2"${nm('Title', 'fg:text-primary')}>Four moods, one cabin.</span><span class="bd-web__body"${nm('Body', 'fg:text-secondary')}>Bentley, Comfort, Sport and Refresh.</span></div>
      </div>
    </div>
    <div class="bd-web__cur"${nm('Curation')}><span class="bd-web__label"${nm('Kicker', 'fg:accent')}>Curation Engine</span><span class="bd-web__h1 is-c"${nm('Title', 'fg:text-primary')}>Mood changes the light. Never the legibility.</span><div class="bd-web__moods"${nm('Moods')}>${mood('bentley', 'Bentley', 'The default.')}${mood('comfort', 'Comfort', 'Softer light, with a digital detox option.')}${mood('sport', 'Sport', 'Detail to be confirmed.')}${mood('refresh', 'Refresh', 'More fresh air and brighter light. Torcal only.')}</div></div>
    <div class="bd-web__end"${nm('Closing')}><span class="bd-web__h1"${nm('Title', 'fg:text-primary')}>See it in person.</span><span class="bd-web__cta">${L.button({ size: 'lg', label: 'Find a retailer' })}${L.button({ variant: 'tertiary', size: 'lg', label: 'Register interest' })}</span></div>
    <div class="bd-web__foot"${nm('Footer', 'bd:stroke-hairline;fg:text-secondary')}><span>Concept layout on the Bentley Digital design system</span><span class="bd-web__links"><span>PRIVACY</span><span>COOKIES</span><span>CONTACT</span></span></div>
  </div>`;
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = L;
  else root.BD = L;
})(this);
