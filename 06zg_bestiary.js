// =====================================================================
//  ACCIONES SIMULTÁNEAS ESTABLES + BESTIARIO INTERACTIVO CON VISOR 3D
// =====================================================================

// ---------------- acciones simultáneas: prioridades y limpieza ----------------
const busySk=()=>P.atk&&(P.atk.kind==='skill'||P.atk.kind==='spec');
{const _sp=specPress;specPress=function(){if(P.atk&&P.atk.kind==='skill')return;return _sp();};}
{const _up=ultPress;ultPress=function(){if(busySk()||P.dodge)return;return _up();};}
{const _dp=dodgePress;dodgePress=function(){const had=busySk();_dp();if(had&&P.dodge)resetHeroBody();};}
function resetHeroBody(){const H=P.H;if(!H)return;H.body.position.y=.55;H.body.rotation.y=0;H.body.rotation.z=0;}
let _prevAtk=null,_stepErr=0;
{const _upl=updPlayer;updPlayer=function(dt){_upl(dt);const A=P.atk;
  // si una habilidad termina o se corta, el cuerpo vuelve a su sitio (nada de quedarse flotando o girado)
  if(_prevAtk&&_prevAtk!==A&&(_prevAtk.kind==='skill'||_prevAtk.kind==='spec')&&!P.dodge)resetHeroBody();_prevAtk=A;
  // ninguna acción puede quedarse "colgada"
  if(A&&A.t>(A.dur||1)*1.6+1.5){P.atk=null;resetHeroBody();}};}
// un error en un subsistema ya no congela la imagen: se recupera y sigue
{const _st=step;step=function(rdt){try{_st(rdt);}catch(err){_stepErr++;if(_stepErr<5)console.error('[recuperado]',err);try{if(P.atk)P.atk=null;resetHeroBody();}catch(e2){}}};}
// precompila las variantes de material de los efectos (evita tirones la primera vez que se usan)
function prewarmFx(){const g=grp();const geo=new THREE.SphereGeometry(.1,6,4),AB=THREE.AdditiveBlending,DS=THREE.DoubleSide;
  const mats=[new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,blending:AB,depthWrite:false}),new THREE.MeshBasicMaterial({transparent:true,opacity:.5,side:DS,depthWrite:false}),
    new THREE.MeshBasicMaterial({fog:false}),new THREE.MeshBasicMaterial({fog:false,transparent:true,opacity:.8}),new THREE.MeshBasicMaterial({vertexColors:true}),new THREE.MeshBasicMaterial({map:glowTex,transparent:true}),
    std('#888',0,.9,{flatShading:true}),new THREE.MeshStandardMaterial({transparent:true,opacity:.6,emissive:new THREE.Color(0x330000)}),new THREE.MeshStandardMaterial({side:DS}),new THREE.MeshLambertMaterial({transparent:true,opacity:.5}),
    new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7})];
  mats.forEach((m,i)=>{const o=new THREE.Mesh(geo,m);o.position.set(i*.3,-50,0);o.frustumCulled=false;g.add(o);});
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,transparent:true,blending:AB,depthWrite:false}));sp.position.y=-50;g.add(sp);
  const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3(0,1,0)]),new THREE.LineBasicMaterial({transparent:true,blending:AB}));ln.position.y=-50;g.add(ln);
  scene.add(g);setTimeout(()=>scene.remove(g),50);}
{const _dc=declutter;declutter=function(){prewarmFx();return _dc();};}

// ---------------- muertes por tipo (para el bestiario) ----------------
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){const was=e&&e.state==='dead';const r=_de(e,dmg,o);if(e&&!was&&e.state==='dead'){STATS.kt=STATS.kt||{};STATS.kt[e.type]=(STATS.kt[e.type]||0)+1;}return r;};}

