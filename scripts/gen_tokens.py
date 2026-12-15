import json, sys
from coloraide import Color as C
def hx(l,c,h): return C('oklch',[l,c,h]).fit('srgb').convert('srgb').to_string(hex=True)
GH=C('#183319').convert('oklch')['h']; HH=C('#DCD8C0').convert('oklch')['h']
T=[]  # color tokens
def add(name,value,usage): T.append({"name":name,"value":value,"usage":usage})
# --- brand (brand book exact)
add("brand-green","#183319","[Brand book] Bentley Green, RGB 24 51 25. Primary brand colour. Exact value, never sampled.")
add("brand-heritage","#dcd8c0","[Brand book] Heritage White, RGB 220 216 192. Primary brand colour.")
add("brand-white","#ffffff","[Brand book] White.")
add("brand-black","#040404","[Brand book] Black, RGB 4 4 4. Use instead of #000000.")
# --- green scale (proposal, anchored on brand-green at 800)
gs=[("50",.97,.015),("100",.92,.03),("200",.84,.05),("300",.72,.07),("400",.60,.08),("500",.50,.078),("600",.42,.07),("700",.35,.062)]
for s,l,c in gs: add(f"green-{s}",hx(l,c,GH),f"[Proposal] Green tonal step {s}, derived in OKLCH from Bentley Green's hue.")
add("green-800","{brand-green}","[Brand book] Alias of Bentley Green: the anchor of the green scale.")
for s,l,c in [("900",.23,.042),("950",.17,.03)]: add(f"green-{s}",hx(l,c,GH),f"[Proposal] Green tonal step {s}.")
# --- heritage warm neutral scale anchored at 200
for s,l,c in [("50",.985,.007),("100",.95,.016)]: add(f"heritage-{s}",hx(l,c,HH),f"[Proposal] Warm neutral step {s}, derived from Heritage White's hue.")
add("heritage-200","{brand-heritage}","[Brand book] Alias of Heritage White: the anchor of the warm neutral scale.")
for s,l,c in [("300",.80,.028),("400",.70,.022),("500",.58,.018),("600",.47,.014),("700",.37,.011)]: add(f"heritage-{s}",hx(l,c,HH),f"[Proposal] Warm neutral step {s}.")
# --- ink (dark surfaces) anchored on brand black
add("ink-0","{brand-black}","[Brand book] Alias of Black: OLED canvas. True-black pixels switch off on the Torcal-class OLED display.")
for s,l in [("50",.165),("100",.205),("200",.245),("300",.29),("400",.34)]: add(f"ink-{s}",hx(l,.006,HH),f"[Proposal] Warm-tinted dark surface step {s} for raised layers on dark themes.")
# --- mode accents. Hierarchy (Jake, 29 Nov): the Experience Mode is primary and sets the colour theme;
# the Curation Engine works inside the active mode (Curated Experience on/off). Colour = the light streaks
# in each mode's crystal render, sampled from the reference stills (IMG_1317 to IMG_1321): hue and saturation
# of the bright saturated streak pixels, lightness raised so the accent holds 3:1 on the OLED canvas.
SRC="Sampled from the crystal image on each Torcal drive-mode screen (bentleyleeds and moscarblog showroom stills, Figma Reference page: IMG_1309, 1310, 1317 to 1320); hue kept, lightness tuned for UI contrast. Phone photos under showroom light: confirm against official HMI values."
# Six drive modes, one colour each (Jake, 30 Nov, final rules that must not change):
#   Bentley = the core brand: white on black (dark), Bentley Green on white (Daylight). Ice white and silver, no tint.
#   Comfort = the darker, redder orange (Jake's exact values). Sport = blue. Refresh = green.
#   Dirt & Trail = brown orange (no pink). Snow & Grass = white, silver and a light emerald tint.
# Each mode has: accent (icons, needle, small accents), mood2 (crystal partner), a strong neon gradient
# (switch on, selected tabs and segments, action buttons), a deep background gradient (deep into black),
# and a calm strong colour. Labels pass AA 4.5:1 at every point of the gradient (Jake, 30 Nov).
moods={"bentley":("#f2f4f7","[Jake] Ice white. Bentley mode is the core brand: white on black."),
       "comfort":("#ff7a1f","[Jake] Orange, from Jake's Comfort button gradient #ee4903 to #ff8700."),
       "sport":("#7f9cff","[Jake + sampled] Production Torcal Sport blue: deep navy and indigo with bright blue to periwinkle light (Sport mode and Settings photos, 30 Nov). Periwinkle accent holds 7.9:1 on black."),
       "refresh":("#88c45e","[Jake + sampled] Leaf green. "+SRC),
       "dirt-trail":("#f58a1f","[Jake] Bright orange (brightened 1 Dec). No pink."),
       "snow-grass":("#d3e3de","[Jake] White and silver with a light emerald tint.")}
