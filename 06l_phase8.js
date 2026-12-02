// =====================================================================
//  FASE 8 · ISLA MÁS GRANDE: VOLCÁN, COLINA DEL VIGÍA, LAGO ESPEJO
//  BIOMA DE LAVA (interior del volcán) · ENEMIGOS MÁS FUERTES · MÁS DETALLE
// =====================================================================
DUNGEONS.volcan={id:'volcan',ox:700,oz:720,name:'Entrañas del Volcán',tint:'#4a1a0a',lava:true,
  shapes:[{x:0,z:95,r:12},{x:0,z:55,r:20},{x:-48,z:12,r:22},{x:42,z:-24,r:26},{x:0,z:-92,r:34}],tun:[[0,1,7],[1,2,8],[1,3,8],[3,4,9],[2,4,8]],
  rooms:['Boca del volcán','Salón de magma','Nido de salamandras','Cumbre de los dragones','Cráter de Ignar']};
DUNGEONS.volcan.rooms.forEach((r,i)=>{ZONES['volcan'+i]=[r,'Entrañas del Volcán'];});
Object.assign(ZONES,{volcanx:['Volcán Ardiente','Sólo los héroes que vencieron a Sylvaran pueden entrar'],colina:['Colina del Vigía','Una vieja torre vigila toda la isla'],lago2:['Lago Espejo','Aguas tranquilas… o no tanto']});
const VENT={x:VOLC.x-VOLC.r*.93,z:VOLC.z};

// ---------- más fuerza y velocidad para todos ----------
function boostSpeeds(){for(const k in ET){const T=ET[k];if(!T||T._sp)continue;T._sp=1;if(T.speed)T.speed*=T.boss?1.05:1.15;}}

// ---------- monstruos de lava ----------
function mkSalamandra(){const g=grp(),sc=eM('#5a1a10',{flatShading:true}),bel=eM('#c86a20'),dk=eM('#2a0a06',{flatShading:true}),glow=new THREE.MeshBasicMaterial({color:0xff8a20}),eye=basic(0xffe040);
  const body=grp();body.position.y=.55;g.add(body);mesh(Sph(.5,12,10),sc,0,0,0,body).scale.set(.8,.55,1.8);mesh(Sph(.4,10,8),bel,0,-.15,.1,body).scale.set(.75,.4,1.6);
  for(let i=0;i<7;i++){mesh(Cone(.08,.3,4),dk,0,.28,.7-i*.25,body,-.4,0,0);mesh(Sph(.06,6,4),glow,(i%2?.25:-.25),.18,.6-i*.22,body,0,0,0,false);}
  const head=grp();head.position.set(0,.1,1);body.add(head);mesh(Box(.5,.28,.6),sc,0,0,.2,head);const jaw=grp();jaw.position.set(0,-.12,.15);head.add(jaw);mesh(Box(.44,.1,.55),bel,0,0,.22,jaw);
  for(const s of[-1,1]){mesh(Sph(.06,8,6),eye,s*.2,.1,.3,head,0,0,0,false);mesh(new THREE.PlaneGeometry(.5,.35),std('#e05a10',0,.7,{side:THREE.DoubleSide}),s*.3,.12,-.05,head,0,s*.9,s*.3,false);}
  const mouth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff6a10,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mouth.position.set(0,-.05,.6);mouth.scale.set(.8,.8,1);head.add(mouth);
  const tail=grp();tail.position.z=-.85;body.add(tail);mesh(Cone(.3,1.6,6),sc,0,0,-.8,tail,-PI/2,0,0);mesh(Sph(.12,6,4),glow,0,.05,-1.4,tail,0,0,0,false);
  const legs=[];for(const [x,z] of[[.45,.55],[-.45,.55],[.45,-.5],[-.45,-.5]]){const l=grp();l.position.set(x,-.05,z);body.add(l);mesh(Cyl(.09,.07,.55,6),sc,Math.sign(x)*.15,-.2,0,l,0,0,Math.sign(x)*.9);mesh(Box(.18,.06,.24),dk,Math.sign(x)*.32,-.42,.05,l);legs.push(l);}
  g.scale.setScalar(1.35);return {g,body,head,jaw,mouth,tail,legs,mats:[sc,bel],hc:.7,hb:1.4,r:1};}
