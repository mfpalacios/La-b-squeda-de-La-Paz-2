// =====================================================================
//  FASE 6 · RÍO Y LAGO, MONSTRUOS DEL AGUA, VOLADORES Y GENERALES
// =====================================================================
RELICS.corazon={n:'Corazón de las Mareas',ic:'🌊',from:'nessa',d:'El corazón de Nessa, la serpiente del lago: +80 de vida máxima y regeneras 2 de vida por segundo.'};

// ---------- modelos ----------
function mkPirana(){const g=grp(),sc=eM('#5a6a72',{flatShading:true}),bel=eM('#c83a20'),fin=eM('#3a4a52'),teeth=std('#f0eee0',0,.4),eye=basic(0xffe040);
  const body=grp();body.position.y=.3;g.add(body);
  mesh(Sph(.5,12,10),sc,0,0,0,body).scale.set(.7,1,1.25);mesh(Sph(.42,10,8),bel,0,-.18,.12,body).scale.set(.62,.6,1.1);
  const jaw=grp();jaw.position.set(0,-.14,.42);body.add(jaw);mesh(Box(.34,.13,.36),bel,0,-.05,.14,jaw);
  for(let i=-2;i<=2;i++){mesh(Cone(.03,.11,4),teeth,i*.065,.04,.28,jaw,0,0,0,false);mesh(Cone(.03,.11,4),teeth,i*.065,-.1,.62,body,PI,0,0,false);}
  for(const s of[-1,1]){mesh(Sph(.06,8,6),eye,s*.2,.13,.42,body,0,0,0,false);mesh(Cone(.1,.32,4),fin,s*.3,-.1,.05,body,0,0,s*1.9).scale.set(1,1,.3);}
  mesh(Cone(.12,.5,4),fin,0,.52,-.08,body,-.4,0,0).scale.set(.3,1,1.6);
  const tail=grp();tail.position.z=-.58;body.add(tail);mesh(Cone(.32,.55,4),fin,0,0,-.25,tail,-PI/2,0,0).scale.set(.25,1,1.4);
  return {g,body,jaw,tail,mats:[sc,bel],hc:.15,hb:.9,r:.6};}
function mkNessa(){const g=grp(),sc=eM('#2a5a52',{flatShading:true}),bel=eM('#8ab8a0'),dk=eM('#14302c',{flatShading:true}),fin=std('#3a8a7a',0,.7,{side:THREE.DoubleSide}),eye=basic(0x7affe0),teeth=std('#f0eee0',0,.4);
  const body=grp();g.add(body);
  for(let i=0;i<3;i++){const h=mesh(Sph(1.5-i*.25,14,10),sc,0,.1,-4-i*3.4,body);h.scale.set(1,.75,1.4);for(let k=0;k<3;k++)mesh(Cone(.18,.7,4),dk,0,1.1-i*.18,-4-i*3.4-.6+k*.6,body,-.3,0,0);}
  const neck=grp();neck.position.set(0,0,-.6);body.add(neck);const segs=[];let par=neck;
  for(let i=0;i<6;i++){const sg=grp();sg.position.y=i?1.25:0;sg.rotation.x=i?.2:-.4;par.add(sg);const r=1.05-i*.1;mesh(Cyl(r*.9,r,1.4,10),sc,0,.6,0,sg);mesh(Cyl(r*.7,r*.78,1.3,8),bel,0,.6,r*.32,sg);mesh(Cone(.14,.5,4),dk,0,.7,-r*.9,sg,-.9,0,0);segs.push(sg);par=sg;}
  const head=grp();head.position.y=1.4;head.rotation.x=-.75;par.add(head);
  mesh(Box(1.1,.8,1.5),sc,0,0,.3,head);mesh(Box(.8,.5,1.1),sc,0,-.08,1.3,head);const jaw=grp();jaw.position.set(0,-.38,.5);head.add(jaw);mesh(Box(.75,.22,1.4),bel,0,0,.6,jaw);
  for(const s of[-1,1]){mesh(Sph(.13,8,6),eye,s*.45,.18,.65,head,0,0,0,false);const f=mesh(new THREE.PlaneGeometry(1.2,.9),fin,s*.6,.2,-.2,head,0,s*.9,0,false);f.rotation.z=s*.3;for(let k=0;k<4;k++)mesh(Cone(.05,.2,4),teeth,s*.28,-.25,.9+k*.25,head,PI,0,0,false);}
  for(let k=0;k<4;k++)mesh(Cone(.1,.6,4),dk,0,.45,-.3+k*.25,head,-1.2,0,0);
  const mouth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60e0ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mouth.position.set(0,-.2,1.9);mouth.scale.set(1.6,1.6,1);head.add(mouth);
  return {g,body,neck,segs,head,jaw,mouth,mats:[sc,bel],hc:6,hb:9,r:2.6};}