for k,(v,u) in moods.items(): add(f"mood-{k}",v,f"Drive mode '{k}' accent. {u}")
mood2={"bentley":"#b9bec6","comfort":"#991902","sport":"#2a3fc4","refresh":"#2d6a22","dirt-trail":"#7a3e14","snow-grass":"#7fa79b"}
for k,v in mood2.items(): add(f"mood2-{k}",v,f"Drive mode '{k}' second colour: gradient partner for light streaks and the crystal image.")
deep={"bentley":"#3a3d42","comfort":"#991902","sport":"#13207a","refresh":"#0f3a12","dirt-trail":"#4a2208","snow-grass":"#23332e"}
for k,v in deep.items(): add(f"deep-{k}",v,f"Drive mode '{k}' background: a gradient from this colour into black."+(" Jake's exact value." if k=="comfort" else ""))
# saturated light-glow base colour per mode (Figma accent/glow-0..70 alpha variables; Jake 30 Nov: "more colour")
glow={"bentley":"#f2f4f7","comfort":"#ff5a0a","sport":"#3d6bff","refresh":"#4cb82e","dirt-trail":"#f58a1f","snow-grass":"#c2e6d8"}
for k,v in glow.items(): add(f"glow-{k}",v,f"Light glow base for {k}: light casts, streaks and underglow, used at 0 to 70% alpha.")
# strong neon gradient: switch on, selected tabs and segments, action buttons (Jake, 30 Nov)
neon={"bentley":("#ffffff","#c9cdd3"),"comfort":("#ee4903","#ff8700"),"sport":("#2a44d0","#3858e8"),
      "refresh":("#2a7d1e","#378526"),"dirt-trail":("#e8740c","#ff9a2e"),"snow-grass":("#e3eeea","#9dbfb3")}
on_neon={"bentley":"#040404","comfort":"#040404","sport":"#ffffff","refresh":"#ffffff","dirt-trail":"#040404","snow-grass":"#040404"}
strong={"bentley":"#e6e8eb","comfort":"#e8560a","sport":"#23339e","refresh":"#2d6a22","dirt-trail":"#e07a14","snow-grass":"#c4d8d1"}
for k,v in strong.items(): add(f"strong-{k}",v,f"Calm selected state for {k}; label colour is text-on-neon for the mode.")
for k,(a,b) in neon.items():
    add(f"neon-start-{k}",a,f"Strong gradient start for {k} (switch on, selected tab, action button)."+(" Jake's bright orange (restored 1 Dec); labels are black." if k=="comfort" else ""))
    add(f"neon-end-{k}",b,f"Strong gradient end for {k}."+(" Jake's #ee4903 to #ff8700 restored 1 Dec; labels and knob are brand black so AA still passes." if k=="comfort" else ""))
# switch track (on): the knob is WHITE in every mode (Jake, 30 Nov). Bentley and Snow & Grass gradients are too
# light for a white knob, so their tracks are darkened silver and emerald (3:1+ against white); other modes reuse neon.
switch_on={k:v for k,v in neon.items()}; switch_on["bentley"]=("#848b93","#6f767e"); switch_on["snow-grass"]=("#5f8f80","#4c7f70")
for k,(a,b) in switch_on.items():
    add(f"switch-start-{k}",a,f"Switch track on, gradient start, {k}. White knob reads at 3:1+.")
    add(f"switch-end-{k}",b,f"Switch track on, gradient end, {k}.")
for k,v in on_neon.items(): add(f"on-neon-{k}",v,f"Label and icon colour on the {k} strong gradient and calm selected state.")
add("light-crystal","#4688c2","[Validated] Crystal blue: the home-screen light graphic, cabin ambient light and rotary dial, sampled from official Torcal press imagery (Bentley Media).")
# status primitives = the telltale colours (one set, 30 Nov). UN R121 Table 1 names the colour only
# (red, yellow, green, blue); it gives no hex or chromaticity, and 5.4.2 says functions outside Table 1
# follow the ISO 2575:2004 clause 5 colour coding. So the same hue means the same thing on the Kombi,
# the HMI, the app and the web. "-dark" = same OKLCH hue darkened to pass 4.5:1 on white and Daylight surfaces.
REG=" UN R121 names the colour only; the hex is a Bentley choice."
add("signal-green","#3fcf6e","Green: a function is on, normal or complete (turn signal, dipped beam, ADAS active, charging complete). Same as telltale-green."+REG)
add("signal-yellow","#ffb020","Yellow (R121 says yellow; often called amber): caution, a fault or a limit. Same as telltale-yellow."+REG)
add("signal-red","#f2453d","Red: danger, act now. Same as telltale-red."+REG)
add("signal-blue","#3d7dff","Blue: R121 reserves it for the main-beam telltale; used for neutral information elsewhere. Same as telltale-blue."+REG)
add("signal-green-dark","#007d38","Green on light surfaces: telltale green hue darkened to 5.2:1 on white.")
add("signal-yellow-dark","#946300","Yellow on light surfaces: telltale yellow hue darkened to 5.2:1 on white.")
add("signal-red-dark","#d32021","Red on light surfaces: telltale red hue darkened to 5.3:1 on white.")
add("signal-blue-dark","#2563e3","Blue on light surfaces: telltale blue hue darkened to 5.3:1 on white.")

