// =====================================================================
//  MONSTRUOS Y ANIMALES
// =====================================================================
const ITEMS={madera:['Madera','🪵'],cuero:['Cuero','🟫'],colmillo:['Colmillo','🦷'],carne:['Carne','🍖'],hierro:['Hierro','⛓️'],oro:['Oro','🪙'],hueso:['Hueso','🦴'],cristal:['Cristal','💎'],esencia:['Esencia oscura','🔮'],piedra:['Piedra','🪨'],pocion:['Poción de vida','🧪'],escama:['Escama de dragón','🐉'],pelaje:['Pelaje de licántropo','🐺'],cuchillos:['Cuchillo arrojadizo','🗡️'],bomba:['Bomba','💣'],llave:['Llave de la mazmorra','🗝️'],pergamino:['Pergamino de regreso','📜'],perla:['Perla del río','🦪'],flechas:['Flechas','🏹'],mana:['Orbe de maná','💧']};
const eM=(hex,extra)=>std(hex,0,.9,extra);
function grp(){return new THREE.Group();}

function mkLobo(){const g=grp(),fur=eM('#3d3c44'),dark=eM('#24232a'),eye=basic(0xff3020);
  const body=grp();body.position.y=.78;g.add(body);
  mesh(Cyl(.3,.25,1.05,9),fur,0,0,0,body,PI/2,0,0);mesh(Sph(.34,10,8),fur,0,.03,.38,body).scale.set(1,1,1.1);mesh(Box(.12,.18,.9),dark,0,.27,0,body);
  const head=grp();head.position.set(0,.18,.72);body.add(head);
  mesh(Box(.3,.28,.36),fur,0,0,0,head);mesh(Box(.17,.15,.32),dark,0,-.05,.3,head);mesh(Box(.07,.06,.06),basic(0x111111),0,0,.47,head,0,0,0,false);
  mesh(Cone(.06,.17,4),dark,-.1,.2,-.05,head);mesh(Cone(.06,.17,4),dark,.1,.2,-.05,head);
  mesh(Sph(.035,6,4),eye,-.08,.06,.18,head,0,0,0,false);mesh(Sph(.035,6,4),eye,.08,.06,.18,head,0,0,0,false);
  const tail=grp();tail.position.set(0,.12,-.52);tail.rotation.x=.6;body.add(tail);mesh(Cone(.08,.6,6),fur,0,0,-.28,tail,-PI/2,0,0);
  const legs=[];for(const [x,z] of[[-.15,.42],[.15,.42],[-.15,-.38],[.15,-.38]]){const l=grp();l.position.set(x,-.05,z);body.add(l);mesh(Cyl(.065,.05,.72,6),fur,0,-.36,0,l);legs.push(l);}
  return {g,body,head,tail,legs,mats:[fur,dark],hc:.8,hb:1.7,r:.7};}
function mkDuende(){const g=grp(),skin=eM('#5a8a3a'),rag=eM('#4a2058'),lea=eM('#3a2a1a'),met=std('#8a8a90',.6,.4);
  const hips=grp();hips.position.y=.55;g.add(hips);
  mesh(Cyl(.17,.25,.48,8),rag,0,.25,0,hips);mesh(Cyl(.2,.2,.06,8),lea,0,.05,0,hips);
  const head=grp();head.position.y=.68;hips.add(head);
  mesh(Sph(.2,12,10),skin,0,0,0,head).scale.set(1,.9,1);mesh(Cone(.05,.34,5),skin,-.24,.04,0,head,0,0,1.25);mesh(Cone(.05,.34,5),skin,.24,.04,0,head,0,0,-1.25);
  mesh(Cone(.045,.15,5),skin,0,-.02,.23,head,PI/2,0,0);mesh(Sph(.03,6,4),basic(0xffe040),-.07,.05,.17,head,0,0,0,false);mesh(Sph(.03,6,4),basic(0xffe040),.07,.05,.17,head,0,0,0,false);
  mesh(new THREE.SphereGeometry(.21,10,6,0,TAU,0,PI*.45),met,0,.03,0,head);
  const arm=(s)=>{const a=grp();a.position.set(s*.2,.42,0);hips.add(a);mesh(Cyl(.05,.045,.42,6),skin,0,-.21,0,a);return a;};
  const RA=arm(-1),LA=arm(1);const sp=grp();sp.position.y=-.42;RA.add(sp);mesh(Cyl(.022,.022,1.6,5),lea,0,0,.3,sp,PI/2,0,0);mesh(Cone(.055,.2,5),met,0,0,1.18,sp,PI/2,0,0);
  const leg=(s)=>{const l=grp();l.position.set(s*.09,0,0);hips.add(l);mesh(Cyl(.06,.05,.5,6),skin,0,-.25,0,l);mesh(Box(.1,.06,.18),lea,0,-.52,.04,l);return l;};
  return {g,hips,head,RA,LA,LL:leg(1),RL:leg(-1),mats:[skin,rag],hc:.8,hb:1.7,r:.5};}
function mkEsq(){const g=grp(),bone=eM('#d8d2c0'),dk=basic(0x111111),gl=basic(0xc070ff);
  const hips=grp();hips.position.y=.95;g.add(hips);
  mesh(Box(.3,.12,.15),bone,0,0,0,hips);mesh(Cyl(.035,.035,.55,5),bone,0,.3,0,hips);
  for(let i=0;i<4;i++)mesh(Box(.34-i*.04,.03,.2),bone,0,.24+i*.09,.02,hips);mesh(Box(.44,.05,.1),bone,0,.6,0,hips);
  const head=grp();head.position.y=.78;hips.add(head);
  mesh(Sph(.15,10,8),bone,0,0,0,head).scale.set(1,1.05,1.1);mesh(Box(.16,.06,.12),bone,0,-.12,.05,head);
  mesh(Sph(.042,6,4),dk,-.055,.02,.12,head,0,0,0,false);mesh(Sph(.042,6,4),dk,.055,.02,.12,head,0,0,0,false);
  mesh(Sph(.018,4,4),gl,-.055,.02,.155,head,0,0,0,false);mesh(Sph(.018,4,4),gl,.055,.02,.155,head,0,0,0,false);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.22,.58,0);hips.add(a);mesh(Cyl(.03,.025,.6,5),bone,0,-.3,0,a);const w=grp();w.position.y=-.6;a.add(w);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const bg=new THREE.TorusGeometry(.45,.016,4,14,PI*.8);bg.rotateZ(PI*1.1);bg.rotateY(PI/2);bg.translate(0,.45,0);mesh(bg,eM('#3a2a20'),0,0,0,LA.w);
  const leg=(s)=>{const l=grp();l.position.set(s*.1,-.04,0);hips.add(l);mesh(Cyl(.035,.03,.9,5),bone,0,-.45,0,l);mesh(Box(.08,.04,.16),bone,0,-.92,.04,l);return l;};
  return {g,hips,head,RA,LA,LL:leg(1),RL:leg(-1),mats:[bone],hc:1.15,hb:2.25,r:.45};}
function mkEsp(){const g=grp(),cl=eM('#2a1a3a',{transparent:true,opacity:.9,emissive:col('#3a1060'),emissiveIntensity:.5});
  const body=grp();g.add(body);
  mesh(Cone(.56,1.5,12),cl,0,.85,0,body);mesh(Sph(.28,12,10),cl,0,1.6,-.02,body);mesh(Sph(.21,10,8),basic(0x050208),0,1.56,.1,body,0,0,0,false);
  const em=basic(0xc080ff);mesh(Sph(.04,6,4),em,-.075,1.6,.28,body,0,0,0,false);mesh(Sph(.04,6,4),em,.075,1.6,.28,body,0,0,0,false);
  const arm=(s)=>{const a=grp();a.position.set(s*.34,1.25,.05);body.add(a);mesh(Cone(.08,.62,6),cl,0,-.28,0,a,PI,0,0);const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa050ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));h.position.y=-.6;h.scale.set(.5,.5,1);a.add(h);return a;};
  return {g,body,armL:arm(1),armR:arm(-1),mats:[cl],hc:1.2,hb:2.3,r:.6,float:.6};}
