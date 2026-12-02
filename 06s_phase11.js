// =====================================================================
//  FASE 11 · MESA DE TRABAJO CON BOTÍN DE CADA ENEMIGO, SERPIENTE
//  ARTICULADA QUE ESTRANGULA, TORRE MEDIEVAL, AVES LIBRES, MANADAS
//  COORDINADAS, INVOCACIONES DE IGNAR Y MUROS DE ROCA DE LOS GÓLEMS
// =====================================================================
// ---------------- botín único de cada enemigo ----------------
Object.assign(ITEMS,{dientelobo:['Diente de lobo','🦷'],carnepodrida:['Carne podrida','🧟'],colmilloar:['Colmillo de araña','🕷️'],seda:['Seda de araña','🕸️'],tenaza:['Tenaza de cangrejo','🦀'],
  nucleo:['Núcleo rúnico','💠'],magma:['Roca de magma','🌋'],colasal:['Cola de salamandra','🦎'],sangre:['Sangre de vampiro','🩸'],ectoplasma:['Ectoplasma','👻'],cuerotroll:['Cuero de troll','🟤'],
  pluma:['Pluma de tormenta','🪶'],tinta:['Tinta de abismo','🦑'],dientepir:['Diente de piraña','🐟'],cuerno:['Cuerno de dragón','🦏'],trapo:['Estandarte de esbirro','🚩'],
  dientenessa:['Colmillo de Nessa','🐉'],pielserp:['Piel de Vharzul','🐍'],piel_serp:['Piel de Vharzul','🐍'],corazonent:['Corazón del Ent','🌳'],cuernoignar:['Cuerno de Ignar','🔥'],pielfenrok:['Piel de Fenrok','🐺']});
const UNIQUE={lobo:['dientelobo',1,2,.7],lobogigante:['pielfenrok',1,1,1],zombi:['carnepodrida',1,2,.75],arana:['seda',1,3,.8],esqueleto:['hueso',1,3,.8],cangrejo:['tenaza',1,2,.8],golem:['nucleo',1,1,.5],golemgigante:['nucleo',2,4,1],ggolem:['nucleo',1,2,1],
  golemlava:['magma',1,2,.7],salamandra:['colasal',1,1,.6],vampiro:['sangre',1,2,.8],liche:['ectoplasma',2,4,1],espectro:['ectoplasma',1,1,.6],trollcueva:['cuerotroll',1,2,.7],trollgigante:['cuerotroll',4,6,1],
  aguila:['pluma',1,3,.8],ptero:['pluma',1,2,.6],gargola:['piedra',2,3,.8],pulpo:['tinta',1,2,.8],calamar:['tinta',2,3,.9],pirana:['dientepir',1,2,.7],dragon:['cuerno',1,1,.5],dragonmagma:['cuerno',1,2,.6],
  duende:['trapo',1,1,.4],gduende:['trapo',2,3,1],hombrelobo:['pelaje',1,1,.5],globo:['pelaje',2,3,1],nessa:['dientenessa',1,1,1],serpiente:['piel_serp',2,3,1],entmaldito:['corazonent',1,1,1],ignar:['cuernoignar',1,2,1],aldeano:null,jabali:['carne',1,2,.8],ciervo:['cuero',1,2,.8]};