function lavaGolem(){const R=mkGolem();R.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial){o.material=o.material.clone();o.material.color.multiplyScalar(.32);}});
  const glow=new THREE.MeshBasicMaterial({color:0xff6a10});R.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(R.g);const h=bb.max.y-bb.min.y,w=bb.max.x-bb.min.x;
  for(let i=0;i<16;i++){const a=R1()*TAU,y=h*(.25+R1()*.6);mesh(Box(.07,.35+R1()*.4,.07),glow,Math.cos(a)*w*.28,y,Math.sin(a)*w*.22+.05,R.g,R1(),R1(),R1(),false);}
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.y=h*.55;gl.scale.set(w*1.6,h*.9,1);R.g.add(gl);return R;}
function magmaDragon(k){const R=mkDragon();R.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial){o.material=o.material.clone();o.material.color.multiplyScalar(.5);o.material.color.r=Math.min(1,o.material.color.r*1.6);}});
  const glow=new THREE.MeshBasicMaterial({color:0xff7a20});for(let i=0;i<10;i++)mesh(Sph(.09,6,4),glow,(i%2?.6:-.6)*.9,.4+R1()*.4,1.2-i*.3,R.body,0,0,0,false);if(k&&k!==1){R.g.scale.setScalar(k);R.hc*=k;R.hb*=k;R.r*=k;}return R;}
Object.assign(ET,{
  salamandra:{name:'Salamandra de Fuego',build:mkSalamandra,hp:120,dmg:14,speed:6,xp:70,aggro:20,ai:'salamandra',anim:animSala,turn:8,leash:60,zone:'Volcán Ardiente',beh:'Lagarto de lava muy rápido. Escupe bolas de fuego desde lejos y muerde de cerca.',tip:'La 🐺 Piel de Fenrok te hace inmune a su fuego.',drops:[['escama',1,2,.6],['cuero',1,2,.6],['cristal',1,1,.3]]},
  golemlava:{name:'Gólem de Magma',build:lavaGolem,hp:320,dmg:28,speed:2.4,xp:160,aggro:18,poise:true,ai:'golem',as:'golem',turn:4,leash:50,zone:'Volcán Ardiente',beh:'Roca fundida con forma de gólem. Golpea el suelo y lanza rocas ardientes.',tip:'Lento pero devastador: sal del círculo rojo y atácalo por detrás.',drops:[['piedra',3,6,1],['cristal',1,3,.8],['hierro',2,3,.7]]},
  dragonmagma:{name:'Dragón de Magma',build:()=>magmaDragon(1),hp:620,dmg:26,speed:3.6,xp:380,aggro:28,poise:true,turn:3,leash:80,ai:'dragon',anim:animDragon,zone:'Entrañas del Volcán',beh:'Dragón nacido en la lava. Su aliento quema muchísimo.',tip:'Ponte a su costado y vigila su cola.',drops:[['escama',3,5,1],['cristal',2,4,.9],['oro',60,120,1]]},
  ignar:{name:'Ignar, el Dragón del Volcán',build:()=>scaleR(magmaDragon(1),1.9,0xffe040,0xff5010),hp:3600,dmg:46,speed:3.8,xp:3200,aggro:34,poise:true,mini:true,key:'ignar',ai:'ignar',anim:animDragon,turn:2.5,leash:55,respawn:300,ref:12,minL:50,zone:'Cráter de Ignar (interior del volcán)',beh:'El señor del volcán. Aliento de fuego, mordiscos, coletazos y una lluvia de meteoros de lava.',tip:'Cuando el suelo se llene de círculos rojos, ¡corre! La Piel de Fenrok te protege de su fuego.',drops:[['escama',6,10,1],['cristal',4,6,1],['esencia',4,6,1]]}
});
ET_IDS3.push('salamandra','golemlava','dragonmagma','ignar');
RELICS.llama={n:'Corazón de Magma',ic:'🔥',from:'ignar',d:'El corazón ardiente de Ignar: +20% de daño y todos tus golpes queman.'};
function animSala(e,dt,s,amt,st){const R=e.R,sw=.6*amt;R.legs[0].rotation.x=s*sw;R.legs[3].rotation.x=s*sw;R.legs[1].rotation.x=-s*sw;R.legs[2].rotation.x=-s*sw;R.tail.rotation.y=Math.sin(e.phase*.5)*.4;R.body.rotation.y=Math.sin(e.phase*.5)*.12*amt;
  R.jaw.rotation.x=st==='spitw'||st==='bitew'?.6:.05;R.mouth.material.opacity=st==='spitw'?.9:0;R.head.rotation.x=st==='spitw'?-.3:0;}
