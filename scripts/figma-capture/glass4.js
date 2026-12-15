// v4. The iOS glass layer, identical to Apple's kit (iOS 27, "Liquid Glass - Regular - Small", Active, not Prominent):
// two layers, "Fill + Shadow" and "Glass Effect". Light for the Light set, Dark for Dark and Glass.
const FINAL='735:112575'; const fin=await figma.getNodeByIdAsync(FINAL); await figma.setCurrentPageAsync(fin);
const C=a=>({r:a[0]/255,g:a[1]/255,b:a[2]/255}); const CA=a=>({r:a[0]/255,g:a[1]/255,b:a[2]/255,a:a[3]});
const sh=(t,r,c,off,sp,bm)=>({type:t,radius:r,color:CA(c),offset:{x:off[0],y:off[1]},spread:sp,blendMode:bm,visible:true,...(t==='DROP_SHADOW'?{showShadowBehindNode:false}:{})});
const GLASS={type:'GLASS',radius:6,refraction:.7,depth:30,lightAngle:0,lightIntensity:.25,dispersion:.2,splay:.2,visible:true};
const SPEC={light:{fills:[{type:'SOLID',color:C([0,0,0]),opacity:.25},{type:'SOLID',color:C([255,255,255]),opacity:.25},{type:'SOLID',color:C([68,68,68]),opacity:.6,blendMode:'LINEAR_DODGE'},{type:'SOLID',color:C([248,248,248]),opacity:.2,blendMode:'LUMINOSITY'}],
    fx:[sh('DROP_SHADOW',15,[0,0,0,.02],[0,8],0,'NORMAL'),sh('DROP_SHADOW',0,[232,232,232,1],[0,0],.5,'LINEAR_BURN'),sh('DROP_SHADOW',0,[208,208,208,1],[-1.25,0],-.75,'LINEAR_BURN'),sh('DROP_SHADOW',0,[208,208,208,1],[1.25,0],-.75,'LINEAR_BURN')],
    gx:[sh('INNER_SHADOW',30,[230,230,230,1],[0,40],-40,'LINEAR_BURN'),sh('INNER_SHADOW',10,[40,40,40,1],[0,-40],-40,'LINEAR_DODGE'),sh('INNER_SHADOW',10,[40,40,40,1],[0,40],-40,'LINEAR_DODGE')]},
  dark:{fills:[{type:'SOLID',color:C([153,153,153]),opacity:.17,blendMode:'LUMINOSITY'}],
    fx:[sh('DROP_SHADOW',15,[0,0,0,.04],[0,8],0,'NORMAL'),sh('DROP_SHADOW',0,[166,166,166,1],[0,0],.5,'LINEAR_BURN'),sh('DROP_SHADOW',0,[166,166,166,1],[-1.25,0],-.75,'LINEAR_BURN'),sh('DROP_SHADOW',0,[166,166,166,1],[1.25,0],-.75,'LINEAR_BURN')],
    gx:[sh('INNER_SHADOW',30,[230,230,230,1],[0,40],-40,'LINEAR_BURN'),sh('INNER_SHADOW',10,[26,26,26,1],[0,-40],-40,'LINEAR_DODGE'),sh('INNER_SHADOW',10,[26,26,26,1],[0,40],-40,'LINEAR_DODGE')]}};
const out={sets:0,comps:0,glass:0,fallback:0,errors:[]};
for(const set of fin.findAllWithCriteria({types:['COMPONENT_SET']})){ const m=set.name.match(/iOS Glass \/ (Light|Dark|Glass)$/); if(!m) continue; out.sets++; const sp=SPEC[m[1]==='Light'?'light':'dark'];
  for(const c of set.children){ try{ for(const k of [...c.children]) k.remove(); c.layoutMode='NONE'; c.fills=[]; c.strokes=[]; c.effects=[]; c.clipsContent=false; c.cornerRadius=1000;
      const mk=(name)=>{ const f=figma.createFrame(); f.name=name; f.resize(c.width,c.height); f.cornerRadius=1000; f.fills=[]; f.clipsContent=false; c.appendChild(f); f.x=0; f.y=0; f.constraints={horizontal:'STRETCH',vertical:'STRETCH'}; return f };
      const a=mk('Fill + Shadow'); a.fills=sp.fills; a.effects=sp.fx;
      const g=mk('Glass Effect'); try{ g.effects=[GLASS,...sp.gx]; out.glass++ }catch(e){ g.effects=[{type:'BACKGROUND_BLUR',radius:12,visible:true},...sp.gx]; out.fallback++; if(out.errors.length<2) out.errors.push('glass: '+e.message) }
      out.comps++ }catch(e){ out.errors.push(c.name+': '+e.message) } } }
return out;