function mkFlyer(kind){const g=grp();const C={ptero:['#9a6a42','#e0b080','#6a3a22'],aguila:['#6a4a2c','#f0ece0','#3a2416'],gargola:['#7a7680','#5a5662','#3a3842']}[kind];
  const sc=eM(C[0],{flatShading:true}),bel=eM(C[1]),dk=eM(C[2],{flatShading:true}),beak=std(kind==='aguila'?'#e8b020':'#c8b080',0,.5),eye=basic(kind==='gargola'?0xff3020:0xffd040),wingM=std({ptero:'#c08050',aguila:'#8a6038',gargola:'#6a6672'}[kind],0,.85,{side:THREE.DoubleSide});
  const body=grp();g.add(body);mesh(Sph(.42,12,10),sc,0,0,0,body).scale.set(.75,.7,1.5);mesh(Sph(.32,10,8),bel,0,-.12,.15,body).scale.set(.7,.6,1.3);
  const head=grp();head.position.set(0,.18,.68);body.add(head);mesh(Sph(.22,10,8),kind==='aguila'?bel:sc,0,0,0,head);
  if(kind==='ptero'){mesh(Cone(.1,.9,6),beak,0,-.02,.5,head,PI/2,0,0);mesh(Cone(.08,.6,4),dk,0,.15,-.35,head,-2,0,0).scale.set(.4,1,1);}
  else if(kind==='aguila'){mesh(Cone(.09,.28,6),beak,0,-.04,.26,head,PI/2+.5,0,0);}
  else{mesh(Box(.24,.16,.24),sc,0,-.05,.18,head);for(const s of[-1,1])mesh(Cone(.05,.3,5),dk,s*.12,.2,-.05,head,-.6,0,s*.4);}
  for(const s of[-1,1])mesh(Sph(.04,6,4),eye,s*.12,.06,.16,head,0,0,0,false);
  const wing=(s)=>{const w=grp();w.position.set(s*.25,.1,.05);body.add(w);const sh=new THREE.Shape();sh.moveTo(0,0);if(kind==='aguila'){sh.lineTo(1.9,.3);sh.lineTo(2.2,-.2);sh.lineTo(1.9,-.55);sh.lineTo(1.4,-.75);sh.lineTo(.8,-.8);sh.lineTo(0,-.6);}else{sh.lineTo(2.2,.25);sh.lineTo(1.9,-.3);sh.lineTo(1.3,-.6);sh.lineTo(.6,-.85);sh.lineTo(0,-.5);}
    const geo=new THREE.ShapeGeometry(sh);geo.rotateX(PI/2);if(s<0)geo.scale(-1,1,1);mesh(geo,wingM,0,0,0,w,0,0,0,false);mesh(Cyl(.03,.05,2.2,5),dk,s*1.1,.02,.12,w,0,0,s*(PI/2+.1));return w;};
  const wingL=wing(1),wingR=wing(-1);
  const tail=grp();tail.position.z=-.6;body.add(tail);if(kind==='aguila'){mesh(new THREE.PlaneGeometry(.5,.6).rotateX(-PI/2),wingM,0,0,-.3,tail,0,0,0,false);}else mesh(Cone(.08,.9,5),sc,0,0,-.4,tail,-PI/2,0,0);
  for(const s of[-1,1])mesh(Cyl(.03,.03,.3,5),beak,s*.12,-.35,-.1,body,.3,0,0,false);
  const k=kind==='gargola'?1.3:1.6;g.scale.setScalar(k);return {g,body,head,wingL,wingR,tail,mats:[sc,bel],hc:.1*k,hb:.8*k,r:.9*k};}