Object.assign(AI,{
  salamandra(e,dt){if(baseStates(e,dt))return;
    if(e.state==='chase'){if(e.d<2.6&&e.cd<=0){e.state='bitew';e.t=.35;halt(e);facePlayer(e);}else if(e.d>6&&e.d<16&&e.cd<=0){e.state='spitw';e.t=.6;halt(e);facePlayer(e);}else goTo(e,P.pos.x,P.pos.z,e.T.speed);}
    else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){frontHit(e,3,.3,e.dmg,5);e.state='rec';e.t=.6;e.cd=rr(1,1.6);}}
    else if(e.state==='spitw'){halt(e);facePlayer(e);if(e.t<=0){e.R.mouth.getWorldPosition(_v1);const a=Math.atan2(P.pos.x-_v1.x,P.pos.z-_v1.z),v=new THREE.Vector3(Math.sin(a)*15,(P.pos.y+1-_v1.y)/1.2,Math.cos(a)*15);const p=spawnProj('orb',_v1.clone(),v,{owner:'enemy',dmg:e.dmg*.9,life:2.5,homing:.3});p.el='fire';p.m.material.color.set(0xff6a10);e.state='rec';e.t=.5;e.cd=rr(1.6,2.6);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  ignar(e,dt){const f=enrage(e);e.mt=(e.mt==null?6:e.mt)-dt;
    if(e.state==='chase'&&e.mt<=0&&e.d<30){e.state='meteor';e.t=1.4;halt(e);e.mt=rr(8,11)/f;showMsg('🔥 ¡Ignar invoca una lluvia de meteoros!',1.6);}
    if(e.state==='meteor'){halt(e);e.R.wingL.rotation.z=1;e.R.wingR.rotation.z=-1;if(e.t<=0){const n=e.enr?14:9;for(let i=0;i<n;i++){const a=RND()*TAU,r=i===0?0:rr(2,12),x=P.pos.x+Math.cos(a)*r,z=P.pos.z+Math.sin(a)*r;const t=.8+i*.13;BIGQ.push({x,z,r:2.6,t,dmg:e.dmg*.7});showRing(x,z,2.6,t);}e.state='rec';e.t=.6;}return;}
    AI.dragon(e,dt);}
});
// ---------- volcán exterior, torre de la colina y lago espejo ----------
function buildVolcano(){
  const V=VOLC,G=new THREE.Group();scene.add(G);addCull(G,V.x,V.z,330);const lavaM=new THREE.MeshBasicMaterial({color:0xff5a10}),lavaD=new THREE.MeshBasicMaterial({color:0xc8300a}),rk=std('#2a2220',0,.95,{flatShading:true});
  const ch=heightAt(V.x,V.z);const pool=new THREE.Mesh(new THREE.CircleGeometry(V.r*.17,32).rotateX(-PI/2),lavaM);pool.position.set(V.x,ch+.6,V.z);G.add(pool);LAVA.push({x:V.x,z:V.z,r:V.r*.17,y:ch+.6});
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff4a10,transparent:true,opacity:.75,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(V.x,ch+6,V.z);gl.scale.set(60,26,1);G.add(gl);V.glow=gl;V.top=ch;
  for(let s=0;s<4;s++){const a=s/4*TAU+.6;for(let i=0;i<34;i++){const d=V.r*(.2+i*.023),w=1.8+Math.sin(i*.7+s)*.6,x=V.x+Math.cos(a+Math.sin(i*.3+s)*.12)*d,z=V.z+Math.sin(a+Math.sin(i*.3+s)*.12)*d;if(heightAt(x,z)<.5)break;LAVA.push({x,z,r:Math.max(w,2.4)*.55});mesh(Box(w,.25,2.4),i%3?lavaM:lavaD,x,heightAt(x,z)+.08,z,G,0,-a,0,false);}}
  for(let i=0;i<30;i++){const a=R1()*TAU,d=V.r*(.3+R1()*.8),x=V.x+Math.cos(a)*d,z=V.z+Math.sin(a)*d,h=heightAt(x,z);if(h<.5)continue;mesh(new THREE.DodecahedronGeometry(.8+R1()*1.4,0),rk,x,h+.2,z,G,R1(),R1(),R1());}
  // entrada a las entrañas del volcán
  const vx=VENT.x,vz=VENT.z,vh=heightAt(vx,vz),ry=PI/2;const arch=new THREE.Group();arch.position.set(vx,vh,vz);arch.rotation.y=ry;G.add(arch);
  for(let i=0;i<9;i++){const a=PI*(i/8);mesh(new THREE.DodecahedronGeometry(1.4,0),rk,Math.cos(a)*3.8,Math.sin(a)*4.4,0,arch,R1(),R1(),R1());}
  mesh(new THREE.CircleGeometry(3.4,20,0,PI),basic(0x120402),0,0,.6,arch,0,PI,0,false);const ag=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));ag.position.set(0,2,.4);ag.scale.set(7,5,1);arch.add(ag);
  VENT.seal=new THREE.Mesh(new THREE.CircleGeometry(3.3,24,0,PI),new THREE.MeshBasicMaterial({color:0xff7030,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));VENT.seal.position.set(0,0,-.2);arch.add(VENT.seal);
  bake(G);addCircle(vx,vz-4.4,2);addCircle(vx,vz+4.4,2);
  INTERACT.push({x:vx-2.5,z:vz,r:3.4,ic:'🌋',label:'ENTRAR',hint:'Entrar a las entrañas del volcán',fn:()=>{if(!BOSS.dead){showMsg('Una barrera de fuego sella el volcán.<br>Se abrirá cuando venzas a <b>Sylvaran</b> en el castillo.',3.2);return;}enterDungeon('volcan');}});

}
function extraChests(){const H=HILL;for(let i=0;i<5;i++){const a=i/5*TAU+.4,x=H.x+Math.cos(a)*7.5,z=H.z+Math.sin(a)*7.5;CHESTS.push({x,z,y:heightAt(x,z),rich:true,epic:true});}
  const V=VOLC;for(let i=0;i<3;i++){const a=PI+(i-1)*.5,x=V.x+Math.cos(a)*V.r*1.1,z=V.z+Math.sin(a)*V.r*1.1;if(heightAt(x,z)>1)CHESTS.push({x,z,y:heightAt(x,z),rich:true});}}