// ---------------- BESTIARIO ----------------
const BLV={salamandra:'Nv 30+',golemlava:'Nv 30+',dragonmagma:'Nv 38+',ignar:'Nv 50+',entmaldito:'Nv 45+',pulpo:'Tu nivel',calamar:'Nv 14+',pirana:'Tu nivel',nessa:'Jefe del lago',ptero:'Tu nivel',aguila:'Tu nivel',gargola:'Nv 22+',gduende:'General',globo:'Nv 40+',gesqueleto:'Nv 40+',ggolem:'General',vampiro:'Nv 22+',liche:'Nv 22+',zombi:'Nv 22+',hombrelobo:'Nv 22+',trollcueva:'Nv 22+',dragon:'Nv 22+',lobogigante:'Nv 45+',golemgigante:'Nv 45+',trollgigante:'Nv 47+',lobo:'Nv 1–9',duende:'Nv 2–6',esqueleto:'Nv 4–10',espectro:'Nv 6–9',golem:'Nv 4–10',aldeano:'Nv 10–12',jabali:'Nv 1–6',ciervo:'Nv 1–6',arana:'Bosques',cangrejo:'Lago Espejo',serpiente:'Torre del Vigía',minotauro:'Altar',tiburon:'Lago Espejo',insecto:'Nv 12+',hechicero:'Jefe final',malvor:'Ciudadela'};
const BEXTRA={hechicero:{beh:'El verdadero villano. Domina a todos los monstruos de la isla. Lanza abanicos de orbes verdes, hace llover calaveras explosivas, crea una nova a su alrededor y se teletransporta. Al 75%, 50% y 25% de vida invoca a sus siervos y se protege con un escudo.',tip:'Lleva muchas pociones y la mejor armadura. Cuando lance la nova, ¡aléjate de él!',zone:'Santuario de la mazmorra'},
  malvor:{beh:'Un elfo hechicero al servicio de Malvor que gobierna la ciudadela. Lanza orbes que persiguen, hace estallar fuego morado y se teletransporta. Al perder vida invoca hordas protegido por un escudo.',tip:'Derrota cada horda rápido: dan muchísima experiencia, oro y pociones.',zone:'Salón del Trono de la ciudadela'}};
