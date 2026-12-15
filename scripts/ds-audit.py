#!/usr/bin/env python3
"""Design system audit: radius and spacing.

The system (Foundations, Layout and Frames): radius is 0 on every surface and control; the only other radius
is full (circles, switches, radios, dots). Spacing sits on a 4 px base.

  python3 scripts/ds-audit.py          report what breaks the rules
  python3 scripts/ds-audit.py --fix    round spacing to the 4 px base and set stray radii to 0

Left alone on purpose: device frames and native iOS / Android chrome (Apple and Google draw those),
old concept pages that are not in the menu, and the deck.
"""
import re, glob, sys, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'web', 'src')
SKIP_FILES = ('DeviceFrames.css', 'CutLight.page.css', 'proto.css', 'deck.css', 'solid.css', 'glass.css', 'styles.css', 'shell.css', 'materials.css', 'presenter.css')
# native chrome and hardware: measured on a device, not ours to change
NATIVE = re.compile(r'app-(itab|inav|istat|astat|atop|anav|dev|home|gesture|header|gbtn|cam)|\.phone|\.tabbar')
# full radius is allowed: circles, pills for switches and radios, dots
FULL_OK = re.compile(r'sw\b|switch|radio|dot|avatar|knob|-ring|spin|park\b', re.I)
SPACING = re.compile(r'(?<![-\w])(padding(?:-(?:top|right|bottom|left))?|margin(?:-(?:top|right|bottom|left))?|gap|row-gap|column-gap)(\s*:\s*)([^;}]+)')
RADIUS = re.compile(r'border-radius(\s*:\s*)([^;}]+)')
PX = re.compile(r'(?<![\w.#-])(\d+)px')
def near4(n): return int((n + 2) // 4 * 4) if n >= 2 else n
def files():
    out = []
    for pat in ('ds/*.css', 'docs/*.css', 'pages/*.css', '*.css', 'solid/glass-system.css'):
        out += [f for f in glob.glob(os.path.join(ROOT, pat)) if os.path.basename(f) not in SKIP_FILES]
    return sorted(set(out))
def run(fix):
    bad = 0
    for f in files():
        src = open(f).read(); changed = [False]
        def block(m):
            sel, body = m.group(1), m.group(2)
            if NATIVE.search(sel): return m.group(0)
            def sp(mm):
                def one(p):
                    n = int(p.group(1)); r = near4(n)
                    if r != n:
                        report(f, sel, f'{mm.group(1)} {n}px, not on the 4 px base (nearest {r}px)')
                        if fix: changed[0] = True; return f'{r}px'
                    return p.group(0)
                return mm.group(1) + mm.group(2) + PX.sub(one, mm.group(3))
            def rad(mm):
                v = mm.group(2).strip().replace('!important', '').strip()
                if v in ('0', '0px', 'inherit', '50%') or 'var(--car-r' in v or 'var(--r-ctl' in v: return mm.group(0)
                if re.fullmatch(r'(9999?px|100px|\d+(\.\d+)?px)', v) and FULL_OK.search(sel) and not re.fullmatch(r'[1-8]px', v): return mm.group(0)
                report(f, sel, f'border-radius {v}, the system radius is 0')
                if fix: changed[0] = True; return 'border-radius' + mm.group(1) + '0' + (' !important' if '!important' in mm.group(2) else '')
                return mm.group(0)
            body2 = RADIUS.sub(rad, SPACING.sub(sp, body))
            return sel + '{' + body2 + '}'
        def report(f, sel, msg):
            nonlocal bad; bad += 1
            if not fix or '-v' in sys.argv: print(f'{os.path.relpath(f, ROOT)}: {sel.strip()[:60]}: {msg}')
        out = re.sub(r'([^{}]+)\{([^{}]*)\}', block, src)
        if fix and changed[0]: open(f, 'w').write(out)
    print(('fixed ' if fix else 'found ') + str(bad))
    return bad
if __name__ == '__main__':
    n = run('--fix' in sys.argv)
    sys.exit(0 if ('--fix' in sys.argv or n == 0) else 1)
