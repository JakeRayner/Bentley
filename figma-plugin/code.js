// Bentley font refresh: forces every Bentley text layer on the current page to re-render
// in the installed Bentley typeface, applies Brand Book copy fixes, and switches the
// local text styles to Bentley. Run it on the "Design System" page.
(async () => {
  const has = async s => { try { await figma.loadFontAsync({ family: 'Bentley', style: s }); return true; } catch (e) { return false; } };
  if (!(await has('Light')) || !(await has('Regular'))) { figma.closePlugin('Bentley Light and Regular must be installed on this computer.'); return; }
  // Brand Book copy fixes (exact layer text -> new text)
  const FIX = new Map([
    ['mi', 'miles'], [' mi', ' miles'], ['yd', 'yards'], [' yd', ' yards'],
    ['Discover Torcal', 'Discover the Torcal'], ['DISCOVER TORCAL', 'DISCOVER THE TORCAL'],
    ['0 TO 62 MPH', '0 - 60 MPH'], ['0 to 62 mph', '0 - 60 mph'],
    ['We can collect your car on 14 Dec', 'We can collect your car on 14 December'],
    ['Updated 2 min ago', 'Updated two minutes ago'],
    ['Three chargers within 2 miles of you.', 'Three chargers within two miles of you.'],
    ['The new Torcal', 'Introducing the Torcal'],
    ['WLTP figures pending', 'Images for illustration only'],
    ['300 mi', '231 miles']
  ]);
  const page = figma.currentPage;
  const texts = page.findAllWithCriteria({ types: ['TEXT'] });
  let refreshed = 0, fixed = 0, skipped = 0;
  for (const t of texts) {
    try {
      const fonts = t.fontName === figma.mixed ? t.getStyledTextSegments(['fontName']).map(s => s.fontName) : [t.fontName];
      if (!fonts.some(f => f.family === 'Bentley')) continue;
      for (const f of fonts) await figma.loadFontAsync(f);
      const before = t.characters;
      const after = FIX.has(before) ? FIX.get(before) : before;
      t.characters = after + ' ';
      t.characters = after;
      refreshed++; if (after !== before) fixed++;
    } catch (e) { skipped++; }
  }
  // Type styles: Inter stand-in -> Bentley
  let styles = 0;
  for (const st of await figma.getLocalTextStylesAsync()) {
    try {
      // Brand Book: Light for headlines, subheadlines and body; headlines tracked at -15
      const light = st.fontName.style === 'Light' || /Web\/(Body|H3)|App\/(Body|Headline)/.test(st.name);
      st.fontName = { family: 'Bentley', style: light ? 'Light' : 'Regular' };
      if (/Display|Headline|Title|\/H1|\/H2|\/H3/.test(st.name)) st.letterSpacing = { unit: 'PERCENT', value: -1.5 };
      styles++;
    } catch (e) {}
  }
  figma.closePlugin(`Refreshed ${refreshed} text layers, fixed ${fixed}, updated ${styles} styles${skipped ? ', skipped ' + skipped : ''}.`);
})();
