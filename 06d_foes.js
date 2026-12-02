// =====================================================================
//  NUEVOS MONSTRUOS, JEFES DEL BOSQUE, TIENDAS DE CAMPAÑA Y MALVOR
// =====================================================================
function mkLobisome(){const g=grp(),fur=eM('#4a3e38'),dk=eM('#2a221e'),skin=eM('#6a5248'),claw=std('#e8e0cc',0,.5),eye=basic(0xffb020);
  const hips=grp();hips.position.y=1.25;g.add(hips);mesh(Box(.5,.3,.36),fur,0,0,0,hips);
  const torso=grp();torso.position.y=.15;torso.rotation.x=.35;hips.add(torso);
  mesh(Sph(.42,12,10),fur,0,.45,0,torso).scale.set(1.25,1.1,.9);mesh(Sph(.3,10,8),skin,0,.38,.24,torso).scale.set(1,1.1,.6);mesh(Box(.16,.55,.3),dk,0,.7,-.28,torso);
  for(let i=0;i<4;i++)mesh(Cone(.07,.3,4),dk,0,.95-i*.15,-.36,torso,-.9,0,0);
  const head=grp();head.position.set(0,.98,.2);head.rotation.x=-.3;torso.add(head);
  mesh(Box(.36,.32,.36),fur,0,0,0,head);mesh(Box(.22,.17,.36),dk,0,-.05,.32,head);mesh(Box(.08,.06,.06),basic(0x111111),0,0,.51,head,0,0,0,false);
  const jaw=grp();jaw.position.set(0,-.14,.18);head.add(jaw);mesh(Box(.19,.06,.32),dk,0,0,.13,jaw);
  for(const s of[-1,1]){mesh(Cone(.08,.26,4),dk,s*.13,.24,-.06,head);mesh(Sph(.038,6,4),eye,s*.09,.07,.19,head,0,0,0,false);mesh(Cone(.022,.09,4),claw,s*.06,-.11,.44,head,PI,0,0);mesh(Box(.1,.2,.2),fur,s*.2,-.05,0,head);}
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.52,.66,0);torso.add(a);mesh(Sph(.18,8,6),fur,0,0,0,a);mesh(Cyl(.13,.1,.62,8),fur,0,-.32,0,a);const f=grp();f.position.y=-.62;a.add(f);mesh(Cyl(.1,.08,.55,8),skin,0,-.27,0,f);mesh(Box(.17,.1,.19),dk,0,-.58,0,f);for(let k=-1;k<=1;k++)mesh(Cone(.026,.22,4),claw,k*.055,-.7,.07,f,.5,0,0);return {a,f};};
  const RA=arm(-1),LA=arm(1);
  const leg=(s)=>{const l=grp();l.position.set(s*.2,-.05,0);hips.add(l);mesh(Cyl(.15,.11,.62,8),fur,0,-.3,0,l);const k=grp();k.position.y=-.6;k.rotation.x=.75;l.add(k);mesh(Cyl(.09,.07,.55,7),fur,0,-.27,0,k);mesh(Box(.15,.07,.28),dk,0,-.56,.08,k,-.75,0,0);return l;};
  const tail=grp();tail.position.set(0,0,-.2);tail.rotation.x=.9;hips.add(tail);mesh(Cone(.1,.75,6),fur,0,0,-.34,tail,-PI/2,0,0);
  return {g,hips,torso,head,jaw,RA,LA,LL:leg(1),RL:leg(-1),tail,mats:[fur,skin,dk],hc:1.45,hb:3,r:.75};}
function mkZombie(){const g=grp(),r=Math.random,skin=eM(['#7a9a6a','#8a9a7a','#6a8a6a'][(r()*3)|0]),cl=eM(['#4a3a3a','#3a4a5a','#5a4a2a'][(r()*3)|0]),dk=eM('#2a2420'),pants=eM('#3a3028'),bl=basic(0x3a0808);
  const hips=grp();hips.position.y=.92;g.add(hips);mesh(Box(.38,.24,.24),pants,0,0,0,hips);
  const torso=grp();torso.position.y=.1;torso.rotation.set(.28,0,.08);hips.add(torso);
  mesh(Box(.42,.56,.26),cl,0,.32,0,torso);mesh(Box(.18,.2,.02),skin,.08,.22,.135,torso);mesh(Box(.06,.26,.02),bl,-.1,.36,.136,torso,0,0,.2,false);mesh(Box(.44,.08,.27),dk,0,.06,0,torso);
  for(const s of[-1,1])mesh(Box(.1,.16,.02),cl,s*.16,-.02,.13,torso,0,0,s*.3);
  const head=grp();head.position.set(0,.74,.03);head.rotation.z=.32;torso.add(head);
  mesh(Cyl(.06,.07,.12,8),skin,0,-.1,0,head);mesh(Sph(.15,12,10),skin,0,0,0,head).scale.set(.95,1.1,1);mesh(Box(.1,.04,.03),dk,0,-.08,.13,head,0,0,0,false);
  mesh(new THREE.SphereGeometry(.157,10,6,0,TAU,0,PI*.32),dk,.02,.02,-.02,head);
  const ey=basic(0xd8ff60);mesh(Sph(.025,6,4),ey,-.05,.03,.13,head,0,0,0,false);mesh(Sph(.02,6,4),ey,.055,.025,.13,head,0,0,0,false);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.26,.52,0);torso.add(a);mesh(Cyl(.065,.055,.3,8),cl,0,-.15,0,a);mesh(Cyl(.05,.045,.32,8),skin,0,-.44,0,a);mesh(Box(.08,.1,.07),skin,0,-.64,0,a);return a;};
  const RA=arm(-1),LA=arm(1);
  const leg=(s)=>{const l=grp();l.position.set(s*.1,-.1,0);hips.add(l);mesh(Cyl(.075,.06,.42,8),pants,0,-.21,0,l);mesh(Cyl(.055,.05,.36,8),skin,0,-.6,0,l);mesh(Box(.1,.07,.2),dk,0,-.8,.04,l);return l;};
  return {g,hips,torso,head,RA,LA,LL:leg(1),RL:leg(-1),mats:[skin,cl],hc:1,hb:2,r:.45};}
function mkCaveTroll(){const g=grp(),skin=eM('#6a7a6a'),dk=eM('#3a4438'),belly=eM('#8a9a7a'),cl=eM('#4a3a28'),bone=eM('#d8d0b8'),wood=eM('#4a3020'),eye=basic(0xffd040);
  const body=grp();body.position.y=1.6;g.add(body);
  mesh(Sph(.85,14,12),skin,0,0,0,body).scale.set(1.15,1,.95);mesh(Sph(.6,12,10),belly,0,-.15,.38,body).scale.set(1,.9,.6);mesh(Sph(.55,10,8),dk,0,.45,-.4,body);
  for(let i=0;i<4;i++)mesh(Cone(.09,.35,5),bone,(i-1.5)*.22,.85,-.45,body,-.5,0,0);
  mesh(Cyl(.72,.82,.45,10),cl,0,-.72,0,body);mesh(Box(.4,.5,.05),cl,0,-1.05,.68,body,-.1,0,0);mesh(Box(1.5,.1,.1),eM('#2a1a10'),0,.2,.7,body,0,0,.6);
  const head=grp();head.position.set(0,.72,.58);body.add(head);
  mesh(Sph(.36,12,10),skin,0,0,0,head).scale.set(1.1,.9,1);mesh(Box(.52,.11,.16),dk,0,.13,.25,head);mesh(Sph(.11,8,6),skin,0,-.02,.37,head).scale.set(1,.8,1.1);mesh(Box(.44,.17,.3),skin,0,-.21,.18,head);
  for(const s of[-1,1]){mesh(Cone(.045,.18,5),bone,s*.15,-.12,.32,head);mesh(Sph(.035,6,4),eye,s*.12,.05,.32,head,0,0,0,false);mesh(Cone(.09,.3,5),skin,s*.38,.05,0,head,0,0,-s*1.3);}
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*1.02,.32,0);body.add(a);mesh(Sph(.32,10,8),skin,0,0,0,a);mesh(Cyl(.25,.2,.9,9),skin,0,-.45,0,a);const f=grp();f.position.y=-.9;a.add(f);mesh(Cyl(.21,.26,.8,9),skin,0,-.4,0,f);mesh(Sph(.3,10,8),dk,0,-.85,0,f);mesh(Cyl(.27,.27,.15,10),eM('#5a4a3a',{metalness:.3}),0,-.55,0,f);return {a,f};};
  const RA=arm(-1),LA=arm(1);
  const wp=grp();wp.position.y=-.88;RA.f.add(wp);mesh(Cyl(.08,.11,1.7,7),wood,0,0,.6,wp,PI/2,0,0);mesh(Cyl(.3,.22,.85,8),wood,0,0,1.3,wp,PI/2,0,0);for(let k=0;k<6;k++){const a=k/6*TAU;mesh(Cone(.06,.26,4),bone,Math.cos(a)*.3,Math.sin(a)*.3,1.35,wp,0,0,a-PI/2);}
  const leg=(s)=>{const l=grp();l.position.set(s*.46,-.82,0);body.add(l);mesh(Cyl(.32,.27,.82,9),skin,0,-.4,0,l);mesh(Box(.42,.16,.55),dk,0,-.8,.1,l);return l;};
  return {g,body,head,RA,LA,LL:leg(1),RL:leg(-1),wp,mats:[skin,dk,belly],hc:1.6,hb:3.3,r:1.1};}
