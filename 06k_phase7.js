// =====================================================================
//  FASE 7 · ENEMIGOS A TU NIVEL, GUARDIA DE LA MAZMORRA, ENT MALDITO,
//  PULPOS Y CALAMARES DEL RÍO
// =====================================================================
// ---------- niveles dinámicos con mínimo por zona ----------
let lvOn=false;
Object.assign(ET.lobogigante,{ref:12});Object.assign(ET.golemgigante,{ref:12});Object.assign(ET.trollgigante,{ref:12});Object.assign(ET.nessa,{ref:14});
Object.assign(ET.hechicero,{ref:20,hpR:11520,dmgR:96});
function zoneMin(x,z){if(x>DUN_X)return z>350?36:22;if(Math.hypot(x-VOLC.x,z-VOLC.z)<VOLC.r*1.4)return 30;if(Math.hypot(x-HILL.x,z-HILL.z)<HILL.r)return 20;if(x<-DUN_X)return 42;
  if(Math.hypot(x-CAVE.x,z-CAVE.z)<30||Math.hypot(x-ENT_HOME.x,z-ENT_HOME.z)<30||cursedW(x,z)>.3)return 40;
  if(insideWalls(x,z,-2))return 18;if(Math.hypot(x-CASTLE.x,z-CASTLE.z)<150)return 12;
  if(Math.hypot(x-LAKE.x,z-LAKE.z)<45)return 14;return 1;}
const LM=l=>1+.25*(l-1),LD=l=>1+.16*(l-1),LX=l=>1+.35*(l-1);
function desiredLvl(e){if(e.T.animal)return e.lvl0||e.lvl;const zm=zoneMin(e.home.x,e.home.z),pl=PROG[P.cls]?PROG[P.cls].lvl:1;
  const extra=e.T.mini||e.T.boss?3:e.T.general?2:e.elite?1:0;return Math.max(e.lvl0||1,e.T.minL||0,zm+(e.T.mini&&zm>=40?5:0),pl-1+(e.lvlOff||0)+extra);}
function setEnemyLevel(e,L){const T=e.T;let hp,dmg,xp;
  if(T.ref){hp=(T.hpR||T.hp)*LM(L)/LM(T.ref);dmg=(T.dmgR||T.dmg)*LD(L)/LD(T.ref);xp=(T.xpR||T.xp)*LX(L)/LX(T.ref);}
  else{hp=T.hp*LM(L);dmg=T.dmg*LD(L);xp=T.xp*LX(L);}
  if(e.V)dmg*=e.V.dmgM;if(e.elite){hp*=2.2;dmg*=1.35;xp*=2.5;}hp*=1.55;dmg*=1.3;xp*=1.2;
  const f=e.maxHp?e.hp/e.maxHp:1;e.lvl=L;e.maxHp=Math.round(hp);e.hp=Math.max(1,Math.round(e.maxHp*f));e.dmg=dmg;e.xp=Math.round(xp);}
function relevel(e,force){if(e.state==='dead'||e.state==='gone')return;if(e.T.boss&&(BOSS.active||FINAL.active))return;
  if(!force&&!(e.state==='idle'||e.state==='home'||e.state==='dormant'||e.state==='stone')&&e.hp<e.maxHp)return;const L=desiredLvl(e);if(L!==e.lvl||force)setEnemyLevel(e,L);}
let _relvT=0;function relevelAll(force){for(const e of ENEMIES)relevel(e,force);}
function updRelevel(dt){_relvT-=dt;if(_relvT<=0){_relvT=2.5;relevelAll(false);}}

// ---------- guardia de la mazmorra (gólems y trolls) ----------
const GUARDS=[];
function spawnGuards(){const S=STAIRS;const spots=[[-7,4,'golem'],[7,4,'golem'],[-9,-4,'trollcueva'],[9,-4,'trollcueva'],[0,8,'golem'],[-4,-9,'golem'],[4,-9,'trollcueva']];
  spots.forEach(([dx,dz,t])=>{const e=spawnEnemy(t,S.x+dx,S.z+dz,20);e.home={x:S.x+dx,z:S.z+dz};e.guard=true;e.T=Object.assign(Object.create(e.T),{leash:26,aggro:16});GUARDS.push(e);});}

