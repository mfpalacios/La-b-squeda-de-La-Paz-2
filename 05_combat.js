// =====================================================================
//  JUGADOR, COMBATE Y PROGRESIÓN
// =====================================================================
const SPAWN={x:0,z:CAMP.z+9};
const P={cls:'espadachin',H:null,pos:new THREE.Vector3(SPAWN.x,CAMP_H,SPAWN.z),yaw:PI,vel:new THREE.Vector3(),kv:new THREE.Vector3(),move:0,run:0,spd:0,hp:100,mana:50,st:100,arrows:40,stDelay:0,cd:[0,0,0,0,0],buf:{},thornsT:0,invis:0,invisCd:0,burn:0,throwCd:0,throwSel:'bomba',atk:null,dodge:null,bufAtk:0,inv:0,alive:true,stepPhase:0,inWater:false,stats:null,potCd:0,deadT:0};
const INV={madera:0,cuero:0,colmillo:0,carne:0,hierro:0,oro:0,hueso:0,cristal:0,esencia:0,piedra:0,escama:0,pelaje:0,pocion:3,cuchillos:0,bomba:0,llave:0,pergamino:0,perla:0};
const STATS={kills:0,golems:0,chests:0,trees:0,freed:0,mb:{}};
let gateOpen=false;
const CAM={yaw:PI,pitch:.12,pos:new THREE.Vector3(),shake:0,dist:4.3,up:1.8,side:.95};
const CAMCFG={espadachin:{dist:4.3,up:1.8,side:.95},arquera:{dist:3.9,up:1.75,side:1.05},mago:{dist:4.2,up:1.8,side:1.0},troll:{dist:6.6,up:2.95,side:1.6}};
function CAMS(v){CAM.shake=Math.max(CAM.shake,v);}
let playing=false,time=0,hitstop=0,mode='load';
const input={x:0,y:0,run:false,atkHeld:false};
const isRanged=()=>P.cls==='arquera'||P.cls==='mago';

function selectHero(id,keepPos){
  CLASS_IDS.forEach(k=>HEROES[k].root.visible=false);
  P.cls=id;P.H=HEROES[id];P.H.root.visible=true;setTier(P.H,PROG[id].w);
  P.stats=heroStats(id);P.hp=P.stats.maxHp;P.mana=P.stats.maxMana;P.st=P.stats.maxSt;P.atk=null;P.dodge=null;
  Object.assign(CAM,CAMCFG[id]);
  P.H.body.rotation.set(0,0,0);P.H.body.position.y=.55;
}
function refreshStats(){if(!P.stats)return;const r1=P.hp/P.stats.maxHp,r2=P.mana/P.stats.maxMana;P.stats=heroStats(P.cls);P.hp=Math.round(P.stats.maxHp*r1);P.mana=Math.round(P.stats.maxMana*r2);}

// ---------- XP y niveles ----------
function gainXP(n,x,y,z){
  const pr=PROG[P.cls];pr.xp+=n;if(x!==undefined)dmgNum(x,y+.4,z,'+'+n+' XP','xp');
  let up=0;while(pr.xp>=xpNeed(pr.lvl)){pr.xp-=xpNeed(pr.lvl);pr.lvl++;pr.sp+=2;up++;}
  if(up){P.stats=heroStats(P.cls);P.hp=P.stats.maxHp;P.mana=P.stats.maxMana;P.st=P.stats.maxSt;showLevelUp(pr.lvl,up);
    for(let i=0;i<50;i++){const a=RND()*TAU;emit(sparks,P.pos.x+Math.cos(a)*.8,P.pos.y+RND()*2.2,P.pos.z+Math.sin(a)*.8,Math.cos(a)*1.5,rr(2,5),Math.sin(a)*1.5,1.2,1,.8,.3,2,1);}
    updObjectives();saveSoon();}
}
function addItem(id,n){
  if(id==='flechas'){P.arrows=Math.min(heroStats('arquera').cap,P.arrows+n);}
  else if(id==='mana'){P.mana=Math.min(P.stats.maxMana,P.mana+40);toast('💧 +40 de maná','r');return;}
  else if(id==='pocion'){const cap=potCap(),room=Math.max(0,cap-INV.pocion),add=Math.min(room,n);INV.pocion+=add;if(add<n){INV.oro+=(n-add)*15;toast('🎒 Bolsa llena: +'+((n-add)*15)+' de oro');if(!add)return;}n=add;}
  else INV[id]=(INV[id]||0)+n;
  const it=ITEMS[id];toast(it[1]+' +'+n+' '+it[0],id==='oro'?'':id==='pocion'?'g':'');
}
const orbs=[];
function lootOrbs(x,y,z,n){for(let i=0;i<n;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:i%3?0xffd27a:0xb080ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.scale.set(.6,.6,1);s.position.set(x,y,z);scene.add(s);orbs.push({s,v:new THREE.Vector3(rr(-3,3),rr(3,6),rr(-3,3)),t:0});}}
function updOrbs(dt){for(let i=orbs.length-1;i>=0;i--){const o=orbs[i];o.t+=dt;const tx=P.pos.x,ty=P.pos.y+1.2,tz=P.pos.z;
  if(o.t<.35){o.v.y-=9*dt;o.s.position.addScaledVector(o.v,dt);}else{_v1.set(tx-o.s.position.x,ty-o.s.position.y,tz-o.s.position.z);const d=_v1.length();o.s.position.addScaledVector(_v1.normalize(),Math.min(d,dt*(10+o.t*25)));if(d<.4){scene.remove(o.s);o.s.material.dispose();orbs.splice(i,1);}}
  if(o.t>3){scene.remove(o.s);o.s.material.dispose();orbs.splice(i,1);}}}

// ---------- recibir daño ----------
function hurtPlayer(dmg,fx,fz,o={}){
  if(!P.alive||mode!=='play')return false;
  if(P.inv>0)return false;
  if(P.dodge){dmgNum(P.pos.x,P.pos.y+2.2,P.pos.z,'¡Esquivado!','miss');return false;}
  if(o.el&&REL.piel){dmgNum(P.pos.x,P.pos.y+2.2,P.pos.z,'🐺 ¡Inmune!','miss');P.inv=.3;if(o.el==='fire'||o.el===true)stApply('scorch');return false;}
  thornsHit(dmg,fx,fz);if(P.invis>0)breakInvis();
  const d=Math.max(1,Math.round(dmg*(1-P.stats.red)*rr(.9,1.1)));
  P.hp-=d;P.inv=.5;
  if(P.cls!=='troll'){const dx=P.pos.x-fx,dz=P.pos.z-fz,l=Math.hypot(dx,dz)||1;P.kv.set(dx/l*(o.kb||6),0,dz/l*(o.kb||6));if(P.atk&&P.atk.kind!=='spec')P.atk=null;}
  dmgNum(P.pos.x,P.pos.y+2,P.pos.z,'-'+d,'hurt');
  const h=$('hurt');h.style.transition='none';h.style.opacity=1;requestAnimationFrame(()=>{h.style.transition='opacity .5s';h.style.opacity=0;});
  CAMS(.35);
  if(P.hp<=0){P.hp=0;die();}
  return true;
}
function die(){P.alive=false;P.atk=null;P.dodge=null;P.deadT=0;setTimeout(()=>{if(!P.alive){showScreen('dead');}},1600);}
function revive(){
  P.alive=true;const sp=reviveSpot();P.pos.set(sp.x,heightAt(sp.x,sp.z),sp.z);P.yaw=sp.yaw;CAM.yaw=sp.yaw;P.hp=P.stats.maxHp;P.mana=P.stats.maxMana;P.st=P.stats.maxSt;P.inv=2;
  P.H.body.rotation.set(0,0,0);P.H.body.position.y=.55;hideScreen('dead');
  ENEMIES.forEach(e=>{if(e.state!=='dead'&&e.state!=='gone'&&e.state!=='idle'&&e.state!=='freed'&&!e.T.boss){e.state='home';e.called=false;}});if(BOSS.active)resetBoss();resetBigFoes();P.burn=0;
  showMsg('Descansaste en el campamento. ¡De nuevo a la aventura!',3);
}

// ---------- objetivos ----------
const objDone={};
function updObjectives(){
  const mb=STATS.mb||{},nmb=(mb.lobo?1:0)+(mb.golem?1:0);
  const list=[
    ['minis',`Derrota a los jefes del bosque (${nmb}/2)`,nmb>=2],
    ['trollg','Vence al Troll Gigante de la cueva',!!mb.troll],
    ['nessa','Vence a Nessa, la serpiente del Lago de las Mareas',!!mb.nessa],
    ['gen','Derrota a 3 generales ('+Math.min(3,STATS.gen||0)+'/3)',(STATS.gen||0)>=3],
    ['ent','Vence al Ent Maldito (Bosque Maldito, Nv 45+)',!!mb.ent],
    ['ignar','Vence a Ignar dentro del volcán (Nv 50+)',!!mb.ignar],
    ['serp','Sube la Torre del Vigía y vence a la Serpiente (Nv 40+)',!!mb.serpiente],
    ['reliq','Consigue las 6 reliquias de los jefes ('+Object.keys(REL).length+'/6)',Object.keys(REL).length>=6],
    ['guard','Derrota a la guardia de gólems y trolls de la mazmorra',GUARDS.length>0&&GUARDS.every(g=>g.state==='dead'||g.state==='gone')||FINAL.entered],
    ['llave','Vence a Sylvaran (👑 trono) y consigue la llave',INV.llave>0||FINAL.entered],
    ['mazmorra','Entra en la mazmorra del castillo',FINAL.entered],
    ['malvor','Derrota a Malvor y recupera la Poción',FINAL.dead]];
  OBJLIST=list;const all=list.every(l=>l[2]);
  list.forEach(l=>{if(l[2]&&!objDone[l[0]]){objDone[l[0]]=true;if(playing)toast('✅ Objetivo cumplido','g');}});
  $('obj').innerHTML='<b>FASE 15 · AGUA, CIELO Y BOSQUE</b>'+list.map(l=>`<div class="${l[2]?'done':''}">${l[1]}</div>`).join('')+(all?'<div style="color:#ffd27a;margin-top:4px">¡La Paz está a salvo!</div>':'');
}

// ---------- apuntar (arquera y mago) ----------
const _aimDir=new THREE.Vector3(),_aimP=new THREE.Vector3(),_cv=new THREE.Vector3();
let aimLock=null;
function computeAim(){
  camera.getWorldDirection(_aimDir);aimLock=null;let best=.13;
  const test=(x,y,z,o)=>{_cv.set(x-camera.position.x,y-camera.position.y,z-camera.position.z);const al=_cv.dot(_aimDir);if(al<3||al>55)return;const perp=_cv.addScaledVector(_aimDir,-al).length()/al;if(perp<best){best=perp;aimLock=o;}};
  for(const e of ENEMIES){if(e.d>55||e.state==='dead'||e.state==='gone')continue;test(e.x,e.y+e.R.hc,e.z,e);}
  for(const d of dummies)if(!d.dead)test(d.x,d.y+d.hc,d.z,d);
  if(aimLock){const o=aimLock;_aimP.set(o.x,(o.y)+(o.R?o.R.hc:o.hc),o.z);return _aimP;}
  for(let t=3;t<70;t+=1.5){_aimP.copy(camera.position).addScaledVector(_aimDir,t);if(_aimP.y<heightAt(_aimP.x,_aimP.z))return _aimP;}
  return _aimP.copy(camera.position).addScaledVector(_aimDir,70);
}