function mkWing(s,mat,bone){const w=grp();const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(3.4,.5);sh.lineTo(3.0,-.6);sh.lineTo(2.2,-1.1);sh.lineTo(1.4,-1.5);sh.lineTo(.5,-1.6);sh.lineTo(0,-1);
  const geo=new THREE.ShapeGeometry(sh);geo.rotateX(PI/2);if(s<0)geo.scale(-1,1,1);mesh(geo,mat,0,0,0,w,0,0,0,true);
  mesh(Cyl(.06,.1,3.5,6),bone,s*1.7,.03,.25,w,0,0,s*(PI/2+.15));
  return w;}
function mkDragon(){const g=grp(),sc=eM('#7a2a1a',{flatShading:true}),bel=eM('#c8a060'),dk=eM('#3a1410',{flatShading:true}),horn=std('#e8dcc0',0,.5),wingM=std('#5a1a12',0,.85,{side:THREE.DoubleSide}),eye=basic(0xffe040),fire=basic(0xff8a20);
  const body=grp();body.position.y=2.1;g.add(body);
  mesh(Sph(1.1,14,10),sc,0,0,0,body).scale.set(1,.9,1.7);mesh(Sph(.9,12,8),bel,0,-.35,.15,body).scale.set(.9,.6,1.5);
  for(let i=0;i<7;i++)mesh(Cone(.14,.5,4),dk,0,.95-Math.abs(i-3)*.06,1.3-i*.45,body,-.3,0,0);
  const neck=grp();neck.position.set(0,.45,1.55);neck.rotation.x=.75;body.add(neck);mesh(Cyl(.34,.5,1.7,10),sc,0,.8,0,neck);mesh(Cyl(.28,.38,1.6,8),bel,0,.8,.18,neck);for(let i=0;i<3;i++)mesh(Cone(.1,.35,4),dk,0,.4+i*.5,-.35,neck,-.6,0,0);
  const head=grp();head.position.set(0,1.65,0);head.rotation.x=-.75;neck.add(head);
  mesh(Box(.66,.5,.8),sc,0,0,.15,head);mesh(Box(.48,.3,.7),sc,0,-.04,.75,head);mesh(Box(.12,.08,.1),basic(0x111111),0,.08,1.1,head,0,0,0,false);
  const jaw=grp();jaw.position.set(0,-.22,.25);head.add(jaw);mesh(Box(.44,.13,.85),dk,0,0,.42,jaw);for(const s of[-1,1])for(let k=0;k<3;k++)mesh(Cone(.03,.1,4),horn,s*.18,.1,.4+k*.22,jaw);
  for(const s of[-1,1]){const h=mesh(Cone(.08,.75,6),horn,s*.22,.3,-.2,head);h.rotation.set(-1.15,0,s*.25);mesh(Sph(.06,8,6),eye,s*.28,.1,.38,head,0,0,0,false);mesh(Cone(.06,.25,4),dk,s*.32,-.1,.1,head,0,0,-s*1.4);}
  const mouth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff7020,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mouth.position.set(0,-.15,1.2);mouth.scale.set(1.4,1.4,1);head.add(mouth);
  const wingL=mkWing(1,wingM,dk),wingR=mkWing(-1,wingM,dk);wingL.position.set(.6,.7,.4);wingR.position.set(-.6,.7,.4);body.add(wingL);body.add(wingR);
  const tail=grp();tail.position.set(0,-.1,-1.6);tail.rotation.x=.15;body.add(tail);mesh(Cone(.5,3.2,8),sc,0,0,-1.6,tail,-PI/2,0,0);const tip=grp();tip.position.z=-3.1;tail.add(tip);mesh(Cone(.35,.6,4),dk,0,0,-.2,tip,-PI/2,0,0).scale.set(1.6,1,.3);
  const legs=[];for(const [x,z] of[[.78,.9],[-.78,.9],[.78,-.9],[-.78,-.9]]){const l=grp();l.position.set(x,-.45,z);body.add(l);mesh(Cyl(.25,.2,1.3,8),sc,0,-.62,0,l);mesh(Box(.4,.18,.55),dk,0,-1.4,.1,l);for(let k=-1;k<=1;k++)mesh(Cone(.04,.18,4),horn,k*.12,-1.42,.42,l,PI/2,0,0);legs.push(l);}
  return {g,body,neck,head,jaw,mouth,wingL,wingR,tail,legs,mats:[sc,bel,dk],hc:2.2,hb:4.4,r:1.9};}
function mkHechicero(){const g=grp();const robe=std('#16101e',0,.85),robe2=std('#2a1a34',0,.8),gold=std('#8a9a5a',.7,.35),skin=std('#c8b0a0',0,.7),beard=std('#c8c8d0',0,.8),bone=std('#e0d8c0',0,.6),dark=std('#0a0610',0,.9),eye=basic(0x60ff70),gem=basic(0x40ff80);
  const body=grp();g.add(body);
  mesh(Cyl(.3,.78,1.75,18),robe,0,.88,0,body);mesh(Cyl(.79,.8,.07,18),gold,0,.04,0,body);for(let i=0;i<8;i++){const a=i/8*TAU;mesh(Box(.04,1.5,.04),robe2,Math.sin(a)*.55,.85,Math.cos(a)*.55,body,0,a,Math.sin(a)*-.15);}
  mesh(Box(.54,.68,.34),robe2,0,2.02,0,body);mesh(Box(.56,.09,.36),gold,0,1.7,0,body);mesh(Sph(.09,10,8),bone,0,1.7,.2,body);mesh(Sph(.025,6,4),gem,-.03,1.71,.28,body,0,0,0,false);mesh(Sph(.025,6,4),gem,.03,1.71,.28,body,0,0,0,false);
  for(const s of[-1,1]){mesh(Sph(.2,10,8),bone,s*.38,2.3,0,body).scale.set(1,.8,1.1);for(let k=0;k<3;k++)mesh(Cone(.04,.32,5),dark,s*(.42+k*.04),2.42,-.1+k*.1,body,0,0,-s*.7);}
  mesh(Box(.78,.62,.05),robe2,0,2.55,-.22,body,-.3,0,0);
  const head=grp();head.position.y=2.6;body.add(head);
  mesh(Cyl(.06,.07,.14,10),skin,0,-.12,0,head);mesh(Sph(.15,16,12),skin,0,0,0,head).scale.set(.95,1.12,1);
  for(const s of[-1,1]){mesh(Sph(.028,8,6),eye,s*.055,.03,.13,head,0,0,0,false);mesh(Box(.075,.018,.02),beard,s*.06,.08,.135,head,0,0,s*.35,false);}
  mesh(Cone(.025,.07,6),skin,0,0,.16,head,PI/2,0,0,false);mesh(Cone(.14,.6,10),beard,0,-.36,.08,head,PI,0,0);for(const s of[-1,1])mesh(Cone(.03,.16,6),beard,s*.06,-.08,.14,head,0,0,s*2.2);
  const hood=mesh(new THREE.SphereGeometry(.23,16,12,0,TAU,0,PI*.62),robe,0,.04,-.04,head);hood.scale.set(1,1.15,1.1);mesh(Cone(.16,.35,10),robe,0,.3,-.14,head,-.6,0,0);
  mesh(new THREE.TorusGeometry(.2,.018,6,20),gold,0,.12,0,head,PI/2-.15,0,0);mesh(new THREE.OctahedronGeometry(.045,0),gem,0,.15,.2,head);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.32,2.22,0);body.add(a);mesh(Cyl(.08,.2,.66,12),robe2,0,-.32,0,a);mesh(Cyl(.205,.205,.05,12),gold,0,-.64,0,a);mesh(Sph(.065,8,6),skin,0,-.72,0,a);const w=grp();w.position.y=-.74;a.add(w);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const st=grp();RA.w.add(st);mesh(Cyl(.04,.05,2.6,8),dark,0,0,.5,st,PI/2,0,0);for(let k=0;k<3;k++)mesh(new THREE.TorusGeometry(.055,.014,4,10),gold,0,0,-.3+k*.5,st);
  const sk=grp();sk.position.z=1.9;st.add(sk);mesh(Sph(.2,14,10),bone,0,.02,0,sk).scale.set(1,1.05,1.1);mesh(Box(.18,.08,.14),bone,0,-.14,.06,sk);for(const s of[-1,1])mesh(Sph(.045,8,6),gem,s*.07,.03,.17,sk,0,0,0,false);for(const s of[-1,1])mesh(Cone(.04,.3,5),dark,s*.15,.15,-.05,sk,0,0,-s*.9);
  const og=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x40ff80,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));og.position.z=1.9;og.scale.set(1.6,1.6,1);st.add(og);
  const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff90,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));hg.position.y=-.1;hg.scale.set(.9,.9,1);LA.w.add(hg);
  const cg=new THREE.PlaneGeometry(1,2.3,1,8);cg.translate(0,-1.15,0);const cape=mesh(cg,std('#1a0a24',0,.8,{side:THREE.DoubleSide}),0,2.45,-.24,body);
  const sh=new THREE.Mesh(Sph(2.4,24,16),new THREE.MeshBasicMaterial({color:0x40ff80,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));sh.position.y=1.5;sh.visible=false;g.add(sh);
  return {g,body,head,RA,LA,rings:sk,orbGlow:og,handGlow:hg,cape,shieldM:sh,mats:[],hc:1.8,hb:3.6,r:.9,float:1};}
