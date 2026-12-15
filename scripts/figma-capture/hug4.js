// v4 hug pass. Every frame in the design system boards hugs what is in it, on both axes.
// Kept fixed, on purpose: a component's own designed size (a 390 button, an input, a device screen), a table cell
// (so columns line up), a box whose content is spread or fills it, a picture crop. IDS = board ids.
const FINAL='735:112575'; const fin=await figma.getNodeByIdAsync(FINAL); await figma.setCurrentPageAsync(fin);
const stat={boards:0,frames:0,hugW:0,hugH:0,fit:0,already:0,keep:{},reanchored:0,errors:[]};
const auto=f=>'layoutMode' in f&&f.layoutMode!=='NONE';
const vis=p=>p&&p.visible!==false&&(p.opacity===undefined||p.opacity>0);
const hasPic=f=>'fills' in f&&f.fills!==figma.mixed&&f.fills.some(x=>x.type==='IMAGE'&&x.visible!==false);
const keep=(why)=>{ stat.keep[why]=(stat.keep[why]||0)+1 };
for(const id of IDS){ const b=await figma.getNodeByIdAsync(id); if(!b) continue; stat.boards++;
  const inComp=q=>{ for(let p=q.parent;p&&p!==b.parent;p=p.parent){ if(p.type==='COMPONENT'||p.type==='INSTANCE') return true } return false };
  const all=[b,...b.findAll(q=>q.type==='FRAME')]; const depth=q=>{ let d=0; for(let p=q.parent;p;p=p.parent) d++; return d };
  all.sort((x,y)=>depth(y)-depth(x));
  // table cells: rows of one parent with the same number of cells keep their cell widths, so columns line up
  const cells=new Set(); for(const P of all){ if(!auto(P)||P.layoutMode!=='VERTICAL') continue; const rows=P.children.filter(c=>c.type==='FRAME'&&c.layoutMode==='HORIZONTAL'&&c.children.length>=2); if(rows.length<2) continue; const n0=rows[0].children.length; if(rows.every(r=>r.children.length===n0)){ for(const r of rows) for(const c of r.children) cells.add(c.id) } }
  for(const F of all){ if(F.removed||/^Slot\|?/.test(F.name)) continue; stat.frames++; const inside=F!==b&&inComp(F);
    try{
    if(auto(F)&&F.layoutMode!=='GRID'){
      const kids=F.children.filter(c=>c.visible&&c.layoutPositioning!=='ABSOLUTE'); if(!kids.length){ keep('empty'); continue }
      const H=F.layoutMode==='HORIZONTAL'; const gap=typeof F.itemSpacing==='number'?F.itemSpacing:0; const wrapOn=F.layoutWrap==='WRAP';
      const needW=F.paddingLeft+F.paddingRight+(H?kids.reduce((a,c)=>a+c.width,0)+gap*(kids.length-1):Math.max(...kids.map(c=>c.width)));
      const needH=F.paddingTop+F.paddingBottom+(H?Math.max(...kids.map(c=>c.height)):kids.reduce((a,c)=>a+c.height,0)+gap*(kids.length-1));
      for(const ax of ['H','V']){ const prop=ax==='H'?'layoutSizingHorizontal':'layoutSizingVertical'; if(F[prop]!=='FIXED'){ stat.already++; continue }
        const size=ax==='H'?F.width:F.height, need=ax==='H'?needW:needH; const primary=(ax==='H')===H; const spread=primary&&F.primaryAxisAlignItems==='SPACE_BETWEEN'&&kids.length>1;
        const fill=kids.some(c=>(ax==='H'?c.layoutSizingHorizontal:c.layoutSizingVertical)==='FILL');
        if(wrapOn){ keep('wraps'); continue } if(fill){ keep('a child fills it'); continue }
        const exact=Math.abs(need-size)<=1, over=need>size+1;
        if(exact||(over&&!F.clipsContent)){ F[prop]='HUG'; ax==='H'?stat.hugW++:stat.hugH++; continue }
        if(over){ keep('clipped crop'); continue }
        // slack: the box is larger than its content
        if(inside||F.type==='COMPONENT'){ keep('designed size of a component'); continue }
        if(ax==='H'&&cells.has(F.id)){ keep('table cell'); continue }
        if(spread){ keep('content spread'); continue }
        if(hasPic(F)){ keep('picture'); continue }
        F[prop]='HUG'; ax==='H'?stat.hugW++:stat.hugH++ }
    } else if(!auto(F)){
      if(inside||F.type==='COMPONENT'){ keep('designed size of a component'); continue } if(hasPic(F)){ keep('picture'); continue }
      const kids=F.children.filter(c=>c.visible); if(!kids.length){ keep('empty'); continue }
      const minX=Math.min(...kids.map(c=>c.x)), minY=Math.min(...kids.map(c=>c.y)), maxX=Math.max(...kids.map(c=>c.x+c.width)), maxY=Math.max(...kids.map(c=>c.y+c.height));
      const w=Math.max(1,maxX+Math.max(0,minX)), h=Math.max(1,maxY+Math.max(0,minY)); if(Math.abs(w-F.width)>1||Math.abs(h-F.height)>1){ F.resizeWithoutConstraints(w,h); stat.fit++ } else stat.already++
    } }catch(e){ stat.errors.push(F.name.slice(0,20)+': '+e.message) } }
  // the component sets sit over their slots: follow the slots to where they are now
  for(const set of b.findAllWithCriteria({types:['COMPONENT_SET']})){ const slots={}; for(const s of b.findAll(q=>q.name.startsWith('Slot|'+set.name+'|'))) slots[s.name.split('|')[2]]=s; const vs=set.children.filter(c=>slots[c.name]); if(!vs.length) continue;
    const A=q=>({x:q.absoluteTransform[0][2],y:q.absoluteTransform[1][2]}); const pts=vs.map(v=>({v,a:A(slots[v.name]),w:v.width,h:v.height})); const bb=A(b), pad=8;
    const minX=Math.min(...pts.map(p=>p.a.x)), minY=Math.min(...pts.map(p=>p.a.y)), maxX=Math.max(...pts.map(p=>p.a.x+p.w)), maxY=Math.max(...pts.map(p=>p.a.y+p.h));
    const par=A(set.parent); set.x=minX-par.x-pad; set.y=minY-par.y-pad; set.resizeWithoutConstraints(maxX-minX+pad*2,maxY-minY+pad*2); for(const p of pts){ p.v.x=p.a.x-minX+pad; p.v.y=p.a.y-minY+pad } stat.reanchored++ }
}
stat.errors=stat.errors.slice(0,6); return stat;
