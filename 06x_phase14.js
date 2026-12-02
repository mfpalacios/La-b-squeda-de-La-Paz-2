// =====================================================================
//  FASE 14 · POZO DEL INFIERNO, PANEL DE MISIONES, NOMBRES DE HÉROES,
//  ZONAS POR DIFICULTAD, HAMBRE, CLIMA Y ACECHADORES (insectos)
// =====================================================================
// ---------------- nombres propios de los héroes ----------------
const HERO_NAMES={espadachin:['Aldric','El Espadachín'],arquera:['Lyra','La Arquera'],mago:['Elandor','El Mago'],troll:['Grumok','El Troll']};
for(const id in HERO_NAMES){CLASSES[id].cls=CLASSES[id].name;CLASSES[id].name=HERO_NAMES[id][0];CLASSES[id].role=HERO_NAMES[id][1].toUpperCase()+' · '+CLASSES[id].role;}

// ---------------- panel de misiones (esquina superior izquierda) ----------------
let OBJLIST=[],_misUI=null,_misOpen=false;
function misUI(){if(_misUI)return _misUI;const css=document.createElement('style');css.textContent=`#obj{display:none!important}
 #misBtn{position:absolute;left:calc(16px + env(safe-area-inset-left));top:calc(128px + env(safe-area-inset-top));z-index:31;display:flex;align-items:center;gap:8px;padding:7px 12px;border-radius:12px;background:linear-gradient(180deg,rgba(40,28,14,.92),rgba(18,12,8,.92));border:1px solid #a07a3a;color:#f3dfb0;font:700 13px Georgia,serif;cursor:pointer;pointer-events:auto;box-shadow:0 3px 10px rgba(0,0,0,.5)}
 #misBtn svg{width:20px;height:20px}
 #misPanel{position:absolute;left:calc(16px + env(safe-area-inset-left));top:calc(170px + env(safe-area-inset-top));z-index:31;width:min(360px,80vw);max-height:60vh;overflow:auto;padding:14px 16px;border-radius:14px;background:linear-gradient(180deg,rgba(38,26,14,.96),rgba(16,10,6,.96));border:1px solid #a07a3a;color:#ead7ae;font:13px Georgia,serif;pointer-events:auto;display:none;box-shadow:0 8px 30px rgba(0,0,0,.6)}
 #misPanel h3{margin:0 0 8px;font-size:15px;color:#ffd78a;letter-spacing:.06em}#misPanel .m{display:flex;gap:8px;padding:6px 4px;border-bottom:1px solid rgba(160,122,58,.25);align-items:flex-start}
 #misPanel .m .n{flex:0 0 22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;background:#3a2a16;border:1px solid #7a5a2a}
 #misPanel .m.done{opacity:.55}#misPanel .m.done .n{background:#2a5a2a;border-color:#4a9a4a}#misPanel .m.cur{background:rgba(255,200,90,.1);border-radius:8px}#misPanel .m.cur .n{background:#a0702a;color:#fff}
 #misPanel .hint{font-size:11px;color:#c8a870;margin-top:2px}#misCur{position:absolute;left:calc(16px + env(safe-area-inset-left));top:calc(166px + env(safe-area-inset-top));z-index:30;font:12px Georgia,serif;color:#f0dcae;text-shadow:0 2px 3px #000;max-width:300px;pointer-events:none}`;document.head.appendChild(css);
  const hud=$('hud')||document.body,b=document.createElement('div');b.id='misBtn';b.innerHTML='<svg viewBox="0 0 24 24"><path d="M5 3h11l3 3v15H5z" fill="#d8b878" stroke="#5a3a14" stroke-width="1.2"/><path d="M8 8h8M8 11h8M8 14h6" stroke="#5a3a14" stroke-width="1.4"/><circle cx="17" cy="18" r="3.2" fill="#a01818" stroke="#5a0a0a"/></svg><span id="misCnt">Misiones</span>';
  const p=document.createElement('div');p.id='misPanel';const cur=document.createElement('div');cur.id='misCur';hud.appendChild(b);hud.appendChild(p);hud.appendChild(cur);
  b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();_misOpen=!_misOpen;p.style.display=_misOpen?'block':'none';renderMis();});
  _misUI={b,p,cur};return _misUI;}