function scaleR(R,k,eyeHex,aura){R.g.scale.setScalar(k);R.hc*=k;R.hb*=k;R.r*=k;R.big=k;
  if(eyeHex)R.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshBasicMaterial&&[0xff3020,0xffd040,0xff8a30].includes(o.material.color.getHex())){o.material=basic(eyeHex);o.material.userData.keep=true;}});
  const au=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:aura||0xff3a20,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));au.position.y=.15;au.scale.set(3.4,1.1,1);R.g.add(au);return R;}

// ---------- fichas ----------
Object.assign(ET,{
  zombi:{name:'Zombi',build:mkZombie,hp:60,dmg:10,speed:2.3,xp:30,aggro:16,anim:animHumanoid,zone:'Mazmorra de Malvor',beh:'Lentos y resistentes. Aparecen en grupo y cuando les queda poca vida se enfurecen y corren.',tip:'Acaba con ellos rápido antes de que se enfurezcan. Los ataques de área son perfectos.',drops:[['hueso',1,2,.8],['cuero',1,1,.4],['esencia',1,1,.25]]},
  hombrelobo:{name:'Hombre Lobo',build:mkLobisome,hp:110,dmg:12,speed:6.6,xp:45,aggro:22,leash:70,anim:animHumanoid,zone:'Mazmorra de Malvor',beh:'Veloz y feroz: encadena dos zarpazos y salta sobre ti desde lejos.',tip:'Cuando se agacha va a saltar: esquiva hacia un lado. Tras el salto queda expuesto.',drops:[['pelaje',1,2,.9],['colmillo',1,3,.8],['carne',1,2,.5]]},
  trollcueva:{name:'Troll de las Cavernas',build:mkCaveTroll,hp:240,dmg:20,speed:2.9,xp:110,aggro:20,poise:true,turn:4,k:1,anim:animTroll,zone:'Mazmorra de Malvor',beh:'Golpea con un garrote gigante y aplasta el suelo.',tip:'Su golpe al suelo marca un círculo rojo: sal de él y contraataca por la espalda.',drops:[['hierro',2,4,.9],['hueso',2,4,.8],['cuero',2,3,.7],['pocion',1,1,.3]]},
  dragon:{name:'Dragón de Fuego',build:mkDragon,hp:520,dmg:22,speed:3.4,xp:300,aggro:28,poise:true,turn:3,leash:80,anim:animDragon,zone:'Nido de los dragones (mazmorra)',beh:'Escupe fuego en cono, muerde, barre con la cola y lanza bolas de fuego desde lejos.',tip:'Ponte a su costado: su aliento sólo quema hacia delante. Cuando gira, ¡aléjate de la cola!',drops:[['escama',2,4,1],['cristal',2,3,.9],['esencia',1,3,.8],['oro',40,80,1]]},
  lobogigante:{name:'Fenrok, el Lobo Gigante',build:()=>scaleR(mkLobo(),2.4,0xff2a10),hp:1500,dmg:30,speed:7.4,xp:900,aggro:24,poise:true,mini:true,key:'lobo',as:'lobo',ai:'lobogigante',leash:55,respawn:300,zone:'Guarida del Hombre Lobo (Bosque Maldito)',beh:'Jefe del bosque. Se lanza contra ti, muerde con fuerza y aúlla para llamar a su manada.',tip:'Cuando aúlla, acaba primero con los lobos. Esquiva su embestida y golpéalo por los lados.',drops:[['pelaje',3,5,1],['colmillo',4,6,1],['cuero',4,6,1],['carne',3,4,1]]},
  golemgigante:{name:'Gorr, el Gólem Colosal',build:()=>scaleR(mkGolem(),2.1,0xff4010,0xff7020),hp:2300,dmg:40,speed:2.4,xp:1100,aggro:22,poise:true,mini:true,key:'golem',as:'golem',ai:'golemgigante',turn:3,leash:50,respawn:300,zone:'Círculo del Gólem (Bosque Maldito)',beh:'Jefe del bosque. Golpes enormes, lanza rocas y hace temblar la tierra a su alrededor.',tip:'Cuando aparezca el gran círculo rojo a su alrededor, ¡aléjate mucho! Ataca justo después.',drops:[['cristal',4,6,1],['piedra',6,9,1],['hierro',3,5,1]]},
  trollgigante:{name:'Grumbar, el Troll Gigante',build:()=>scaleR(mkCaveTroll(),1.8,0xff3010,0x9a40ff),hp:3400,dmg:44,speed:3.2,xp:1600,aggro:30,poise:true,mini:true,key:'troll',as:'trollcueva',ai:'trollcueva',k:1.8,turn:3,leash:60,respawn:300,anim:animTroll,zone:'Cueva del Troll Gigante',beh:'El monstruo más fuerte del bosque. Garrote demoledor, golpes al suelo y rocas. Con poca vida se enfurece.',tip:'Prepárate con pociones y la mejor armadura. Vencerlo te da el ARMA LEGENDARIA de tu héroe.',drops:[['hierro',5,8,1],['cristal',4,6,1],['esencia',3,5,1],['hueso',5,8,1]]},
  hechicero:{name:'Malvor, el Hechicero Supremo',build:mkHechicero,hp:7200,dmg:34,speed:3,xp:5000,aggro:0,poise:true,boss:true,upd:updFinal,hit:finalHit,drops:[],zone:'Santuario de Malvor',beh:'',tip:''}
});
const ET_IDS2=['zombi','hombrelobo','trollcueva','dragon','lobogigante','golemgigante','trollgigante'];

// ---------- animación ----------
function animHumanoid(e,dt,s,amt,st){const R=e.R;const wl=!!R.RA.a;
  R.LL.rotation.x=(wl?-.35:0)+s*(wl?.8:.45)*amt;R.RL.rotation.x=(wl?-.35:0)-s*(wl?.8:.45)*amt;R.hips.position.y=(wl?1.25:.92)+Math.abs(Math.cos(e.phase))*.05*amt;
  if(wl){R.tail.rotation.x=.9+Math.sin(time*7)*.2;let ra=-s*.6*amt,la=s*.6*amt,tx=.35;
    if(st==='wind'){ra=e.combo?.4:-2.4;la=e.combo?-2.4:.4;tx=.1;}else if(st==='atk'){ra=e.combo?-2.2:-.4;la=e.combo?-.4:-2.2;tx=.6;}else if(st==='crouch'){R.hips.position.y=.85;ra=la=.6;tx=.8;}else if(st==='leap'){ra=la=-2.6;tx=.1;}else if(st==='chase'&&amt>.6){tx=.7;}
    R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*14);R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,la,dt*14);R.torso.rotation.x=lerp(R.torso.rotation.x,tx,dt*8);R.jaw.rotation.x=st==='wind'||st==='atk'?.5:.05+Math.sin(time*3)*.05;}
  else{const fw=e.rage?-1.7:-1.35;let ra=fw+Math.sin(time*2+e.phase)*.12,la=fw+Math.cos(time*2.2+e.phase)*.12;if(st==='wind'){ra=la=-2.3;}else if(st==='atk'){ra=la=-1.1;}
    R.RA.rotation.x=lerp(R.RA.rotation.x,ra,dt*10);R.LA.rotation.x=lerp(R.LA.rotation.x,la,dt*10);R.head.rotation.x=Math.sin(time*1.3+e.phase)*.15;R.hips.rotation.z=Math.sin(e.phase*.5)*.08*amt;}}
function animTroll(e,dt,s,amt,st){const R=e.R;R.LL.rotation.x=s*.45*amt;R.RL.rotation.x=-s*.45*amt;R.body.position.y=1.6+Math.abs(Math.cos(e.phase))*.08*amt;
  let ra=-s*.3*amt-.2,la=s*.3*amt,bx=0;if(st==='wind'){ra=-2.6;bx=-.15;}else if(st==='atk'){ra=-.2;bx=.3;}else if(st==='slamw'){ra=la=-2.8;bx=-.2;}else if(st==='slam'){ra=la=-.3;bx=.35;}else if(st==='throw'){la=-2.8;}else if(st==='rec'&&e.t>.5){bx=.2;}
  const sp=st==='atk'||st==='slam'?28:7;R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*sp);R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,la,dt*sp);R.body.rotation.x=lerp(R.body.rotation.x,bx,dt*8);R.head.rotation.y=Math.sin(time*.7+e.phase)*.2;}