function mkGeneral(base,k,banner){const R=ET[base].build();R.g.updateMatrixWorld(true);
  if(R.head){const bb=new THREE.Box3().setFromObject(R.head),top=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.max.y,(bb.min.z+bb.max.z)/2),w=Math.max(.13,Math.min(bb.max.x-bb.min.x,bb.max.z-bb.min.z)*.36);R.head.worldToLocal(top);
    const gold=std('#ffcc40',.8,.25),cr=grp();cr.position.copy(top);R.head.add(cr);mesh(Cyl(w,w*1.05,w*.5,10,1,true),gold,0,w*.15,0,cr);for(let i=0;i<5;i++){const a=i/5*TAU;mesh(Cone(w*.22,w*.6,4),gold,Math.cos(a)*w,w*.6,Math.sin(a)*w,cr);}mesh(new THREE.OctahedronGeometry(w*.2,0),basic(0xff3030),0,w*.2,w,cr,0,0,0,false);}
  const pole=grp();pole.position.set(-.3,0,-.3);R.g.add(pole);mesh(Cyl(.03,.03,2.8,6),std('#3a2614'),0,1.4,0,pole);const fl=mesh(new THREE.PlaneGeometry(.7,.9),std(banner,0,.9,{side:THREE.DoubleSide}),.36,2.3,0,pole,0,0,0,false);mesh(Sph(.06,8,6),std('#ffcc40',.8,.3),0,2.85,0,pole);
  R.flag=fl;R.g.scale.setScalar(k);R.hc*=k;R.hb*=k;R.r*=k;R.big=k;
  const au=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc040,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));au.position.y=.15;au.scale.set(2.6,.9,1);R.g.add(au);return R;}

