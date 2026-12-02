// =====================================================================
//  INTERFAZ: HUD, MENÚ, PAUSA, MAPAS
// =====================================================================
function showScreen(id){const el=$(id);el.style.display=id==='menu'?'grid':'flex';if(id==='dead'){mode='dead';}}
function hideScreen(id){$(id).style.display='none';}
let msgTimer=null;function showMsg(h,d){const el=$('msg');el.innerHTML=h;el.style.opacity=1;clearTimeout(msgTimer);msgTimer=setTimeout(()=>el.style.opacity=0,d*1000);}
function toast(t,c){const box=$('toasts');const el=document.createElement('div');el.className='toast '+(c||'');el.textContent=t;box.appendChild(el);while(box.children.length>6)box.firstChild.remove();setTimeout(()=>{el.style.opacity=0;setTimeout(()=>el.remove(),500);},2600);}
let lvlTimer=null;function showLevelUp(l,n){const el=$('lvl');el.querySelector('h2').textContent='¡NIVEL '+l+'!';el.querySelector('p').textContent='+'+n+' punto'+(n>1?'s':'')+' de habilidad · Vida y maná recargados · Abre la pausa (⏸) para mejorar';el.classList.add('on');clearTimeout(lvlTimer);lvlTimer=setTimeout(()=>el.classList.remove('on'),3200);}
// ---------- números flotantes ----------
const dmgs=[];const _p=new THREE.Vector3();
function dmgNum(x,y,z,v,cls,color){const el=document.createElement('div');el.className='dmg '+(cls||'');el.textContent=v;if(color)el.style.color=color;$('world').appendChild(el);dmgs.push({el,x,y,z,t:0,vx:rr(-.4,.4)});if(dmgs.length>40){const o=dmgs.shift();o.el.remove();}}
function updDmg(dt){for(let i=dmgs.length-1;i>=0;i--){const d=dmgs[i];d.t+=dt;_p.set(d.x+d.vx*d.t,d.y+d.t*1.4,d.z).project(camera);
  if(d.t>1||_p.z>1){d.el.remove();dmgs.splice(i,1);continue;}d.el.style.left=((_p.x*.5+.5)*innerWidth)+'px';d.el.style.top=((-_p.y*.5+.5)*innerHeight)+'px';d.el.style.opacity=Math.min(1,(1-d.t)*2.5);d.el.style.transform='translate(-50%,-50%) scale('+(1+Math.max(0,.25-d.t)*2)+')';}}