// ---------- Ent Maldito (jefe del Bosque Maldito, nivel 45+) ----------
RELICS.corteza={n:'Corteza del Ent',ic:'🌳',from:'ent',d:'La corteza viva del Ent Maldito: recibes un 15% menos de daño y tienes +120 de vida máxima.'};
const ENT_HOME={x:CURSED.x-6,z:CURSED.z+50};
function mkEnt(){const g=grp(),bark=eM('#3a2a1e',{flatShading:true}),bark2=eM('#2a1e16',{flatShading:true}),moss=eM('#3a4a22',{flatShading:true}),leaf=eM('#4a2a5a',{flatShading:true}),eye=basic(0xffd020),dark=basic(0x0a0604);
  const body=grp();body.position.y=2.2;g.add(body);
  mesh(Cyl(.7,1.05,3.2,9,3),bark,0,.6,0,body);mesh(Cyl(.55,.72,1.4,9),bark2,0,2.6,0,body);for(let i=0;i<7;i++){const a=i/7*TAU;mesh(Box(.12,2.6,.16),bark2,Math.cos(a)*.86,.5,Math.sin(a)*.86,body,0,-a,0);}
  mesh(Sph(.5,8,6),moss,.4,1.6,.55,body).scale.set(1,.5,.6);mesh(Sph(.4,8,6),moss,-.5,-.4,.7,body).scale.set(1,.5,.6);
  const head=grp();head.position.set(0,1.5,.62);body.add(head);for(const s of[-1,1]){mesh(Sph(.17,8,6),dark,s*.28,.15,0,head,0,0,0,false);mesh(Sph(.08,8,6),eye,s*.28,.15,.1,head,0,0,0,false);mesh(Box(.36,.09,.12),bark2,s*.28,.36,.02,head,0,0,-s*.35);}
  const jaw=grp();jaw.position.set(0,-.35,0);head.add(jaw);mesh(Box(.6,.28,.12),dark,0,0,0,jaw,0,0,0,false);for(let i=-2;i<=2;i++)mesh(Cone(.04,.14,4),bark2,i*.12,.1,.05,jaw,PI,0,0,false);
  const crown=grp();crown.position.y=3.2;body.add(crown);for(let i=0;i<7;i++){const a=i/7*TAU,br=grp();br.rotation.set(.5+Math.sin(i)*.3,a,0);crown.add(br);mesh(Cyl(.08,.18,2.2,6),bark,0,1.1,0,br);mesh(new THREE.DodecahedronGeometry(.9+(i%3)*.2,0),leaf,0,2.3,0,br);}
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*1,2.2,0);body.add(a);mesh(Cyl(.28,.22,1.6,7),bark,0,-.8,0,a);const f=grp();f.position.y=-1.6;a.add(f);mesh(Cyl(.22,.14,1.5,7),bark,0,-.75,0,f);for(let k=0;k<4;k++)mesh(Cone(.07,.7,5),bark2,(k-1.5)*.1,-1.7,.1,f,.4,0,(k-1.5)*.35);mesh(Sph(.25,6,5),moss,0,-.3,.15,f);return {a,f};};
  const RA=arm(-1),LA=arm(1);const legs=[];for(let i=0;i<3;i++){const a=i/3*TAU+PI/2,l=grp();l.position.set(Math.cos(a)*.6,-.9,Math.sin(a)*.6);body.add(l);mesh(Cone(.55,1.8,6),bark2,0,-.5,0,l,PI,0,0);legs.push(l);}
  for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Cone(.18,1.2,5),bark2,Math.cos(a)*1.1,-1.8,Math.sin(a)*1.1,body,Math.sin(a)*1.2,0,-Math.cos(a)*1.2);}
  g.scale.setScalar(1.55);return {g,body,head,jaw,RA,LA,legs,crown,mats:[bark,moss],hc:3.6*1.55,hb:6.2*1.55,r:1.6*1.55};}
