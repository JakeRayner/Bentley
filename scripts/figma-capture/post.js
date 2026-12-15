// Post-process frames imported by html_to_figma. IDS = [[id, name], ...]; TARGET = page id; X0, Y0 = where the row starts.
const first = await figma.getNodeByIdAsync(IDS[0][0]); let src = first; while (src.type !== 'PAGE') src = src.parent; await figma.setCurrentPageAsync(src);
const target = await figma.getNodeByIdAsync(TARGET);
const fonts = new Set(); let detached = 0, relaid = 0; const done = [];
for (const [id] of IDS) { const n = await figma.getNodeByIdAsync(id); if (!n) continue; for (const t of n.findAllWithCriteria({ types: ['TEXT'] })) for (const s of t.getStyledTextSegments(['fontName'])) fonts.add(JSON.stringify(s.fontName)) }
for (const f of fonts) { try { await figma.loadFontAsync(JSON.parse(f)) } catch (e) {} }
const resolve = async (node, alias) => { const v = await figma.variables.getVariableByIdAsync(alias.id); return v ? v.resolveForConsumer(node).value : null };
let x = X0;
for (const [id, name] of IDS) {
  const n = await figma.getNodeByIdAsync(id); if (!n) continue;
  for (const node of [n, ...n.findAll(() => true)]) {
    const bv = node.boundVariables || {}; if (!Object.keys(bv).length) continue;
    for (const key of ['fills', 'strokes']) { if (!bv[key] || node[key] === figma.mixed) continue;
      const paints = []; for (const p of node[key]) { if (p.type === 'SOLID' && p.boundVariables && p.boundVariables.color) { const val = await resolve(node, p.boundVariables.color); const q = { type: 'SOLID', color: val ? { r: val.r, g: val.g, b: val.b } : p.color, opacity: p.opacity === undefined ? 1 : p.opacity, visible: p.visible !== false, blendMode: p.blendMode || 'NORMAL' }; paints.push(q); detached++ } else paints.push(p) }
      try { node[key] = paints } catch (e) {} }
    if (bv.effects && node.effects) { try { node.effects = node.effects.map(e => { const c = { ...e }; delete c.boundVariables; return c }) } catch (e) {} }
    for (const k of Object.keys(bv)) { if (k === 'fills' || k === 'strokes' || k === 'effects' || k === 'componentProperties' || k === 'textRangeFills' || k === 'layoutGrids') continue; try { const cur = node[k]; node.setBoundVariable(k, null); if (cur !== figma.mixed && cur !== undefined) node[k] = cur; detached++ } catch (e) {} }
  }
  for (const node of [n, ...n.findAll(x => x.explicitVariableModes && Object.keys(x.explicitVariableModes).length > 0)]) for (const c of Object.keys(node.explicitVariableModes || {})) { try { node.clearExplicitVariableModeForCollection(c) } catch (e) {} }
  // lay the text out again with the real fonts (the importer measured with a fallback)
  for (const t of n.findAllWithCriteria({ types: ['TEXT'] })) { try { const c = t.characters; t.characters = c + ' '; t.characters = c; relaid++ } catch (e) {} }
  n.name = name; target.appendChild(n); n.x = x; n.y = Y0; x += n.width + 120; done.push(n.id);
}
return { done, detached, relaid, nextX: x };
