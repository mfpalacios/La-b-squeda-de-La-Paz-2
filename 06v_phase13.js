// =====================================================================
//  FASE 13 · JEFES CON ESCUDO (Minotauro y Tiburón), NUEVOS DISEÑOS,
//  LAVA REALISTA EN LA CUEVA, ARREGLO DE CUEVAS Y HABILIDADES NV 75
// =====================================================================
// ---------------- jefes mucho más duros: vida enorme y escudos ----------------
Object.assign(ET.minotauro,{hp:16000,dmg:56,speed:5.6,xp:6000});Object.assign(ET.tiburon,{hp:11000,dmg:48,speed:7,xp:4200});
const BSHIELD={minotauro:{th:[.8,.55,.3],k:.14,col:0xffc840,n:'Égida de bronce'},tiburon:{th:[.7,.4,.15],k:.13,col:0x60d0ff,n:'Coraza de escamas'}};
function shieldUp(e){const S=BSHIELD[e.type];e.shp=Math.round(e.maxHp*S.k);e.shpMax=e.shp;if(!e.shMesh){const m=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,uniforms:{t:{value:0},c:{value:new THREE.Color(S.col)},o:{value:1}},
    vertexShader:'varying vec3 vN,vV;varying vec3 vP;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=normalize(-mv.xyz);vP=position;gl_Position=projectionMatrix*mv;}',
    fragmentShader:'uniform float t,o;uniform vec3 c;varying vec3 vN,vV,vP;void main(){float f=pow(1.-abs(dot(vN,vV)),2.5);float hx=abs(sin(vP.x*9.+t)*sin(vP.y*9.)*sin(vP.z*9.-t));float a=(f*.9+.12+smoothstep(.85,1.,hx)*.35)*o;gl_FragColor=vec4(c*a*1.4,1.);}'}));
    m.scale.setScalar(e.R.hb*.62);m.position.y=e.R.hb*.45;e.R.g.add(m);e.shMesh=m;}
  e.shMesh.visible=true;showMsg('🛡️ ¡'+e.name.split(',')[0]+' levanta su '+S.n+'! Rómpela para volver a herirlo',1.8);for(let i=0;i<40;i++)emit(sparks,e.x,e.y+e.R.hc,e.z,rr(-5,5),rr(1,6),rr(-5,5),.8,1,.9,.5,4,0);}
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){if(e&&BSHIELD[e.type]&&e.state!=='dead'){const S=BSHIELD[e.type];
    if(e.shp>0){if(e.type==='minotauro'&&e.state==='parry')return _de(e,dmg,o);e.shp-=dmg;dmgNum(e.x,e.y+e.R.hb,e.z,'🛡️ '+Math.max(0,Math.ceil(e.shp)),'miss');if(e.shp<=0){e.shp=0;e.shMesh.visible=false;showMsg('💥 ¡Escudo roto!',1.2);e.state='stun';e.t=2;for(let i=0;i<60;i++)emit(sparks,e.x,e.y+e.R.hc,e.z,rr(-8,8),rr(2,9),rr(-8,8),1,1,.85,.4,8,0);CAMS(.6);}return false;}
    e.shI=e.shI||0;const nh=e.hp-dmg;if(e.shI<S.th.length&&nh<e.maxHp*S.th[e.shI]){e.shI++;const r=_de(e,Math.max(0,e.hp-Math.ceil(e.maxHp*S.th[e.shI-1])),o);if(e.state!=='dead')shieldUp(e);return r;}}return _de(e,dmg,o);};}

