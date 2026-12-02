// =====================================================================
//  FASE 9 · ESTADOS ALTERADOS, ARAÑAS Y CANGREJOS, PASTO DENSO,
//  BOSQUE SINIESTRO CON TORMENTA, AGUA NATURAL Y LAVA QUE QUEMA
// =====================================================================
// ---------------- estados del jugador ----------------
const ST={poison:0,pTick:0,slow:0,slowK:1,daze:0,disarm:0,acid:0,aTick:0,wob:0};
let _stUI=null;
function stUI(){if(_stUI)return _stUI;const fx=document.createElement('div');fx.className='ov';fx.id='stFx';fx.style.cssText='opacity:0;pointer-events:none;transition:opacity .25s;background:radial-gradient(ellipse at center,rgba(60,255,90,.0) 30%,rgba(40,200,60,.55) 100%);mix-blend-mode:screen';
  const fx2=document.createElement('div');fx2.className='ov';fx2.style.cssText='opacity:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(255,120,30,0) 40%,rgba(255,80,10,.5) 100%)';
  const ic=document.createElement('div');ic.style.cssText='position:fixed;left:16px;top:200px;display:flex;gap:6px;z-index:30;pointer-events:none;font:700 13px system-ui';
  const hud=document.getElementById('hud')||document.body;document.body.appendChild(fx);document.body.appendChild(fx2);hud.appendChild(ic);_stUI={fx,fx2,ic,last:''};return _stUI;}
function stApply(kind,o={}){if(!P.alive)return;
  if(kind==='poison'){const first=ST.poison<=0;ST.poison=Math.min(12,Math.max(ST.poison,0)+(o.t||5));ST.pDmg=Math.max(ST.pDmg||0,o.dmg||.012);if(first)showMsg('🕷️ ¡Envenenado! Pierdes vida y maná',1.4);}
  else if(kind==='slow'){ST.slow=Math.max(ST.slow,o.t||2.5);ST.slowK=Math.min(ST.slow>0?ST.slowK:1,o.k||.55);}
  else if(kind==='daze'){ST.daze=Math.max(ST.daze,o.t||2);}
  else if(kind==='disarm'){if(ST.disarm<=0){showMsg('🦀 ¡Te ha desarmado! No puedes atacar unos segundos',1.6);const H=P.H;if(H&&H.tiers[H.tier])H.tiers[H.tier].forEach(m=>m.visible=false);}ST.disarm=Math.max(ST.disarm,o.t||3.5);}
  else if(kind==='scorch'){ST.slow=Math.max(ST.slow,2.2);ST.slowK=Math.min(ST.slowK,.6);ST.daze=Math.max(ST.daze,1.4);ST.burnFx=1;showMsg('🔥 El fuego no te quema, pero aturde y frena tu equipo',1.4);}}
function stSpeed(){return ST.slow>0?ST.slowK:1;}
function updStatus(dt){const U=stUI();if(!P.alive){ST.poison=ST.slow=ST.daze=ST.acid=0;if(ST.disarm>0){ST.disarm=0;setTier(P.H,P.H.tier);}}
  if(ST.poison>0){ST.poison-=dt;ST.pTick-=dt;if(ST.pTick<=0){ST.pTick=.6;const d=Math.max(1,Math.round(P.stats.maxHp*ST.pDmg));P.hp-=d;P.mana=Math.max(0,P.mana-Math.max(1,P.stats.maxMana*.03));dmgNum(P.pos.x,P.pos.y+1.8,P.pos.z,'-'+d,'hurt','#8aff5a');if(P.hp<=0){P.hp=0;die();}}if(RND()<.3)emit(soft,P.pos.x+rr(-.3,.3),P.pos.y+rr(.4,1.6),P.pos.z+rr(-.3,.3),0,.6,0,.5,.4,1,.3,-.2,0);if(ST.poison<=0)ST.pDmg=0;}
  if(ST.acid>0){ST.acid-=dt;ST.aTick-=dt;if(ST.aTick<=0){ST.aTick=.8;const d=Math.max(1,Math.round(P.stats.maxHp*.01*(1-P.stats.red*.5)));P.hp-=d;dmgNum(P.pos.x,P.pos.y+1.8,P.pos.z,'-'+d,'hurt','#c8ff3a');if(P.hp<=0){P.hp=0;die();}}}
  if(ST.slow>0){ST.slow-=dt;if(ST.slow<=0)ST.slowK=1;}if(ST.daze>0)ST.daze-=dt;if(ST.burnFx>0)ST.burnFx-=dt*.8;
  if(ST.disarm>0){ST.disarm-=dt;if(ST.disarm<=0){setTier(P.H,P.H.tier);showMsg('⚔️ Recuperas tu arma',1);}}
  const pz=Math.max(ST.poison>0?.55+Math.sin(time*3)*.15:0,ST.acid>0?.35:0);U.fx.style.opacity=pz.toFixed(2);U.fx2.style.opacity=Math.max(0,Math.min(.8,(ST.burnFx||0)*.8,0)+(P.burn>0?.35:0)+(ST.burnFx>0?ST.burnFx*.5:0)).toFixed(2);
  const ic=(ST.poison>0?'<span style="background:#1e4a1e;color:#9f9;padding:3px 7px;border-radius:9px">🕷️ Veneno '+Math.ceil(ST.poison)+'s</span>':'')+(ST.slow>0?'<span style="background:#1e2e4a;color:#9cf;padding:3px 7px;border-radius:9px">🐌 Lento</span>':'')+(ST.daze>0?'<span style="background:#4a3e1e;color:#fd8;padding:3px 7px;border-radius:9px">💫 Aturdido</span>':'')+(ST.disarm>0?'<span style="background:#4a1e1e;color:#f99;padding:3px 7px;border-radius:9px">🦀 Desarmado '+Math.ceil(ST.disarm)+'s</span>':'')+(ST.acid>0?'<span style="background:#3a4a10;color:#df8;padding:3px 7px;border-radius:9px">☣️ Lluvia ácida</span>':'');
  if(ic!==U.last){U.ic.innerHTML=ic;U.last=ic;}}
