// Process frames imported from the site into the FINAL Design System page.
// IDS = [[id, section, group, label, mode], ...]  ROW_Y = y for this batch's parking row
const FINAL='735:112575';
const first=await figma.getNodeByIdAsync(IDS[0][0]); let src=first; while(src.type!=='PAGE') src=src.parent; await figma.setCurrentPageAsync(src);
const fin=await figma.getNodeByIdAsync(FINAL);
// fonts
const fonts=new Set(); for(const [id] of IDS){ const n=await figma.getNodeByIdAsync(id); if(!n) continue; for(const t of n.findAllWithCriteria({types:['TEXT']})) for(const s of t.getStyledTextSegments(['fontName'])) fonts.add(JSON.stringify(s.fontName)) }
for(const f of fonts){ try{ await figma.loadFontAsync(JSON.parse(f)) }catch(e){} }
// lookups: colour primitives by hex, text styles by signature, library icons by name
const hex=c=>'#'+[c.r,c.g,c.b].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('').toUpperCase();
const colVars={}; const cc=(await figma.variables.getLocalVariableCollectionsAsync()).find(c=>c.name==='Colour');
for(const id of cc.variableIds){ const v=await figma.variables.getVariableByIdAsync(id); const h=hex(v.valuesByMode[cc.modes[0].modeId]); if(!colVars[h]||v.name.startsWith('Primary/')) colVars[h]=v }
const tsty={}; for(const s of await figma.getLocalTextStylesAsync()){ tsty[[s.fontName.style,s.fontSize,s.lineHeight.value,s.textCase].join('|')]=s }
const icons={}; for(const c of fin.findAllWithCriteria({types:['COMPONENT']})){ if(/^Icon \//.test(c.name)) icons[c.name.replace('Icon / ','').toLowerCase()]=c }
const ICON_ALIAS={'seat heat':'seat heated','home':'home (torcal)'};
const resolve=async(node,alias)=>{ const v=await figma.variables.getVariableByIdAsync(alias.id); return v?v.resolveForConsumer(node).value:null };
const T=(w,h,X,Y,RX,RY)=>{const cx=X/w,cy=Y/h,rx=RX/w,ry=RY/h; return [[1/(2*rx),0,.5-cx/(2*rx)],[0,1/(2*ry),.5-cy/(2*ry)]]};
const stat={frames:0,detached:0,oneLine:0,bullets:0,icons:0,iconMiss:{},comps:0,sets:0,bound:0,styled:0,errors:[]};
let x=0;
for(const [id,sec,grp,label,mode] of IDS){
  const n=await figma.getNodeByIdAsync(id); if(!n) continue; stat.frames++;
  // 1. the importer ties colours to whatever variable has the same value: back to plain values
  for(const node of [n,...n.findAll(()=>true)]){ const bv=node.boundVariables||{}; if(!Object.keys(bv).length) continue;
    for(const key of ['fills','strokes']){ if(!bv[key]||node[key]===figma.mixed) continue; const paints=[]; for(const p of node[key]){ if(p.type==='SOLID'&&p.boundVariables&&p.boundVariables.color){ const val=await resolve(node,p.boundVariables.color); paints.push({type:'SOLID',color:val?{r:val.r,g:val.g,b:val.b}:p.color,opacity:p.opacity===undefined?1:p.opacity,visible:p.visible!==false,blendMode:p.blendMode||'NORMAL'}); stat.detached++ } else paints.push(p) } try{node[key]=paints}catch(e){} }
    if(bv.effects&&node.effects){ try{ node.effects=node.effects.map(e=>{const c={...e}; delete c.boundVariables; return c}) }catch(e){} }
    for(const k of Object.keys(bv)){ if(['fills','strokes','effects','componentProperties','textRangeFills','layoutGrids'].includes(k)) continue; try{ const cur=node[k]; node.setBoundVariable(k,null); if(cur!==figma.mixed&&cur!==undefined) node[k]=cur }catch(e){} } }
  for(const node of [n,...n.findAll(q=>q.explicitVariableModes&&Object.keys(q.explicitVariableModes).length>0)]) for(const c of Object.keys(node.explicitVariableModes||{})){ try{node.clearExplicitVariableModeForCollection(c)}catch(e){} }
  // 2. text: lay out again in the real font; keep one-line text on one line; drop stray bullets
  for(const t of n.findAllWithCriteria({types:['TEXT']})){
    if(t.characters.trim()==='•'){ t.remove(); stat.bullets++; continue }
    try{ const c=t.characters; t.characters=c+' '; t.characters=c }catch(e){ continue }
    if(t.textAutoResize==='HEIGHT'){ const lh=(t.lineHeight!==figma.mixed&&t.lineHeight.unit==='PIXELS')?t.lineHeight.value:(t.fontSize!==figma.mixed?t.fontSize*1.3:20);
      if(t.height>=lh*1.5){ const w0=t.width,x0=t.x,al=t.textAlignHorizontal; t.textAutoResize='WIDTH_AND_HEIGHT'; const w1=t.width;
        if(w1<=w0+4){ stat.oneLine++; const p=t.parent; if(p&&p.type==='FRAME'&&p.layoutMode!=='NONE'&&p.children.length===1){ try{ p.clipsContent=false; const a=al==='CENTER'?'CENTER':al==='RIGHT'?'MAX':'MIN'; if(p.layoutMode==='VERTICAL') p.counterAxisAlignItems=a; else p.primaryAxisAlignItems=a }catch(e){} } else { if(al==='CENTER') t.x=x0-(w1-w0)/2; else if(al==='RIGHT') t.x=x0-(w1-w0) } }
        else { t.textAutoResize='HEIGHT'; t.resize(w0,t.height) } } }
    // text style, when the type matches one exactly
    if(t.fontName!==figma.mixed&&t.fontSize!==figma.mixed&&t.lineHeight!==figma.mixed&&t.lineHeight.unit==='PIXELS'){ const s=tsty[[t.fontName.style,t.fontSize,t.lineHeight.value,t.textCase].join('|')]; if(s){ try{ await t.setTextStyleIdAsync(s.id); stat.styled++ }catch(e){} } }
  }
  // 3. icons: the captured glyph becomes an instance of the library icon, in the captured colour
  for(const ic of n.findAll(q=>/^Icon - §i\|/.test(q.name))){
    let nm=ic.name.replace('Icon - §i|','').trim().toLowerCase(); nm=ICON_ALIAS[nm]||nm; const comp=icons[nm];
    if(!comp){ stat.iconMiss[nm]=(stat.iconMiss[nm]||0)+1; ic.name='Icon / '+ic.name.replace('Icon - §i|','')+' (not in the library)'; continue }
    let col=null,op=1; const v=ic.findOne(q=>q.type==='VECTOR'||q.type==='BOOLEAN_OPERATION'||q.type==='ELLIPSE'||q.type==='RECTANGLE'||q.type==='LINE');
    if(v){ const s=(v.strokes&&v.strokes.length&&v.strokes[0].type==='SOLID')?v.strokes[0]:(v.fills&&v.fills!==figma.mixed&&v.fills.length&&v.fills[0].type==='SOLID'?v.fills[0]:null); if(s){ col=s.color; op=s.opacity===undefined?1:s.opacity } }
    try{ const inst=comp.createInstance(); const p=ic.parent; const idx=p.children.indexOf(ic); p.insertChild(idx,inst);
      if(p.layoutMode==='NONE'||ic.layoutPositioning==='ABSOLUTE'){ if(p.layoutMode!=='NONE') inst.layoutPositioning='ABSOLUTE'; inst.x=ic.x; inst.y=ic.y }
      inst.resize(Math.max(1,ic.width),Math.max(1,ic.height)); inst.opacity=ic.opacity; inst.rotation=ic.rotation||0;
      if(col){ for(const q of inst.findAll(k=>'strokes' in k&&k.type!=='INSTANCE'&&k.type!=='FRAME')){ if(q.strokes&&q.strokes.length) q.strokes=[{type:'SOLID',color:col,opacity:op}]; if(q.fills&&q.fills!==figma.mixed&&q.fills.length) q.fills=[{type:'SOLID',color:col,opacity:op}] } }
      inst.name='Icon / '+comp.name.replace('Icon / ',''); ic.remove(); stat.icons++ }catch(e){ stat.errors.push('icon '+nm+': '+e.message) } }
  // 4. colours: plain fills that equal a colour in the system take the variable
  for(const node of [n,...n.findAll(q=>q.type!=='INSTANCE')]){ let inInst=false; for(let p=node.parent;p&&p!==n.parent;p=p.parent){ if(p.type==='INSTANCE'){inInst=true;break} } if(inInst) continue;
    for(const key of ['fills','strokes']){ if(!(key in node)||node[key]===figma.mixed||!node[key].length) continue; let ch=false; const paints=node[key].map(p=>{ if(p.type!=='SOLID'||(p.opacity!==undefined&&p.opacity<1)||p.visible===false) return p; const v=colVars[hex(p.color)]; if(!v) return p; ch=true; stat.bound++; return figma.variables.setBoundVariableForPaint({type:'SOLID',color:p.color},'color',v) }); if(ch){ try{node[key]=paints}catch(e){} } } }
  // 5. Glass frames get the haze behind
  if(mode==='Glass'){ const w=n.width,h=n.height; n.fills=[{type:'SOLID',color:{r:5/255,g:5/255,b:5/255}},
    {type:'GRADIENT_RADIAL',gradientTransform:T(w,h,w*.15,h*.2,w*.6,h*.8),gradientStops:[{position:0,color:{r:143/255,g:166/255,b:208/255,a:.30}},{position:1,color:{r:143/255,g:166/255,b:208/255,a:0}}]},
    {type:'GRADIENT_RADIAL',gradientTransform:T(w,h,w*.88,h*.75,w*.55,h*.7),gradientStops:[{position:0,color:{r:230/255,g:214/255,b:188/255,a:.20}},{position:1,color:{r:230/255,g:214/255,b:188/255,a:0}}]}] }
  // 6. components: every named specimen becomes a component; the variants of one component become a set
  const specs=n.findAll(q=>q.name.startsWith('§c|')).filter(q=>{ for(let p=q.parent;p&&p!==n;p=p.parent){ if(p.name.startsWith('§c|')) return false } return true });
  const groups={}; for(const s of specs){ const [,set,variant]=s.name.split('|'); (groups[set]=groups[set]||[]).push([s,(variant||'').trim()]) }
  const pos=q=>({x:q.absoluteTransform[0][2],y:q.absoluteTransform[1][2]});
  for(const [set,list] of Object.entries(groups)){
    const comps=[]; const used={};
    for(const [node,variant] of list){ try{
        const p=node.parent, idx=p.children.indexOf(node), a=pos(node), w=node.width, h=node.height, abs=node.layoutPositioning==='ABSOLUTE', lx=node.x, ly=node.y, grow=node.layoutGrow, al=node.layoutAlign;
        let vn=variant||''; if(list.length>1){ if(!vn) vn='Variant='+(comps.length+1); if(used[vn]){ used[vn]++; vn=vn+' '+used[vn] } else used[vn]=1 }
        if(node.type!=='FRAME'&&node.type!=='GROUP'&&node.type!=='RECTANGLE'&&node.type!=='VECTOR'&&node.type!=='TEXT'){ continue }
        const comp=figma.createComponentFromNode(node); comp.name=list.length>1?vn:(set+' / '+mode); stat.comps++;
        comps.push({comp,a,w,h,p,idx,abs,lx,ly,grow,al}) }catch(e){ stat.errors.push('comp '+set+': '+e.message) } }
    if(comps.length>1){ try{
        // hold each variant's place in the board, then gather them into the set at the same spots
        for(const c of comps){ const ph=figma.createFrame(); ph.name='Slot'; ph.fills=[]; ph.resize(Math.max(1,c.w),Math.max(1,c.h)); c.p.insertChild(c.idx,ph); if(c.p.layoutMode==='NONE'||c.abs){ if(c.p.layoutMode!=='NONE') ph.layoutPositioning='ABSOLUTE'; ph.x=c.lx; ph.y=c.ly } else { try{ ph.layoutGrow=c.grow; ph.layoutAlign=c.al }catch(e){} } }
        const cs=figma.combineAsVariants(comps.map(c=>c.comp),n); cs.name=set+' / '+mode; if(n.layoutMode!=='NONE') cs.layoutPositioning='ABSOLUTE'; cs.layoutMode='NONE'; cs.clipsContent=false; cs.fills=[]; cs.strokes=[{type:'SOLID',color:{r:.592,g:.278,b:1}}]; cs.strokeWeight=1; cs.dashPattern=[4,4]; cs.cornerRadius=0;
        const na=pos(n); const minX=Math.min(...comps.map(c=>c.a.x)), minY=Math.min(...comps.map(c=>c.a.y)), maxX=Math.max(...comps.map(c=>c.a.x+c.w)), maxY=Math.max(...comps.map(c=>c.a.y+c.h)); const pad=8;
        cs.x=minX-na.x-pad; cs.y=minY-na.y-pad; cs.resizeWithoutConstraints(maxX-minX+pad*2,maxY-minY+pad*2);
        for(const c of comps){ c.comp.x=c.a.x-minX+pad; c.comp.y=c.a.y-minY+pad }
        stat.sets++ }catch(e){ stat.errors.push('set '+set+': '+e.message) } }
  }
  n.name=sec+' / '+label+' / '+mode; n.clipsContent=false; fin.appendChild(n); n.x=x; n.y=ROW_Y; x+=n.width+120;
}
stat.errors=stat.errors.slice(0,8); return stat;