function mkGolem(){const g=grp(),st=eM('#6a6560',{flatShading:true}),moss=eM('#4a5a32',{flatShading:true}),gl=basic(0xff8a30);
  const body=grp();body.position.y=1.7;g.add(body);
  mesh(new THREE.DodecahedronGeometry(1,0),st,0,0,0,body).scale.set(1.1,1,.85);mesh(new THREE.DodecahedronGeometry(.55,0),moss,-.2,.6,-.35,body);
  mesh(Box(.5,.06,.02),gl,0,.1,.83,body,0,0,.3,false);mesh(Box(.3,.05,.02),gl,.15,-.2,.82,body,0,0,-.5,false);
  const head=grp();head.position.set(0,1.05,.15);body.add(head);mesh(Box(.62,.5,.56),st,0,0,0,head);mesh(Box(.42,.07,.02),gl,0,.04,.29,head,0,0,0,false);
  mesh(new THREE.DodecahedronGeometry(.48,0),st,-1.05,.45,0,body);mesh(new THREE.DodecahedronGeometry(.48,0),st,1.05,.45,0,body);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*1.15,.35,0);body.add(a);mesh(new THREE.DodecahedronGeometry(.38,0),st,0,-.45,0,a).scale.set(1,1.4,1);mesh(new THREE.DodecahedronGeometry(.48,0),moss,0,-1.15,0,a);return a;};
  const leg=(s)=>{const l=grp();l.position.set(s*.5,-.8,0);body.add(l);mesh(Cyl(.32,.38,.92,7),st,0,-.45,0,l);return l;};
  return {g,body,head,LA:arm(1),RA:arm(-1),LL:leg(1),RL:leg(-1),mats:[st,moss],hc:1.8,hb:3.7,r:1.35};}
function mkJabali(){const g=grp(),fur=eM('#4a3424'),dk=eM('#2a1c12'),tusk=std('#efe6cc',0,.5);
  const body=grp();body.position.y=.62;g.add(body);
  mesh(Sph(.45,12,10),fur,0,0,0,body).scale.set(.9,.85,1.4);mesh(Box(.12,.22,.9),dk,0,.36,0,body);
  const head=grp();head.position.set(0,.05,.62);body.add(head);
  mesh(Box(.34,.32,.38),fur,0,0,0,head);mesh(Cyl(.1,.12,.2,8),dk,0,-.05,.27,head,PI/2,0,0);
  mesh(Cone(.03,.16,5),tusk,-.11,-.04,.32,head,-.6,0,0);mesh(Cone(.03,.16,5),tusk,.11,-.04,.32,head,-.6,0,0);
  mesh(Sph(.025,6,4),basic(0x111111),-.1,.07,.19,head,0,0,0,false);mesh(Sph(.025,6,4),basic(0x111111),.1,.07,.19,head,0,0,0,false);
  mesh(Cone(.06,.14,4),dk,-.12,.19,-.06,head);mesh(Cone(.06,.14,4),dk,.12,.19,-.06,head);
  const legs=[];for(const [x,z] of[[-.18,.35],[.18,.35],[-.18,-.35],[.18,-.35]]){const l=grp();l.position.set(x,-.2,z);body.add(l);mesh(Cyl(.065,.05,.44,6),dk,0,-.21,0,l);legs.push(l);}
  return {g,body,head,legs,mats:[fur,dk],hc:.6,hb:1.5,r:.7};}
function mkCiervo(){const g=grp(),fur=eM('#9a6a3a'),lt=eM('#e8d8c0'),ant=std('#d8c8a0',0,.7);
  const body=grp();body.position.y=1.05;g.add(body);
  mesh(Cyl(.22,.2,.9,8),fur,0,0,0,body,PI/2,0,0);mesh(Sph(.24,10,8),fur,0,.02,.35,body);mesh(Sph(.08,6,4),lt,0,.1,-.48,body);
  const neck=grp();neck.position.set(0,.12,.42);neck.rotation.x=-.55;body.add(neck);mesh(Cyl(.08,.12,.55,7),fur,0,.27,0,neck);
  const head=grp();head.position.y=.55;head.rotation.x=.55;neck.add(head);mesh(Box(.16,.18,.34),fur,0,0,.08,head);mesh(Box(.1,.08,.08),basic(0x1a1210),0,-.03,.26,head,0,0,0,false);
  mesh(Cone(.05,.16,4),fur,-.1,.12,-.02,head,0,0,.9);mesh(Cone(.05,.16,4),fur,.1,.12,-.02,head,0,0,-.9);
  for(const s of[-1,1]){mesh(Cyl(.015,.022,.42,4),ant,s*.07,.28,-.02,head,0,0,-s*.35);mesh(Cyl(.012,.016,.2,4),ant,s*.15,.38,.06,head,.6,0,-s*.2);mesh(Cyl(.012,.016,.18,4),ant,s*.12,.48,-.04,head,-.5,0,-s*.6);}
  const legs=[];for(const [x,z] of[[-.12,.33],[.12,.33],[-.12,-.33],[.12,-.33]]){const l=grp();l.position.set(x,-.05,z);body.add(l);mesh(Cyl(.045,.03,1,5),fur,0,-.5,0,l);legs.push(l);}
  return {g,body,neck,head,legs,mats:[fur],hc:1.05,hb:2.3,r:.6};}

const VILL_COLS=['#7a3a2a','#3a5a7a','#6a6a3a','#5a3a5a','#8a6a3a','#3a6a4a'];
const VARIANTS={antorcha:{n:'con antorcha',reach:2.5,wind:.55,dmgM:.85,burn:true,over:true},lanza:{n:'con lanza',reach:3.3,wind:.6,dmgM:1},rastrillo:{n:'con rastrillo',reach:2.9,wind:.65,dmgM:1,wide:true},hacha:{n:'con hacha',reach:2.6,wind:.85,dmgM:1.45,over:true}};
function mkAldeano(v){v=v||'antorcha';const g=grp(),r=Math.random;const tun=eM(VILL_COLS[(r()*6)|0]),pants=eM('#4a3a2a'),skin=eM(['#e0b090','#c08a68','#8a5a3a'][(r()*3)|0]),hairC=eM(['#3a2a1a','#6a4a2a','#a8a090','#1a1410'][(r()*4)|0]),lea=eM('#3a2a1a'),met=std('#8a8a90',.6,.4),wood=eM('#6a4426');
  const hips=grp();hips.position.y=.9;g.add(hips);
  mesh(Cyl(.21,.25,.4,10),tun,0,-.05,0,hips);mesh(Box(.4,.52,.24),tun,0,.32,0,hips);mesh(Box(.42,.06,.26),lea,0,.1,0,hips);mesh(Box(.3,.3,.02),eM('#d8c8a8'),0,.25,.125,hips);
  const head=grp();head.position.y=.74;hips.add(head);
  mesh(Cyl(.06,.07,.1,8),skin,0,-.1,0,head);mesh(Sph(.14,14,12),skin,0,0,0,head);mesh(Sph(.03,8,6),skin,0,-.01,.14,head);
  if(r()<.55)mesh(new THREE.SphereGeometry(.15,12,8,0,TAU,0,PI*.5),hairC,0,.02,-.01,head);else{mesh(Cyl(.21,.21,.03,12),lea,0,.1,0,head);mesh(Cyl(.1,.13,.13,10),lea,0,.17,0,head);}
  const ey=basic(0xd080ff);ey.userData.keep=true;mesh(Sph(.026,6,4),ey,-.05,.03,.12,head,0,0,0,false);mesh(Sph(.026,6,4),ey,.05,.03,.12,head,0,0,0,false);mesh(Box(.06,.01,.01),basic(0x3a2020),0,-.06,.135,head,0,0,0,false);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.25,.52,0);hips.add(a);mesh(Cyl(.06,.055,.3,8),tun,0,-.15,0,a);mesh(Cyl(.045,.045,.28,8),skin,0,-.43,0,a);const w=grp();w.position.y=-.58;a.add(w);mesh(Box(.07,.09,.07),skin,0,0,0,w);return {a,w};};
  const RA=arm(-1),LA=arm(1);const wp=grp();RA.w.add(wp);let flame=null;
  if(v==='antorcha'){mesh(Cyl(.03,.035,.8,6),wood,0,0,.3,wp,PI/2,0,0);mesh(Cyl(.055,.06,.14,8),eM('#3a2a1a'),0,0,.7,wp,PI/2,0,0);flame=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));flame.position.z=.82;flame.scale.set(.7,.9,1);wp.add(flame);}
  else if(v==='lanza'){mesh(Cyl(.025,.025,1.9,6),wood,0,0,.6,wp,PI/2,0,0);mesh(Cone(.06,.25,6),met,0,0,1.65,wp,PI/2,0,0);}
  else if(v==='rastrillo'){mesh(Cyl(.025,.025,1.6,6),wood,0,0,.5,wp,PI/2,0,0);mesh(Box(.36,.035,.035),met,0,0,1.3,wp);for(const x of[-.15,0,.15])mesh(Cyl(.012,.008,.3,4),met,x,0,1.45,wp,PI/2,0,0);}
  else{mesh(Cyl(.03,.035,1,6),wood,0,0,.35,wp,PI/2,0,0);mesh(new THREE.CylinderGeometry(.22,.22,.03,12,1,false,0,PI),met,.02,0,.78,wp,0,0,0);}
  const aura=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x8a30ff,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));aura.position.y=1.2;aura.scale.set(1.6,2.2,1);g.add(aura);
  const leg=(s)=>{const l=grp();l.position.set(s*.1,-.2,0);hips.add(l);mesh(Cyl(.07,.06,.6,8),pants,0,-.3,0,l);mesh(Box(.1,.07,.2),lea,0,-.63,.04,l);return l;};
  return {g,hips,head,RA,LA,LL:leg(1),RL:leg(-1),wp,flame,aura,eyes:ey,mats:[tun,skin],hc:1.1,hb:2.1,r:.5,variant:v};}