ET.entmaldito={name:'Ent Maldito',build:()=>scaleR(mkEnt(),1,0xffd020,0x7a40ff),hp:3800,dmg:44,speed:2.3,xp:2200,aggro:24,poise:true,mini:true,key:'ent',ai:'ent',anim:animEnt,turn:2.5,leash:45,respawn:300,ref:12,zone:'Corazón del Bosque Maldito',beh:'El árbol más antiguo del bosque, corrompido por Malvor. Barre con sus ramas, hace brotar raíces bajo tus pies y golpea la tierra.',tip:'Las raíces salen en línea hacia ti: muévete de lado. Es lento: atácalo por la espalda.',drops:[['madera',8,12,1],['esencia',3,5,1],['cristal',2,4,1]]};
ET_IDS3.push('entmaldito');
function animEnt(e,dt,s,amt,st){const R=e.R;R.legs.forEach((l,i)=>l.rotation.x=Math.sin(e.phase+i*2.1)*.25*amt);R.crown.rotation.y=Math.sin(time*.4)*.15;R.crown.rotation.z=Math.sin(time*.7)*.05;
  let ra=-.2+Math.sin(time*.8)*.1,la=-.2,bx=0;if(st==='sweepw'){ra=-2.6;bx=-.1;}else if(st==='sweep'){ra=-.2;bx=.25;}else if(st==='rootw'||st==='roots'){la=ra=-1.4;bx=.15;}else if(st==='slamw'){ra=la=-2.9;}else if(st==='slam'){ra=la=-.1;bx=.35;}
  R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*(st==='sweep'||st==='slam'?20:5));R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,la,dt*(st==='slam'?20:5));R.body.rotation.x=lerp(R.body.rotation.x,bx,dt*5);R.jaw.rotation.x=st.endsWith('w')?.4:.05;}
AI.ent=function(e,dt){if(baseStates(e,dt))return;const f=enrage(e),sp=e.T.speed*f;e.rt=(e.rt==null?3:e.rt)-dt;e.sl=(e.sl==null?7:e.sl)-dt;
  if(e.state==='chase'){if(e.d<7.5&&e.cd<=0){e.state='sweepw';e.t=1/f;halt(e);facePlayer(e);}else if(e.rt<=0&&e.d<26){e.state='rootw';e.t=.8;halt(e);facePlayer(e);}else if(e.sl<=0&&e.d<11){e.state='slamw';e.t=1.3/f;halt(e);e.ring=showRing(e.x,e.z,10,e.t);}else goTo(e,P.pos.x,P.pos.z,sp);}
  else if(e.state==='sweepw'){halt(e);facePlayer(e);if(e.t<=0){e.state='sweep';e.t=.4;frontHit(e,8.5,-.2,e.dmg,12);CAMS(.4);}}
  else if(e.state==='rootw'){halt(e);facePlayer(e);if(e.t<=0){const dx=P.pos.x-e.x,dz=P.pos.z-e.z,l=Math.hypot(dx,dz)||1;for(let i=1;i<=9;i++){const x=e.x+dx/l*i*3,z=e.z+dz/l*i*3;BIGQ.push({x,z,r:2.2,t:.5+i*.12,dmg:e.dmg*.75});showRing(x,z,2.2,.5+i*.12);}e.state='roots';e.t=1;e.rt=rr(5,8)/f;}}
  else if(e.state==='roots'){halt(e);if(e.t<=0){e.state='rec';e.t=.5;}}
  else if(e.state==='slamw'){halt(e);if(e.t<=0){e.ring=null;e.state='slam';e.t=.6;if(e.d<10.3)hurtPlayer(e.dmg*1.1,e.x,e.z,{kb:14});foeSlam(e.x,e.z,7);CAMS(.9);e.sl=rr(8,12)/f;}}
  else if(e.state==='sweep'||e.state==='slam'){halt(e);if(e.t<=0){e.state='rec';e.t=.8;e.cd=rr(1.4,2.2)/f;}}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}};
function buildEntLair(){const L=ENT_HOME,G=new THREE.Group();scene.add(G);addCull(G,L.x,L.z,190);const dk=std('#1e1612',0,.95,{flatShading:true}),gl=std('#2a1a30',0,.9,{flatShading:true});
  for(let i=0;i<9;i++){const a=i/9*TAU,x=L.x+Math.cos(a)*17,z=L.z+Math.sin(a)*17,h=heightAt(x,z),hh=5+R1()*3;mesh(Cyl(.25,.55,hh,6),dk,x,h+hh/2,z,G,rr2(-.25,.25),0,rr2(-.25,.25));for(let k=0;k<3;k++)mesh(Cyl(.06,.14,2.4,5),dk,x,h+hh*.7+k*.6,z,G,1.1,a+k*2,0);addCircle(x,z,.7);}
  for(let i=0;i<14;i++){const a=R1()*TAU,d=4+R1()*10,x=L.x+Math.cos(a)*d,z=L.z+Math.sin(a)*d;mesh(Cone(.25,2,5),gl,x,heightAt(x,z)+.3,z,G,PI/2*(R1()-.5),0,PI/2*(R1()-.5));}
  const ring=new THREE.Mesh(new THREE.RingGeometry(12,12.6,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0x8a40ff,transparent:true,opacity:.3,blending:THREE.AdditiveBlending,depthWrite:false}));ring.position.set(L.x,heightAt(L.x,L.z)+.25,L.z);G.add(ring);bake(G);
  spawnMini('entmaldito',L.x,L.z);}