// ---------------- MINOTAURO: más detalle (pelaje, cadenas, bandas en los cuernos, cola) ----------------
wrapBuild('minotauro',R=>{const fur=eM('#2a1c12'),iron=std('#4a4a52',.85,.35),gold=std('#b08a30',.8,.3),scar=basic(0x3a1a12);
  for(const A of[R.RA,R.LA]){for(let i=0;i<10;i++)mesh(Cone(.07,.3,4),fur,(i%2?.15:-.15),-.1-i*.06,-.2,A.a,-1.2,0,(i%2?.6:-.6));const ch=grp();ch.position.y=-1.4;A.a.add(ch);for(let k=0;k<5;k++)mesh(new THREE.TorusGeometry(.07,.022,6,10),iron,.15*Math.sin(k),-.1-k*.1,.18,ch,k%2?0:PI/2,0,0);}
  for(const s of[-1,1])for(let k=0;k<3;k++)mesh(new THREE.TorusGeometry(.13-k*.02,.025,6,14),gold,s*(.48+k*.15),.38+k*.12,-.05+k*.05,R.head,PI/2,0,s*(.8+k*.2));
  for(let i=0;i<4;i++)mesh(Box(.02,.25,.01),scar,-.2+i*.12,.6+Math.sin(i)*.1,.4,R.torso,0,0,.6);
  const tail=grp();tail.position.set(0,-.05,-.4);R.hips.add(tail);mesh(taperG([[0,0,0],[0,-.3,-.3],[0,-.9,-.4],[0,-1.3,-.3]],.05,.03,10,5),eM('#3a2618'),0,0,0,tail);mesh(Cone(.12,.35,6),fur,0,-1.4,-.28,tail,PI,0,0);R.mtail=tail;
  for(let i=0;i<8;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff3a10,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));}
  if(R.sword)for(let k=0;k<5;k++)mesh(Box(.06,.12,.06),new THREE.MeshBasicMaterial({color:0xff6a20}),0,-.6-k*.35,.025,R.sword,0,0,0,false);
  R.g.scale.multiplyScalar(1.12);R.hc*=1.12;R.hb*=1.12;R.r*=1.1;});

// ---------------- TIBURÓN articulado: cuerpo en cuatro segmentos que se doblan ----------------
function mkTiburon(){const g=grp(),sk=vM('#56687a',{roughness:.42}),fin=vM('#46586a',{side:THREE.DoubleSide,roughness:.5}),tooth=std('#f4f0e6',0,.2),dk=basic(0x1a2028),scarM=basic(0xb8c0c8);
  const cs=(x,y,z)=>{const belly=y<-.12+Math.sin(z*1.3)*.05;return belly?[1.62,1.62,1.58]:[.78+.08*Math.sin(z*4+x*3),.88,1];};
  const body=grp();body.position.y=.3;g.add(body);
  // cabeza y tronco delantero
  mesh(vcol(loftG([[-.5,0,.72,.82],[.3,0,.76,.86],[1.2,-.04,.6,.68],[1.9,-.12,.36,.4],[2.25,-.18,.14,.15]],18),cs),sk,0,0,0,body);
  for(const s of[-1,1]){eyeBall(body,s*.46,.14,1.5,.07,0x0a0a0a,false);mesh(Sph(.035,6,5),dk,s*.2,-.05,2.1,body,0,0,0,false);for(let k=0;k<5;k++)mesh(Box(.02,.4-k*.03,.05),dk,s*.72,-.02,.55-k*.17,body,0,s*.15,0,false);
    const pf=new THREE.Shape();pf.moveTo(0,0);pf.quadraticCurveTo(-.5,-1.1,-1.1,-1.45);pf.quadraticCurveTo(-.45,-.5,.55,0);const pg=new THREE.ShapeGeometry(pf,8);pg.rotateY(PI/2);vcol(pg,(x,y,z)=>y<-.9?.55:.9);const pec=grp();pec.position.set(s*.6,-.45,.5);pec.rotation.z=s*.55;body.add(pec);mesh(pg,fin,0,0,0,pec);if(s<0)R_pecL=pec;else R_pecR=pec;}
  for(let k=0;k<3;k++)mesh(Box(.5,.015,.02),scarM,.3,.4-k*.06,.7+k*.15,body,0,.3,.4,false);
  const df=new THREE.Shape();df.moveTo(-.8,0);df.quadraticCurveTo(-.4,.75,.3,1.35);df.quadraticCurveTo(.25,.55,.65,0);const dg=new THREE.ShapeGeometry(df,10);dg.rotateY(PI/2);vcol(dg,(x,y,z)=>y>1?.6:.85);mesh(dg,fin,0,.8,-.1,body);
  const jaw=grp();jaw.position.set(0,-.38,1.3);body.add(jaw);mesh(vcol(loftG([[-.3,0,.46,.12],[.6,-.05,.32,.1],[.9,-.05,.12,.06]],12),[1.55,1.55,1.5]),sk,0,0,0,jaw);mesh(loftG([[-.1,.05,.36,.03],[.7,.04,.2,.02]],10),std('#8a3040',0,.4),0,0,0,jaw);
  for(let row=0;row<2;row++)for(let i=0;i<11;i++){const a=(i/10-.5)*2.1;mesh(Cone(.035,.13-row*.03,4),tooth,Math.sin(a)*(.4-row*.06),.1,.4+Math.cos(a)*.35-row*.08,jaw,-row*.3,0,0,false);mesh(Cone(.035,.14-row*.03,4),tooth,Math.sin(a)*(.42-row*.06),-.25,1.42+Math.cos(a)*.3-.3-row*.08,body,PI+row*.3,0,0,false);}
  // segmentos traseros encadenados
  const mid=grp();mid.position.z=-.5;body.add(mid);mesh(vcol(loftG([[.1,0,.72,.82],[-.7,.02,.62,.7],[-1.2,.04,.48,.54]],16),cs),sk,0,0,0,mid);
  const af=new THREE.Shape();af.moveTo(-.3,0);af.lineTo(.1,-.5);af.lineTo(.3,0);const ag=new THREE.ShapeGeometry(af);ag.rotateY(PI/2);mesh(ag,fin,0,-.6,-.9,mid);
  const rear=grp();rear.position.z=-1.2;mid.add(rear);mesh(vcol(loftG([[.1,.04,.5,.56],[-.5,.06,.32,.36],[-1.1,.08,.14,.16]],14),cs),sk,0,0,0,rear);
  const sd=new THREE.Shape();sd.moveTo(-.2,0);sd.lineTo(0,.35);sd.lineTo(.2,0);const sg=new THREE.ShapeGeometry(sd);sg.rotateY(PI/2);mesh(sg,fin,0,.38,-.5,rear);for(const s of[-1,1])mesh(Box(.04,.06,.5),sk,s*.15,.08,-.85,rear);
  const tail=grp();tail.position.z=-1.1;rear.add(tail);const tf=new THREE.Shape();tf.moveTo(0,0);tf.quadraticCurveTo(-.3,.9,-.95,1.75);tf.quadraticCurveTo(-.55,.4,-.62,0);tf.quadraticCurveTo(-.5,-.35,-.75,-.95);tf.quadraticCurveTo(-.2,-.4,0,0);const tg=new THREE.ShapeGeometry(tf,10);tg.rotateY(PI/2);vcol(tg,(x,y,z)=>Math.abs(y)>1?.6:.85);mesh(tg,fin,0,.1,0,tail);
  g.scale.setScalar(1.35);return {g,body,mid,rear,jaw,tail,pecs:[R_pecL,R_pecR],mats:[sk],hc:.5,hb:1.9,r:2.6};}