const ET={
  lobo:{name:'Lobo Sombrío',build:mkLobo,hp:38,dmg:8,speed:6.4,xp:14,aggro:17,atkR:6.5,zone:'Colinas y Bosque Maldito',beh:'Caza en manada, te rodea y salta a morder.',tip:'Cuando se agacha va a saltar: ¡esquiva en ese momento!',drops:[['cuero',1,2,.8],['colmillo',1,1,.55],['carne',1,1,.35]]},
  duende:{name:'Esbirro de Malvor',build:mkDuende,hp:50,dmg:10,speed:4.3,xp:18,aggro:15,atkR:2.4,zone:'Campamentos de esbirros y el camino',beh:'Soldados con lanza que protegen sus campamentos.',tip:'Cuando echa la lanza hacia atrás, retrocede y luego contraataca.',drops:[['hierro',1,2,.7],['oro',3,9,.9],['pocion',1,1,.15]]},
  esqueleto:{name:'Esqueleto Arquero',build:mkEsq,hp:42,dmg:11,speed:3.6,xp:22,aggro:24,ranged:true,zone:'Bosque Maldito y Castillo',beh:'Dispara desde lejos y retrocede si te acercas.',tip:'Muévete de lado mientras tensa el arco o esquiva la flecha.',drops:[['hueso',1,3,.9],['flechas',4,8,.75],['oro',2,6,.5]]},
  espectro:{name:'Espectro',build:mkEsp,hp:55,dmg:13,speed:3,xp:30,aggro:22,zone:'Bosque Maldito',beh:'Se teletransporta y lanza orbes que te persiguen.',tip:'Los orbes son lentos: aléjate o esquívalos en el último momento.',drops:[['esencia',1,2,.85],['mana',1,1,.5]]},
  golem:{name:'Gólem de Piedra',build:mkGolem,hp:230,dmg:26,speed:2.3,xp:85,aggro:18,poise:true,zone:'Alrededor del castillo y en el camino',beh:'Golpea el suelo con fuerza y lanza rocas desde lejos.',tip:'Cuando aparezca el círculo rojo en el suelo, ¡sal de él!',drops:[['cristal',1,2,.9],['piedra',2,4,1],['pocion',1,1,.4]]},
  jabali:{name:'Jabalí Salvaje',build:mkJabali,hp:46,dmg:12,speed:7,xp:12,aggro:0,animal:true,zone:'Colinas',beh:'Pacífico… hasta que lo atacas. Entonces embiste con todo.',tip:'Cuando escarba el suelo va a embestir: esquiva de lado.',drops:[['carne',1,2,.9],['cuero',1,2,.7]]},
  aldeano:{name:'Aldeano hechizado',build:mkAldeano,hp:70,dmg:14,speed:4.4,xp:40,aggro:19,atkR:2.6,zone:'Ciudadela de Malvor',beh:'Pueblerinos controlados por la magia de Malvor. Atacan con antorchas, lanzas, rastrillos y hachas. Al vencerlos quedan liberados.',tip:'Las antorchas te queman; las hachas pegan muy fuerte. Una buena armadura los hace mucho menos peligrosos.',drops:[['oro',6,16,1],['pocion',1,1,.18],['hierro',1,2,.35],['madera',1,2,.35]]},
  ciervo:{name:'Ciervo',build:mkCiervo,hp:28,dmg:0,speed:8.5,xp:8,aggro:0,animal:true,flee:true,zone:'Colinas y costa',beh:'Huye en cuanto te acercas.',tip:'La Arquera puede cazarlo desde lejos.',drops:[['carne',1,2,.9],['cuero',1,1,.6]]}
};
const ET_IDS=['lobo','duende','esqueleto','espectro','golem','aldeano','jabali','ciervo'];
const ENEMIES=[];
function lvlAt(x,z){if(x>DUN_X||x<-DUN_X)return x>0?19:12;const dc=Math.hypot(x-CASTLE.x,z-CASTLE.z);if(insideWalls(x,z,-2))return 10+Math.floor(R1()*2.6);if(dc<150)return 8+Math.floor(R1()*2.6);if(cursedW(x,z)>.3)return 6+Math.floor(R1()*3.4);const t=clamp((CAMP.z-z)/(CAMP.z-(CASTLE.z+150)),0,1);return clamp(1+Math.round(t*6.5+(R1()-.4)*1.5),1,8);}
// une las piezas fijas de cada grupo en una sola malla (muchas menos llamadas de dibujo)
function bake(root){root.traverse(o=>{if(o.isMesh&&o.material&&o.material.vertexColors&&!o.geometry.attributes.color)vcol(o.geometry,1);});
  const groups=[];root.traverse(o=>{if(o.children&&o.children.length)groups.push(o);});
  const made=[];
  for(const gp of groups){const ms=gp.children.filter(c=>c.isMesh&&!c.children.length&&c.material&&c.material.isMeshStandardMaterial&&!c.material.transparent&&!c.material.map&&c.material.side!==THREE.DoubleSide&&c.material.emissive.getHex()===0&&!c.userData.keep);
    if(ms.length<2)continue;const keys=new Map();
    for(const c of ms){const k=(c.material.flatShading?1:0)+'_'+(c.material.metalness>.4?1:0)+'_'+(c.material.roughness<.33?0:1);if(!keys.has(k))keys.set(k,[]);keys.get(k).push(c);}
    keys.forEach(sel=>{if(sel.length<2)return;const m0=sel[0].material;
      const parts=sel.map(c=>{c.updateMatrix();const g0=c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone();if(g0.attributes.color&&c.material.vertexColors){const a=g0.attributes.color.array,cc=c.material.color;for(let i=0;i<a.length;i+=3){a[i]*=cc.r;a[i+1]*=cc.g;a[i+2]*=cc.b;}g0.applyMatrix4(c.matrix);if(g0.attributes.uv)g0.deleteAttribute('uv');return g0;}return part(g0,c.material.color.clone(),c.matrix);});
      const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:m0.roughness,metalness:m0.metalness,flatShading:m0.flatShading});
      const m=new THREE.Mesh(merge(parts),mat);m.castShadow=true;m.receiveShadow=true;sel.forEach(c=>gp.remove(c));gp.add(m);});}
  for(const gp of groups){const bs=gp.children.filter(c=>c.isMesh&&!c.children.length&&c.material&&c.material.isMeshBasicMaterial&&!c.material.transparent&&!c.material.map&&!c.material.userData.keep);
    if(bs.length<2)continue;const parts=bs.map(c=>{c.updateMatrix();return part(c.geometry.index?c.geometry.toNonIndexed():c.geometry.clone(),c.material.color.clone(),c.matrix);});
    const m=new THREE.Mesh(merge(parts),new THREE.MeshBasicMaterial({vertexColors:true}));bs.forEach(c=>gp.remove(c));gp.add(m);}
  root.traverse(o=>{if(o.isMesh&&o.castShadow){if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.radius<.2)o.castShadow=false;}});
  const mats=new Set();root.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial)mats.add(o.material);});return [...mats];
}
function spawnEnemy(type,x,z,lvl,o={}){
  const T=ET[type],Rg=T.build(o.variant);decorateEnemy(type,Rg);detailEnemy(type,Rg);articulate(type,Rg);
  Rg.mats=bake(Rg.g);upgradeLook(type,Rg);scene.add(Rg.g);
  const e={type,T,R:Rg,lvl:lvl||lvlAt(x,z),home:{x,z},x,z,y:heightAt(x,z),yaw:R1()*TAU,fy:0,vx:0,vz:0,kvx:0,kvz:0,vy:0,ay:0,state:'idle',t:rr(0,3),cd:rr(.5,2),rockCd:rr(2,5),tp:rr(3,6),flash:0,barT:0,phase:R1()*10,d:999,burn:0,angry:false,elite:!!o.elite,horde:!!o.horde,name:T.name};
  e.fy=e.yaw;e.maxHp=Math.round(T.hp*(1+.25*(e.lvl-1)));e.dmg=T.dmg*(1+.16*(e.lvl-1));e.xp=Math.round(T.xp*(1+.35*(e.lvl-1)));
  if(type==='aldeano'){const V=VARIANTS[Rg.variant];e.V=V;e.dmg*=V.dmgM;}
  if(e.elite){e.maxHp=Math.round(e.maxHp*2.2);e.dmg*=1.35;e.xp=Math.round(e.xp*2.5);e.name='Élite · '+T.name;const k=1.25;Rg.g.scale.setScalar(k);Rg.hc*=k;Rg.hb*=k;Rg.r*=k;
    Rg.mats.forEach(m=>{m.emissive=new THREE.Color(0x2a0840);});const au=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa040ff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));au.position.y=.2;au.scale.set(3,1.2,1);Rg.g.add(au);}
  e.hp=e.maxHp;Rg.g.userData.s0=Rg.g.scale.x;
  Rg.mats.forEach(m=>{m.userData.e0=m.emissive.clone();});
  e.lvl0=e.lvl;e.lvlOff=R1()<.3?1:R1()<.4?-1:0;if(lvOn)relevel(e,true);
  Rg.g.position.set(x,e.y,z);ENEMIES.push(e);return e;
}
function findSpot(cx,cz,r,cond){for(let i=0;i<150;i++){const a=R1()*TAU,d=Math.sqrt(R1())*r,x=cx+Math.cos(a)*d,z=cz+Math.sin(a)*d,h=heightAt(x,z);if(h<1.2||h>34)continue;if(Math.hypot(x-CAMP.x,z-CAMP.z)<34)continue;if(cond&&!cond(x,z))continue;if(!insideWalls(x,z,-4)&&Math.hypot(x-CASTLE.x,z-CASTLE.z)<CW*1.45&&!(cond&&cond.allowWall))continue;return [x,z];}return null;}
function randColinas(){for(let i=0;i<400;i++){const a=R1()*TAU,r=40+R1()*(R*.85-40),x=Math.cos(a)*r,z=Math.sin(a)*r;if(cursedW(x,z)>.1||Math.hypot(x-CASTLE.x,z-CASTLE.z)<160||Math.hypot(x-CAMP.x,z-CAMP.z)<45||heightAt(x,z)<1.5)continue;return [x,z];}return [80,0];}
function freeCitadel(x,z){if(!insideWalls(x,z,4))return false;for(const b of BOXES)if(x>b.minx-1&&x<b.maxx+1&&z>b.minz-1&&z<b.maxz+1)return false;if(Math.hypot(x-CMARKET.x,z-CMARKET.z)<8)return false;return z>CASTLE.z-10;}
function spawnAll(){
  for(let k=0;k<16;k++){const [cx,cz]=randColinas(),n=2+(R1()<.5?1:0),lv=lvlAt(cx,cz);for(let i=0;i<n;i++){const s=findSpot(cx,cz,6);if(s)spawnEnemy('lobo',s[0],s[1],lv);}}
  const inCursed=(x,z)=>cursedW(x,z)>.45;
  for(let k=0;k<5;k++){const s0=findSpot(CURSED.x,CURSED.z,85,inCursed);if(!s0)continue;for(let i=0;i<3;i++){const s=findSpot(s0[0],s0[1],6);if(s)spawnEnemy('lobo',s[0],s[1],0,{elite:R1()<.2});}}
  for(let i=0;i<24;i++){const s=findSpot(CURSED.x,CURSED.z,90,inCursed);if(s)spawnEnemy('esqueleto',s[0],s[1],0,{elite:R1()<.25});}
  for(let i=0;i<15;i++){const s=findSpot(CURSED.x,CURSED.z,85,inCursed);if(s)spawnEnemy('espectro',s[0],s[1],0,{elite:R1()<.25});}
  GOB_CAMPS.forEach(g=>{for(let i=0;i<4;i++){const s=findSpot(g.x,g.z,8,(x,z)=>Math.hypot(x-g.x,z-g.z)>2.5);if(s)spawnEnemy('duende',s[0],s[1]);}});
  for(let k=0;k<6;k++){const z=lerp(170,-90,k/5),x=pathX(z)+rr2(-8,8);for(let i=0;i<2;i++){const s=findSpot(x,z,5);if(s)spawnEnemy('duende',s[0],s[1]);}}
  for(let i=0;i<3;i++){const s=findSpot(RUINS.x,RUINS.z,24,(x,z)=>Math.hypot(x-RUINS.x,z-RUINS.z)>5);if(s)spawnEnemy('golem',s[0],s[1]);}
  for(let i=0;i<4;i++){const s=findSpot(RUINS.x,RUINS.z,20);if(s)spawnEnemy('esqueleto',s[0],s[1]);}
  for(const z of[40,-60]){const x=pathX(z)+5;spawnEnemy('golem',x,z,0).guard=true;}
  for(let i=0;i<7;i++){const s=findSpot(CASTLE.x,CASTLE.z+110,45,(x,z)=>{const d=Math.hypot(x-CASTLE.x,z-CASTLE.z);return d>95&&d<150;});if(s)spawnEnemy('esqueleto',s[0],s[1]);}
  for(let i=0;i<5;i++){const s=findSpot(CASTLE.x,CASTLE.z+105,45,(x,z)=>{const d=Math.hypot(x-CASTLE.x,z-CASTLE.z);return d>92&&d<145&&z>CASTLE.z+50;});if(s)spawnEnemy('golem',s[0],s[1]);}
  const vs=Object.keys(VARIANTS);let n=0;for(let i=0;i<600&&n<30;i++){const x=CASTLE.x+rr2(-CW,CW),z=CASTLE.z+rr2(-CW,CW);if(!freeCitadel(x,z))continue;spawnEnemy('aldeano',x,z,0,{variant:vs[n%4]});n++;}
  for(let i=0;i<12;i++){const [x,z]=randColinas();spawnEnemy('jabali',x,z);}
  for(let i=0;i<16;i++){const [x,z]=randColinas();spawnEnemy('ciervo',x,z);}
}