function misList(){const L=OBJLIST.map(l=>({k:l[0],t:l[1],d:l[2]}));if(PIT.unlocked)L.push({k:'pit',t:'Encuentra el Pozo del Infierno y desciende',d:!!STATS.pitIn,hint:pitHint()},{k:'pitb',t:'Vence a los 7 jefes reunidos en el Infierno ('+hellKills()+'/7)',d:hellKills()>=7});return L;}
function pitHint(){if(!PIT.pos)return '';const dx=PIT.pos.x-P.pos.x,dz=PIT.pos.z-P.pos.z,d=Math.round(Math.hypot(dx,dz));const a=Math.atan2(dx,-dz)*180/PI;const dirs=['norte','noreste','este','sureste','sur','suroeste','oeste','noroeste'];return `A ${d} m hacia el ${dirs[(Math.round(((a+360)%360)/45))%8]} · sigue el haz rojo`;}
function renderMis(){const U=misUI(),L=misList(),done=L.filter(l=>l.d).length,ci=L.findIndex(l=>!l.d);$('misCnt').textContent=`Misiones ${done}/${L.length}`;
  U.cur.innerHTML=ci>=0&&!_misOpen?'▸ '+L[ci].t+(L[ci].hint?'<br><small style="color:#e8a060">'+L[ci].hint+'</small>':''):'';
  if(_misOpen)U.p.innerHTML='<h3>⚜ DIARIO DE MISIONES</h3>'+L.map((l,i)=>`<div class="m ${l.d?'done':i===ci?'cur':''}"><div class="n">${l.d?'✓':i+1}</div><div>${l.t}${l.hint&&!l.d?`<div class="hint">${l.hint}</div>`:''}</div></div>`).join('');}
let _misT=0;function updMis(dt){_misT-=dt;if(_misT>0)return;_misT=.5;misUI().b.style.display=mode==='play'?'flex':'none';misUI().cur.style.display=mode==='play'?'block':'none';if(mode!=='play'&&_misOpen){_misOpen=false;_misUI.p.style.display='none';}renderMis();}

// ---------------- zonas por dificultad en el mapa ----------------
const ZCOL=[[10,'rgba(70,200,90,.28)','#46c85a','Nv 1–9 · Fácil'],[25,'rgba(230,210,60,.28)','#e6d23c','Nv 10–24 · Media'],[40,'rgba(240,140,40,.3)','#f08c28','Nv 25–39 · Difícil'],[55,'rgba(220,50,40,.32)','#dc3228','Nv 40–54 · Muy difícil'],[999,'rgba(150,50,200,.34)','#9632c8','Nv 55+ · Extrema']];
let zoneCanvas=null;function buildZoneCanvas(){const N=256;zoneCanvas=document.createElement('canvas');zoneCanvas.width=zoneCanvas.height=N;const g=zoneCanvas.getContext('2d');
  for(let i=0;i<N;i++)for(let j=0;j<N;j++){const x=-MAP_R+(i+.5)/N*MAP_R*2,z=-MAP_R+(j+.5)/N*MAP_R*2;if(heightAt(x,z)<0)continue;const zm=zoneMin(x,z);const c=ZCOL.find(c=>zm<c[0]);g.fillStyle=c[1];g.fillRect(i,j,1,1);}}
{const _dw=drawWM;drawWM=function(){_dw();if(mode!=='map'||WM.D)return;try{if(!zoneCanvas)buildZoneCanvas();const c=$('wmC'),g=c.getContext('2d'),W=c.width,H=c.height,d=WM.dpr,s=wmBase()*WM.zoom;const pt=(x,z)=>[W/2+(x-WM.cx)*s,H/2+(z-WM.cz)*s];
  const a=pt(-MAP_R,-MAP_R);g.save();g.globalCompositeOperation='source-atop';g.imageSmoothingEnabled=true;g.drawImage(zoneCanvas,a[0],a[1],MAP_R*2*s,MAP_R*2*s);g.restore();
  // leyenda
  g.font=`${11*d}px Georgia`;const lx=12*d,ly=H-ZCOL.length*18*d-14*d;g.fillStyle='rgba(16,10,6,.82)';g.fillRect(lx-6*d,ly-16*d,190*d,ZCOL.length*18*d+12*d);ZCOL.forEach((z,i)=>{g.fillStyle=z[2];g.fillRect(lx,ly+i*18*d-9*d,12*d,12*d);g.fillStyle='#f0dcae';g.fillText(z[3],lx+18*d,ly+i*18*d+1*d);});
  const pl=PROG[P.cls].lvl,zm=zoneMin(P.pos.x,P.pos.z),zc=ZCOL.find(c=>zm<c[0]);g.fillStyle='#f0dcae';g.fillText('Tu nivel: '+pl+' · Zona actual: '+zc[3],lx,ly-22*d);
  if(PIT.unlocked&&PIT.pos){const p=pt(PIT.pos.x,PIT.pos.z);g.strokeStyle='#ff3010';g.lineWidth=3*d;g.beginPath();g.arc(p[0],p[1],10*d,0,TAU);g.stroke();g.fillStyle='#ff6040';g.fillText('Pozo del Infierno',p[0]+14*d,p[1]+4*d);}}catch(err){}};}