// ---------- proyectiles ----------
const PROJ=[];let knifeGeo,arrowGeo,boltMat,orbMatE,rockGeo;
function projAssets(){
  arrowGeo=merge([part(Cyl(.012,.012,.8,4),'#6a4a2a',M4(0,0,0,PI/2,0,0)),part(Cone(.03,.1,4),'#c8ccd2',M4(0,0,.44,PI/2,0,0)),part(Box(.006,.06,.12),'#e8e0d0',M4(0,0,-.34)),part(Box(.06,.006,.12),'#e8e0d0',M4(0,0,-.34))]);
  rockGeo=new THREE.DodecahedronGeometry(.45,0);knifeGeo=merge([part(Box(.05,.012,.3),'#e8e0d0',M4(0,0,.12)),part(Box(.04,.03,.14),'#5a3a20',M4(0,0,-.08))]);
}
function spawnProj(kind,from,vel,o){
  let m;
  if(kind==='arrow'||kind==='earrow'){m=new THREE.Mesh(arrowGeo,vegMat);}
  else if(kind==='knife'){m=new THREE.Mesh(knifeGeo,vegMat);}
  else if(kind==='bomb'){m=new THREE.Mesh(Sph(.18,10,8),std('#1a1a1a',.3,.5));const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa030,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));f.position.y=.22;f.scale.set(.5,.5,1);m.add(f);}
  else if(kind==='fenix'){m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.scale.set(1.8,1.8,1);}
  else if(kind==='xbolt'){m=new THREE.Mesh(arrowGeo,vegMat);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff6020,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(1.2,1.2,1);gl.position.z=.4;m.add(gl);}
  else if(kind==='rock'){m=new THREE.Mesh(rockGeo,std('#6a6560',0,.9,{flatShading:true}));m.castShadow=true;}
  else{const c=kind==='bolt'?0x6affb0:0xb050ff;m=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));m.scale.set(kind==='bolt'?1.1:1.3,kind==='bolt'?1.1:1.3,1);
    const core=new THREE.Mesh(Sph(.12,8,6),basic(kind==='bolt'?0xd8fff0:0xf0d0ff));m.add(core);}
  m.position.copy(from);scene.add(m);
  const p=Object.assign({kind,m,pos:from.clone(),vel:vel.clone(),life:4,g:0,owner:'player',dmg:10,stuck:0},o);PROJ.push(p);return p;
}
function fireArrow(target,yawOff,mult){
  P.H.muzzle.getWorldPosition(_v1);_v1.y+=.05;
  const dir=_v2.subVectors(target,_v1);const dist=dir.length();dir.normalize();
  if(yawOff){const a=yawOff,c=Math.cos(a),s=Math.sin(a),x=dir.x*c+dir.z*s,z=-dir.x*s+dir.z*c;dir.x=x;dir.z=z;}
  const xb=PROG.arquera.w>0,sp=xb?62:48,g=xb?3:5;const v=dir.multiplyScalar(sp);v.y+=.5*g*(dist/sp);
  spawnProj('arrow',_v1,v,{g,dmg:P.stats.dmg*(mult||1),life:3});
}
function fireBolt(target){
  P.H.muzzle.getWorldPosition(_v1);const dir=_v2.subVectors(target,_v1).normalize().multiplyScalar(28);
  const pr=spawnProj('bolt',_v1,dir,{dmg:P.stats.dmg,life:2.2});const k=1+PROG.mago.w*.35;pr.m.scale.multiplyScalar(k);
}
function enemyShoot(e,kind){
  const from=new THREE.Vector3(e.x,e.y+(kind==='rock'?3.4:e.R.hc+.3),e.z);
  const tt=kind==='rock'?1.1:e.d/24;const tx=P.pos.x+P.vel.x*tt*.6,tz=P.pos.z+P.vel.z*tt*.6,ty=P.pos.y+1.1;
  if(kind==='earrow'){const g=6,sp=24,dx=tx-from.x,dz=tz-from.z,dy=ty-from.y,d=Math.hypot(dx,dz),t=d/sp;const v=new THREE.Vector3(dx/t,dy/t+.5*g*t,dz/t);spawnProj('earrow',from,v,{g,owner:'enemy',dmg:e.dmg,life:3});}
  else if(kind==='orb'){const v=new THREE.Vector3(tx-from.x,ty-from.y,tz-from.z).normalize().multiplyScalar(8);spawnProj('orb',from,v,{owner:'enemy',dmg:e.dmg,life:5,homing:1.7});}
  else{const g=18,t=1.1,v=new THREE.Vector3((tx-from.x)/t,(heightAt(tx,tz)+.4-from.y)/t+.5*g*t,(tz-from.z)/t);spawnProj('rock',from,v,{g,owner:'enemy',dmg:e.dmg*.8,life:3});showRing(tx,tz,2.4,1.1);}
}
function projHitTarget(p){
  // devuelve el primer objetivo tocado por un proyectil del jugador
  for(const e of ENEMIES){if(e.d>70||e.state==='dead'||e.state==='gone')continue;const dy=p.pos.y-(e.y+e.R.hc),dd=Math.hypot(p.pos.x-e.x,p.pos.z-e.z);if(dd<e.R.r+.25&&Math.abs(dy)<e.R.hb*.55)return {k:'e',o:e};}
  for(const d of dummies){if(d.dead)continue;if(Math.hypot(p.pos.x-d.x,p.pos.z-d.z)<.45&&p.pos.y>d.y&&p.pos.y<d.y+2.2)return {k:'d',o:d};}
  let tr=null;nearCircles(p.pos.x,p.pos.z,c=>{if(tr||!c.ref||!c.ref.alive||c.r<=0)return;if(Math.hypot(p.pos.x-c.x,p.pos.z-c.z)<c.r+.15&&p.pos.y<c.ref.y+4*c.ref.s)tr={k:'t',o:c.ref};});
  return tr;
}
function updProj(dt){
  for(let i=PROJ.length-1;i>=0;i--){const p=PROJ[i];p.life-=dt;
    if(p.stuck>0){p.stuck-=dt;if(p.stuck<=0){kill(i);}continue;}
    if(p.homing&&P.alive){_v1.set(P.pos.x-p.pos.x,P.pos.y+1.1-p.pos.y,P.pos.z-p.pos.z).normalize().multiplyScalar(p.vel.length());p.vel.lerp(_v1,Math.min(1,p.homing*dt));}
    p.vel.y-=p.g*dt;
    // sub-pasos para que los proyectiles rápidos no atraviesen a los enemigos
    const n=Math.max(1,Math.ceil(p.vel.length()*dt/.35));let hitT=null;
    for(let k=0;k<n;k++){p.pos.addScaledVector(p.vel,dt/n);if(p.owner==='player'){hitT=projHitTarget(p);if(hitT)break;}}
    p.m.position.copy(p.pos);
    if(p.kind==='arrow'||p.kind==='earrow'||p.kind==='xbolt'){p.m.lookAt(_v1.copy(p.pos).add(p.vel));if(p.kind==='xbolt'&&RND()<.8)emit(soft,p.pos.x,p.pos.y,p.pos.z,0,0,0,.3,1,.4,.1,0,0);}
    else if(p.kind==='rock'||p.kind==='bomb'){p.m.rotation.x+=dt*5;p.m.rotation.z+=dt*3;}
    else if(p.kind==='knife'){p.m.lookAt(_v1.copy(p.pos).add(p.vel));p.m.rotateX(time*30);}
    else if(p.kind==='fenix'){for(let k=0;k<3;k++)emit(soft,p.pos.x,p.pos.y,p.pos.z,rr(-.5,.5),rr(0,1),rr(-.5,.5),.4,p.ice?.5:1,p.ice?.85:.4,p.ice?1:.1,0,1);forTargets(p.pos.x,p.pos.z,1.6,(h,dd)=>{if(p.pierce.has(h.o)||Math.abs(p.pos.y-((h.o.y||0)+1))>2.5)return;p.pierce.add(h.o);const r=rollDmg(p.dmg);applyHit(h,r.v,{kx:p.vel.x/50,kz:p.vel.z/50,kb:4,crit:r.crit,col:'#ff9a4a'});if(h.k==='e'){if(p.ice){stunEnemy(h.o,2.2);h.o.frozen=2.2;}else h.o.burn=4;}});if(p.life<=0){kill(i);}continue;}
    else if(RND()<.8)emit(soft,p.pos.x,p.pos.y,p.pos.z,rr(-.3,.3),rr(-.3,.3),rr(-.3,.3),.35,p.kind==='bolt'?.3:.5,p.kind==='bolt'?1:.2,p.kind==='bolt'?.6:.9,0,1);
    if(p.owner==='player'){const h=hitT;if(h){if(p.kind==='xbolt'){explodeX(p);kill(i);continue;}if(p.kind==='bomb'){explodeBomb(p);kill(i);continue;}if(p.stunT&&h.k==='e')stunEnemy(h.o,p.stunT);hitByProj(p,h);if(p.kind==='bolt')explodeBolt(p,h.o);kill(i);continue;}}
    else if(P.alive){const dd=Math.hypot(p.pos.x-P.pos.x,p.pos.z-P.pos.z),dy=p.pos.y-(P.pos.y+1);if(dd<(p.kind==='rock'?1:.65)&&Math.abs(dy)<1.2){if(hurtPlayer(p.dmg,p.pos.x-p.vel.x,p.pos.z-p.vel.z,{el:p.el})&&p.onHit)p.onHit();if(p.kind!=='earrow')burst(p);kill(i);continue;}}
    const gh=heightAt(p.pos.x,p.pos.z);
    if(p.pos.y<gh||(p.pos.y<0&&gh<0)){if(p.kind==='xbolt'){explodeX(p);kill(i);continue;}if(p.kind==='bomb'){explodeBomb(p);kill(i);continue;}if(p.kind==='knife'){kill(i);continue;}if(p.kind==='arrow'||p.kind==='earrow'){p.stuck=3;p.pos.y=Math.max(p.pos.y,gh);}else{if(p.kind==='bolt')explodeBolt(p,null);else{burst(p);if(p.kind==='rock'){const d=Math.hypot(P.pos.x-p.pos.x,P.pos.z-p.pos.z);if(d<2.4)hurtPlayer(p.dmg,p.pos.x,p.pos.z,{kb:8});CAMS(.25);}}kill(i);}continue;}
    if(p.life<=0)kill(i);
  }
  function kill(i){const p=PROJ[i];scene.remove(p.m);if(p.m.material&&p.m.material!==vegMat)p.m.material.dispose();PROJ.splice(i,1);}
}
function burst(p){const c=p.kind==='orb'?[.6,.25,1]:[.5,.45,.4];for(let i=0;i<18;i++)emit(p.kind==='rock'?soft:sparks,p.pos.x,p.pos.y,p.pos.z,rr(-4,4),rr(0,4),rr(-4,4),.5,c[0],c[1],c[2],8,2);}
function rollDmg(base){const crit=RND()<P.stats.crit;return {v:Math.max(1,Math.round(base*rr(.9,1.15)*(crit?P.stats.critMul:1))),crit};}
function hitByProj(p,h){
  const r=rollDmg(p.dmg);const l=p.vel.length()||1;const kx=p.vel.x/l,kz=p.vel.z/l;
  applyHit(h,r.v,{kx,kz,kb:p.kind==='bolt'?2:3,crit:r.crit});if(p.kind==='arrow'||p.kind==='bolt'){weaponFx(h);if(P.stats.fx.includes('fireboom')&&p.kind==='arrow'){p.boom=1.9;p.burn=true;explodeX(Object.assign({},p,{dmg:p.dmg*.5}));}}
  for(let i=0;i<10;i++)emit(sparks,p.pos.x,p.pos.y,p.pos.z,rr(-3,3)-kx*2,rr(0,3),rr(-3,3)-kz*2,.35,1,.8,.4,10,1);
  hitstop=Math.max(hitstop,.03);
}
function explodeBolt(p,direct){
  for(let i=0;i<26;i++){const a=RND()*TAU,b=RND()*PI;emit(sparks,p.pos.x,p.pos.y,p.pos.z,Math.cos(a)*Math.sin(b)*6,Math.cos(b)*6,Math.sin(a)*Math.sin(b)*6,.45,.4,1,.6,4,2);}
  for(let i=0;i<8;i++)emit(big,p.pos.x,p.pos.y,p.pos.z,rr(-1,1),rr(-1,1),rr(-1,1),.35,.15,.5,.3,0,2);
  forTargets(p.pos.x,p.pos.z,P.stats.splash,(h,dd)=>{if(h.o===direct||h.k==='t')return;const r=rollDmg(p.dmg*.55);applyHit(h,r.v,{kx:(h.o.x-p.pos.x)/(dd||1),kz:(h.o.z-p.pos.z)/(dd||1),kb:3,crit:r.crit});});
}