function addUniqueDrops(){for(const k in UNIQUE){const T=ET[k],u=UNIQUE[k];if(!T||!u||!T.drops)continue;if(!T.drops.some(d=>d[0]===u[0]))T.drops.push(u.slice());if(k==='arana'&&!T.drops.some(d=>d[0]==='colmilloar'))T.drops.push(['colmilloar',1,2,.7]);}}
// ---------------- nuevas recetas ----------------
const NEWREC=[
  {k:'daga_nessa',g:'acc',n:'Daga de colmillo de Nessa',ic:'🗡️',d:'Daga para la mano libre: +15% de daño y tus golpes ralentizan.',cost:{dientenessa:1,hierro:6,oro:2000},b:{dmg:1.15,fx:'slow'}},
  {k:'arm_serp',g:'acc',n:'Armadura de piel de Vharzul',ic:'🐍',d:'−12% de daño recibido e INMUNIDAD al veneno.',cost:{piel_serp:3,cuero:10,oro:3000},b:{red:.12,poisonImm:1}},
  {k:'yelmo_ignar',g:'acc',n:'Yelmo de cuerno de Ignar',ic:'⛑️',d:'+120 de vida máxima y tus golpes queman.',cost:{cuernoignar:2,hierro:10,oro:3500},b:{hp:120,fx:'burn'}},
  {k:'manto_ent',g:'acc',n:'Manto de corteza del Ent',ic:'🌳',d:'Recuperas 3 de vida por segundo y −8% de daño recibido.',cost:{corazonent:1,madera:20,oro:2500},b:{regen:3,red:.08}},
  {k:'capa_fenrok',g:'acc',n:'Capa de piel de Fenrok',ic:'🐺',d:'+80 de vida, +8% de velocidad e inmunidad al sangrado.',cost:{pielfenrok:1,cuero:8,oro:1800},b:{hp:80,speed:1.08,bleedImm:1}},
  {k:'brazal_tenaza',g:'acc',n:'Brazales de tenaza',ic:'🦀',d:'−7% de daño recibido y +5% de crítico. Los cangrejos ya no te desarman.',cost:{tenaza:6,hierro:4,oro:900},b:{red:.07,crit:.05,disarmImm:1}},
  {k:'botas_seda',g:'acc',n:'Botas de seda de araña',ic:'🥿',d:'+12% de velocidad y las telarañas no te frenan.',cost:{seda:8,cuero:6,oro:800},b:{speed:1.12,webImm:1}},
  {k:'collar_lobo',g:'acc',n:'Collar de dientes de lobo',ic:'📿',d:'+8% de probabilidad de crítico y +20% de daño crítico.',cost:{dientelobo:10,oro:600},b:{crit:.08,critMul:.2}},
  {k:'guantes_magma',g:'acc',n:'Guanteletes de magma',ic:'🧤',d:'+12% de daño y tus golpes queman.',cost:{magma:6,hierro:6,oro:1500},b:{dmg:1.12,fx:'burn'}},
  {k:'peto_runico',g:'acc',n:'Peto rúnico',ic:'💠',d:'+130 de vida y −6% de daño recibido.',cost:{nucleo:4,piedra:10,oro:1500},b:{hp:130,red:.06}},
  {k:'colgante_ecto',g:'acc',n:'Colgante de ectoplasma',ic:'👻',d:'+60 de maná y +25% de recuperación de maná.',cost:{ectoplasma:6,cristal:3,oro:1200},b:{mana:60,regenM:1.25}},
  {k:'casco_troll',g:'acc',n:'Casco de cuero de troll',ic:'🪖',d:'+90 de vida y −4% de daño recibido.',cost:{cuerotroll:5,hierro:6,oro:1200},b:{hp:90,red:.04}},
  {k:'emplumado',g:'acc',n:'Emplumado de tormenta',ic:'🪶',d:'+15% de daño a distancia y atacas un 6% más rápido.',cost:{pluma:10,madera:6,oro:900},b:{ranged:1.15,atkSpd:1.06}},
  {k:'amuleto_sangre',g:'acc',n:'Amuleto de sangre',ic:'🩸',d:'Recuperas 2 de vida por segundo y +5% de daño.',cost:{sangre:5,cristal:2,oro:1600},b:{regen:2,dmg:1.05}},
  {k:'cota_escamas',g:'acc',n:'Cota de cuernos de dragón',ic:'🛡️',d:'−10% de daño recibido y resistencia al fuego (el fuego aturde menos).',cost:{cuerno:4,escama:6,hierro:8,oro:2200},b:{red:.1,fireRes:1}},
  {k:'bomba_veneno',g:'obj',n:'3 bombas venenosas',ic:'💣',d:'Bombas preparadas con colmillos de araña y carne podrida.',cost:{colmilloar:2,carnepodrida:2,madera:1},give:()=>INV.bomba+=3},
  {k:'flechas_seda',g:'obj',n:'30 flechas de seda',ic:'🏹',d:'Flechas ligeras para la Arquera.',cost:{hueso:3,seda:2},give:()=>{P.arrows=Math.min(heroStats('arquera').cap,P.arrows+30);}},
  {k:'antidoto',g:'obj',n:'Antídoto',ic:'💚',d:'Cura veneno y sangrado y te protege de ellos durante 120 s.',cost:{colasal:1,cristal:1,oro:100},give:()=>{ST.poison=0;ST.bleed=0;P.antiT=120;}},
  {k:'pocion_tinta',g:'obj',n:'3 pociones del abismo',ic:'🧪',d:'Pociones de vida destiladas con tinta.',cost:{tinta:2,carne:2},give:()=>addItem('pocion',3)},
  {k:'elixir_furia',g:'obj',n:'Elixir de furia',ic:'😡',d:'+30% de daño durante 120 s.',cost:{sangre:1,dientelobo:3,oro:200},give:()=>addBuff('fuerza',120)},
  {k:'cuchillos_pir',g:'obj',n:'6 cuchillos de diente',ic:'🔪',d:'Cuchillos arrojadizos hechos con dientes de piraña.',cost:{dientepir:3,madera:1},give:()=>INV.cuchillos+=6}];