let R_pecL=null,R_pecR=null;ET.tiburon.build=mkTiburon;
animShark=function(e,dt,s,amt,st){const R=e.R,sp=Math.hypot(e.vx,e.vz),w=3.5+sp*.7,k=time*w+e.phase,a=.12+sp*.02;
  R.body.rotation.y=-Math.sin(k)*a*.4;R.mid.rotation.y=Math.sin(k-.7)*a;R.rear.rotation.y=Math.sin(k-1.4)*a*1.4;R.tail.rotation.y=Math.sin(k-2.1)*a*2.6;
  if(R.pecs)R.pecs.forEach((p,i)=>{if(p)p.rotation.x=Math.sin(time*1.5+i)*.1+(st==='breach'?-.4:0);});R.jaw.rotation.x=lerp(R.jaw.rotation.x,st==='bitew'||st==='breach'?.75:.08,dt*12);
  R.body.rotation.x=lerp(R.body.rotation.x,st==='breach'?-.5:0,dt*6);R.body.rotation.z=Math.sin(time*.7)*.05;};
ET.tiburon.anim=animShark;

// ---------------- CANGREJO: caparazón con crestas, manchas, pelos y pinzas aserradas ----------------
wrapBuild('cangrejo',R=>{const dk=eM('#4a1c10'),spk=std('#e8d8c0',0,.35),hair=eM('#3a2a20'),sp=vM('#c86a3a');
  for(let i=0;i<5;i++){const a=(i/4-.5)*1.6;mesh(taperG([[-.8*Math.cos(a),.18,-.4],[0,.32,0],[.8*Math.cos(a),.18,.35]],.035,.035,10,4),dk,Math.sin(a)*.3,0,0,R.body,0,a,0);}
  for(let i=0;i<14;i++){const a=R1()*TAU,r=R1()*.7;mesh(Sph(.06+R1()*.05,6,4),sp,Math.cos(a)*r,.3,Math.sin(a)*r*.6,R.body).scale.set(1,.3,1);}
  for(const L of R.sleg)for(let k=0;k<6;k++)mesh(Cone(.012,.1,3),hair,0,.04,.1+k*.11,L.kn,-.8,0,0,false);
  R.claws.forEach(C=>{for(let k=0;k<6;k++){mesh(Cone(.03,.09,4),spk,C.s*.06,-.1,.08+k*.08,C.pz,PI,0,0,false);mesh(Cone(.025,.08,4),spk,0,.0,.06+k*.07,C.fg,0,0,0,false);}mesh(Sph(.2,8,6),dk,0,.12,.15,C.pz).scale.set(1,.5,1.2);});
  for(const s of[-1,1])mesh(taperG([[0,0,0],[s*.05,-.1,.15],[s*.02,-.2,.22]],.03,.01,6,4),dk,s*.08,-.05,.62,R.body);
  R.g.scale.multiplyScalar(1.15);R.hc*=1.15;R.hb*=1.15;R.r*=1.1;});

