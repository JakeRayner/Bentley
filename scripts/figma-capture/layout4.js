// v3 layout. Replaces the old captured boards with the new ones and lays the page out again, in the site's menu order.
// ORDER = ['Sec|Grp|Label', ...] in menu order.
const FINAL='735:112575'; const fin=await figma.getNodeByIdAsync(FINAL); await figma.setCurrentPageAsync(fin);
await figma.loadFontAsync({family:'Bentley',style:'Light'}); await figma.loadFontAsync({family:'Bentley',style:'Regular'});
const KEEP={'37:2':'Icon Library','237:72363':'Logos'}; const out={removedBoards:0,removedTexts:0,placed:0,unplaced:[]};
for(const c of [...fin.children]){ if(c.type==='TEXT'&&/^(Title|Label)/.test(c.name)){ c.remove(); out.removedTexts++ } else if(REPLACE&&c.type==='FRAME'&&!KEEP[c.id]&&!/ NEW$/.test(c.name)&&c.name!=='zz scripts'){ c.remove(); out.removedBoards++ } }
const ink={type:'SOLID',color:{r:4/255,g:4/255,b:4/255}};
const mk=(txt,size,style,x,y,name,upper)=>{ const t=figma.createText(); t.fontName={family:'Bentley',style}; t.fontSize=size; t.characters=txt; t.fills=[ink]; if(upper){ t.textCase='UPPER'; t.letterSpacing={unit:'PERCENT',value:12} } t.name=name; fin.appendChild(t); t.x=x; t.y=y; return t };
const boards={}; const ex=[];
for(const c of fin.children){ if(c.type!=='FRAME'||KEEP[c.id]||c.name==='zz scripts') continue; c.name=c.name.replace(/ NEW$/,''); const p=c.name.split(' / ');
  if(p[0]==='Examples'){ ex.push(c); continue }
  const mode=p.pop(); const sec=p.shift(); const grp=sec==='Vehicle Components'?p.shift():''; const key=sec+'|'+grp+'|'+p.join(' / '); (boards[key]=boards[key]||{})[mode]=c }
const SECS=[['Foundations','','Foundations'],['Components','','Components'],['Vehicle Components','In-Car','Vehicle Components, In-Car'],['Vehicle Components','App','Vehicle Components, App'],['Brand Components','','Brand Components']];
let y=0; const GAPM=80, GAPP=320;
for(const [sec,grp,title] of SECS){
  const keys=ORDER.filter(k=>k.startsWith(sec+'|'+grp+'|')); if(!keys.length) continue;
  mk(title,240,'Light',0,y,'Title, section, '+title); let x=0, maxH=0;
  const put=(label,list)=>{ mk(label,96,'Light',x,y+480,'Title, page, '+label); for(const [mode,b] of list){ if(mode) mk(mode,14,'Regular',x,y+656,'Label, '+label+', '+mode,true); b.x=x; b.y=y+696; x+=b.width+GAPM; maxH=Math.max(maxH,b.height); out.placed++ } x+=GAPP-GAPM };
  for(const k of keys){ const set=boards[k]; const label=k.split('|')[2]; if(!set){ out.unplaced.push(k); continue } put(label,['Light','Dark','Glass'].filter(m=>set[m]).map(m=>[m,set[m]]));
    if(sec==='Foundations'&&label==='Motion'){ for(const id of Object.keys(KEEP)){ const b=await figma.getNodeByIdAsync(id); if(b) put(KEEP[id],[['',b]]) } } }
  y+=696+maxH+800;
}
// examples: Car by mode (one row each), App on one row, Website on one row
if(ex.length){ mk('Examples, built from the components',240,'Light',0,y,'Title, example section'); let ry=y+480;
  const row=(title,list,x0)=>{ let x=x0; mk(title,96,'Light',x,ry,'Title, example, '+title); let maxH=0; for(const b of list){ const p=b.name.split(' / '); mk(p[2]||p[1],14,'Regular',x,ry+176,'Label, example, '+b.name,true); b.x=x; b.y=ry+216; x+=b.width+GAPM; maxH=Math.max(maxH,b.height); out.placed++ } return [x,maxH] };
  const of=(kind,mode)=>ex.filter(b=>{ const p=b.name.split(' / '); return p[1]===kind&&(!mode||p[p.length-1]===mode) });
  for(const m of ['Dark','Glass','Light']){ const l=of('Car',m); if(l.length){ const [,h]=row('Car, '+m,l,0); ry+=216+h+400 } }
  let x=0, mh=0; for(const m of ['Light','Dark','Glass']){ const l=of('App',m); if(l.length){ const [nx,h]=row('App, '+m,l,x); x=nx+GAPP; mh=Math.max(mh,h) } } if(mh) ry+=216+mh+400;
  const w=of('Website'); if(w.length) row('Website, each slice picks Light, Dark or Glass',w,0);
}
return out;