// ---------- barras de enemigos ----------
const ebars=[];
function initEbars(){for(let i=0;i<8;i++){const el=document.createElement('div');el.className='ebar';el.innerHTML='<b></b><div><span></span></div>';$('world').appendChild(el);ebars.push({el,b:el.querySelector('b'),s:el.querySelector('span'),key:''});}}
function updEbars(){
  const list=[];for(const e of ENEMIES){if(e.T.boss||e.state==='dead'||e.state==='gone'||e.state==='freed'||e.d>30)continue;if(e.barT>0||(e.d<14&&!e.T.animal&&e.state!=='idle'))list.push(e);}
  for(const d of dummies)if(!d.dead&&d.barT>0)list.push(d);
  list.sort((a,b)=>(a.d||0)-(b.d||0));
  for(let i=0;i<ebars.length;i++){const B=ebars[i],e=list[i];if(!e){B.el.style.display='none';continue;}
    const isE=!!e.R;_p.set(e.x,(e.y)+(isE?e.R.hb:2.4)+.3,e.z).project(camera);if(_p.z>1||Math.abs(_p.x)>1.1||Math.abs(_p.y)>1.1){B.el.style.display='none';continue;}
    B.el.style.display='block';B.el.style.left=((_p.x*.5+.5)*innerWidth)+'px';B.el.style.top=((-_p.y*.5+.5)*innerHeight)+'px';
    const pl=PROG[P.cls].lvl,diff=(e.lvl||1)-pl,cls=diff>=3?'hi':diff<=-3?'lo':'';
    const key=(isE?e.name:'Muñeco')+'|'+e.lvl+'|'+cls;if(B.key!==key){B.key=key;B.b.innerHTML=(isE?e.name:'Muñeco')+' <i class="'+cls+'">Nv '+(e.lvl||1)+'</i>';}
    B.s.style.width=Math.max(0,(isE?e.hp/e.maxHp:e.hp/e.max)*100)+'%';}
}
// ---------- HUD ----------
const hudCache={};
function setT(id,v){if(hudCache[id]!==v){hudCache[id]=v;$(id).textContent=v;}}
function setW(el,key,v){if(hudCache[key]!==v){hudCache[key]=v;el.style.width=v;}}
function updHUD(){
  const S=P.stats,pr=PROG[P.cls];
  setW($('hpB').firstChild,'hpw',(P.hp/S.maxHp*100).toFixed(1)+'%');setT2('hpB',Math.ceil(P.hp)+' / '+S.maxHp);
  setW($('mpB').firstChild,'mpw',(P.mana/S.maxMana*100).toFixed(1)+'%');setT2('mpB',Math.floor(P.mana)+' / '+S.maxMana);
  setW($('stB').firstChild,'stw',(P.st/S.maxSt*100).toFixed(1)+'%');setT2('stB',Math.floor(P.st)+' / '+S.maxSt);
  setW($('xpB').firstChild,'xpw',(pr.xp/xpNeed(pr.lvl)*100).toFixed(1)+'%');
  setT('hLvl','NV '+pr.lvl);setT('cPot','🧪 '+INV.pocion);setT('cArr','🏹 '+P.arrows+'/'+heroStats('arquera').cap);setT('cGold','🪙 '+INV.oro);setT('potN',''+INV.pocion);
  $('cArr').style.display=P.cls==='arquera'?'':'none';
  const cd=P.mana<S.specCost?100-(P.mana/S.specCost*100):0;const k='sc'+Math.round(cd);if(hudCache.sc!==k){hudCache.sc=k;$('specCd').style.setProperty('--p',cd+'%');$('bSpec').classList.toggle('off',cd>0);}
  $('lowhp').style.opacity=P.alive&&P.hp/S.maxHp<.3?.9:0;
  const act=nearAct&&P.alive?nearAct.ic+nearAct.label+nearAct.hint:'';if(hudCache.act!==act){hudCache.act=act;if(act)$('bAct').innerHTML='<span>'+nearAct.ic+'</span>'+nearAct.label;if(touchUI())$('bAct').style.display=act?'flex':'none';else{$('bAct').style.display='none';$('actHint').style.display=act?'block':'none';if(act)$('actHint').innerHTML='<kbd>'+bLab('usar')+'</kbd> '+nearAct.hint;}}
  const sks=SKILLS[P.cls],w=PROG[P.cls].w;for(let i=0;i<5;i++){const sk=sks[i],on=skillOn(P.cls,i),cd=P.cd[i]>0?P.cd[i]/sk.cd*100:0,cost=skillCost(sk),k='k'+P.cls+on+Math.round(cd/4)+(P.mana<cost);if(hudCache['sk'+i]!==k){hudCache['sk'+i]=k;const b=$('bSk'+i);b.style.display=isTouch?'flex':'none';b.classList.toggle('lock',!on);$('sk'+i+'Ic').textContent=on?sk.ic:'🔒';$('sk'+i+'Cd').style.setProperty('--p',(on?cd:0)+'%');b.classList.toggle('off',on&&(cd>0||P.mana<cost));}}
  const bh=buffHTML();if(hudCache.bf!==bh){hudCache.bf=bh;$('buffs').innerHTML=bh;}const rk='r'+(REL.roca?1:0)+Math.ceil(Math.max(0,P.invisCd));if(hudCache.rl!==rk){hudCache.rl=rk;$('bInvis').style.display=isTouch&&REL.roca?'flex':'none';$('bInvis').classList.toggle('off',P.invisCd>0);$('invCd').style.setProperty('--p',(P.invisCd>0?P.invisCd/40*100:0)+'%');}
  const ts=P.throwSel,tn=INV[ts]||0,kt='t'+ts+tn+Math.round(Math.max(0,P.throwCd)*4);if(hudCache.th!==kt){hudCache.th=kt;$('bThrow').style.display=touchUI()?'flex':'none';$('thIc').textContent=ITEMS[ts][1];$('thN').textContent=tn;$('bThrow').classList.toggle('off',!tn||P.throwCd>0);$('bSwap').style.display=isTouch?'flex':'none';}
  if(!touchUI()){const kk='kb'+BINDV+INMODE+PADT+P.cls+w+PROG[P.cls].sk.join('')+(REL.roca?1:0);if(hudCache.kb!==kk){hudCache.kb=kk;$('skBar').innerHTML=sks.map((sk,i)=>skillOn(P.cls,i)?`<span><kbd>${bLab('sk'+i)}</kbd>${sk.ic} ${sk.n}</span>`:'').join('')+`<span><kbd>${bLab('lanzar')}</kbd>Lanzar <kbd>${bLab('cambiar')}</kbd>Cambiar</span>`+(REL.roca?`<span><kbd>${bLab('invis')}</kbd>👻 Invisible</span>`:'')+`<span><kbd>${bLab('mapa')}</kbd>🗺️ Mapa</span>`;}}
  $('cross').style.display=isRanged()&&P.alive?'block':'none';
  if(isRanged())$('cross').classList.toggle('lock',!!aimLock);
}
function setT2(id,v){if(hudCache[id+'t']!==v){hudCache[id+'t']=v;$(id).lastChild.textContent=v;}}
function setHeroHUD(){const C=CLASSES[P.cls];$('hName').textContent=C.name.toUpperCase();$('hPort').style.backgroundImage=PORTRAITS[P.cls]?'url('+PORTRAITS[P.cls]+')':'';$('specIc').textContent=C.spec.icon;$('specN').textContent=C.spec.name.split(' ')[0].toUpperCase();$('atkIc').textContent=WEAPONS[P.cls][PROG[P.cls].w].ic;for(const k in hudCache)delete hudCache[k];}
// ---------- brújula ----------
const CMARK=[['N',0,-1],['E',1,0],['S',0,1],['O',-1,0],['🏰',null,null,GATE],['🔥',null,null,FIRE],['💀',null,null,CURSED],['🏛️',null,null,RUINS]];let cmEls=[];
function initCompass(){cmEls=CMARK.map(m=>{const s=document.createElement('span');s.textContent=m[0];$('compass').appendChild(s);return s;});}
function updCompass(){CMARK.forEach((m,i)=>{let dx,dz;if(m[3]){dx=m[3].x-P.pos.x;dz=m[3].z-P.pos.z;}else{dx=m[1];dz=m[2];}const rel=wrapA(Math.atan2(dx,dz)-CAM.yaw),el=cmEls[i];if(Math.abs(rel)>PI*.55){el.style.display='none';return;}el.style.display='';el.style.left=(140-rel*(140/(PI*.55)))+'px';});}
// ---------- minimapa ----------
let mctx,mTick=0;
function updMini(){
  if((mTick++)%2)return;const c=$('mini'),g=mctx||(mctx=c.getContext('2d'));const W=c.width,cx=W/2,MR=ACC.gorra?85:55,k=W/2/MR;// radio en metros
  const th=CAM.yaw+PI,cs=Math.cos(th),sn=Math.sin(th);
  g.save();g.clearRect(0,0,W,W);g.beginPath();g.arc(cx,cx,cx-2,0,TAU);g.clip();g.fillStyle='#0d2236';g.fillRect(0,0,W,W);
  const inD=inDungeon();if(inD){g.fillStyle='#120c16';g.fillRect(0,0,W,W);}
  g.translate(cx,cx);g.rotate(th);g.scale(k,k);g.translate(-P.pos.x,-P.pos.z);g.imageSmoothingEnabled=true;if(inD){const M=dunOf(P.pos.x,P.pos.z).map;g.drawImage(M.img,M.cx-M.R,M.cz-M.R,M.R*2,M.R*2);}else g.drawImage(mapCanvas,-MAP_R,-MAP_R,MAP_R*2,MAP_R*2);g.restore();
  const pt=(x,z)=>{const dx=x-P.pos.x,dz=z-P.pos.z;return [cx+(dx*cs-dz*sn)*k,cx+(dx*sn+dz*cs)*k];};
  const inR=(a)=>Math.hypot(a[0]-cx,a[1]-cx)<cx-8;
  for(const ch of CHESTS){if(ch.open)continue;const a=pt(ch.x,ch.z);if(!inR(a))continue;g.fillStyle='#ffd040';g.strokeStyle='#000';g.lineWidth=2;g.fillRect(a[0]-5,a[1]-4,10,8);g.strokeRect(a[0]-5,a[1]-4,10,8);}
  for(const e of ENEMIES){if(e.state==='dead'||e.state==='gone'||e.state==='freed'||e.d>MR+3)continue;const a=pt(e.x,e.z);if(!inR(a))continue;g.beginPath();g.arc(a[0],a[1],e.T.boss||e.T.mini?10:e.T.poise||e.elite?7:4.5,0,TAU);g.fillStyle=e.T.animal?'#e8d080':e.state==='idle'?'#c84a3a':'#ff3020';g.fill();g.lineWidth=1.5;g.strokeStyle='#000';g.stroke();}
  g.font='22px serif';g.textAlign='center';g.textBaseline='middle';
  for(const [ic,o] of(inD?INTERACT.filter(q=>q.ic==='🌙').map(q=>['🌙',q]):[...(!(INV.llave>0||FINAL.entered)&&!BOSS.dead?[['👑',ARENA]]:[]),['🌋',VENT],['🗼',HILL],['🗝️',STAIRS],['🔥',FIRE],['🏰',GATE],['🏛️',RUINS],['🔨',TABLE],['🕳️',CAVE],['🐺',LAIRS.lobo],['🗿',LAIRS.golem],...MERCHANTS.map(q=>['🧳',q]),...GOB_CAMPS.map(q=>['👺',q])])){const a=pt(o.x,o.z),d=Math.hypot(a[0]-cx,a[1]-cx);let x=a[0],y=a[1];if(d>cx-16){x=cx+(a[0]-cx)/d*(cx-16);y=cx+(a[1]-cx)/d*(cx-16);}g.fillText(ic,x,y);}
  g.save();g.translate(cx,cx);g.rotate(P.yaw-CAM.yaw+PI);g.beginPath();g.moveTo(0,-11);g.lineTo(8,9);g.lineTo(0,4);g.lineTo(-8,9);g.closePath();g.fillStyle='#ffd27a';g.fill();g.lineWidth=2;g.strokeStyle='#000';g.stroke();g.restore();
  // la N gira con el mapa
  const nA=pt(P.pos.x,P.pos.z-100),nd=Math.hypot(nA[0]-cx,nA[1]-cx),nx=cx+(nA[0]-cx)/nd*(cx-12),ny=cx+(nA[1]-cx)/nd*(cx-12);
  const el=$('miniN'),r=c.getBoundingClientRect(),sc=r.width/W;el.style.left=(r.left+nx*sc-5)+'px';el.style.top=(r.top+ny*sc-8)+'px';el.style.right='auto';
}
// ---------- retratos 3D ----------
const PORTRAITS={},EPORTRAITS={};
function renderPortraits(){
  let r2;try{r2=new THREE.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});}catch(e){return;}
  r2.setSize(256,256,false);r2.outputEncoding=THREE.sRGBEncoding;r2.toneMapping=THREE.ACESFilmicToneMapping;r2.setClearColor(0x000000,0);
  const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xa8b0e0,0x3a2a22,1.1));const dl=new THREE.DirectionalLight(0xffd0a0,1.6);dl.position.set(2,3,4);sc.add(dl);const rim=new THREE.DirectionalLight(0xb070ff,1.4);rim.position.set(-3,2,-3);sc.add(rim);
  const cam=new THREE.PerspectiveCamera(30,1,.1,100);
  const shot=(obj,frac,yaw)=>{obj.rotation.y=yaw;obj.updateMatrixWorld(true);const b=new THREE.Box3().setFromObject(obj),s=b.getSize(new THREE.Vector3()),c=b.getCenter(new THREE.Vector3());
    const top=b.max.y,h=s.y*frac,cy=top-h/2,dist=Math.max(h,s.x*.9)/(2*Math.tan(15*PI/180))*1.08;cam.position.set(c.x+dist*.35,cy+h*.05,c.z+dist*.94);cam.lookAt(c.x,cy,c.z);r2.render(sc,cam);return r2.domElement.toDataURL('image/png');};
  CLASS_IDS.forEach(id=>{const H=HEROES[id],par=H.root.parent,pos=H.root.position.clone(),vis=H.root.visible,ry=H.root.rotation.y;sc.add(H.root);H.root.position.set(0,0,0);H.root.visible=true;
    PORTRAITS[id]=shot(H.root,.62,-.3);PORTRAITS[id+'_full']=shot(H.root,1,-.4);
    par.add(H.root);H.root.position.copy(pos);H.root.visible=vis;H.root.rotation.y=ry;});
  [...ET_IDS,...ET_IDS2,...ET_IDS3,'malvor','hechicero'].forEach(id=>{if(!ET[id])return;const Rg=ET[id].build(id==='aldeano'?'hacha':undefined);sc.add(Rg.g);EPORTRAITS[id]=shot(Rg.g,id==='malvor'||id==='hechicero'?.45:id==='dragon'?.7:id==='golem'||id==='ciervo'||id==='esqueleto'||id==='espectro'||id==='aldeano'?.8:1,-.6);sc.remove(Rg.g);Rg.g.traverse(o=>{if(o.geometry)o.geometry.dispose();});});
  r2.dispose();try{r2.forceContextLoss();}catch(e){}
}

