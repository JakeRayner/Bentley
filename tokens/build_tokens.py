#!/usr/bin/env python3
"""Shared tokens, exported from the Figma variables in BY-26 on 9 Dec 2026.
Collections: Colours (Core, Modes, Status and telltales, Extended) and the automatic Theme.
Run: python3 tokens/build_tokens.py  ->  tokens/tokens.json and tokens/tokens.css
'@Name' is an alias to a Colours variable, exactly as in Figma."""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
COLOURS = {
 "Core/Bentley Green":"#183319","Core/Heritage White":"#dcd8c0","Core/White":"#ffffff","Core/Black":"#040404",
 "Core/Green/50":"#eff8ef","Core/Green/100":"#d9ead9","Core/Green/200":"#b7d4b7","Core/Green/300":"#8ab18a","Core/Green/400":"#628d62","Core/Green/500":"#466f47","Core/Green/600":"#345734","Core/Green/700":"#254325","Core/Green/800":"@Core/Bentley Green","Core/Green/900":"#0f2210","Core/Green/950":"#071307",
 "Core/Heritage/50":"#fbfaf5","Core/Heritage/100":"#f1efe3","Core/Heritage/200":"@Core/Heritage White","Core/Heritage/300":"#c2beaa","Core/Heritage/400":"#a19f90","Core/Heritage/500":"#7d7b6f","Core/Heritage/600":"#5d5b52","Core/Heritage/700":"#414039",
 "Core/Off black/0":"@Core/Black","Core/Off black/50":"#0f0e0b","Core/Off black/100":"#181714","Core/Off black/200":"#21201d","Core/Off black/300":"#2c2b28","Core/Off black/400":"#393835",
 "Core/Grey/50":"#f7f8fa","Core/Grey/300":"#c3c8cf","Core/Grey/500":"#8a9099","Core/Grey/700":"#4b4f56","Core/Grey/900":"#1c1d20",
 "Modes/Accent/Bentley":"#f2f4f7","Modes/Accent/Comfort":"#ff7a1f","Modes/Accent/Sport":"#7f9cff","Modes/Accent/Refresh":"#88c45e","Modes/Accent/Dirt Trail":"#f58a1f","Modes/Accent/Snow Grass":"#d3e3de",
 "Modes/Accent 2/Bentley":"#b9bec6","Modes/Accent 2/Comfort":"#991902","Modes/Accent 2/Sport":"#2a3fc4","Modes/Accent 2/Refresh":"#2d6a22","Modes/Accent 2/Dirt Trail":"#7a3e14","Modes/Accent 2/Snow Grass":"#7fa79b",
 "Modes/Deep/Bentley":"#3a3d42","Modes/Deep/Comfort":"#991902","Modes/Deep/Sport":"#13207a","Modes/Deep/Refresh":"#0f3a12","Modes/Deep/Dirt Trail":"#4a2208","Modes/Deep/Snow Grass":"#23332e",
 "Status and telltales/Green":"#3fcf6e","Status and telltales/Yellow":"#ffb020","Status and telltales/Red":"#f2453d","Status and telltales/Blue":"#3d7dff",
 "Status and telltales/Green Dark":"#007d38","Status and telltales/Yellow Dark":"#946300","Status and telltales/Red Dark":"#d32021","Status and telltales/Blue Dark":"#2563e3",
 "Extended/Light/Crystal":"#4688c2","Extended/Dial/Orange":"#e8611a","Extended/Dial/Face":"#0a0a0b","Extended/HMI/Pure black":"#000000",
}
DARK = ["bentley","comfort","sport","refresh","dirt-trail","snow-grass"]
LIGHT = ["daylight","daylight-comfort","daylight-sport","daylight-refresh"]
MODES = DARK + LIGHT
# [dark value, light value] for variables that only change with light and dark
DL = {
 "surface/canvas":["@Core/Off black/0","@Core/White"],"surface/raised":["@Core/Off black/100","@Core/Heritage/50"],
 "surface/overlay":["@Core/Off black/200","@Core/White"],"surface/sunken":["@Core/Off black/50","@Core/Heritage/50"],
 "surface/inverse":["@Core/Heritage White","@Core/Green/800"],"surface/backing":["@Core/Off black/100","@Core/Grey/50"],
 "stroke/hairline":["@Core/Off black/300","@Core/Heritage/300"],"stroke/strong":["@Core/Heritage/500","@Core/Heritage/600"],
 "text/primary":["@Core/White","@Core/Black"],"text/secondary":["@Core/Heritage/300","@Core/Heritage/700"],
 "text/tertiary":["@Core/Heritage/500","@Core/Heritage/500"],"text/inverse":["@Core/Black","@Core/White"],
 "status/success":["@Status and telltales/Green","@Status and telltales/Green Dark"],"status/warning":["@Status and telltales/Yellow","@Status and telltales/Yellow Dark"],
 "status/error":["@Status and telltales/Red","@Status and telltales/Red Dark"],"status/info":["@Status and telltales/Blue","@Status and telltales/Blue Dark"],
 "gauge/track":["@Core/Off black/200","@Core/Heritage/100"],"gauge/tick":["@Core/Heritage/400","@Core/Heritage/500"],
 "frosted":["#fbfaf514","#0404040d"],"frosted/strong":["#fbfaf524","#04040417"],
 "glass/tint-top":["#ffffff13","#fffffff5"],"glass/tint-bottom":["#ffffff05","#ffffffe5"],"glass/tint-strong":["#ffffff29","#ffffff"],
 "glass/shadow":["#00000073","#18331929"],"glass/shadow-soft":["#00000000","#1833191a"],
 # Glass card aligned to Jake's widget library (BY-26 712-1524), 16 Dec. Added alongside the old tints, which stay
 # because NEW DESIGNS screens are still bound to them. Light resolves to paper (white, no sheen, no edge).
 "glass/fill":["#04040438","#ffffff"],"glass/sheen-top":["#ffffff13","#ffffff00"],"glass/sheen-bottom":["#ffffff05","#ffffff00"],
 "glass/specular":["#ffffff24","#ffffff00"],"glass/outline":["#ffffff1a","#ffffff00"],
 # Reduce transparency (16 Dec, late): a switch inside Dark that flattens it. Light keeps paper.
 "rt/canvas":["#040404","#ffffff"],"rt/surface":["#121212","#ffffff"],"rt/edge":["#ffffff1a","#04040400"],
 "light/vignette":["#00000099","#ffffff00"],"light/streaks":[75,0],"light/glow":[100,10],
 "telltale/red":["@Status and telltales/Red"]*2,"telltale/yellow":["@Status and telltales/Yellow"]*2,
 "telltale/green":["@Status and telltales/Green"]*2,"telltale/blue":["@Status and telltales/Blue"]*2,"telltale/white":["#ffffff"]*2,
}
# per mode, in MODES order
PM = {
 "accent":["@Modes/Accent/Bentley","@Modes/Accent/Comfort","@Modes/Accent/Sport","@Modes/Accent/Refresh","@Modes/Accent/Dirt Trail","@Modes/Accent/Snow Grass","@Core/Green/800","#ee4903","#2a44d0","#2a7d1e"],
 "accent/strong":["#e6e8eb","#e8560a","#23339e","#2d6a22","#e07a14","#c4d8d1","#183319","#ee4903","#2a44d0","#2a7d1e"],
 "accent/subtle":["#2a2c30","#3a1103","#10184a","#15280f","#2e1a0a","#1e2a26","@Core/Green/50","@Core/Green/50","@Core/Green/50","@Core/Green/50"],
 "accent/deep":["@Modes/Deep/Bentley","@Modes/Deep/Comfort","@Modes/Deep/Sport","@Modes/Deep/Refresh","@Modes/Deep/Dirt Trail","@Modes/Deep/Snow Grass","@Core/Green/900","@Core/Green/900","@Core/Green/900","@Core/Green/900"],
 "accent/neon-start":["#ffffff","#ee4903","#2a44d0","#2a7d1e","#e8740c","#e3eeea","#183319","#ee4903","#2a44d0","#2a7d1e"],
 "accent/neon-end":["#c9cdd3","#ff8700","#3858e8","#378526","#ff9a2e","#9dbfb3","#2f5a31","#ff8700","#3858e8","#378526"],
 "accent/glow":["#f2f4f7","#ff5a0a","#3d6bff","#4cb82e","#f58a1f","#c2e6d8","#183319","#ff5a0a","#3d6bff","#4cb82e"],
 "text/on-neon":["#040404","#040404","#ffffff","#ffffff","#040404","#040404","#ffffff","#040404","#ffffff","#ffffff"],
 "text/on-accent":["@Core/Black"]*6+["@Core/White","#040404","#ffffff","#ffffff"],
 "action/primary":["@Core/White"]*6+["@Core/Bentley Green","#ee4903","#2a44d0","#2a7d1e"],
 "text/on-action":["@Core/Black"]*6+["@Core/White","#040404","#ffffff","#ffffff"],
 "focus/ring":["@Modes/Accent/Bentley","@Modes/Accent/Comfort","@Modes/Accent/Sport","@Modes/Accent/Refresh","@Modes/Accent/Dirt Trail","@Modes/Accent/Snow Grass"]+["@Core/Green/600"]*4,
}
def resolve(v):
    while isinstance(v,str) and v.startswith("@"): v = COLOURS[v[1:]]
    return v