function animDragon(e,dt,s,amt,st){const R=e.R,sw=.5*amt;R.legs[0].rotation.x=s*sw;R.legs[3].rotation.x=s*sw;R.legs[1].rotation.x=-s*sw;R.legs[2].rotation.x=-s*sw;
  const flap=st==='breath'||st==='spit'?.35:st==='tailw'||st==='tail'?.6:.15;R.wingL.rotation.z=Math.sin(time*(st==='idle'?1.5:4))*flap+.6;R.wingR.rotation.z=-R.wingL.rotation.z;
  R.tail.rotation.y=Math.sin(time*1.6+e.phase)*.35;let nx=.75,hx=-.75,jx=0;if(st==='brw'){nx=.35;hx=-.3;jx=.2;}else if(st==='breath'||st==='spit'){nx=.85;hx=-.95;jx=.55;}else if(st==='bitew'){nx=.4;jx=.5;}else if(st==='bite'){nx=1.05;hx=-1.05;jx=0;}
  R.neck.rotation.x=lerp(R.neck.rotation.x,nx,dt*8);R.head.rotation.x=lerp(R.head.rotation.x,hx,dt*8);R.jaw.rotation.x=lerp(R.jaw.rotation.x,jx,dt*12);R.mouth.material.opacity=st==='breath'||st==='brw'||st==='spit'?.9:0;
  R.body.position.y=2.1+Math.sin(time*2+e.phase)*.04;}
// el gólem colosal levanta los brazos también al hacer temblar la tierra
const _animGolemQuake=1;

// ---------- utilidades de combate ----------
function frontHit(e,reach,cosMin,dmg,kb){const dx=P.pos.x-e.x,dz=P.pos.z-e.z,fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);if(e.d<reach&&(dx*fx+dz*fz)/Math.max(e.d,.01)>cosMin)return hurtPlayer(dmg,e.x,e.z,{kb:kb||6});return false;}
function foeSlam(x,z,r){const gy=heightAt(x,z)+.2;for(let i=0;i<36;i++){const a=i/36*TAU;emit(soft,x,gy,z,Math.cos(a)*r*2,.8,Math.sin(a)*r*2,.6,.4,.35,.3,0,4);}for(let i=0;i<16;i++)emit(sparks,x,gy,z,rr(-4,4),rr(4,8),rr(-4,4),.7,1,.6,.25,16,1);}
function enrage(e){if(!e.enr&&e.hp<e.maxHp*.35){e.enr=true;dmgNum(e.x,e.y+e.R.hb+.6,e.z,'¡FURIA!','big','#ff5030');for(let i=0;i<30;i++)emit(big,e.x+rr(-1,1),e.y+rr(0,e.R.hb),e.z+rr(-1,1),0,2,0,.6,1,.3,.1,0,0);}return e.enr?1.35:1;}
function spawnMinion(type,x,z,lvl){for(let k=0;k<12;k++){const a=RND()*TAU,r=rr(3,7),xx=x+Math.cos(a)*r,zz=z+Math.sin(a)*r;if(heightAt(xx,zz)>-.3){const m=spawnEnemy(type,xx,zz,lvl,{horde:true});m.minion=true;m.state='chase';for(let i=0;i<18;i++)emit(big,xx+rr(-.5,.5),heightAt(xx,zz)+rr(0,2),zz+rr(-.5,.5),0,rr(1,2),0,.7,.5,.3,.3,0,0);return m;}}return null;}

