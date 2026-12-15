import json,re,sys
from coloraide import Color as C
t=json.load(open(sys.argv[1])); th=[x['id'] for x in t['color']['themes']]
d={x['name']:x['value'] for x in t['color']['tokens']}
def res(n,theme,depth=0):
    if n=="accent-neon-mid":
        a=C(res("accent-neon-start",theme)); b=C(res("accent-neon-end",theme))
        return a.mix(b,0.5,space="srgb").convert("srgb").to_string(hex=True)
    v=d[n]; v=v if isinstance(v,str) else v.get(theme, v.get(th[0]))
    m=re.fullmatch(r'\{(.+)\}',v)
    return res(m.group(1),theme) if m else v
pairs=[("text-primary","surface-canvas",4.5),("text-primary","surface-raised",4.5),("text-primary","surface-overlay",4.5),("text-secondary","surface-canvas",4.5),("text-secondary","surface-raised",4.5),("text-tertiary","surface-raised",3),("text-on-accent","accent",4.5),("text-on-neon","accent-neon-start",4.5),("text-on-neon","accent-neon-mid",4.5),("text-on-neon","accent-neon-end",4.5),("text-on-neon","accent-strong",4.5),("text-on-action","action-primary",4.5),("accent","surface-canvas",3),("accent","surface-raised",3),("stroke-strong","surface-sunken",3),("stroke-strong","surface-raised",3),("focus-ring","surface-raised",3),("status-success","surface-raised",3),("status-warning","surface-raised",3),("status-error","surface-raised",3),("status-info","surface-raised",3),("text-primary","accent-subtle",4.5),("gauge-needle","gauge-track",3),("gauge-redline","gauge-track",3),("text-inverse","surface-inverse",4.5),("text-primary","surface-sunken",4.5),("text-secondary","surface-sunken",4.5),("action-primary","surface-canvas",3),("action-primary","surface-raised",3)]
bad=0
for theme in th:
  for a,b,mn in pairs:
    r=C(res(a,theme)).contrast(C(res(b,theme)))
    if r<mn: bad+=1; print("FAIL",theme,a,b,round(r,2),mn)
print("fails",bad)
for theme in th: print(theme, res('accent',theme), res('surface-raised',theme), round(C(res('accent',theme)).contrast(C(res('surface-raised',theme))),2))
# Part 2 materials (only when BENTLEY_PART2=1 put them in tokens.json; not part of the design system): AA 4.5:1.
mb=0
for m in t.get('material',{}).get('tokens',[]):
    r=C(m['text']).contrast(C(m['base']))
    if r<4.5: mb+=1; print("FAIL material",m['name'],round(r,2))
print("material fails",mb,"of",len(t.get('material',{}).get('tokens',[])))
# Glass: white text on the glass fill over the lit canvas (black lifted by a light streak to 30% white, the brightest the system draws behind text).
if 'surface' in t:
    sv={x['name']:x['value'] for x in t['surface']['tokens']}
    a=float(re.findall(r'[\d.]+',sv['glass-fill'])[3]); lit=C('srgb',[.30,.30,.30]); blk=C('#040404')
    comp=C('srgb',[lit['r']*(1-a)+blk['r']*a, lit['g']*(1-a)+blk['g']*a, lit['b']*(1-a)+blk['b']*a])
    r=C('#ffffff').contrast(comp); print("glass text on lit canvas", round(r,2), "PASS" if r>=4.5 else "FAIL")
    bad+=0 if r>=4.5 else 1
bad+=mb
sys.exit(1 if bad else 0)