// ---------- configuración ----------
function buildSettings(){
  const el=$('settings');
  el.innerHTML=`
  <div class="set"><div>Música<small>Melodía medieval tranquila al explorar, intensa en combate</small></div><div class="tog" id="sMus"></div></div>
  <div class="set"><div>Volumen de la música<small>Ajusta qué tan fuerte suena</small></div><input type="range" id="sVol" min="0" max="1" step="0.05"></div>
  <div class="set"><div>Sensibilidad de la cámara<small>Qué tan rápido gira al deslizar el dedo</small></div><input type="range" id="sSens" min="0.4" max="2" step="0.1"></div>
  <div class="set"><div>Invertir eje vertical<small>Deslizar hacia arriba mira hacia abajo</small></div><div class="tog" id="sInv"></div></div>
  <div class="set"><div>Tamaño de los botones<small>Ajusta los botones de ataque a tus manos</small></div><input type="range" id="sBtn" min="0.75" max="1.35" step="0.05"></div>
  <div class="set"><div>Calidad gráfica<small>Baja = más fluido · Alta = más detalle (pasto, sombras, nitidez)</small></div><div class="seg" id="sQual"><button data-q="baja">Baja</button><button data-q="media">Media</button><button data-q="alta">Alta</button></div></div>
  <div class="set"><div>Mostrar FPS<small>Cuadros por segundo, para medir el rendimiento</small></div><div class="tog" id="sFps"></div></div>
  <div class="set"><div>Borrar progreso<small>Empieza de cero: niveles, objetos y mejoras de todos los héroes</small></div><button class="go alt" id="sReset" style="width:auto;margin:0;padding:8px 14px">Borrar</button></div>`;
  const sync=()=>{$('sSens').value=SET.sens;$('sBtn').value=SET.btn;$('sInv').classList.toggle('on',SET.invY);$('sFps').classList.toggle('on',SET.fps);el.querySelectorAll('#sQual button').forEach(b=>b.classList.toggle('on',b.dataset.q===SET.quality));
    document.documentElement.style.setProperty('--bs',SET.btn);$('fps').style.display=SET.fps?'block':'none';};
  $('sSens').oninput=e=>{SET.sens=+e.target.value;saveSet();};
  $('sVol').value=MUS.vol;$('sMus').classList.toggle('on',MUS.on);$('sVol').oninput=e=>{MUS.vol=+e.target.value;musSave();musUnlock();};$('sMus').onclick=()=>{MUS.on=!MUS.on;$('sMus').classList.toggle('on',MUS.on);musSave();musUnlock();};
  $('sBtn').oninput=e=>{SET.btn=+e.target.value;saveSet();sync();};
  $('sInv').onclick=()=>{SET.invY=!SET.invY;saveSet();sync();};
  $('sFps').onclick=()=>{SET.fps=!SET.fps;saveSet();sync();};
  el.querySelectorAll('#sQual button').forEach(b=>b.onclick=()=>{SET.quality=b.dataset.q;saveSet();applyQuality();sync();});
  $('sReset').onclick=()=>{const b=$('sReset');if(!b.classList.contains('danger')){b.classList.add('danger');b.textContent='¿Seguro? Toca otra vez';setTimeout(()=>{b.classList.remove('danger');b.textContent='Borrar';},4000);return;}b.textContent='Borrando…';resetProgress();};
  sync();
}
// ---------- menú principal ----------
let menuHero='espadachin';
function buildMenu(){
  document.querySelectorAll('.mnav button[data-tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.mnav button[data-tab]').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.mpanel section').forEach(s=>s.classList.toggle('on',s.id==='tab-'+b.dataset.tab));$('mpanel').scrollTop=0;if(b.dataset.tab==='controles')$('settingsHome').appendChild($('settings'));if(b.dataset.tab==='mundo')drawBigMap();});
  $('heroCards').innerHTML=CLASS_IDS.map(id=>`<div class="hcard" data-h="${id}"><img src="${PORTRAITS[id+'_full']||''}" alt=""><b>${CLASSES[id].icon} ${CLASSES[id].name}</b><small>${CLASSES[id].role.toLowerCase()}</small><em id="lv_${id}">NV 1</em></div>`).join('');
  document.querySelectorAll('.hcard').forEach(c=>c.onclick=()=>pickHero(c.dataset.h));
  $('goBtn').onclick=startGame;
  buildWorldTab();buildBestiary();buildGuide();buildSettings();pickHero(menuHero);
}
function pickHero(id){
  menuHero=id;document.querySelectorAll('.hcard').forEach(c=>c.classList.toggle('on',c.dataset.h===id));
  CLASS_IDS.forEach(k=>{const e=$('lv_'+k);if(e)e.textContent='NV '+PROG[k].lvl;});
  const C=CLASSES[id],S=heroStats(id),pr=PROG[id];
  const bars=Object.entries(C.bars).map(([k,v])=>`<div class="stat"><span>${k}</span><div class="segs">${[1,2,3,4,5].map(i=>`<i class="${i<=v?'f':''}"></i>`).join('')}</div></div>`).join('');
  $('heroDet').innerHTML=`<div><div class="role">${C.role}</div><h3>${C.name}</h3><p>${C.desc}</p>${bars}
    <div class="sgrid" style="grid-template-columns:repeat(3,1fr);margin-top:10px"><div class="sbox">Nivel<b>${pr.lvl}</b></div><div class="sbox">Vida<b>${S.maxHp}</b></div><div class="sbox">Maná<b>${S.maxMana}</b></div><div class="sbox">Recurso<b style="font-size:14px">${C.res}</b></div><div class="sbox">Dificultad<b style="font-size:14px">${C.diff}</b></div><div class="sbox">Puntos<b>${pr.sp}</b></div></div></div>
    <div><div class="abil"><b>${C.atk.icon} Ataque · ${C.atk.name}</b>${C.atk.desc}</div>
    <div class="abil"><b>${C.spec.icon} Especial · ${C.spec.name}</b>${C.spec.desc}<br><small>Cuesta ${C.spec.cost} de maná</small></div>
    <div class="abil"><b>🛡️ Pasiva · ${C.passive.name}</b>${C.passive.desc}</div>
    <div class="abil"><b>⚠️ Debilidad</b>${C.weak}</div>
    <div class="abil"><b>${WEAPONS[id][pr.w].ic} ${WEAPONS[id][pr.w].n} · ${ARMORS[pr.a].ic} ${armorName(id,pr.a)}</b>${SKILLS[id].map((sk,i)=>skillOn(id,i)?sk.ic+' '+sk.n:'🔒 '+sk.n).join(' · ')}<br><small>Mejora el arma y aprende habilidades maestras con los buhoneros.</small></div></div>`;
  $('saveInfo').textContent=hasProgress()?'💾 Tu progreso se guarda solo y con el botón Guardar.':'';
  selectHero(id);placeMenuHero();previewAttack();
}
let PV={move:0,run:0,spd:0,atk:null,dodge:null,pos:new THREE.Vector3()};
function placeMenuHero(){const H=P.H;H.root.position.set(HERO_SPOT.x,heightAt(HERO_SPOT.x,HERO_SPOT.z),HERO_SPOT.z);H.root.rotation.y=-.5;}
function previewAttack(){const id=P.cls;if(id==='espadachin'||id==='troll')PV.atk={kind:'melee',stage:id==='troll'?2:3,t:0,dur:MELEE[id][id==='troll'?2:3].dur*1.3,from:Object.assign({},RESTS[id])};else PV.atk={kind:'spec',t:0,dur:1.1};PV.next=6;}
function updMenuHero(dt){if(!P.H)return;const H=P.H;if(PV.atk){PV.atk.t+=dt;if(PV.atk.t>=PV.atk.dur)PV.atk=null;}else{PV.next-=dt;if(PV.next<=0)previewAttack();}
  if(P.cls==='espadachin'&&PV.atk&&PV.atk.kind==='spec')H.body.rotation.y=0;animHero(H,PV,dt,false);}