Object.assign(AI,{
  zombi(e,dt){if(baseStates(e,dt))return;if(e.hp<e.maxHp*.4)e.rage=true;const sp=e.T.speed*(e.rage?2:1);
    if(e.state==='chase'){if(e.d<2&&e.cd<=0){e.state='wind';e.t=.7;halt(e);facePlayer(e);}else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.3;e.hit=false;}}
    else if(e.state==='atk'){const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);e.vx=fx*2;e.vz=fz*2;if(!e.hit){e.hit=true;frontHit(e,2.5,.2,e.dmg,4);}if(e.t<=0){e.state='rec';e.t=.8;e.cd=rr(1.2,2);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  hombrelobo(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed;e.lp=(e.lp==null?rr(2,4):e.lp)-dt;
    if(e.state==='chase'){if(e.d<2.8&&e.cd<=0){e.state='wind';e.t=.4;e.combo=0;halt(e);facePlayer(e);}
      else if(e.d>6&&e.d<14&&e.lp<=0){e.state='crouch';e.t=.55;halt(e);facePlayer(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.25;e.hit=false;}}
    else if(e.state==='atk'){const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);e.vx=fx*4;e.vz=fz*4;if(!e.hit){e.hit=true;frontHit(e,3.2,.3,e.dmg,5);}
      if(e.t<=0){e.combo++;if(e.combo<2){e.state='wind';e.t=.22;}else{e.state='rec';e.t=.6;e.cd=rr(1,1.8);}}}
    else if(e.state==='crouch'){halt(e);facePlayer(e);if(e.t<=0){e.state='leap';e.t=.85;const T2=.8;e.lx=(P.pos.x-e.x)/T2;e.lz=(P.pos.z-e.z)/T2;e.vy=9;e.ay=.01;}}
    else if(e.state==='leap'){e.vx=e.lx;e.vz=e.lz;if(e.t<=0||(e.ay<=0&&e.t<.6)){e.state='rec';e.t=.8;e.lp=rr(5,8);halt(e);foeSlam(e.x,e.z,1.6);if(e.d<3)hurtPlayer(e.dmg*1.4,e.x,e.z,{kb:9});}}
    else if(e.state==='rec'){e.vx*=.85;e.vz*=.85;if(e.t<=0)e.state='chase';}},
  trollcueva(e,dt){if(baseStates(e,dt))return;const k=e.T.k||1,f=e.T.mini?enrage(e):1,sp=e.T.speed*f,reach=3.3*k;e.sl=(e.sl==null?rr(3,5):e.sl)-dt;e.rockCd-=dt;
    if(e.state==='chase'){
      if(e.d<reach&&e.cd<=0){e.state='wind';e.t=.85/f;halt(e);facePlayer(e);}
      else if(e.d<reach*2.3&&e.sl<=0){e.state='slamw';e.t=1.15/f;halt(e);facePlayer(e);const fx=Math.sin(e.fy),fz=Math.cos(e.fy);e.sx=e.x+fx*2.2*k;e.sz=e.z+fz*2.2*k;e.ring=showRing(e.sx,e.sz,3.2*k,e.t);}
      else if(e.T.mini&&e.d>reach*2.3&&e.d<28&&e.rockCd<=0){e.state='throw';e.t=1;halt(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.35;e.hit=false;}}
    else if(e.state==='atk'){halt(e);if(!e.hit&&e.t<.25){e.hit=true;frontHit(e,reach+.7,-.1,e.dmg,10);CAMS(.2*k);}if(e.t<=0){e.state='rec';e.t=.8/f;e.cd=rr(1.3,2.1)/f;}}
    else if(e.state==='slamw'){halt(e);if(e.t<=0){e.state='slam';e.t=.35;e.ring=null;const d=Math.hypot(P.pos.x-e.sx,P.pos.z-e.sz);if(d<3.4*k)hurtPlayer(e.dmg*1.3,e.sx,e.sz,{kb:12});CAMS(.35*k);foeSlam(e.sx,e.sz,2.4*k);e.sl=rr(5,8)/f;
      if(e.T.mini&&e.enr){for(let i=0;i<5;i++){const a=e.fy+(i-2)*.45,x=e.x+Math.sin(a)*9,z=e.z+Math.cos(a)*9;BIGQ.push({x,z,r:2.6,t:.6+i*.1,dmg:e.dmg*.8});showRing(x,z,2.6,.6+i*.1);}}}}
    else if(e.state==='slam'){halt(e);if(e.t<=0){e.state='rec';e.t=1;e.cd=rr(1,1.6);}}
    else if(e.state==='throw'){halt(e);facePlayer(e);if(e.t<=0){enemyShoot(e,'rock');e.state='rec';e.t=.8;e.rockCd=rr(5,8);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  dragon(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed;e.br=(e.br==null?rr(1,3):e.br)-dt;e.tl=(e.tl==null?2:e.tl)-dt;
    if(e.state==='chase'){
      if(e.d<6&&e.tl<=0){e.state='tailw';e.t=.75;halt(e);e.ring=showRing(e.x,e.z,6.8,.75);}
      else if(e.d<5.5&&e.cd<=0){e.state='bitew';e.t=.55;halt(e);facePlayer(e);}
      else if(e.d<15&&e.br<=0){e.state='brw';e.t=.75;halt(e);facePlayer(e);}
      else if(e.d>16&&e.d<30&&e.cd<=0){e.state='spit';e.t=.7;halt(e);facePlayer(e);}
      else if(e.d>6.5)goTo(e,P.pos.x,P.pos.z,sp);else{halt(e);facePlayer(e);}}
    else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){e.state='bite';e.t=.3;e.hit=false;}}
    else if(e.state==='bite'){const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);e.vx=fx*6;e.vz=fz*6;if(!e.hit){e.hit=true;frontHit(e,6,.4,e.dmg*1.2,8);}if(e.t<=0){e.state='rec';e.t=.6;e.cd=rr(1.2,2);}}
    else if(e.state==='tailw'){halt(e);e.fy+=dt*1.5;if(e.t<=0){e.state='tail';e.t=.5;e.ring=null;if(e.d<7)hurtPlayer(e.dmg,e.x,e.z,{kb:13});foeSlam(e.x,e.z,3);CAMS(.3);e.tl=rr(4,7);}}
    else if(e.state==='tail'){halt(e);e.fy+=dt*12;if(e.t<=0){e.state='rec';e.t=.5;}}
    else if(e.state==='brw'){halt(e);facePlayer(e);if(e.t<=0){e.state='breath';e.t=1.7;e.tick=0;}}
    else if(e.state==='breath'){halt(e);e.fy=angLerp(e.fy,Math.atan2(P.pos.x-e.x,P.pos.z-e.z),dt*1.3);const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);
      e.R.mouth.getWorldPosition(_v1);for(let i=0;i<3;i++){const v=rr(10,15);emit(big,_v1.x,_v1.y,_v1.z,fx*v+rr(-2,2),rr(-2.5,.5),fz*v+rr(-2,2),.6,1,.45,.08,0,1.4);}emit(sparks,_v1.x,_v1.y,_v1.z,fx*14+rr(-3,3),rr(-2,2),fz*14+rr(-3,3),.6,1,.7,.2,4,1);
      e.tick-=dt;if(e.tick<=0){e.tick=.2;const dx=P.pos.x-e.x,dz=P.pos.z-e.z,al=dx*fx+dz*fz,sd=Math.abs(-dx*fz+dz*fx);if(al>1&&al<14&&sd<1.3+al*.42){if(hurtPlayer(e.dmg*.5,e.x,e.z,{kb:2,el:'fire'}))P.burn=Math.max(P.burn,2.5);}}
      if(e.t<=0){e.state='rec';e.t=.8;e.br=rr(4,7);}}
    else if(e.state==='spit'){halt(e);facePlayer(e);if(e.t<=0){e.R.mouth.getWorldPosition(_v1);for(let i=-1;i<=1;i++){const a=Math.atan2(P.pos.x-e.x,P.pos.z-e.z)+i*.2,v=new THREE.Vector3(Math.sin(a)*14,(P.pos.y+1-_v1.y)/2,Math.cos(a)*14);const p=spawnProj('orb',_v1.clone(),v,{owner:'enemy',dmg:e.dmg*.9,life:3,homing:.3});p.el='fire';p.m.material.color.set(0xff6a10);}e.state='rec';e.t=.6;e.cd=rr(2,3);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  lobogigante(e,dt){if(baseStates(e,dt))return;const f=enrage(e),sp=e.T.speed*f;e.howls=e.howls||0;
    if(e.howls<2&&e.hp<e.maxHp*(e.howls?.3:.65)&&(e.state==='chase'||e.state==='rec')){e.state='howl';e.t=1.6;halt(e);e.howls++;e.hw=false;}
    if(e.state==='howl'){halt(e);e.R.head.rotation.x=-.7;if(e.t<1.1&&!e.hw){e.hw=true;for(let i=0;i<3;i++)spawnMinion('lobo',e.x,e.z,8);showMsg('¡Fenrok aúlla y llama a su manada!',2.4);CAMS(.4);}if(e.t<=0)e.state='chase';return;}
    if(e.state==='chase'){if(e.d<=3.8&&e.cd<=0){e.state='bitew';e.t=.45/f;halt(e);facePlayer(e);}
      else if(e.d<=11&&e.d>4&&e.cd<=0){e.state='wind';e.t=.6/f;halt(e);facePlayer(e);}
      else if(e.d<10&&e.cd>0){const dx=(P.pos.x-e.x)/e.d,dz=(P.pos.z-e.z)/e.d,side=(e.phase%2<1)?1:-1;e.vx=(-dz*side*.8+dx*(e.d-7)*.2)*sp*.6;e.vz=(dx*side*.8+dz*(e.d-7)*.2)*sp*.6;facePlayer(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.5;e.hit=false;const l=e.d||1;e.lx=(P.pos.x-e.x)/l;e.lz=(P.pos.z-e.z)/l;}}
    else if(e.state==='atk'){e.vx=e.lx*17;e.vz=e.lz*17;if(!e.hit&&e.d<2.8){e.hit=true;hurtPlayer(e.dmg,e.x,e.z,{kb:12});}if(e.t<=0||e.blocked){e.state='rec';e.t=.7;e.cd=rr(1,1.8)/f;}}
    else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){e.state='bite';e.t=.3;e.hit=false;}}
    else if(e.state==='bite'){halt(e);if(!e.hit){e.hit=true;frontHit(e,4.4,.3,e.dmg*.85,7);}if(e.t<=0){e.state='rec';e.t=.5;e.cd=rr(.8,1.4)/f;}}
    else if(e.state==='rec'){e.vx*=.85;e.vz*=.85;if(e.t<=0)e.state='chase';}},
  golemgigante(e,dt){if(baseStates(e,dt))return;const f=enrage(e),sp=e.T.speed*f;e.rockCd-=dt;e.qk=(e.qk==null?6:e.qk)-dt;
    if(e.state==='chase'){
      if(e.d<7.5&&e.cd<=0){e.state='wind';e.t=1.1/f;halt(e);facePlayer(e);const fx=Math.sin(e.fy),fz=Math.cos(e.fy);e.sx=e.x+fx*4.5;e.sz=e.z+fz*4.5;e.ring=showRing(e.sx,e.sz,5.5,e.t);}
      else if(e.qk<=0&&e.d<16){e.state='quake';e.t=1.5;halt(e);e.ring=showRing(e.x,e.z,11,1.5);}
      else if(e.d>11&&e.d<30&&e.rockCd<=0){e.state='throw';e.t=1;halt(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);if(e.t<=0){e.state='atk';e.t=.3;e.ring=null;const d=Math.hypot(P.pos.x-e.sx,P.pos.z-e.sz);if(d<5.9)hurtPlayer(e.dmg,e.sx,e.sz,{kb:13});CAMS(.6);foeSlam(e.sx,e.sz,4);}}
    else if(e.state==='quake'){halt(e);if(RND()<.5)emit(soft,e.x+rr(-8,8),heightAt(e.x,e.z)+.2,e.z+rr(-8,8),0,1,0,.5,.4,.35,.3,0,2);if(e.t<=0){e.state='atk';e.t=.5;e.ring=null;if(e.d<11.3)hurtPlayer(e.dmg*.85,e.x,e.z,{kb:15});CAMS(1);for(const r of[3,6,9])foeSlam(e.x+rr(-r,r)*.5,e.z+rr(-r,r)*.5,r*.6);e.qk=rr(8,12)/f;}}
    else if(e.state==='atk'){halt(e);if(e.t<=0){e.state='rec';e.t=1;e.cd=rr(1.4,2.2)/f;}}
    else if(e.state==='throw'){halt(e);facePlayer(e);if(e.t<=0){enemyShoot(e,'rock');if(e.enr)setTimeout(()=>{if(e.state!=='dead'&&e.state!=='gone')enemyShoot(e,'rock');},350);e.state='rec';e.t=.8;e.rockCd=rr(4,6);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}}
});
// ondas de golpes retardados (Troll Gigante furioso)
const BIGQ=[];
function updBigQ(dt){for(let i=BIGQ.length-1;i>=0;i--){const q=BIGQ[i];q.t-=dt;if(q.t<=0){BIGQ.splice(i,1);foeSlam(q.x,q.z,2);if(Math.hypot(P.pos.x-q.x,P.pos.z-q.z)<q.r+.3)hurtPlayer(q.dmg,q.x,q.z,{kb:9});}}}

// ---------- jefes del bosque ----------
const MINIS=[];let MINIBAR=null;
function spawnMini(type,x,z){const T=ET[type];const e=spawnEnemy(type,x,z,12);e.maxHp=e.hp=T.hp;e.dmg=T.dmg;e.xp=T.xp;e.home={x,z};e.yaw=e.fy=R1()*TAU;MINIS.push(e);return e;}
function buildLairs(){
  const r=rng(777);
  {const L=LAIRS.lobo,G=new THREE.Group();scene.add(G);addCull(G,L.x,L.z,190);const bone=std('#d8d0b8',0,.7),wood=std('#2a1e16',0,.95);
    for(let i=0;i<26;i++){const a=r()*TAU,d=6+r()*9,x=L.x+Math.cos(a)*d,z=L.z+Math.sin(a)*d,h=heightAt(x,z);mesh(Box(.1,.1,.6),bone,x,h+.05,z,G,0,r()*3,0,false);if(r()<.35)mesh(Sph(.17,8,6),bone,x+.3,h+.12,z,G,0,0,0,false);}
    for(let i=0;i<6;i++){const a=i/6*TAU+r()*.4,x=L.x+Math.cos(a)*15,z=L.z+Math.sin(a)*15,h=heightAt(x,z);mesh(Cyl(.25,.3,4,6),wood,x,h+1.6,z,G,rr2(-.2,.2),0,rr2(-.2,.2));mesh(Sph(.22,8,6),bone,x,h+3.7,z,G);addCircle(x,z,.5);}
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff3020,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(L.x,heightAt(L.x,L.z)+.5,L.z);gl.scale.set(18,4,1);G.add(gl);bake(G);}
  {const L=LAIRS.golem,G=new THREE.Group();scene.add(G);addCull(G,L.x,L.z,190);const st=std('#6a6460',0,.95,{flatShading:true}),runeM=new THREE.MeshBasicMaterial({color:0xff7a20});
    for(let i=0;i<8;i++){const a=i/8*TAU,x=L.x+Math.cos(a)*16,z=L.z+Math.sin(a)*16,h=heightAt(x,z),hh=3.5+r()*2;mesh(Box(1.3,hh,.9),st,x,h+hh/2-.2,z,G,0,-a,rr2(-.08,.08));mesh(Box(.5,.12,.02),runeM,x-Math.cos(a)*.47,h+hh*.6,z-Math.sin(a)*.47,G,0,-a+PI/2,0,false);addCircle(x,z,.9);}
    const ring=new THREE.Mesh(new THREE.RingGeometry(11,11.6,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff7020,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));ring.position.set(L.x,heightAt(L.x,L.z)+.25,L.z);G.add(ring);
    for(let i=0;i<10;i++){const x=L.x+rr2(-10,10),z=L.z+rr2(-10,10);mesh(new THREE.DodecahedronGeometry(.4+r()*.6,0),st,x,heightAt(x,z)+.2,z,G,r(),r(),r());}bake(G);}
  spawnMini('lobogigante',LAIRS.lobo.x,LAIRS.lobo.z);spawnMini('golemgigante',LAIRS.golem.x,LAIRS.golem.z);
}
function updMiniBoss(e,dt){if(e.T.general){updGeneralExtra(e);if(e.hp>=e.maxHp)e.called2=false;}if(e.state!=='idle'&&e.state!=='home'&&e.state!=='stone'&&e.d<45&&P.alive)MINIBAR={e,t:.6};}
function updBigBar(dt){if(BOSS.active||FINAL.active)return;if(MINIBAR){MINIBAR.t-=dt;const e=MINIBAR.e;if(MINIBAR.t<=0||e.state==='dead'||e.state==='gone'){MINIBAR=null;bossBarShow(false);return;}
  bossBarShow(true);$('bossName').textContent=e.T.name.toUpperCase();$('bossFill').style.width=Math.max(0,e.hp/e.maxHp*100)+'%';$('bossShield').style.display=e.enr?'inline-block':'none';$('bossShield').textContent='🔥 ¡FURIOSO!';}}
function onMiniKill(e){const k=e.T.key,first=!STATS.mb[k];STATS.mb[k]=(STATS.mb[k]||0)+1;MINIBAR=null;if(!BOSS.active&&!FINAL.active)bossBarShow(false);hitstop=.2;CAMS(.8);
  ENEMIES.forEach(m=>{if(m.minion&&m.state!=='dead'&&m.state!=='gone'){m.state='dead';m.t=0;}});
  const gold=k==='troll'||k==='nessa'||k==='ignar'||k==='ent'?(first?900:350):(first?450:180);
  const loot=[['oro',gold],['mana',1],['pocion',k==='troll'?3:2],['esencia',k==='troll'?4:2],['cristal',k==='troll'?3:2]];
  loot.forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),700+i*220));lootOrbs(e.x,e.y+e.R.hc,e.z,26);
  for(let i=0;i<70;i++)emit(sparks,e.x,e.y+e.R.hc,e.z,rr(-5,5),rr(2,9),rr(-5,5),1.3,1,.8,.3,6,1);
  let txt=`¡<b>${e.T.name}</b> ha caído!<br><span style="color:#ffd27a">+${e.xp} XP · +${gold} de oro · maná, pociones y materiales</span>`;
  const rk={lobo:'piel',golem:'roca',troll:'colmillo',nessa:'corazon',ent:'corteza',ignar:'llama'}[k];if(rk&&giveRelic(rk)){const R=RELICS[rk];txt+=`<br><span style="color:#9fe8ff">🎁 RELIQUIA: <b>${R.ic} ${R.n}</b></span><br><small>${R.d}</small>`;}
  else if(rk){const extra=k==='troll'?'esencia':k==='golem'?'cristal':'pelaje';setTimeout(()=>addItem(extra,4),1900);}
  if(k==='troll'){const id=P.cls,W=WEAPONS[id][6];if(PROG[id].w<6){PROG[id].w=6;setTier(HEROES[id],6);refreshStats();setHeroHUD();txt+=`<br><span style="color:#ff9a3a">⭐ ARMA LEGENDARIA: <b>${W.ic} ${W.n}</b></span>`;toast('⭐ '+W.n,'g');}
    else{setTimeout(()=>addItem('oro',1500),2200);txt+='<br><span style="color:#ff9a3a">Ya tienes el arma legendaria: +1500 de oro</span>';}}
  setTimeout(()=>showMsg(txt,7),400);
}
function resetBigFoes(){
  MINIS.forEach(e=>{if(e.state!=='dead'&&e.state!=='gone'){e.hp=e.maxHp;e.enr=false;e.howls=0;e.state='idle';e.x=e.home.x;e.z=e.home.z;if(e.ring){e.ring.life=0;e.ring=null;}}});
  ENEMIES.forEach(m=>{if(m.minion&&m.state!=='gone'){m.state='gone';m.R.g.visible=false;m.respawn=1e9;}});MINIBAR=null;BIGQ.length=0;
  if(FINAL.active)resetFinal();if(!BOSS.active)bossBarShow(false);}

// ---------- tiendas de campaña de los buhoneros ----------
function buildTents(){
  TENTS.forEach((t,i)=>{const h=heightAt(t.x,t.z),G=new THREE.Group();G.position.set(t.x,h,t.z);G.rotation.y=Math.atan2(-t.x,-t.z);scene.add(G);
    const cloth=std(t.c,0,.95,{flatShading:true}),stripe=std('#e8d8b8',0,.9,{flatShading:true}),wood=std('#4a3020'),dk=std('#2a1a10');
    const tent=mesh(Cone(2.6,3,4),cloth,0,1.5,-1.2,G,0,PI/4,0);mesh(Cone(2.65,.5,4),stripe,0,.25,-1.2,G,0,PI/4,0);mesh(Cyl(.06,.06,3.8,6),wood,0,1.9,-1.2,G);
    const fl=mesh(new THREE.PlaneGeometry(.6,.35),std('#c03020',0,.9,{side:THREE.DoubleSide}),.3,3.6,-1.2,G,0,0,0,false);
    mesh(Box(2.2,.9,.8),wood,0,.45,.9,G);mesh(Box(2.4,.08,1),dk,0,.92,.9,G);
    for(let k=0;k<4;k++)mesh(Cyl(.08,.07,.22,8),std(['#c03030','#3060c0','#30a060','#e0a030'][k]),-.75+k*.5,1.07,.9,G);
    mesh(Box(.5,.4,.5),wood,1.6,.2,.4,G,0,.4,0);mesh(Cyl(.25,.3,.6,10),std('#b8a070'),-1.7,.3,.3,G);
    const sp=new THREE.Group();sp.position.set(1.9,0,1.6);G.add(sp);mesh(Cyl(.05,.05,1.8,6),dk,0,.9,0,sp);mesh(new THREE.PlaneGeometry(1.3,.48),new THREE.MeshLambertMaterial({map:signTex('TIENDA'),side:THREE.DoubleSide}),0,1.6,0,sp,0,.5,0,false);
    const lg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb050,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));lg.position.set(-1.2,1.8,1.2);lg.scale.set(1.6,1.6,1);G.add(lg);
    const rune=new THREE.Mesh(new THREE.RingGeometry(5.6,6,40).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0x7ad0ff,transparent:true,opacity:.28,blending:THREE.AdditiveBlending,depthWrite:false}));rune.position.y=.15;G.add(rune);
    bake(G);addCull(G,t.x,t.z,170);
    const fwx=Math.sin(G.rotation.y),fwz=Math.cos(G.rotation.y),ax=t.x-fwx*1.2,az=t.z-fwz*1.2;addCircle(ax,az,2);addCircle(t.x+fwx*.9,t.z+fwz*.9,1.1);
    const n=mkMerchantNPC(t.c,t.h,t.b);bake(n.g);const nx=t.x+fwx*.1,nz=t.z+fwz*.1;n.g.position.set(nx,heightAt(nx,nz),nz);n.g.rotation.y=G.rotation.y;scene.add(n.g);addCull(n.g,t.x,t.z,170);
    MERCHANTS.push({x:t.x+fwx*1.8,z:t.z+fwz*1.8,nx,nz,name:t.name,hello:t.hello,npc:n,tent:true});SAFE.push({x:t.x,z:t.z,r:6});});
}