// ---------- aplicar golpes ----------
function forTargets(x,z,r,fn){
  for(const e of ENEMIES){if(e.d>80||e.state==='dead'||e.state==='gone')continue;const dd=Math.hypot(e.x-x,e.z-z);if(dd<r+e.R.r)fn({k:'e',o:e},dd);}
  for(const d of dummies){if(d.dead)continue;const dd=Math.hypot(d.x-x,d.z-z);if(dd<r+.4)fn({k:'d',o:d},dd);}
  nearCircles(x,z,c=>{if(!c.ref||!c.ref.alive||c.r<=0)return;const dd=Math.hypot(c.x-x,c.z-z);if(dd<r+c.r)fn({k:'t',o:c.ref},dd);});
}
function applyHit(h,v,o){
  if(h.k==='e')damageEnemy(h.o,v,o);
  else if(h.k==='d')damageDummy(h.o,v,o);
  else damageTree(h.o,v);
}
function damageDummy(d,v,o){d.hp-=v;d.flash=.12;d.barT=3;d.tv.x+=(o.kx||0)*2.5;d.tv.y+=(o.kz||0)*2.5;dmgNum(d.x,d.y+2.4,d.z,v,o.crit?'big':'');if(d.hp<=0)breakDummy(d);}
function damageTree(t,v){t.hp-=v;for(let i=0;i<6;i++)emit(soft,t.x+rr(-1,1),t.y+rr(2.5,5)*t.s,t.z+rr(-1,1),rr(-1,1),rr(-1,0),rr(-1,1),.9,.12,.25,.08,2,1);
  if(t.hp<=0){chopTree(t,P.pos.x,P.pos.z);STATS.trees++;addItem('madera',2+(RND()<.5?1:0));gainXP(6,t.x,t.y+3,t.z);updObjectives();}}
function meleeHit(reach,arcCos,mult,o={}){
  const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);let any=false;
  forTargets(P.pos.x,P.pos.z,reach,(h,dd)=>{const ox=h.o.x-P.pos.x,oz=h.o.z-P.pos.z;if(dd>1.2&&arcCos>-1&&(ox*fx+oz*fz)/dd<arcCos)return;
    const r=rollDmg(P.stats.dmg*mult);const nx=ox/(dd||1),nz=oz/(dd||1);applyHit(h,r.v,{kx:nx,kz:nz,kb:o.kb||4,heavy:o.heavy,launch:o.launch,crit:r.crit});weaponFx(h);any=true;
    const hx=h.o.x-nx*.3,hy=(h.o.y||0)+(h.k==='e'?h.o.R.hc:h.k==='d'?1.35:2),hz=h.o.z-nz*.3;
    for(let i=0;i<(o.heavy?30:18);i++){const a=RND()*TAU,sp=3+RND()*6;emit(sparks,hx,hy,hz,Math.cos(a)*sp-nx*2,RND()*5,Math.sin(a)*sp-nz*2,.35+RND()*.35,1,.75,.35,14,1.5);}});
  if(any){hitstop=Math.max(hitstop,o.heavy?.1:.055);CAMS(o.heavy?.5:.22);}
  return any;
}
function slamFx(x,z,r,c){const y=heightAt(x,z)+.15;for(let i=0;i<40;i++){const a=i/40*TAU;emit(soft,x,y,z,Math.cos(a)*r*1.6,.6,Math.sin(a)*r*1.6,.55,c[0],c[1],c[2],0,4);}for(let i=0;i<16;i++)emit(sparks,x,y,z,rr(-4,4),rr(4,8),rr(-4,4),.6,1,.6,.25,14,1);}

// ---------- acciones ----------
function camBasis(){return {fx:Math.sin(CAM.yaw),fz:Math.cos(CAM.yaw),rx:-Math.cos(CAM.yaw),rz:Math.sin(CAM.yaw)};}
function inputDirYaw(){if(Math.hypot(input.x,input.y)<.2)return null;const f=camBasis();return Math.atan2(f.rx*input.x+f.fx*input.y,f.rz*input.x+f.fz*input.y);}
function autoTarget(range){let best=null,bd=1e9;const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);
  for(const e of ENEMIES){if(e.d>range||e.state==='dead'||e.state==='gone')continue;const dx=e.x-P.pos.x,dz=e.z-P.pos.z,dd=e.d;const dot=(dx*fx+dz*fz)/(dd||1);if(dd<3||dot>.2){const sc=dd-dot*2;if(sc<bd){bd=sc;best=e;}}}
  for(const d of dummies){if(d.dead)continue;const dx=d.x-P.pos.x,dz=d.z-P.pos.z,dd=Math.hypot(dx,dz);if(dd>range)continue;const dot=(dx*fx+dz*fz)/(dd||1);if(dd<3||dot>.2){const sc=dd-dot*2;if(sc<bd){bd=sc;best=d;}}}
  if(best)P.yaw=Math.atan2(best.x-P.pos.x,best.z-P.pos.z);}
function lowBar(id){const e=$(id);e.classList.remove('low');void e.offsetWidth;e.classList.add('low');}
function startMelee(stage){const St=meleeSet()[stage];if(P.st<St.cost*.5){lowBar('stB');return false;}
  P.st=Math.max(0,P.st-St.cost);P.stDelay=.8;P.atk={kind:'melee',stage,t:0,dur:St.dur,hit:false,queued:false,from:Object.assign({},P.H.pose)};
  const iy=inputDirYaw();if(iy!==null)P.yaw=iy;autoTarget(5.5);return true;}
function startShot(){
  if(P.cls==='arquera'&&P.arrows<=0){if(!P.atk){P.atk={kind:'kick',t:0,dur:.45,hit:false};showMsg('¡Sin flechas! Busca en cofres y esqueletos.',1.6);}return;}
  if(P.cls==='mago'&&P.mana<6){if(!P.atk){P.atk={kind:'kick',t:0,dur:.45,hit:false};lowBar('mpB');}return;}
  if(P.st<3){lowBar('stB');return;}
  P.st-=3;P.stDelay=.5;P.yaw=CAM.yaw;P.atk={kind:'shot',t:0,dur:P.cls==='arquera'?(P.stats.burst>1?.75:.5):.52,fired:0};
}
function attackPress(){if(mode!=='play'||!P.alive)return;if(P.swim){showMsg('🌊 No puedes atacar mientras nadas',.6);return;}if(ST.disarm>0){showMsg('🦀 ¡Estás desarmado!',.6);return;}if(P.invis>0)breakInvis();if(P.dodge){P.bufAtk=.3;return;}
  if(isRanged()){if(!P.atk)startShot();else if(P.atk.kind==='shot')P.atk.queued=true;return;}
  if(!P.atk)startMelee(1);else if(P.atk.kind==='melee'&&P.atk.stage<meleeSet().length-1&&P.atk.t>P.atk.dur*.25)P.atk.queued=true;}
function specPress(){if(mode!=='play'||!P.alive||P.dodge||(P.atk&&P.atk.kind==='spec'))return;if(ST.disarm>0)return;
  const cost=P.stats.specCost;if(P.mana<cost){lowBar('mpB');showMsg('Necesitas '+cost+' de maná',1.4);return;}
  if(P.cls==='arquera'&&P.arrows<1){showMsg('¡Sin flechas!',1.4);return;}
  P.mana-=cost;P.atk={kind:'spec',t:0,dur:{espadachin:.85,troll:1.05,mago:.95,arquera:.62}[P.cls],done:{},hits:0};
  if(isRanged())P.yaw=CAM.yaw;
}
function dodgePress(){if(mode!=='play'||!P.alive||P.dodge)return;const dc=Math.round(22*P.stats.dodgeCost);if(P.st<dc){lowBar('stB');return;}P.st-=dc;if(GRAB.e){grabStruggle();return;}if(REL.roca){blinkDodge();return;}P.stDelay=.8;P.atk=null;
  let y=inputDirYaw();if(y===null)y=P.yaw;P.yaw=y;P.dodge={t:0,dur:P.cls==='troll'?.45:.55,dx:Math.sin(y),dz:Math.cos(y)};
  for(let i=0;i<10;i++)emit(soft,P.pos.x+rr(-.5,.5),P.pos.y+.2,P.pos.z+rr(-.5,.5),rr(-1,1),RND()*1.2,rr(-1,1),.6,.22,.18,.14,0,2);}
function usePotion(){if(mode!=='play'||!P.alive)return;if(INV.pocion<=0){showMsg('No tienes pociones',1.2);return;}if(P.hp>=P.stats.maxHp){showMsg('Tu vida ya está llena',1.2);return;}if(P.potCd>0)return;
  INV.pocion--;P.potCd=1;const h=Math.round(P.stats.maxHp*(ACC.cinturon?.65:.45));P.hp=Math.min(P.stats.maxHp,P.hp+h);dmgNum(P.pos.x,P.pos.y+2.2,P.pos.z,'+'+h,'heal');
  for(let i=0;i<30;i++){const a=RND()*TAU;emit(sparks,P.pos.x+Math.cos(a)*.7,P.pos.y+RND()*.5,P.pos.z+Math.sin(a)*.7,0,rr(2,4),0,.9,.4,1,.4,0,1);}}