// ---------------- LAVA REALISTA EN LA CUEVA ----------------
const LAVA_U={t:{value:0}};
const LAVA_NOISE='float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n21(p);p*=2.03;a*=.5;}return s;}';
function lavaFallMat(){return new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:LAVA_U,
  vertexShader:'uniform float t;varying vec2 vU;void main(){vU=uv;vec3 p=position;p.z+=sin(uv.y*9.-t*3.+uv.x*4.)*.06;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',
  fragmentShader:'uniform float t;varying vec2 vU;'+LAVA_NOISE+'void main(){vec2 p=vec2(vU.x*3.,vU.y*7.+t*2.2);float n=fb(p)+.55*fb(p*2.1+vec2(1.7,t*1.3));float crust=smoothstep(.95,1.2,n);'+
  'vec3 hot=mix(vec3(1.,.28,.02),vec3(1.,.82,.32),smoothstep(.55,1.05,n));vec3 c=mix(hot*1.5,vec3(.16,.04,.02),crust*.9);float edge=smoothstep(0.,.22,vU.x)*smoothstep(1.,.78,vU.x);float top=smoothstep(1.,.92,vU.y);'+
  'c+=vec3(1.,.5,.1)*pow(1.-abs(vU.x-.5)*2.,3.)*.35;gl_FragColor=vec4(c,edge*top*(.85+.15*n));}'});}
function lavaPoolMat(){return new THREE.ShaderMaterial({uniforms:LAVA_U,vertexShader:'varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader:'uniform float t;varying vec2 vP;'+LAVA_NOISE+'void main(){vec2 p=vP*.9;float n=fb(p+vec2(t*.07,-t*.05));float m=fb(p*2.5-vec2(t*.15,t*.11));float cell=abs(n-.5);float crack=1.-smoothstep(.02,.09,cell);'+
  'vec3 crust=mix(vec3(.12,.04,.02),vec3(.3,.08,.03),m);vec3 hot=mix(vec3(1.,.35,.03),vec3(1.,.85,.4),m);vec3 c=mix(crust,hot*1.6,max(crack,smoothstep(.62,.8,m)*.8));gl_FragColor=vec4(c,1.);}'});}
buildLavaFalls=function(){const D=DUNGEONS.volcan,fm=lavaFallMat(),pm=lavaPoolMat();
  D.shapes.forEach((s,si)=>{const n=si===4?5:2;for(let k=0;k<n;k++){const a=k/n*TAU+si*.7+.4,r=s.r*.95,x=D.ox+s.x+Math.cos(a)*r,z=D.oz+s.z+Math.sin(a)*r;
    // cascada curvada que se ensancha abajo
    const g=new THREE.PlaneGeometry(1,1,10,30);const P0=g.attributes.position;for(let i=0;i<P0.count;i++){const u=P0.getX(i)+.5,v=P0.getY(i)+.5;const wdt=lerp(3.4,1.8,v);P0.setXYZ(i,(u-.5)*wdt,v*9.5,Math.pow(1-v,2)*1.3+Math.sin(u*PI)*.25);}g.computeVertexNormals();
    const m=new THREE.Mesh(g,fm);m.position.set(x,.05,z);m.lookAt(D.ox+s.x,.05,D.oz+s.z);scene.add(m);
    const px=D.ox+s.x+Math.cos(a)*(r-2.4),pz=D.oz+s.z+Math.sin(a)*(r-2.4);const pool=new THREE.Mesh(new THREE.CircleGeometry(2.6,28).rotateX(-PI/2),pm);pool.position.set(px,.1,pz);scene.add(pool);LAVA.push({x:px,z:pz,r:2.4,y:.1});
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(px,2.5,pz);gl.scale.set(8,10,1);scene.add(gl);
    const L=new THREE.PointLight(0xff6a20,1.4,16,2);L.position.set(px,1.5,pz);scene.add(L);LFALLS.push({px,pz,L});}});
  // los charcos de lava ya existentes de la mazmorra también se animan
  scene.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.type==='CircleGeometry'&&o.material&&o.material.color&&o.position.x>DUN_X&&Math.abs(o.material.color.r-1)<.01&&o.material.color.g<.5&&o.material!==pm)o.material=pm;});};