// ---------- Malvor, el hechicero (jefe final en la mazmorra) ----------
const FINAL={e:null,active:false,dead:false,entered:false,waves:0,shield:false,hordeAlive:0,blasts:[],thr:[.75,.5,.25],potion:null,won:false};
function sanct(){const D=DUNGEONS.mazmorra,S=D.shapes[5];return {x:D.ox+S.x,z:D.oz+S.z,r:S.r};}
function buildFinal(){const S=sanct();const e=spawnEnemy('hechicero',S.x,S.z-20,16);e.maxHp=e.hp=ET.hechicero.hp*1.6;e.dmg=96;e.state='dormant';FINAL.e=e;}
function finalBar(){const e=FINAL.e;bossBarShow(true);$('bossName').textContent='MALVOR, EL HECHICERO SUPREMO';$('bossFill').style.width=Math.max(0,e.hp/e.maxHp*100)+'%';$('bossShield').style.display=FINAL.shield?'inline-block':'none';$('bossShield').textContent='🛡️ ESCUDO · Derrota a sus siervos ('+FINAL.hordeAlive+')';}
function startFinal(){const e=FINAL.e;FINAL.active=true;e.state='intro';e.t=3;CAMS(.7);finalBar();
  showMsg('<b style="color:#7aff9a">Malvor:</b> «Así que venciste a mi siervo Sylvaran…<br>Ahora conocerás el verdadero poder de la oscuridad.»',4.6);}