// ---------------- HAMBRE ----------------
P.hunger=100;let hungerTick=0;
const FOOD={racion:[60,'Ración de viajero'],carne:[30,'Carne'],pescado:[25,'Pescado'],carnecang:[28,'Carne de cangrejo'],fruta:[15,'Fruta del bosque'],carnepodrida:[12,'Carne podrida']};
Object.assign(ITEMS,{racion:['Ración de viajero','🍞'],pescado:['Pescado','🐟'],carnecang:['Carne de cangrejo','🦀'],fruta:['Fruta del bosque','🍎']});
function addFoodDrops(){const add=(t,it,a,b,p)=>{if(ET[t]&&ET[t].drops&&!ET[t].drops.some(d=>d[0]===it))ET[t].drops.push([it,a,b,p]);};
  ['lobo','jabali','ciervo','hombrelobo','trollcueva','salamandra','dragon','lobogigante','minotauro'].forEach(t=>add(t,'carne',1,2,.6));['pirana','tiburon','pulpo','calamar','nessa'].forEach(t=>add(t,'pescado',1,2,.7));add('cangrejo','carnecang',1,2,.8);
  ['duende','aldeano','esqueleto','vampiro','gduende','insecto'].forEach(t=>add(t,'racion',1,1,.25));['aguila','ptero'].forEach(t=>add(t,'carne',1,1,.5));['zombi'].forEach(t=>add(t,'carnepodrida',1,1,.6));add('arana','fruta',1,2,.3);}
function eatFood(){if(mode!=='play'||!P.alive)return;const order=['racion','carne','carnecang','pescado','fruta','carnepodrida'];const k=order.find(k=>(INV[k]||0)>0);
  if(!k){showMsg('🍖 No tienes comida. Caza animales y enemigos: sueltan carne, pescado o raciones.',2);return;}if(P.hunger>=99){showMsg('No tienes hambre.',.8);return;}
  INV[k]--;P.hunger=Math.min(100,P.hunger+FOOD[k][0]);P.hp=Math.min(P.stats.maxHp,P.hp+P.stats.maxHp*.08);if(k==='carnepodrida'&&RND()<.5)stApply('poison',{t:3,dmg:.008});showMsg('🍖 Comes '+FOOD[k][1]+' (+'+FOOD[k][0]+' de saciedad)',1);saveSoon();}
function updHunger(dt){if(mode!=='play'||!P.alive)return;const run=P.sprint||Math.hypot(P.vel?P.vel.x:0,P.vel?P.vel.z:0)>7;P.hunger=Math.max(0,P.hunger-dt*(run?.32:.2));
  if(P.hunger<=0){hungerTick-=dt;if(hungerTick<=0){hungerTick=1.5;const d=Math.max(1,Math.round(P.stats.maxHp*.02));P.hp-=d;dmgNum(P.pos.x,P.pos.y+1.8,P.pos.z,'-'+d+' 🍖','hurt','#ffb060');if(P.hp<=0){P.hp=0;die();}}}
  if(P.hunger<25&&!P.hWarn){P.hWarn=1;showMsg('🍖 Tienes hambre: come algo (tecla C) o empezarás a perder vida',2);}if(P.hunger>40)P.hWarn=0;}
let _hBar=null;function hungerUI(){if(!_hBar){const w=document.createElement('div');w.id='hungerW';w.style.cssText='position:absolute;left:calc(90px + env(safe-area-inset-left));top:calc(92px + env(safe-area-inset-top));width:230px;height:8px;border-radius:5px;background:rgba(0,0,0,.55);border:1px solid rgba(255,190,90,.4);overflow:hidden;z-index:30;pointer-events:none';
    w.innerHTML='<div id="hungerF" style="height:100%;width:100%;background:linear-gradient(90deg,#c86a1a,#ffb050)"></div>';($('hud')||document.body).appendChild(w);
    const b=document.createElement('div');b.className='btn';b.id='bEat';b.style.cssText='right:270px;bottom:196px;width:54px;height:54px;background:radial-gradient(circle at 40% 35%,rgba(200,110,40,.95),rgba(60,24,8,.95));display:none';b.innerHTML='<span>🍖</span><b>C</b>';(($('bSk0')&&$('bSk0').parentNode)||document.body).appendChild(b);bindBtn(b,eatFood);_hBar=w;}
  _hBar.style.display=mode==='play'?'block':'none';$('hungerF').style.width=P.hunger+'%';$('hungerF').style.background=P.hunger<25?'linear-gradient(90deg,#8a1a1a,#e04a2a)':'linear-gradient(90deg,#c86a1a,#ffb050)';$('bEat').style.display=isTouch&&mode==='play'?'flex':'none';}
addEventListener('keydown',e=>{if(e.code==='KeyC'&&!e.repeat)eatFood();});

// ---------------- CLIMA ----------------
const WX={cur:'despejado',next:null,k:1,t:150,flash:0,rain:null,base:null};
const WXDEF={despejado:{top:'#1a2c5e',hor:'#d98a50',clouds:.25,fog:.85,sun:1.25,hemi:1.08,rain:0,name:'Cielo despejado y cálido'},nublado:{top:'#1c2030',hor:'#5a5868',clouds:1,fog:1.15,sun:.75,hemi:.9,rain:0,name:'Cielo nublado'},
  lluvia:{top:'#10131c',hor:'#3a3e4a',clouds:1,fog:1.55,sun:.5,hemi:.75,rain:1,name:'Lluvia'},tormenta:{top:'#0a0c14',hor:'#2a2a36',clouds:1,fog:1.8,sun:.35,hemi:.6,rain:1.5,name:'Tormenta'}};