# Colour themes = mode x Curation mood (16 Dec, late). Two modes: Light (paper) and Dark (the glass).
#   Reduce transparency flattens Dark through the rt-* surface tokens; it adds no colour theme.
#   In Light the mood moves the accent family only; action-primary stays Bentley Green.
themes=[{"id":"bentley","name":"Dark (the glass), Bentley mood (default)"},{"id":"comfort","name":"Dark, Comfort mood"},{"id":"sport","name":"Dark, Sport mood"},{"id":"refresh","name":"Dark, Refresh mood"},{"id":"dirt-trail","name":"Dark, Dirt and Trail mood (car only)"},{"id":"snow-grass","name":"Dark, Snow and Grass mood (car only)"},{"id":"daylight","name":"Light, Bentley mood"},{"id":"daylight-comfort","name":"Light, Comfort mood"},{"id":"daylight-sport","name":"Light, Sport mood"},{"id":"daylight-refresh","name":"Light, Refresh mood"}]
LMOODS=["comfort","sport","refresh"]
# Light-theme accent family per mood: the Figma Theme collection values (tokens/build_tokens.py), darkened for AA on white.
LM={"accent":{"comfort":"#c43c00","sport":"#2a44d0","refresh":"#2a7d1e"},
    "accent-neon-start":{"comfort":"#c43c00","sport":"#2a44d0","refresh":"#2a7d1e"},
    "accent-neon-end":{"comfort":"#c45200","sport":"#3858e8","refresh":"#2f7a23"},
    "accent-switch-start":{"comfort":"#c43c00","sport":"#2a44d0","refresh":"#2a7d1e"},
    "accent-switch-end":{"comfort":"#c45200","sport":"#3858e8","refresh":"#2f7a23"},
    "accent-strong":{"comfort":"#b83a00","sport":"#23339e","refresh":"#2d6a22"},
    "text-on-neon":{"comfort":"#ffffff","sport":"#ffffff","refresh":"#ffffff"},
    "text-on-accent":{"comfort":"#ffffff","sport":"#ffffff","refresh":"#ffffff"},
    "accent-subtle":{"comfort":"#fdeee6","sport":"#eceffc","refresh":"#ebf5e8"},
    "accent-secondary":{"comfort":"#991902","sport":"#13207a","refresh":"#0f3a12"},
    "accent-deep":{"comfort":"#991902","sport":"#13207a","refresh":"#0f3a12"},
    "focus-ring":{"comfort":"#c43c00","sport":"#2a44d0","refresh":"#2a7d1e"},
    "gauge-needle":{"comfort":"#c43c00","sport":"#2a44d0","refresh":"#2a7d1e"}}
def sem(name,dark,light,usage,mood=None):
    v={"bentley":dark,"daylight":light}
    if mood:
        for m in ["comfort","sport","refresh","dirt-trail","snow-grass"]: v[m]=mood.replace("*",m)
    for m in LMOODS: v["daylight-"+m]=LM.get(name,{}).get(m,light)
    add(name,v,usage)