function resetFinal(){const e=FINAL.e,S=sanct();FINAL.active=false;FINAL.shield=false;FINAL.waves=0;FINAL.hordeAlive=0;FINAL.blasts.length=0;e.hp=e.maxHp;e.state='dormant';e.x=S.x;e.z=S.z-20;e.R.shieldM.visible=false;e.R.body.scale.setScalar(1);bossBarShow(false);
  ENEMIES.forEach(a=>{if(a.fin&&a.state!=='gone'){a.state='gone';a.R.g.visible=false;a.respawn=1e9;}});}
function finalHit(e,dmg,o){
  if(!FINAL.active){if(e.state==='dormant'&&P.alive&&!FINAL.dead)startFinal();return;}
  if(e.state==='dead'||e.state==='intro')return;
  if(FINAL.shield){dmgNum(e.x,e.y+e.R.hb,e.z,'🛡️ Escudo','miss');e.R.shieldM.material.opacity=.45;return;}
  e.hp-=dmg;e.flash=.12;dmgNum(e.x,e.y+e.R.hb*.8,e.z,dmg,o.crit?'big':'',o.col);finalBar();
  if(FINAL.waves<3&&e.hp/e.maxHp<FINAL.thr[FINAL.waves]&&e.state!=='summon'){e.state='summon';e.t=2;}
  if(e.hp<=0){e.hp=0;finalDefeated(e);}
}
function fblast(x,z,r,delay){FINAL.blasts.push({x,z,r,t:delay});showRing(x,z,r,delay);}
const FHORDES=[[['zombi',4],['esqueleto',2],['vampiro',1]],[['hombrelobo',2],['lobo',3],['gargola',2]],[['trollcueva',1],['vampiro',2],['liche',1],['hombrelobo',1]]];
function finalSummon(e){const S=sanct(),list=FHORDES[Math.min(FINAL.waves,2)];let n=0;
  for(const [type,c] of list)for(let i=0;i<c;i++){const a=RND()*TAU,r=rr(8,17),x=S.x+Math.cos(a)*r,z=S.z+Math.sin(a)*r;const m=spawnEnemy(type,x,z,19,{horde:true});m.fin=true;m.state='chase';m.home={x:S.x,z:S.z};n++;
    for(let k=0;k<26;k++)emit(big,x+rr(-.6,.6),rr(0,4),z+rr(-.6,.6),0,rr(1,3),0,.8,.2,.9,.4,0,0);}
  FINAL.hordeAlive=n;FINAL.shield=true;CAMS(.5);showMsg('¡Malvor invoca a sus siervos de la mazmorra!<br>Su escudo verde lo protege hasta que los derrotes.',3.4);}
function onFinalHordeKill(){if(!FINAL.active)return;FINAL.hordeAlive=Math.max(0,FINAL.hordeAlive-1);
  if(FINAL.hordeAlive===0){FINAL.shield=false;FINAL.waves++;const w=FINAL.waves;gainXP(400+w*200,P.pos.x,P.pos.y+2.5,P.pos.z);[['oro',150*w],['pocion',2],['esencia',w]].forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),300+i*200));
    showMsg(`¡Siervos derrotados! (${w}/3)<br><span style="color:#ffd27a">+${400+w*200} XP · +${150*w} de oro · pociones</span>`,3.2);P.mana=Math.min(P.stats.maxMana,P.mana+P.stats.maxMana*.5);saveSoon();}}
function finalCast(e,kind){const by=e.y+e.R.hc+.6,enr=e.hp<e.maxHp*.3;
  if(kind==='orbs'){const n=enr?7:5;for(let i=0;i<n;i++){const a=Math.atan2(P.pos.x-e.x,P.pos.z-e.z)+(i-(n-1)/2)*.24;const v=new THREE.Vector3(Math.sin(a)*10,1,Math.cos(a)*10);const p=spawnProj('orb',new THREE.Vector3(e.x,by,e.z),v,{owner:'enemy',dmg:e.dmg*.6,life:5,homing:1});p.m.material.color.set(0x50ff80);}}
  else if(kind==='rings'){fblast(P.pos.x,P.pos.z,3.2,1.2);for(let i=0;i<(enr?5:3);i++){const a=RND()*TAU,r=rr(3,8);fblast(P.pos.x+Math.cos(a)*r,P.pos.z+Math.sin(a)*r,3,1.2+i*.22);}}
  else if(kind==='skulls'){for(let i=0;i<(enr?9:6);i++){const a=i/(enr?9:6)*TAU+RND(),r=i===0?0:rr(2,9);fblast(P.pos.x+Math.cos(a)*r,P.pos.z+Math.sin(a)*r,2.2,.9+i*.18);}}
  else if(kind==='nova'){fblast(e.x,e.z,9,1.6);}}