// mareo: la cámara se balancea
function postCam(dt){const w=Math.max(ST.poison>0?1:0,ST.daze>0?1.3:0,ST.acid>0?.4:0);ST.wob=lerp(ST.wob,w,1-Math.exp(-3*dt));if(ST.wob>.01){camera.rotateZ(Math.sin(time*1.9)*.06*ST.wob);camera.rotateX(Math.sin(time*1.3+1)*.025*ST.wob);const f=1+Math.sin(time*2.3)*.04*ST.wob;camera.fov=(camera.userData.f0||(camera.userData.f0=camera.fov))*f;camera.updateProjectionMatrix();}else if(camera.userData.f0&&camera.fov!==camera.userData.f0){camera.fov=camera.userData.f0;camera.updateProjectionMatrix();}}

// ---------------- ARAÑA GIGANTE ----------------
function mkArana(){const g=grp(),ch=vM('#2a2220'),hair=eM('#1a1412'),ab=vM('#2e2420'),mark=new THREE.MeshBasicMaterial({color:0xa01818}),fang=std('#1a0e0a',0,.3),tip=std('#d8d0c0',0,.35);
  const body=grp();body.position.y=1.0;g.add(body);
  // cefalotórax y abdomen con marca roja
  mesh(vcol(loftG([[-.35,0,.32,.2],[-.1,.04,.42,.26],[.2,.04,.4,.24],[.42,0,.26,.16]],14),counter(0,.2,.7,1.2)),ch,0,0,.15,body);
  const abd=grp();abd.position.set(0,.15,-.3);body.add(abd);
  mesh(vcol(loftG([[0,0,.2,.2],[-.3,.1,.62,.55],[-.8,.15,.78,.68],[-1.3,.1,.62,.55],[-1.6,0,.2,.2]],16),(x,y,z)=>{const st=Math.abs(Math.sin(z*7+x*2))<.12&&y>.2?.55:1;return counter(.1,.6,.75,1.25)(x,y,z)*st;}),ab,0,0,0,abd);
  for(let i=0;i<4;i++)mesh(Box(.32-i*.06,.02,.08),mark,0,.82-i*.02,-.55-i*.22,abd,0,0,0,false);mesh(new THREE.OctahedronGeometry(.13,0),mark,0,.83,-1.0,abd,0,0,0,false).scale.set(1.2,.2,1.6);
  for(let i=0;i<34;i++){const a=R1()*TAU,zz=-.3-R1()*1.2;mesh(Cone(.025,.16,3),hair,Math.cos(a)*.6*Math.sin((zz+1.6)/1.6*PI),.15+Math.sin(a)*.55,zz,abd,-.4+R1()*.8,0,a-PI/2);}
  // 8 ojos
  for(let i=0;i<8;i++){const sx=(i%4-1.5)*.08,sy=i<4?.18:.24,r=i===1||i===2?.045:.03;eyeBall(body,sx,sy,.55+(i<4?.05:0),r,0xff2010,i===1||i===2);}
  // quelíceros con colmillos
  const fangs=[];for(const s of[-1,1]){const f=grp();f.position.set(s*.1,0,.6);body.add(f);mesh(loftG([[0,0,.07,.07],[.12,-.06,.05,.05]],8),ch,0,0,0,f);mesh(taperG([[0,-.06,.12],[0,-.18,.16],[-s*.04,-.26,.1]],.035,.004,8,5),fang,0,0,0,f);fangs.push(f);}
  // 8 patas: cadera, rodilla y tarso
  const legs=[];for(let i=0;i<4;i++)for(const s of[-1,1]){const a=(i-1.5)*.42;const hip=grp();hip.position.set(s*.32,.0,.3-i*.17);hip.rotation.y=s>0?PI/2-a:-PI/2+a;body.add(hip);
    const fem=grp();fem.rotation.x=-.9;hip.add(fem);mesh(vcol(taperG([[0,0,0],[0,.02,.55],[0,0,1.05]],.07,.055,8,6),.9),ch,0,0,0,fem);for(let k=0;k<5;k++)mesh(Cone(.012,.1,3),hair,0,.05,.15+k*.18,fem,-.3,0,0);
    const kn=grp();kn.position.z=1.05;kn.rotation.x=1.9;fem.add(kn);mesh(Sph(.065,8,6),ch,0,0,0,kn);mesh(vcol(taperG([[0,0,0],[0,.01,.6],[0,0,1.15]],.055,.03,8,6),.9),ch,0,0,0,kn);
    const ta=grp();ta.position.z=1.15;ta.rotation.x=.35;kn.add(ta);mesh(taperG([[0,0,0],[0,0,.25],[0,-.02,.45]],.03,.008,6,5),tip,0,0,0,ta);legs.push({hip,fem,kn,ta,s,i,ph:(i%2===(s>0?0:1))?0:PI});}
  g.scale.setScalar(1.15);return {g,body,abd,fangs,sleg:legs,mats:[ch,ab],hc:1.0,hb:2.0,r:1.5};}