function initWeather(){WX.base={top:skyMat.uniforms.top.value.clone(),hor:skyMat.uniforms.hor.value.clone()};const N=isTouch?500:900,pos=new Float32Array(N*6),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const L=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:0xaab4c8,transparent:true,opacity:.5,depthWrite:false}));L.frustumCulled=false;L.visible=false;scene.add(L);WX.rain=L;WX.rp=[];for(let i=0;i<N;i++)WX.rp.push({x:rr(-28,28),y:rr(0,24),z:rr(-28,28),v:rr(24,32)});}
const _wa=new THREE.Color(),_wb=new THREE.Color();
function applyWeather(dt,ce){if(!WX.base)initWeather();const inD=typeof inDungeon==='function'&&inDungeon();
  if(mode==='play'&&!inD){WX.t-=dt;if(WX.t<=0&&!WX.next){const opts=Object.keys(WXDEF).filter(k=>k!==WX.cur);WX.next=opts[Math.floor(RND()*opts.length)];WX.k=0;showMsg('🌦️ El clima cambia: '+WXDEF[WX.next].name,1.6);}}
  if(WX.next){WX.k+=dt/12;if(WX.k>=1){WX.cur=WX.next;WX.next=null;WX.k=1;WX.t=rr(180,360);}}
  const A=WXDEF[WX.cur],B=WXDEF[WX.next||WX.cur],k=WX.next?smooth(0,1,WX.k):1,mix=(a,b)=>lerp(a,b,k);
  // el cielo enrojece cuando la vida del héroe es baja
  const low=P.alive&&mode==='play'?clamp(1-P.hp/P.stats.maxHp/.35,0,1):0;
  _wa.set(A.top).lerp(_wb.set(B.top),k);skyMat.uniforms.top.value.copy(_wa).lerp(new THREE.Color('#3a0808'),low*.5);_wa.set(A.hor).lerp(_wb.set(B.hor),k);skyMat.uniforms.hor.value.copy(_wa).lerp(new THREE.Color('#a01810'),low*.55);
  const cl=mix(A.clouds,B.clouds);cloudGroup.children.forEach((s,i)=>{s.material.opacity=clamp(cl*(i%3?1:.8),0,1)*.95;s.material.color.setScalar(.35+.65*(1-mix(A.rain,B.rain)*.5));});
  if(!inD){scene.fog.density*=mix(A.fog,B.fog);sun.intensity*=mix(A.sun,B.sun);hemi.intensity*=mix(A.hemi,B.hemi);}
  // tormenta: relámpagos lejanos
  const rn=inD?0:mix(A.rain,B.rain);if(rn>1.2&&RND()<dt*.15){WX.flash=1;setTimeout(()=>{if(mode==='play')CAMS(.15);},400);}WX.flash=Math.max(0,WX.flash-dt*3);if(WX.flash>0){hemi.intensity+=WX.flash*1.5;skyMat.uniforms.hor.value.lerp(new THREE.Color('#c8c8ff'),WX.flash*.5);}
  WX.rain.visible=rn>.05&&ce<.15;if(WX.rain.visible){const a=WX.rain.geometry.attributes.position.array,cp=camera.position;let i=0;WX.rain.material.opacity=.45*Math.min(1,rn);const n=Math.floor(WX.rp.length*Math.min(1,rn));
    for(let j=0;j<WX.rp.length;j++){const r=WX.rp[j];if(j>=n){a.fill(0,i,i+6);i+=6;continue;}r.y-=r.v*dt;if(r.y<-2){r.y=24;r.x=rr(-28,28);r.z=rr(-28,28);if(RND()<.15)emit(soft,cp.x+r.x,heightAt(cp.x+r.x,cp.z+r.z)+.05,cp.z+r.z,0,.6,0,.25,.7,.75,.85,0,0);}const x=cp.x+r.x,y=cp.y-7+r.y,z=cp.z+r.z;a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=x+.12;a[i++]=y-1.2;a[i++]=z+.08;}WX.rain.geometry.attributes.position.needsUpdate=true;}
  if(curDun&&curDun.id==='infierno'){scene.fog.color.set('#3a0804');scene.fog.density=.022;hemi.color.set(0xff6a40);hemi.intensity=.9;}else hemi.color.set(0x8c94d4);}