// ---------- fichas ----------
Object.assign(ET,{
  pirana:{name:'Piraña Gigante',build:mkPirana,hp:70,dmg:9,speed:6.5,xp:30,aggro:14,swim:true,turn:12,anim:animPirana,ai:'pirana',zone:'Río y lago',beh:'Vive en el río. Si te acercas al agua salta fuera para morderte.',tip:'Lucha desde la orilla o desde el puente: en el agua eres más lento.',drops:[['carne',1,2,.8],['escama',1,1,.25],['perla',1,1,.35],['oro',4,10,.6]]},
  nessa:{name:'Nessa, la Serpiente del Lago',build:()=>scaleR(mkNessa(),1.3,0x7affe0,0x40c0ff),hp:3200,dmg:38,speed:3.2,xp:1500,aggro:30,poise:true,mini:true,swim:true,key:'nessa',ai:'nessa',anim:animNessa,leash:40,turn:2.5,respawn:300,zone:'Lago de las Mareas',beh:'Jefe del lago. Escupe chorros de agua, golpea con su cuerpo y se sumerge para aparecer en otro sitio.',tip:'Espera en la orilla a que se acerque y golpéala. Cuando se sumerge, no puedes herirla.',drops:[['perla',5,8,1],['escama',3,5,1],['pocion',2,3,1]]},
  ptero:{name:'Pterodáctilo',build:()=>mkFlyer('ptero'),hp:60,dmg:12,speed:6,xp:34,aggro:26,fly:true,alt0:7,ai:'fly',anim:animFly,turn:6,leash:70,zone:'Bosque Maldito y costas',beh:'Vuela en círculos y se lanza en picado para atacarte.',tip:'Mientras vuela alto sólo lo alcanzan flechas y hechizos. Tras el picado queda abajo: ¡golpéalo!',drops:[['cuero',1,2,.7],['hueso',1,2,.6],['colmillo',1,1,.4]]},
  aguila:{name:'Águila de Tormenta',build:()=>mkFlyer('aguila'),hp:48,dmg:10,speed:7,xp:26,aggro:24,fly:true,alt0:8,ai:'fly',anim:animFly,turn:7,leash:70,zone:'Colinas y bordes de la isla',beh:'Ave gigante que caza desde el cielo.',tip:'Esquiva justo cuando baja en picado.',drops:[['cuero',1,1,.5],['carne',1,2,.6]]},
  gargola:{name:'Gárgola',build:()=>mkFlyer('gargola'),hp:120,dmg:13,speed:5.2,xp:60,aggro:13,fly:true,alt0:6,ai:'fly',anim:animFly,turn:6,leash:60,poise:false,stone:true,zone:'Mazmorra de Malvor',beh:'Parece una estatua hasta que te acercas. Entonces despierta y ataca desde el aire.',tip:'Golpéala mientras aún es piedra: el primer golpe es gratis.',drops:[['piedra',2,4,.8],['cristal',1,2,.5],['esencia',1,1,.4]]},
  gduende:{name:'General de los esbirros',build:()=>mkGeneral('duende',1.5,'#8a1a1a'),hp:240,dmg:15,speed:4.4,xp:150,aggro:18,poise:true,general:true,ai:'duende',as:'duende',leash:45,respawn:240,minion:'duende',zone:'Campamentos de esbirros',beh:'Comanda cada campamento. Cuando pierde la mitad de la vida toca el cuerno y llama a sus esbirros.',tip:'Acaba primero con los esbirros que llama.',drops:[['oro',40,80,1],['hierro',2,4,.8],['cuero',2,3,.8],['pocion',1,1,.5]]},
  globo:{name:'General Hombre Lobo',build:()=>mkGeneral('hombrelobo',1.3,'#3a1a40'),hp:360,dmg:16,speed:6.8,xp:320,aggro:22,poise:true,general:true,ai:'hombrelobo',anim:animHumanoid,leash:55,respawn:240,minion:'lobo',zone:'Bosque Maldito',beh:'El alfa de las manadas. Salta sobre ti y aúlla para llamar a los lobos.',tip:'Cuando se agacha va a saltar: esquiva a un lado.',drops:[['pelaje',2,3,1],['colmillo',3,5,1],['oro',60,110,1]]},
  gesqueleto:{name:'Capitán Esqueleto',build:()=>mkGeneral('esqueleto',1.45,'#1a1a1a'),hp:200,dmg:14,speed:3.8,xp:260,aggro:28,ranged:true,poise:true,general:true,ai:'esqueleto',as:'esqueleto',leash:50,respawn:240,minion:'esqueleto',zone:'Bosque Maldito',beh:'Dirige a los arqueros no-muertos. Dispara flechas pesadas y levanta más esqueletos.',tip:'Acércate rápido: de cerca es débil.',drops:[['hueso',4,6,1],['esencia',1,2,.8],['oro',50,90,1]]},
  ggolem:{name:'General Gólem',build:()=>mkGeneral('golem',1.3,'#2a4a6a'),hp:600,dmg:30,speed:2.4,xp:380,aggro:18,poise:true,general:true,ai:'golem',as:'golem',turn:4,leash:45,respawn:240,zone:'Ruinas antiguas',beh:'Un gólem antiguo coronado que guarda las ruinas.',tip:'Sus golpes marcan un círculo rojo: sal de él y contraataca.',drops:[['piedra',5,8,1],['cristal',2,3,1],['hierro',3,5,1],['oro',60,110,1]]}
});
const ET_IDS3=['pirana','nessa','ptero','aguila','gargola','gduende','globo','gesqueleto','ggolem'];