sem("surface-canvas","{ink-0}","{brand-white}","Base layer: the screen background. OLED black in the car; pure white in Daylight.")
sem("surface-raised","{ink-100}","{heritage-50}","Cards, tiles and widgets on the canvas.")
sem("surface-overlay","{ink-200}","{brand-white}","Sheets, dialogs and popovers above raised content.")
sem("surface-sunken","{ink-50}","{heritage-100}","Wells: input fields, tracks, the climate bar.")
sem("surface-inverse","{brand-heritage}","{green-800}","Inverted panels and toasts.")
sem("stroke-hairline","{ink-300}","{heritage-300}","1px dividers and card edges. Decorative only, not a control boundary.")
sem("stroke-strong","{heritage-500}","{heritage-600}","Control borders (inputs, secondary buttons). Meets 3:1 against its surface.")
sem("text-primary","{brand-white}","{brand-black}","[Brand book] Type is applied in black or white. Body text, values and headings.")
sem("text-secondary","{heritage-300}","{heritage-700}","Supporting text, labels and units. Greyscale for functional reasons, as the Brand Book allows in digital. Meets 4.5:1.")
sem("text-tertiary","{heritage-500}","{heritage-500}","Disabled text and placeholder hints only. Not for information the user must read.")
sem("text-inverse","{brand-black}","{brand-white}","Text on surface-inverse.")
sem("accent","{mood-bentley}","{green-800}","The mood colour: active states, gauge needle, selected tab, progress. Changes with the Curation mode, never used for body text.","{mood-*}")
sem("accent-subtle",hx(.30,.01,300),"{green-50}","Tinted backgrounds behind an active item.",None)
sem("text-on-accent","{brand-black}","{brand-white}","Text and icons placed on accent.")
sem("accent-neon-start","{neon-start-bentley}","{brand-green}","Selected state (buttons, tabs, switches, segments): gradient start, top. Follows the mode.","{neon-start-*}")
sem("accent-neon-end","{neon-end-bentley}","{green-500}","Selected state gradient end, bottom. Labels pass AA 4.5:1 here too.","{neon-end-*}")
sem("accent-switch-start","{switch-start-bentley}","{brand-green}","Switch track when on (top). The knob is always white.","{switch-start-*}")
sem("accent-switch-end","{switch-end-bentley}","{green-500}","Switch track when on (bottom).","{switch-end-*}")
sem("switch-knob","{brand-white}","{brand-white}","Switch knob: white in every mode and theme.")
sem("accent-strong","{strong-bentley}","{brand-green}","Default selected state (segments, switches on, default buttons, radios): calm mode colour, white text passes AA 4.5:1.","{strong-*}")
sem("text-on-neon","{on-neon-bentley}","{brand-white}","Label and icon on the strong gradient and calm selected state: black on the light Bentley and Snow & Grass gradients, white elsewhere. Labels 24 px and up, centred on the gradient.","{on-neon-*}")
sem("accent-secondary","{mood2-bentley}","{green-500}","Second mode colour: gradient partner for light streaks, crystal images and wings.","{mood2-*}")
sem("accent-deep","{deep-bentley}","{green-900}","Mode background: a gradient from this colour into black (Comfort: #991902 into black).","{deep-*}")
sem("action-primary","{brand-white}","{brand-green}","Primary button and selected / active fill. Daylight: Bentley Green (brand book). Dark themes: white on black (Jake, 1 Dec; was green-500). Fixed across moods.")
sem("action-primary-pressed","{mood2-bentley}","{green-900}","Primary button pressed and hover state. Dark themes: silver.")
sem("text-on-action","{brand-black}","{brand-white}","Label on action-primary: white on Bentley Green in Daylight, black on white in dark themes.")
sem("frosted","#fbfaf514","#0404040d","Frosted surface: secondary buttons, chips and floating panels. Always used with blur-md.")
sem("frosted-soft","#fbfaf50d","#04040408","Frosted hover and quiet fills.")
sem("frosted-strong","#fbfaf524","#04040417","Frosted pressed state and floating bars over photography.")
sem("focus-ring","{mood-bentley}","{green-600}","Keyboard and rotary-controller focus indicator, 3px.","{mood-*}")
sem("status-success","{signal-green}","{signal-green-dark}","Success, ADAS active, charging complete. Always paired with an icon or label.")
sem("status-warning","{signal-yellow}","{signal-yellow-dark}","Warnings, such as low range or service due soon.")
sem("status-error","{signal-red}","{signal-red-dark}","Errors, failed commands and critical alerts.")
sem("status-info","{signal-blue}","{signal-blue-dark}","Neutral information.")
sem("gauge-track","{ink-200}","{heritage-100}","Gauge dial face and progress track.")
sem("gauge-tick","{heritage-400}","{heritage-500}","Minor ticks. Major ticks use text-secondary.")
sem("gauge-needle","{mood-bentley}","{green-800}","Needle and active arc: follows the mood.","{mood-*}")
sem("gauge-redline","{signal-red}","{signal-red-dark}","Redline and limit zones.")
# telltales: fixed across every theme and mood. Colours exactly per UN R121 Table 1 column 5 (checked 30 Nov);
# rows not in Table 1 follow R121 5.4.2 = ISO 2575:2004 clause 5 colour coding.
for k,h,u in [("red","#f2453d","R121: seat belt, hazard warning, oil pressure, coolant temperature, charging condition; brake failure and parking brake per R13-H; airbag (R121 allows yellow and/or red)."),("yellow","#ffb020","R121 Yellow (amber): rear fog, fuel low, ABS, engine malfunction, low tyre pressure, brake lining wear, passenger airbag off; ESC per R13-H."),("green","#3fcf6e","R121 Green: direction indicators, dipped beam, front fog, position and parking lamps."),("blue","#3d7dff","R121 Blue: main beam only."),("white","#ffffff","Not an R121 colour: information or standby for functions outside Table 1 (ISO 2575 clause 5).")]:
    sem(f"telltale-{k}",h,h,f"Telltale {k}. {u} R121 names the colour only, no hex or chromaticity; the hex is the Bentley value"+(f", identical to signal-{k} so status and telltales are one set." if k!='white' else ".")+" Never changes with Curation mode or theme.")
# accent-subtle per mood
for t in T:
    if t["name"]=="accent-subtle":
        for m,v in {"bentley":"#2a2c30","comfort":"#3a1103","sport":"#10184a","refresh":"#15280f","dirt-trail":"#2e1a0a","snow-grass":"#1e2a26"}.items(): t["value"][m]=v

