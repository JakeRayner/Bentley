// v4. Process frames imported from the site into the FINAL Design System page.
// IDS = [[id, section, group, label, mode], ...]  ROW_Y = y of this batch's parking row.  EX = true for example screens.
const FINAL='735:112575';
const first=await figma.getNodeByIdAsync(IDS[0][0]); let src=first; while(src.type!=='PAGE') src=src.parent; await figma.setCurrentPageAsync(src);
const fin=await figma.getNodeByIdAsync(FINAL);
const fonts=new Set(); for(const [id] of IDS){ const n=await figma.getNodeByIdAsync(id); if(!n) continue; for(const t of n.findAllWithCriteria({types:['TEXT']})) for(const s of t.getStyledTextSegments(['fontName'])) fonts.add(JSON.stringify(s.fontName)) }
for(const f of fonts){ try{ await figma.loadFontAsync(JSON.parse(f)) }catch(e){} }
const hex=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const colVars={}; const cc=(await figma.variables.getLocalVariableCollectionsAsync()).find(c=>c.name==='Colour');
for(const id of cc.variableIds){ const v=await figma.variables.getVariableByIdAsync(id); const h=hex(v.valuesByMode[cc.modes[0].modeId]); if(!colVars[h]||v.name.startsWith('Primary/')) colVars[h]=v }
const tsty={}; for(const s of await figma.getLocalTextStylesAsync()){ tsty[[s.fontName.style,s.fontSize,s.lineHeight.value,s.textCase].join('|')]=s }
const icons={}; for(const c of fin.findAllWithCriteria({types:['COMPONENT']})){ if(/^Icon \//.test(c.name)) icons[c.name.replace('Icon / ','').toLowerCase()]=c }
const ICON_ALIAS={'seat heat':'seat heated','home':'home (torcal)'};
const resolve=async(node,alias)=>{ const v=await figma.variables.getVariableByIdAsync(alias.id); return v?v.resolveForConsumer(node).value:null };
const T=(w,h,X,Y,RX,RY)=>{const cx=X/w,cy=Y/h,rx=RX/w,ry=RY/h; return [[1/(2*rx),0,.5-cx/(2*rx)],[0,1/(2*ry),.5-cy/(2*ry)]]};
const PREFIX=(sec,grp)=>sec==='Vehicle Components'?(grp==='App'?'App / ':'In-Car / '):sec==='Brand Components'?'Web / ':sec==='Foundations'?'Foundations / ':'';
const stat={frames:0,flat:0,unclip:0,hug:0,oneLine:0,icons:0,hidden:0,iconMiss:{},comps:0,sets:0,bound:0,autoText:0,errors:[]};
const visible=p=>p&&p.visible!==false&&(p.opacity===undefined||p.opacity>0);
const bare=f=>(!('fills' in f)||f.fills===figma.mixed||!f.fills.some(visible))&&(!f.strokes||!f.strokes.some(visible))&&(!f.effects||!f.effects.some(e=>e.visible!==false))&&f.opacity===1&&(!f.rotation);
const auto=f=>'layoutMode' in f&&f.layoutMode!=='NONE';
const GENERIC=/^(Container|Text|Frame|Section|Paragraph|List|List Item|Group|Italic Text|Bold Text)(:.*)?$/;
const lineH=t=>(t.lineHeight!==figma.mixed&&t.lineHeight.unit==='PIXELS')?t.lineHeight.value:(t.fontSize!==figma.mixed?t.fontSize*1.3:20);
let x=0;
for(const [id,sec,grp,label,mode] of IDS){
  const n=await figma.getNodeByIdAsync(id); if(!n) continue; stat.frames++;
  // 1. the importer ties colours to whatever variable has the same value: back to plain values
  for(const node of [n,...n.findAll(()=>true)]){ const bv=node.boundVariables||{}; if(!Object.keys(bv).length) continue;
    for(const key of ['fills','strokes']){ if(!bv[key]||node[key]===figma.mixed) continue; const paints=[]; for(const p of node[key]){ if(p.type==='SOLID'&&p.boundVariables&&p.boundVariables.color){ const val=await resolve(node,p.boundVariables.color); paints.push({type:'SOLID',color:val?{r:val.r,g:val.g,b:val.b}:p.color,opacity:p.opacity===undefined?1:p.opacity,visible:p.visible!==false,blendMode:p.blendMode||'NORMAL'}) } else paints.push(p) } try{node[key]=paints}catch(e){} }
    if(bv.effects&&node.effects){ try{ node.effects=node.effects.map(e=>{const c={...e}; delete c.boundVariables; return c}) }catch(e){} }
    for(const k of Object.keys(bv)){ if(['fills','strokes','effects','componentProperties','textRangeFills','layoutGrids'].includes(k)) continue; try{ const cur=node[k]; node.setBoundVariable(k,null); if(cur!==figma.mixed&&cur!==undefined) node[k]=cur }catch(e){} } }
  for(const node of [n,...n.findAll(q=>q.explicitVariableModes&&Object.keys(q.explicitVariableModes).length>0)]) for(const c of Object.keys(node.explicitVariableModes||{})){ try{node.clearExplicitVariableModeForCollection(c)}catch(e){} }
  // 2. text: lay out again in the real font; keep one-line text on one line
  for(const t of n.findAllWithCriteria({types:['TEXT']})){
    if(t.characters.trim()==='•'){ t.remove(); continue }
    try{ const c=t.characters; t.characters=c+' '; t.characters=c }catch(e){ continue }
    if(t.textAutoResize==='HEIGHT'){ const lh=lineH(t);
      if(t.height>=lh*1.5){ const w0=t.width,x0=t.x,al=t.textAlignHorizontal; t.textAutoResize='WIDTH_AND_HEIGHT'; const w1=t.width;
        if(w1<=w0+4){ stat.oneLine++; const p=t.parent; if(p&&p.type==='FRAME'&&auto(p)&&p.children.length===1){ try{ p.clipsContent=false; const a=al==='CENTER'?'CENTER':al==='RIGHT'?'MAX':'MIN'; if(p.layoutMode==='VERTICAL') p.counterAxisAlignItems=a; else p.primaryAxisAlignItems=a }catch(e){} } else { if(al==='CENTER') t.x=x0-(w1-w0)/2; else if(al==='RIGHT') t.x=x0-(w1-w0) } }
        else { t.textAutoResize='HEIGHT'; t.resize(w0,t.height) } } }
    if(t.fontName!==figma.mixed&&t.fontSize!==figma.mixed&&t.lineHeight!==figma.mixed&&t.lineHeight.unit==='PIXELS'){ const s=tsty[[t.fontName.style,t.fontSize,t.lineHeight.value,t.textCase].join('|')]; if(s){ try{ await t.setTextStyleIdAsync(s.id) }catch(e){} } }
  }
  // 3. icons: the captured glyph becomes an instance of the library icon, in the captured colour
  for(const ic of n.findAll(q=>/^Icon - §i\|/.test(q.name))){
    const parts=ic.name.replace('Icon - §i|','').split('|'); let nm=parts[0].trim().toLowerCase(); const hide=parts[1]==='hidden'; nm=ICON_ALIAS[nm]||nm; const comp=icons[nm];
    if(!comp){ stat.iconMiss[nm]=(stat.iconMiss[nm]||0)+1; ic.name='Icon / '+parts[0]+' (not in the library)'; if(hide) ic.visible=false; continue }
    let col=null,op=1; const v=ic.findOne(q=>q.type==='VECTOR'||q.type==='BOOLEAN_OPERATION'||q.type==='ELLIPSE'||q.type==='RECTANGLE'||q.type==='LINE');
    if(v){ const s=(v.strokes&&v.strokes.length&&v.strokes[0].type==='SOLID')?v.strokes[0]:(v.fills&&v.fills!==figma.mixed&&v.fills.length&&v.fills[0].type==='SOLID'?v.fills[0]:null); if(s){ col=s.color; op=s.opacity===undefined?1:s.opacity } }
    try{ const inst=comp.createInstance(); const p=ic.parent; const idx=p.children.indexOf(ic); p.insertChild(idx,inst);
      if(!auto(p)||ic.layoutPositioning==='ABSOLUTE'){ if(auto(p)) inst.layoutPositioning='ABSOLUTE'; inst.x=ic.x; inst.y=ic.y }
      inst.resize(Math.max(1,ic.width),Math.max(1,ic.height)); inst.opacity=ic.opacity; inst.rotation=ic.rotation||0;
      if(col){ for(const q of inst.findAll(k=>'strokes' in k&&k.type!=='INSTANCE'&&k.type!=='FRAME')){ if(q.strokes&&q.strokes.length) q.strokes=[{type:'SOLID',color:col,opacity:op}]; if(q.fills&&q.fills!==figma.mixed&&q.fills.length) q.fills=[{type:'SOLID',color:col,opacity:op}] } }
      inst.name='Icon / '+comp.name.replace('Icon / ',''); if(hide||op===0){ inst.visible=false; stat.hidden++ } ic.remove(); stat.icons++ }catch(e){ stat.errors.push('icon '+nm+': '+e.message) } }
  for(const r of n.findAll(q=>/§ring$/.test(q.name)&&'strokes' in q)){ try{ const w=typeof r.strokeWeight==='number'&&r.strokeWeight>0?r.strokeWeight:1; r.strokes=[{type:'GRADIENT_ANGULAR',gradientTransform:[[0.7,0.7,-0.2],[-0.7,0.7,0.5]],gradientStops:[[0,.25],[.14,1],[.3,.35],[.5,.15],[.64,1],[.82,.3],[1,.25]].map(([p,a])=>({position:p,color:{r:1,g:1,b:1,a}}))}]; r.strokeWeight=Math.max(w,r.width>=80?2.5:1.5); r.strokeAlign='INSIDE'; r.name='Ring'; stat.rings=(stat.rings||0)+1 }catch(e){ r.name='Ring' } }
  // 4. containers inside containers: a bare wrapper round one child of the same size goes
  const frames=n.findAll(q=>q.type==='FRAME'); for(let i=frames.length-1;i>=0;i--){ const F=frames[i]; if(F.removed||/§/.test(F.name)||F.children.length!==1||!bare(F)) continue; const C=F.children[0];
    if(C.type==='TEXT'||C.layoutPositioning==='ABSOLUTE'||Math.abs(F.width-C.width)>6||Math.abs(F.height-C.height)>6) continue;
    if(auto(F)){ if(F.paddingLeft+F.paddingRight>6||F.paddingTop+F.paddingBottom>6) continue } else if(Math.abs(C.x)>6||Math.abs(C.y)>6) continue;
    try{ const P=F.parent, idx=P.children.indexOf(F), abs=F.layoutPositioning==='ABSOLUTE', fx=F.x+(auto(F)?F.paddingLeft:C.x), fy=F.y+(auto(F)?F.paddingTop:C.y), grow=F.layoutGrow, al=F.layoutAlign, nm=F.name;
      P.insertChild(idx,C); if(!auto(P)||abs){ if(auto(P)) C.layoutPositioning='ABSOLUTE'; C.x=fx; C.y=fy } else { try{ C.layoutGrow=grow; C.layoutAlign=al }catch(e){} }
      if(GENERIC.test(C.name)&&!GENERIC.test(nm)) C.name=nm; F.remove(); stat.flat++ }catch(e){} }
  // 5. colours: plain fills that equal a colour in the system take the variable
  for(const node of [n,...n.findAll(q=>q.type!=='INSTANCE')]){ let inInst=false; for(let p=node.parent;p&&p!==n.parent;p=p.parent){ if(p.type==='INSTANCE'){inInst=true;break} } if(inInst) continue;
    for(const key of ['fills','strokes']){ if(!(key in node)||node[key]===figma.mixed||!node[key].length) continue; let ch=false; const paints=node[key].map(p=>{ if(p.type!=='SOLID'||(p.opacity!==undefined&&p.opacity<1)||p.visible===false) return p; const v=colVars[hex(p.color)]; if(!v) return p; ch=true; stat.bound++; return figma.variables.setBoundVariableForPaint({type:'SOLID',color:p.color},'color',v) }); if(ch){ try{node[key]=paints}catch(e){} } } }
  // 6. Glass frames get the haze behind
  if(mode==='Glass'&&!EX){ const w=n.width,h=n.height; n.fills=[{type:'SOLID',color:{r:5/255,g:5/255,b:5/255}},
    {type:'GRADIENT_RADIAL',gradientTransform:T(w,h,w*.15,h*.2,w*.6,h*.8),gradientStops:[{position:0,color:{r:143/255,g:166/255,b:208/255,a:.30}},{position:1,color:{r:143/255,g:166/255,b:208/255,a:0}}]},
    {type:'GRADIENT_RADIAL',gradientTransform:T(w,h,w*.88,h*.75,w*.55,h*.7),gradientStops:[{position:0,color:{r:230/255,g:214/255,b:188/255,a:.20}},{position:1,color:{r:230/255,g:214/255,b:188/255,a:0}}]}] }
  // 7. clipping off, unless it crops a picture, rounds a screen, or (on an example screen) hides what scrolls
  const box=q=>q.absoluteBoundingBox; const isPic=q=>q.type==='VECTOR'||q.type==='BOOLEAN_OPERATION'||('fills' in q&&q.fills!==figma.mixed&&q.fills.some(f=>f.type==='IMAGE'));
  for(const F of n.findAll(q=>(q.type==='FRAME'||q.type==='COMPONENT')&&q.clipsContent)){ const fb=box(F); if(!fb) continue;
    const round=F.cornerRadius===figma.mixed||F.cornerRadius>0; if(round&&F.children.length){ continue }
    let keep=false; for(const d of F.findAll(()=>true)){ const b=box(d); if(!b) continue; const over=Math.max(fb.x-b.x,fb.y-b.y,b.x+b.width-fb.x-fb.width,b.y+b.height-fb.y-fb.height); if(over<=1) continue; if(isPic(d)||(EX&&d.type!=='TEXT'&&over>16)){ keep=true; break } }
    if(!keep){ F.clipsContent=false; stat.unclip++ } }
  // 8. a fixed box that is exactly as big as its content hugs it; a box smaller than its content grows to hug it
  const fr2=n.findAll(q=>q.type==='FRAME'&&auto(q)&&q.layoutMode!=='GRID'); for(let i=fr2.length-1;i>=0;i--){ const F=fr2[i]; if(F.removed||!F.children.length) continue; const kids=F.children.filter(c=>c.visible&&c.layoutPositioning!=='ABSOLUTE'); if(!kids.length) continue;
    const H=F.layoutMode==='HORIZONTAL'; const gap=typeof F.itemSpacing==='number'?F.itemSpacing:0;
    const needW=F.paddingLeft+F.paddingRight+(H?kids.reduce((a,c)=>a+c.width,0)+gap*(kids.length-1):Math.max(...kids.map(c=>c.width)));
    const needH=F.paddingTop+F.paddingBottom+(H?Math.max(...kids.map(c=>c.height)):kids.reduce((a,c)=>a+c.height,0)+gap*(kids.length-1));
    const wrapOn=F.layoutWrap==='WRAP'; const spread=F.primaryAxisAlignItems==='SPACE_BETWEEN';
    const fillW=kids.some(c=>c.layoutSizingHorizontal==='FILL'), fillH=kids.some(c=>c.layoutSizingVertical==='FILL');
    try{ if(F.layoutSizingHorizontal==='FIXED'&&!fillW&&!wrapOn&&!(H&&spread)&&(Math.abs(needW-F.width)<=1||(!EX&&needW>F.width+1&&!F.clipsContent))){ F.layoutSizingHorizontal='HUG'; stat.hug++ } }catch(e){}
    try{ if(F.layoutSizingVertical==='FIXED'&&!fillH&&!wrapOn&&!(!H&&spread)&&(Math.abs(needH-F.height)<=1||(!EX&&needH>F.height+1&&!F.clipsContent))){ F.layoutSizingVertical='HUG'; stat.hug++ } }catch(e){} }
  // 9. components: every named specimen becomes a component; the variants of one component become a set
  if(!EX){
  // a layer name may carry a role first ("Navigation - §c|..."); a ":margin" wrapper is not the specimen, the layer inside it is
  const RXC=/^(?:[^§]{0,40} - )?§c\|/; const isS=q=>RXC.test(q.name)&&!/:margin$/.test(q.name);
  const specs=n.findAll(isS).filter(q=>{ for(let p=q.parent;p&&p!==n;p=p.parent){ if(isS(p)) return false } return true });
  for(const q of n.findAll(k=>/:margin$/.test(k.name)&&RXC.test(k.name))) q.name='Margin';
  const groups={}; for(const s of specs){ const [,set,variant]=s.name.replace(/^[^§]*/,'').split('|'); (groups[set]=groups[set]||[]).push([s,(variant||'').trim()]) }
  const pos=q=>({x:q.absoluteTransform[0][2],y:q.absoluteTransform[1][2]}); const pre=PREFIX(sec,grp);
  for(const [set,list] of Object.entries(groups)){
    const comps=[]; const used={};
    for(const [node,variant] of list){ try{
        const p=node.parent, idx=p.children.indexOf(node), a=pos(node), w=node.width, h=node.height, abs=node.layoutPositioning==='ABSOLUTE', lx=node.x, ly=node.y, grow=node.layoutGrow, al=node.layoutAlign;
        let vn=variant||''; if(list.length>1){ if(!vn) vn='Variant='+(comps.length+1); if(used[vn]){ used[vn]++; vn=vn+' '+used[vn] } else used[vn]=1 }
        if(!['FRAME','GROUP','RECTANGLE','VECTOR','TEXT','ELLIPSE','BOOLEAN_OPERATION'].includes(node.type)){ continue }
        const comp=figma.createComponentFromNode(node); comp.name=list.length>1?vn:(pre+set+' / '+mode); stat.comps++;
        // one-line text that fits its words exactly goes auto width, so new words never wrap at the old width
        for(const t of comp.findAllWithCriteria({types:['TEXT']})){ if(t.textAutoResize!=='HEIGHT') continue; const par=t.parent; if(!auto(par)) continue; if(t.height>lineH(t)*1.5||t.characters.includes('\n')||!t.characters.trim()) continue;
          const w0=t.width,h0=t.height,sh=t.layoutSizingHorizontal; t.textAutoResize='WIDTH_AND_HEIGHT'; if(Math.abs(t.width-w0)>2){ t.textAutoResize='HEIGHT'; t.resize(w0,h0); try{t.layoutSizingHorizontal=sh}catch(e){} continue } stat.autoText++; }
        comps.push({comp,a,w,h,p,idx,abs,lx,ly,grow,al}) }catch(e){ stat.errors.push('comp '+set+': '+e.message) } }
    if(comps.length>1){ try{
        for(const c of comps){ const ph=figma.createFrame(); ph.name='Slot|'+pre+set+' / '+mode+'|'+c.comp.name; ph.fills=[]; ph.clipsContent=false; ph.resize(Math.max(1,c.w),Math.max(1,c.h)); c.p.insertChild(c.idx,ph); if(!auto(c.p)||c.abs){ if(auto(c.p)) ph.layoutPositioning='ABSOLUTE'; ph.x=c.lx; ph.y=c.ly } else { try{ ph.layoutGrow=c.grow; ph.layoutAlign=c.al }catch(e){} } }
        const cs=figma.combineAsVariants(comps.map(c=>c.comp),n); cs.name=pre+set+' / '+mode; if(auto(n)) cs.layoutPositioning='ABSOLUTE'; cs.layoutMode='NONE'; cs.clipsContent=false; cs.fills=[]; cs.strokes=[{type:'SOLID',color:{r:.592,g:.278,b:1}}]; cs.strokeWeight=1; cs.dashPattern=[4,4]; cs.cornerRadius=0;
        const na=pos(n); const minX=Math.min(...comps.map(c=>c.a.x)), minY=Math.min(...comps.map(c=>c.a.y)), maxX=Math.max(...comps.map(c=>c.a.x+c.w)), maxY=Math.max(...comps.map(c=>c.a.y+c.h)); const pad=8;
        cs.x=minX-na.x-pad; cs.y=minY-na.y-pad; cs.resizeWithoutConstraints(maxX-minX+pad*2,maxY-minY+pad*2);
        for(const c of comps){ c.comp.x=c.a.x-minX+pad; c.comp.y=c.a.y-minY+pad }
        stat.sets++ }catch(e){ stat.errors.push('set '+set+': '+e.message) } }
  } }
  n.name=(EX?'Examples / ':sec+' / '+(grp?grp+' / ':''))+label+' / '+mode+' NEW'; n.clipsContent=!!EX; fin.appendChild(n); n.x=x; n.y=ROW_Y; x+=n.width+120;
}
stat.errors=stat.errors.slice(0,8); return stat;