function bestList(){return [...ET_IDS,...ET_IDS2,...ET_IDS3,'malvor','hechicero'].filter((k,i,a)=>ET[k]&&ET[k].build&&a.indexOf(k)===i);}
function bestCat(id){const T=ET[id];if(T.boss||T.mini||T.general)return 'jefes';if(T.animal)return 'animales';if(T.swim)return 'agua';return 'ejercito';}
const BCATS=[['todos','Todos'],['ejercito','Ejército de Malvor'],['jefes','Jefes y generales'],['agua','Acuáticos'],['animales','Animales']];
const BV={id:null,cat:'todos',q:'',lvl:null};
{const st=document.createElement('style');st.textContent=`
.btool{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:6px 0 12px}.btool input{flex:1;min-width:160px;background:#140f18;border:1px solid var(--line);border-radius:10px;color:#fff;padding:9px 12px;font-size:14px}
.btool button{background:#241b2a;border:1px solid var(--line);color:#e9dcc0;border-radius:999px;padding:7px 12px;font-weight:700;font-size:12.5px;cursor:pointer}.btool button.on{border-color:#ffd76a;color:#ffd76a;background:#3a2c1a}
.bgrid2{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.bc2{position:relative;background:linear-gradient(180deg,rgba(40,28,48,.9),rgba(18,12,22,.95));border:1px solid var(--line);border-radius:14px;padding:8px;cursor:pointer;text-align:center;transition:transform .12s,border-color .12s}
.bc2:hover{transform:translateY(-2px);border-color:#ffd76a}.bc2 img{width:100%;aspect-ratio:1;object-fit:contain;border-radius:10px;background:radial-gradient(circle at 50% 60%,rgba(255,210,122,.14),transparent 70%)}
.bc2 b{display:block;font-size:13px;margin-top:4px;line-height:1.2}.bc2 small{color:#bfae8a;font-size:11px}.bc2 .tg{position:absolute;top:8px;left:8px;font-size:10px;font-weight:800;padding:2px 7px;border-radius:999px;background:#5a1a1a;color:#ffd0c0}.bc2 .tg.a{background:#2a4a1a;color:#d0ffc0}.bc2 .tg.w{background:#1a3a5a;color:#c0e0ff}.bc2 .tg.b{background:#5a3a0a;color:#ffe0a0}
.bc2 .kc{position:absolute;top:8px;right:8px;font-size:10px;font-weight:800;color:#9fd86a}
#bestView{position:fixed;inset:0;z-index:80;background:rgba(6,4,10,.94);display:none;padding:calc(12px + env(safe-area-inset-top)) 14px 14px;box-sizing:border-box;overflow:auto}
#bestView .bvw{max-width:1180px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:16px}
@media (max-width:820px){#bestView .bvw{grid-template-columns:1fr}}
#bestView .bvh{max-width:1180px;margin:0 auto 10px;display:flex;align-items:center;gap:10px}#bestView .bvh h2{flex:1;margin:0;font-family:Cinzel,serif;color:var(--gold);font-size:22px}
#bestView .nav{background:#241b2a;border:1px solid var(--line);color:#fff;border-radius:10px;padding:8px 13px;font-weight:800;cursor:pointer;font-size:15px}
#bvCanvasBox{position:relative;border:1px solid var(--line);border-radius:16px;overflow:hidden;background:radial-gradient(circle at 50% 70%,#3a3040,#120c16 75%);aspect-ratio:4/3;touch-action:none}
#bvCanvas{width:100%;height:100%;display:block;cursor:grab}#bvCanvas:active{cursor:grabbing}
#bvAnims{position:absolute;left:10px;bottom:10px;right:10px;display:flex;gap:6px;flex-wrap:wrap}#bvAnims button{background:rgba(20,14,26,.85);border:1px solid var(--line);color:#e9dcc0;border-radius:999px;padding:6px 11px;font-weight:700;font-size:12px;cursor:pointer}#bvAnims button.on{border-color:#ffd76a;color:#ffd76a}
#bvHint{position:absolute;top:10px;left:12px;font-size:11px;color:#bfae8a;pointer-events:none}
.bvInfo{background:rgba(24,16,30,.9);border:1px solid var(--line);border-radius:16px;padding:14px 16px}.bvInfo h4{margin:12px 0 6px;color:var(--gold);font-family:Cinzel,serif;font-size:14px;letter-spacing:.5px}
.bvTags{display:flex;gap:6px;flex-wrap:wrap}.bvTags span{font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;background:#2a2030;border:1px solid var(--line)}
.sbar{display:grid;grid-template-columns:92px 1fr 64px;gap:8px;align-items:center;margin:5px 0;font-size:13px}.sbar .tr{height:10px;border-radius:6px;background:#2a2030;overflow:hidden}.sbar .tr i{display:block;height:100%;border-radius:6px;transition:width .35s}.sbar b{text-align:right;font-variant-numeric:tabular-nums}
.bvLv{display:flex;align-items:center;gap:10px;font-size:13px}.bvLv input{flex:1;accent-color:#ffd76a}
.bvDrops{display:flex;flex-wrap:wrap;gap:6px}.bvDrops span{background:#1c1622;border:1px solid var(--line);border-radius:10px;padding:5px 9px;font-size:12px}
.bvStars{color:#ff8a40;font-size:16px;letter-spacing:2px}`;document.head.appendChild(st);}
buildBestiary=function(){const box=$('bestCards');if(!box)return;box.className='';
  box.innerHTML=`<div class="btool"><input id="bSearch" placeholder="🔎 Buscar criatura…" value="${BV.q}">${BCATS.map(([k,n])=>`<button data-c="${k}" class="${BV.cat===k?'on':''}">${n}</button>`).join('')}</div><div class="bgrid2" id="bGrid"></div>`;
  $('bSearch').oninput=e=>{BV.q=e.target.value;bestGrid();};box.querySelectorAll('.btool button').forEach(b=>b.onclick=()=>{BV.cat=b.dataset.c;box.querySelectorAll('.btool button').forEach(x=>x.classList.toggle('on',x===b));bestGrid();});bestGrid();};