function updFinal(e,dt){const R=e.R,S=sanct();
  R.rings.rotation.y+=dt*.5;R.orbGlow.scale.setScalar(1.5+Math.sin(time*4)*.2);R.cape.rotation.x=.15+Math.sin(time*1.7)*.08;
  if(R.shieldM.visible!==FINAL.shield)R.shieldM.visible=FINAL.shield;if(FINAL.shield){R.shieldM.material.opacity=lerp(R.shieldM.material.opacity,.16+Math.sin(time*4)*.05,dt*4);R.shieldM.rotation.y+=dt;}
  const face=()=>{e.fy=Math.atan2(P.pos.x-e.x,P.pos.z-e.z);};const enr=e.hp<e.maxHp*.3;
  let armR=-.25,armL=-.2;
  if(e.state==='dormant'){e.x=S.x;e.z=S.z-20;face();armR=-.6;if(!FINAL.dead&&P.alive&&mode==='play'&&Math.hypot(P.pos.x-S.x,P.pos.z-S.z)<S.r-6)startFinal();}
  else if(e.state==='intro'){const tx=S.x,tz=S.z-12;e.x=lerp(e.x,tx,dt*1.2);e.z=lerp(e.z,tz,dt*1.2);face();armR=-2.7;armL=-2.5;if(RND()<.6)emit(big,e.x+rr(-1,1),e.y+rr(0,3),e.z+rr(-1,1),0,1,0,.8,.2,.9,.4,0,0);if(e.t<=0){e.state='idle';e.cd=1.2;e.tp=7;}}
  else if(e.state==='idle'){face();e.tp-=dt;const a=time*.3,tx=S.x+Math.sin(a)*12,tz=S.z+Math.cos(a)*10;e.x=lerp(e.x,tx,dt*.8);e.z=lerp(e.z,tz,dt*.8);
    if(e.tp<=0){e.state='tp';e.t=.45;}
    else if(e.cd<=0){const r=RND();e.state=r<.35?'orbs':r<.6?'rings':r<.85?'skulls':(e.d<9?'nova':'orbs');e.t=e.state==='nova'?1:.75;if(e.state==='nova')finalCast(e,'nova');}}
  else if(['orbs','rings','skulls','nova'].includes(e.state)){face();armR=-2.4;armL=e.state==='nova'?-2.8:-1.4;if(RND()<.5){R.handGlow.getWorldPosition(_v1);emit(soft,_v1.x,_v1.y,_v1.z,rr(-.5,.5),rr(0,1),rr(-.5,.5),.4,.3,1,.4,0,1);}
    if(e.t<=0){if(e.state!=='nova')finalCast(e,e.state);e.state='idle';e.cd=(FINAL.shield?rr(2.6,3.4):rr(1.4,2.2))*(enr?.65:1);}}
  else if(e.state==='tp'){R.body.scale.setScalar(Math.max(.05,e.t/.45));if(e.t<=0){for(let i=0;i<24;i++)emit(soft,e.x,e.y+1.5,e.z,rr(-3,3),rr(0,3),rr(-3,3),.7,.2,1,.4,0,2);const a=RND()*TAU,r=rr(7,16);e.x=S.x+Math.cos(a)*r;e.z=S.z+Math.sin(a)*r;e.state='appear';e.t=.45;e.tp=rr(5,8)*(enr?.7:1);}}
  else if(e.state==='appear'){R.body.scale.setScalar(Math.max(.05,1-e.t/.45));face();if(e.t<=0){R.body.scale.setScalar(1);e.state='idle';}}
  else if(e.state==='summon'){face();armR=-2.9;armL=-2.9;if(RND()<.8)emit(big,e.x+rr(-1,1),e.y+rr(0,3.5),e.z+rr(-1,1),0,2,0,.8,.2,.9,.4,0,0);CAMS(.08);if(e.t<=0){finalSummon(e);e.state='idle';e.cd=2;}}
  else if(e.state==='dead'){e.t2=(e.t2||0)+dt;e.y+=dt*1.2;R.body.rotation.z+=dt*2;R.body.scale.setScalar(Math.max(.01,1-e.t2*.3));if(RND()<.9)emit(big,e.x+rr(-1,1),e.y+rr(0,3),e.z+rr(-1,1),rr(-2,2),rr(0,3),rr(-2,2),1,.2,.9,.4,0,1);
    if(e.t2>3.3){e.state='gone';R.g.visible=false;e.respawn=1e9;}R.g.position.set(e.x,e.y,e.z);return;}
  for(let i=FINAL.blasts.length-1;i>=0;i--){const b=FINAL.blasts[i];b.t-=dt;if(b.t<=0){FINAL.blasts.splice(i,1);const gy=heightAt(b.x,b.z);for(let k=0;k<30;k++){const a=RND()*TAU;emit(sparks,b.x,gy+.3,b.z,Math.cos(a)*rr(2,6),rr(3,8),Math.sin(a)*rr(2,6),.7,.3,1,.45,12,1);}for(let k=0;k<8;k++)emit(big,b.x,gy+.5,b.z,rr(-1,1),rr(0,2),rr(-1,1),.6,.15,.8,.3,0,2);
    if(Math.hypot(P.pos.x-b.x,P.pos.z-b.z)<b.r+.3)hurtPlayer(e.dmg*(b.r>6?.9:.75),b.x,b.z,{kb:9});CAMS(.25);}}
  R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,armR,dt*6);R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,armL,dt*6);
  e.yaw=angLerp(e.yaw,e.fy,1-Math.exp(-6*dt));e.y=heightAt(e.x,e.z)+(e.state==='dormant'?1.4:.8)+Math.sin(time*1.6)*.25;R.g.position.set(e.x,e.y,e.z);R.g.rotation.y=e.yaw;
  if(FINAL.active)finalBar();
}
function finalDefeated(e){e.state='dead';e.t2=0;FINAL.active=false;FINAL.dead=true;FINAL.shield=false;bossBarShow(false);hitstop=.35;CAMS(1);
  ENEMIES.forEach(a=>{if(a.fin&&a.state!=='gone'&&a.state!=='dead'){a.state='dead';a.t=0;}});
  gainXP(e.xp,e.x,e.y+3,e.z);[['oro',2500],['cristal',8],['esencia',8],['escama',3],['pocion',3]].forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),500+i*250));
  showMsg('<b style="color:#7aff9a">Malvor:</b> «¡No…! La oscuridad… jamás… desaparecerá…»',3.2);
  setTimeout(()=>{peaceWorld(true);dropFinalPotion();},2800);updObjectives();saveSoon();}
function dropFinalPotion(){const S=sanct();const g=new THREE.Group();g.position.set(S.x,1.2,S.z);scene.add(g);
  mesh(Sph(.32,16,12),new THREE.MeshStandardMaterial({color:col('#5affb0'),emissive:new THREE.Color(0x2aff80),emissiveIntensity:1,transparent:true,opacity:.85,roughness:.1}),0,0,0,g,0,0,0,false);mesh(Cyl(.1,.12,.3,10),std('#d8e8e0',0,.2),0,.38,0,g);mesh(Cyl(.12,.12,.08,10),std('#8a5a2a'),0,.56,0,g);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x7affc0,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(3,3,1);g.add(gl);
  const beam=new THREE.Mesh(Cyl(.6,.6,30,16,1),new THREE.MeshBasicMaterial({color:0x9affd0,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));beam.position.y=14;g.add(beam);
  FINAL.potion=g;showMsg('¡La <b style="color:#7affc0">Poción de La Paz</b> ha aparecido en el santuario! Recógela.',4);}
function updFinalPotion(dt){const g=FINAL.potion;if(!g||FINAL.won)return;g.rotation.y+=dt;g.position.y=1.2+Math.sin(time*2)*.2;if(RND()<.4)emit(sparks,g.position.x+rr(-.5,.5),g.position.y,g.position.z+rr(-.5,.5),0,2,0,1,.5,1,.7,0,0);
  if(Math.hypot(P.pos.x-g.position.x,P.pos.z-g.position.z)<1.8&&P.alive){FINAL.won=true;scene.remove(g);for(let i=0;i<80;i++)emit(sparks,P.pos.x,P.pos.y+1.5,P.pos.z,rr(-4,4),rr(0,6),rr(-4,4),1.5,.5,1,.7,2,1);showVictory();}}

// ---------- monstruos de la cueva y la mazmorra ----------
function dspot(D,si,rad){const s=D.shapes[si];for(let i=0;i<80;i++){const a=R1()*TAU,d=Math.sqrt(R1())*(rad||s.r-3),x=D.ox+s.x+Math.cos(a)*d,z=D.oz+s.z+Math.sin(a)*d;if(dunMask(D,x-D.ox,z-D.oz)>2.5)return [x,z];}return [D.ox+s.x,D.oz+s.z];}
function spawnDungeon(){
  const C=DUNGEONS.cueva,M=DUNGEONS.mazmorra;
  const put=(D,si,type,n,lvl,o)=>{for(let i=0;i<n;i++){const [x,z]=dspot(D,si);spawnEnemy(type,x,z,lvl,o||{});}};
  put(C,1,'esqueleto',3,10);put(C,1,'lobo',3,10);put(C,0,'espectro',1,10);
  spawnMini('trollgigante',C.ox+C.shapes[2].x,C.oz+C.shapes[2].z-4);
  put(M,1,'zombi',6,18);put(M,1,'esqueleto',3,18);put(M,1,'liche',1,19);put(M,1,'vampiro',1,18);
  put(M,2,'hombrelobo',3,19);put(M,2,'lobo',3,18);put(M,2,'vampiro',2,19);
  put(M,3,'trollcueva',2,19);put(M,3,'zombi',3,18);put(M,3,'gargola',3,19);put(M,3,'liche',1,19);
  put(M,4,'dragon',2,20);put(M,4,'esqueleto',2,19);put(M,4,'vampiro',1,20);put(M,4,'gargola',2,20);
}
function dungeonChests(){const C=DUNGEONS.cueva,M=DUNGEONS.mazmorra;const r=rng(4242);for(const [D,si] of[[C,1],[C,2],[M,1],[M,2],[M,3],[M,4],[M,4]]){const s=D.shapes[si];let x=D.ox+s.x,z=D.oz+s.z;for(let i=0;i<60;i++){const a=r()*TAU,d=s.r*(.5+r()*.4),xx=D.ox+s.x+Math.cos(a)*d,zz=D.oz+s.z+Math.sin(a)*d;if(dunMask(D,xx-D.ox,zz-D.oz)>2.5){x=xx;z=zz;break;}}CHESTS.push({x,z,y:dunHeight(x,z),rich:true,dun:true});}}
function applyWorldFlags(){
  if(FINAL.dead){const e=FINAL.e;if(e){e.state='gone';e.R.g.visible=false;e.respawn=1e9;}peaceWorld(false);}
  if(STAIRS.seal)STAIRS.seal.visible=!(INV.llave>0||FINAL.entered);
  if(BOSS.dead&&!(INV.llave>0)&&!FINAL.entered&&!BOSS.key)dropKey();
}
function updFoes(dt){updBigQ(dt);updBigBar(dt);updFinalPotion(dt);if(STAIRS.seal){const open=INV.llave>0||FINAL.entered;STAIRS.seal.visible=!open;if(!open)STAIRS.seal.material.opacity=.4+Math.sin(time*3)*.15;}}