// ---------- animaciones ----------
function animPirana(e,dt,s,amt,st){const R=e.R;R.tail.rotation.y=Math.sin(time*(st==='chase'?16:7)+e.phase)*.5;R.jaw.rotation.x=st==='wind'||st==='atk'?.6:.08+Math.sin(time*3)*.05;R.body.rotation.x=e.ay>0?clamp(-e.vy*.08,-.8,.8):0;}
function animNessa(e,dt,s,amt,st){const R=e.R;R.segs.forEach((sg,i)=>{sg.rotation.z=Math.sin(time*1.3+i*.6)*.06;});R.neck.rotation.x=lerp(R.neck.rotation.x,st==='bitew'?-.35:st==='bite'?.45:st==='spitw'?-.2:0,dt*6);
  R.jaw.rotation.x=lerp(R.jaw.rotation.x,st==='bitew'||st==='spitw'||st==='spit'?.6:.05,dt*10);R.mouth.material.opacity=st==='spitw'?.9:0;R.body.position.y=Math.sin(time*1.2)*.15;}
function animFly(e,dt,s,amt,st){const R=e.R;if(st==='stone'){R.wingL.rotation.z=1.2;R.wingR.rotation.z=-1.2;R.body.rotation.x=0;return;}
  const low=st==='dive',f=low?.15:Math.sin(time*(st==='rec'||st==='stun'?14:7)+e.phase)*.7;R.wingL.rotation.z=low?.9:f;R.wingR.rotation.z=low?-.9:-f;R.body.rotation.x=lerp(R.body.rotation.x,low?.55:st==='wind'?-.4:0,dt*6);R.head.rotation.x=st==='wind'?-.4:0;R.tail.rotation.y=Math.sin(time*2)*.2;}