// ---------------- ACECHADORES (insectos humanoides que se camuflan) ----------------
function mkInsecto(){const g=grp(),ch=vM('#4a5a2e',{roughness:.35}),ch2=eM('#2a3418'),dk=basic(0x0a0806),wingM=std('#c8d8a0',0,.2,{transparent:true,opacity:.35,side:THREE.DoubleSide,depthWrite:false}),claw=std('#1a1a12',.2,.3);
  const seg=(x,y,z)=>.75+.4*Math.abs(Math.sin(y*22));
  const hips=grp();hips.position.y=1.35;g.add(hips);mesh(vcol(vloft([[-.1,0,.16,.12],[.1,0,.14,.1]],10),seg),ch,0,0,0,hips);
  const abd=grp();abd.position.set(0,-.05,-.15);hips.add(abd);mesh(vcol(loftG([[0,0,.12,.12],[-.3,-.08,.2,.18],[-.6,-.2,.15,.13],[-.8,-.32,.04,.04]],12),seg),ch,0,0,0,abd);
  const torso=grp();torso.position.y=.12;torso.rotation.x=.35;hips.add(torso);mesh(vcol(vloft([[0,0,.13,.1],[.25,.02,.2,.14],[.5,.04,.24,.15],[.62,.06,.14,.1]],12),seg),ch,0,0,0,torso);
  for(let k=0;k<4;k++)mesh(new THREE.TorusGeometry(.17-k*.012,.018,4,12),ch2,0,.1+k*.11,0,torso,PI/2,0,0);
  // alas translúcidas
  const wings=[];for(const s of[-1,1]){const w=grp();w.position.set(s*.12,.5,-.12);torso.add(w);const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(s*.4,.3,s*.25,1.3);sh.quadraticCurveTo(s*.05,.8,0,0);const wg=new THREE.ShapeGeometry(sh,8);wg.rotateX(-PI/2.4);mesh(wg,wingM,0,0,0,w,0,0,0,false);wings.push(w);}
  // cabeza con ojos compuestos y mandíbulas
  const head=grp();head.position.set(0,.74,.08);torso.add(head);mesh(vcol(loftG([[-.12,0,.12,.13],[.05,0,.14,.12],[.2,-.05,.09,.07]],12),seg),ch,0,0,0,head);
  for(const s of[-1,1]){const e=mesh(Sph(.075,10,8),std('#a01818',.1,.15),s*.11,.04,.07,head,0,0,0,false);e.scale.set(.8,1.2,1);mesh(taperG([[0,0,0],[s*.08,-.06,.1],[s*.02,-.1,.18]],.025,.006,6,4),claw,s*.06,-.08,.18,head);
    mesh(taperG([[0,0,0],[s*.1,.25,.1],[s*.18,.45,.05]],.012,.004,6,3),ch2,s*.05,.1,.12,head);}
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.24,.5,0);torso.add(a);mesh(vcol(limbG([[0,.05],[-.32,.04],[-.36,.045]],8),seg),ch,0,0,0,a);mesh(limbG([[-.34,.04],[-.7,.03]],8),ch2,0,0,0,a);
    const w=grp();w.position.y=-.72;a.add(w);mesh(taperG([[0,0,0],[0,-.15,.08],[0,-.35,.06],[0,-.45,-.04]],.035,.004,8,5),claw,0,0,0,w);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const leg=s=>{const l=grp();l.position.set(s*.12,-.05,0);hips.add(l);mesh(vcol(limbG([[0,.06],[-.55,.045]],8),seg),ch,0,0,0,l);mesh(limbG([[-.53,.045],[-1.2,.03]],8),ch2,0,0,.05,l);mesh(taperG([[0,0,0],[0,-.04,.12],[0,-.08,.2]],.03,.005,6,4),claw,0,-1.23,.05,l);return l;};
  return {g,hips,torso,head,abd,wings,RA,LA,LL:leg(1),RL:leg(-1),mats:[ch],hc:1.3,hb:2.5,r:.55};}
function animInsecto(e,dt,s,amt,st){const R=e.R;R.LL.rotation.x=s*.8*amt;R.RL.rotation.x=-s*.8*amt;R.hips.position.y=1.35+Math.abs(Math.cos(e.phase))*.06*amt+(st==='leap'?.6:0);
  const ra=st==='slashw'?-2.4:st==='slash'?.3:-.6+Math.sin(time*3+e.phase)*.15;R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*(st==='slash'?25:10));R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,st==='slashw'?-2.2:ra*.8,dt*10);
  R.torso.rotation.x=lerp(R.torso.rotation.x,st==='stalk'?.75:st==='leap'?.9:.35,dt*6);R.head.rotation.z=Math.sin(time*7+e.phase)*.08;
  const buzz=st==='leap'||st==='reveal'||st==='flee';R.wings.forEach((w,i)=>{w.rotation.y=buzz?Math.sin(time*60+i*PI)*.7:(i?-.1:.1);w.rotation.z=buzz?Math.sin(time*60)*.3:0;});}
function setCamo(e,k){e.camo=k;const op=lerp(1,.07,k);e.R.g.traverse(o=>{if(!o.isMesh||!o.material)return;if(o.userData.op0===undefined){o.userData.op0=o.material.opacity;o.userData.tr0=o.material.transparent;if(!o.material.userData.camoOwn){o.material=o.material.clone();o.material.userData.camoOwn=1;}}
  o.material.transparent=k>0||o.userData.tr0;o.material.opacity=o.userData.tr0?o.userData.op0*(1-k*.85):op;o.material.depthWrite=k<.5;o.castShadow=k<.5;});}