function animArana(e,dt,s,amt,st){const R=e.R,sp=Math.hypot(e.vx,e.vz);e.gph=(e.gph||0)+dt*(2+sp*1.8);
  for(const L of R.sleg){const p=e.gph+L.ph+L.i*.4,lift=Math.max(0,Math.sin(p));L.hip.rotation.x=0;L.fem.rotation.x=-.9-lift*.45*Math.min(1,amt+.15);L.kn.rotation.x=1.9+lift*.35*amt;L.hip.rotation.z=Math.cos(p)*.28*amt*L.s;
    if(st==='leapw'){L.fem.rotation.x=-.55;L.kn.rotation.x=2.3;}else if(st==='leap'){L.fem.rotation.x=-1.4;L.kn.rotation.x=1.2;}else if(st==='bitew'&&L.i===0){L.fem.rotation.x=-1.6;L.kn.rotation.x=1.3;}}
  R.body.position.y=(st==='leapw'?.7:1.0)+Math.abs(Math.sin(e.gph*2))*.04*amt;R.abd.rotation.x=Math.sin(time*2+e.phase)*.05+(st==='webw'?-.5:0);
  const fo=st==='bitew'?.6:st==='bite'?-.2:Math.sin(time*6+e.phase)*.08;R.fangs[0].rotation.y=fo;R.fangs[1].rotation.y=-fo;}
// ---------------- CANGREJO GIGANTE ----------------
function mkCangrejo(){const g=grp(),sh=vM('#8a3a22'),sh2=eM('#5a2416'),bel=vM('#d8b090'),spk=std('#e8d8c0',0,.4),barn=eM('#8a8a78',{flatShading:true});
  const body=grp();body.position.y=.85;g.add(body);
  const shell=loftG([[-.6,-.05,.3,.12],[-.45,0,.75,.3],[-.1,.05,.95,.38],[.25,.04,.92,.36],[.5,0,.7,.26],[.62,-.05,.35,.12]],18);
  mesh(vcol(shell,(x,y,z)=>y<-.02?[1.8,1.6,1.3]:(.8+.3*Math.abs(Math.sin(x*9)*Math.cos(z*7)))),sh,0,0,0,body);
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.4;mesh(Cone(.05,.18,5),spk,Math.sin(a)*.8,.2,Math.cos(a)*.55,body,Math.cos(a)*.6,0,-Math.sin(a)*.6);}
  for(let i=0;i<6;i++)mesh(rockG(.07,i,0),barn,(R1()-.5)*1,.32,(R1()-.5)*.6,body);
  for(const s of[-1,1]){const st2=grp();st2.position.set(s*.18,.25,.55);body.add(st2);mesh(taperG([[0,0,0],[0,.2,.03],[s*.03,.32,.04]],.035,.03,6,5),sh,0,0,0,st2);eyeBall(st2,0,.36,.04,.05,0x101010,false);}
  // pinzas: hombro, codo y pinza móvil
  const claws=[];for(const s of[-1,1]){const a=grp();a.rotation.order='YXZ';a.position.set(s*.75,0,.45);a.rotation.y=s*.6;body.add(a);
    mesh(vcol(taperG([[0,0,0],[s*.25,.05,.25],[s*.3,.05,.55]],.12,.1,8,7),.95),sh,0,0,0,a);
    const el=grp();el.position.set(s*.3,.05,.55);a.add(el);el.rotation.y=-s*.9;mesh(vcol(taperG([[0,0,0],[0,.02,.35]],.11,.15,6,8),.95),sh,0,0,0,el);
    const pz=grp();pz.position.z=.42;el.add(pz);mesh(vcol(loftG([[-.05,0,.2,.13],[.15,0,.22,.14],[.35,.0,.14,.08],[.55,-.02,.03,.03]],12),(x,y,z)=>y<0?1.5:.9),sh,0,0,0,pz);
    for(let k=0;k<4;k++)mesh(Cone(.02,.06,4),spk,s*.05,-.08,.15+k*.1,pz,PI,0,0,false);
    const fg=grp();fg.position.set(0,-.1,.12);pz.add(fg);mesh(vcol(taperG([[0,0,0],[0,-.03,.2],[0,.02,.42]],.07,.015,8,6),.9),sh2,0,0,0,fg);
    claws.push({a,el,pz,fg,s});}
  // 6 patas articuladas
  const legs=[];for(let i=0;i<3;i++)for(const s of[-1,1]){const hip=grp();hip.position.set(s*.8,-.05,.15-i*.3);hip.rotation.y=s>0?PI/2+(i-1)*.35:-PI/2-(i-1)*.35;body.add(hip);
    const fem=grp();fem.rotation.x=-.5;hip.add(fem);mesh(vcol(taperG([[0,0,0],[0,.05,.45],[0,0,.7]],.06,.05,8,6),.9),sh,0,0,0,fem);
    const kn=grp();kn.position.z=.7;kn.rotation.x=1.6;fem.add(kn);mesh(Sph(.05,8,6),sh2,0,0,0,kn);mesh(vcol(taperG([[0,0,0],[0,0,.5],[0,-.02,.8]],.05,.008,8,6),.9),sh,0,0,0,kn);legs.push({hip,fem,kn,s,i,ph:((i+(s>0?1:0))%2)?PI:0});}
  g.scale.setScalar(1.25);return {g,body,claws,sleg:legs,mats:[sh,bel],hc:.8,hb:1.6,r:1.4};}
function animCangrejo(e,dt,s,amt,st){const R=e.R;e.gph=(e.gph||0)+dt*(3+Math.hypot(e.vx,e.vz)*2.4);
  for(const L of R.sleg){const p=e.gph+L.ph+L.i*.6,lift=Math.max(0,Math.sin(p));L.fem.rotation.x=-.5-lift*.4*Math.min(1,amt+.1);L.kn.rotation.x=1.6+lift*.25*amt;L.hip.rotation.z=Math.cos(p)*.2*amt*L.s;}
  R.body.position.y=.85+Math.abs(Math.sin(e.gph))*.04*amt;R.body.rotation.z=Math.sin(e.gph)*.04*amt;
  R.claws.forEach((C,i)=>{let ax=-.1+Math.sin(time*1.5+i)*.08,ey=-C.s*.9,open=.15+Math.max(0,Math.sin(time*2.5+i*2))*.35;
    if(st==='pinchw'&&i===(e.side||0)){ax=-.9;ey=-C.s*.3;open=.7;}else if(st==='pinch'&&i===(e.side||0)){ax=.1;ey=-C.s*.1;open=0;}else if(st==='guard'){ax=-.3;ey=-C.s*1.5;open=0;}
    C.a.rotation.x=lerp(C.a.rotation.x,ax,dt*12);C.el.rotation.y=lerp(C.el.rotation.y,ey,dt*12);C.fg.rotation.x=lerp(C.fg.rotation.x,open,dt*15);});}