function buildVolcanDungeon(){const D=DUNGEONS.volcan;buildDungeon(D);const lm=new THREE.MeshBasicMaterial({color:0xd8400a});
  D.shapes.forEach((s,si)=>{if(si===0)return;const n=si===4?6:3;for(let k=0;k<n;k++){const a=k/n*TAU+si,rr0=s.r*(si===4?.62:.5),x=D.ox+s.x+Math.cos(a)*rr0,z=D.oz+s.z+Math.sin(a)*rr0,pr=2.4+R1()*1.6;const pool=new THREE.Mesh(new THREE.CircleGeometry(pr,18).rotateX(-PI/2),lm);pool.position.set(x,.1,z);scene.add(pool);LAVA.push({x,z,r:pr*.95,y:.1});
    const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));g.position.set(x,1,z);g.scale.set(pr*3,pr*1.4,1);scene.add(g);D.torches.push(g);}});}
function spawnWorld8(){boostSpeeds();if(ET.malvor&&!ET.malvor._sp){ET.malvor._sp=1;ET.malvor.speed*=1.05;}
  const V=VOLC;for(let i=0;i<7;i++){const a=PI*.5+i/7*PI,d=V.r*(.75+R1()*.4),x=V.x+Math.cos(a)*d,z=V.z+Math.sin(a)*d;if(heightAt(x,z)>1.2){const e=spawnEnemy(i%3?'salamandra':'golemlava',x,z,30);e.home={x,z};}}
  const D=DUNGEONS.volcan,put=(si,t,n,l)=>{for(let i=0;i<n;i++){const [x,z]=dspot(D,si);spawnEnemy(t,x,z,l);}};
  put(1,'salamandra',4,36);put(1,'golemlava',2,36);put(2,'salamandra',5,37);put(2,'dragonmagma',1,38);put(3,'dragonmagma',2,39);put(3,'golemlava',2,38);
  {const S=D.shapes[4];const e=spawnMini('ignar',D.ox+S.x,D.oz+S.z-6);}
  for(let i=0;i<4;i++){const a=i/4*TAU,x=LAKE2.x+Math.cos(a)*LAKE2.rx*.5,z=LAKE2.z+Math.sin(a)*LAKE2.rz*.5;const e=spawnEnemy(i%2?'pirana':'calamar',x,z,10);e.home={x,z};}
  for(let i=0;i<4;i++){const a=i/4*TAU,x=HILL.x+Math.cos(a)*30,z=HILL.z+Math.sin(a)*30;if(heightAt(x,z)>2){const e=spawnEnemy(i%2?'aguila':'ptero',x,z,20);e.home={x,z};}}
}
// ---------- más detalle en los enemigos ----------
function capOn(R,mat,k,horns){if(!R.head)return;R.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(R.head),c=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.max.y-(bb.max.y-bb.min.y)*.32,(bb.min.z+bb.max.z)/2),w=Math.max(.1,(bb.max.x-bb.min.x)*.5*(k||1));R.head.worldToLocal(c);
  const h=grp();h.position.copy(c);R.head.add(h);mesh(new THREE.SphereGeometry(w*1.08,12,8,0,TAU,0,PI*.55),mat,0,0,0,h);mesh(Cyl(w*1.12,w*1.12,w*.12,12,1,true),mat,0,0,0,h);mesh(Box(w*.14,w*.6,w*.16),mat,0,-w*.25,w*1.02,h);
  if(horns)for(const s of[-1,1]){const hn=mesh(Cone(w*.18,w*.9,6),std('#e8dcc0',0,.5),s*w*.9,w*.5,0,h);hn.rotation.z=-s*.7;}}