let nearChest=null,nearAct=null;
const INTERACT=[];
function interact(){if(mode!=='play'||!P.alive||!nearAct)return;if(nearAct.kind==='shop')openShop(nearAct.m);else if(nearAct.kind==='it')nearAct.it.fn();else openChest(nearAct.c);}
function openChest(c){c.open=true;c.t=0;STATS.chests++;nearChest=null;nearAct=null;
  const lv=c.gob?3:lvlAt(c.x,c.z),zone=c.dun?'dun':insideWalls(c.x,c.z)?'ciudadela':cursedW(c.x,c.z)>.3?'bosque':Math.hypot(c.x-CASTLE.x,c.z-CASTLE.z)<160?'castillo':'colinas',k=c.epic?6:c.rich?2:1;
  const loot=[['oro',Math.round(rr(10,25)*(1+lv*.35)*k)]];if(c.epic){loot.push(['pocion',3],['mana',1]);['cristal','esencia','escama','perla','pelaje'].forEach(it=>loot.push([it,2+Math.floor(RND()*3)]));if(RND()<.5)loot.push(['piel_serp',1]);}
  if(RND()<.75)loot.push(['pocion',RND()<.25*k?2:1]);
  loot.push(['flechas',Math.round(rr(10,20)*k)]);
  const pool=zone==='dun'?['cristal','esencia','escama','pelaje','hierro']:zone==='ciudadela'?['cristal','esencia','hierro']:zone==='bosque'?['esencia','hueso','cristal']:zone==='castillo'?['cristal','hierro','piedra']:['madera','hierro','cuero','colmillo','piedra'];
  for(let i=0;i<2*k;i++){const it=pool[Math.floor(RND()*pool.length)];loot.push([it,1+Math.floor(RND()*3)]);}
  loot.forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),300+i*200));
  gainXP(Math.round((15+lv*10)*k),c.x,c.y+1.2,c.z);
  for(let i=0;i<40;i++)emit(sparks,c.x,c.y+.8,c.z,rr(-2,2),rr(3,7),rr(-2,2),1,1,.8,.3,8,1);
  lootOrbs(c.x,c.y+.9,c.z,6);updObjectives();saveSoon();
}
function updChests(dt){
  nearChest=null;let bd=2.6;
  for(const c of CHESTS){const d=Math.hypot(P.pos.x-c.x,P.pos.z-c.z);
    if(c.open){if(c.t<1){c.t+=dt;c.lid.rotation.x=-easeOut(Math.min(1,c.t/.6))*1.9;c.glow.material.opacity=Math.max(0,.5-c.t);}continue;}
    if(d<70){c.glow.material.opacity=.35+Math.sin(time*3+c.x)*.15;if(RND()<.05)emit(sparks,c.x+rr(-.5,.5),c.y+rr(.6,1.2),c.z+rr(-.5,.5),0,.5,0,1,1,.8,.3,-.3,0);}
    if(d<bd&&P.alive){bd=d;nearChest=c;}}
  nearAct=null;for(const m of MERCHANTS){if(Math.hypot(P.pos.x-m.x,P.pos.z-m.z)<3.4){nearAct={kind:'shop',m,ic:'🧳',label:'COMERCIAR',hint:'Comerciar con '+m.name};break;}}
  if(!nearAct)for(const it of INTERACT){if(it.cond&&!it.cond())continue;if(Math.hypot(P.pos.x-it.x,P.pos.z-it.z)<it.r){nearAct={kind:'it',it,ic:it.ic,label:it.label,hint:it.hint};break;}}
  if(!nearAct&&nearChest)nearAct={kind:'chest',c:nearChest,ic:'✋',label:'ABRIR',hint:'Abrir cofre'};
}

// ---------- actualizar jugador ----------
function tryMove(dx,dz){const nx=P.pos.x+dx,nz=P.pos.z+dz;
  const _blk=(x,z)=>heightAt(x,z)<-1.1&&(inDungeon()||Math.hypot(x,z)>R*1.06);if(_blk(nx,nz)){if(!_blk(nx,P.pos.z))P.pos.x=nx;else if(!_blk(P.pos.x,nz))P.pos.z=nz;}else{P.pos.x=nx;P.pos.z=nz;}
  const tag=collide(P.pos,P.cls==='troll'?.6:.42);if(tag==='barrier')barrierTouch();}
let barT=0;function barrierTouch(){if(barT>0||gateOpen)return;barT=4;const l=PROG[P.cls].lvl;
  if(l>=10){openGate(true);return;}
  showMsg(`La barrera de <b style="color:#c48cff">Malvor</b> solo se rompe ante un héroe de <b>nivel 10</b>.<br>Tu nivel: ${l}. ¡Sigue haciéndote fuerte!`,3.6);for(let i=0;i<30;i++)emit(sparks,P.pos.x+rr(-1,1),P.pos.y+RND()*2.5,GATE.z+1,rr(-1.5,1.5),RND()*3,RND()*3,.7,.7,.3,1,2,1);CAMS(.3);}
let gateFade=0;
function openGate(fx){gateOpen=true;const i=BOXES.indexOf(barrierBox);if(i>=0)BOXES.splice(i,1);
  if(fx){gateFade=1;showMsg('¡La barrera de Malvor se rompe!<br>Entras a la <b style="color:#c48cff">Ciudadela de Malvor</b>.',3.5);CAMS(.8);for(let k=0;k<120;k++)emit(sparks,GATE.x+rr(-6,6),CASTLE_H+rr(0,10),GATE.z+rr(-1,1),rr(-3,3),rr(0,6),rr(-4,4),1.4,.7,.3,1,3,1);updObjectives();saveSoon();}
  else{barrier.visible=false;}}
function updGate(dt){if(gateFade>0){gateFade=Math.max(0,gateFade-dt*.6);barrier.material.uniforms.o.value=gateFade;if(gateFade<=0)barrier.visible=false;}}

function updPlayer(dt){
  const S=P.stats,H=P.H;
  const f=camBasis();const mag=Math.min(1,Math.hypot(input.x,input.y));
  let mx=f.rx*input.x+f.fx*input.y,mz=f.rz*input.x+f.fz*input.y;const ml=Math.hypot(mx,mz);if(ml>1e-4){mx/=ml;mz/=ml;}
  P.inWater=P.pos.y<-.15;
  if(P.inv>0)P.inv-=dt;if(P.potCd>0)P.potCd-=dt;if(barT>0)barT-=dt;for(let i=0;i<5;i++)if(P.cd[i]>0)P.cd[i]-=dt;updBuffs(dt);if(P.throwCd>0)P.throwCd-=dt;if(S.hpRegen&&P.alive)P.hp=Math.min(S.maxHp,P.hp+S.hpRegen*dt);
  if(P.burn>0&&P.alive){P.burn-=dt;P.burnT=(P.burnT||0)-dt;if(RND()<.5)emit(soft,P.pos.x+rr(-.3,.3),P.pos.y+rr(.3,1.6),P.pos.z+rr(-.3,.3),0,1.5,0,.4,1,.45,.1,-1,0);if(P.burnT<=0){P.burnT=.5;const d=Math.max(1,Math.round(P.stats.maxHp*.012*(1-P.stats.red)));P.hp-=d;dmgNum(P.pos.x,P.pos.y+1.8,P.pos.z,'-'+d,'hurt','#ff9a4a');if(P.hp<=0){P.hp=0;die();}}}
  if(P.stDelay>0)P.stDelay-=dt;else P.st=Math.min(S.maxSt,P.st+32*dt);
  P.mana=Math.min(S.maxMana,P.mana+S.regen*dt);
  const nearFire=Math.hypot(P.pos.x-FIRE.x,P.pos.z-FIRE.z)<5;
  if(nearFire&&P.alive&&P.hp<S.maxHp){P.hp=Math.min(S.maxHp,P.hp+S.maxHp*.08*dt);if(RND()<.2)emit(sparks,P.pos.x+rr(-.4,.4),P.pos.y+rr(.5,1.8),P.pos.z+rr(-.4,.4),0,1,0,.6,.4,1,.4,0,0);}
  if(!P.alive){P.deadT+=dt;H.body.rotation.x=-Math.min(1,P.deadT*2)*PI/2;H.body.position.y=.55-Math.min(1,P.deadT*2)*.4;H.root.position.copy(P.pos);animHero(H,P,0,true);return;}
  // empuje recibido
  if(P.kv.lengthSq()>.01){tryMove(P.kv.x*dt,P.kv.z*dt);P.kv.multiplyScalar(Math.exp(-8*dt));}
  const A=P.atk;
  if(P.dodge){const D=P.dodge;D.t+=dt;const p=Math.min(1,D.t/D.dur),sp=(P.cls==='troll'?9:11)*Math.pow(1-p,1.4)+1.2;
    tryMove(D.dx*sp*dt,D.dz*sp*dt);if(P.cls!=='troll')H.body.rotation.x=easeIO(p)*TAU;
    if(p>=1){P.dodge=null;H.body.rotation.x=0;if(P.bufAtk>0){P.bufAtk=0;attackPress();}}P.vel.set(D.dx*4,0,D.dz*4);}
  else if(A){A.t+=dt*(A.kind==='skill'||A.kind==='spec'?1:P.stats.atkSpd);const p=A.t/A.dur;
    if(A.kind==='melee'){const set=meleeSet(),St=set[A.stage],last=set.length-1;
      if(input.atkHeld&&A.stage<last&&p>.45)A.queued=true;
      if(p>.2&&p<.5){const l=St.lunge*(1-Math.abs(p-.35)/.15);tryMove(Math.sin(P.yaw)*l*dt,Math.cos(P.yaw)*l*dt);}
      if(!A.hit&&p>=St.hitP){A.hit=true;meleeHit(St.reach+P.stats.reach,St.arc,St.mult,{heavy:St.heavy,launch:St.launch,kb:St.heavy?7:4});
        if(St.slam){const x=P.pos.x+Math.sin(P.yaw)*1.9,z=P.pos.z+Math.cos(P.yaw)*1.9;slamFx(x,z,P.cls==='troll'?4:3,[.5,.4,.3]);CAMS(P.cls==='troll'?.55:.4);if(P.cls==='troll')meleeHitAt(x,z,2.6,St.mult*.5);}}
      if(A.queued&&p>=.68&&A.stage<last){if(!startMelee(A.stage+1))P.atk=null;}else if(p>=1)P.atk=null;}
    else if(A.kind==='shot'){const rel=P.cls==='arquera'?.55:.45;P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));
      const burst=P.cls==='arquera'?P.stats.burst:1;A.fired=A.fired||0;
      while(A.fired<burst&&p>=rel+A.fired*.12&&!(P.cls==='arquera'&&P.arrows<=0)){A.fired++;const t=computeAim();if(P.cls==='arquera'){P.arrows--;fireArrow(t,A.fired>1?rr(-.02,.02):0,1);}else{P.mana-=6;fireBolt(t);}}
      if(input.atkHeld&&p>.7)A.queued=true;
      if(p>=1){P.atk=null;if(A.queued)startShot();}}
    else if(A.kind==='kick'){if(!A.hit&&p>.35){A.hit=true;meleeHit(2.2,.2,.45,{kb:5});}if(p>=1)P.atk=null;}
    else if(A.kind==='spec')updSpecial(A,p,dt);
    else if(A.kind==='skill')updSkill(A,p,dt);
    // moverse lento mientras dispara o gira
    if(P.atk&&(A.kind==='shot'||(A.kind==='spec'&&P.cls==='espadachin'))&&mag>.08){const sp=A.kind==='shot'?2.2:3;tryMove(mx*sp*mag*dt,mz*sp*mag*dt);}
    P.vel.multiplyScalar(Math.exp(-12*dt));
  }else{
    const run=input.run||mag>.85;let target=mag>.08?(run?7.6:4.3*Math.min(1,mag*1.25))*S.speed:0;if(P.inWater&&!P.swim)target*=.55;if(P.swim)target*=.62;if(GRAB.e)target*=.3;target*=stSpeed();
    const k=1-Math.exp(-10*dt);P.vel.x=lerp(P.vel.x,mx*target,k);P.vel.z=lerp(P.vel.z,mz*target,k);
    if(mag>.08)P.yaw=angLerp(P.yaw,Math.atan2(mx,mz),1-Math.exp(-12*dt));
    tryMove(P.vel.x*dt,P.vel.z*dt);
  }
  if(P.bufAtk>0)P.bufAtk-=dt;
  const gy=P.swim?-.5+Math.sin(time*2.2)*.06:Math.max(heightAt(P.pos.x,P.pos.z),-1.2);P.pos.y=lerp(P.pos.y,gy,1-Math.exp(-25*dt));
  const spd=Math.hypot(P.vel.x,P.vel.z);P.spd=spd;
  P.move=lerp(P.move,P.dodge||P.atk?0:Math.min(1,spd/4.3),1-Math.exp(-10*dt));
  P.run=lerp(P.run,P.dodge||P.atk?0:clamp((spd-4.3)/3.3,0,1),1-Math.exp(-8*dt));
  if(P.atk&&P.atk.kind==='shot'&&mag>.08)P.move=Math.min(.6,mag);
  H.root.position.copy(P.pos);
  if(!(A&&A.kind==='spec'&&P.cls==='espadachin'))H.root.rotation.y=angLerp(H.root.rotation.y,P.yaw,A?1-Math.exp(-30*dt):1);
  animHero(H,P,dt,true);
}
function meleeHitAt(x,z,r,mult){forTargets(x,z,r,(h,dd)=>{const r2=rollDmg(P.stats.dmg*mult);applyHit(h,r2.v,{kx:(h.o.x-x)/(dd||1),kz:(h.o.z-z)/(dd||1),kb:5,heavy:true,crit:r2.crit});});}
function updSpecial(A,p,dt){
  const H=P.H,m=P.stats.specMul;
  if(P.cls==='espadachin'){H.body.rotation.y=easeIO(p)*TAU*2;
    for(const hp of[.22,.46,.7])if(p>=hp&&!A.done[hp]){A.done[hp]=true;meleeHit(3.5,-2,.95*m,{kb:6,heavy:hp>.6});const y=P.pos.y+1;for(let i=0;i<24;i++){const a=i/24*TAU;emit(sparks,P.pos.x+Math.cos(a)*2.6,y,P.pos.z+Math.sin(a)*2.6,-Math.sin(a)*6,rr(0,1),Math.cos(a)*6,.3,.5,.7,1,0,2);}}
    if(p>=1){H.body.rotation.y=0;P.atk=null;}}
  else if(P.cls==='troll'){H.body.position.y=.55+(p<.5?Math.sin(p/.5*PI)*.9:0);
    if(p>=.5&&!A.done.hit){A.done.hit=true;const r=5.5;forTargets(P.pos.x,P.pos.z,r,(h,dd)=>{const r2=rollDmg(P.stats.dmg*1.15*m);applyHit(h,r2.v,{kx:(h.o.x-P.pos.x)/(dd||1),kz:(h.o.z-P.pos.z)/(dd||1),kb:8,heavy:true,launch:6,crit:r2.crit});});
      slamFx(P.pos.x,P.pos.z,6,[.55,.45,.3]);CAMS(.8);hitstop=.12;const rg=showRing(P.pos.x,P.pos.z,r,.5);rg.m.material.color.set(0xffa040);rg.fillM.material.color.set(0xff8020);}
    if(p>=1){H.body.position.y=.55;P.atk=null;}}
  else if(P.cls==='mago'&&P.stats.legend){if(p>=.5&&!A.done.hit){A.done.hit=true;castVoid(m*1.0);}if(p>=1)P.atk=null;}
  else if(P.cls==='mago'){
    if(p>=.5&&!A.done.hit){A.done.hit=true;const r=6.8;novaFx(P.pos.x,P.pos.z,r);forTargets(P.pos.x,P.pos.z,r,(h,dd)=>{const r2=rollDmg(P.stats.dmg*2*m);applyHit(h,r2.v,{kx:(h.o.x-P.pos.x)/(dd||1),kz:(h.o.z-P.pos.z)/(dd||1),kb:7,heavy:true,crit:r2.crit,col:'#ff9a4a'});if(h.k==='e')h.o.burn=3;});CAMS(.5);hitstop=.08;}
    if(p>=1)P.atk=null;}
  else if(P.cls==='arquera'){P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));
    if(p>=.5&&!A.done.hit){A.done.hit=true;const t=computeAim().clone();const n=Math.min(5,P.arrows);P.arrows-=n;const offs=[0,-.14,.14,-.28,.28].slice(0,n);offs.forEach(o=>fireArrow(t,o,.95*m));CAMS(.15);}
    if(p>=1)P.atk=null;}
}
const novas=[];
function novaFx(x,z,r){const g=new THREE.RingGeometry(.7,1,64);g.rotateX(-PI/2);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xc04a10,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));m.position.set(x,heightAt(x,z)+.3,z);scene.add(m);novas.push({m,t:0,r});
  for(let i=0;i<70;i++){const a=RND()*TAU,s=rr(6,12);emit(soft,x,heightAt(x,z)+.5,z,Math.cos(a)*s,rr(.5,2),Math.sin(a)*s,.6,1,.45,.1,-1,3);}}