tok={"name":"Bentley Digital","version":2,
 "color":{"themes":themes,"tokens":T},
 "type":{"fonts":[],
  "families":{"brand":"\"Bentley\", Arial, sans-serif"},"note":"[Brand book] Bentley Light for headlines, subheadlines and body copy; headlines tracked at -15 (-0.015em). Fallback font is Arial, used only where the Bentley font cannot be added. Regular is kept for labels, buttons and in-car text for functional legibility.",
  "groups":[
   {"name":"In-car (1668 x 1592 centre display, 188 ppi)","family":"brand","styles":[
     {"name":"car-display","fontSize":"112px","lineHeight":"120px","fontWeight":300,"letterSpacing":"-0.015em","sample":"0 mph","usage":"Speed and hero readouts. Light weight."},
     {"name":"car-headline","fontSize":"64px","lineHeight":"72px","fontWeight":300,"letterSpacing":"-0.015em","sample":"22.5°","usage":"Climate temperature, range, large values."},
     {"name":"car-title","fontSize":"44px","lineHeight":"52px","fontWeight":400,"sample":"Good evening, Jake","usage":"Widget and screen titles."},
     {"name":"car-body","fontSize":"32px","lineHeight":"44px","fontWeight":400,"sample":"Next: The Ivy, Manchester","usage":"Default in-car text."},
     {"name":"car-label","fontSize":"28px","lineHeight":"36px","fontWeight":400,"letterSpacing":"0.06em","sample":"START ROUTE","usage":"Buttons and navigation only, the Brand Book's uppercase exceptions. Status chips use car-body in sentence case."},
     {"name":"car-caption","fontSize":"24px","lineHeight":"32px","fontWeight":400,"sample":"Updated just now","usage":"Smallest permitted in-car size. Never for driving-critical information. Sentence case."}]},
   {"name":"App (iOS and Android, 1x)","family":"brand","styles":[
     {"name":"app-display","fontSize":"44px","lineHeight":"48px","fontWeight":300,"letterSpacing":"-0.015em","sample":"231 miles","usage":"Hero value on the app dashboard."},
     {"name":"app-title","fontSize":"32px","lineHeight":"38px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Good afternoon","usage":"Screen titles."},
     {"name":"app-headline","fontSize":"20px","lineHeight":"26px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Your Torcal","usage":"Section and card headings."},
     {"name":"app-body","fontSize":"17px","lineHeight":"24px","fontWeight":300,"sample":"Vehicle locked","usage":"Default app text. Scales with Dynamic Type and font scale."},
     {"name":"app-label","fontSize":"13px","lineHeight":"16px","fontWeight":400,"letterSpacing":"0.08em","sample":"LOCK","usage":"Buttons only, uppercase per the Brand Book. Tab bar labels are sentence case."},
     {"name":"app-caption","fontSize":"13px","lineHeight":"18px","fontWeight":400,"sample":"Last updated 2 min ago","usage":"Timestamps and meta."}]},
   {"name":"Web","family":"brand","styles":[
     {"name":"web-display","fontSize":"104px","lineHeight":"104px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Extraordinary","usage":"Hero headlines over photography. Keep short, no widows."},
     {"name":"web-h1","fontSize":"64px","lineHeight":"68px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Introducing the Torcal","usage":"Page titles. Never 'new' for an all-new model such as the Torcal."},
     {"name":"web-h2","fontSize":"40px","lineHeight":"46px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Performance","usage":"Section headings."},
     {"name":"web-h3","fontSize":"24px","lineHeight":"32px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Range and charging","usage":"Subheadlines."},
     {"name":"web-body","fontSize":"18px","lineHeight":"28px","fontWeight":300,"sample":"Body copy at a clearly legible size.","usage":"Default web text. Short paragraphs."},
     {"name":"web-label","fontSize":"14px","lineHeight":"20px","fontWeight":400,"letterSpacing":"0.1em","sample":"CONFIGURE","usage":"Navigation and buttons, uppercase per the brand book."},
     {"name":"web-caption","fontSize":"14px","lineHeight":"20px","fontWeight":400,"sample":"Images for illustration only","usage":"Disclaimers at the smallest clearly legible size. WLTP figures are never this small: they match body copy."}]}]},
 "spacing":{"note":"4px base. In-car layouts use the upper half of the scale (24px and above) for touch at arm's length.","tokens":[
   {"name":"space-0-5","value":"2px","usage":"Hairline offsets."},{"name":"space-1","value":"4px","usage":"Icon to text, tight groups."},
   {"name":"space-2","value":"8px","usage":"Inside chips and compact controls."},{"name":"space-3","value":"12px","usage":"App list row padding."},
   {"name":"space-4","value":"16px","usage":"App card padding, web gutters on mobile."},{"name":"space-6","value":"24px","usage":"App screen margins, in-car tight gaps."},
   {"name":"space-8","value":"32px","usage":"In-car widget padding, web section gaps."},{"name":"space-12","value":"48px","usage":"In-car screen margin."},
   {"name":"space-16","value":"64px","usage":"Web section padding."},{"name":"space-24","value":"96px","usage":"Web hero spacing, in-car major zones."}]},
 "radius":{"note":"Bentley's visual style is square: cards, buttons, inputs, tiles, widgets and sheets have no radius. Round shapes only where the circle is the meaning.","tokens":[
   {"name":"radius-none","value":"0px","usage":"Default for every surface and control: cards, buttons, inputs, tiles, widgets, sheets, imagery."},
   {"name":"radius-full","value":"9999px","usage":"Only where round is the meaning: switch track and thumb, radio, status dots, the media play control."}]},
 "blur":{"tokens":[
   {"name":"blur-sm","value":"8px","usage":"Subtle separation behind small chips."},
   {"name":"blur-md","value":"24px","usage":"Frosted controls and floating bars."},
   {"name":"blur-lg","value":"48px","usage":"Sheets and overlays over photography."}]},
 "shadow":{"note":"On dark themes elevation comes from surface lightness and hairlines, plus a soft mood glow on active elements. Shadows apply in Daylight only: white paper on white, shadow tinted Bentley Green. Glass is for dark themes.","tokens":[
   {"name":"elevation-1","value":{"bentley":"none","daylight":"0 1px 4px rgba(24,51,25,0.10), 0 20px 60px -15px rgba(24,51,25,0.16)"},"usage":"Raised cards. Daylight = white paper tiles with a soft Bentley Green shadow (never grey glass, never a black shadow)."},
   {"name":"elevation-2","value":{"bentley":"0 16px 48px rgba(4,4,4,0.6)","daylight":"0 8px 32px rgba(24,51,25,0.18)"},"usage":"Overlays, sheets, dialogs."},
   {"name":"glow-accent","value":{"bentley":"0 0 24px "+C(glow['bentley']).set('alpha',.34).convert('srgb').to_string(comma=True,precision=3),"dirt-trail":"0 0 24px "+C(glow['dirt-trail']).set('alpha',.34).convert('srgb').to_string(comma=True,precision=3),"snow-grass":"0 0 24px "+C(glow['snow-grass']).set('alpha',.32).convert('srgb').to_string(comma=True,precision=3),"comfort":"0 0 24px "+C(glow['comfort']).set('alpha',.32).convert('srgb').to_string(comma=True,precision=3),"sport":"0 0 24px "+C(glow['sport']).set('alpha',.34).convert('srgb').to_string(comma=True,precision=3),"refresh":"0 0 24px "+C(glow['refresh']).set('alpha',.3).convert('srgb').to_string(comma=True,precision=3),"daylight":"none"},"usage":"Light bloom on an active control or needle tip. Follows the mood."}]},

 "duration":{"note":"[Proposal] One set of timings for the car, the app and the web (16 Dec): instant 100, quick 200, base 320, slow 560 ms, plus deliberate 800 and ambient 1200. Nothing appears instantly. Reduced motion: a short fade at duration-quick.","tokens":[
   {"name":"duration-instant","value":"100ms","usage":"Pressed states, toggles."},
   {"name":"duration-quick","value":"200ms","usage":"Hover, small reveals."},
   {"name":"duration-base","value":"320ms","usage":"Screen and panel transitions."},
   {"name":"duration-slow","value":"560ms","usage":"Large surfaces: sheets sliding up, the climate bar expanding, page changes."},
   {"name":"duration-deliberate","value":"800ms","usage":"Hero moments: the car render turning, the splash B resolving."},
   {"name":"duration-ambient","value":"1200ms","usage":"Curation mode cross-fade of accent, light and glow, in step with cabin lighting."}]},
 "easing":{"note":"One set for the car, the app and the web, the same as the live design system (materials.css) and the Figma Motion collection.","tokens":[
   {"name":"ease-standard","value":"cubic-bezier(0.4, 0, 0.2, 1)","usage":"State changes on screen."},
   {"name":"ease-enter","value":"cubic-bezier(0.3, 0.7, 0.2, 1)","usage":"Things arriving."},
   {"name":"ease-exit","value":"cubic-bezier(0.4, 0, 1, 1)","usage":"Things leaving."},
   {"name":"ease-bentley","value":"cubic-bezier(0.6, 0, 0.1, 1)","usage":"Drive mode changes, start-up and big moments; mood cross-fades and needle sweeps."},
   {"name":"ease-linear","value":"cubic-bezier(0, 0, 1, 1)","usage":"Progress, loading and charging fills only."}]},
 "borderWidth":{"tokens":[
   {"name":"border-hairline","value":"1px","usage":"Dividers and card edges."},
   {"name":"border-strong","value":"2px","usage":"Selected states, control borders in the car."},
   {"name":"border-focus","value":"3px","usage":"Focus ring."}]},
 "opacity":{"tokens":[
   {"name":"opacity-disabled","value":"0.38","usage":"Disabled controls."},
   {"name":"opacity-scrim","value":"0.64","usage":"Scrim behind dialogs."}]},
 "layout":{"note":"Platform canvases and minimum touch targets.","tokens":[
   {"name":"incar-display-width","value":"1668px","usage":"Centre display width (12.25 in, about 188 ppi)."},
   {"name":"incar-display-height","value":"1592px","usage":"Centre display height."},
   {"name":"incar-margin","value":"48px","usage":"Safe margin around in-car content."},
   {"name":"incar-touch-min","value":"96px","usage":"Minimum in-car target, about 13mm at 188 ppi, for use while moving."},
   {"name":"app-touch-min","value":"44px","usage":"Minimum app target (iOS 44pt, Android 48dp)."},
   {"name":"web-content-max","value":"1440px","usage":"Maximum web content width; photography can bleed beyond it."}]}}
