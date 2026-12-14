// v3 link pass. Every part used inside another part or an example screen ("§n|Set|Variant|Mode", "§e|Name|Mode")
// is replaced by an instance of the real component, with the captured words, icons and pictures as overrides.
// If the instance would not look like the captured layers (its text lands somewhere else), the layers stay.
// IDS = [boardId, ...]
const FINAL='735:112575'; const fin=await figma.getNodeByIdAsync(FINAL); await figma.setCurrentPageAsync(fin);
const stat={placed:0,rejected:{},missing:{},errors:[]};
const idx={};
for(const c of fin.findAllWithCriteria({types:['COMPONENT_SET','COMPONENT']})){ if(c.type==='COMPONENT'&&c.parent.type==='COMPONENT_SET') continue; if(/^(Icon|Logo|Telltale) \//.test(c.name)) continue;
  let top=c; while(top.parent.type!=='PAGE') top=top.parent; if(!/ NEW$/.test(top.name)) continue; idx[c.name.replace(/^(App|Web|In-Car|Foundations) \/ /,'')]=c }
const keys=Object.keys(idx);
const find=(set,mode)=>{ const want=set+' / '+mode; if(idx[want]) return [idx[want]]; return keys.filter(k=>k.endsWith(' / '+want)).map(k=>idx[k]) };
const fonts=new Set(); const loadT=async t=>{ for(const s of t.getStyledTextSegments(['fontName'])){ const k=JSON.stringify(s.fontName); if(!fonts.has(k)){ try{ await figma.loadFontAsync(s.fontName) }catch(e){} fonts.add(k) } } };
const texts=q=>q.findAllWithCriteria({types:['TEXT']}).filter(t=>t.visible);
const insts=q=>q.findAllWithCriteria({types:['INSTANCE']});
const pics=q=>q.findAll(k=>k.type!=='INSTANCE'&&'fills' in k&&k.fills!==figma.mixed&&k.fills.some(f=>f.type==='IMAGE'));
const P=t=>{ const b=t.absoluteBoundingBox; return b?[b.x,b.y]:[0,0] };
const auto=f=>'layoutMode' in f&&f.layoutMode!=='NONE';
async function place(node,comp){
  const tn=texts(node), tpos=tn.map(P), b0=node.absoluteBoundingBox;
  const inst=comp.createInstance(); const p=node.parent; p.insertChild(p.children.indexOf(node),inst);
  if(!auto(p)||node.layoutPositioning==='ABSOLUTE'){ if(auto(p)) inst.layoutPositioning='ABSOLUTE'; inst.x=node.x; inst.y=node.y } else { try{ inst.layoutGrow=node.layoutGrow; inst.layoutAlign=node.layoutAlign }catch(e){} }
  // nested parts first: the same component in the same place may be another variant
  const an=insts(node), ai=insts(inst); if(an.length===ai.length){ for(let i=0;i<an.length;i++){ try{ const ma=await an[i].getMainComponentAsync(), mb=await ai[i].getMainComponentAsync(); if(ma&&mb&&ma.id!==mb.id) ai[i].swapComponent(ma); if(ai[i].visible!==an[i].visible) ai[i].visible=an[i].visible }catch(e){} } }
  const ti=texts(inst); if(ti.length===tn.length){ for(let i=0;i<tn.length;i++){ if(ti[i].characters!==tn[i].characters){ await loadT(ti[i]); try{ ti[i].characters=tn[i].characters }catch(e){} } } }
  const pn=pics(node), pi=pics(inst); if(pn.length===pi.length){ for(let i=0;i<pn.length;i++){ try{ const ha=pn[i].fills.find(f=>f.type==='IMAGE').imageHash, hb=pi[i].fills.find(f=>f.type==='IMAGE').imageHash; if(ha!==hb) pi[i].fills=pn[i].fills }catch(e){} } }
  if(Math.abs(inst.width-node.width)>.6){ try{ inst.resize(node.width,inst.height) }catch(e){} }
  if(Math.abs(inst.height-node.height)>.6){ try{ inst.resize(inst.width,node.height) }catch(e){} }
  // does it still look like what was captured?
  let ok=ti.length===tn.length; if(ok){ const t2=texts(inst); for(let i=0;i<tn.length&&ok;i++){ const q=P(t2[i]); if(Math.abs(q[0]-tpos[i][0])>6||Math.abs(q[1]-tpos[i][1])>6) ok=false } }
  const b1=inst.absoluteBoundingBox; if(ok&&b0&&b1&&(Math.abs(b0.width-b1.width)>2||Math.abs(b0.height-b1.height)>2)) ok=false;
  if(!ok){ inst.remove(); return false }
  inst.name=comp.parent&&comp.parent.type==='COMPONENT_SET'?comp.parent.name:comp.name; node.remove(); return true;
}
const depth=q=>{ let d=0; for(let p=q.parent;p;p=p.parent) d++; return d };
for(const id of IDS){ const n=await figma.getNodeByIdAsync(id); if(!n) continue;
  for(const t of n.findAllWithCriteria({types:['TEXT']})) await loadT(t);
  for(const kind of ['§n|','§e|']){
    const inInst=q=>{ for(let p=q.parent;p&&p!==n.parent;p=p.parent){ if(p.type==='INSTANCE') return true } return false };
    const mark=q=>{ if(/:margin$/.test(q.name)) return null; const m=q.name.match(/^(?:[^§]{0,40} - )?(§[ne]\|.*)$/); return m?m[1]:null };
    const list=n.findAll(q=>{ const m=mark(q); return m&&m.startsWith(kind)&&q.type!=='INSTANCE'&&!inInst(q) }).sort((a,b)=>depth(b)-depth(a));
    for(const node of list){ if(node.removed) continue; const parts=mark(node).split('|'); const set=parts[1], variant=kind==='§n|'?parts[2]:'', mode=parts[kind==='§n|'?3:2]||'Light'; const label=set+(variant?' | '+variant:'')+' | '+mode;
      try{
        const cands=find(set,mode); let comps=[];
        for(const c of cands){ if(c.type==='COMPONENT') comps.push(c); else if(variant){ const v=c.children.find(k=>k.name===variant)||c.children.find(k=>k.name===variant+' '+(mode==='Light'?'Light':'Dark')); if(v) comps.push(v) } else comps.push(...c.children.filter(k=>k.type==='COMPONENT')) }
        comps=comps.filter(c=>{ for(let q=node.parent;q;q=q.parent){ if(q===c||q===c.parent) return false } return true });
        if(!comps.length){ stat.missing[label]=(stat.missing[label]||0)+1; node.name=node.name.replace('§','~'); continue }
        const nt=texts(node).length; comps=comps.map(c=>[c,(texts(c).length===nt?0:1e4)+Math.abs(c.width-node.width)+Math.abs(c.height-node.height)]).sort((a,b)=>a[1]-b[1]).map(c=>c[0]);
        let done=false; for(const c of comps.slice(0,3)){ if(await place(node,c)){ done=true; stat.placed++; break } }
        if(!done){ stat.rejected[label]=(stat.rejected[label]||0)+1; node.name=node.name.replace('§','~') }
      }catch(e){ stat.errors.push(label+': '+e.message); try{ node.name=node.name.replace('§','~') }catch(e2){} } } } }
stat.errors=stat.errors.slice(0,6); return stat;