function updNovas(dt){for(let i=novas.length-1;i>=0;i--){const n=novas[i];n.t+=dt;const p=n.t/.5;n.m.scale.setScalar(.5+easeOut(Math.min(1,p))*n.r);n.m.material.opacity=Math.max(0,1-p);if(p>=1){scene.remove(n.m);n.m.geometry.dispose();n.m.material.dispose();novas.splice(i,1);}}}

// ---------- muñecos ----------
const debris=[];
function breakDummy(d){
  d.dead=true;d.timer=6;d.g.visible=false;
  const m=std('#b8995a',0,.95),m2=std('#5a3f28');
  for(let i=0;i<14;i++){const s=.12+RND()*.22,piece=mesh(Box(s,s*(.5+RND()),s),i<10?m:m2,d.x+rr(-.25,.25),d.y+.8+RND()*1.2,d.z+rr(-.25,.25));const a=RND()*TAU,sp=2+RND()*4;debris.push({m:piece,v:new THREE.Vector3(Math.cos(a)*sp,3+RND()*5,Math.sin(a)*sp),av:new THREE.Vector3(RND()*10,RND()*10,RND()*10),life:3+RND()});}
  for(let i=0;i<40;i++){const a=RND()*TAU,sp=2+RND()*5;emit(soft,d.x,d.y+1.3,d.z,Math.cos(a)*sp,RND()*4,Math.sin(a)*sp,.7+RND()*.6,.9,.75,.4,3,2);}
  gainXP(3,d.x,d.y+2,d.z);
}
function updDummies(dt){
  for(const d of dummies){
    if(d.dead){d.timer-=dt;if(d.timer<=0){d.dead=false;d.hp=d.max;d.g.visible=true;d.pop=0;}continue;}
    d.pop=Math.min(1,d.pop+dt*3);d.pv.scale.set(1,easeOut(d.pop),1);
    d.tv.x+=(-60*d.tilt.x-6*d.tv.x)*dt;d.tv.y+=(-60*d.tilt.y-6*d.tv.y)*dt;d.tilt.x+=d.tv.x*dt;d.tilt.y+=d.tv.y*dt;
    const ry=d.g.rotation.y,c=Math.cos(ry),s=Math.sin(ry),lx=d.tilt.x*c-d.tilt.y*s,lz=d.tilt.x*s+d.tilt.y*c;d.pv.rotation.x=lz;d.pv.rotation.z=-lx;
    if(d.flash>0){d.flash-=dt;const e=Math.max(0,d.flash/.12);d.mats.forEach(m=>m.emissive.setRGB(e,e*.8,e*.6));}
    if(d.barT>0)d.barT-=dt;
  }
  for(let i=debris.length-1;i>=0;i--){const b=debris[i];b.life-=dt;b.v.y-=18*dt;b.m.position.addScaledVector(b.v,dt);b.m.rotation.x+=b.av.x*dt;b.m.rotation.y+=b.av.y*dt;const gy=heightAt(b.m.position.x,b.m.position.z)+.05;if(b.m.position.y<gy){b.m.position.y=gy;b.v.y*=-.3;b.v.x*=.6;b.v.z*=.6;b.av.multiplyScalar(.6);}
    if(b.life<.5)b.m.scale.setScalar(Math.max(.01,b.life*2));if(b.life<=0){scene.remove(b.m);b.m.geometry.dispose();debris.splice(i,1);}}
}

// ---------- cámara (sobre el hombro, estilo RE4) ----------
const _look=new THREE.Vector3();
function updCamera(dt,rdt){
  if(mode==='menu'||mode==='load'){
    const H=P.H,hx=HERO_SPOT.x,hz=HERO_SPOT.z,hy=heightAt(hx,hz),sc=P.cls==='troll'?1.55:1;
    const wide=innerWidth>900,a=-.5+Math.sin(time*.25)*.2,dd=(wide?5.4:4.6)*sc;
    const tx=hx+Math.sin(a)*dd,tz=hz+Math.cos(a)*dd,ty=hy+1.45*sc;
    const k=1-Math.exp(-3*rdt);CAM.pos.x=lerp(CAM.pos.x,tx,k);CAM.pos.y=lerp(CAM.pos.y,ty,k);CAM.pos.z=lerp(CAM.pos.z,tz,k);
    camera.position.copy(CAM.pos);if(H)H.root.rotation.y=a+.35;
    // el héroe queda a la derecha de la pantalla, junto al menú
    const lx=-Math.cos(a),lz=Math.sin(a),aspect=innerWidth/innerHeight,frac=wide?clamp((1-(910/innerWidth))*.5+(910/innerWidth),0.5,.9):.5;
    const off=dd*(frac-.5)*2*Math.tan(31*PI/180)*aspect;
    _look.set(hx+lx*off,hy+1.05*sc,hz+lz*off);camera.lookAt(_look);return;}
  const f=camBasis(),cp=Math.cos(CAM.pitch),sp=Math.sin(CAM.pitch);
  let tx=P.pos.x+f.rx*CAM.side-f.fx*CAM.dist*cp,tz=P.pos.z+f.rz*CAM.side-f.fz*CAM.dist*cp;let ty=P.pos.y+CAM.up+CAM.dist*sp;
  ty=Math.max(ty,heightAt(tx,tz)+.45,.35);
  {const hx=P.pos.x,hy=P.pos.y+CAM.up,hz=P.pos.z,f=camBlock(hx,hy,hz,tx,ty,tz);if(f<1){tx=lerp(hx,tx,f);tz=lerp(hz,tz,f);ty=lerp(hy,ty,f);}}
  const k=1-Math.exp(-14*rdt);CAM.pos.x=lerp(CAM.pos.x,tx,k);CAM.pos.y=lerp(CAM.pos.y,ty,k);CAM.pos.z=lerp(CAM.pos.z,tz,k);
  camera.position.copy(CAM.pos);
  if(CAM.shake>0){CAM.shake=Math.max(0,CAM.shake-rdt*2.2);const s=CAM.shake*CAM.shake*.5;camera.position.x+=(RND()-.5)*s;camera.position.y+=(RND()-.5)*s;camera.position.z+=(RND()-.5)*s;}
  _look.set(P.pos.x+f.rx*CAM.side+f.fx*8*cp,P.pos.y+CAM.up-.1-8*sp+1.1,P.pos.z+f.rz*CAM.side+f.fz*8*cp);
  camera.lookAt(_look);
}