def slug(n): return re.sub(r"[^a-z0-9]+","-",n.lower()).strip("-")
theme = {m:{} for m in MODES}
for k,(d,l) in DL.items():
    for m in MODES: theme[m][k] = {"value":resolve(d if m in DARK else l),"ref":(d if m in DARK else l)}
for k,vals in PM.items():
    for m,v in zip(MODES,vals): theme[m][k] = {"value":resolve(v),"ref":v}
out = {"source":"Figma BY-26 variables, exported 9 Dec 2026","note":"Figma allows ten theme modes, so Dirt and Trail and Snow and Grass have no light theme.",
       "colours":{k:{"value":resolve(v),"ref":v} for k,v in COLOURS.items()},"modes":{"dark":DARK,"light":LIGHT},"theme":theme}
json.dump(out,open(os.path.join(HERE,"tokens.json"),"w"),indent=1)
css = ["/* Generated by tokens/build_tokens.py from the Figma variables. Do not edit by hand. */",":root{"]
css += [f"  --c-{slug(k)}:{resolve(v)};" for k,v in COLOURS.items()]
css.append("}")
for m in MODES:
    sel = ':root,[data-theme="bentley"]' if m=="bentley" else f'[data-theme="{m}"]'
    css.append(sel+"{")
    for k,v in theme[m].items():
        val = v["value"]; css.append(f"  --{slug(k)}:{val};")
    css.append("}")
open(os.path.join(HERE,"tokens.css"),"w").write("\n".join(css)+"\n")
print("colours",len(COLOURS),"theme vars",len(theme["bentley"]),"modes",len(MODES))