// ---------------- IA ----------------
Object.assign(AI,{
  arana(e,dt){if(baseStates(e,dt))return;
    if(e.state==='chase'){e.wb=(e.wb==null?rr(2,4):e.wb)-dt;if(e.d<3.2&&e.cd<=0){e.state='bitew';e.t=.4;halt(e);facePlayer(e);}
      else if(e.d>7&&e.d<15&&e.wb<=0){e.state='webw';e.t=.7;halt(e);facePlayer(e);}else if(e.d>4.5&&e.d<9&&e.cd<=0&&RND()<.02){e.state='leapw';e.t=.55;halt(e);facePlayer(e);}
      else{const a=Math.atan2(e.x-P.pos.x,e.z-P.pos.z)+(e.d<8?.6:0)*(e.side?1:-1);goTo(e,P.pos.x+Math.sin(a)*Math.min(e.d,2.5),P.pos.z+Math.cos(a)*Math.min(e.d,2.5),e.T.speed);}}
    else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){e.state='bite';e.t=.25;if(frontHit(e,3.6,.3,e.dmg,4))stApply('poison',{t:5,dmg:.014});}}
    else if(e.state==='bite'){halt(e);if(e.t<=0){e.state='rec';e.t=.6;e.cd=rr(1.2,1.9);}}
    else if(e.state==='webw'){halt(e);facePlayer(e);if(e.t<=0){const from=new THREE.Vector3(e.x,e.y+1.3,e.z);const a=Math.atan2(P.pos.x-e.x,P.pos.z-e.z),l=e.d;const v=new THREE.Vector3(Math.sin(a)*14,(P.pos.y+1-from.y)/(l/14)+3,Math.cos(a)*14);
      const p=spawnProj('orb',from,v,{owner:'enemy',dmg:e.dmg*.4,life:2.2,homing:.15});p.m.material.color.set(0xe8e8e8);p.onHit=()=>{stApply('slow',{t:3,k:.4});showMsg('🕸️ ¡Telaraña! Te mueves más lento',1.2);};e.wb=rr(5,8);e.state='rec';e.t=.5;}}
    else if(e.state==='leapw'){halt(e);facePlayer(e);if(e.t<=0){e.state='leap';e.t=.55;e.hit=false;const dx=P.pos.x-e.x,dz=P.pos.z-e.z,l=Math.hypot(dx,dz)||1;e.lv={x:dx/l*Math.min(16,l*1.8),z:dz/l*Math.min(16,l*1.8)};}}
    else if(e.state==='leap'){e.vx=e.lv.x;e.vz=e.lv.z;e.R.g.position.y+=Math.sin((.55-e.t)/.55*PI)*.5;if(!e.hit&&e.d<2.2){e.hit=true;if(hurtPlayer(e.dmg*1.2,e.x,e.z,{kb:7}))stApply('poison',{t:4,dmg:.012});}if(e.t<=0){foeSlam(e.x,e.z,1.5);e.state='rec';e.t=.7;e.cd=rr(1,1.6);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  cangrejo(e,dt){if(baseStates(e,dt))return;e.gT=(e.gT||0)-dt;
    if(e.state==='chase'){if(e.d<3.4&&e.cd<=0){e.side=RND()<.5?0:1;e.state='pinchw';e.t=.55;halt(e);facePlayer(e);}
      else{const a=Math.atan2(e.x-P.pos.x,e.z-P.pos.z)+dt*1.2*(e.dir||1);if(RND()<.005)e.dir=-(e.dir||1);const tx=P.pos.x+Math.sin(a)*Math.max(2.6,e.d-1.5),tz=P.pos.z+Math.cos(a)*Math.max(2.6,e.d-1.5);goTo(e,tx,tz,e.T.speed);e.fy=Math.atan2(P.pos.x-e.x,P.pos.z-e.z)+PI/2*(e.dir||1)*.0;}}
    else if(e.state==='pinchw'){halt(e);facePlayer(e);if(e.t<=0){e.state='pinch';e.t=.3;if(frontHit(e,3.8,.25,e.dmg,6)&&RND()<.55)stApply('disarm',{t:3.5});}}
    else if(e.state==='pinch'){halt(e);if(e.t<=0){e.state='rec';e.t=.6;e.cd=rr(1.3,2);}}
    else if(e.state==='guard'){halt(e);facePlayer(e);if(e.t<=0){e.state='chase';e.gT=rr(5,8);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}}});
Object.assign(ET,{
  arana:{name:'Araña Gigante',build:mkArana,hp:150,dmg:15,speed:6.8,xp:80,aggro:20,ai:'arana',anim:animArana,turn:7,leash:55,minL:8,zone:'Límites del mapa',beh:'Caza desde los bordes de la isla. Muerde inyectando veneno que te quita vida y maná, lanza telarañas que te frenan y salta sobre ti.',tip:'Cuando levanta las patas delanteras va a morder: esquiva. Si te envenena, aléjate y usa una poción.',drops:[['colmillo',1,3,.8],['esencia',1,1,.4],['cuero',1,2,.5]]},
  cangrejo:{name:'Cangrejo Gigante',build:mkCangrejo,hp:240,dmg:17,speed:4.6,xp:90,aggro:15,poise:true,ai:'cangrejo',anim:animCangrejo,turn:5,leash:40,minL:8,zone:'Playas de los confines',beh:'Se mueve de lado alrededor de ti. Su pinza puede desarmarte por unos segundos y su caparazón aguanta mucho.',tip:'Ataca después de que cierre la pinza. Si te desarma, esquiva hasta recuperar tu arma.',drops:[['perla',1,1,.35],['piedra',1,3,.7],['carne',1,2,.6]]}});
ET_IDS3.push('arana','cangrejo');
// el cangrejo se cubre con el caparazón tras varios golpes
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){if(e&&e.type==='cangrejo'&&e.state!=='dead'){e.hits=(e.hits||0)+1;if(e.state==='guard')dmg=Math.max(1,Math.round(dmg*.3));else if(e.hits>=4&&e.gT<=0&&e.state!=='pinch'){e.hits=0;e.state='guard';e.t=1.6;}}return _de(e,dmg,o);};}
function edgeSpot(minR,maxR,hmin,hmax){for(let i=0;i<300;i++){const a=R1()*TAU,r=lerp(minR,maxR,R1()),x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);if(h<hmin||h>hmax||reserved(x,z))continue;if(Math.hypot(x-CAMP.x,z-CAMP.z)<90)continue;return [x,z];}return null;}
function spawnWorld9(){
  for(let k=0;k<7;k++){const s=edgeSpot(R*.86,R*.98,.6,3.5);if(!s)continue;const n=2+(k%2);for(let i=0;i<n;i++){const t=findSpot(s[0],s[1],7);if(t)spawnEnemy('cangrejo',t[0],t[1],0);}}
  for(let k=0;k<7;k++){const s=edgeSpot(R*.78,R*.92,2,14);if(!s)continue;const n=1+(k%3===0?2:1);for(let i=0;i<n;i++){const t=findSpot(s[0],s[1],8);if(t)spawnEnemy('arana',t[0],t[1],0);}}
  // trolls en el bosque siniestro
  for(let i=0;i<6;i++){const s=findSpot(CURSED.x,CURSED.z,80,(x,z)=>cursedW(x,z)>.5);if(s)spawnEnemy('trollcueva',s[0],s[1],0);}
  for(let i=0;i<3;i++){const s=findSpot(CURSED.x,CURSED.z,85,(x,z)=>cursedW(x,z)>.4);if(s)spawnEnemy('arana',s[0],s[1],0);}}