// ---------- pestaña El Mundo ----------
const SLIDES=[
  {t:'El pueblo de La Paz',d:'En una isla rodeada de mar vivía un pueblo tranquilo llamado La Paz. Sus casas brillaban de noche y sus campos daban comida para todos.',svg:`<rect width="800" height="300" fill="url(#s1)"/><circle cx="640" cy="70" r="34" fill="#f4ecd2"/><path d="M0 230 Q200 190 400 220 T800 210 V300 H0Z" fill="#1f3a22"/>${[100,190,290,520,610].map((x,i)=>`<g transform="translate(${x},${200-i%2*8})"><rect x="-26" y="-30" width="52" height="40" fill="#5a3a24"/><polygon points="-34,-30 0,-62 34,-30" fill="#7a2a1a"/><rect x="-8" y="-18" width="14" height="14" fill="#ffc060"/></g>`).join('')}<g transform="translate(410,196)"><rect x="-6" y="-60" width="12" height="62" fill="#3a2a1a"/><polygon points="6,-60 50,-50 6,-40" fill="#c0301a"/></g>`,bg:['#1a2448','#5a4a7a']},
  {t:'La traición de Malvor',d:'Malvor, un poderoso hechicero, se adueñó del castillo y dejó a su siervo, el elfo Sylvaran, gobernando a sus habitantes hechizados. Después envenenó los pozos del pueblo de La Paz con magia oscura, y su ejército de monstruos tomó la isla.',svg:`<rect width="800" height="300" fill="url(#s2)"/><g fill="#120d1a"><rect x="520" y="70" width="40" height="150"/><polygon points="514,70 540,10 566,70"/><rect x="470" y="140" width="140" height="80"/><rect x="450" y="120" width="30" height="100"/><rect x="600" y="120" width="30" height="100"/></g><circle cx="540" cy="8" r="40" fill="url(#gl2)"/><circle cx="540" cy="8" r="8" fill="#e6b0ff"/><path d="M0 240 Q300 200 800 240 V300 H0Z" fill="#160f1c"/>${[0,1,2,3,4,5,6].map(i=>`<circle cx="${80+i*55}" cy="${150+Math.sin(i)*20}" r="${30+i%3*10}" fill="#6aff6a" opacity=".16"/>`).join('')}<g transform="translate(150,230)"><rect x="-26" y="-30" width="52" height="40" fill="#2a2a24"/><polygon points="-34,-30 0,-62 34,-30" fill="#2a1a1a"/></g>`,bg:['#0a0614','#3a1c3a']},
  {t:'La poción legendaria',d:'Los sabios cuentan que existe una poción capaz de curar cualquier veneno. Pero Malvor la esconde en su santuario, en lo más profundo de la mazmorra bajo el castillo.',svg:`<rect width="800" height="300" fill="url(#s3)"/><circle cx="400" cy="150" r="120" fill="url(#gl3)"/><g transform="translate(400,160)"><rect x="-14" y="-90" width="28" height="30" fill="#c8b890" rx="4"/><rect x="-18" y="-96" width="36" height="10" fill="#8a5a2a" rx="3"/><path d="M-14 -62 Q-70 -40 -60 20 Q-50 60 0 62 Q50 60 60 20 Q70 -40 14 -62Z" fill="#3aff9a" opacity=".85"/><path d="M-40 0 Q0 20 40 0 Q50 40 0 50 Q-50 40 -40 0Z" fill="#1ad07a"/><circle cx="-20" cy="-20" r="10" fill="#fff" opacity=".6"/></g>${[0,1,2,3,4,5,6,7].map(i=>`<circle cx="${400+Math.cos(i)*150}" cy="${150+Math.sin(i*1.7)*90}" r="3" fill="#ffd27a"/>`).join('')}<rect x="300" y="222" width="200" height="30" fill="#3a3040"/><rect x="280" y="250" width="240" height="50" fill="#2a2030"/>`,bg:['#0a1a14','#1a3a2a']},
  {t:'Tu misión',d:'Elige a tu héroe, recorre la isla, derrota monstruos, abre cofres y mejora tus armas con el buhonero. Solo un héroe de nivel 10 podrá romper la barrera del castillo, vencer a Sylvaran para conseguir la llave, bajar a la mazmorra y derrotar a Malvor.',svg:`<rect width="800" height="300" fill="url(#s4)"/><path d="M0 250 Q400 180 800 250 V300 H0Z" fill="#1d1628"/><path d="M400 300 Q380 240 420 200 T470 120" stroke="#8a6a4a" stroke-width="10" fill="none" stroke-dasharray="14 10"/><g fill="#120d1a"><rect x="455" y="70" width="30" height="60"/><polygon points="450,70 470,30 490,70"/></g><circle cx="470" cy="28" r="22" fill="url(#gl2)"/>${['🗡️','🏹','🔮','🧌'].map((e,i)=>`<text x="${170+i*150}" y="${i%2?235:250}" font-size="60" text-anchor="middle">${e}</text>`).join('')}`,bg:['#141030','#5a3a3a']}
];
let slideI=0;
function buildWorldTab(){
  const defs=`<defs>${SLIDES.map((s,i)=>`<linearGradient id="s${i+1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${s.bg[0]}"/><stop offset="1" stop-color="${s.bg[1]}"/></linearGradient>`).join('')}<radialGradient id="gl2"><stop offset="0" stop-color="#d27bff" stop-opacity=".9"/><stop offset="1" stop-color="#d27bff" stop-opacity="0"/></radialGradient><radialGradient id="gl3"><stop offset="0" stop-color="#7affc0" stop-opacity=".6"/><stop offset="1" stop-color="#7affc0" stop-opacity="0"/></radialGradient></defs>`;
  $('slides').innerHTML=SLIDES.map((s,i)=>`<div class="slide${i?'':' on'}"><svg viewBox="0 0 800 300">${i?'':defs}${s.svg}</svg><div class="cap"><b>${i+1}. ${s.t}</b>${s.d}</div></div>`).join('')+`<div class="snav"><button id="sPrev">◀ Anterior</button><span class="dots">${SLIDES.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</span><button id="sNext">Siguiente ▶</button></div>`;
  const go=d=>{slideI=(slideI+d+SLIDES.length)%SLIDES.length;document.querySelectorAll('.slide').forEach((s,i)=>s.classList.toggle('on',i===slideI));document.querySelectorAll('.dots i').forEach((s,i)=>s.classList.toggle('on',i===slideI));};
  $('sPrev').onclick=()=>go(-1);$('sNext').onclick=()=>go(1);
  const Z=[
    ['Campamento del Valiente','Nv 1',['#3a2a1a','#a85a2a'],'Tu refugio. Los monstruos no entran. La fogata te cura y Tobías, el buhonero, vende armas y armaduras.','—','—'],
    ['Colinas de Eldoria','Nv 1–5',['#1f3a22','#6a8a3a'],'El largo camino hacia el castillo. Cuanto más al norte, más fuertes son los monstruos.','Lobos, esbirros, jabalíes, ciervos','Madera, cuero, hierro'],
    ['Campamentos de esbirros','Nv 2–6',['#2a1a2a','#6a3a5a'],'Seis campamentos del ejército de Malvor, marcados con un tótem de calavera. Cada uno guarda un cofre.','Esbirros de Malvor','Hierro, oro, pociones'],
    ['Ruinas de Eldoria','Nv 4–6',['#3a3a3a','#8a8a7a'],'Columnas antiguas en medio de la isla, vigiladas por gólems. Hay un cofre rico junto al altar.','Gólems, esqueletos','Cristal, piedra'],
    ['Bosque Maldito','Nv 6–9',['#120a18','#3a1a4a'],'Enorme y peligroso. Muchos enemigos y élites, pero cada uno suelta un bono de maná, oro y materiales.','Esqueletos, espectros, lobos, élites','Esencia, cristal, oro'],
    ['Murallas de Malvor','Nv 8–10',['#1a1424','#5a3a5a'],'El exterior del castillo. La barrera de la puerta solo se rompe ante un héroe de nivel 10.','Gólems, esqueletos','Cristal, piedra'],
    ['Ciudadela de Malvor','Nv 10–12',['#2a1a1a','#8a4a3a'],'Una ciudad entera dentro de las murallas: casas, taberna, mercado y el palacio. Sus habitantes están hechizados. Mirella, la mercader, tiene un círculo seguro.','Aldeanos hechizados','Oro, cristal, esencia'],
    ['Salón del Trono','Jefe',['#1a0a24','#7a2a8a'],'La plaza frente al palacio. Aquí espera Malvor con sus hordas.','Malvor y sus hordas','Poción de La Paz']];
  $('zoneCards').innerHTML=Z.map(z=>`<div class="zcard"><div class="zart" style="background:linear-gradient(135deg,${z[2][0]},${z[2][1]})"><span>${z[1]}</span></div><div class="zb"><b>${z[0]}</b>${z[3]}<br><small style="color:#bfae8a">👹 ${z[4]} · 🎒 ${z[5]}</small></div></div>`).join('');
}
function drawBigMap(){
  const c=$('bigMap'),g=c.getContext('2d'),W=c.width,k=W/(MAP_R*2),pt=(x,z)=>[(x+MAP_R)*k,(z+MAP_R)*k];
  g.imageSmoothingEnabled=true;g.drawImage(mapCanvas,0,0,W,W);
  const grd=g.createRadialGradient(W/2,W/2,W*.3,W/2,W/2,W*.72);grd.addColorStop(0,'rgba(0,0,0,0)');grd.addColorStop(1,'rgba(0,0,0,.55)');g.fillStyle=grd;g.fillRect(0,0,W,W);
  g.setLineDash([6,6]);g.strokeStyle='rgba(255,220,160,.55)';g.lineWidth=2;g.beginPath();for(let z=226;z>=-112;z-=4){const p=pt(pathX(z),z);z===226?g.moveTo(p[0],p[1]):g.lineTo(p[0],p[1]);}const gp=pt(GATE.x,GATE.z);g.lineTo(gp[0],gp[1]);g.stroke();g.setLineDash([]);
  const lab=(x,z,ic,t,sub)=>{const p=pt(x,z);g.font='30px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(ic,p[0],p[1]);g.font='700 15px Cinzel, serif';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(t,p[0],p[1]+28);g.fillStyle='#ffe2a0';g.fillText(t,p[0],p[1]+28);if(sub){g.font='12px "Alegreya Sans", sans-serif';g.strokeText(sub,p[0],p[1]+45);g.fillStyle='#d8c8a0';g.fillText(sub,p[0],p[1]+45);}g.fillStyle='#fff';};
  CHESTS.forEach(ch=>{const p=pt(ch.x,ch.z);g.fillStyle=ch.open?'#666':'#ffd040';g.strokeStyle='#000';g.lineWidth=1.5;g.fillRect(p[0]-4,p[1]-3,8,6);g.strokeRect(p[0]-4,p[1]-3,8,6);});
  lab(CAMP.x,CAMP.z,'🔥','Campamento','Nv 1 · zona segura');lab(CASTLE.x,CASTLE.z,'🏰','Ciudadela de Malvor','Nv 10–12');lab(CURSED.x,CURSED.z,'💀','Bosque Maldito','Nv 6–9');lab(RUINS.x,RUINS.z,'🏛️','Ruinas','Nv 4–6');
  GOB_CAMPS.forEach(q=>lab(q.x,q.z,'👺','Esbirros',''));lab(150,140,'⛰️','Colinas de Eldoria','Nv 1–5');lab(GATE.x+60,GATE.z+70,'🛡️','Murallas','Nv 8–10');lab(LAIRS.lobo.x,LAIRS.lobo.z,'🐺','Guarida del Lobo Gigante','Jefe del bosque');lab(LAIRS.golem.x,LAIRS.golem.z,'🗿','Círculo del Gólem','Jefe del bosque');lab(CAVE.x,CAVE.z,'🕳️','Cueva del Troll','Jefe · arma legendaria');TENTS.forEach(t=>lab(t.x,t.z,'⛺','Buhonero',''));lab(TABLE.x+24,TABLE.z,'🔨','Artesanía','');lab(STAIRS.x,STAIRS.z,'🗝️','Mazmorra','Necesita la llave');
  if(mode!=='menu'){const p=pt(P.pos.x,P.pos.z);g.fillStyle='#ffd27a';g.beginPath();g.arc(p[0],p[1],6,0,TAU);g.fill();}
  g.font='700 13px Cinzel, serif';g.fillStyle='#ffd27a';g.textAlign='left';g.fillText('▪ Cofres',12,W-14);
}
// ---------- bestiario ----------
function buildBestiary(){
  const lv={salamandra:'Nv 30+',golemlava:'Nv 30+',dragonmagma:'Nv 38+',ignar:'JEFE · Nv 50+',entmaldito:'JEFE · Nv 45+',pulpo:'Tu nivel',calamar:'Nv 14+',pirana:'Tu nivel',nessa:'JEFE DEL LAGO',ptero:'Tu nivel',aguila:'Tu nivel',gargola:'Nv 22+',gduende:'GENERAL',globo:'GENERAL · Nv 40+',gesqueleto:'GENERAL · Nv 40+',ggolem:'GENERAL',vampiro:'Nv 22+',liche:'Nv 22+',zombi:'Nv 22+',hombrelobo:'Nv 22+',trollcueva:'Nv 22+',dragon:'Nv 22+',lobogigante:'JEFE · Nv 45+',golemgigante:'JEFE · Nv 45+',trollgigante:'JEFE · Nv 47+',lobo:'Nv 1–9',duende:'Nv 2–6',esqueleto:'Nv 4–10',espectro:'Nv 6–9',golem:'Nv 4–10',aldeano:'Nv 10–12',jabali:'Nv 1–6',ciervo:'Nv 1–6'};
  $('bestCards').innerHTML=[...ET_IDS,...ET_IDS2,...ET_IDS3].map(id=>{const T=ET[id];return `<div class="bcard"><img src="${EPORTRAITS[id]||''}" alt=""><div><b>${T.name}</b><span class="lv">${lv[id]} · ${T.animal?'Animal':T.mini?'⭐ Gran botín':'Ejército de Malvor'}</span><div>${T.beh}</div><div style="color:#9fd86a;margin-top:3px">💡 ${T.tip}</div><div class="dr">🎒 ${T.drops.map(d=>ITEMS[d[0]][1]+' '+ITEMS[d[0]][0]).join(' · ')}</div><small style="color:#bfae8a">📍 ${T.zone} · ✨ ${T.xp}+ XP</small></div></div>`;}).join('')+
  `<div class="bcard" style="grid-column:1/-1;border-color:#a060ff;background:rgba(50,15,70,.6)"><img src="${EPORTRAITS.malvor||''}" alt=""><div><b style="font-size:17px">Sylvaran, el elfo siervo de Malvor</b><span class="lv">JEFE · Salón del Trono de la ciudadela</span><div>Un elfo hechicero al servicio de Malvor que gobierna la ciudadela. Lanza orbes que persiguen, hace estallar fuego morado y se teletransporta. Al perder vida invoca hordas; mientras la horda viva, un escudo lo protege.</div><div style="color:#9fd86a;margin-top:3px">💡 Derrota cada horda rápido: dan muchísima experiencia, oro y pociones.</div><div class="dr">🎁 2500 XP · 1000 de oro · 🗝️ la Llave de la mazmorra</div></div></div>`+
  `<div class="bcard" style="grid-column:1/-1;border-color:#40ff80;background:rgba(10,40,20,.6)"><img src="${EPORTRAITS.hechicero||''}" alt=""><div><b style="font-size:17px">Malvor, el Hechicero Supremo</b><span class="lv">JEFE FINAL · Santuario de la mazmorra</span><div>El verdadero villano. Domina a todos los monstruos de la isla. Lanza abanicos de orbes verdes, hace llover calaveras explosivas, crea una nova a su alrededor y se teletransporta. Al 75%, 50% y 25% de vida invoca a sus siervos (zombis, hombres lobo, trolls) y se protege con un escudo. Con poca vida se vuelve furioso.</div><div style="color:#9fd86a;margin-top:3px">💡 Lleva muchas pociones (bolsa y morral de la mesa de artesanía) y la mejor armadura. Cuando lance la nova, ¡aléjate de él!</div><div class="dr">🎁 5000 XP · 2500 de oro · la Poción de La Paz</div></div></div>`+
  `<div class="bcard" style="grid-column:1/-1"><div style="font-size:42px;text-align:center">💜</div><div><b>Élites del Bosque Maldito</b>Más grandes, con un aura morada. Tienen el doble de vida y pegan más fuerte, pero sueltan un gran bono: maná, oro, esencia, cristal y a veces pociones.</div></div>`;
}
// ---------- guía de progresión ----------
function buildGuide(){
  const mats=['madera','cuero','colmillo','carne','hierro','oro','hueso','cristal','esencia','piedra','pelaje','escama'];
  const where={madera:'Talando árboles',cuero:'Lobos, jabalíes, ciervos',colmillo:'Lobos',carne:'Animales',hierro:'Esbirros, cofres',oro:'Esbirros, cofres',hueso:'Esqueletos',cristal:'Gólems, cofres del castillo',esencia:'Espectros',piedra:'Gólems',pelaje:'Hombres lobo y Lobo Gigante',escama:'Dragones de la mazmorra'};
  $('guide').innerHTML=`
  <h3 class="t">✨ Cómo ganar experiencia</h3>
  <table class="tbl"><tr><th>Acción</th><th>Experiencia</th><th>Además te da</th></tr>
  <tr><td>👹 Derrotar monstruos</td><td>14 – 250+ XP</td><td>Materiales, oro, pociones, flechas</td></tr><tr><td>💜 Élites y Bosque Maldito</td><td>x2.5 XP</td><td>Bono de maná, oro, esencia y cristal</td></tr><tr><td>🏰 Hordas de Sylvaran y Malvor</td><td>400 – 1000 XP</td><td>Mucho oro, pociones, cristal</td></tr><tr><td>⭐ Jefes del bosque</td><td>900 – 1600 XP</td><td>Gran botín y, el Troll Gigante, el arma legendaria</td></tr>
  <tr><td>🦌 Cazar animales</td><td>8 – 25 XP</td><td>Carne y cuero</td></tr>
  <tr><td>🎁 Abrir cofres</td><td>25 – 250 XP</td><td>Oro, pociones, flechas y materiales</td></tr>
  <tr><td>🌲 Talar árboles</td><td>6 XP</td><td>2–3 de madera</td></tr>
  <tr><td>🎯 Romper muñecos</td><td>3 XP</td><td>Práctica segura</td></tr></table>
  <p class="sub" style="margin-top:8px">Los enemigos lejanos tienen más nivel y dan mucha más experiencia. El nivel aparece sobre su barra de vida: <span style="color:#ff6a50">rojo</span> = peligroso, <span style="color:#9fd86a">verde</span> = fácil.</p>
  <h3 class="t">⬆️ Al subir de nivel</h3>
  <div class="grid3"><div class="card"><div class="ic">❤️</div><b>Más vida</b>+9% de vida máxima por nivel.</div><div class="card"><div class="ic">⚔️</div><b>Más daño</b>+8% de daño por nivel.</div><div class="card"><div class="ic">💧</div><b>Más maná</b>Más maná y aguante, y se recargan al subir.</div></div>
  <h3 class="t">💜 Puntos de habilidad</h3>
  <p class="sub">Cada nivel te da 1 punto. Gástalo en la pausa (⏸), pestaña Héroe. Cada mejora tiene 5 rangos.</p>
  <div class="grid3" style="grid-template-columns:1fr 1fr">${UPGRADES.map(u=>`<div class="card"><div class="ic">${u.ic}</div><b>${u.n}</b>${u.d}</div>`).join('')}</div>
  <h3 class="t">🎒 Materiales</h3>
  <div class="inv">${mats.map(m=>`<div class="slot"><span class="ic">${ITEMS[m][1]}</span>${ITEMS[m][0]}<br><small style="color:#bfae8a;font-weight:500">${where[m]}</small></div>`).join('')}</div>
  <p class="sub" style="margin-top:8px">Los materiales pagan las mejoras de los buhoneros y los objetos de la 🔨 mesa de artesanía. Los que te sobren se los puedes vender.</p>
  <h3 class="t">🧳 Los buhoneros</h3>
  <p class="sub">Tobías vende en el campamento, Mirella dentro de la ciudadela, y tres buhoneros más tienen su ⛺ tienda de campaña por el bosque (Bruno, Lía y Gael). Pagas con oro y materiales. Cada héroe tiene <b>7 armas</b> y <b>10 armaduras</b>. En la pestaña ✨ Habilidades aprendes las <b>habilidades maestras</b> (muy caras).</p>
  <table class="tbl"><tr><th>Héroe</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>⭐ Legendaria</th></tr>
  ${CLASS_IDS.map(k=>`<tr><td>${CLASSES[k].icon} ${CLASSES[k].name}</td>${[1,2,3,4,5,6].map(i=>`<td>${WEAPONS[k][i].ic} ${WEAPONS[k][i].n}</td>`).join('')}</tr>`).join('')}</table>
  <h3 class="t">🌀 Habilidades (teclas F, G, V, B, N)</h3>
  <p class="sub">Cada mejora de arma desbloquea una habilidad nueva. Las armas mejores además <b>queman 🔥</b>, <b>envenenan ☠️</b>, <b>ralentizan ❄️</b> o <b>aturden 💫</b>.</p>
  <div class="grid3" style="grid-template-columns:1fr 1fr">${CLASS_IDS.map(k=>`<div class="card"><b>${CLASSES[k].icon} ${CLASSES[k].name}</b>${SKILLS[k].map(sk=>sk.ic+' <b style="display:inline">'+sk.n+'</b>: '+sk.d).join('<br>')}</div>`).join('')}</div>
  <h3 class="t">🔨 Mesa de artesanía</h3>
  <p class="sub">Está junto a la carreta del campamento. Los accesorios sirven a todos tus héroes; los objetos se gastan.</p>
  <div class="grid3">${RECIPES.map(r=>`<div class="card"><div class="ic">${r.ic}</div><b>${r.n}</b>${r.d}<br><small style="color:#ffd27a">${Object.entries(r.cost).map(([k,v])=>ITEMS[k][1]+v).join(' ')}</small></div>`).join('')}</div>
  <h3 class="t">⭐ Jefes del bosque y armas legendarias</h3>
  <p class="sub">Cada jefe suelta una <b>reliquia</b> única: 🐺 Piel de Fenrok (inmune al fuego y al veneno), 🪨 Roca de Gorr (esquiva-teletransporte e invisibilidad, tecla T) y 🦷 Colmillo de Grumbar (agilidad). En el Bosque Maldito viven <b>Fenrok, el Lobo Gigante</b> (🐺 su guarida) y <b>Gorr, el Gólem Colosal</b> (🗿 su círculo de piedras). En la 🕳️ cueva duerme <b>Grumbar, el Troll Gigante</b>: al vencerlo, tu héroe recibe su <b>arma legendaria</b> (Espada del Sol, Ballesta del Fénix, Báculo del Vacío o Maza del Titán). Los jefes vuelven a aparecer a los 5 minutos.</p>
  <h3 class="t">🏰 La ciudadela, la llave y la mazmorra</h3>
  <p class="sub">La barrera de la puerta se rompe con un héroe de <b>nivel 10</b>. Dentro, los aldeanos hechizados atacan con antorchas, lanzas, rastrillos y hachas; al vencerlos quedan liberados. En el Salón del Trono, <b>Sylvaran</b>, el elfo siervo de Malvor, invoca 3 hordas. Al vencerlo suelta la <b>🗝️ Llave de la mazmorra</b>. Las escaleras están al este del palacio y llevan a cuevas llenas de zombis, hombres lobo, trolls y dragones. En lo más hondo, <b>Malvor</b> guarda la Poción de La Paz.</p>
  <h3 class="t">🧪 Recursos en batalla</h3>
  <div class="grid3"><div class="card"><div class="ic">❤️</div><b>Vida</b>Si llega a 0, vuelves al campamento. Las pociones curan 45%. La fogata cura poco a poco.</div><div class="card"><div class="ic">💧</div><b>Maná</b>Para las habilidades especiales y los orbes del Mago. Se recarga solo.</div><div class="card"><div class="ic">💚</div><b>Aguante</b>Para atacar y esquivar. Si se acaba, espera un momento.</div><div class="card"><div class="ic">🏹</div><b>Flechas</b>Solo la Arquera las usa. Se consiguen en cofres y esqueletos.</div><div class="card"><div class="ic">🧪</div><b>Pociones</b>Botón 🧪 o tecla R. Llevas 6 (10 con la bolsa, 15 con el morral).</div><div class="card"><div class="ic">💣</div><b>Arrojadizos</b>Cuchillos y bombas: botón 🗡️ o tecla Z; cambia con X.</div><div class="card"><div class="ic">💾</div><b>Guardar</b>Se guarda solo, y también con el botón 💾 del menú y de la pausa.</div><div class="card"><div class="ic">🔥</div><b>Fogata</b>Quédate cerca para curarte gratis.</div></div>`;
}
// ---------- pausa ----------
function openPause(){if(mode!=='play')return;mode='pause';showScreen('pause');$('p-conf').appendChild($('settings'));renderPauseHero();renderInv();input.atkHeld=false;stick=null;$('stick').style.display='none';}
function closePause(){hideScreen('pause');mode='play';}
function renderPauseHero(){
  const C=CLASSES[P.cls],pr=PROG[P.cls],S=P.stats;
  $('p-heroe').innerHTML=`<div class="herohead"><div class="port" style="background-image:url(${PORTRAITS[P.cls]||''})"><em>NV ${pr.lvl}</em></div><div><div class="role cz" style="color:#ffd27a;font-size:12px;letter-spacing:2px">${C.role}</div><div class="cz" style="font-size:24px;font-weight:900">${C.name}</div>
    <div class="bar" style="width:260px;height:9px" id="pXp"><i style="width:${pr.xp/xpNeed(pr.lvl)*100}%;background:linear-gradient(90deg,#9a6aff,#ffd27a)"></i></div><small style="color:#bfae8a">${pr.xp} / ${xpNeed(pr.lvl)} XP para el nivel ${pr.lvl+1}</small></div>
    <div style="margin-left:auto;text-align:center"><span class="sp">${pr.sp}</span><br><small style="color:#bfae8a">puntos</small></div></div>
    <div class="sgrid"><div class="sbox">Vida<b>${Math.ceil(P.hp)} / ${S.maxHp}</b></div><div class="sbox">Maná<b>${Math.floor(P.mana)} / ${S.maxMana}</b></div><div class="sbox">Aguante<b>${S.maxSt}</b></div><div class="sbox">Daño<b>${Math.round(S.dmg)}</b></div>
    <div class="sbox">Reducción de daño<b>${Math.round(S.red*100)}%</b></div><div class="sbox">Crítico<b>${Math.round(S.crit*100)}%</b></div><div class="sbox">Especial<b>${S.specCost} 💧</b></div><div class="sbox">Velocidad<b>${Math.round(S.speed*100)}%</b></div><div class="sbox">Daño crítico<b>×${S.critMul.toFixed(1)}</b></div><div class="sbox">Cerca / lejos<b>${Math.round(S.melee*100)}% / ${Math.round(S.ranged*100)}%</b></div><div class="sbox">Regeneración<b>${S.hpRegen.toFixed(1)} ❤️/s</b></div><div class="sbox">Maná/s<b>${S.regen.toFixed(1)} 💧</b></div></div>
    <h3 class="t">Equipo</h3>
    <div class="sgrid" style="grid-template-columns:1fr 1fr"><div class="sbox">Arma<b style="font-size:15px">${WEAPONS[P.cls][pr.w].ic} ${WEAPONS[P.cls][pr.w].n}</b></div><div class="sbox">Armadura<b style="font-size:15px">${ARMORS[pr.a].ic} ${armorName(P.cls,pr.a)}</b></div></div>
    <h3 class="t">Habilidades</h3><div class="ups">${SKILLS[P.cls].map((sk,i)=>{const on=skillOn(P.cls,i);return `<div class="up ${on?'':'lk'}"><span class="ic">${on?sk.ic:'🔒'}</span><div><b>${sk.n} <small style="color:#9ac8ff">· ${skillCost(sk)} 💧 · ${bLab('sk'+i,P.cls)}</small></b>${sk.d}${on?'':'<br><small style="color:#ffb070">'+(i<3?'Se desbloquea con: '+WEAPONS[P.cls][i+1].n:'Habilidad maestra: apréndela con un buhonero ('+sk.price.oro+' de oro)')+'</small>'}</div></div>`;}).join('')}</div>
    <h3 class="t">Reliquias de los jefes</h3><div class="ups">${Object.keys(RELICS).map(k=>{const R=RELICS[k];return `<div class="up ${REL[k]?'':'lk'}"><span class="ic">${REL[k]?R.ic:'❔'}</span><div><b>${R.n}</b>${REL[k]?R.d:'La suelta '+({lobo:'Fenrok, el Lobo Gigante',golem:'Gorr, el Gólem Colosal',troll:'Grumbar, el Troll Gigante'}[R.from])+'.'}</div></div>`;}).join('')}</div>
    <h3 class="t">Accesorios</h3><p class="sub">${RECIPES.filter(r=>r.g==='acc'&&ACC[r.k]).map(r=>r.ic+' '+r.n).join(' · ')||'Ninguno todavía. Créalos en la 🔨 mesa de artesanía del campamento.'}</p>
    <h3 class="t">Atributos <small style="font-size:12px;color:#bfae8a">· ganas 2 puntos por nivel</small></h3>
    <div class="ups">${UPGRADES.map(u=>{const r=pr.up[u.k];return `<div class="up"><span class="ic">${u.ic}</span><div><b>${u.n}</b>${u.d}<div class="pips"><small style="color:#ffd27a">${r} / ${MAXUP}</small> ${[0,1,2,3,4].map(i=>`<i class="${i<Math.ceil(r/10)?'f':''}"></i>`).join('')}</div></div><button data-u="${u.k}" ${pr.sp>0&&r<MAXUP?'':'disabled'}>+</button></div>`;}).join('')}</div>
    <p class="sub" style="margin-top:12px">${C.spec.icon} <b>${C.spec.name}</b>: ${C.spec.desc} · 🛡️ <b>${C.passive.name}</b>: ${C.passive.desc}</p>`;
  $('p-heroe').querySelectorAll('.up button').forEach(b=>b.onclick=()=>{const pr=PROG[P.cls];if(pr.sp<=0||pr.up[b.dataset.u]>=MAXUP)return;pr.sp--;pr.up[b.dataset.u]++;refreshStats();saveSoon();if(b.dataset.u==='vitalidad')P.hp=Math.min(P.stats.maxHp,P.hp+22);if(b.dataset.u==='mana')P.mana=Math.min(P.stats.maxMana,P.mana+12);renderPauseHero();});
}
function renderInv(){
  const keys=['pocion','oro','pergamino','cuchillos','bomba','madera','cuero','colmillo','carne','hierro','hueso','cristal','esencia','piedra','pelaje','escama','perla','llave'];
  $('p-inv').innerHTML=`<div class="inv">${keys.map(k=>`<div class="slot ${INV[k]?'':'empty'}"><em>${INV[k]||0}</em><span class="ic">${ITEMS[k][1]}</span>${ITEMS[k][0]}${k==='pergamino'&&INV.pergamino>0?'<div class="sellb"><button id="useScroll">Usar</button></div>':''}</div>`).join('')}<div class="slot ${P.arrows?'':'empty'}"><em>${P.arrows}</em><span class="ic">🏹</span>Flechas</div></div>
  if($('useScroll'))$('useScroll').onclick=()=>{closePause();useScroll();};
  <h3 class="t">Tus hazañas</h3><div class="sgrid"><div class="sbox">Monstruos<b>${STATS.kills}</b></div><div class="sbox">Aldeanos liberados<b>${STATS.freed||0}</b></div><div class="sbox">Gólems<b>${STATS.golems}</b></div><div class="sbox">Cofres<b>${STATS.chests} / ${CHESTS.length}</b></div><div class="sbox">Árboles talados<b>${STATS.trees}</b></div><div class="sbox">Jefes del bosque<b>${['lobo','golem','troll'].filter(k=>STATS.mb[k]).length} / 3</b></div></div>
  <h3 class="t">Tus héroes</h3><div class="sgrid">${CLASS_IDS.map(k=>`<div class="sbox">${CLASSES[k].icon} ${CLASSES[k].name}<b>Nivel ${PROG[k].lvl}</b></div>`).join('')}</div>
  <p class="sub" style="margin-top:10px">Usa los materiales para las mejoras de los buhoneros y para la 🔨 mesa de artesanía. 💾 Tu progreso se guarda solo.</p>`;
}
function initPause(){document.querySelectorAll('#pause .ptabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#pause .ptabs button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.pbody section').forEach(s=>s.classList.toggle('on',s.id==='p-'+b.dataset.p));if(b.dataset.p==='heroe')renderPauseHero();if(b.dataset.p==='inv')renderInv();});
  $('resume').onclick=closePause;$('toMenu').onclick=()=>{hideScreen('pause');toMenu();};$('revive').onclick=()=>{revive();mode='play';};}