function bestFiltered(){const q=BV.q.trim().toLowerCase();return bestList().filter(id=>(BV.cat==='todos'||bestCat(id)===BV.cat)&&(!q||ET[id].name.toLowerCase().includes(q)));}
function bestGrid(){const L=bestFiltered(),kt=STATS.kt||{};$('bGrid').innerHTML=L.map(id=>{const T=ET[id],c=bestCat(id);const tg=c==='jefes'?'<span class="tg b">JEFE</span>':c==='animales'?'<span class="tg a">ANIMAL</span>':c==='agua'?'<span class="tg w">AGUA</span>':'<span class="tg">MALVOR</span>';
  return `<div class="bc2" data-id="${id}">${tg}${kt[id]?`<span class="kc">✔ ${kt[id]}</span>`:''}<img src="${EPORTRAITS[id]||''}" alt=""><b>${T.name}</b><small>${BLV[id]||''}</small></div>`;}).join('')||'<p class="sub">No hay criaturas con ese nombre.</p>';
  $('bGrid').querySelectorAll('.bc2').forEach(c=>c.onclick=()=>openBest(c.dataset.id));}
// ---------- visor 3D ----------
const BVR={r:null,sc:null,cam:null,model:null,e:null,anim:'idle',yaw:.6,pitch:.15,dist:6,auto:true,raf:0,last:0,center:new THREE.Vector3(),ptrs:new Map(),pd:0,at:0};
function bvInit(){if(BVR.r)return;const cv=$('bvCanvas');BVR.r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});BVR.r.setPixelRatio(Math.min(2,devicePixelRatio||1));BVR.r.outputEncoding=renderer.outputEncoding;BVR.r.toneMapping=renderer.toneMapping;BVR.r.toneMappingExposure=renderer.toneMappingExposure;BVR.r.shadowMap.enabled=true;
  const sc=BVR.sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xfff0dd,0x40304a,.9));const d=new THREE.DirectionalLight(0xffffff,1.3);d.position.set(4,8,5);d.castShadow=true;d.shadow.mapSize.set(1024,1024);const S=d.shadow.camera;S.left=S.bottom=-8;S.right=S.top=8;S.far=40;sc.add(d);BVR.dl=d;
  const rim=new THREE.DirectionalLight(0xa080ff,.7);rim.position.set(-5,4,-6);sc.add(rim);const gr=new THREE.Mesh(new THREE.CircleGeometry(30,48),new THREE.MeshStandardMaterial({color:col('#2a2232'),roughness:1}));gr.rotation.x=-PI/2;gr.receiveShadow=true;sc.add(gr);BVR.gr=gr;
  BVR.cam=new THREE.PerspectiveCamera(35,4/3,.05,400);
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);BVR.ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});BVR.auto=false;});
  cv.addEventListener('pointermove',e=>{const p=BVR.ptrs.get(e.pointerId);if(!p)return;if(BVR.ptrs.size===1){BVR.yaw-=(e.clientX-p.x)*.01;BVR.pitch=clamp(BVR.pitch+(e.clientY-p.y)*.006,-.2,1.2);}else if(BVR.ptrs.size===2){const a=[...BVR.ptrs.values()];const d0=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);p.x=e.clientX;p.y=e.clientY;const b=[...BVR.ptrs.values()];const d1=Math.hypot(b[0].x-b[1].x,b[0].y-b[1].y);BVR.dist=clamp(BVR.dist*d0/Math.max(1,d1),BVR.dmin,BVR.dmax);return;}p.x=e.clientX;p.y=e.clientY;});
  const up=e=>{BVR.ptrs.delete(e.pointerId);};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();BVR.dist=clamp(BVR.dist*(1+Math.sign(e.deltaY)*.1),BVR.dmin,BVR.dmax);},{passive:false});}