NEWREC.forEach(r=>{if(!RECIPES.some(o=>o.k===r.k))RECIPES.push(r);});
{const _hs=heroStats;heroStats=function(id){const s=_hs(id);const X=typeof ACC!=='undefined'?ACC:{};
  for(const r of NEWREC){if(!r.b||!X[r.k])continue;const b=r.b;if(b.dmg)s.dmg*=b.dmg;if(b.hp)s.maxHp+=b.hp;if(b.mana)s.maxMana+=b.mana;if(b.red)s.red=1-(1-s.red)*(1-b.red);if(b.crit)s.crit+=b.crit;if(b.critMul)s.critMul+=b.critMul;
    if(b.speed)s.speed*=b.speed;if(b.regen)s.hpRegen+=b.regen;if(b.regenM)s.regen*=b.regenM;if(b.ranged)s.ranged*=b.ranged;if(b.atkSpd)s.atkSpd*=b.atkSpd;if(b.fx&&!s.fx.includes(b.fx))s.fx=s.fx.concat([b.fx]);}return s;};}
{const _sa=stApply;stApply=function(kind,o={}){const X=typeof ACC!=='undefined'?ACC:{};
  if((kind==='poison')&&(X.arm_serp||P.antiT>0)){dmgNum(P.pos.x,P.pos.y+2.2,P.pos.z,'🐍 Inmune al veneno','miss');return;}
  if(kind==='bleed'&&(X.capa_fenrok||P.antiT>0))return;if(kind==='disarm'&&X.brazal_tenaza){dmgNum(P.pos.x,P.pos.y+2.2,P.pos.z,'🦀 ¡No te desarma!','miss');return;}
  if(kind==='slow'&&X.botas_seda&&o.k<=.45&&!o.coil)return;if(kind==='scorch'&&X.cota_escamas){ST.slow=Math.max(ST.slow,.8);return;}return _sa(kind,o);};}

// ---------------- muros de roca (gólems) ----------------
function removeCircle(o){const k=Math.floor(o.x/CELL)+','+Math.floor(o.z/CELL),a=GRID.get(k);if(a){const i=a.indexOf(o);if(i>=0)a.splice(i,1);}}
const WALLS=[];
function rockWall(x0,z0,ang,n,life){const rk=std('#6a645c',0,.95,{flatShading:true});realSkin(rk,3);const W={parts:[],t:life};
  for(let i=0;i<n;i++){const o=(i-(n-1)/2)*1.6,x=x0+Math.cos(ang)*o,z=z0+Math.sin(ang)*o,h=heightAt(x,z);const m=new THREE.Mesh(rockG(1.1,i*3.3+x,1),rk);m.scale.set(.9,1.7+R1()*.5,.9);m.position.set(x,h-2.5,z);m.castShadow=true;scene.add(m);
    W.parts.push({m,y:h+.9,c:addCircle(x,z,.95)});for(let k=0;k<6;k++)emit(soft,x,h+.2,z,rr(-2,2),rr(1,3),rr(-2,2),.8,.5,.45,.4,0,2);}
  WALLS.push(W);CAMS(.3);return W;}
function updWalls(dt){for(let i=WALLS.length-1;i>=0;i--){const W=WALLS[i];W.t-=dt;for(const p of W.parts){p.m.position.y=lerp(p.m.position.y,W.t>.6?p.y:p.y-3.5,1-Math.exp(-6*dt));}
  if(W.t<=0){W.parts.forEach(p=>{scene.remove(p.m);p.m.geometry.dispose();removeCircle(p.c);});WALLS.splice(i,1);}}}
// el gólem lanza un muro que sale del suelo bajo el jugador o levanta una barrera para proteger a sus aliados
SPEC.muro={n:'Muro de roca',w:.8,r:[3,22],cd:[9,13],f(e){const dx=P.pos.x-e.x,dz=P.pos.z-e.z,a=Math.atan2(dz,dx);
  if(RND()<.5){const W=rockWall(P.pos.x-Math.cos(a)*1.5,P.pos.z-Math.sin(a)*1.5,a+PI/2,4,1.8);for(const p of W.parts)aoeAt(p.m.position.x,p.m.position.z,1.4,.05,e.dmg*.8,{kb:10,col:[.6,.55,.5]});showMsg('🪨 ¡El gólem lanza un muro de roca!',1);}
  else{const d=Math.min(e.d*.45,7);rockWall(e.x+Math.cos(a)*d,e.z+Math.sin(a)*d,a+PI/2,5,9);showMsg('🪨 ¡El gólem levanta una barrera para proteger a los suyos!',1.2);}}};
