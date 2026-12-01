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
       "dirt-trail":("#d9873f","[Jake] Brown orange. No pink."),
       "snow-grass":("#d3e3de","[Jake] White and silver with a light emerald tint.")}
for k,(v,u) in moods.items(): add(f"mood-{k}",v,f"Drive mode '{k}' accent. {u}")
mood2={"bentley":"#b9bec6","comfort":"#991902","sport":"#2a3fc4","refresh":"#2d6a22","dirt-trail":"#7a3e14","snow-grass":"#7fa79b"}
for k,v in mood2.items(): add(f"mood2-{k}",v,f"Drive mode '{k}' second colour: gradient partner for light streaks and the crystal image.")
deep={"bentley":"#3a3d42","comfort":"#991902","sport":"#13207a","refresh":"#0f3a12","dirt-trail":"#4a2208","snow-grass":"#23332e"}
for k,v in deep.items(): add(f"deep-{k}",v,f"Drive mode '{k}' background: a gradient from this colour into black."+(" Jake's exact value." if k=="comfort" else ""))
# saturated light-glow base colour per mode (Figma accent/glow-0..70 alpha variables; Jake 30 Nov: "more colour")
glow={"bentley":"#f2f4f7","comfort":"#ff5a0a","sport":"#3d6bff","refresh":"#4cb82e","dirt-trail":"#d2761f","snow-grass":"#c2e6d8"}
for k,v in glow.items(): add(f"glow-{k}",v,f"Light glow base for {k}: light casts, streaks and underglow, used at 0 to 70% alpha.")
# strong neon gradient: switch on, selected tabs and segments, action buttons (Jake, 30 Nov)
neon={"bentley":("#ffffff","#c9cdd3"),"comfort":("#c43c00","#c45200"),"sport":("#2a44d0","#3858e8"),
      "refresh":("#2a7d1e","#378526"),"dirt-trail":("#9c4c15","#a86523"),"snow-grass":("#e3eeea","#9dbfb3")}
on_neon={"bentley":"#040404","comfort":"#ffffff","sport":"#ffffff","refresh":"#ffffff","dirt-trail":"#ffffff","snow-grass":"#040404"}
strong={"bentley":"#e6e8eb","comfort":"#b83a00","sport":"#23339e","refresh":"#2d6a22","dirt-trail":"#8a4012","snow-grass":"#c4d8d1"}
for k,v in strong.items(): add(f"strong-{k}",v,f"Calm selected state for {k}; label colour is text-on-neon for the mode.")
for k,(a,b) in neon.items():
    add(f"neon-start-{k}",a,f"Strong gradient start for {k} (switch on, selected tab, action button)."+(" Darkened from Jake's #ee4903 for white labels." if k=="comfort" else ""))
    add(f"neon-end-{k}",b,f"Strong gradient end for {k}."+(" Darkened from Jake's #ee4903 to #ff8700 (30 Nov) so WHITE labels and the white switch knob pass AA 4.5:1 across the whole gradient." if k=="comfort" else ""))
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

themes=[{"id":"bentley","name":"Bentley (dark, default)"},{"id":"comfort","name":"Comfort"},{"id":"sport","name":"Sport"},{"id":"refresh","name":"Refresh"},{"id":"dirt-trail","name":"Dirt and Trail"},{"id":"snow-grass","name":"Snow and Grass"},{"id":"daylight","name":"Daylight (app and web)"}]
def sem(name,dark,light,usage,mood=None):
    v={"bentley":dark,"daylight":light}
    if mood:
        for m in ["comfort","sport","refresh","dirt-trail","snow-grass"]: v[m]=mood.replace("*",m)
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
     {"name":"car-label","fontSize":"28px","lineHeight":"36px","fontWeight":400,"letterSpacing":"0.06em","sample":"AUTO","usage":"Buttons and status chips. Uppercase is allowed here."},
     {"name":"car-caption","fontSize":"24px","lineHeight":"32px","fontWeight":400,"sample":"Updated just now","usage":"Smallest permitted in-car size. Never for driving-critical information."}]},
   {"name":"App (iOS and Android, 1x)","family":"brand","styles":[
     {"name":"app-display","fontSize":"44px","lineHeight":"48px","fontWeight":300,"letterSpacing":"-0.015em","sample":"231 miles","usage":"Hero value on the app dashboard."},
     {"name":"app-title","fontSize":"32px","lineHeight":"38px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Good afternoon","usage":"Screen titles."},
     {"name":"app-headline","fontSize":"20px","lineHeight":"26px","fontWeight":300,"letterSpacing":"-0.015em","sample":"Your Torcal","usage":"Section and card headings."},
     {"name":"app-body","fontSize":"17px","lineHeight":"24px","fontWeight":300,"sample":"Vehicle locked","usage":"Default app text. Scales with Dynamic Type and font scale."},
     {"name":"app-label","fontSize":"13px","lineHeight":"16px","fontWeight":400,"letterSpacing":"0.08em","sample":"LOCK","usage":"Buttons and tab bar. Uppercase allowed."},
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
   {"name":"elevation-2","value":{"bentley":"0 16px 48px rgba(0,0,0,0.6)","daylight":"0 8px 32px rgba(24,51,25,0.18)"},"usage":"Overlays, sheets, dialogs."},
   {"name":"glow-accent","value":{"bentley":"0 0 24px "+C(glow['bentley']).set('alpha',.34).convert('srgb').to_string(comma=True,precision=3),"dirt-trail":"0 0 24px "+C(glow['dirt-trail']).set('alpha',.34).convert('srgb').to_string(comma=True,precision=3),"snow-grass":"0 0 24px "+C(glow['snow-grass']).set('alpha',.32).convert('srgb').to_string(comma=True,precision=3),"comfort":"0 0 24px "+C(glow['comfort']).set('alpha',.32).convert('srgb').to_string(comma=True,precision=3),"sport":"0 0 24px "+C(glow['sport']).set('alpha',.34).convert('srgb').to_string(comma=True,precision=3),"refresh":"0 0 24px "+C(glow['refresh']).set('alpha',.3).convert('srgb').to_string(comma=True,precision=3),"daylight":"none"},"usage":"Light bloom on an active control or needle tip. Follows the mood."}]},
 "duration":{"note":"One motion language on every platform. Mood changes are slow, ambient cross-fades.","tokens":[
   {"name":"duration-instant","value":"100ms","usage":"Pressed states, toggles."},
   {"name":"duration-quick","value":"200ms","usage":"Hover, small reveals."},
   {"name":"duration-base","value":"320ms","usage":"Screen and panel transitions."},
   {"name":"duration-slow","value":"480ms","usage":"Large surfaces, sheets."},
   {"name":"duration-ambient","value":"1200ms","usage":"Curation mode cross-fade of accent, light and glow, in step with cabin lighting."}]},
 "easing":{"tokens":[
   {"name":"ease-standard","value":"cubic-bezier(0.2, 0, 0, 1)","usage":"Default: quick out, long settle. Effortless."},
   {"name":"ease-enter","value":"cubic-bezier(0, 0, 0.2, 1)","usage":"Elements arriving."},
   {"name":"ease-exit","value":"cubic-bezier(0.4, 0, 1, 1)","usage":"Elements leaving."},
   {"name":"ease-ambient","value":"cubic-bezier(0.65, 0, 0.35, 1)","usage":"Mood cross-fades and needle sweeps."}]},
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
json.dump(tok,open(sys.argv[1],'w'),indent=1,ensure_ascii=False)