// ---------- pulpos y calamares que arrastran al jugador ----------
function mkPulpo(kind){const g=grp(),big=kind==='calamar',skin=eM(big?'#d8b0a8':'#7a2a4a',{flatShading:true}),dk=eM(big?'#b07a70':'#4a1a30'),suck=eM(big?'#f0d8d0':'#e0a0b0'),eye=basic(0xffe060),pup=basic(0x0a0604);
  const body=grp();body.position.y=.4;g.add(body);const mantle=mesh(Sph(.7,14,12),skin,0,.9,-.2,body);mantle.scale.set(1,big?1.9:1.35,1);if(big)mesh(Cone(.6,.9,4),dk,0,2.4,-.2,body).scale.set(1.6,1,.3);
  for(let i=0;i<14;i++)mesh(Sph(.07,6,4),dk,Math.cos(i)*.5,.8+Math.sin(i*2.3)*.5,-.2+Math.sin(i)*.5,body,0,0,0,false);
  for(const s of[-1,1]){mesh(Sph(.16,10,8),eye,s*.42,.45,.3,body);mesh(Box(.16,.05,.05),pup,s*.42,.45,.45,body,0,0,0,false);}
  const tents=[];const n=8;for(let i=0;i<n;i++){const a=i/n*TAU,t=grp();t.position.set(Math.cos(a)*.45,.1,Math.sin(a)*.45);t.rotation.y=-a+PI/2;body.add(t);let par=t;const segs=[];const L=(big&&i<2)?7:5;
    for(let k=0;k<L;k++){const sg=grp();sg.position.z=k?.38:0;sg.rotation.x=.25;par.add(sg);const r=.15*(1-k/(L+1))*(big?1.3:1);mesh(Cyl(r*.8,r,.42,6),skin,0,0,.19,sg,PI/2,0,0);if(k%2===0)mesh(Sph(r*.45,5,4),suck,0,-r*.7,.19,sg,0,0,0,false);segs.push(sg);par=sg;}tents.push(segs);}
  const lash=new THREE.Mesh(Cyl(.08,.13,1,6),skin);lash.geometry.translate(0,.5,0);lash.geometry.rotateX(PI/2);lash.visible=false;scene.add(lash);
  const k=big?1.5:1;g.scale.setScalar(k);return {g,body,tents,lash,mats:[skin],hc:.6*k,hb:2*k,r:1.1*k};}