AI.insecto=function(e,dt){if(baseStates(e,dt))return;if(e.camoT==null)e.camoT=1;
  if(e.state==='chase'){if(e.camo>.5&&e.d>5){e.state='stalk';}else if(e.d<3.2&&e.cd<=0){e.state='slashw';e.t=.4;halt(e);facePlayer(e);}else if(e.d>5&&e.d<11&&e.cd<=0&&RND()<.03){e.state='leap';e.t=.6;e.hit=false;facePlayer(e);const dx=P.pos.x-e.x,dz=P.pos.z-e.z,l=Math.hypot(dx,dz)||1;e.lv={x:dx/l*15,z:dz/l*15};}
    else{goTo(e,P.pos.x,P.pos.z,e.T.speed);e.vt=(e.vt||rr(8,13))-dt;if(e.vt<=0){e.vt=rr(9,14);e.state='flee';e.t=1.8;showMsg('🦗 El acechador desaparece…',1);}}}
  else if(e.state==='stalk'){e.camoT=1;const a=Math.atan2(e.x-P.pos.x,e.z-P.pos.z)+.9;goTo(e,P.pos.x+Math.sin(a)*3,P.pos.z+Math.cos(a)*3,e.T.speed*.8);if(e.d<4.5){e.state='reveal';e.t=.45;halt(e);facePlayer(e);showMsg('🦗 ¡Un acechador surge de la nada!',1);CAMS(.2);}}
  else if(e.state==='reveal'){e.camoT=0;halt(e);facePlayer(e);if(e.t<=0){e.state='slashw';e.t=.25;}}
  else if(e.state==='slashw'){e.camoT=0;halt(e);facePlayer(e);if(e.t<=0){e.state='slash';e.t=.25;if(frontHit(e,3.4,.2,e.dmg,5))stApply('bleed',{t:3});}}
  else if(e.state==='slash'){halt(e);if(e.t<=0){e.state='rec';e.t=.5;e.cd=rr(1,1.8);}}
  else if(e.state==='leap'){e.camoT=0;e.vx=e.lv.x;e.vz=e.lv.z;if(!e.hit&&e.d<2.2){e.hit=true;if(hurtPlayer(e.dmg*1.2,e.x,e.z,{kb:7}))stApply('poison',{t:3,dmg:.01});}if(e.t<=0){e.state='rec';e.t=.6;e.cd=rr(1,1.6);}}
  else if(e.state==='flee'){e.camoT=1;const a=Math.atan2(e.x-P.pos.x,e.z-P.pos.z);goTo(e,e.x+Math.sin(a)*8,e.z+Math.cos(a)*8,e.T.speed*1.3);if(e.t<=0)e.state='stalk';}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}else if(e.state==='idle'||e.state==='home')e.camoT=1;};
ET.insecto={name:'Acechador',build:mkInsecto,hp:170,dmg:17,speed:6.2,xp:95,aggro:18,ai:'insecto',anim:animInsecto,turn:8,leash:60,minL:12,zone:'Bosques de toda la isla',beh:'Insectos humanoides que se camuflan con el entorno. Te rodean invisibles, surgen de golpe para desgarrarte, saltan sobre ti y vuelven a desaparecer.',tip:'Fíjate en el leve brillo de sus alas y su silueta transparente. Atácalos justo cuando se revelan.',drops:[['quitina',1,2,.8],['esencia',1,1,.3],['racion',1,1,.25]]};
ET_IDS3.push('insecto');ITEMS.quitina=['Quitina de acechador','🦗'];
RECIPES.push({k:'capa_quitina',g:'acc',n:'Capa de quitina',ic:'🦗',d:'−8% de daño recibido y +10% de velocidad.',cost:{quitina:8,cuero:6,oro:1400},b:{red:.08,speed:1.1}});NEWREC.push(RECIPES[RECIPES.length-1]);
function updInsects(dt){for(const e of ENEMIES){if(e.type!=='insecto'||e.state==='dead'||e.state==='gone'||!e.R.g.visible)continue;const t=e.camoT==null?1:e.camoT;const k=lerp(e.camo==null?1:e.camo,t,1-Math.exp(-5*dt));if(Math.abs(k-(e.camo||0))>.01||e.camo==null)setCamo(e,k);
  if(k>.5&&RND()<.08)emit(soft,e.x+rr(-.4,.4),e.y+rr(.5,2.2),e.z+rr(-.4,.4),0,.3,0,.25,.7,.9,.6,0,0);}}

// ---------------- POZO DEL INFIERNO ----------------
const PIT={unlocked:false,pos:null,G:null,beam:null};
DUNGEONS.infierno={id:'infierno',ox:-700,oz:760,name:'El Infierno',tint:'#6a0a04',lava:true,
  shapes:[{x:0,z:120,r:12},{x:0,z:78,r:22},{x:-58,z:30,r:26},{x:58,z:30,r:26},{x:0,z:-25,r:32},{x:-60,z:-85,r:28},{x:60,z:-85,r:28},{x:0,z:-150,r:42}],
  tun:[[0,1,7],[1,2,8],[1,3,8],[2,4,9],[3,4,9],[4,5,9],[4,6,9],[5,7,10],[6,7,10]],rooms:['Boca del abismo','Puente de cenizas','Nido de arañas','Forja de dragones','Plaza de los condenados','Foso de la bestia','Cubil de la serpiente','Trono de los caídos']};
