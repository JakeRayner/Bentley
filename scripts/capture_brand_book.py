#!/usr/bin/env python3
"""Capture the public Bentley Brand Book (brand.bentley.co.uk) as one bookmarked PDF.

Stages (each can be run alone):
  discover  crawl the left navigation of Brand Fundamentals, Basics and Guides,
            including sub-pages, and write reference/brand-book-pages/pages.json
  render    load each page, reject non-essential cookies, wait for network idle,
            scroll slowly so lazy images load, save an A4 PDF with backgrounds
  merge     merge the PDFs in navigation order into reference/bentley-brand-book.pdf
            with one bookmark per page (sub-pages nested under their parent)

Usage:
  python3 scripts/capture_brand_book.py [discover|render|merge|all] [--force]

Needs: pip install playwright pypdf pymupdf && playwright install chromium
Skips "What's New" and "Log In". Public pages only, no sign-in is used.
"""
import json
import re
import sys
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import TimeoutError as PWTimeout, sync_playwright
from pypdf import PdfReader, PdfWriter

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "reference" / "brand-book-pages"
PAGES_JSON = OUT_DIR / "pages.json"
FINAL_PDF = ROOT / "reference" / "bentley-brand-book.pdf"

HUB = "https://brand.bentley.co.uk/hub/516"
SECTIONS = ["Brand Fundamentals", "Basics", "Guides"]  # nav order; Log In excluded
VIEWPORT = {"width": 1440, "height": 900}


def dismiss_cookies(page):
    """Click 'Reject non-essential' if the banner appears."""
    try:
        btn = page.get_by_role("button", name="Reject non-essential")
        btn.wait_for(state="visible", timeout=4000)
        btn.click()
        page.wait_for_timeout(600)
    except PWTimeout:
        pass


def settle(page, timeout=30000):
    try:
        page.wait_for_load_state("networkidle", timeout=timeout)
    except PWTimeout:
        print("    (network never went fully idle, continuing)")


def section_links(page, section):
    """Ordered [(href, text, depth)] for one top-level section, walking nested <li>s.

    An expanded parent renders as a button with no href, so its URL is derived
    from its first child (strip the last path segment).
    """
    return page.evaluate(
        """(section) => {
            const clean = t => t.replace(/Current page:/g, '').replace(/\\(active\\)/g, '')
                                .split('\\n').map(x => x.trim()).filter(Boolean)[0] || '';
            const ownUl = li => [...li.querySelectorAll('ul')].find(u => u.closest('li') === li);
            const ownA = li => [...li.querySelectorAll('a')].find(a => a.closest('li') === li);
            const label = li => { const c = li.cloneNode(true); c.querySelectorAll('ul').forEach(u => u.remove()); return clean(c.innerText); };
            const nav = document.querySelector('nav.sidebar-navigation');
            const top = [...nav.querySelectorAll(':scope > ul > li')].find(l => label(l) === section);
            if (!top) return [];
            const out = [];
            const walk = (ul, depth) => {
                for (const li of [...ul.children].filter(c => c.tagName === 'LI')) {
                    const a = ownA(li), sub = ownUl(li);
                    let href = a ? a.href : null;
                    if (!href && sub) {
                        const first = sub.querySelector('a');
                        if (first) href = first.href.replace(/\\/[^\\/]+$/, '');
                    }
                    if (href) out.push([href, a ? clean(a.innerText) : label(li), depth]);
                    if (sub) walk(sub, depth + 1);
                }
            };
            const root = ownUl(top);
            if (root) walk(root, 0);
            return out;
        }""",
        section,
    )


def merge_ordered(known, seen):
    """Insert unseen entries from `seen` into `known`, after their preceding neighbour."""
    keys = {k[0] for k in known}
    prev = None
    for item in seen:
        if item[0] in keys:
            prev = item[0]
            continue
        idx = 0 if prev is None else next(i for i, k in enumerate(known) if k[0] == prev) + 1
        known.insert(idx, item)
        keys.add(item[0])
        prev = item[0]