function updLavaFX(dt){LAVA_U.t.value+=dt;if(!(typeof inDungeon==='function'&&inDungeon()))return;for(const f of LFALLS){if(Math.hypot(f.px-P.pos.x,f.pz-P.pos.z)>40)continue;f.L.intensity=1.2+Math.sin(time*7+f.px)*.25;
  if(RND()<.5)emit(sparks,f.px+rr(-1,1),.4,f.pz+rr(-1,1),rr(-1.5,1.5),rr(2,5),rr(-1.5,1.5),.7,1,.55,.15,8,0);if(RND()<.25)emit(soft,f.px+rr(-1.5,1.5),.5,f.pz+rr(-1.5,1.5),rr(-.3,.3),rr(1,2.5),rr(-.3,.3),2.5,.35,.3,.3,-.3,2);}}

// ---------------- ARREGLO DE CUEVAS: nada del exterior se ve dentro ----------------
function fixDungeonView(){const inD=typeof inDungeon==='function'&&inDungeon();if(FARMTN)FARMTN.visible=!inD;if(STORM.g)STORM.g.visible=!inD;}

// ---------------- HABILIDADES DE NIVEL 75 ----------------
const ULT={espadachin:{n:'Forma de Titán',ic:'🗿',cd:55,cost:30,d:'Te vuelves enorme: +60% de daño y −35% de daño recibido durante 20 s.'},
  arquera:{n:'Manada aliada',ic:'🐺',cd:60,cost:35,d:'Invocas 3 lobos que luchan a tu lado durante 30 s.'},
  mago:{n:'Teletransporte',ic:'🌀',cd:7,cost:22,d:'Te teletransportas hacia delante y estallas en ambos puntos, aturdiendo a los enemigos.'},
  troll:{n:'Horda de duendes',ic:'👺',cd:60,cost:35,d:'Llamas a 5 duendes que acuden en tu ayuda durante 30 s.'}};
const ULT_LV=75;let ultCd=0;const ALLIES=[];
function ultUnlocked(){return PROG[P.cls]&&PROG[P.cls].lvl>=ULT_LV;}
function ultPress(){if(mode!=='play'||!P.alive)return;const U=ULT[P.cls];if(!ultUnlocked()){showMsg('🔒 «'+U.n+'» se desbloquea al nivel '+ULT_LV,1.6);return;}if(ultCd>0){showMsg('⏳ '+U.n+': '+Math.ceil(ultCd)+' s',.8);return;}
  if(ST.disarm>0)return;if(P.mana<U.cost){lowBar('mpB');showMsg('Necesitas '+U.cost+' de maná',1.2);return;}P.mana-=U.cost;ultCd=U.cd;
  if(P.cls==='espadachin'){P.titanT=20;refreshStats();showMsg('🗿 ¡FORMA DE TITÁN!',1.6);CAMS(.8);for(let i=0;i<60;i++)emit(sparks,P.pos.x,P.pos.y+1.5,P.pos.z,rr(-5,5),rr(1,7),rr(-5,5),1,1,.85,.3,6,0);foeSlam(P.pos.x,P.pos.z,3);}
  else if(P.cls==='mago')teleport();else if(P.cls==='arquera')summonAllies('lobo',3);else summonAllies('duende',5);}