// ---------- habilidades extra (se desbloquean con armas mejores) ----------
const SK_DUR={saltoalto:1,huracan:3,hielo:.5,aturdir:.55,llamarada:1.3,rayo:.8,sangria:.8,pinchos:.5,embestida:.45,salto:.9,tajo:.5,xbolt:.5,lluvia:.55,fenix:.5,cadena:.55,ventisca:.6,meteoros:.75,rugido:.85,carga:.6,terremoto:1.2};
function skillPress(slot){if(ST.disarm>0)return;if(mode!=='play'||!P.alive||P.dodge||(P.atk&&(P.atk.kind==='skill'||P.atk.kind==='spec')))return;
  const S=SKILLS[P.cls][slot];if(!S)return;if(!skillOn(P.cls,slot)){showMsg(slot<3?'Compra un arma mejor al buhonero para desbloquear «'+S.n+'»':'Aprende «'+S.n+'» con un buhonero (pestaña ✨ Habilidades)',2.4);return;}
  if(P.cd[slot]>0)return;const cost=skillCost(S);if(P.mana<cost){lowBar('mpB');showMsg('Necesitas '+cost+' de maná',1.4);return;}
  if(P.cls==='arquera'&&P.arrows<1){showMsg('¡Sin flechas!',1.4);return;}
  P.mana-=cost;P.cd[slot]=S.cd;P.atk={kind:'skill',sk:S.id,t:0,dur:SK_DUR[S.id],done:{},hit:new Set()};
  if(isRanged())P.yaw=CAM.yaw;
  if(S.id==='embestida'||S.id==='carga'||S.id==='salto'||S.id==='tajo'||S.id==='terremoto'){const iy=inputDirYaw();if(iy!==null)P.yaw=iy;else autoTarget(12);}
  if(S.id==='embestida'||S.id==='carga')P.inv=.6;
  if(S.id==='saltoalto'){let t=aimLock&&aimLock.R&&Math.hypot(aimLock.x-P.pos.x,aimLock.z-P.pos.z)<19?aimLock:null;if(!t){autoTarget(18);t=null;}const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);let tx,tz;if(t){tx=t.x;tz=t.z;}else{const e=ENEMIES.filter(e=>e.state!=='dead'&&e.state!=='gone'&&!e.T.animal&&Math.hypot(e.x-P.pos.x,e.z-P.pos.z)<18).sort((a,b)=>Math.hypot(a.x-P.pos.x,a.z-P.pos.z)-Math.hypot(b.x-P.pos.x,b.z-P.pos.z))[0];if(e){tx=e.x;tz=e.z;}else{tx=P.pos.x+fx*12;tz=P.pos.z+fz*12;}}
    const d=Math.hypot(tx-P.pos.x,tz-P.pos.z)||1,k=Math.max(0,d-1.6)/d;P.atk.tx=P.pos.x+(tx-P.pos.x)*k;P.atk.tz=P.pos.z+(tz-P.pos.z)*k;P.atk.sx=P.pos.x;P.atk.sz=P.pos.z;P.yaw=Math.atan2(tx-P.pos.x,tz-P.pos.z);P.inv=1.1;}
  if(S.id==='huracan')P.inv=.4;
  if(P.invis>0)breakInvis();
}
function aoe(x,z,r,mult,o={}){let n=0;forTargets(x,z,r,(h,dd)=>{if(o.only&&!o.only(h))return;const r2=rollDmg(P.stats.dmg*mult);applyHit(h,r2.v,{kx:(h.o.x-x)/(dd||1),kz:(h.o.z-z)/(dd||1),kb:o.kb||5,heavy:o.heavy,launch:o.launch,crit:r2.crit,col:o.col,noStagger:o.noStagger});if(h.k==='e'){if(o.stun)stunEnemy(h.o,o.stun);if(o.poison)h.o.poison=o.poison;if(o.slow)h.o.slow=o.slow;if(o.burn)h.o.burn=o.burn;if(o.freeze){stunEnemy(h.o,o.freeze);h.o.frozen=o.freeze;}}n++;});return n;}
function updSkill(A,p,dt){const m=P.stats.specMul,w=PROG[P.cls].w,bigW=w>=4,H=P.H,fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);
  switch(A.sk){
  case 'saltoalto':{const q=Math.min(1,p/.7);if(q<1){const nx=lerp(A.sx,A.tx,q),nz=lerp(A.sz,A.tz,q);tryMove(nx-P.pos.x,nz-P.pos.z);H.body.position.y=.55+Math.sin(q*PI)*4.5;if(RND()<.6)emit(soft,P.pos.x,P.pos.y+H.body.position.y,P.pos.z,0,0,0,.4,.8,.85,1,0,0);}else H.body.position.y=.55;
    if(q>=1&&!A.done.f){A.done.f=true;aoe(P.pos.x,P.pos.z,4.8,3*m,{heavy:true,launch:6,stun:1.4,kb:9});slamFx(P.pos.x,P.pos.z,4.8,[.7,.8,1]);const rg=showRing(P.pos.x,P.pos.z,4.8,.4);rg.m.material.color.set(0x9ad0ff);CAMS(.8);hitstop=.12;}break;}
  case 'huracan':{P.yaw+=dt*16;const iy=inputDirYaw();if(iy!==null)tryMove(Math.sin(iy)*5*dt,Math.cos(iy)*5*dt);A.tick=(A.tick||0)-dt;
    for(let i=0;i<5;i++){const a=RND()*TAU,r=rr(1,7.5);emit(soft,P.pos.x+Math.cos(a)*r,P.pos.y+rr(.2,3.5),P.pos.z+Math.sin(a)*r,-Math.sin(a)*9,rr(1,3),Math.cos(a)*9,.5,.75,.8,.9,0,1);}
    if(A.tick<=0){A.tick=.25;forTargets(P.pos.x,P.pos.z,7.5,(h,dd)=>{const r=rollDmg(P.stats.dmg*.75*m);applyHit(h,r.v,{kx:-(h.o.x-P.pos.x)/(dd||1),kz:-(h.o.z-P.pos.z)/(dd||1),kb:dd>2.5?5:0,crit:r.crit,noStagger:true});weaponFx(h);});CAMS(.12);}break;}
  case 'hielo':P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));if(p>=.4&&!A.done.f){A.done.f=true;P.arrows--;const t=computeAim();H.muzzle.getWorldPosition(_v1);const dir=_v2.subVectors(t,_v1).normalize().multiplyScalar(52);const pr=spawnProj('fenix',_v1,dir,{dmg:P.stats.dmg*2*m,life:1.4,pierce:new Set(),ice:true});pr.m.material.color.set(0x7ad8ff);CAMS(.2);}break;
  case 'aturdir':P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));if(p>=.4&&!A.done.f){A.done.f=true;P.arrows=Math.max(0,P.arrows-3);const t=computeAim();H.muzzle.getWorldPosition(_v1);const base=Math.atan2(t.x-_v1.x,t.z-_v1.z);for(let i=-3;i<=3;i++){const a=base+i*.11,dir=new THREE.Vector3(Math.sin(a)*58,(t.y-_v1.y)/Math.max(1,Math.hypot(t.x-_v1.x,t.z-_v1.z))*58+.6,Math.cos(a)*58);const pr=spawnProj('arrow',_v1.clone(),dir,{g:3,dmg:P.stats.dmg*1.3*m,life:2});pr.stunT=2;}CAMS(.2);}break;
  case 'llamarada':{H.LA.sh.rotation.x=-1.5;A.tick=(A.tick||0)-dt;const a0=P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-10*dt)),fx2=Math.sin(a0),fz2=Math.cos(a0);
    if(p>.15){for(let i=0;i<4;i++){const v=rr(9,15),sp=rr(-.3,.3);emit(big,P.pos.x+fx2*1,P.pos.y+1.5,P.pos.z+fz2*1,Math.sin(a0+sp)*v,rr(-.5,1),Math.cos(a0+sp)*v,.55,1,.45+RND()*.2,.08,0,1.4);}
      if(A.tick<=0){A.tick=.15;forTargets(P.pos.x,P.pos.z,9.5,(h,dd)=>{const ox=h.o.x-P.pos.x,oz=h.o.z-P.pos.z;if(dd>1.2&&(ox*fx2+oz*fz2)/dd<.75)return;const r=rollDmg(P.stats.dmg*.45*m);applyHit(h,r.v,{kx:ox/(dd||1),kz:oz/(dd||1),kb:1.5,crit:r.crit,noStagger:true,col:'#ff9a4a'});if(h.k==='e')h.o.burn=Math.max(h.o.burn,3);});}}break;}
  case 'rayo':if(p>=.25&&!A.done.r){A.done.r=true;const t=computeAim().clone();A.rx=t.x;A.rz=t.z;const rg=showRing(t.x,t.z,5.5,.35);rg.m.material.color.set(0xfff080);}
    if(p>=.6&&!A.done.f){A.done.f=true;const gy=heightAt(A.rx,A.rz);for(let k=0;k<3;k++)boltLine(new THREE.Vector3(A.rx+rr(-1,1),gy+34,A.rz+rr(-1,1)),new THREE.Vector3(A.rx,gy,A.rz));aoe(A.rx,A.rz,5.5,4.4*m,{heavy:true,launch:4,stun:2.2,kb:6,col:'#fff080'});
      for(let i=0;i<60;i++){const a=RND()*TAU;emit(sparks,A.rx,gy+.4,A.rz,Math.cos(a)*rr(3,9),rr(3,10),Math.sin(a)*rr(3,9),.7,1,1,.6,10,1);}for(let i=0;i<16;i++)emit(big,A.rx+rr(-2,2),gy+rr(0,3),A.rz+rr(-2,2),0,1,0,.5,1,1,.7,0,0);const fl=$('hurt');CAMS(1);hitstop=.12;}break;
  case 'sangria':{const up=p<.5;H.body.position.y=up?.55+Math.sin(p/.5*PI)*.8:.55;if(p>=.5&&!A.done.f){A.done.f=true;const x=P.pos.x+fx*1.2,z=P.pos.z+fz*1.2;forTargets(x,z,6.5,(h,dd)=>{const r=rollDmg(P.stats.dmg*2.1*m);applyHit(h,r.v,{kx:(h.o.x-x)/(dd||1),kz:(h.o.z-z)/(dd||1),kb:6,heavy:true,launch:3,crit:r.crit,col:'#ff4a4a'});if(h.k==='e')bleedEnemy(h.o,7);});slamFx(x,z,6.5,[.6,.1,.1]);const rg=showRing(x,z,6.5,.4);rg.m.material.color.set(0xff3030);CAMS(.7);hitstop=.1;}break;}
  case 'pinchos':if(!A.done.f){A.done.f=true;P.thornsT=8;showMsg('🌵 ¡Coraza de pinchos! (8 s)',1.6);for(let i=0;i<40;i++)emit(sparks,P.pos.x,P.pos.y+1.2,P.pos.z,rr(-5,5),rr(0,4),rr(-5,5),.6,.6,1,.4,6,1);}break;
  case 'embestida':if(p<.8){tryMove(fx*24*dt,fz*24*dt);for(let i=0;i<3;i++)emit(soft,P.pos.x+rr(-.4,.4),P.pos.y+rr(.3,1.6),P.pos.z+rr(-.4,.4),0,0,0,.35,.4,.6,1,0,0);}
    forTargets(P.pos.x,P.pos.z,2.6,(h,dd)=>{if(A.hit.has(h.o))return;A.hit.add(h.o);const r=rollDmg(P.stats.dmg*(w>=3?2.3:1.7)*m);const sx=Math.cos(P.yaw),sz=-Math.sin(P.yaw),side=((h.o.x-P.pos.x)*sx+(h.o.z-P.pos.z)*sz)>0?1:-1;
      applyHit(h,r.v,{kx:sx*side,kz:sz*side,kb:7,heavy:true,crit:r.crit});weaponFx(h);for(let i=0;i<16;i++)emit(sparks,h.o.x,(h.o.y||0)+1.2,h.o.z,rr(-4,4),rr(0,4),rr(-4,4),.4,.6,.8,1,10,1);hitstop=Math.max(hitstop,.05);CAMS(.3);});break;
  case 'salto':{const up=p<.5;if(up){tryMove(fx*9*dt,fz*9*dt);H.body.position.y=.55+Math.sin(p/.5*PI)*1.8;}else H.body.position.y=.55;
    if(p>=.5&&!A.done.f){A.done.f=true;const x=P.pos.x+fx*1.5,z=P.pos.z+fz*1.5;aoe(x,z,4.6,2.6*m,{heavy:true,launch:5,stun:1.5,kb:8});slamFx(x,z,4.6,[.6,.5,.4]);const rg=showRing(x,z,4.6,.4);rg.m.material.color.set(0xffc060);CAMS(.7);hitstop=.1;}break;}
  case 'tajo':if(p>=.3&&!A.done.f){A.done.f=true;forTargets(P.pos.x,P.pos.z,8.5,(h,dd)=>{const ox=h.o.x-P.pos.x,oz=h.o.z-P.pos.z;if(dd>1.5&&(ox*fx+oz*fz)/dd<.45)return;const r=rollDmg(P.stats.dmg*1.7*m);applyHit(h,r.v,{kx:ox/(dd||1),kz:oz/(dd||1),kb:6,heavy:true,crit:r.crit,col:'#9aff6a'});if(h.k==='e'){h.o.poison=5;h.o.slow=3;if(bigW)h.o.burn=3;}});
    for(let i=0;i<60;i++){const a=P.yaw+rr(-.55,.55),d=rr(1,8.5);emit(soft,P.pos.x+Math.sin(a)*d,P.pos.y+rr(.4,1.4),P.pos.z+Math.cos(a)*d,Math.sin(a)*4,0,Math.cos(a)*4,.6,.35,1,.25,0,2);}CAMS(.35);}break;
  case 'xbolt':P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));if(p>=.4&&!A.done.f){A.done.f=true;P.arrows--;const t=computeAim();H.muzzle.getWorldPosition(_v1);const dir=_v2.subVectors(t,_v1);const d=dir.length();dir.normalize().multiplyScalar(55);dir.y+=.5*3*(d/55);spawnProj('xbolt',_v1,dir,{g:3,dmg:P.stats.dmg*(w>=3?3:2.2)*m,life:3,boom:w>=3?5.5:4.2});CAMS(.15);}break;
  case 'lluvia':P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));if(p>=.4&&!A.done.f){A.done.f=true;const t=computeAim().clone();ZONES_FX.push({x:t.x,z:t.z,r:5.5,t:4.5,tick:0,dmg:P.stats.dmg*.55*m,kind:'veneno'});for(let i=0;i<40;i++){const a=RND()*TAU,r=Math.sqrt(RND())*5.5;emit(sparks,t.x+Math.cos(a)*r,heightAt(t.x,t.z)+12,t.z+Math.sin(a)*r,0,-30,0,.4,.6,1,.4,0,0);}const rg=showRing(t.x,t.z,5.5,.4);rg.m.material.color.set(0x60ff40);}break;
  case 'fenix':P.yaw=angLerp(P.yaw,CAM.yaw,1-Math.exp(-20*dt));if(p>=.4&&!A.done.f){A.done.f=true;P.arrows--;const t=computeAim();H.muzzle.getWorldPosition(_v1);const dir=_v2.subVectors(t,_v1).normalize().multiplyScalar(50);spawnProj('fenix',_v1,dir,{dmg:P.stats.dmg*2.4*m,life:1.4,pierce:new Set()});CAMS(.2);}break;
  case 'cadena':if(p>=.4&&!A.done.f){A.done.f=true;chainLightning(m*(w>=3?1.3:1));}break;
  case 'ventisca':if(p>=.4&&!A.done.f){A.done.f=true;const t=computeAim().clone(),gy=heightAt(t.x,t.z);aoe(t.x,t.z,5.8,1.3*m,{freeze:3,kb:1,noStagger:true,col:'#9ae8ff'});
    for(let i=0;i<70;i++){const a=RND()*TAU,r=Math.sqrt(RND())*5.8;emit(sparks,t.x+Math.cos(a)*r,gy+rr(.2,4),t.z+Math.sin(a)*r,rr(-1,1),rr(-2,1),rr(-1,1),1.2,.7,.9,1,1,1);}for(let i=0;i<14;i++)emit(big,t.x+rr(-3,3),gy+1,t.z+rr(-3,3),0,0,0,1,.3,.5,.7,0,0);const rg=showRing(t.x,t.z,5.8,.6);rg.m.material.color.set(0x80d0ff);CAMS(.3);}break;
  case 'meteoros':if(p>=.35&&!A.done.f){A.done.f=true;const t=computeAim().clone(),fol=aimLock&&aimLock.R?aimLock:null;for(let i=0;i<(bigW?10:7);i++){const a=RND()*TAU,r=i?rr(1,4.5):0;METEORS.push({ox:Math.cos(a)*r,oz:Math.sin(a)*r,x:t.x,z:t.z,fol,t:-i*.18,dmg:P.stats.dmg*2.3*m});}showRing(t.x,t.z,5.5,1.4);}break;
  case 'rugido':if(p>=.45&&!A.done.f){A.done.f=true;const r=w>=3?13:9,tt=w>=3?3.6:2.6;const n=aoe(P.pos.x,P.pos.z,r,.5*m,{only:h=>h.k==='e',stun:tt,kb:4,noStagger:true});
      const g=new THREE.RingGeometry(.8,1,64);g.rotateX(-PI/2);const mm=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xfff0c0,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));mm.position.set(P.pos.x,P.pos.y+1.5,P.pos.z);scene.add(mm);novas.push({m:mm,t:0,r});
      CAMS(.6);if(n)showMsg('¡'+n+' enemigo'+(n>1?'s':'')+' aturdido'+(n>1?'s':'')+'!',1.4);}break;
  case 'carga':if(p<.85){tryMove(fx*17*dt,fz*17*dt);if(RND()<.6)emit(soft,P.pos.x,P.pos.y+.2,P.pos.z,rr(-1,1),rr(0,1),rr(-1,1),.5,.25,.2,.15,0,2);}
    forTargets(P.pos.x+fx*1.2,P.pos.z+fz*1.2,2.4,(h,dd)=>{if(A.hit.has(h.o))return;A.hit.add(h.o);const sx=Math.cos(P.yaw),sz=-Math.sin(P.yaw),side=((h.o.x-P.pos.x)*sx+(h.o.z-P.pos.z)*sz)>0?1:-1;const r=rollDmg(P.stats.dmg*1.4*m);applyHit(h,r.v,{kx:sx*side+fx,kz:sz*side+fz,kb:10,heavy:true,crit:r.crit});if(h.k==='e')stunEnemy(h.o,1.3);CAMS(.35);hitstop=Math.max(hitstop,.05);});break;
  case 'terremoto':for(let k=0;k<4;k++){const tp=.2+k*.2;if(p>=tp&&!A.done[k]){A.done[k]=true;const d=3+k*3,x=P.pos.x+fx*d,z=P.pos.z+fz*d;aoe(x,z,3.2,1.4*m,{heavy:true,launch:6,kb:6});slamFx(x,z,3.2,[.55,.45,.3]);CAMS(.4);}}
    H.body.position.y=.55;break;
  }
  if(p>=1){P.atk=null;H.body.position.y=.55;}
}
function weaponFx(h){if(h.k!=='e')return;const e=h.o;for(const f of P.stats.fx){if(f==='burn')e.burn=Math.max(e.burn,2.5);else if(f==='poison')e.poison=Math.max(e.poison||0,4);else if(f==='slow')e.slow=Math.max(e.slow||0,2.5);else if(f==='stun'&&RND()<.3)stunEnemy(e,1.1);else if(f==='freeze'&&RND()<.14&&e.state!=='stun'&&!e.T.boss){stunEnemy(e,1.5);e.frozen=1.5;}else if(f==='bleed')bleedEnemy(e,5);else if(f==='shock'&&RND()<.5)shockArc(e);}}
function bleedEnemy(e,t){e.bleed=Math.max(e.bleed||0,t);e.bleedDmg=Math.max(1,Math.round(P.stats.dmg*.16));}
function shockArc(e){let best=null,bd=7;for(const o of ENEMIES){if(o===e||o.state==='dead'||o.state==='gone'||o.T.animal)continue;const d=Math.hypot(o.x-e.x,o.z-e.z);if(d<bd){bd=d;best=o;}}if(!best)return;boltLine(new THREE.Vector3(e.x,(e.y||0)+1.2,e.z),new THREE.Vector3(best.x,(best.y||0)+1.2,best.z));damageEnemy(best,Math.max(1,Math.round(P.stats.dmg*.4)),{kx:0,kz:0,kb:0,noStagger:true,col:'#fff080'});}
const ZONES_FX=[];
function updZonesFx(dt){for(let i=ZONES_FX.length-1;i>=0;i--){const z=ZONES_FX[i];z.t-=dt;z.tick-=dt;const gy=heightAt(z.x,z.z);
  if(RND()<.7){const a=RND()*TAU,r=Math.sqrt(RND())*z.r;emit(big,z.x+Math.cos(a)*r,gy+rr(.3,1.2),z.z+Math.sin(a)*r,0,.3,0,1,z.kind==='veneno'?.15:.3,z.kind==='veneno'?.45:.1,z.kind==='veneno'?.1:.5,0,0);}
  if(z.tick<=0){z.tick=.5;forTargets(z.x,z.z,z.r,(h,dd)=>{if(h.k!=='e')return;damageEnemy(h.o,Math.max(1,Math.round(z.dmg)),{kx:0,kz:0,kb:0,noStagger:true,col:'#9aff6a'});h.o.poison=Math.max(h.o.poison||0,2);h.o.slow=Math.max(h.o.slow||0,1);});}
  if(z.t<=0)ZONES_FX.splice(i,1);}}