SPEC2.golem='muro';SPEC2.golemlava='muro';SPEC2.ggolem='muro';SPEC2.golemgigante='muro';SPEC.golemlava2=SPEC.golemlava;
// ---------------- Ignar invoca súbditos ----------------
SPEC.ignar={n:'Llamada del volcán',w:1.2,r:[0,40],cd:[16,22],f(e){const alive=ENEMIES.filter(o=>o.summon&&o.state!=='dead'&&o.state!=='gone').length;if(alive>=6){SPEC.dragon2.f(e);return;}
  const pick=RND(),list=pick<.4?['salamandra','salamandra','golemlava']:pick<.7?['dragonmagma','salamandra']:['trollcueva','golemlava'];showMsg('🔥 ¡Ignar invoca a sus súbditos del volcán!',1.6);CAMS(.6);
  list.forEach((t,i)=>{const a=e.yaw+(i-1)*1.1+PI,x=e.x+Math.sin(a)*8,z=e.z+Math.cos(a)*8;for(let k=0;k<25;k++)emit(sparks,x,heightAt(x,z)+.3,z,rr(-3,3),rr(2,8),rr(-3,3),1,1,.5,.1,8,0);
    const s=spawnEnemy(t,x,z,e.lvl-2,{noVar:true});s.summon=true;s.respawn=1e9;s.state='chase';s.home={x,z};if(t==='trollcueva'){s.R.g.scale.multiplyScalar(1.6);s.R.hc*=1.6;s.R.hb*=1.6;s.R.r*=1.5;s.name='Troll del Volcán';s.maxHp*=2;s.hp=s.maxHp;}});}};
SPEC2.ignar='dragon2';

// ---------------- aves que recorren todo el mapa ----------------
{const f=AI.fly;AI.fly=function(e,dt){if((e.state==='idle'||e.state==='home')&&e.alt!=null){e.rt=(e.rt||0)-dt;
    if(!e.rw||e.rt<=0||Math.hypot(e.rw.x-e.x,e.rw.z-e.z)<6){for(let i=0;i<10;i++){const a=RND()*TAU,r=rr(60,170),x=e.x+Math.cos(a)*r,z=e.z+Math.sin(a)*r;if(Math.hypot(x,z)<R*.95&&!insideWalls(x,z,4)&&Math.hypot(x-CAMP.x,z-CAMP.z)>60){e.rw={x,z};break;}}e.rt=rr(15,30);}
    if(e.rw){const ty=Math.atan2(e.rw.x-e.x,e.rw.z-e.z),o=e.fy;e.fy=angLerp(e.fy,ty,1-Math.exp(-.9*dt));e.turnV=wrapA(e.fy-o)/Math.max(dt,1e-3);const sp=e.T.speed*.75;e.vx=Math.sin(e.fy)*sp;e.vz=Math.cos(e.fy)*sp;}
    e.home={x:e.x,z:e.z};e.alt=lerp(e.alt,(e.T.alt0||7)+4+Math.sin(time*.3+e.phase)*3,1-Math.exp(-.8*dt));if(canAggro(e)){e.state='chase';e.cd=rr(1,2);}return;}return f(e,dt);};}

// ---------------- manadas coordinadas: rodean y atacan a la vez ----------------
const PACKS=[];let packTick=0;const PACK_T={lobo:1,duende:1,hombrelobo:1,zombi:1,esqueleto:1};
function updPacks(dt){packTick-=dt;if(packTick<=0&&P.alive&&mode==='play'){packTick=.5;
    const free=ENEMIES.filter(e=>PACK_T[e.type]&&!e.pack&&e.state==='chase'&&e.d<16&&!(e.T.ai==='esqespada'&&false));const byT={};free.forEach(e=>{const k=e.type==='hombrelobo'?'lobo':e.type;(byT[k]=byT[k]||[]).push(e);});
    for(const k in byT){const L=byT[k];if(L.length<3||PACKS.length>=2)continue;const M=L.slice(0,6),pk={m:M,t:3.2,ph:'ring',a0:RND()*TAU};M.forEach((e,i)=>{e.pack=pk;e.slot=i;});PACKS.push(pk);
      showMsg(k==='lobo'?'🐺 ¡La manada te rodea!':k==='duende'?'⚔️ ¡Los esbirros te rodean!':k==='zombi'?'🧟 ¡Los zombis te cercan!':'💀 ¡Los esqueletos te cercan!',1.3);}}
  for(let i=PACKS.length-1;i>=0;i--){const pk=PACKS[i];pk.t-=dt;pk.m=pk.m.filter(e=>e.state!=='dead'&&e.state!=='gone'&&e.pack===pk);
    if(pk.ph==='ring'&&(pk.t<=0||pk.m.every(e=>e.inSlot))){pk.ph='strike';pk.t=.9;pk.m.forEach(e=>{e.packHit=false;});showRing(P.pos.x,P.pos.z,4.5,.5);}
    else if(pk.ph==='strike'&&pk.t<=0){pk.m.forEach(e=>{e.pack=null;e.inSlot=false;e.cd=rr(1.5,2.5);if(e.state==='packatk'||e.state==='packring')e.state='chase';});PACKS.splice(i,1);}
    if(pk.m.length<2&&PACKS[i]===pk){pk.m.forEach(e=>{e.pack=null;if(e.state==='packring'||e.state==='packatk')e.state='chase';});PACKS.splice(i,1);}}}