function bvModel(id){if(BVR.model){BVR.sc.remove(BVR.model.g);BVR.model=null;}const T=ET[id];let R;
  try{R=T.build(id==='aldeano'?'hacha':undefined);try{decorateEnemy(id,R);detailEnemy(id,R);articulate(id,R);}catch(e){}R.mats=bake(R.g);try{upgradeLook(id,R);}catch(e){}}catch(err){console.error(err);return;}
  R.g.traverse(o=>{if(o.isMesh){o.castShadow=true;o.frustumCulled=false;}});BVR.sc.add(R.g);BVR.model=R;R.mats.forEach(m=>{if(m.emissive)m.userData.e0=m.emissive.clone();});
  BVR.e={type:id,T,R,phase:0,state:'idle',vx:0,vz:0,x:0,z:0,y:0,yaw:0,fy:0,d:10,hp:100,maxHp:100,lvl:1,dmg:1,cd:1,t:1,flash:0,ay:0,vy:0,burn:0,camo:0,camoT:0,home:{x:0,z:0},name:T.name};
  R.g.position.set(0,0,0);R.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(R.g);const sz=bb.getSize(new THREE.Vector3()),ctr=bb.getCenter(new THREE.Vector3());const big=Math.max(sz.x,sz.y,sz.z)||2;
  if(T.swim){R.g.position.y=-bb.min.y+.1;ctr.y+=-bb.min.y+.1;}BVR.center.set(0,ctr.y,0);BVR.dist=big*1.9+1;BVR.dmin=big*.6;BVR.dmax=big*4+4;BVR.pitch=.15;BVR.yaw=.6;BVR.auto=true;
  const S=BVR.dl.shadow.camera;const k=Math.max(4,big);S.left=S.bottom=-k;S.right=S.top=k;S.far=k*6;S.updateProjectionMatrix();BVR.dl.position.set(k*.6,k*1.4,k*.8);}
const BANIMS=[['idle','🧍 Reposo'],['walk','🚶 Caminar'],['run','🏃 Correr'],['atk','⚔️ Atacar'],['hurt','💥 Golpeado']];
const ATK_ST=['wind','atk','windup','strike','slashw','slash','bitew','bite','swipe','slam','charge','claw','breath','spit','leap'];
function bvTick(now){if(!BVR.id){BVR.raf=0;return;}BVR.raf=requestAnimationFrame(bvTick);const dt=Math.min(.05,(now-(BVR.last||now))/1000);BVR.last=now;const box=$('bvCanvasBox');const w=box.clientWidth,h=box.clientHeight;
  if(BVR.r.domElement.width!==Math.round(w*BVR.r.getPixelRatio())){BVR.r.setSize(w,h,false);BVR.cam.aspect=w/Math.max(1,h);BVR.cam.updateProjectionMatrix();}
  const e=BVR.e,R=BVR.model;if(R&&e){const T=e.T,a=BVR.anim;const sp=a==='walk'?Math.min(3,T.speed*.6):a==='run'?T.speed*1.2:0;e.vx=0;e.vz=sp;BVR.at+=dt;
    e.state=a==='atk'?ATK_ST[Math.floor(BVR.at/.45)%ATK_ST.length]:a==='hurt'?(BVR.at%1<.3?'hurt':'chase'):sp>0?'chase':'idle';if(a==='hurt'&&BVR.at%1<dt*1.5)e.flash=.12;e.t=.3;
    try{animEnemy(e,dt);}catch(err){}try{postAnim(e,dt);}catch(err){}R.g.rotation.set(0,0,0);if(!T.swim)R.g.position.set(0,0,0);}
  if(BVR.auto)BVR.yaw+=dt*.35;const c=BVR.center,d=BVR.dist;BVR.cam.position.set(Math.sin(BVR.yaw)*Math.cos(BVR.pitch)*d,c.y+Math.sin(BVR.pitch)*d,Math.cos(BVR.yaw)*Math.cos(BVR.pitch)*d);BVR.cam.lookAt(c);BVR.r.render(BVR.sc,BVR.cam);}