// agujero negro (especial legendario del mago)
const VOIDS=[];
function castVoid(m){const t=computeAim().clone();const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x6020c0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(t.x,heightAt(t.x,t.z)+1.5,t.z);s.scale.set(4,4,1);scene.add(s);
  const core=new THREE.Mesh(Sph(.9,16,12),basic(0x000000));s.add(core);VOIDS.push({x:t.x,z:t.z,s,t:2.2,tick:0,dmg:P.stats.dmg*m});CAMS(.3);}
function updVoids(dt){for(let i=VOIDS.length-1;i>=0;i--){const v=VOIDS[i];v.t-=dt;v.tick-=dt;v.s.scale.setScalar(4+Math.sin(time*20)*.4);
  for(let k=0;k<4;k++){const a=RND()*TAU,r=rr(3,9);emit(soft,v.x+Math.cos(a)*r,v.s.position.y+rr(-1,1),v.z+Math.sin(a)*r,-Math.cos(a)*r*1.5,0,-Math.sin(a)*r*1.5,.6,.5,.15,.9,0,0);}
  forTargets(v.x,v.z,10,(h,dd)=>{if(h.k!=='e'||h.o.T.boss)return;h.o.kvx+=(v.x-h.o.x)/(dd||1)*30*dt;h.o.kvz+=(v.z-h.o.z)/(dd||1)*30*dt;});
  if(v.tick<=0){v.tick=.3;aoe(v.x,v.z,6,.35*v.dmg/P.stats.dmg,{noStagger:true,kb:0,col:'#c080ff'});}
  if(v.t<=0){aoe(v.x,v.z,6.5,3.6*v.dmg/P.stats.dmg,{heavy:true,launch:7,kb:9,col:'#c080ff'});for(let k=0;k<80;k++){const a=RND()*TAU,b=RND()*PI;emit(sparks,v.x,v.s.position.y,v.z,Math.cos(a)*Math.sin(b)*12,Math.cos(b)*12,Math.sin(a)*Math.sin(b)*12,.8,.7,.3,1,4,2);}CAMS(.8);hitstop=.12;scene.remove(v.s);VOIDS.splice(i,1);}}}
function explodeX(p){const r=p.boom||4;
  for(let i=0;i<50;i++){const a=RND()*TAU,b=RND()*PI;emit(sparks,p.pos.x,p.pos.y,p.pos.z,Math.cos(a)*Math.sin(b)*9,Math.cos(b)*9,Math.sin(a)*Math.sin(b)*9,.6,1,.55,.2,6,2);}
  for(let i=0;i<14;i++)emit(big,p.pos.x,p.pos.y,p.pos.z,rr(-2,2),rr(0,2),rr(-2,2),.5,.5,.2,.05,0,2);
  forTargets(p.pos.x,p.pos.z,r,(h,dd)=>{const r2=rollDmg(p.dmg*(1-dd/(r*2)));applyHit(h,r2.v,{kx:(h.o.x-p.pos.x)/(dd||1),kz:(h.o.z-p.pos.z)/(dd||1),kb:8,heavy:true,launch:5,crit:r2.crit});if(p.burn&&h.k==='e')h.o.burn=3;});CAMS(.45);hitstop=Math.max(hitstop,.06);}