function packStep(e,dt){const pk=e.pack;if(!pk)return false;if(e.state==='hurt'||e.state==='dead'||e.state==='spw'||e.state==='sprec')return false;
  const n=pk.m.length,a=pk.a0+e.slot/n*TAU+time*.15,rad=e.type==='zombi'?3.5:5,tx=P.pos.x+Math.cos(a)*rad,tz=P.pos.z+Math.sin(a)*rad;
  if(pk.ph==='ring'){e.state='packring';const d=Math.hypot(tx-e.x,tz-e.z);if(d>.8){goTo(e,tx,tz,e.T.speed*1.15);e.inSlot=false;}else{halt(e);e.inSlot=true;}facePlayerSoft(e);return true;}
  e.state='packatk';if(!e.packHit){goTo(e,P.pos.x,P.pos.z,e.T.speed*2.4);if(e.d<2.6){e.packHit=true;halt(e);frontHit(e,3,-.2,e.dmg*1.25,6);if(e.type==='lobo'||e.type==='hombrelobo')stApply('bleed',{t:2.5});}}else halt(e);return true;}
function facePlayerSoft(e){if(e.d<9)e.fy=Math.atan2(P.pos.x-e.x,P.pos.z-e.z);}
function wrapPack(k){const f=AI[k];if(!f||f._pk)return;const g=function(e,dt){if(e.pack&&packStep(e,dt))return;if(e.state==='packring'||e.state==='packatk')e.state='chase';return f(e,dt);};g._pk=1;AI[k]=g;}