// ---------- IA ----------
Object.assign(AI,{
  pirana(e,dt){const ph=heightAt(P.pos.x,P.pos.z),nearW=ph<.7&&Math.hypot(P.pos.x-e.x,P.pos.z-e.z)<16;
    if(e.state==='hurt'){e.vx*=.8;e.vz*=.8;if(e.t<=0)e.state='chase';return;}
    if(e.state==='idle'||e.state==='home'){const a=time*.6+e.phase;goTo(e,e.home.x+Math.cos(a)*5,e.home.z+Math.sin(a)*5,2);if(P.alive&&nearW&&!playerSafe&&!(P.invis>0))e.state='chase';return;}
    if(e.state==='chase'){if(!nearW||Math.hypot(e.x-e.home.x,e.z-e.home.z)>40){e.state='home';return;}if(e.d<3.4&&e.cd<=0){e.state='wind';e.t=.3;halt(e);facePlayer(e);}else goTo(e,P.pos.x,P.pos.z,e.T.speed);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.55;e.hit=false;e.vy=6.5;e.ay=.01;const l=e.d||1;e.lx=(P.pos.x-e.x)/l;e.lz=(P.pos.z-e.z)/l;for(let i=0;i<14;i++)emit(soft,e.x,.1,e.z,rr(-2,2),rr(1,4),rr(-2,2),.5,.75,.9,1,8,1);}}
    else if(e.state==='atk'){e.vx=e.lx*6;e.vz=e.lz*6;if(!e.hit&&e.d<2.3){e.hit=true;hurtPlayer(e.dmg,e.x,e.z,{kb:4});}if(e.t<=0){e.state='rec';e.t=.8;e.cd=rr(1,1.8);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  fly(e,dt){const T=e.T;if(e.alt==null)e.alt=T.stone?0:T.alt0;if(T.stone&&!e.woke&&e.state==='idle')e.state='stone';
    if(e.state==='stone'){halt(e);e.alt=0;if(P.alive&&e.d<T.aggro&&canAggro(e)){e.state='chase';e.woke=true;e.cd=1;for(let i=0;i<20;i++)emit(soft,e.x,e.y+1,e.z,rr(-2,2),rr(0,3),rr(-2,2),.6,.6,.6,.6,0,2);}return;}
    let ta=T.alt0;
    if(e.state==='stun'){ta=.6;}
    else if(e.state==='idle'||e.state==='home'){const a=time*.4+e.phase;goTo(e,e.home.x+Math.cos(a)*9,e.home.z+Math.sin(a)*9,T.speed*.6);if(canAggro(e)){e.state='chase';e.cd=rr(1,2);}}
    else if(e.state==='hurt'){e.vx*=.9;e.vz*=.9;ta=Math.max(1.5,e.alt);if(e.t<=0)e.state='rec',e.t=.5;}
    else if(e.state==='chase'){if(!P.alive||playerSafe||leashed(e)||e.d>T.aggro*2.4){e.state='home';}else{const a=Math.atan2(e.x-P.pos.x,e.z-P.pos.z)+dt*.9,r=9;goTo(e,P.pos.x+Math.sin(a)*r,P.pos.z+Math.cos(a)*r,T.speed);if(e.cd<=0&&e.d<22){e.state='wind';e.t=.6;halt(e);facePlayer(e);}}}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='dive';e.t=1.4;e.hit=false;}}
    else if(e.state==='dive'){ta=1.3;const dx=P.pos.x-e.x,dz=P.pos.z-e.z,l=Math.hypot(dx,dz)||1;e.vx=dx/l*T.speed*2.4;e.vz=dz/l*T.speed*2.4;e.fy=Math.atan2(dx,dz);
      if(!e.hit&&l<1.9&&e.alt<2.8){e.hit=true;hurtPlayer(e.dmg,e.x,e.z,{kb:6});e.state='rec';e.t=1.4;}else if(e.t<=0){e.state='rec';e.t=1.1;}}
    else if(e.state==='rec'){ta=1.4;e.vx*=.92;e.vz*=.92;if(e.t<=0){e.state='chase';e.cd=rr(2.2,3.5);}}
    e.alt=lerp(e.alt,ta,1-Math.exp(-(e.state==='dive'?3:1.6)*dt));},
  nessa(e,dt){const L=LAKE,R=e.R;if(e.alt==null)e.alt=-5;
    const pd=Math.hypot(P.pos.x-L.x,P.pos.z-L.z),near=P.alive&&!playerSafe&&!(P.invis>0)&&pd<L.rx+22;
    const spot=()=>{const a=Math.atan2(P.pos.z-L.z,P.pos.x-L.x);let bx=L.x+Math.cos(a)*L.rx*.8,bz=L.z+Math.sin(a)*L.rz*.8;return [bx,bz];};
    let ta=0;
    if(e.state==='idle'||e.state==='home'){ta=-5;goTo(e,L.x,L.z,2);if(near){e.state='rise';e.t=1.4;CAMS(.3);}}
    else if(e.state==='hurt'){e.state='fight';}
    else if(e.state==='rise'){halt(e);ta=0;facePlayer(e);if(RND()<.8)emit(soft,e.x+rr(-2,2),.2,e.z+rr(-2,2),rr(-2,2),rr(2,6),rr(-2,2),.8,.7,.9,1,10,2);if(e.t<=0){e.state='fight';e.cd=1;}}
    else if(e.state==='fight'||e.state==='chase'){if(!near){e.state='home';return;}const [bx,bz]=spot();const dm=Math.hypot(bx-e.x,bz-e.z);if(dm>2)goTo(e,bx,bz,e.T.speed);else halt(e);facePlayer(e);
      if(e.cd<=0){const r=RND();if(e.d<10){e.state='bitew';e.t=.8;}else if(r<.45){e.state='spitw';e.t=.8;}else if(r<.75){e.state='wave';e.t=1.1;e.sx=P.pos.x;e.sz=P.pos.z;e.ring=showRing(e.sx,e.sz,4,1.1);}else{e.state='dive';e.t=.9;}}}
    else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){e.state='bite';e.t=.35;frontHit(e,11,.35,e.dmg*1.2,10);CAMS(.3);}}
    else if(e.state==='bite'){halt(e);if(e.t<=0){e.state='fight';e.cd=rr(1.4,2.2);}}
    else if(e.state==='spitw'){halt(e);facePlayer(e);if(e.t<=0){R.head.getWorldPosition(_v1);for(let i=-1;i<=1;i++){const a=Math.atan2(P.pos.x-_v1.x,P.pos.z-_v1.z)+i*.18,v=new THREE.Vector3(Math.sin(a)*16,(P.pos.y+1-_v1.y)/1.6,Math.cos(a)*16);const p=spawnProj('orb',_v1.clone(),v,{owner:'enemy',dmg:e.dmg*.7,life:3,homing:.25});p.m.material.color.set(0x60d0ff);}e.state='fight';e.cd=rr(1.6,2.6);}}
    else if(e.state==='wave'){halt(e);if(e.t<=0){e.ring=null;if(Math.hypot(P.pos.x-e.sx,P.pos.z-e.sz)<4.3)hurtPlayer(e.dmg,e.sx,e.sz,{kb:12});for(let i=0;i<40;i++){const a=RND()*TAU;emit(soft,e.sx,heightAt(e.sx,e.sz)+.3,e.sz,Math.cos(a)*7,rr(2,7),Math.sin(a)*7,.8,.6,.85,1,12,2);}CAMS(.5);e.state='fight';e.cd=rr(1.4,2.4);}}
    else if(e.state==='dive'){ta=-5;halt(e);if(e.t<=0){const [bx,bz]=spot();const a=RND()*TAU;e.x=bx+Math.cos(a)*4;e.z=bz+Math.sin(a)*4;if(heightAt(e.x,e.z)>-.6){e.x=bx;e.z=bz;}e.state='rise';e.t=1;}}
    else if(e.state==='stun'){ta=-.5;}
    if(e.state!=='idle'&&e.state!=='home'&&e.state!=='dive'&&e.state!=='rise')ta=0;else if(e.state==='rise')ta=0;
    e.alt=lerp(e.alt,ta,1-Math.exp(-2.5*dt));if(e.alt<-2&&RND()<.2)emit(soft,e.x+rr(-1.5,1.5),.1,e.z+rr(-1.5,1.5),0,1,0,.6,.7,.9,1,0,1);}
});