// ---------- zonas ----------
const ZONES={campamento:['Campamento del Valiente','Zona segura · la fogata te cura'],colinas:['Colinas de Eldoria','El largo camino al castillo'],costa:['Costa de los Naufragios','El mar rodea la isla'],bosque:['Bosque Maldito','Peligro extremo · grandes recompensas'],castillo:['Murallas de Malvor','Solo un héroe de nivel 10 romperá la barrera'],esbirros:['Campamento de esbirros','Territorio del ejército de Malvor'],ruinas:['Ruinas de Eldoria','Restos de un reino olvidado'],ciudadela:['Ciudadela de Malvor','Sus habitantes están hechizados'],trono:['Salón del Trono','Sylvaran, el siervo de Malvor, custodia la llave'],guarida:['Guarida del Hombre Lobo','Aquí acecha Fenrok, el Lobo Gigante'],circulo:['Círculo del Gólem','Gorr, el Gólem Colosal, protege las piedras'],cuevab:['Boca de la cueva','Dentro duerme el Troll Gigante'],tienda:['Tienda del buhonero','Zona segura · compra y vende']};
let zone='',zoneTimer=null;
function zoneAt(x,z){if(x>DUN_X||x<-DUN_X){const D=dunOf(x,z);return D.id+dunRoom(D,x-D.ox,z-D.oz);}if(Math.hypot(x-VOLC.x,z-VOLC.z)<VOLC.r*1.2)return'volcanx';if(Math.hypot(x-HILL.x,z-HILL.z)<HILL.r*.8)return'colina';if(Math.hypot(x-LAKE2.x,z-LAKE2.z)<42)return'lago2';if(TENTS.some(t=>Math.hypot(x-t.x,z-t.z)<9))return'tienda';if(Math.hypot(x-LAIRS.lobo.x,z-LAIRS.lobo.z)<22)return'guarida';if(Math.hypot(x-LAIRS.golem.x,z-LAIRS.golem.z)<22)return'circulo';if(Math.hypot(x-CAVE.x,z-CAVE.z)<12)return'cuevab';if(insideWalls(x,z))return Math.hypot(x-ARENA.x,z-ARENA.z)<ARENA.r+4?'trono':'ciudadela';if(Math.hypot(x-CASTLE.x,z-CASTLE.z)<150)return'castillo';if(cursedW(x,z)>.35)return'bosque';if(Math.hypot(x-CAMP.x,z-CAMP.z)<24)return'campamento';if(Math.hypot(x-RUINS.x,z-RUINS.z)<26)return'ruinas';if(GOB_CAMPS.some(g=>Math.hypot(x-g.x,z-g.z)<14))return'esbirros';if(Math.hypot(x,z)>R*.76)return'costa';return'colinas';}
function showZone(z){const [a,b]=ZONES[z];const el=$('zone');el.innerHTML=a+'<small>'+b+'</small>';el.style.opacity=1;clearTimeout(zoneTimer);zoneTimer=setTimeout(()=>el.style.opacity=0,3200);}