const BOLTS=[];
function chainLightning(m){
  P.H.muzzle.getWorldPosition(_v1);let from=_v1.clone();const hit=new Set();let cur=aimLock&&aimLock.R?aimLock:null;
  if(!cur){let bd=1e9;const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);for(const e of ENEMIES){if(e.d>20||e.state==='dead'||e.state==='gone'||e.state==='freed')continue;const dx=e.x-P.pos.x,dz=e.z-P.pos.z;if((dx*fx+dz*fz)/(e.d||1)<.3)continue;if(e.d<bd){bd=e.d;cur=e;}}}
  if(!cur){showMsg('No hay enemigos cerca para el rayo',1.2);return;}
  for(let j=0;j<5&&cur;j++){hit.add(cur);const to=new THREE.Vector3(cur.x,cur.y+cur.R.hc,cur.z);boltLine(from,to);const r=rollDmg(P.stats.dmg*1.8*m);damageEnemy(cur,r.v,{kx:0,kz:0,kb:1,crit:r.crit,col:'#9af0ff'});if(cur.state!=='dead')stunEnemy(cur,.35);
    for(let i=0;i<10;i++)emit(sparks,to.x,to.y,to.z,rr(-3,3),rr(-3,3),rr(-3,3),.3,.6,.9,1,0,2);
    from=to;let nx=null,bd=8;for(const e of ENEMIES){if(hit.has(e)||e.state==='dead'||e.state==='gone'||e.state==='freed'||e.d>60)continue;const d=Math.hypot(e.x-cur.x,e.z-cur.z);if(d<bd){bd=d;nx=e;}}cur=nx;}
  CAMS(.2);
}
function boltLine(a,b){const pts=[];const n=8;for(let i=0;i<=n;i++){const t=i/n;pts.push(lerp(a.x,b.x,t)+(i&&i<n?rr(-.4,.4):0),lerp(a.y,b.y,t)+(i&&i<n?rr(-.4,.4):0),lerp(a.z,b.z,t)+(i&&i<n?rr(-.4,.4):0));}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));const l=new THREE.Line(g,new THREE.LineBasicMaterial({color:0xaef4ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));l.frustumCulled=false;scene.add(l);BOLTS.push({l,t:.3});}
const METEORS=[];
function updSkillFx(dt){
  for(let i=BOLTS.length-1;i>=0;i--){const b=BOLTS[i];b.t-=dt;b.l.material.opacity=Math.max(0,b.t/.3);if(b.t<=0){scene.remove(b.l);b.l.geometry.dispose();b.l.material.dispose();BOLTS.splice(i,1);}}
  for(let i=METEORS.length-1;i>=0;i--){const M=METEORS[i];M.t+=dt;if(M.t<0)continue;
    if(!M.s){if(M.fol&&M.fol.state!=='dead'&&M.fol.state!=='gone'){M.x=M.fol.x;M.z=M.fol.z;}M.x+=M.ox;M.z+=M.oz;M.s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff7020,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));M.s.scale.set(2.4,2.4,1);scene.add(M.s);M.y=heightAt(M.x,M.z)+18;}
    const gy=heightAt(M.x,M.z);M.y-=dt*50;M.s.position.set(M.x+(M.y-gy)*.25,M.y,M.z);emit(soft,M.s.position.x,M.y,M.z,0,1,0,.5,1,.45,.1,0,1);
    if(M.y<=gy){scene.remove(M.s);M.s.material.dispose();METEORS.splice(i,1);
      for(let k=0;k<30;k++){const a=RND()*TAU;emit(sparks,M.x,gy+.3,M.z,Math.cos(a)*rr(3,8),rr(3,9),Math.sin(a)*rr(3,8),.7,1,.55,.2,14,1);}for(let k=0;k<10;k++)emit(big,M.x,gy+.5,M.z,rr(-2,2),rr(0,2),rr(-2,2),.5,.5,.2,.05,0,2);
      forTargets(M.x,M.z,3.2,(h,dd)=>{const r=rollDmg(M.dmg);applyHit(h,r.v,{kx:(h.o.x-M.x)/(dd||1),kz:(h.o.z-M.z)/(dd||1),kb:6,heavy:true,launch:4,crit:r.crit,col:'#ff9a4a'});if(h.k==='e')h.o.burn=2;});CAMS(.3);}}
  updZonesFx(dt);updVoids(dt);
}
// ---------- objetos arrojadizos ----------
function throwPress(){if(mode!=='play'||!P.alive||P.dodge)return;let sel=P.throwSel||'bomba';if(!INV[sel])sel=sel==='bomba'?'cuchillos':'bomba';if(!INV[sel]){showMsg('No tienes objetos para lanzar. Fabrícalos en la mesa de artesanía.',2);return;}
  if(P.throwCd>0)return;P.throwCd=.45;INV[sel]--;const t=computeAim();P.H.RA.wr.getWorldPosition(_v1);P.yaw=Math.atan2(t.x-P.pos.x,t.z-P.pos.z);
  const lv=PROG[P.cls].lvl;
  if(sel==='cuchillos'){for(const off of[-.06,0,.06]){const d=_v2.subVectors(t,_v1).normalize();const c=Math.cos(off),sn=Math.sin(off),x=d.x*c+d.z*sn,z=-d.x*sn+d.z*c;spawnProj('knife',_v1,new THREE.Vector3(x,d.y+.03,z).multiplyScalar(42),{g:2,dmg:18+lv*5,life:1.6});}}
  else{const tt=.8,g=14,v=new THREE.Vector3((t.x-_v1.x)/tt,(t.y-_v1.y)/tt+.5*g*tt,(t.z-_v1.z)/tt);spawnProj('bomb',_v1,v,{g,dmg:45+lv*10,life:3});}
}
function explodeBomb(p){for(let i=0;i<50;i++){const a=RND()*TAU,b=RND()*PI;emit(sparks,p.pos.x,p.pos.y,p.pos.z,Math.cos(a)*Math.sin(b)*10,Math.cos(b)*10,Math.sin(a)*Math.sin(b)*10,.6,1,.5,.15,8,2);}for(let i=0;i<16;i++)emit(big,p.pos.x,p.pos.y+.5,p.pos.z,rr(-2,2),rr(0,3),rr(-2,2),.6,.6,.25,.05,0,2);
  forTargets(p.pos.x,p.pos.z,3.8,(h,dd)=>{const r=Math.round(p.dmg*(1-dd/9));applyHit(h,r,{kx:(h.o.x-p.pos.x)/(dd||1),kz:(h.o.z-p.pos.z)/(dd||1),kb:9,heavy:true,launch:5});if(h.k==='e')h.o.burn=3;});CAMS(.5);}
function potCap(){return 10+(ACC.bolsa?6:0)+(ACC.morral?8:0);}

// ---------- cámara que no atraviesa muros ----------
function camBlock(hx,hy,hz,tx,ty,tz){if(inDungeon()){for(let i=1;i<=10;i++){const t=i/10;if(heightAt(lerp(hx,tx,t),lerp(hz,tz,t))<-1)return Math.max(.12,(i-1)/10);}return 1;}if(Math.hypot(P.pos.x-CASTLE.x,P.pos.z-CASTLE.z)>130)return 1;let f=1;
  for(let i=1;i<=10;i++){const t=i/10,x=lerp(hx,tx,t),z=lerp(hz,tz,t);for(const b of BOXES){if(b.tag==='barrier'&&!gateOpen)continue;if(x>b.minx-.3&&x<b.maxx+.3&&z>b.minz-.3&&z<b.maxz+.3){return Math.max(.15,(i-1)/10);}}}return f;}

// ---------- guardado de la partida ----------
const SLOT=(()=>{try{return Math.max(1,Math.min(3,+(localStorage.getItem('lbdlp.slot')||1)||1));}catch(e){return 1;}})();
const slotKey=n=>'lbdlp.partida.v3'+(n>1?'.s'+n:''),slotDoc=n=>'partida'+(n>1?n:'');
const SAVEK=slotKey(SLOT);let cloudDB=null,cloudUID=null,noSave=false;let saveTimer=null,cloudRef=null,cloudBusy=false,cloudPend=false,lastSaved='',cloudLoad=null;
function saveData(){return {v:3,wv:5,REL,t:Date.now(),PROG,INV,STATS,ACC,fin:{dead:FINAL.dead,entered:FINAL.entered},arrows:P.arrows,chests:CHESTS.map((c,i)=>c.open?i:-1).filter(i=>i>=0),gate:gateOpen,boss:BOSS.dead,best:BOSS.best,cls:P.cls||menuHero};}
function saveSoon(){clearTimeout(saveTimer);saveTimer=setTimeout(saveNow,1500);}
function saveNow(){if(noSave)return;const d=saveData();const js=JSON.stringify(Object.assign({},d,{t:0}));if(js===lastSaved)return;lastSaved=js;try{localStorage.setItem(SAVEK,JSON.stringify(d));}catch(e){}cloudWrite();}
async function cloudWrite(){if(!cloudRef||noSave)return;if(cloudBusy){cloudPend=true;return;}cloudBusy=true;try{await cloudRef.set(JSON.parse(JSON.stringify(saveData())));}catch(e){}cloudBusy=false;if(cloudPend){cloudPend=false;cloudWrite();}}
function initCloud(){cloudLoad=(async()=>{try{if(!window.claude||typeof window.claude.use!=='function')return null;const db=await window.claude.use('db');const user=await window.claude.use('user');if(!db||!user)return null;const id=await user.id();if(!id)return null;cloudDB=db;cloudUID=id;
  cloudRef=db.doc('data/users/'+id+'/'+slotDoc(SLOT));const snap=await Promise.race([cloudRef.get(),new Promise((_,rej)=>setTimeout(()=>rej('tiempo'),10000))]);return snap&&snap.exists?snap.data():null;}catch(e){return null;}})();}
function localSave(){try{const s=localStorage.getItem(SAVEK);return s?JSON.parse(s):null;}catch(e){return null;}}
function applySave(d){if(!d||d.v!==3)return false;
  CLASS_IDS.forEach(k=>{const q=d.PROG&&d.PROG[k];if(!q)return;const p=PROG[k];p.lvl=q.lvl||1;p.xp=q.xp||0;p.sp=q.sp||0;p.w=q.w||0;if(!d.wv&&p.w===4)p.w=6;p.a=q.a||0;p.sk=q.sk||[];Object.assign(p.up,q.up||{});if(!d.wv)p.sp+=p.lvl-1;setTier(HEROES[k],p.w);});
  Object.assign(INV,d.INV||{});Object.assign(STATS,d.STATS||{});STATS.mb=STATS.mb||{};Object.assign(ACC,d.ACC||{});Object.assign(REL,d.REL||{});if(d.fin){FINAL.dead=!!d.fin.dead;FINAL.entered=!!d.fin.entered;}P.arrows=d.arrows||40;
  (d.chests||[]).forEach(i=>{const c=CHESTS[i];if(c&&!c.open){c.open=true;c.t=1;c.lid.rotation.x=-1.9;c.glow.material.opacity=0;}});
  if(d.gate&&!gateOpen)openGate(false);BOSS.best=d.best||0;if(d.boss&&((d.fin&&d.fin.entered)||(d.INV&&d.INV.llave>0)))bossAlreadyDead();
  applyWorldFlags();
  if(d.cls&&CLASSES[d.cls])menuHero=d.cls;lastSaved=JSON.stringify(Object.assign({},saveData(),{t:0}));return true;}
function hasProgress(){return CLASS_IDS.some(k=>PROG[k].lvl>1||PROG[k].xp>0)||STATS.chests>0;}
async function resetProgress(){noSave=true;try{localStorage.removeItem(SAVEK);}catch(e){}if(cloudRef){try{await cloudRef.delete();}catch(e){}}try{location.reload();}catch(e){}}