// ---------------- PASTO DENSO ALREDEDOR DEL JUGADOR ----------------
const GR9={cells:new Map(),size:22,geo:null,mat:null,queue:[]};
function grass9Geo(){const P0=[],C=[],N=[];const blades=8;
  for(let b=0;b<blades;b++){const ang=b/blades*PI+R1()*.4,ca=Math.cos(ang),sa=Math.sin(ang),ox=(R1()-.5)*.35,oz=(R1()-.5)*.35,h=.34+R1()*.32,w=.045+R1()*.02,lean=.1+R1()*.18,la=R1()*TAU;
    const lx=Math.cos(la)*lean,lz=Math.sin(la)*lean;const pts=[[-w,0],[w,0],[-w*.6,.55],[w*.6,.55],[0,1]];const cc=[.38,.38,.75,.75,1.15];
    const V=pts.map(([u,v])=>[ox+u*ca+lx*v*v,v*h,oz+u*sa+lz*v*v]);const tri=[[0,1,2],[1,3,2],[2,3,4]];
    for(const t of tri)for(const k of t){P0.push(...V[k]);C.push(cc[k]*.95,cc[k],cc[k]*.85);N.push(lx*.4,1,lz*.4);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.computeBoundingSphere();return g;}
function grass9Init(){GR9.geo=grass9Geo();GR9.mat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  GR9.mat.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 ip=instanceMatrix[3];float sw=(sin(uT*1.7+ip.x*.3+ip.z*.23)*.6+sin(uT*3.1+ip.x*.9)*.25)*.16*position.y*position.y*2.;transformed.x+=sw;transformed.z+=sw*.6;');};}
const _gm=new THREE.Matrix4(),_gq=new THREE.Quaternion(),_ge=new THREE.Euler(),_gs=new THREE.Vector3(),_gp=new THREE.Vector3(),_gc=new THREE.Color();
function grassOK(x,z){const h=heightAt(x,z);if(h<.9||h>30)return 0;if(Math.abs(x)>R*1.05||Math.abs(z)>R*1.05)return 0;
  if(pathW(x,z)>.35)return 0;if(Math.hypot(x-VOLC.x,z-VOLC.z)<VOLC.r*1.25)return 0;const cd=Math.max(Math.abs(x-CASTLE.x),Math.abs(z-CASTLE.z));if(cd<CW+6)return 0;
  if(Math.hypot(x-TW.x,z-TW.z)<TW.R+2)return 0;if(Math.hypot(x-CAMP.x,z-CAMP.z)<7||Math.hypot(x-RUINS.x,z-RUINS.z)<13)return 0;if(GOB_CAMPS.some(g=>Math.hypot(x-g.x,z-g.z)<5))return 0;if(TENTS.some(t=>Math.hypot(x-t.x,z-t.z)<6))return 0;
  const sl=Math.abs(heightAt(x+1,z)-h)+Math.abs(heightAt(x,z+1)-h);if(sl>1.1)return 0;return h;}
function genCell(ix,iz){const S=GR9.size,N=Math.round((isTouch?380:620)*Math.max(.35,(QUAL[SET.quality]||{grass:1}).grass||1));const cg=new THREE.BufferGeometry();for(const k of['position','color','normal'])cg.setAttribute(k,GR9.geo.attributes[k]);const m=new THREE.InstancedMesh(cg,GR9.mat,N);m.instanceColor=new THREE.InstancedBufferAttribute(new Float32Array(N*3),3);let n=0;
  for(let i=0;i<N*2&&n<N;i++){const x=(ix+R1())*S,z=(iz+R1())*S;const dens=.25+.75*smooth(.3,.62,fbm(x*.03+7,z*.03,2));if(R1()>dens)continue;const h=grassOK(x,z);if(!h)continue;
    const cw=cursedW(x,z),pw=pathW(x,z),sc=(.7+R1()*.6)*(1-pw*.6)*(cw>.4?.85:1)*(1+smooth(.5,.8,fbm(x*.05,z*.05,2))*.5);
    _ge.set((R1()-.5)*.25,R1()*TAU,(R1()-.5)*.25);_gq.setFromEuler(_ge);_gs.set(sc,sc*(.85+R1()*.4),sc);_gp.set(x,h-.04,z);_gm.compose(_gp,_gq,_gs);m.setMatrixAt(n,_gm);
    const v=fbm(x*.08,z*.08,2);if(cw>.35)_gc.setRGB(lerp(.2,.3,v),lerp(.16,.22,v),lerp(.13,.17,v)).multiplyScalar(.7+R1()*.5);else _gc.setRGB(lerp(.2,.42,v),lerp(.4,.55,v),lerp(.12,.16,v)).multiplyScalar(.85+R1()*.3);
    if(h<2)_gc.lerp(_gc.clone().setRGB(.5,.5,.3),.4);m.setColorAt(n,_gc);n++;}
  m.count=n;m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true;m.frustumCulled=true;m.receiveShadow=false;m.castShadow=false;
  cg.boundingSphere=new THREE.Sphere(new THREE.Vector3((ix+.5)*S,heightAt((ix+.5)*S,(iz+.5)*S),(iz+.5)*S),S*.8+2);
  scene.add(m);return m;}
// el bounding sphere de InstancedMesh se calcula por geometría; lo fijamos por celda
function updGrass9(){if(!GR9.geo)return;const S=GR9.size,cx=camera.position.x,cz=camera.position.z,RAD=(isTouch?34:46)*(PERF.grassK||1);const inD=typeof inDungeon==='function'&&inDungeon();
  const i0=Math.floor((cx-RAD)/S),i1=Math.floor((cx+RAD)/S),j0=Math.floor((cz-RAD)/S),j1=Math.floor((cz+RAD)/S);let made=0;
  if(!inD)for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){const k=i+','+j;if(GR9.cells.has(k))continue;const d=Math.hypot((i+.5)*S-cx,(j+.5)*S-cz);if(d>RAD+S*.5)continue;if(made>=1)continue;GR9.cells.set(k,genCell(i,j));made++;}
  for(const [k,m] of GR9.cells){const [i,j]=k.split(',').map(Number);const d=Math.hypot((i+.5)*S-cx,(j+.5)*S-cz);if(d>RAD+S*1.6||inD){scene.remove(m);m.dispose();GR9.cells.delete(k);}else m.visible=d<RAD+S*.6;}}

// ---------------- ÁRBOLES GIGANTES DEL BOSQUE SINIESTRO ----------------
function giantTreeGeo(seed){const parts=[];const bk='#1a1518',bk2='#241c22';const r=(a,b)=>a+(b-a)*hash(seed++,7);
  const trunk=taperG([[0,-.5,0],[r(-.4,.4),4,r(-.4,.4)],[r(-.8,.8),8,r(-.8,.8)],[r(-1,1),12,r(-1,1)],[r(-1.2,1.2),15,r(-1.2,1.2)]],1.25,.28,10,7);parts.push(part(trunk,bk));
  for(let i=0;i<6;i++){const a=i/6*TAU+r(-.3,.3);parts.push(part(taperG([[Math.cos(a)*.6,1.2,Math.sin(a)*.6],[Math.cos(a)*1.8,.3,Math.sin(a)*1.8],[Math.cos(a)*3.2,-.4,Math.sin(a)*3.2]],.6,.08,5,5),bk2));}
  for(let i=0;i<9;i++){const a=r(0,TAU),y=r(7,14),L=r(3.5,6.5),e=r(.3,.9);const p0=[Math.cos(a)*.4,y,Math.sin(a)*.4],p1=[Math.cos(a)*L*.5,y+L*e*.5,Math.sin(a)*L*.5],p2=[Math.cos(a+r(-.4,.4))*L,y+L*e+r(-1,1),Math.sin(a+r(-.4,.4))*L];
    parts.push(part(taperG([p0,p1,p2],.42,.05,6,5),bk));for(let k=0;k<3;k++){const b=a+r(-1,1),q0=[p1[0]+(p2[0]-p1[0])*k*.3,p1[1]+(p2[1]-p1[1])*k*.3,p1[2]+(p2[2]-p1[2])*k*.3];parts.push(part(taperG([q0,[q0[0]+Math.cos(b)*1.2,q0[1]+r(.4,1.4),q0[2]+Math.sin(b)*1.2],[q0[0]+Math.cos(b)*2.2,q0[1]+r(.6,2.4),q0[2]+Math.sin(b)*2.2]],.12,.02,3,3),bk2));}}
  return merge(parts);}
const GIANTS=[];
function buildCursedGiants(){const geos=[giantTreeGeo(11),giantTreeGeo(57),giantTreeGeo(203)];const lists=[[],[],[]];
  for(let i=0;i<12000&&lists[0].length+lists[1].length+lists[2].length<(isTouch?36:55);i++){const a=R1()*TAU,r=Math.sqrt(R1())*112,x=CURSED.x+Math.cos(a)*r,z=CURSED.z+Math.sin(a)*r,h=heightAt(x,z);
    if(h<.8||cursedW(x,z)<.3||reserved(x,z))continue;const s=1.15+R1()*1.0;if(!plFree(x,z,2.6*s))continue;const o={x,y:h-.3,z,s,ry:R1()*TAU,type:'dead',hp:999,alive:true,giant:true};lists[i%3].push(o);GIANTS.push(o);plAdd(x,z,2.6*s);o.col=addCircle(x,z,1.05*s,o);}
  lists.forEach((l,i)=>treeChunks.push(...chunked(geos[i],giantMat(),l,{r:20,chunk:95})));}

// ---------------- TORMENTA SOBRE EL BOSQUE SINIESTRO ----------------
const STORM={clouds:[],rain:null,acidT:30,acidOn:0,boltT:6,bolts:[],light:null,flash:0};
function buildStorm(){const G=new THREE.Group();scene.add(G);STORM.g=G;
  for(let i=0;i<16;i++){const a=R1()*TAU,r=Math.sqrt(R1())*80;const m=new THREE.SpriteMaterial({map:cloudTex,depthWrite:false,transparent:true,opacity:.85,color:new THREE.Color(.16,.13,.2),fog:false});const s=new THREE.Sprite(m);
    s.position.set(CURSED.x+Math.cos(a)*r,48+R1()*16,CURSED.z+Math.sin(a)*r);s.scale.set(90+R1()*70,30+R1()*18,1);s.userData.b={x:s.position.x,z:s.position.z,ph:R1()*TAU};G.add(s);STORM.clouds.push(s);}
  const N=isTouch?500:800,pos=new Float32Array(N*6);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const rm=new THREE.LineBasicMaterial({color:0x9a90b0,transparent:true,opacity:.5,depthWrite:false});const L=new THREE.LineSegments(g,rm);L.frustumCulled=false;L.visible=false;scene.add(L);STORM.rain=L;STORM.rp=[];for(let i=0;i<N;i++)STORM.rp.push({x:rr(-25,25),y:rr(0,22),z:rr(-25,25),v:rr(26,34)});
  STORM.light=new THREE.PointLight(0xc8b8ff,0,140,1.5);scene.add(STORM.light);}
function lightningBolt(x,z,dmg){const gy=heightAt(x,z);const pts=[];let px=x+rr(-4,4),pz=z+rr(-4,4);for(let i=0;i<=10;i++){const y=gy+48*(1-i/10);pts.push([lerp(px,x,i/10)+(i&&i<10?rr(-2.2,2.2):0),y,lerp(pz,z,i/10)+(i&&i<10?rr(-2.2,2.2):0)]);}
  const g=taperG(pts,.35,.12,30,4);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xe8e0ff,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));scene.add(m);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xb8a0ff,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(x,gy+2,z);gl.scale.set(14,14,1);scene.add(gl);
  STORM.bolts.push({m,gl,t:.45});STORM.flash=1;STORM.light.position.set(x,gy+20,z);
  // cráter quemado
  const cr=new THREE.Mesh(new THREE.CircleGeometry(2.6,20).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0x0a0806,transparent:true,opacity:.75,depthWrite:false}));cr.position.set(x,gy+.06,z);scene.add(cr);STORM.bolts.push({cr,t:9});
  for(let i=0;i<30;i++)emit(sparks,x,gy+.3,z,rr(-6,6),rr(2,9),rr(-6,6),.7,.85,.8,1,12,0);foeSlam(x,z,2.5);
  const d=Math.hypot(P.pos.x-x,P.pos.z-z);if(d<3.4)hurtPlayer(dmg,x,z,{kb:10});if(d<60)CAMS(d<10?.9:.3);}