DUNGEONS.infierno.rooms.forEach((r,i)=>{ZONES['infierno'+i]=[r,'El Infierno'];});
function hellKills(){const h=STATS.hell||{};return Object.keys(h).length;}
function buildHell(){const D=DUNGEONS.infierno;buildDungeon(D);const fm=lavaFallMat(),pm=lavaPoolMat();
  D.shapes.forEach((s,si)=>{const n=si===7?6:si>0?3:1;for(let k=0;k<n;k++){const a=k/n*TAU+si,r=s.r*.95,x=D.ox+s.x+Math.cos(a)*r,z=D.oz+s.z+Math.sin(a)*r;
    const g=new THREE.PlaneGeometry(1,1,8,24);const P0=g.attributes.position;for(let i=0;i<P0.count;i++){const u=P0.getX(i)+.5,v=P0.getY(i)+.5;P0.setXYZ(i,(u-.5)*lerp(3.6,2,v),v*10,Math.pow(1-v,2)*1.4);}const m=new THREE.Mesh(g,fm);m.position.set(x,.05,z);m.lookAt(D.ox+s.x,.05,D.oz+s.z);scene.add(m);
    const px=D.ox+s.x+Math.cos(a)*(r-2.5),pz=D.oz+s.z+Math.sin(a)*(r-2.5);const pool=new THREE.Mesh(new THREE.CircleGeometry(2.6,24).rotateX(-PI/2),pm);pool.position.set(px,.1,pz);scene.add(pool);LAVA.push({x:px,z:pz,r:2.4,y:.1});}
    // estalagmitas y pilares de hueso
    for(let k=0;k<Math.round(s.r/3);k++){const a=R1()*TAU,r=s.r*(.55+R1()*.3),x=D.ox+s.x+Math.cos(a)*r,z=D.oz+s.z+Math.sin(a)*r;const h=2+R1()*5;mesh(Cone(.5+R1()*.6,h,6),std('#2a0e0a',0,.9,{flatShading:true}),x,h/2,z,scene,R1()*.2,R1()*6,R1()*.2);addCircle(x,z,.6);}});
  // ríos de lava por el suelo de la sala del trono
  for(let i=0;i<5;i++){const a=i/5*TAU,x=D.ox+Math.cos(a)*24,z=D.oz-150+Math.sin(a)*24;const pool=new THREE.Mesh(new THREE.CircleGeometry(3.5,24).rotateX(-PI/2),pm);pool.position.set(x,.1,z);scene.add(pool);LAVA.push({x,z,r:3.3,y:.1});}
  const L=new THREE.PointLight(0xff3a10,2,90,1.5);L.position.set(D.ox,10,D.oz-60);scene.add(L);}
function pitSpot(){for(let i=0;i<2000;i++){const a=RND()*TAU,r=rr(120,360),x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);if(h<2||h>20||reserved(x,z)||Math.hypot(x-CAMP.x,z-CAMP.z)<120||Math.hypot(x-VOLC.x,z-VOLC.z)<VOLC.r*1.4||insideWalls(x,z,10))continue;return {x,z};}return {x:120,z:120};}
function buildPit(){const p=PIT.pos,h=heightAt(p.x,p.z),G=new THREE.Group();G.position.set(p.x,h,p.z);scene.add(G);PIT.G=G;const rk=std('#2a1a14',0,.95,{flatShading:true}),pm=lavaPoolMat();
  for(let i=0;i<26;i++){const a=i/26*TAU,r=7+R1()*1.5;const m=mesh(rockG(1.2+R1()*.8,i,1),rk,Math.cos(a)*r,.3,Math.sin(a)*r,G);m.scale.y=.6+R1()*.8;}
  const hole=new THREE.Mesh(new THREE.CircleGeometry(6.2,32).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0x050000}));hole.position.y=.15;G.add(hole);const glow=new THREE.Mesh(new THREE.RingGeometry(3,6.2,32).rotateX(-PI/2),pm);glow.position.y=.17;G.add(glow);
  for(let i=0;i<3;i++){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff3010,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));f.position.y=1+i*2;f.scale.set(14-i*3,8,1);G.add(f);}
  PIT.beam=new THREE.Mesh(new THREE.CylinderGeometry(1.5,3,140,16,1,true),new THREE.MeshBasicMaterial({color:0xff2a10,transparent:true,opacity:.22,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));PIT.beam.position.y=70;G.add(PIT.beam);
  const L=new THREE.PointLight(0xff3a10,2.5,40,1.6);L.position.y=3;G.add(L);addCircle(p.x,p.z,4.5);
  INTERACT.push({x:p.x+6,z:p.z,r:4,ic:'🔥',label:'DESCENDER',hint:'Descender al Infierno',fn:()=>{STATS.pitIn=1;enterDungeon('infierno');showZone2('El Infierno','Los jefes caídos se reúnen aquí');saveSoon();}});
  CMARK.push(['🔻',null,null,PIT.pos]);const sEl=document.createElement('span');sEl.textContent='🔻';sEl.style.color='#ff4020';$('compass').appendChild(sEl);cmEls.push(sEl);}