function decorateEnemy(type,R){try{
  if(type==='duende'||type==='gduende'){if(R.LA&&!R.LA.a){const sh=grp();sh.position.set(.08,-.35,.05);R.LA.add(sh);mesh(Cyl(.2,.2,.05,12),std('#6a4020'),0,0,0,sh,0,0,PI/2);mesh(Sph(.05,8,6),std('#8a8a90',.7,.3),.03,0,0,sh);}}
  
  else if(type==='lobo'&&R.head){const m=std('#3a3a40',.6,.4);R.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(R.head),c=new THREE.Vector3((bb.min.x+bb.max.x)/2,bb.min.y+(bb.max.y-bb.min.y)*.35,bb.min.z);R.head.worldToLocal(c);for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Cone(.03,.12,4),m,c.x+Math.cos(a)*.16,c.y+Math.sin(a)*.16,c.z,R.head,0,0,a-PI/2,false);}}
}catch(err){}}
function postAnim(e,dt){updJoints(e,dt);updPhase10E(e,dt);const R=e.R,st=e.state;if(st==='dead'||st==='gone'||st==='stone')return;
  if(R.head&&!e.T.fly&&!e.T.swim&&(st==='chase'||st==='wind'||st==='rec'||st==='atk')){const rel=clamp(wrapA(Math.atan2(P.pos.x-e.x,P.pos.z-e.z)-e.yaw),-.7,.7);R.head.rotation.y=lerp(R.head.rotation.y,rel,1-Math.exp(-6*dt));}
  const B=R.torso||(e.type!=='espectro'&&!e.T.fly&&R.body);if(B&&B.scale)B.scale.y=1+Math.sin(time*2.2+e.phase)*.022;
  if(e.jolt>0){e.jolt-=dt;R.g.rotation.x=-Math.sin(Math.max(0,e.jolt)/.2*PI)*.12;}else if(R.g.rotation.x!==0)R.g.rotation.x=0;
  if(st==='wind'&&RND()<.25&&!e.T.swim)emit(sparks,e.x+rr(-.4,.4),e.y+e.R.hb*.8,e.z+rr(-.4,.4),0,1.5,0,.4,1,.4,.2,0,0);}
// estela del arma del héroe al atacar
function updHeroFx(dt){const H=P.H;if(!H||!P.atk||P.atk.kind!=='melee'||!H.tip)return;H.tip.getWorldPosition(_v1);emit(sparks,_v1.x,_v1.y,_v1.z,rr(-.3,.3),rr(-.2,.4),rr(-.3,.3),.25,1,.92,.7,0,0);
  if(P.stats.fx.includes('burn')||REL.llama)emit(sparks,_v1.x,_v1.y,_v1.z,0,.5,0,.3,1,.45,.1,0,0);}
function updVolcano(dt){const V=VOLC;if(V.glow){V.glow.material.opacity=.6+Math.sin(time*1.7)*.15;if(Math.hypot(P.pos.x-V.x,P.pos.z-V.z)<260&&RND()<.5)emit(soft,V.x+rr(-6,6),V.top+rr(2,6),V.z+rr(-6,6),rr(-.5,.5),rr(3,6),rr(-.5,.5),3,.18,.15,.14,-.3,1);}
  if(VENT.seal)VENT.seal.visible=!BOSS.dead;}