# Light + mood themes share the Light shadows (paper, soft shadow).
for sh in tok["shadow"]["tokens"]:
    if isinstance(sh["value"],dict):
        for m in LMOODS: sh["value"].setdefault("daylight-"+m, sh["value"]["daylight"])

# ---- Modes (Jake, 16 Dec, late; supersedes the three theme roles of earlier that day).
# Two modes: Light and Dark. Dark IS the glass. Reduce transparency is a switch inside Dark, not a theme.
tok["modes"]={"note":"One design system, two modes. Light: Bentley Green and Heritage White on white, when the phone is in light mode. Dark: the shiny dark glass on black, when the phone is in dark mode. Reduce transparency is a switch inside Dark that turns the components flat. The Curation Engine sits on both modes: the mood changes the light and the accent, never the legibility.",
 "tokens":[
  {"name":"light","label":"Light","colourThemes":["daylight","daylight-comfort","daylight-sport","daylight-refresh"],"surface":"paper",
   "usage":"[Brand book] Bentley Green #183319 and Heritage White #DCD8C0 on white. Paper, soft shadow. Phone in light mode; the car's daylight theme; web light slices."},
  {"name":"dark","label":"Dark","colourThemes":["bentley","comfort","sport","refresh","dirt-trail","snow-grass"],"surface":"glass",
   "usage":"[Proposal] The shiny dark glass on black, as the car looks today. Phone in dark mode; the car; web dark slices."}],
 "reduceTransparency":{"label":"Reduce transparency","appliesTo":"dark",
   "usage":"[Proposal] Not a theme: a switch inside Dark that flattens every component. A plain black #040404 canvas, #121212 solid surfaces, no blur, no transparency, no light streaks. On when iOS Reduce Transparency (Accessibility, Display and Text Size) or the Android equivalent is on; the HMI offers it as a setting for people who prefer the car without glass."},
 "rules":[
  "App: follows the phone. Phone in light mode gives Light, phone in dark mode gives Dark (the glass). Reduce Transparency on gives Dark, flat. The owner can override it.",
  "Car: Dark (the glass), with Light as the daylight theme. Reduce transparency is an HMI setting.",
  "Web: built from slices. Each slice is Light or Dark, on desktop and mobile.",
  "Curation Engine: on both modes. Bentley, Comfort, Sport, Refresh (Refresh = more fresh air, brighter light); car only Dirt and Trail, Snow and Grass."]}

