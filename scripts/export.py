import json,re,os,sys
from coloraide import Color as C
src,out=sys.argv[1],sys.argv[2]
t=json.load(open(src)); th=[x['id'] for x in t['color']['themes']]
d={x['name']:x['value'] for x in t['color']['tokens']}
def res(n,theme):
    v=d[n]; v=v if isinstance(v,str) else v.get(theme, v.get(th[0]))
    m=re.fullmatch(r'\{(.+)\}',v); return res(m.group(1),theme) if m else v
names=list(d)
sem=[n for n in names if isinstance(d[n],dict)]
prim=[n for n in names if not isinstance(d[n],dict)]
def camel(s): p=re.split(r'[-.]',s); return p[0]+''.join(x[:1].upper()+x[1:] for x in p[1:])
def pascal(s): c=camel(s); return c[:1].upper()+c[1:]
other={k:t[k]['tokens'] for k in ['spacing','radius','blur','duration','easing','borderWidth','opacity','layout']}
hdr="Bentley Digital design tokens. GENERATED from tokens.json: do not edit by hand."
os.makedirs(f"{out}/web",exist_ok=True);os.makedirs(f"{out}/react-native",exist_ok=True);os.makedirs(f"{out}/ios",exist_ok=True);os.makedirs(f"{out}/android",exist_ok=True)
# CSS
L=[f"/* {hdr} */",":root, [data-theme=\"bentley\"] {"]
for n in names: L.append(f"  --{n}: {res(n,'bentley')};")
for k,v in other.items():
    for x in v: L.append(f"  --{x['name']}: {x['value']};")
L.append("}")
for theme in th[1:]:
    L.append(f"[data-theme=\"{theme}\"] {{")
    for n in sem:
        if res(n,theme)!=res(n,'bentley'): L.append(f"  --{n}: {res(n,theme)};")
    L.append("}")
L.append("@media (prefers-reduced-motion: reduce) { :root { --duration-base: 0ms; --duration-slow: 0ms; --duration-ambient: 0ms; } }")
open(f"{out}/web/bentley-tokens.css","w").write("\n".join(L)+"\n")
# RN / TS
L=[f"// {hdr}","export const palette = {"]+[f"  {camel(n)}: '{res(n,'bentley')}'," for n in prim]+["} as const;","","export const themes = {"]
for theme in th:
    L.append(f"  {theme}: {{"); L+= [f"    {camel(n)}: '{res(n,theme)}'," for n in sem]; L.append("  },")
L.append("} as const;\n")
for k,v in other.items():
    L.append(f"export const {k} = {{")
    for x in v:
        val=x['value']; num=re.fullmatch(r'([\d.]+)(px|ms)?',val)
        L.append(f"  {camel(x['name'])}: {num.group(1) if num else repr(val)},")
    L.append("} as const;\n")
L.append("export type ThemeName = keyof typeof themes;\nexport type Theme = typeof themes.bentley;")
open(f"{out}/react-native/tokens.ts","w").write("\n".join(L)+"\n")
# Swift
def sw(h):
    c=C(h).convert('srgb'); a=c.alpha(); base=f"Color(red: {c['r']:.3f}, green: {c['g']:.3f}, blue: {c['b']:.3f})"
    return base if a>=1 else f"{base}.opacity({a:.3f})"
L=[f"// {hdr}","import SwiftUI","","enum BentleyPalette {"]+[f"    static let {camel(n)} = {sw(res(n,'bentley'))}" for n in prim]+["}","","struct BentleyTheme {"]+[f"    let {camel(n)}: Color" for n in sem]+[""]
for theme in th:
    L.append(f"    static let {theme} = BentleyTheme("); L.append(",\n".join(f"        {camel(n)}: {sw(res(n,theme))}" for n in sem)); L.append("    )")
L.append("}\n\nenum BentleySpacing {")
L+= [f"    static let {camel(x['name'])}: CGFloat = {x['value'].replace('px','')}" for x in other['spacing']]
L.append("}\n\nenum BentleyRadius {"); L+= [f"    static let {camel(x['name'])}: CGFloat = {x['value'].replace('px','')}" for x in other['radius']]
L.append("}\n\nenum BentleyMotion {"); L+= [f"    static let {camel(x['name'])}: Double = {int(x['value'][:-2])/1000}" for x in other['duration']]
L.append("    static let easeStandard = Animation.timingCurve(0.2, 0, 0, 1, duration: 0.32)\n    static let easeAmbient = Animation.timingCurve(0.65, 0, 0.35, 1, duration: 1.2)\n}")
open(f"{out}/ios/BentleyTokens.swift","w").write("\n".join(L)+"\n")
# Kotlin Compose (app + Android Automotive)
def kt(h):
    c=C(h).convert('srgb'); a=round(c.alpha()*255); rgb=c.to_string(hex=True,alpha=False)[1:].upper()
    return f"Color(0x{a:02X}{rgb})"
L=[f"// {hdr}","package com.bentley.design.tokens","","import androidx.compose.ui.graphics.Color","import androidx.compose.ui.unit.dp","","object BentleyPalette {"]+[f"    val {pascal(n)} = {kt(res(n,'bentley'))}" for n in prim]+["}","","data class BentleyColors("]+[f"    val {camel(n)}: Color," for n in sem]+[")",""]
for theme in th:
    L.append(f"val {pascal(theme)}Scheme = BentleyColors("); L.append(",\n".join(f"    {camel(n)} = {kt(res(n,theme))}" for n in sem)); L.append(")\n")
L.append("object BentleySpacing {"); L+= [f"    val {pascal(x['name'])} = {x['value'].replace('px','')}.dp" for x in other['spacing']]; L.append("}\n")
L.append("object BentleyRadius {"); L+= [f"    val {pascal(x['name'])} = {x['value'].replace('px','')}.dp" for x in other['radius']]; L.append("}\n")
L.append("object BentleyMotion {"); L+= [f"    const val {pascal(x['name'])} = {x['value'][:-2]}" for x in other['duration']]; L.append("}")
open(f"{out}/android/BentleyTokens.kt","w").write("\n".join(L)+"\n")