function updStorm(dt){if(!STORM.rain)return;const cw=mode==='play'||mode==='dead'?cursedW(P.pos.x,P.pos.z):0;const inD=typeof inDungeon==='function'&&inDungeon();
  STORM.clouds.forEach(s=>{const b=s.userData.b;s.position.x=b.x+Math.sin(time*.03+b.ph)*12;s.position.z=b.z+Math.cos(time*.025+b.ph)*12;s.material.color.setRGB(.16+STORM.flash*.6,.13+STORM.flash*.55,.2+STORM.flash*.7);});
  STORM.flash=Math.max(0,STORM.flash-dt*3.2);STORM.light.intensity=STORM.flash*6*(.6+Math.random()*.4);
  for(let i=STORM.bolts.length-1;i>=0;i--){const b=STORM.bolts[i];b.t-=dt;if(b.m){b.m.material.opacity=Math.max(0,b.t/.45)*(Math.random()<.3?.3:1);b.gl.material.opacity=b.m.material.opacity;}if(b.cr)b.cr.material.opacity=Math.min(.75,b.t/3);if(b.t<=0){if(b.m){scene.remove(b.m);scene.remove(b.gl);b.m.geometry.dispose();}if(b.cr){scene.remove(b.cr);b.cr.geometry.dispose();}STORM.bolts.splice(i,1);}}
  const active=cw>.25&&!inD&&mode==='play';STORM.rain.visible=cw>.15&&!inD;
  if(STORM.rain.visible){const a=STORM.rain.geometry.attributes.position.array,cp=camera.position;let i=0;const acid=STORM.acidOn>0;STORM.rain.material.color.set(acid?0x9aff40:0x9a90b0);STORM.rain.material.opacity=(acid?.75:.45)*Math.min(1,cw*1.6);
    for(const r of STORM.rp){r.y-=r.v*dt;if(r.y<-2){r.y=22;r.x=rr(-25,25);r.z=rr(-25,25);}const x=cp.x+r.x,y=cp.y-6+r.y,z=cp.z+r.z;a[i++]=x;a[i++]=y;a[i++]=z;a[i++]=x+.15;a[i++]=y-1.1;a[i++]=z+.1;}STORM.rain.geometry.attributes.position.needsUpdate=true;}
  if(!active)return;
  // lluvia ácida por rachas
  STORM.acidT-=dt;if(STORM.acidOn>0){STORM.acidOn-=dt;if(!inCover())ST.acid=Math.max(ST.acid,.5);if(STORM.acidOn<=0)STORM.acidT=rr(28,45);}else if(STORM.acidT<=0){STORM.acidOn=8;showMsg('☣️ ¡Lluvia ácida! Busca refugio bajo los árboles o sal del bosque',2);}
  // rayos: avisan con un círculo y caen
  STORM.boltT-=dt;if(STORM.boltT<=0){STORM.boltT=rr(4,8);const n=RND()<.35?3:1;for(let k=0;k<n;k++){const tx=P.pos.x+(k?rr(-9,9):rr(-1.5,1.5)),tz=P.pos.z+(k?rr(-9,9):rr(-1.5,1.5)),dl=1.2+k*.25;showRing(tx,tz,3.2,dl);STORM.bolts.push({t:dl,strike:{x:tx,z:tz}});}}
  for(const b of STORM.bolts)if(b.strike&&b.t<=.02&&!b.done){b.done=true;lightningBolt(b.strike.x,b.strike.z,Math.round(P.stats.maxHp*.16));}}