function teleport(){const yaw=CAM.yaw,fx=Math.sin(yaw),fz=Math.cos(yaw),ox=P.pos.x,oz=P.pos.z;const blast=(x,z)=>{for(let i=0;i<50;i++)emit(sparks,x,heightAt(x,z)+1,z,rr(-5,5),rr(0,6),rr(-5,5),.7,.6,.4,1,4,0);
    ENEMIES.forEach(e=>{if(e.state==='dead'||e.state==='gone'||e.T.animal)return;if(Math.hypot(e.x-x,e.z-z)<5.5){damageEnemy(e,Math.round(P.stats.dmg*2.2),{kx:e.x-x,kz:e.z-z,kb:7});if(e.state!=='dead'&&!e.T.boss){e.state='stun';e.t=1.6;}}});};
  blast(ox,oz);for(let i=0;i<32;i++)tryMove(fx*.5,fz*.5);P.pos.y=heightAt(P.pos.x,P.pos.z);P.inv=.5;blast(P.pos.x,P.pos.z);CAMS(.4);showMsg('🌀 ¡Teletransporte!',.7);}
function summonAllies(type,n){showMsg(type==='lobo'?'🐺 ¡La manada acude a tu llamada!':'👺 ¡La horda de duendes viene en tu ayuda!',1.6);
  for(let i=0;i<n;i++){const a=i/n*TAU,x=P.pos.x+Math.cos(a)*3,z=P.pos.z+Math.sin(a)*3;const T=ET[type],R=T.build();R.mats=bake(R.g);R.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.emissive&&!o.material.userData.ally){o.material=o.material.clone();o.material.emissive.set(0x1a5a20);o.material.emissiveIntensity=.35;o.material.userData.ally=1;}});
    const aura=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff80,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));aura.position.y=R.hc;aura.scale.setScalar(R.hb*1.4);R.g.add(aura);
    scene.add(R.g);const A={R,T,type,x,z,y:heightAt(x,z),yaw:a,fy:a,vx:0,vz:0,phase:R1()*6,state:'chase',d:99,t:30,cd:0,ay:0,alt:0,lvl:PROG[P.cls].lvl,hp:1,maxHp:1,dmg:0};ALLIES.push(A);
    for(let k=0;k<25;k++)emit(soft,x,A.y+.5,z,rr(-2,2),rr(1,3),rr(-2,2),.8,.4,1,.5,0,2);}}
function updAllies(dt){for(let i=ALLIES.length-1;i>=0;i--){const A=ALLIES[i];A.t-=dt;A.cd-=dt;
    if(A.t<=0||!P.alive||mode!=='play'&&mode!=='dead'){for(let k=0;k<25;k++)emit(soft,A.x,A.y+.6,A.z,rr(-2,2),rr(1,3),rr(-2,2),.8,.4,1,.5,0,2);scene.remove(A.R.g);ALLIES.splice(i,1);continue;}
    let tg=null,bd=28;for(const e of ENEMIES){if(e.state==='dead'||e.state==='gone'||e.T.animal||e.state==='freed')continue;const d=Math.hypot(e.x-A.x,e.z-A.z);if(d<bd){bd=d;tg=e;}}
    let tx,tz,sp=A.T.speed*1.15;if(tg){tx=tg.x;tz=tg.z;}else{const a=i*1.7+time*.3;tx=P.pos.x+Math.cos(a)*3.5;tz=P.pos.z+Math.sin(a)*3.5;}
    const dx=tx-A.x,dz=tz-A.z,d=Math.hypot(dx,dz),reach=tg?(A.R.r+tg.R.r+.8):1.2;
    if(d>reach){A.vx=lerp(A.vx,dx/d*sp,dt*6);A.vz=lerp(A.vz,dz/d*sp,dt*6);if(A.state!=='atk')A.state='chase';}else{A.vx=lerp(A.vx,0,dt*10);A.vz=lerp(A.vz,0,dt*10);
      if(tg&&A.cd<=0){A.state='wind';A.cd=.85;A.hitT=.22;A.tg=tg;}}
    if(A.hitT>0){A.hitT-=dt;if(A.hitT<=0&&A.tg&&A.tg.state!=='dead'){A.state='atk';const dm=Math.max(10,Math.round(P.stats.dmg*(A.type==='lobo'?.6:.45)*(.85+RND()*.3)));damageEnemy(A.tg,dm,{kx:A.tg.x-A.x,kz:A.tg.z-A.z,kb:2});if(A.type==='lobo'&&RND()<.3&&A.tg.state!=='dead'&&!A.tg.T.boss){A.tg.state='stun';A.tg.t=.8;}setTimeout(()=>{if(A.state==='atk')A.state='chase';},250);}}
    A.x+=A.vx*dt;A.z+=A.vz*dt;A.y=heightAt(A.x,A.z);if(Math.hypot(A.vx,A.vz)>.3)A.fy=Math.atan2(A.vx,A.vz);else if(tg)A.fy=Math.atan2(tg.x-A.x,tg.z-A.z);A.yaw=angLerp(A.yaw,A.fy,1-Math.exp(-10*dt));A.d=d;
    A.phase+=dt*Math.hypot(A.vx,A.vz)*2.2;A.R.g.position.set(A.x,A.y,A.z);A.R.g.rotation.y=A.yaw;try{animEnemy(A,dt);}catch(err){}}}
{const _hs=heroStats;heroStats=function(id){const s=_hs(id);if(id===(P&&P.cls)&&P.titanT>0){s.dmg*=1.6;s.red=1-(1-s.red)*.65;}return s;};}
function updTitan(dt){if(!(P.titanT>0)){if(P.H&&P.H.root.scale.x!==1&&!P.titanEnd){P.H.root.scale.setScalar(lerp(P.H.root.scale.x,1,1-Math.exp(-8*dt)));if(Math.abs(P.H.root.scale.x-1)<.01)P.H.root.scale.setScalar(1);}return;}
  P.titanT-=dt;P.H.root.scale.setScalar(lerp(P.H.root.scale.x,1.45,1-Math.exp(-6*dt)));if(RND()<.4)emit(sparks,P.pos.x+rr(-.6,.6),P.pos.y+rr(.5,2.6),P.pos.z+rr(-.6,.6),0,1.5,0,.5,1,.85,.3,0,0);if(P.titanT<=0){refreshStats();showMsg('La forma de Titán se desvanece',1);}}
