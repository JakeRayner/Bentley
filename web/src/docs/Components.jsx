import React from 'react'
import { Icon } from '../icons.jsx'
import { ComponentPage } from './DocKit.jsx'
import { MORE, GALLERY, ORDER } from './MoreComponents.jsx'
import { SITU } from './situ.js'

const G = 'Components'
const PAGES = {
  button: {
    title: 'Button', lead: 'Starts an action. One primary button per view.',
    cfg: {
      defaults: { variant: 'primary', label: 'Create your own', icon: false, disabled: false },
      controls: [{ k: 'variant', label: 'Variant', type: 'select', options: ['primary', 'secondary', 'ghost'] }, { k: 'label', label: 'Label', type: 'text' }, { k: 'icon', label: 'Icon', type: 'bool' }, { k: 'disabled', label: 'Disabled', type: 'bool' }],
      render: v => <button className={'btn ' + v.variant} disabled={v.disabled}>{v.label}{v.icon && <Icon name="chevron" size={16} />}</button>,
      code: v => `<Button variant="${v.variant}"${v.disabled ? ' disabled' : ''}${v.icon ? ' icon="chevron"' : ''}>\n  ${v.label}\n</Button>`,
      tokens: ['action/primary', 'text/on-action', 'text/primary', 'focus/ring'],
    },
    dos: ['Write the label as a verb and an object, in uppercase.', 'Use secondary beside primary when two actions are offered.', 'Keep at least 48 px of height on app and web.'],
    donts: ['Do not place two primary buttons in one view.', 'Do not recolour the button per drive mode in the brand theme.', 'Do not use a button for navigation between pages. Use a link.'],
    a11y: ['Label on action colour passes 4.5 to 1 in light and dark.', 'Target is 48 px high on app and web, 76 px in the car.', 'Enter and Space activate it. Focus shows a 2 px ring offset from the edge.', 'A disabled button stays readable and is announced as unavailable.'],
  },
  input: {
    title: 'Input', lead: 'Takes one line of text, such as a town or a postcode.',
    cfg: {
      defaults: { label: 'Find a retailer', placeholder: 'Town, postcode or city', state: 'default' },
      controls: [{ k: 'label', label: 'Label', type: 'text' }, { k: 'placeholder', label: 'Placeholder', type: 'text' }, { k: 'state', label: 'State', type: 'select', options: ['default', 'focus', 'error', 'disabled'] }],
      render: v => <label className={'field st-' + v.state} style={{ width: 'min(360px,100%)' }}><span>{v.label}</span><input placeholder={v.placeholder} disabled={v.state === 'disabled'} aria-invalid={v.state === 'error'} />{v.state === 'error' && <span className="cap err">Enter a town, postcode or city</span>}</label>,
      code: v => `<Input label="${v.label}" placeholder="${v.placeholder}"${v.state === 'error' ? ' error="Enter a town, postcode or city"' : ''}${v.state === 'disabled' ? ' disabled' : ''} />`,
      tokens: ['stroke/hairline', 'text/primary', 'surface/canvas', 'status/error'],
    },
    dos: ['Keep the label visible above the field at all times.', 'Use a hairline outline at rest and a full contrast outline in focus.', 'Say how to fix an error, under the field.'],
    donts: ['Do not use the placeholder as the label.', 'Do not fill the field with a colour in light mode.', 'Do not show an error before the customer has finished typing.'],
    a11y: ['The label is tied to the field, so a screen reader reads both.', 'The focus outline passes 3 to 1 against the page.', 'Errors are written in words and do not rely on red alone.', 'Target is 48 px high.'],
  },
  toggle: {
    title: 'Toggle', lead: 'Switches one setting on or off, straight away.',
    cfg: {
      defaults: { on: true, label: 'Pre-condition the cabin' },
      controls: [{ k: 'on', label: 'On', type: 'bool' }, { k: 'label', label: 'Label', type: 'text' }],
      render: (v, { set }) => <div className="row"><button className="switch" role="switch" aria-checked={v.on} aria-label={v.label} onClick={() => set('on', !v.on)} /><span>{v.label}, {v.on ? 'on' : 'off'}</span></div>,
      code: v => `<Toggle checked={${v.on}} label="${v.label}" />`,
      tokens: ['accent/neon-start', 'accent/neon-end', 'stroke/strong'],
    },
    dos: ['Use it when the change happens at once.', 'Say the state in words beside it.'],
    donts: ['Do not use a toggle where a confirm step is needed. Use a button.', 'Do not rely on colour alone to show on and off.'],
    a11y: ['Announced as a switch with its state.', 'Space toggles it.', 'The hit area extends beyond the track to 44 px.'],
  },
  chip: {
    title: 'Chip', lead: 'Filters a list or picks one of a few options.',
    cfg: {
      defaults: { selected: true, label: 'Torcal S' },
      controls: [{ k: 'selected', label: 'Selected', type: 'bool' }, { k: 'label', label: 'Label', type: 'text' }],
      render: (v, { set }) => <div className="row"><button className="chip" aria-pressed={v.selected} onClick={() => set('selected', !v.selected)}>{v.label}</button><button className="chip" aria-pressed={false}>First Edition</button></div>,
      code: v => `<Chip selected={${v.selected}}>${v.label}</Chip>`,
      tokens: ['action/primary', 'text/on-action', 'stroke/hairline'],
    },
    dos: ['Keep labels to one or two words, in sentence case.', 'Show the selected chip filled.'],
    donts: ['Do not use chips for actions such as Save.', 'Do not wrap a chip label onto two lines.'],
    a11y: ['Announced as a pressed or not pressed button.', 'Target is 44 px high.'],
  },
  'segmented-control': {
    title: 'Segmented control', lead: 'Chooses one of two or three settings that sit side by side.',
    cfg: {
      defaults: { value: 'On' },
      controls: [{ k: 'value', label: 'Selected', type: 'select', options: ['Off', 'On', 'Automatic'] }],
      render: (v, { set }) => <div className="seg" role="group" aria-label="Regenerative braking">{['Off', 'On', 'Automatic'].map(s => <button key={s} aria-pressed={v.value === s} onClick={() => set('value', s)}>{s}</button>)}</div>,
      code: v => `<SegmentedControl value="${v.value}" options={['Off', 'On', 'Automatic']} />`,
      tokens: ['action/primary', 'text/on-action', 'stroke/strong'],
    },
    dos: ['Use for two or three options of equal weight.', 'Keep every segment the same kind of word.'],
    donts: ['Do not use more than three segments. Use a list.', 'Do not mix icons and words in one control.'],
    a11y: ['Each segment is a button with a pressed state inside a named group.', 'Target is 44 px high.'],
  },
  'list-row': {
    title: 'List row', lead: 'One line in a list that opens something.',
    cfg: {
      defaults: { label: 'Climate', icon: true, chevron: true },
      controls: [{ k: 'label', label: 'Label', type: 'text' }, { k: 'icon', label: 'Icon', type: 'bool' }, { k: 'chevron', label: 'Chevron', type: 'bool' }],
      render: v => <div style={{ width: 'min(380px,100%)' }}><button className="listrow">{v.icon && <Icon name="thermo" />}<span>{v.label}</span>{v.chevron && <Icon name="chevron" size={18} />}</button><button className="listrow">{v.icon && <Icon name="charge" />}<span>Charging</span>{v.chevron && <Icon name="chevron" size={18} />}</button></div>,
      code: v => `<ListRow${v.icon ? ' icon="thermometer"' : ''}${v.chevron ? ' chevron' : ''}>${v.label}</ListRow>`,
      tokens: ['stroke/hairline', 'text/primary'],
    },
    dos: ['Give the icon the same colour as its label.', 'Use a chevron only when the row opens another view.'],
    donts: ['Do not put two actions in one row.', 'Do not use grey for the label.'],
    a11y: ['The whole row is the target, 56 px high.', 'The icon is decorative and hidden from screen readers.'],
  },
  card: {
    title: 'Card', lead: 'Groups one fact and, at most, one action.',
    cfg: {
      defaults: { label: 'Next service', value: '212 days', action: true },
      controls: [{ k: 'label', label: 'Label', type: 'text' }, { k: 'value', label: 'Value', type: 'text' }, { k: 'action', label: 'Action', type: 'bool' }],
      render: v => <div className="panel out" style={{ width: 'min(340px,100%)' }}><span className="upper">{v.label}</span><span style={{ fontSize: 30 }}>{v.value}</span><span>Bentley Manchester</span>{v.action && <button className="btn secondary block">Book a service</button>}</div>,
      code: v => `<Card label="${v.label}" value="${v.value}"${v.action ? ' action="Book a service"' : ''} />`,
      tokens: ['surface/raised', 'stroke/hairline', 'text/primary'],
    },
    dos: ['Lead with the value the customer came for.', 'Use square corners, as the brand book layouts do.'],
    donts: ['Do not stack more than one action in a card.', 'Do not add shadows in the brand theme.'],
    a11y: ['The label and value are read together.', 'The action is a real button inside the card.'],
  },
  'tab-bar': {
    title: 'Tab bar', lead: 'Moves between the five main areas of the app.',
    cfg: {
      defaults: { tab: 'Home' },
      controls: [{ k: 'tab', label: 'Selected', type: 'select', options: ['Home', 'Controls', 'Navigate', 'Alerts', 'Account'] }],
      render: (v, { set }) => <div className="tabbar" style={{ width: 'min(360px,100%)' }} role="tablist" aria-label="Main">{[['Home', 'b'], ['Controls', 'apps'], ['Navigate', 'nav'], ['Alerts', 'bell'], ['Account', 'user']].map(([l, i]) => <button key={l} role="tab" aria-selected={v.tab === l} aria-current={v.tab === l} aria-label={l} onClick={() => set('tab', l)}><Icon name={i} /></button>)}</div>,
      code: v => `<TabBar selected="${v.tab}" items={['Home', 'Controls', 'Navigate', 'Alerts', 'Account']} />`,
      tokens: ['surface/backing', 'text/primary'],
    },
    dos: ['Keep to five items or fewer.', 'Use the B for Home. It is allowed alone in digital applications.'],
    donts: ['Do not place the B in a circle.', 'Do not hide the tab bar on main views.'],
    a11y: ['Each tab has a spoken name, as the icons carry no text.', 'Targets are 48 by 44 px.', 'The selected tab is marked for screen readers, not by colour alone.'],
  },
}
const ALL = { ...PAGES, ...MORE }
export const COMPONENT_KEYS = ORDER
export default function BrandComponent({ name, shellLight, exp, setExp }) {
  const p = ALL[name]
  return <ComponentPage key={name} group={G} {...p} gallery={GALLERY[name]} situ={SITU[name]} shellLight={shellLight} exp={exp} setExp={setExp} />
}