def discover(p):
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    browser = p.chromium.launch()
    page = browser.new_context(viewport=VIEWPORT).new_page()
    page.goto(HUB, wait_until="domcontentloaded")
    dismiss_cookies(page)
    settle(page)

    nav = page.locator("nav.sidebar-navigation")
    tops = nav.evaluate(
        """n => [...n.querySelectorAll(':scope > ul > li')].map(li => {
            const a = li.querySelector('a');
            return a ? [a.innerText.replace(/Current page:/, '').trim().split('\\n')[0].trim(), a.href] : null;
        }).filter(Boolean)"""
    )
    top_urls = {name: href for name, href in tops}
    pages = []
    for section in SECTIONS:
        print(f"[discover] {section}")
        page.goto(top_urls[section], wait_until="domcontentloaded")
        settle(page)
        known = []
        visited = set()
        # Fixpoint crawl: visit every link we know of; each visit may reveal children.
        while True:
            merge_ordered(known, [(h, t, d) for h, t, d in section_links(page, section)])
            todo = [k for k in known if k[0] not in visited]
            if not todo:
                break
            href, text, _ = todo[0]
            visited.add(href)
            rel = href.replace("https://brand.bentley.co.uk", "")
            link = page.locator(f'nav.sidebar-navigation a[href="{rel}"]').first
            if link.count():
                link.click(timeout=5000)
            else:
                page.goto(href, wait_until="domcontentloaded")
            page.wait_for_timeout(1200)
        # depth is relative to the section's own list; normalise so top pages are 0
        mind = min(d for _, _, d in known) if known else 0
        for href, text, d in known:
            pages.append({"section": section, "title": text, "url": href, "depth": d - mind})
            print(f"    {'  ' * (d - mind)}{text}  {href}")
    browser.close()
    PAGES_JSON.write_text(json.dumps(pages, indent=2))
    keep = {e["file"] for e in pages if "file" in e}
    for f in OUT_DIR.glob("*.pdf"):  # drop PDFs for pages now treated as aliases
        if f.name not in keep:
            f.unlink()
    print(f"[discover] {len(pages)} pages -> {PAGES_JSON}")
    return pages


SCROLLER = "[class*='_viewport_']"  # the inner element that actually scrolls


def slow_scroll(page, step=450, pause=200, max_rounds=600):
    """Scroll the content container to the bottom in small steps so lazy images load."""
    last = -1
    for _ in range(max_rounds):
        top, client, height = page.evaluate(
            """(sel) => { const el = document.querySelector(sel) || document.scrollingElement;
                          el.scrollBy(0, %d);
                          return [el.scrollTop, el.clientHeight, el.scrollHeight]; }""" % step,
            SCROLLER,
        )
        page.wait_for_timeout(pause)
        if top + client >= height - 2 and top == last:
            break
        last = top
    page.wait_for_timeout(1000)
    page.evaluate("(sel) => (document.querySelector(sel) || document.scrollingElement).scrollTo(0, 0)", SCROLLER)
    page.wait_for_timeout(400)


UNLOCK_CSS = """
html, body, #root, #app, [class*='_viewport_'] {
  height: auto !important; max-height: none !important; overflow: visible !important; }
nav.sidebar-navigation, #sidebar-body, aside, header[class*='sticky'], [class*='cm-'], .cookie-banner,
button[aria-label*='ookie'] { display: none !important; }
main, [class*='_viewport_'] { margin-left: 0 !important; padding-left: 0 !important; width: 100% !important; }
* { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
"""


UNLOCK_JS = """(sel) => {
    // Release every ancestor of the scroller from its fixed height / clipping.
    let e = document.querySelector(sel);
    while (e) {
        for (const [k, v] of [['height', 'auto'], ['max-height', 'none'], ['min-height', '0'],
                              ['overflow', 'visible'], ['overflow-y', 'visible']])
            e.style.setProperty(k, v, 'important');
        e = e.parentElement;
    }
    // Hide the floating cookie-management button.
    for (const b of document.querySelectorAll('button, a, div'))
        if (b.children.length === 0 && /^\\s*Cookie management\\s*$/.test(b.textContent)) {
            (b.closest('button') || b).style.setProperty('display', 'none', 'important');
        }
}"""


def content_text(page):
    return page.evaluate(
        "(sel) => ((document.querySelector(sel) || document.body).innerText || '').replace(/\\s+/g, ' ').trim()",
        SCROLLER,
    )