// ---------------- SERPIENTE ARTICULADA (cuerpo continuo que se deforma) ----------------
const SERP_N=58,SERP_M=14,SERP_SP=.55;
function serpRadius(i){const t=i/(SERP_N-1);if(t<.04)return .85;if(t<.2)return lerp(.85,1.3,(t-.04)/.16);return lerp(1.3,.05,Math.pow((t-.2)/.8,1.15));}
function makeSerpTube(){const N=SERP_N,M=SERP_M,pos=new Float32Array(N*(M+1)*3),cA=new Float32Array(N*(M+1)*3),idx=[];
  for(let i=0;i<N;i++)for(let j=0;j<=M;j++){const a=j/M*TAU,k=(i*(M+1)+j)*3,bel=Math.sin(a)<-.45;const dia=Math.abs(Math.sin(i*.55+Math.cos(a)*1.8))<.28&&Math.sin(a)>.1;const v=bel?[1.55,1.45,1.1]:dia?[.38,.36,.22]:[.95+.15*Math.sin(i*1.7+j),1,.9];
    const band=bel&&(i%2===0)?.82:1;cA[k]=v[0]*band;cA[k+1]=v[1]*band;cA[k+2]=v[2]*band;}
  for(let i=0;i<N-1;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;idx.push(a,b,a+1,a+1,b,b+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(cA,3));g.setIndex(idx);
  const mat=new THREE.MeshStandardMaterial({color:col('#3a5a2a'),vertexColors:true,roughness:.55,metalness:.05});realSkin(mat,2);const m=new THREE.Mesh(g,mat);m.frustumCulled=false;m.castShadow=true;m.receiveShadow=true;return m;}
{const old=mkSerpiente;mkSerpiente=function(){const R=old();const chest=grp();R.g.add(chest);R.arms.forEach(A=>{A.a.parent.remove(A.a);chest.add(A.a);});R.segs.forEach(s=>R.g.remove(s));R.segs=[];R.chest=chest;
  R.head.scale.setScalar(1.15);// lengua y mandíbula más vivas, escamas de la capucha
  for(let i=0;i<10;i++)mesh(Cone(.06,.25,4),eM('#1a2a12'),(i-4.5)*.12,.42,-.2-Math.abs(i-4.5)*.03,R.head,-1.2,0,0);return R;};}
const _sv=new THREE.Vector3(),_st=new THREE.Vector3(),_ss=new THREE.Vector3(),_su=new THREE.Vector3(),_up=new THREE.Vector3(0,1,0);
animSerp=function(e,dt,s,amt,st){const R=e.R,g=R.g;g.updateMatrixWorld(true);
  if(!R.tube){R.tube=makeSerpTube();scene.add(R.tube);R.mats.push(R.tube.material);R.tube.material.userData.e0=R.tube.material.emissive.clone();}
  R.tube.visible=g.visible;
  if(!e.trail){e.trail=[];for(let i=0;i<120;i++)e.trail.push({x:e.x-Math.sin(e.yaw)*i*.3,z:e.z-Math.cos(e.yaw)*i*.3});}
  const f0=e.trail[0];if(Math.hypot(e.x-f0.x,e.z-f0.z)>.25){e.trail.unshift({x:e.x,z:e.z});if(e.trail.length>200)e.trail.pop();}
  const pt=d=>{let a=0;for(let i=0;i<e.trail.length-1;i++){const p=e.trail[i],q=e.trail[i+1],l=Math.hypot(q.x-p.x,q.z-p.z);if(a+l>=d){const t=(d-a)/Math.max(l,1e-4);return [lerp(p.x,q.x,t),lerp(p.z,q.z,t)];}a+=l;}const L=e.trail[e.trail.length-1];return [L.x,L.z];};
  if(!e.cen){e.cen=[];for(let i=0;i<SERP_N;i++)e.cen.push(new THREE.Vector3(e.x,e.y,e.z));}
  const coil=st==='coil'||st==='coilw',rest=st==='idle'||st==='home',raise=rest?.55:1,nc=26;
  for(let i=0;i<SERP_N;i++){let tx,ty,tz;const r=serpRadius(i);
    if(coil&&i<nc+6&&st==='coil'){const k=i,a=k*.62+time*.8,rr0=1.15+r*.55;tx=P.pos.x+Math.cos(a)*rr0;tz=P.pos.z+Math.sin(a)*rr0;ty=P.pos.y+3.1-k*.115;}
    else{const p=pt(i*SERP_SP+(coil&&st==='coil'?0:0));const wig=Math.sin(time*(rest?1.5:3.2)-i*.42)*(i>6?.45:0)*(.35+amt);tx=p[0]+Math.cos(e.fy)*wig;tz=p[1]-Math.sin(e.fy)*wig;ty=heightAt(tx,tz)+r*.72+(i<9?(9-i)*.42*raise:0);}
    e.cen[i].lerp(_sv.set(tx,ty,tz),1-Math.exp(-(coil?9:14)*dt));}
  // reconstruir la malla
  const P0=R.tube.geometry.attributes.position.array,M=SERP_M;
  for(let i=0;i<SERP_N;i++){const c=e.cen[i],nx=e.cen[Math.max(0,i-1)],pv=e.cen[Math.min(SERP_N-1,i+1)];_st.subVectors(nx,pv);if(_st.lengthSq()<1e-6)_st.set(0,0,1);_st.normalize();_ss.crossVectors(_st,_up);if(_ss.lengthSq()<1e-6)_ss.set(1,0,0);_ss.normalize();_su.crossVectors(_ss,_st).normalize();
    const r=serpRadius(i),breath=1+Math.sin(time*2-i*.3)*.025;for(let j=0;j<=M;j++){const a=j/M*TAU,ca=Math.cos(a),sa=Math.sin(a),ry=sa<0?.72:.88,k=(i*(M+1)+j)*3;P0[k]=c.x+(_ss.x*ca*r+_su.x*sa*r*ry)*breath;P0[k+1]=c.y+(_ss.y*ca*r+_su.y*sa*r*ry)*breath;P0[k+2]=c.z+(_ss.z*ca*r+_su.z*sa*r*ry)*breath;}}
  R.tube.geometry.attributes.position.needsUpdate=true;R.tube.geometry.computeVertexNormals();R.tube.geometry.computeBoundingSphere();
  // cabeza, pecho y brazos siguen al cuerpo
  const inv=_m4.copy(g.matrixWorld).invert();const c0=e.cen[0],c1=e.cen[3];
  let hp=_sv.copy(c0).addScaledVector(_st.subVectors(c0,c1).normalize(),.9);if(st==='bite')hp.addScaledVector(_st,2.6);if(st==='coil')hp.set(P.pos.x+Math.sin(time*2)*.6,P.pos.y+4,P.pos.z+Math.cos(time*2)*.6);
  R.head.position.lerp(hp.applyMatrix4(inv),1-Math.exp(-(st==='bite'?22:12)*dt));
  const look=(st==='chase'||st==='coil'||st==='bitew'||st==='spitw'||st==='clawq')?_su.set(P.pos.x,P.pos.y+1.4,P.pos.z):_su.copy(c0).addScaledVector(_st,4);R.head.lookAt(look);if(st==='coil')R.head.rotateX(.4);
  R.jaw.rotation.x=lerp(R.jaw.rotation.x,st==='bitew'||st==='spitw'||(st==='coil'&&Math.sin(time*6)>0)?.95:st==='bite'?.1:.06,dt*14);R.tongue.position.z=.9+Math.max(0,Math.sin(time*7))*(rest?.4:.15);
  R.chest.position.copy(e.cen[7]).applyMatrix4(inv);R.chest.lookAt(e.cen[3]);
  R.arms.forEach(A=>{const up=st==='clawq'?-1.6:st==='claw'?.6:st==='coil'?-.9:Math.sin(time*2+A.s)*.15;A.a.rotation.x=lerp(A.a.rotation.x,up,dt*12);A.el.rotation.x=lerp(A.el.rotation.x,st==='clawq'?-.8:st==='claw'?.4:-.25,dt*12);});};
const _m4=new THREE.Matrix4();
ET.serpiente.anim=animSerp;ET.serpiente.build=mkSerpiente;
// estrangulación: se enrosca, muerde o escupe veneno y te suelta
{const f=AI.serpiente;AI.serpiente=function(e,dt){e.co=(e.co==null?8:e.co)-dt;
  if(e.state==='chase'&&e.d<7&&e.co<=0&&P.alive&&!P.dodge){e.state='coilw';e.t=.55;halt(e);facePlayer(e);return;}
  if(e.state==='coilw'){halt(e);facePlayer(e);if(e.t<=0){if(e.d<8.5&&!P.dodge){e.state='coil';e.t=3.8;e.ct=.4;e.ck=0;stApply('slow',{t:3.9,k:.001,coil:true});showMsg('🐍 ¡Vharzul te estrangula! Aguanta: te soltará',1.6);CAMS(.5);}else{e.state='rec';e.t=.6;}e.co=rr(14,20);}return;}
  if(e.state==='coil'){halt(e);e.ct-=dt;if(P.dodge){P.dodge=null;}if(e.ct<=0&&P.alive){e.ct=.85;e.ck++;P.inv=0;if(e.ck%2){if(hurtPlayer(e.dmg*.45,e.x,e.z,{kb:0}))stApply('poison',{t:5,dmg:.016});dmgNum(P.pos.x,P.pos.y+2.6,P.pos.z,'🐍 ¡Mordida!','hurt','#9aff5a');}else{hurtPlayer(e.dmg*.32,e.x,e.z,{kb:0});stApply('daze',{t:1.2});dmgNum(P.pos.x,P.pos.y+2.6,P.pos.z,'💢 ¡Te aprieta!','hurt','#ffb05a');}CAMS(.25);}
    if(e.t<=0||!P.alive){e.state='coilrel';e.t=1.8;ST.slow=0;ST.slowK=1;showMsg('🐍 Te suelta… ¡cúrate y contraataca!',1.4);P.kv.x+=Math.sin(e.yaw)*10;P.kv.z+=Math.cos(e.yaw)*10;}return;}
  if(e.state==='coilrel'){halt(e);if(e.t<=0)e.state='chase';return;}
  return f(e,dt);};}

// ---------------- torre del vigía: más medieval, sin huecos ----------------
function towerDetails(){const T=TW,B=T.B,G=new THREE.Group();scene.add(G);addCull(G,T.x,T.z,400);const rk=std('#5e5850',0,.95,{flatShading:true});realSkin(rk,3);const st=vM('#8a8278');realSkin(st,9);const dk=std('#1a1612',0,.9),wood=vM('#5a3e26');
  const rad=v=>T.R-T.w*v,P2=(v,r,y)=>[T.x+Math.cos(TAU*v)*r,y,T.z+Math.sin(TAU*v)*r];const parts=[],rocks=[];
  // zócalo ancho y contrafuertes
  {const g=new THREE.CylinderGeometry(T.R+1.6,T.R+2.4,3,48,1,true);g.translate(T.x,B-.6,T.z);parts.push(part(g,'#8a8278'));}
  for(let i=0;i<12;i++){const v=i/12+.02;if(v<.07)continue;const r=T.R+.5,y=B+T.rise*Math.max(0,v-1);const p=P2(v,r,0);const gb=Box(1.3,T.rise*v+3.2,1.4);gb.rotateY(-TAU*v);gb.translate(p[0],B-1+(T.rise*v+3.2)/2,p[2]);parts.push(part(gb,'#7a746a'));}
  // tapas de los muros y saeteras
  {const n=(T.U+1)*110;for(let i=0;i<n;i++){const v=(i+.5)/n*(T.U+1),r=rad(v),yt=B+T.rise*Math.min(v,T.U)+1.15;const gb=Box(.85,.14,TAU*r/n*(T.U+1)+.05);gb.rotateY(-TAU*v);const p=P2(v,r,yt+.07);gb.translate(...p);parts.push(part(gb,'#6e685e'));}}
  for(let v=.1;v<1;v+=.045){const p=P2(v,T.R+.37,B+T.rise*v*.5+1.5);const gb=Box(.18,1.1,.3);gb.rotateY(-TAU*v);gb.translate(...p);parts.push(part(gb,'#141210'));}
  const m=new THREE.Mesh(merge(parts),st);m.castShadow=true;m.receiveShadow=true;G.add(m);
  // escombros y piedras caídas
  for(let i=0;i<70;i++){const a=R1()*TAU,r=T.R+1+R1()*5,x=T.x+Math.cos(a)*r,z=T.z+Math.sin(a)*r;if(Math.abs(wrapA(a))<.25)continue;const g=rockG(.25+R1()*.45,i*1.7,0);g.rotateY(R1()*6);g.translate(x,heightAt(x,z)+.1,z);rocks.push(part(g,R1()<.5?'#6a645c':'#7e786e'));}
  for(let i=0;i<40;i++){const v=.12+R1()*(T.U+.7),r=rad(v)-.6-R1()*.4,p=P2(v,r,B+T.rise*Math.min(v,T.U)+.05);const g=rockG(.12+R1()*.2,i,0);g.translate(...p);rocks.push(part(g,'#5a554e'));}
  for(let i=0;i<8;i++){const a=i/8*TAU+.2,x=T.x+Math.cos(a)*(rad(T.U+.5)-1.2),z=T.z+Math.sin(a)*(rad(T.U+.5)-1.2);const g=Box(.9,.5,.8);g.rotateY(a);g.rotateZ(.3);g.translate(x,B+T.rise*T.U+.3,z);rocks.push(part(g,'#6e685e'));}
  const rm=new THREE.Mesh(merge(rocks),rk);rm.castShadow=true;rm.receiveShadow=true;G.add(rm);
  // puerta de madera con herrajes y estandartes en la cima
  {const r0=T.R-T.w*.5,p=P2(0,r0,B);const gate=new THREE.Group();gate.position.set(p[0],B,p[2]);gate.rotation.y=PI/2;G.add(gate);for(const s of[-1,1]){const d=mesh(Box(1.6,4.6,.18),wood,s*1.1,2.3,-.5,gate,0,s*1.2,0);for(let k=0;k<3;k++)mesh(Box(1.6,.12,.2),std('#2a2a2e',.7,.4),s*1.1,.9+k*1.4,-.48,gate,0,s*1.2,0);}}
  for(let i=0;i<5;i++){const a=i/5*TAU+.9,x=T.x+Math.cos(a)*(rad(T.U+.5)-.6),z=T.z+Math.sin(a)*(rad(T.U+.5)-.6),y=B+T.rise*T.U;mesh(Cyl(.07,.07,5,6),eM('#3a2614'),x,y+2.5,z,G);
    const fl=new THREE.PlaneGeometry(1.3,2.2,4,4);fl.translate(.68,0,0);mesh(fl,std(i%2?'#7a1414':'#1a1a4a',0,.8,{side:THREE.DoubleSide}),x,y+3.8,z,G,0,-a,0,false);}
  G.traverse(o=>{if(o.isMesh){o.matrixAutoUpdate=false;o.updateMatrix();}});}

// ---------------- montaje ----------------
function spawnWorld11(){addUniqueDrops();const ks=new Set(['esqespada']);for(const t in PACK_T)ks.add((ET[t]&&ET[t].ai)||t);ks.forEach(k=>{if(AI[k])wrapPack(k);});towerDetails();}
function updPhase11(dt){updWalls(dt);updPacks(dt);if(P.antiT>0)P.antiT-=dt;
  for(const e of ENEMIES)if(e.type==='serpiente'&&e.R.tube){e.R.tube.visible=e.R.g.visible&&e.state!=='gone';if(e.state==='dead'){e.R.tube.position.y-=dt*.5;}else e.R.tube.position.y=0;}}