// botón táctil y tecla U
let _ultBtn=null;
function ultUI(){if(!_ultBtn){const b=document.createElement('div');b.className='btn';b.id='bUlt';b.style.cssText='right:270px;bottom:120px;width:62px;height:62px;background:radial-gradient(circle at 40% 35%,rgba(200,150,40,.95),rgba(60,30,8,.95));display:none';b.innerHTML='<span id="ultIc"></span><b>U</b><div class="cd" id="ultCd"></div>';
    const host=$('bSk0')&&$('bSk0').parentNode||document.body;host.appendChild(b);bindBtn(b,ultPress);_ultBtn=b;}
  const on=ultUnlocked();_ultBtn.style.display=touchUI()&&on?'flex':'none';$('ultIc').textContent=ULT[P.cls].ic;_ultBtn.classList.toggle('off',ultCd>0);$('ultCd').style.setProperty('--p',(ultCd>0?ultCd/ULT[P.cls].cd*100:0)+'%');}
addEventListener('keydown',e=>{if(e.code==='KeyU'&&!e.repeat)ultPress();});
// las habilidades de nivel 75 aparecen en la tienda de habilidades como información
{const _rs=renderShop;renderShop=function(){_rs();try{if(shopTab==='skills'&&!shopM.craft){const id=shopHero||P.cls,U=ULT[id],on=PROG[id].lvl>=ULT_LV;const body=$('shopBody');const d=document.createElement('div');d.className='wcard legend'+(on?' eq':'');d.style.marginTop='10px';
  d.innerHTML=`<div class="wic">${U.ic}</div><b>${U.n} · Habilidad suprema</b><p>${U.d}</p><div class="tag ${on?'ok':''}">${on?'✔ Desbloqueada · tecla U':'🔒 Se desbloquea al nivel '+ULT_LV}</div>`;body.appendChild(d);}}catch(err){}};}

// ---------------- montaje ----------------
function spawnWorld13(){wrapAI('minotauro');}
function updPhase13(dt){enemyLOD(dt);updLavaFX(dt);fixDungeonView();updAllies(dt);updTitan(dt);if(ultCd>0)ultCd-=dt;ultUI();
  for(const e of ENEMIES){if(e.shMesh&&e.shMesh.visible){e.shMesh.material.uniforms.t.value=time*2;}if(e.R.mtail)e.R.mtail.rotation.z=Math.sin(time*2+e.phase)*.3;}}