// ---------- IA ----------
const VIS_R={baja:45,media:60,alta:78};
let playerSafe=false;
function goTo(e,x,z,sp){const dx=x-e.x,dz=z-e.z,l=Math.hypot(dx,dz)||1;e.vx=dx/l*sp;e.vz=dz/l*sp;e.fy=Math.atan2(dx,dz);}
function facePlayer(e){e.fy=Math.atan2(P.pos.x-e.x,P.pos.z-e.z);}
function halt(e){e.vx=0;e.vz=0;}
function wander(e){if(e.t<=0){if(e.wt){e.wt=null;e.t=rr(2,5);}else{const a=RND()*TAU,r=rr(2,9);e.wt={x:e.home.x+Math.cos(a)*r,z:e.home.z+Math.sin(a)*r};e.t=rr(3,6);}}
  if(e.wt){goTo(e,e.wt.x,e.wt.z,e.T.speed*.28);if(Math.hypot(e.wt.x-e.x,e.wt.z-e.z)<.6){e.wt=null;}}else halt(e);}
const canAggro=(e)=>P.alive&&!playerSafe&&!(P.invis>0&&!e.T.boss)&&(e.d<e.T.aggro||((e.horde||e.called)&&e.d<90));
const leashed=(e)=>!e.horde&&!e.called&&Math.hypot(e.x-e.home.x,e.z-e.home.z)>(e.T.leash||(e.type==='aldeano'?60:42));
function alertFx(e){for(let i=0;i<6;i++)emit(sparks,e.x,e.y+e.R.hb+.2,e.z,rr(-1,1),rr(1,3),rr(-1,1),.5,1,.3,.2,6,1);}
function goChase(e){if(e.state==='idle'||e.state==='home')alertFx(e);e.state='chase';}
function baseStates(e,dt){
  if(e.state==='idle'){wander(e);if(canAggro(e))goChase(e);return true;}
  if(e.state==='home'){goTo(e,e.home.x,e.home.z,e.T.speed*.6);if(Math.hypot(e.x-e.home.x,e.z-e.home.z)<2){e.state='idle';e.t=1;}else if(canAggro(e)&&!leashed(e)&&e.d<e.T.aggro*.6)goChase(e);return true;}
  if(e.state==='hurt'){e.vx*=.8;e.vz*=.8;if(e.t<=0)e.state='chase';return true;}
  if(e.state==='chase'&&(!P.alive||playerSafe||leashed(e)||(!e.horde&&!e.called&&e.d>e.T.aggro*2.2))){e.state='home';return true;}
  return false;
}
const AI={
  lobo(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed;
    if(e.state==='chase'){if(e.d<=e.T.atkR&&e.cd<=0){e.state='wind';e.t=.5;halt(e);facePlayer(e);}
      else if(e.d<8&&e.cd>0){const dx=(P.pos.x-e.x)/e.d,dz=(P.pos.z-e.z)/e.d,side=(e.phase%2<1)?1:-1,rad=(e.d-5)*.8;e.vx=(-dz*side*.8+dx*rad*.3)*sp*.7;e.vz=(dx*side*.8+dz*rad*.3)*sp*.7;facePlayer(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.38;e.hit=false;const l=e.d||1;e.lx=(P.pos.x-e.x)/l;e.lz=(P.pos.z-e.z)/l;}}
    else if(e.state==='atk'){e.vx=e.lx*12;e.vz=e.lz*12;if(!e.hit&&e.d<1.5){e.hit=true;hurtPlayer(e.dmg,e.x,e.z);}if(e.t<=0){e.state='rec';e.t=.6;e.cd=rr(1.2,2.2);}}
    else if(e.state==='rec'){e.vx*=.85;e.vz*=.85;if(e.t<=0)e.state='chase';}},
  duende(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed;
    if(e.state==='chase'){if(e.d<=e.T.atkR&&e.cd<=0){e.state='wind';e.t=.55;halt(e);facePlayer(e);}
      else if(e.d<e.T.atkR+.6){const dx=(P.pos.x-e.x)/e.d,dz=(P.pos.z-e.z)/e.d;e.vx=-dz*sp*.5;e.vz=dx*sp*.5;facePlayer(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.28;e.hit=false;}}
    else if(e.state==='atk'){const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);e.vx=fx*3.5;e.vz=fz*3.5;
      if(!e.hit){e.hit=true;const dx=P.pos.x-e.x,dz=P.pos.z-e.z;if(e.d<2.9&&(dx*fx+dz*fz)/Math.max(e.d,.01)>.4)hurtPlayer(e.dmg,e.x,e.z);}
      if(e.t<=0){e.state='rec';e.t=.5;e.cd=rr(.9,1.6);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0){if(RND()<.35){e.state='back';e.t=.5;}else e.state='chase';}}
    else if(e.state==='back'){const l=e.d||1;e.vx=-(P.pos.x-e.x)/l*3.5;e.vz=-(P.pos.z-e.z)/l*3.5;facePlayer(e);if(e.t<=0)e.state='chase';}},
  esqueleto(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed;
    if(e.state==='chase'){facePlayer(e);
      if(e.d<9){const l=e.d||1;e.vx=-(P.pos.x-e.x)/l*sp*.9;e.vz=-(P.pos.z-e.z)/l*sp*.9;e.fy=Math.atan2(P.pos.x-e.x,P.pos.z-e.z);}
      else if(e.d>20)goTo(e,P.pos.x,P.pos.z,sp);else halt(e);
      if(e.cd<=0&&e.d<24){e.state='wind';e.t=.9;halt(e);}}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){enemyShoot(e,'earrow');e.state='rec';e.t=.45;e.cd=rr(1.5,2.4);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  espectro(e,dt){if(baseStates(e,dt))return;e.tp-=dt;
    if(e.state==='chase'){const l=e.d||1,dx=(P.pos.x-e.x)/l,dz=(P.pos.z-e.z)/l,want=(e.d-9)*.6;e.vx=(dx*want-dz*.8)*1.2;e.vz=(dz*want+dx*.8)*1.2;facePlayer(e);
      if(e.tp<=0&&e.d<32){e.state='fade';e.t=.45;halt(e);}
      else if(e.cd<=0&&e.d<22){e.state='wind';e.t=.8;halt(e);}}
    else if(e.state==='fade'){halt(e);if(e.t<=0){for(let i=0;i<20;i++){const a=RND()*TAU,r=rr(6,10),x=P.pos.x+Math.cos(a)*r,z=P.pos.z+Math.sin(a)*r;if(heightAt(x,z)>.5){e.x=x;e.z=z;break;}}
      for(let i=0;i<24;i++)emit(soft,e.x,e.y+1,e.z,rr(-2,2),rr(0,2),rr(-2,2),.8,.5,.2,.9,0,2);e.state='appear';e.t=.45;e.tp=rr(5,8);}}
    else if(e.state==='appear'){halt(e);facePlayer(e);if(e.t<=0)e.state='chase';}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){enemyShoot(e,'orb');e.state='rec';e.t=.5;e.cd=rr(2.4,3.4);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  golem(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed;e.rockCd-=dt;
    if(e.state==='chase'){
      if(e.d<4.8&&e.cd<=0){e.state='wind';e.t=1.1;halt(e);facePlayer(e);const fx=Math.sin(e.fy),fz=Math.cos(e.fy);e.sx=e.x+fx*2.4;e.sz=e.z+fz*2.4;e.ring=showRing(e.sx,e.sz,3.4,1.1);}
      else if(e.d>9&&e.d<24&&e.rockCd<=0){e.state='throw';e.t=1;halt(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);if(e.t<=0){e.state='atk';e.t=.3;
      const d=Math.hypot(P.pos.x-e.sx,P.pos.z-e.sz);if(d<3.8)hurtPlayer(e.dmg,e.sx,e.sz,{kb:11});
      CAMS(clamp(.8-d*.03,.1,.6));for(let i=0;i<34;i++){const a=i/34*TAU;emit(soft,e.sx,heightAt(e.sx,e.sz)+.2,e.sz,Math.cos(a)*7,.8,Math.sin(a)*7,.6,.4,.35,.3,0,4);}
      for(let i=0;i<16;i++)emit(sparks,e.sx,heightAt(e.sx,e.sz)+.2,e.sz,rr(-4,4),rr(4,8),rr(-4,4),.7,1,.6,.25,16,1);}}
    else if(e.state==='atk'){halt(e);if(e.t<=0){e.state='rec';e.t=1.1;e.cd=rr(1.6,2.4);}}
    else if(e.state==='throw'){halt(e);facePlayer(e);if(e.t<=0){enemyShoot(e,'rock');e.state='rec';e.t=.8;e.rockCd=rr(5,8);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  jabali(e,dt){const sp=e.T.speed;
    if(!e.angry){if(e.state!=='idle'){e.state='idle';}wander(e);return;}
    if(e.d>32||!P.alive||playerSafe){e.angry=false;e.state='idle';return;}
    if(e.state==='idle'||e.state==='chase'||e.state==='home'){e.state='chase';if(e.cd<=0&&e.d<16){e.state='wind';e.t=.75;halt(e);}else if(e.d>9)goTo(e,P.pos.x,P.pos.z,sp*.6);else{halt(e);facePlayer(e);}}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='charge';e.t=1.1;e.hit=false;const l=e.d||1;e.lx=(P.pos.x-e.x)/l;e.lz=(P.pos.z-e.z)/l;e.fy=Math.atan2(e.lx,e.lz);}}
    else if(e.state==='charge'){e.vx=e.lx*12.5;e.vz=e.lz*12.5;if(RND()<.5)emit(soft,e.x,e.y+.1,e.z,rr(-1,1),rr(0,1),rr(-1,1),.5,.2,.16,.12,0,2);
      if(!e.hit&&e.d<1.5){e.hit=true;hurtPlayer(e.dmg,e.x,e.z,{kb:9});}if(e.t<=0||e.blocked){e.state='rec';e.t=1.1;e.cd=rr(.5,1.2);}}
    else if(e.state==='rec'||e.state==='hurt'){e.vx*=.85;e.vz*=.85;if(e.t<=0)e.state='chase';}},
  aldeano(e,dt){if(baseStates(e,dt))return;const sp=e.T.speed,V=e.V;
    if(e.state==='chase'){if(e.d<=V.reach&&e.cd<=0){e.state='wind';e.t=V.wind;halt(e);facePlayer(e);}
      else if(e.d<V.reach+.5){const dx=(P.pos.x-e.x)/e.d,dz=(P.pos.z-e.z)/e.d;e.vx=-dz*sp*.4;e.vz=dx*sp*.4;facePlayer(e);}
      else goTo(e,P.pos.x,P.pos.z,sp);}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.3;e.hit=false;}}
    else if(e.state==='atk'){const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw);e.vx=fx*2.5;e.vz=fz*2.5;
      if(!e.hit&&e.t<.22){e.hit=true;const dx=P.pos.x-e.x,dz=P.pos.z-e.z;if(e.d<V.reach+.5&&(dx*fx+dz*fz)/Math.max(e.d,.01)>(V.wide?-.1:.35)){if(hurtPlayer(e.dmg,e.x,e.z,{kb:V.over?7:5})&&V.burn)P.burn=3;}}
      if(e.t<=0){e.state='rec';e.t=.55;e.cd=rr(1,1.8);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state=RND()<.3?'back':'chase';if(e.state==='back')e.t=.45;}
    else if(e.state==='back'){const l=e.d||1;e.vx=-(P.pos.x-e.x)/l*3.2;e.vz=-(P.pos.z-e.z)/l*3.2;facePlayer(e);if(e.t<=0)e.state='chase';}},
  ciervo(e,dt){
    if(e.state==='flee'){const l=e.d||1;goTo(e,e.x-(P.pos.x-e.x)/l*10,e.z-(P.pos.z-e.z)/l*10,e.T.speed);if(e.t<=0){e.state='idle';e.home={x:e.x,z:e.z};e.t=2;}return;}
    if(e.state==='hurt'){e.state='flee';e.t=4;return;}
    wander(e);if(P.alive&&(e.d<6||(e.d<12&&P.spd>4.5))){e.state='flee';e.t=rr(3,5);}}
};
function moveEnemy(e,dt){
  const sl=e.slow>0?.45:1;const vx=e.vx*sl+e.kvx,vz=e.vz*sl+e.kvz;const kd=Math.exp(-7*dt);e.kvx*=kd;e.kvz*=kd;
  if(vx||vz){const nx=e.x+vx*dt,nz=e.z+vz*dt;
    if(e.T.swim?heightAt(nx,nz)<-.35:(heightAt(nx,nz)>-.4||e.R.float||e.T.fly)){const ox=e.x,oz=e.z;_tmpP.x=nx;_tmpP.z=nz;collide(_tmpP,e.R.r*.8);e.x=_tmpP.x;e.z=_tmpP.z;
      const want=Math.hypot(vx,vz)*dt,got=Math.hypot(e.x-ox,e.z-oz);e.blocked=want>.05&&got<want*.3;}else e.blocked=true;}
  if(e.vy||e.ay>0){e.vy-=22*dt;e.ay+=e.vy*dt;if(e.ay<=0){e.ay=0;e.vy=0;}}
  const fl=e.R.float?e.R.float+Math.sin(time*2+e.phase)*.15:0;
  e.y=e.T.swim?-.5+e.ay+(e.alt||0):Math.max(heightAt(e.x,e.z),e.R.float?.2:-1.2)+fl+e.ay+(e.alt||0);
  if(e.state!=='dead')e.yaw=angLerp(e.yaw,e.fy,1-Math.exp(-(e.T.turn||(e.type==='golem'?4:10))*dt));
  e.R.g.position.set(e.x,e.y,e.z);e.R.g.rotation.y=e.yaw;
}
const _tmpP={x:0,z:0};
function animEnemy(e,dt){
  const R=e.R,sp=Math.hypot(e.vx,e.vz);e.phase+=dt*(1.5+sp*1.6);const s=Math.sin(e.phase),st=e.state;
  if(e.flash>0){e.flash-=dt;const f=Math.max(0,e.flash/.12);R.mats.forEach(m=>m.emissive.copy(m.userData.e0).lerp(_white,f));}
  const amt=Math.min(1,sp/3);if(e.T.anim){e.T.anim(e,dt,s,amt,st);return;}const ty=e.T.as||e.type;
  if(ty==='lobo'||ty==='jabali'||ty==='ciervo'){
    const sw=(ty==='ciervo'?.6:.8)*amt;R.legs[0].rotation.x=s*sw;R.legs[3].rotation.x=s*sw;R.legs[1].rotation.x=-s*sw;R.legs[2].rotation.x=-s*sw;
    R.body.position.y=(ty==='lobo'?.78:ty==='jabali'?.62:1.05)+Math.abs(Math.cos(e.phase))*.05*amt;R.body.rotation.x=0;
    if(ty==='lobo'){R.tail.rotation.x=.6+Math.sin(time*8)*.2;if(st==='wind'){R.body.position.y=.6;R.body.rotation.x=.15;R.head.rotation.x=.3;}else if(st==='atk'){R.body.rotation.x=-.25;R.head.rotation.x=-.2;}else R.head.rotation.x=0;}
    if(ty==='jabali'){if(st==='wind'){R.head.rotation.x=.35;R.legs[0].rotation.x=Math.sin(time*16)*.6;}else R.head.rotation.x=0;}
    if(ty==='ciervo'){const graze=st==='idle'&&!e.wt&&Math.sin(time*.5+e.phase)>.2;R.neck.rotation.x=lerp(R.neck.rotation.x,graze?.9:-.55,dt*3);}
  }else if(ty==='aldeano'){
    R.LL.rotation.x=s*.7*amt;R.RL.rotation.x=-s*.7*amt;R.hips.position.y=.9+Math.abs(Math.cos(e.phase))*.05*amt;const V=e.V;
    let ax=-s*.4*amt-.2;if(st==='wind')ax=V.over?-2.6:.7;else if(st==='atk')ax=V.over?-.5:-1.2;R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ax,dt*(st==='atk'?25:10));R.RA.a.rotation.y=V.wide&&st==='atk'?1:0;R.LA.a.rotation.x=s*.5*amt;
    if(R.flame){const f=.8+Math.sin(time*15+e.phase)*.15;R.flame.scale.set(.7*f,.95*f,1);if(RND()<.2&&e.d<35){R.flame.getWorldPosition(_v1);emit(soft,_v1.x,_v1.y,_v1.z,rr(-.2,.2),1.2,rr(-.2,.2),.4,1,.45,.1,-.5,0);}}
    R.aura.material.opacity=.4+Math.sin(time*3+e.phase)*.15;
  }else if(ty==='duende'||ty==='esqueleto'){
    R.LL.rotation.x=s*.7*amt;R.RL.rotation.x=-s*.7*amt;R.hips.position.y=(ty==='duende'?.55:.95)+Math.abs(Math.cos(e.phase))*.05*amt;
    if(ty==='duende'){R.RA.rotation.x=st==='wind'?.9:st==='atk'?-.7:-s*.4*amt;R.LA.rotation.x=s*.5*amt;}
    else{if(st==='wind'||st==='rec'){R.LA.a.rotation.set(-1.55,-.2,0);R.RA.a.rotation.set(-1.5,.6,0);R.LA.w.rotation.x=0;}else{R.LA.a.rotation.set(s*.4*amt-.2,0,0);R.RA.a.rotation.set(-s*.4*amt,0,0);R.LA.w.rotation.x=.3;}}
  }else if(ty==='espectro'){
    const up=st==='wind'?-1.6:-.2+Math.sin(time*2+e.phase)*.15;R.armL.rotation.x=lerp(R.armL.rotation.x,up,dt*6);R.armR.rotation.x=lerp(R.armR.rotation.x,up,dt*6);
    const vis=st==='fade'?Math.max(.01,e.t/.45):st==='appear'?Math.max(.01,1-e.t/.45):1;R.body.scale.set(vis,1+(1-vis)*.8,vis);
    if(RND()<.3&&e.d<40)emit(soft,e.x+rr(-.3,.3),e.y+.2,e.z+rr(-.3,.3),0,rr(-.5,.2),0,.8,.25,.08,.4,0,0);
  }else if(ty==='golem'){
    R.LL.rotation.x=s*.4*amt;R.RL.rotation.x=-s*.4*amt;R.body.position.y=1.7+Math.abs(Math.cos(e.phase))*.08*amt;
    let la=-s*.3*amt,ra=s*.3*amt;if(st==='wind'||st==='quake'){la=ra=-2.7;R.body.rotation.x=-.15;}else if(st==='atk'||(st==='rec'&&e.t>.7)){la=ra=-.35;R.body.rotation.x=.25;}else if(st==='throw'){ra=-2.9;R.body.rotation.x=-.1;}else R.body.rotation.x=0;
    R.LA.rotation.x=lerp(R.LA.rotation.x,la,dt*(st==='atk'?30:6));R.RA.rotation.x=lerp(R.RA.rotation.x,ra,dt*(st==='atk'?30:6));
  }
}
const _white=new THREE.Color(1,1,1);
function updEnemies(dt){
  playerSafe=SAFE.some(z=>Math.hypot(P.pos.x-z.x,P.pos.z-z.z)<z.r);
  for(const e of ENEMIES){
    const dx=P.pos.x-e.x,dz=P.pos.z-e.z;e.d=Math.hypot(dx,dz);
    if(e.state==='gone'){e.respawn-=dt;if(e.respawn<=0&&Math.hypot(P.pos.x-e.home.x,P.pos.z-e.home.z)>55)respawnEnemy(e);continue;}
    const vis=e.d<VIS_R[SET.quality]*(PERF.lvl>=2?.75:1);if(e.R.g.visible!==vis)e.R.g.visible=vis;
    if(e.state==='dead'){if(e.T.boss)(e.T.upd||updBoss)(e,dt);else updDeath(e,dt);continue;}
    if(e.state==='freed'){updFreed(e,dt);continue;}
    if(!vis&&!e.horde&&!e.T.boss)continue;
    if(e.state==='stun'){e.t-=dt;halt(e);if(e.bleed>0)bleedTick(e,dt);if(e.frozen>0){e.frozen-=dt;const f=e.frozen>0?.6:0;e.R.mats.forEach(m=>m.emissive.setRGB(.15*f,.45*f,.8*f));if(e.frozen<=0)e.R.mats.forEach(m=>m.emissive.copy(m.userData.e0));if(RND()<.2)emit(sparks,e.x+rr(-.4,.4),e.y+rr(.2,e.R.hb),e.z+rr(-.4,.4),0,.3,0,.6,.6,.9,1,0,0);}if(e.poison>0){e.poison-=dt;e.poisonT=(e.poisonT||0)-dt;if(e.poisonT<=0){e.poisonT=.5;damageEnemy(e,Math.max(1,Math.round(P.stats.dmg*.18)),{kx:0,kz:0,kb:0,noStagger:true,col:'#9aff6a'});}}e.vy=e.vy||0;if(RND()<.25)emit(sparks,e.x+rr(-.4,.4),e.y+e.R.hb+.1,e.z+rr(-.4,.4),0,.6,0,.6,1,.9,.3,0,0);moveEnemy(e,dt);if(!(e.frozen>0))animEnemy(e,dt);if(e.t<=0&&e.state==='stun')e.state='chase';continue;}
    e.t-=dt;e.cd-=dt;if(e.barT>0)e.barT-=dt;
    if(e.burn>0){e.burn-=dt;e.burnT=(e.burnT||0)-dt;if(e.burnT<=0){e.burnT=.5;damageEnemy(e,Math.max(1,Math.round(P.stats.dmg*.25)),{kx:0,kz:0,kb:0,noStagger:true,col:'#ff9a4a'});}if(RND()<.4)emit(soft,e.x+rr(-.3,.3),e.y+e.R.hc,e.z+rr(-.3,.3),0,1.5,0,.5,1,.45,.1,-1,0);}
    if(e.bleed>0)bleedTick(e,dt);
    if(e.poison>0){e.poison-=dt;e.poisonT=(e.poisonT||0)-dt;if(e.poisonT<=0){e.poisonT=.5;damageEnemy(e,Math.max(1,Math.round(P.stats.dmg*.18)),{kx:0,kz:0,kb:0,noStagger:true,col:'#9aff6a'});}if(RND()<.3)emit(soft,e.x+rr(-.3,.3),e.y+e.R.hc,e.z+rr(-.3,.3),0,.8,0,.5,.3,1,.2,0,0);}
    if(e.slow>0){e.slow-=dt;if(RND()<.15)emit(sparks,e.x+rr(-.4,.4),e.y+rr(.2,e.R.hb),e.z+rr(-.4,.4),0,-.5,0,.6,.5,.8,1,0,0);}
    if(e.frozen>0){e.frozen-=dt;const f=e.frozen>0?.6:0;e.R.mats.forEach(m=>m.emissive.setRGB(.15*f,.45*f,.8*f));if(e.frozen<=0)e.R.mats.forEach(m=>m.emissive.copy(m.userData.e0));}
    if(e.state==='dead')continue;
    if(e.T.boss){(e.T.upd||updBoss)(e,dt);continue;}
    AI[e.T.ai||e.type](e,dt);moveEnemy(e,dt);animEnemy(e,dt);if(e.T.mini||e.T.general)updMiniBoss(e,dt);postAnim(e,dt);
  }
  // separación entre enemigos cercanos
  const act=[];for(const e of ENEMIES)if(e.d<40&&e.state!=='dead'&&e.state!=='gone'&&e.state!=='freed'&&!e.T.boss)act.push(e);
  for(let i=0;i<act.length;i++){const a=act[i];for(let j=i+1;j<act.length;j++){const b=act[j];const dx=a.x-b.x,dz=a.z-b.z,d=Math.hypot(dx,dz),m=(a.R.r+b.R.r)*.8;if(d<m&&d>1e-3){const p=(m-d)*.5;a.x+=dx/d*p;a.z+=dz/d*p;b.x-=dx/d*p;b.z-=dz/d*p;}}}
}
function stunEnemy(e,t){if(e.T.mini)t*=.35;if(e.T.boss||e.state==='dead'||e.state==='gone'||e.state==='freed')return;if(e.ring){e.ring.life=0;e.ring=null;}e.state='stun';e.t=t;halt(e);if(e.T.animal)e.angry=true;}
function damageEnemy(e,dmg,o){
  if(e.state==='dead'||e.state==='gone'||e.state==='freed')return;
  if(e.T.fly&&(e.alt||0)>3.2&&!o.raw&&Math.hypot(e.x-P.pos.x,e.z-P.pos.z)<5){dmgNum(e.x,e.y+e.R.hb,e.z,'¡Vuela alto!','miss');return;}
  if(e.T.swim&&(e.alt||0)<-1.5){dmgNum(e.x,.5,e.z,'¡Bajo el agua!','miss');return;}
  if(e.state==='stone'){e.state='chase';e.woke=true;}
  if(GRAB.e===e&&++e.gh>=2)releaseGrab(e);e.jolt=.2;
  if(!o.raw&&P.stats){const dd=Math.hypot(e.x-P.pos.x,e.z-P.pos.z);dmg=Math.max(1,Math.round(dmg*(dd<5?P.stats.melee:P.stats.ranged)));}
  if(e.T.boss){(e.T.hit||bossHit)(e,dmg,o);return;}
  e.hp-=dmg;e.flash=.12;e.barT=5;
  if(e.T.animal){if(e.type==='ciervo'){e.state='flee';e.t=4;}else{e.angry=true;if(e.state==='idle')e.state='chase';}}
  else if(e.state==='idle'||e.state==='home')goChase(e);
  const kn=e.T.poise?.2:1;e.kvx+=(o.kx||0)*(o.kb||0)*kn;e.kvz+=(o.kz||0)*(o.kb||0)*kn;
  if(o.launch&&!e.T.poise)e.vy=o.launch;
  if(!o.noStagger&&!e.T.poise&&e.hp>0&&e.state!=='stun'&&(o.heavy||e.state==='wind')&&e.state!=='charge'&&e.type!=='espectro'){if(e.ring){e.ring.life=0;e.ring=null;}e.state='hurt';e.t=o.heavy?.45:.3;}
  dmgNum(e.x,e.y+e.R.hb*.8,e.z,dmg,o.crit?'big':'',o.col);
  if(e.hp<=0)killEnemy(e);
}
function killEnemy(e){
  e.state=e.type==='aldeano'?'freed':'dead';e.t=0;halt(e);e.kvx*=.3;e.kvz*=.3;e.barT=0;e.burn=0;if(e.ring){e.ring.life=0;e.ring=null;}
  e.fallDir=RND()<.5?1:-1;
  if(!e.T.animal)STATS.kills++;if(e.type==='golem')STATS.golems++;if(e.type==='aldeano')STATS.freed=(STATS.freed||0)+1;
  gainXP(e.xp,e.x,e.y+e.R.hb,e.z);
  const got=[];for(const [it,a,b,ch] of e.T.drops)if(RND()<ch){const n=a+Math.floor(RND()*(b-a+1));got.push([it,n]);}
  if(!e.T.animal&&e.type!=='aldeano'&&RND()<.7)got.push(['oro',1+e.lvl+Math.floor(RND()*(2+e.lvl*1.5))]);
  const cursed=cursedW(e.home.x,e.home.z)>.3;
  if(cursed||e.elite){got.push(['oro',8+e.lvl*2+Math.floor(RND()*12)]);if(e.elite||RND()<.6)got.push(['mana',1]);if(RND()<(e.elite?.9:.45))got.push(['esencia',1]);if(e.elite&&RND()<.35)got.push(['pocion',1]);if(e.elite)got.push(['cristal',1]);}
  if(e.horde)got.push(['oro',10+e.lvl*2]);
  got.forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),250+i*160));
  if((cursed||e.elite)&&RND()<.5)toast(e.elite?'💜 ¡Bono de élite!':'💜 Bono del Bosque Maldito','r');
  lootOrbs(e.x,e.y+e.R.hc,e.z,3+got.length*2);
  if(e.type==='aldeano'){dmgNum(e.x,e.y+2.4,e.z,'¡Liberado!','heal');for(let i=0;i<30;i++)emit(sparks,e.x,e.y+1.2,e.z,rr(-2,2),rr(1,5),rr(-2,2),1,.7,.3,1,2,1);e.R.wp.visible=false;e.R.aura.visible=false;e.R.eyes.color.set(0x302018);if(e.R.flame)e.R.flame.visible=false;}
  if(e.horde)onHordeKill(e);if(e.T.mini)onMiniKill(e);else if(e.T.general)onGeneralKill(e);
  updObjectives();saveSoon();
}
function updFreed(e,dt){e.t+=dt;const R=e.R;R.hips.position.y=lerp(R.hips.position.y,.55,dt*5);R.LL.rotation.x=lerp(R.LL.rotation.x,-1.4,dt*5);R.RL.rotation.x=lerp(R.RL.rotation.x,-.2,dt*5);R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,-.4,dt*4);R.head.rotation.x=lerp(R.head.rotation.x,.4,dt*4);
  if(e.t>4){const k=Math.max(.01,1-(e.t-4)*1.5);R.g.scale.setScalar(k);if(e.t>4.7){e.state='gone';R.g.visible=false;e.respawn=1e9;}}}