// ---------- ficha ----------
function bestMax(){if(BV.mx)return BV.mx;const L=bestList().map(k=>ET[k]);BV.mx={hp:Math.max(...L.map(T=>T.hp||0)),dmg:Math.max(...L.map(T=>T.dmg||0)),speed:Math.max(...L.map(T=>T.speed||0)),xp:Math.max(...L.map(T=>T.xp||0)),aggro:Math.max(...L.map(T=>T.aggro||0))};return BV.mx;}
function bestInfo(){const id=BV.id,T=ET[id],X=BEXTRA[id]||{},L=BV.lvl,mx=bestMax();const hp=Math.round(T.hp*(1+.25*(L-1))),dmg=Math.round((T.dmg||0)*(1+.16*(L-1))),xp=Math.round((T.xp||0)*(1+.35*(L-1)));
  const bar=(n,v,max,col,txt,log)=>{const f=log?Math.log(1+v)/Math.log(1+max):v/max;return `<div class="sbar"><span>${n}</span><div class="tr"><i style="width:${Math.max(3,Math.min(100,f*100)).toFixed(0)}%;background:${col}"></i></div><b>${txt}</b></div>`;};
  const danger=Math.min(5,Math.max(1,Math.round(1+4*Math.sqrt((Math.log(1+T.hp)/Math.log(1+mx.hp))*((T.dmg||0)/mx.dmg)))));
  const sp=[SPEC[id],SPEC[SPEC2[id]]].filter(Boolean).map(s=>s.n);const kt=(STATS.kt||{})[id]||0;const c=bestCat(id);
  const drops=(T.drops||[]).filter(d=>ITEMS[d[0]]).map(d=>`<span>${ITEMS[d[0]][1]} ${ITEMS[d[0]][0]} <small style="color:#bfae8a">${d[1]===d[2]?d[1]:d[1]+'–'+d[2]} · ${Math.round(d[3]*100)}%</small></span>`).join('');
  $('bvInfo').innerHTML=`<div class="bvTags"><span>${c==='jefes'?'👑 Jefe':c==='animales'?'🦌 Animal':c==='agua'?'🌊 Acuático':'💀 Ejército de Malvor'}</span><span>📍 ${X.zone||T.zone||'—'}</span><span>${BLV[id]||''}</span><span>${kt?'✔ Derrotados: '+kt:'Aún no derrotado'}</span></div>
    <h4>Peligro <span class="bvStars">${'★'.repeat(danger)}${'☆'.repeat(5-danger)}</span></h4>
    <div class="bvLv">Ver al nivel <input id="bvLvl" type="range" min="1" max="100" value="${L}"><b id="bvLvlN">${L}</b></div>
    ${bar('❤️ Vida',hp,mx.hp*(1+.25*(L-1)),'linear-gradient(90deg,#c02020,#ff6040)',hp.toLocaleString(),true)}
    ${bar('⚔️ Daño',dmg,mx.dmg*(1+.16*(L-1)),'linear-gradient(90deg,#c06010,#ffb040)',dmg)}
    ${bar('💨 Velocidad',T.speed||0,mx.speed,'linear-gradient(90deg,#2080c0,#60d0ff)',(T.speed||0).toFixed(1))}
    ${bar('👁️ Alcance de visión',T.aggro||0,mx.aggro,'linear-gradient(90deg,#6040c0,#b080ff)',(T.aggro||0)+' m')}
    ${bar('✨ Experiencia',xp,mx.xp*(1+.35*(L-1)),'linear-gradient(90deg,#40a020,#a0f060)',xp.toLocaleString()+' XP',true)}
    <h4>Comportamiento</h4><div>${X.beh||T.beh||''}</div>
    ${sp.length?`<h4>Habilidades especiales</h4><div class="bvDrops">${sp.map(s=>'<span>✴️ '+s+'</span>').join('')}</div>`:''}
    <h4>Consejo</h4><div style="color:#9fd86a">💡 ${X.tip||T.tip||''}</div>
    ${drops?`<h4>Botín</h4><div class="bvDrops">${drops}</div>`:''}`;
  $('bvLvl').oninput=e=>{BV.lvl=+e.target.value;bestInfo();};}