// ---------- puente, juncos y monstruos del agua ----------
function buildRiver(){const G=new THREE.Group();scene.add(G);const B=BRIDGE,wood=new THREE.MeshLambertMaterial({map:woodTex}),dk=std('#3a2614'),y=B.y;
  G.position.set(B.x,0,B.z);const L=B.hl*2;mesh(Box(4.6,.3,L),wood,0,y-.15,0,G);for(let i=0;i<L/1.2;i++)mesh(Box(4.8,.06,.9),dk,0,y+.02,-L/2+.6+i*1.2,G,0,0,0,false);
  for(const s of[-1,1]){mesh(Box(.14,.14,L),dk,s*2.3,y+1,0,G);for(let i=0;i<=L/3;i++){const z=-L/2+i*3;mesh(Box(.18,1.1,.18),dk,s*2.3,y+.5,z,G);mesh(Cyl(.22,.25,4,8),dk,s*2,y-2,z,G);}}
  bake(G);addCull(G,B.x,B.z,220);
  const n0=scene.children.length,r=rng(606),reed=std('#5a7a3a',0,.9),rk=std('#6a6460',0,.95,{flatShading:true});
  for(let i=0;i<260;i++){const x=rr2(-320,320),side=r()<.5?-1:1,z=riverZ(x)+side*(RIV_W+rr2(1,5));if(Math.hypot(x,z)>R*.95)continue;const h=heightAt(x,z);if(h<-.6||h>1.4)continue;if(Math.abs(x-B.x)<5&&Math.abs(z-B.z)<B.hl+3)continue;
    if(r()<.75)for(let k=0;k<5;k++)mesh(Cyl(.02,.03,1.2+r()*.8,4),reed,x+rr2(-.4,.4),h+.6,z+rr2(-.4,.4),null,rr2(-.2,.2),0,rr2(-.2,.2),false);else mesh(new THREE.DodecahedronGeometry(.4+r()*.6,0),rk,x,h,z,null,r(),r(),r());}
  mergeStatic(scene.children.slice(n0));
}
// ---------- aparición de los nuevos enemigos del mundo ----------
const GENERALS=[];
function spotNear(x,z,rad,minH){for(let i=0;i<60;i++){const a=R1()*TAU,d=R1()*rad,px=x+Math.cos(a)*d,pz=z+Math.sin(a)*d,h=heightAt(px,pz);if(h>(minH||1.4)&&!reserved(px,pz))return [px,pz];}return null;}
function spawnGeneral(type,x,z){const s=spotNear(x,z,8,1.4)||[x,z];const lv=lvlAt(s[0],s[1]);const e=spawnEnemy(type,s[0],s[1],lv);e.home={x:s[0],z:s[1]};GENERALS.push(e);return e;}
function spawnWorld6(){
  for(let i=0;i<14;i++){const x=-260+i*40+rr2(-10,10),z=riverZ(x);if(heightAt(x,z)<-.5&&Math.abs(x-BRIDGE.x)>6&&Math.hypot(x,z)<R*.9){const e=spawnEnemy('pirana',x,z,4+Math.floor(Math.abs(x)/80));e.home={x,z};}}
  for(let i=0;i<4;i++){const a=i/4*TAU,x=LAKE.x+Math.cos(a)*LAKE.rx*.55,z=LAKE.z+Math.sin(a)*LAKE.rz*.55;const e=spawnEnemy('pirana',x,z,6);e.home={x,z};}
  {const e=spawnEnemy('nessa',LAKE.x,LAKE.z,14);e.maxHp=e.hp=ET.nessa.hp;e.dmg=ET.nessa.dmg;e.xp=ET.nessa.xp;e.home={x:LAKE.x,z:LAKE.z};e.state='idle';MINIS.push(e);}
  for(let i=0;i<5;i++){const s=spotNear(CURSED.x+rr2(-40,40),CURSED.z+rr2(-40,40),10,1.5);if(s){const e=spawnEnemy('ptero',s[0],s[1],7);e.home={x:s[0],z:s[1]};}}
  for(let i=0;i<7;i++){const a=i/7*TAU+.3,rd=R*.72,s=spotNear(Math.cos(a)*rd,Math.sin(a)*rd,14,1.5);if(s&&Math.hypot(s[0]-CAMP.x,s[1]-CAMP.z)>60){const e=spawnEnemy(i%2?'aguila':'ptero',s[0],s[1],lvlAt(s[0],s[1])+1);e.home={x:s[0],z:s[1]};}}
  GOB_CAMPS.forEach(g=>spawnGeneral('gduende',g.x,g.z));
  spawnGeneral('globo',CURSED.x+18,CURSED.z+26);spawnGeneral('gesqueleto',CURSED.x-14,CURSED.z-10);spawnGeneral('ggolem',RUINS.x,RUINS.z);
}
function spawnGargoyles(){}
// ---------- generales ----------
function onGeneralKill(e){MINIBAR=null;if(!BOSS.active&&!FINAL.active)bossBarShow(false);STATS.gen=(STATS.gen||0)+1;
  ENEMIES.forEach(m=>{if(m.minion&&m.gen===e&&m.state!=='dead'&&m.state!=='gone'){m.state='dead';m.t=0;}});
  const gold=Math.round(80+e.lvl*12);setTimeout(()=>{addItem('oro',gold);addItem('pocion',1);if(RND()<.35)addItem('pergamino',1);},600);lootOrbs(e.x,e.y+e.R.hc,e.z,14);
  showMsg(`¡<b>${e.T.name}</b> derrotado!<br><span style="color:#ffd27a">+${e.xp} XP · +${gold} de oro · botín de general</span>`,3.4);}
function updGeneralExtra(e){if(e.T.general&&!e.called2&&e.hp<e.maxHp*.5&&e.state!=='dead'&&e.T.minion){e.called2=true;for(let i=0;i<3;i++){const m=spawnMinion(e.T.minion,e.x,e.z,Math.max(1,e.lvl-1));if(m)m.gen=e;}showMsg(`¡El ${e.T.name} llama refuerzos!`,2);CAMS(.3);}
  if(e.R.flag)e.R.flag.rotation.y=Math.sin(time*3+e.phase)*.25;}