# ---- Surfaces: Light = paper, Dark = the glass card (aligned to the widget library, BY-26 712-1524), and the
# reduce transparency override set (rt-*), which flattens Dark.
tok["surface"]={"note":"Light: white paper with a soft Bentley Green shadow. Dark: the glass card, a subtle black fill (about 22%), background blur 24, a soft sheen (white 7.5% to 2%), a bright top edge (white 14%), the outline at 10% at most (default none), radius 0, shadow below only. Reduce transparency (rt-*): the same components flat, #040404 canvas and #121212 surfaces, no blur.",
 "tokens":[
  {"name":"glass-fill","value":"rgba(4, 4, 4, 0.22)","usage":"[Proposal] Glass card fill: Black at 22%, so the light behind always shows through."},
  {"name":"glass-blur","value":"24px","usage":"[Proposal] Background blur behind every glass card, bar and sheet."},
  {"name":"glass-saturate","value":"140%","usage":"[Proposal] Saturation lift with the blur, so the light streaks keep their colour."},
  {"name":"glass-sheen","value":"linear-gradient(180deg, rgba(255, 255, 255, 0.075) 0%, rgba(255, 255, 255, 0.02) 100%)","usage":"[Proposal] Soft sheen over the fill: white 7.5% at the top to 2% at the foot (Figma glass/tint-top, tint-bottom)."},
  {"name":"glass-specular","value":"inset 0 1px 0 rgba(255, 255, 255, 0.14)","usage":"[Proposal] Bright inner edge along the top: a 1px line of white 14%, as the widget library draws it."},
  {"name":"glass-outline","value":"rgba(255, 255, 255, 0.10)","usage":"[Proposal] Optional 1px outline, 10% at most. Default is none: the specular edge defines the card."},
  {"name":"glass-outline-default","value":"none","usage":"[Proposal] Default: no outline."},
  {"name":"glass-shadow","value":"0 20px 60px -15px rgba(4, 4, 4, 0.45)","usage":"[Proposal] Shadow below only, never a dark ring around the card."},
  {"name":"glass-fill-raised","value":"rgba(4, 4, 4, 0.48)","usage":"[Proposal] Alerts, toasts and sheets: a darker tint so they read over busy screens."},
  {"name":"glass-canvas","value":"#040404","usage":"[Proposal] Black behind the glass, lit by light streaks in the mood colour."},
  {"name":"paper-fill","value":"#ffffff","usage":"[Brand book] Light card: white on white."},
  {"name":"paper-shadow","value":"0 1px 2px rgba(4, 4, 4, 0.03), 0 8px 24px rgba(24, 51, 25, 0.08)","usage":"[Proposal] Light card shadow: soft, tinted Bentley Green, never grey glass."},
  {"name":"rt-canvas","value":"#040404","usage":"[Proposal] Reduce transparency: the plain black canvas, no light streaks."},
  {"name":"rt-surface","value":"#121212","usage":"[Proposal] Reduce transparency: solid surfaces for every card, tile, widget and bar."},
  {"name":"rt-surface-raised","value":"#1c1c1c","usage":"[Proposal] Reduce transparency: sheets, alerts and toasts, solid."},
  {"name":"rt-edge","value":"rgba(255, 255, 255, 0.10)","usage":"[Proposal] Reduce transparency: a 1px edge at 10%, so a solid tile reads on black without a shadow."},
  {"name":"rt-blur","value":"none","usage":"[Proposal] Reduce transparency: no blur, no transparency."}]}