def trim_trailing_blank(path):
    """Drop trailing pages that are plain white (the site pads the end of each page)."""
    import fitz  # PyMuPDF
    doc = fitz.open(str(path))
    keep = len(doc)
    while keep > 1:
        px = doc[keep - 1].get_pixmap(dpi=24, colorspace=fitz.csGRAY)
        if min(px.samples) >= 250:
            keep -= 1
        else:
            break
    if keep < len(doc):
        print(f"    trimmed {len(doc) - keep} blank trailing page(s)")
        doc.select(list(range(keep)))
        doc.save(str(path) + ".tmp", garbage=3, deflate=True)
        doc.close()
        Path(str(path) + ".tmp").replace(path)
    else:
        doc.close()


def slug(i, entry):
    s = re.sub(r"[^a-z0-9]+", "-", f"{entry['section']}-{entry['title']}".lower()).strip("-")
    return f"{i:03d}-{s[:70]}.pdf"


def render(p, force=False):
    from difflib import SequenceMatcher
    pages = json.loads(PAGES_JSON.read_text())
    browser = p.chromium.launch()
    ctx = browser.new_context(viewport=VIEWPORT)
    seen = []  # (text, index) of every page that got its own PDF
    for i, entry in enumerate(pages, 1):
        print(f"[render {i}/{len(pages)}] {entry['section']} / {entry['title']}")
        page = ctx.new_page()  # fresh page per URL: hash-only changes do not reload
        page.goto(entry["url"], wait_until="domcontentloaded")
        dismiss_cookies(page)
        settle(page)
        page.wait_for_selector(SCROLLER, timeout=15000)
        page.wait_for_timeout(2500)  # let client-side content finish rendering
        text = content_text(page)
        twin = None
        for prev_text, prev_idx in seen:  # fuzzy: tiny differences between loads still match
            if abs(len(text) - len(prev_text)) <= 0.02 * max(len(text), 1) and \
               SequenceMatcher(None, text, prev_text, autojunk=False).quick_ratio() > 0.97 and \
               SequenceMatcher(None, text, prev_text, autojunk=False).ratio() > 0.97:
                twin = prev_idx
                break
        entry.pop("file", None)
        entry.pop("alias_of", None)
        if twin is not None:
            # In-page anchor (e.g. "Bentley Today" inside "Our Story"): same content, no new PDF.
            entry["alias_of"] = twin
            print(f"    same content as #{twin + 1}, bookmark only")
            page.close()
            continue
        seen.append((text, i - 1))
        out = OUT_DIR / slug(i, entry)
        entry["file"] = out.name
        if out.exists() and not force:
            print("    cached")
            page.close()
            continue
        slow_scroll(page)
        settle(page, 15000)
        page.emulate_media(media="screen")  # keep the on-screen look, not print CSS
        page.add_style_tag(content=UNLOCK_CSS)
        page.evaluate(UNLOCK_JS, SCROLLER)
        page.wait_for_timeout(1000)
        page.pdf(path=str(out), format="A4", print_background=True,
                 margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
        page.close()
        trim_trailing_blank(out)
    browser.close()
    PAGES_JSON.write_text(json.dumps(pages, indent=2))


def merge():
    pages = json.loads(PAGES_JSON.read_text())
    writer = PdfWriter()
    start_of = {}  # page index -> first PDF page number
    parents, section_items = {}, {}
    for idx, entry in enumerate(pages):
        if "file" in entry:
            start = len(writer.pages)
            for pg in PdfReader(str(OUT_DIR / entry["file"])).pages:
                writer.add_page(pg)
            start_of[idx] = start
        else:
            start = start_of[entry["alias_of"]]
        sec = entry["section"]
        if sec not in section_items:
            section_items[sec] = writer.add_outline_item(sec, start)
        parent = section_items[sec] if entry["depth"] == 0 else parents[(sec, entry["depth"] - 1)]
        parents[(sec, entry["depth"])] = writer.add_outline_item(entry["title"], start, parent=parent)
    writer.add_metadata({"/Title": "Bentley Brand Book (public pages, captured for reference)"})
    FINAL_PDF.parent.mkdir(parents=True, exist_ok=True)
    with open(FINAL_PDF, "wb") as f:
        writer.write(f)
    print(f"[merge] {len(writer.pages)} pdf pages, {len(pages)} bookmarks -> {FINAL_PDF}")


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    force = "--force" in sys.argv
    stage = args[0] if args else "all"
    with sync_playwright() as p:
        if stage in ("discover", "all"):
            discover(p)
        if stage in ("render", "all"):
            render(p, force)
    if stage in ("merge", "all"):
        merge()