Object.assign(ET,{
  pulpo:{name:'Pulpo del Río',build:()=>mkPulpo('pulpo'),hp:110,dmg:8,speed:4,xp:50,aggro:9,swim:true,turn:6,anim:animPulpo,ai:'pulpo',zone:'Río de las Mareas',beh:'Se esconde en el río. Te atrapa con un tentáculo y te arrastra al agua mientras te aprieta.',tip:'¡Esquiva (botón de rodar) para soltarte, o golpéalo dos veces!',drops:[['carne',2,3,.9],['perla',1,2,.5],['esencia',1,1,.2]]},
  calamar:{name:'Calamar Gigante',build:()=>mkPulpo('calamar'),hp:260,dmg:13,speed:4,xp:120,aggro:12,swim:true,turn:5,anim:animPulpo,ai:'pulpo',zone:'Lago de las Mareas',beh:'Enorme y pálido. Arrastra al jugador desde muy lejos y suelta tinta que ciega.',tip:'No te quedes en la orilla: su tentáculo llega a 12 m.',drops:[['perla',2,4,1],['carne',2,4,1],['cristal',1,2,.5]]}
});
ET_IDS3.push('pulpo','calamar');
function animPulpo(e,dt,s,amt,st){const R=e.R;R.tents.forEach((segs,i)=>segs.forEach((sg,k)=>{sg.rotation.x=.22+Math.sin(time*2.2+i*.8+k*.6)*.18+(st==='grab'?-.1:0);sg.rotation.y=Math.sin(time*1.7+i+k*.4)*.12;}));R.body.rotation.x=Math.sin(time*1.3+e.phase)*.06;}
const GRAB={e:null,t:0,tick:0};
AI.pulpo=function(e,dt){const big=e.type==='calamar',reach=big?12:7.5,ph=heightAt(P.pos.x,P.pos.z),nearW=ph<1.2;
  if(e.state==='hurt'){e.state='chase';}
  if(e.state==='idle'||e.state==='home'){goTo(e,e.home.x+Math.cos(time*.3+e.phase)*3,e.home.z+Math.sin(time*.3+e.phase)*3,1.5);if(P.alive&&nearW&&e.d<reach+3&&!playerSafe&&!(P.invis>0))e.state='chase';return;}
  if(e.state==='chase'){if(!nearW||e.d>reach+10||Math.hypot(e.x-e.home.x,e.z-e.home.z)>30){e.state='home';return;}if(e.d<reach&&e.cd<=0&&!GRAB.e){e.state='wind';e.t=.6;halt(e);facePlayer(e);}else if(e.d>3)goTo(e,P.pos.x,P.pos.z,e.T.speed);else halt(e);}
  else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){if(e.d<reach+1&&!P.dodge&&P.alive){e.state='grab';e.t=big?3:2.4;e.gh=0;GRAB.e=e;GRAB.t=e.t;GRAB.tick=0;showMsg('🐙 ¡Te ha atrapado! <b>Esquiva</b> o golpéalo para soltarte',1.8);
      if(big){for(let i=0;i<40;i++)emit(soft,P.pos.x+rr(-2,2),P.pos.y+rr(.5,2.5),P.pos.z+rr(-2,2),rr(-1,1),rr(0,1),rr(-1,1),1.6,.02,.02,.04,0,3);}}else{e.state='rec';e.t=.6;e.cd=1.5;}}}
  else if(e.state==='grab'){halt(e);facePlayer(e);if(GRAB.e!==e||e.t<=0||!P.alive){releaseGrab(e);}}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}};
function releaseGrab(e){if(GRAB.e===e)GRAB.e=null;e.R.lash.visible=false;e.state='rec';e.t=1;e.cd=rr(3,5);}
function updGrab(dt){const e=GRAB.e;ENEMIES.forEach(o=>{if(o.R.lash&&o!==e)o.R.lash.visible=false;});if(!e)return;
  if(e.state!=='grab'||e.hp<=0){GRAB.e=null;e.R.lash.visible=false;return;}
  const dx=e.x-P.pos.x,dz=e.z-P.pos.z,l=Math.hypot(dx,dz)||1;if(l>1.6)tryMove(dx/l*4.2*dt,dz/l*4.2*dt);
  const L=e.R.lash;L.visible=true;L.position.set(e.x,e.y+.7*(e.R.g.userData.s0||1),e.z);L.lookAt(P.pos.x,P.pos.y+1,P.pos.z);L.scale.set(1,1,Math.hypot(l,P.pos.y+1-L.position.y));
  GRAB.tick-=dt;if(GRAB.tick<=0){GRAB.tick=.5;P.inv=0;hurtPlayer(e.dmg*.6,e.x,e.z,{kb:0});}}
function grabStruggle(){const e=GRAB.e;if(!e)return false;releaseGrab(e);for(let i=0;i<20;i++)emit(soft,P.pos.x,P.pos.y+1,P.pos.z,rr(-3,3),rr(0,3),rr(-3,3),.5,.6,.85,1,6,1);showMsg('¡Te liberaste!',1.2);return true;}
function spawnWorld7(){if(ET.malvor)Object.assign(ET.malvor,{ref:14,hpR:4200,dmgR:92});
  for(let i=0;i<8;i++){const x=-240+i*62+rr2(-8,8),z=riverZ(x)+rr2(-2,2);if(heightAt(x,z)<-.6&&Math.abs(x-BRIDGE.x)>10&&Math.hypot(x,z)<R*.9){const e=spawnEnemy('pulpo',x,z,6);e.home={x,z};}}
  for(let i=0;i<2;i++){const a=i*PI+.8,x=LAKE.x+Math.cos(a)*LAKE.rx*.45,z=LAKE.z+Math.sin(a)*LAKE.rz*.45;const e=spawnEnemy('calamar',x,z,14);e.home={x,z};}
  buildEntLair();spawnGuards();}