# ---- Part 2 materials [Proposal]: authentic surfaces captured from real cabin materials. Light and glass only; dark goes.
# base = the composited colour the text sits on, used by check.py for AA.
MAT=[("crystal","Glass (cut crystal)","Cut crystal: facets catch the light; inspired by the Cumbria Crystal filmed for the Torcal display graphics.",
       {"fill":"linear-gradient(160deg, rgba(255, 255, 255, 0.16), rgba(70, 136, 194, 0.06) 55%, rgba(4, 4, 4, 0.22))","edge":"inset 0 1px 0 rgba(255, 255, 255, 0.6)","base":"#1c232b","text":"#ffffff"},
       {"fill":"linear-gradient(160deg, #ffffff, #eef3f8)","edge":"inset 0 1px 0 #ffffff, 0 8px 24px rgba(70, 136, 194, 0.14)","base":"#eef3f8","text":"#040404"}),
     ("metal","Metal","Brushed metal: a fine horizontal grain and a cool highlight. Stone is not yet captured.",
       {"fill":"linear-gradient(180deg, #34373b, #222427)","edge":"inset 0 1px 0 rgba(255, 255, 255, 0.35)","base":"#2b2e31","text":"#ffffff"},
       {"fill":"linear-gradient(180deg, #eceef0, #d6dadd)","edge":"inset 0 1px 0 #ffffff, 0 8px 24px rgba(4, 4, 4, 0.08)","base":"#d6dadd","text":"#040404"}),
     ("wood-copper","Wood and copper","Open-pore veneer with a copper inlay along the edge.",
       {"fill":"linear-gradient(170deg, #3a2618, #24170e)","edge":"inset 0 1px 0 #b87333","base":"#2f1f14","text":"#ffffff"},
       {"fill":"linear-gradient(170deg, #f3ebe0, #e6d8c6)","edge":"inset 0 1px 0 #9a5b26, 0 8px 24px rgba(58, 38, 24, 0.10)","base":"#e6d8c6","text":"#040404"}),
     ("solid","Solid","No material: the control. Renamed from Flat (16 Dec).",
       {"fill":"#181714","edge":"none","base":"#181714","text":"#ffffff"},
       {"fill":"#ffffff","edge":"0 8px 24px rgba(24, 51, 25, 0.08)","base":"#ffffff","text":"#040404"})]
# Part 2 is a design concept, shown only as screens in Figma (Jake, 16 Dec). Not exported by default:
# set BENTLEY_PART2=1 to write the proposal into tokens.json for exploration.
import os as _os
if _os.environ.get("BENTLEY_PART2") == "1": tok["material"]={"note":"[Proposal] Part 2, a new direction: four surface materials, each in Light and Glass. The same layout and widgets in every direction; only the card surface changes. All text passes AA 4.5:1 on its material (checked by scripts/check.py). Backgrounds are AI-generated stand-ins until captured from real cabin materials.",
 "tokens":[{"name":f"material-{k}-{th}","label":f"{lab}, {('Glass' if th=='glass' else 'Light')}","fill":v["fill"],"edge":v["edge"],"base":v["base"],"text":v["text"],"usage":f"[Proposal] {d}"} for k,lab,d,g,l in MAT for th,v in (("glass",g),("light",l))]}

json.dump(tok,open(sys.argv[1],'w'),indent=1,ensure_ascii=False)