function spawnHell(){const D=DUNGEONS.infierno,L=Math.max(70,(PROG[P.cls]?PROG[P.cls].lvl:1)+5),at=(si,dx,dz)=>({x:D.ox+D.shapes[si].x+(dx||0),z:D.oz+D.shapes[si].z+(dz||0)});
  const mobs=[[1,'arana'],[1,'arana'],[2,'arana'],[2,'arana'],[2,'insecto'],[3,'dragonmagma'],[3,'salamandra'],[3,'salamandra'],[4,'trollcueva'],[4,'trollcueva'],[4,'golemlava'],[5,'salamandra'],[6,'dragon'],[7,'golemlava'],[7,'trollcueva']];
  mobs.forEach(([si,t],i)=>{const p=at(si,rr(-8,8),rr(-8,8));const e=spawnEnemy(t,p.x,p.z,L);e.home={x:p.x,z:p.z};e.hellMob=1;});
  const bosses=[[2,'lobogigante'],[3,'golemgigante'],[4,'gesqueleto'],[5,'minotauro'],[6,'serpiente'],[7,'ignar'],[7,'dragon']];
  bosses.forEach(([si,t],i)=>{if(!ET[t])return;const p=at(si,0,si===7?(i===5?-12:10):0);const e=spawnEnemy(t,p.x,p.z,L+8,{noVar:true});e.home={x:p.x,z:p.z};e.hellBoss=t+i;e.respawn=1e9;
    if(t==='dragon'){e.name='Dragón Ancestral';e.maxHp*=4;e.hp=e.maxHp;e.R.g.scale.multiplyScalar(1.5);e.R.hc*=1.5;e.R.hb*=1.5;e.R.r*=1.4;}else if(!e.T.mini){e.maxHp*=3;e.hp=e.maxHp;}});}
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){const r=_de(e,dmg,o);if(e&&e.hellBoss&&e.state==='dead'){STATS.hell=STATS.hell||{};if(!STATS.hell[e.hellBoss]){STATS.hell[e.hellBoss]=1;showMsg('🔥 Jefe del Infierno derrotado ('+hellKills()+'/7)',2);if(hellKills()>=7){showMsg('👑 ¡Has conquistado el Infierno! Eres la leyenda de la isla.',5);toast('👑 Conquistador del Infierno','g');}saveSoon();}}return r;};}
function updPit(dt){if(!PIT.unlocked&&FINAL&&FINAL.dead){PIT.unlocked=true;STATS.pit=STATS.pit||pitSpot();PIT.pos=STATS.pit;buildPit();if(!PIT.hell){PIT.hell=1;buildHellDungeonLate();}
    if(!STATS.pitMsg){STATS.pitMsg=1;setTimeout(()=>showMsg('🔥 <b>Nueva misión:</b> la tierra se ha abierto en algún lugar de la isla. Encuentra el <b>Pozo del Infierno</b> y sigue el haz rojo.',6),5000);saveSoon();}}
  if(PIT.beam){PIT.beam.material.opacity=.18+Math.sin(time*2)*.06;PIT.beam.visible=!STATS.pitIn||true;if(RND()<.5&&Math.hypot(P.pos.x-PIT.pos.x,P.pos.z-PIT.pos.z)<80)emit(soft,PIT.pos.x+rr(-4,4),heightAt(PIT.pos.x,PIT.pos.z)+1,PIT.pos.z+rr(-4,4),rr(-.5,.5),rr(2,4),rr(-.5,.5),2.5,.25,.15,.12,-.3,2);}}
let hellBuilt=false;function buildHellDungeonLate(){if(hellBuilt)return;hellBuilt=true;buildHell();spawnHell();}

// ---------------- montaje ----------------
function spawnWorld14(){addFoodDrops();wrapAI('insecto');
  for(let k=0;k<7;k++){for(let t=0;t<200;t++){const a=RND()*TAU,r=rr(90,380),x=Math.cos(a)*r,z=Math.sin(a)*r;if(heightAt(x,z)<2||reserved(x,z)||cursedW(x,z)>.3||Math.hypot(x-CAMP.x,z-CAMP.z)<110)continue;for(let i=0;i<3;i++){const s=findSpot(x,z,6);if(s){const e=spawnEnemy('insecto',s[0],s[1],0);e.home={x:s[0],z:s[1]};}}break;}}}
function updPhase14(dt){updMis(dt);updHunger(dt);hungerUI();updInsects(dt);updPit(dt);}