function inCover(){for(const t of GIANTS)if(Math.hypot(t.x-P.pos.x,t.z-P.pos.z)<5*t.s)return true;for(const t of TREES){if(!t.alive)continue;const dx=t.x-P.pos.x,dz=t.z-P.pos.z;if(Math.abs(dx)<6&&Math.abs(dz)<6&&Math.hypot(dx,dz)<(t.giant?4.5:2.2)*Math.min(1.5,t.s))return true;}return false;}

// ---------------- LAVA QUE QUEMA ----------------
const LAVA=[];let lavaTick=0;
function updLava(dt){if(!P.alive||mode!=='play')return;lavaTick-=dt;let hot=false;for(const L of LAVA){if(Math.abs(L.x-P.pos.x)>L.r+2||Math.abs(L.z-P.pos.z)>L.r+2)continue;if(Math.hypot(L.x-P.pos.x,L.z-P.pos.z)<L.r+.35&&P.pos.y<(L.y==null?heightAt(L.x,L.z):L.y)+1.2){hot=true;break;}}
  if(hot){P.burn=Math.max(P.burn||0,2.5);ST.burnFx=Math.max(ST.burnFx||0,.8);if(lavaTick<=0){lavaTick=.35;const d=Math.max(2,Math.round(P.stats.maxHp*(REL.piel?.03:.06)));P.hp-=d;dmgNum(P.pos.x,P.pos.y+1.8,P.pos.z,'-'+d+' 🔥','hurt','#ff7a2a');CAMS(.12);for(let i=0;i<8;i++)emit(sparks,P.pos.x+rr(-.4,.4),P.pos.y+.2,P.pos.z+rr(-.4,.4),rr(-1,1),rr(2,4),rr(-1,1),.6,1,.5,.1,8,0);if(P.hp<=0){P.hp=0;die();}}}}