function openBest(id){BV.id=id;BVR.id=id;if(BV.lvl==null)BV.lvl=Math.max(1,PROG[P.cls]?PROG[P.cls].lvl:1);let v=$('bestView');
  if(!v){v=document.createElement('div');v.id='bestView';($('menu')||document.body).appendChild(v);
    v.innerHTML=`<div class="bvh"><button class="nav" id="bvPrev">◀</button><h2 id="bvName"></h2><button class="nav" id="bvNext">▶</button><button class="nav" id="bvClose">✕ Cerrar</button></div>
      <div class="bvw"><div><div id="bvCanvasBox"><canvas id="bvCanvas"></canvas><div id="bvHint">Arrastra para girar · pellizca o usa la rueda para acercar</div><div id="bvAnims"></div></div></div><div class="bvInfo" id="bvInfo"></div></div>`;
    $('bvClose').onclick=closeBest;$('bvPrev').onclick=()=>stepBest(-1);$('bvNext').onclick=()=>stepBest(1);
    addEventListener('keydown',e=>{if(!BVR.id)return;if(e.code==='Escape'){e.stopImmediatePropagation();closeBest();}else if(e.code==='ArrowLeft')stepBest(-1);else if(e.code==='ArrowRight')stepBest(1);},true);}
  v.style.display='block';bvInit();$('bvName').textContent=ET[id].name;
  $('bvAnims').innerHTML=BANIMS.map(([k,n])=>`<button data-a="${k}" class="${BVR.anim===k?'on':''}">${n}</button>`).join('')+'<button data-a="spin">🔄 Girar</button>';
  $('bvAnims').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.a==='spin'){BVR.auto=!BVR.auto;return;}BVR.anim=b.dataset.a;BVR.at=0;$('bvAnims').querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));});
  bvModel(id);bestInfo();if(!BVR.raf){BVR.last=0;BVR.raf=requestAnimationFrame(bvTick);}}
function stepBest(d){const L=bestFiltered();if(!L.length)return;const i=L.indexOf(BV.id);openBest(L[(i+d+L.length)%L.length]);}
function closeBest(){BVR.id=null;BV.id=null;const v=$('bestView');if(v)v.style.display='none';if(BVR.model){BVR.sc.remove(BVR.model.g);BVR.model=null;}try{bestGrid();}catch(e){}}
{const _tm=toMenu;toMenu=function(){_tm();try{bestGrid();}catch(e){}};}
{const _sg=startGame;startGame=function(){if(BVR.id)closeBest();_sg();};}
// en el mando: B / ○ cierra la ficha
{const _pf=padFrame;padFrame=function(dt){if(BVR.id){const p=getPad();if(p){const b1=pressed(p,1),b4=pressed(p,14)||pressed(p,4),b5=pressed(p,15)||pressed(p,5);if(b1&&!BVR.pb1)closeBest();if(b4&&!BVR.pb4)stepBest(-1);if(b5&&!BVR.pb5)stepBest(1);BVR.pb1=b1;BVR.pb4=b4;BVR.pb5=b5;const rx=dz(p.axes[2]||0);if(rx){BVR.yaw-=rx*dt*3;BVR.auto=false;}}return;}_pf(dt);};}