function updDeath(e,dt){
  e.t+=dt;const R=e.R;
  if(e.type==='espectro'){R.body.scale.setScalar(Math.max(.01,1-e.t*1.2));R.g.position.y=e.y+e.t*1.5;if(RND()<.8)emit(soft,e.x,e.y+1+e.t,e.z,rr(-1,1),rr(0,2),rr(-1,1),.7,.5,.2,.9,0,1);}
  else{R.g.rotation.z=Math.min(1,e.t*3)*PI/2*e.fallDir*(e.type==='golem'?.5:1);if(e.t>.9){const k=Math.max(.01,1-(e.t-.9)*2);R.g.scale.setScalar(k*(R.g.userData.s0||1));R.g.position.y=e.y-(1-k)*.5;if(RND()<.5)emit(soft,e.x+rr(-.5,.5),e.y+.3,e.z+rr(-.5,.5),0,rr(.5,1.5),0,.7,.3,.15,.35,0,0);}}
  if(e.t>1.4){e.state='gone';R.g.visible=false;e.respawn=e.horde||e.T.boss?1e9:e.T.mini||e.T.general?(e.T.respawn||300):rr(80,120);}
}
function respawnEnemy(e){if(lvOn)setTimeout(()=>relevel(e,true),0);e.x=e.home.x;e.z=e.home.z;e.hp=e.maxHp;e.state='idle';e.t=2;e.cd=1;e.vy=e.ay=0;e.kvx=e.kvz=0;e.angry=false;const R=e.R;R.g.visible=true;R.g.scale.setScalar(R.g.userData.s0||1);R.g.rotation.set(0,e.yaw,0);if(R.body&&e.type==='espectro')R.body.scale.setScalar(1);R.mats.forEach(m=>m.emissive.copy(m.userData.e0));}

// ---------- anillos de advertencia ----------
const rings=[];let ringGeo;
function showRing(x,z,r,life){if(!ringGeo){ringGeo=new THREE.RingGeometry(.86,1,48);ringGeo.rotateX(-PI/2);}
  const m=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
  const fillM=new THREE.Mesh(new THREE.CircleGeometry(1,40).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
  m.add(fillM);m.position.set(x,heightAt(x,z)+.12,z);m.scale.setScalar(r);scene.add(m);const o={m,fillM,life,ml:life};rings.push(o);return o;}
function updRings(dt){for(let i=rings.length-1;i>=0;i--){const o=rings[i];o.life-=dt;const p=1-o.life/o.ml;o.m.material.opacity=.5+Math.sin(time*20)*.3;o.fillM.material.opacity=p*.35;o.fillM.scale.setScalar(Math.max(.01,p));
  if(o.life<=0){scene.remove(o.m);o.m.material.dispose();o.fillM.material.dispose();o.fillM.geometry.dispose();rings.splice(i,1);}}}