// ---------------- AGUA MÁS NATURAL ----------------
function naturalWater(){const M=ocean.material;
  M.vertexShader='uniform float t;uniform float hr;varying vec3 vW;float wv(vec2 p,float t){return sin(p.x*.045+t*1.1)*.2+cos(p.y*.06+t*.8)*.16+sin((p.x+p.y)*.02+t*.5)*.12;}void main(){vec4 wp=modelMatrix*vec4(position,1.);float sea=smoothstep(hr*.8,hr*.98,length(wp.xz));wp.y+=wv(wp.xz,t)*mix(.12,1.,sea);vW=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}';
  M.fragmentShader='uniform float t,fogD,hr;uniform vec3 deep,shallow,skyC,sunC,sunDir,fogC,camP;uniform sampler2D hmap;varying vec3 vW;\n'+
  'float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}'+
  'float hf(vec2 p){return n2(p*.32+vec2(t*.13,t*.05))*.5+n2(p*.85-vec2(t*.21,-t*.12))*.32+n2(p*2.4+vec2(t*.4,t*.33))*.18;}'+
  'void main(){vec2 p=vW.xz;float e=.2;float h0=hf(p);float dx=(hf(p+vec2(e,0.))-h0)/e,dz=(hf(p+vec2(0.,e))-h0)/e;float sea=smoothstep(hr*.8,hr*.98,length(p));'+
  'vec3 n=normalize(vec3(-dx*.42,1.,-dz*.42));vec3 v=normalize(camP-vW);float fres=.03+.97*pow(1.-max(dot(n,v),0.),5.);'+
  'float gh=texture2D(hmap,(p+hr)/(2.*hr)).r*20.-10.;float depth=max(0.,-gh);'+
  'vec3 murk=vec3(.07,.12,.09);vec3 mid=vec3(.05,.15,.16);vec3 base=mix(murk,mid,smoothstep(.0,1.6,depth));base=mix(base,deep*.75,smoothstep(1.5,7.,depth));'+
  'base*=.85+.3*n2(p*.07+t*.01);vec3 sky=mix(skyC,vec3(.42,.46,.58),.3)*.9;vec3 c=mix(base,sky,fres*.8);'+
  'vec3 r=reflect(-v,n);float s=max(dot(r,sunDir),0.);c+=sunC*(pow(s,260.)*2.2+pow(s,20.)*.1);'+
  'float shore=1.-smoothstep(.0,.45,depth);float foam=shore*smoothstep(.62,.85,n2(p*1.7+vec2(t*.25,-t*.2)))*(.35+.65*sea);c=mix(c,vec3(.78,.8,.76),foam*.5);'+
  'float a=mix(.72,.96,smoothstep(.0,1.8,depth));a=mix(a,1.,fres*.55);a=max(a,foam*.55);a*=smoothstep(.0,.18,depth+.02);'+
  'float d=length(camP-vW);float f=1.-exp(-fogD*fogD*d*d);c=mix(c,fogC,f);'+
  'gl_FragColor=vec4(c,a);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}';
  M.needsUpdate=true;}

// ---------------- MONTAJE ----------------
function buildWorld9(){grass9Init();buildCursedGiants();buildStorm();naturalWater();}
function updPhase9(dt){updStatus(dt);updStorm(dt);updLava(dt);updGrass9();}
