// =====================================================================
//  CHELO · héroe desbloqueable (vence a Malvor y a los 7 jefes del Infierno)
//  Guerrero del hacha: pelo rizado, camiseta azul petróleo, jeans negros y tenis blancos.
// =====================================================================
CLASSES.chelo={name:'Chelo',cls:'Guerrero del Hacha',icon:'🪓',role:'EL HÉROE DEL CAMBIO · GUERRERO DEL HACHA',diff:'Fácil',res:'Furia',
  desc:'El chico de la academia que cruzó a la isla cuando todo parecía perdido. Empuña un hacha de guerra que despierta con la luz del sol: cada golpe hace temblar la tierra.',
  hp:175,mana:115,stam:125,speed:1.06,dmg:24,def:.18,crit:.18,regen:4,passiveRed:.18,
  bars:{Vida:4,Daño:5,Velocidad:4,Alcance:4,Defensa:4},
  atk:{name:'Tajos de hacha',desc:'2 hachazos amplios y un tercer golpe vertical que parte el suelo y lanza a los enemigos por los aires.',icon:'🪓'},
  spec:{name:'Hacha boomerang',desc:'Lanza el hacha girando: atraviesa a todos en línea y vuelve a tu mano golpeando otra vez. Pulsa atacar para llamarla antes.',cost:24,icon:'🪃'},
  passive:{name:'Somos el cambio',desc:'Cada enemigo derrotado le devuelve vida y maná. Casi no lo empujan.'},weak:'Su hacha es pesada: los combos son más lentos y, sin lanzarla, no ataca a distancia.'};
CLASS_IDS.push('chelo');if(typeof BHEROS!=='undefined')BHEROS.push('chelo');
PROG.chelo={lvl:1,xp:0,sp:0,w:3,a:0,sk:[3,4],up:{}};UP_KEYS.forEach(k=>PROG.chelo.up[k]=0);
CAMCFG.chelo={dist:4.5,up:1.85,side:.95};
WEAPONS.chelo=[{n:'Hacha de leñador',ic:'🪓',dmg:1,crit:.05,reach:.3,d:'Su primera hacha, la del bosque de la academia.'},
  {n:'Hacha de batalla',ic:'🪓',dmg:1.3,crit:.08,reach:.4,d:'Más pesada y con púa trasera.',cost:{oro:150,hierro:6}},
  {n:'Hacha rúnica',ic:'🔷',dmg:1.6,crit:.1,reach:.5,fx:['slow'],d:'Runas azules que ralentizan.',cost:{oro:400,hierro:10,cristal:3}},
  {n:'Hacha del Alba',ic:'🌅',dmg:2.05,crit:.14,reach:.7,fx:['burn'],d:'Despierta con la luz del sol: +105% de daño y quema.',cost:{oro:900,hierro:14,cristal:6,esencia:3}},
  {n:'Hacha Helada',ic:'❄️',dmg:2.45,crit:.18,reach:.8,fx:['slow','freeze'],d:'Hielo eterno de los fiordos: congela y ralentiza. +145% de daño.',cost:{oro:2400,hierro:20,cristal:12,esencia:8,pelaje:3}},
  {n:'Hacha del Eclipse',ic:'🌘',dmg:2.85,crit:.22,reach:.9,fx:['poison','bleed'],d:'Forjada en la noche más oscura: envenena y desangra. +185% de daño.',cost:{oro:4200,hierro:26,cristal:16,escama:6,esencia:10}},
  {n:'Rugido Solar',ic:'☀️',dmg:3.4,crit:.26,reach:1.1,fx:['burn','fireboom','stun'],legend:true,d:'LEGENDARIA. Un hacha colosal con un sol en el filo: cada golpe estalla en llamas y aturde.',cost:{oro:7000,cristal:24,esencia:16,escama:10,pelaje:6}}];
BURIED.chelo={n:'Hacha del Primer Bárbaro',ic:'🗿',dmg:3.9,crit:.3,reach:1.3,fx:['burn','stun','bleed'],tint:0xffb030,price:9500,lv:25,d:'El hacha del bárbaro que fundó la isla: +290% de daño, quema, aturde y desangra.'};
SKILLS.chelo=[{id:'grieta',n:'Grieta sísmica',ic:'🌋',cost:22,cd:6,d:'Clavas el hacha y abres una grieta de 16 m: estallan picos de roca que lanzan a todos por los aires.'},
  {id:'tiron',n:'Tirón gravitatorio',ic:'🧲',cost:24,cd:8,d:'Atraes a todos los enemigos cercanos hacia ti y los recibes con un giro devastador.'},
  {id:'filosolar',n:'Filo solar',ic:'🔆',cost:30,cd:16,d:'Tu hacha arde como un sol durante 12 s: +50% de daño y cada golpe estalla en llamas.'},
  {id:'tormenta',n:'Tormenta de hachas',ic:'⚔️',cost:32,cd:10,d:'Hachas espectrales caen del cielo sobre hasta 8 enemigos, explotan y los aturden.'},
  {id:'relampago',n:'Paso relámpago',ic:'⚡',cost:35,cd:12,d:'Te teletransportas de enemigo en enemigo (hasta 6) cortándolos como un rayo. Eres invulnerable mientras dura.'}];
ULT.chelo={n:'Sol Imperial',ic:'🌞',cd:50,cost:40,d:'Creas un sol en miniatura y lo lanzas: arrasa con todo en 11 m. Después brillas como el mediodía 15 s (+50% de daño, −40% de daño recibido).'};
Object.assign(SK_DUR,{grieta:.85,tiron:1.05,filosolar:.7,tormenta:.8,relampago:1,solimp:1.7});
MELEE.chelo=[null,
  {wind:{x:-1.6,y:-1.9,z:.35,w:1.3},end:{x:-1.2,y:1.45,z:-.2,w:1.4},dur:.5,cost:10,mult:1.15,lunge:3.4,reach:3.3,arc:.1,hitP:.42},
  {wind:{x:-1.7,y:1.5,z:-.3,w:1.4},end:{x:-1.1,y:-1.75,z:.3,w:1.3},dur:.5,cost:11,mult:1.3,lunge:3.4,reach:3.3,arc:.1,hitP:.42},
  {wind:{x:-3.05,y:-.2,z:0,w:.85},end:{x:-.5,y:.05,z:0,w:1.6},dur:.8,cost:18,mult:2.9,lunge:5,reach:3.7,arc:.1,hitP:.48,heavy:true,slam:true,launch:5}];
RESTS.chelo={x:-.3,y:-.15,z:.12,w:-.35};
const CH={thrown:null,fx:[],sun:0,noon:0,ghost:null};
function cheloOK(){return !!STATS.cheloOK;}

// ------------------------------------------------ texturas
let CHT=null;
function cheloTex(){if(CHT)return CHT;CHT={};
  CHT.shirt=ctex(1024,512,(c,w,h)=>{c.fillStyle='#1f5e82';c.fillRect(0,0,w,h);for(let i=0;i<9000;i++){c.fillStyle=`rgba(${RND()<.5?255:0},${RND()<.5?255:0},${RND()<.5?255:0},.035)`;c.fillRect(RND()*w,RND()*h,2,2);}
    const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(.3,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,w,h);
    // pecho izquierdo: logo de infinito + texto
    const lx=w*.075,ly=h*.33;c.strokeStyle='#eef2f2';c.lineWidth=7;c.beginPath();c.ellipse(lx-13,ly,13,11,0,0,TAU);c.stroke();c.beginPath();c.ellipse(lx+13,ly,13,11,0,0,TAU);c.stroke();
    c.fillStyle='#eef2f2';c.font='bold 13px Arial';c.textAlign='center';c.fillText('Eight Academy',lx,ly+28);
    // espalda: WE ARE THE Change
    const bx=w*.5,by=h*.2;c.lineWidth=4;c.beginPath();c.ellipse(bx,by,34,17,0,0,TAU);c.stroke();c.font='bold 24px Arial';c.fillText('WE',bx,by+8);
    c.font='900 50px Arial Black, Arial';c.fillText('ARE THE',bx,by+70);c.font='italic bold 58px "Brush Script MT", "Segoe Script", cursive';c.fillText('Change',bx+6,by+122);
    c.font='bold 11px Arial';c.fillText('EIGHT',bx-90,by+150);c.fillText('ACADEMY',bx-90,by+163);c.fillText('EDUCAMOS',bx,by+150);c.fillText('PARA EL',bx,by+163);c.fillText('FUTURO',bx,by+176);c.fillText('EST. 2023',bx+90,by+150);});
  CHT.jeans=ctex(256,512,(c,w,h)=>{c.fillStyle='#2a2c31';c.fillRect(0,0,w,h);for(let i=0;i<900;i++){c.fillStyle=`rgba(255,255,255,${RND()*.05})`;c.fillRect(RND()*w,RND()*h,1,rr(8,40));}
    for(const x0 of[0,w]){const g=c.createRadialGradient(x0,h*.55,4,x0,h*.55,w*.35);g.addColorStop(0,'rgba(150,155,165,.22)');g.addColorStop(1,'rgba(150,155,165,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}
    c.strokeStyle='rgba(170,175,185,.18)';c.lineWidth=2;for(let i=0;i<6;i++){c.beginPath();c.moveTo(rr(0,30),h*.25+i*12);c.lineTo(rr(40,70),h*.25+i*12-6);c.stroke();}});
  CHT.robot=ctex(512,256,(c,w,h)=>{c.fillStyle='#8c939c';c.fillRect(0,0,w,h);c.strokeStyle='#3fe8ff';c.lineWidth=3;for(let i=0;i<14;i++){c.beginPath();c.moveTo(RND()*w,RND()*h);c.lineTo(RND()*w,RND()*h);c.stroke();}
    c.strokeStyle='#4a5058';c.lineWidth=2;for(let x=0;x<w;x+=64){c.strokeRect(x,0,64,h/2);c.strokeRect(x+32,h/2,64,h/2);}});
  CHT.neon=ctex(512,256,(c,w,h)=>{c.fillStyle='#0c0c10';c.fillRect(0,0,w,h);c.lineWidth=4;for(let i=0;i<8;i++){c.strokeStyle=i%2?'#ff2a3a':'#9aff7a';c.beginPath();c.moveTo(0,i*32+10);for(let x=0;x<=w;x+=32)c.lineTo(x,i*32+10+((x/32)%2?12:0));c.stroke();}});
  CHT.lava=ctex(512,256,(c,w,h)=>{c.fillStyle='#1a1210';c.fillRect(0,0,w,h);c.strokeStyle='#ff6a10';c.lineWidth=3;for(let i=0;i<40;i++){let x=RND()*w,y=RND()*h;c.beginPath();c.moveTo(x,y);for(let k=0;k<5;k++){x+=rr(-30,30);y+=rr(-20,20);c.lineTo(x,y);}c.stroke();}});
  CHT.chain=ctex(256,256,(c,w,h)=>{c.fillStyle='#5a3a22';c.fillRect(0,0,w,h);c.strokeStyle='#8a8f96';c.lineWidth=2;for(let y=0;y<h;y+=8)for(let x=(y/8)%2*5;x<w;x+=10){c.beginPath();c.arc(x,y,4,0,TAU);c.stroke();}});
  for(const k in CHT){CHT[k].wrapS=CHT[k].wrapT=THREE.RepeatWrapping;}CHT.robot.repeat.set(2,1);CHT.neon.repeat.set(2,2);CHT.lava.repeat.set(2,2);CHT.chain.repeat.set(3,3);return CHT;}

// ------------------------------------------------ hachas (7 niveles)
const AXCFG=[{L:.95,s:.72,bl:'#9aa0a6',hf:'#6a4426',rn:null},{L:1.05,s:.85,bl:'#b0b6bc',hf:'#5a3a20',rn:null,spike:1},{L:1.1,s:.95,bl:'#a8b4c0',hf:'#4a3020',rn:0x4aa8ff,spike:1},
  {L:1.25,s:1.12,bl:'#c8c4bc',hf:'#3a2618',rn:0xff8a20,gold:1,sun:1,spike:1},{L:1.3,s:1.2,bl:'#bfe4ff',hf:'#2a3a4a',rn:0x40d8ff,gold:0,spike:2,frost:1},
  {L:1.35,s:1.28,bl:'#2a2236',hf:'#1a1420',rn:0xb050ff,gold:1,spike:2,moon:1},{L:1.5,s:1.55,bl:'#fff0c8',hf:'#3a2010',rn:0xffb020,gold:1,sun:2,spike:2}];
function mkAxe(k){const C=AXCFG[k],g=grp(),s=C.s;const steel=new THREE.MeshStandardMaterial({color:col(C.bl),metalness:.75,roughness:.28,emissive:new THREE.Color(C.rn||0),emissiveIntensity:C.rn?.08:0});
  const gold=std('#d4a84a',.85,.28),wood=std(C.hf,0,.7),lea=HM.leather;
  mesh(Cyl(.03,.036,C.L+.3,10),wood,0,0,C.L/2-.12,g,PI/2,0,0);for(let i=0;i<4;i++)mesh(Cyl(.039,.039,.06,10),lea,0,0,-.05+i*.08,g,PI/2,0,0);mesh(Sph(.05,10,8),C.gold?gold:HM.steel2,0,0,-.3,g);
  if(C.gold)for(const z of[.35,C.L*.6])mesh(Cyl(.042,.042,.03,10),gold,0,0,z,g,PI/2,0,0);
  const hz=C.L-.1;mesh(Box(.1*s+.02,.07,.2*s),C.gold?gold:HM.steel2,0,0,hz,g);
  const sh=new THREE.Shape();sh.moveTo(.04,-.15);sh.bezierCurveTo(.12,-.18,.22,-.3,.34,-.4);sh.bezierCurveTo(.44,-.2,.46,.12,.38,.32);sh.bezierCurveTo(.24,.22,.12,.13,.04,.12);sh.lineTo(.04,-.15);
  const bg=new THREE.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:true,bevelThickness:.012,bevelSize:.014,bevelSegments:2,curveSegments:16});bg.scale(s,s,1);bg.rotateX(PI/2);bg.translate(0,.0175,hz);
  const blade=mesh(bg,steel,0,0,0,g);blade.userData.keep=1;
  // filo brillante
  const ep=[];for(let i=0;i<=10;i++){const t=i/10;const x=lerp(.34,.38,t)+Math.sin(t*PI)*.08,y=lerp(-.4,.32,t);ep.push([x*s+.01,0,hz+y*s]);}mesh(taperG(ep,.012*s+.004,.012*s,16,5),new THREE.MeshStandardMaterial({color:0xffffff,metalness:.9,roughness:.12,emissive:new THREE.Color(C.rn||0x000000),emissiveIntensity:C.rn?.5:0}),0,0,0,g);
  if(C.spike){mesh(Cone(.05*s,.22*s*(C.spike>1?1.4:1),6),C.gold?gold:HM.steel,-.13*s,0,hz,g,0,0,PI/2);}
  mesh(Cone(.035,.16,6),C.gold?gold:HM.steel,0,0,C.L+.1,g,PI/2,0,0);
  if(C.rn){const rm=new THREE.MeshBasicMaterial({color:C.rn});for(let i=0;i<5;i++){const y=-.12+i*.08,x=.2+Math.sin(i)*.03;mesh(Box(.025*s,.012,.045*s),rm,x*s,.035,hz+y*s,g,0,i*.7,0,false);mesh(Box(.025*s,.012,.045*s),rm,x*s,-.035,hz+y*s,g,0,-i*.7,0,false);}
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:C.rn,transparent:true,opacity:C.sun>1?.75:.45,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(.26*s,0,hz);gl.scale.setScalar(C.sun>1?1.6:.75*s);g.add(gl);}
  if(C.sun){const sun=grp();sun.position.set(.2*s,0,hz+.02*s);g.add(sun);const sm=new THREE.MeshStandardMaterial({color:0xffd060,emissive:new THREE.Color(0xff9a20),emissiveIntensity:C.sun>1?1.2:.6,metalness:.6,roughness:.3});
    mesh(Cyl(.07*s,.07*s,.08,16),sm,0,0,0,sun);for(let i=0;i<10;i++){const a=i/10*TAU;mesh(Cone(.025*s,.09*s,4),sm,Math.cos(a)*.1*s,0,Math.sin(a)*.1*s,sun,PI/2,0,-a+PI/2);}if(C.sun>1)mesh(new THREE.TorusGeometry(.16*s,.014*s,6,24),gold,0,0,0,sun,PI/2,0,0);}
  if(C.moon){mesh(new THREE.TorusGeometry(.07*s,.02*s,6,18,PI*1.3),new THREE.MeshBasicMaterial({color:0xd090ff}),.2*s,.03,hz,g,PI/2,0,0,false);}
  if(C.frost){for(let i=0;i<5;i++)mesh(Cone(.02*s,.12*s,4),new THREE.MeshStandardMaterial({color:0xd0f4ff,emissive:new THREE.Color(0x40c0ff),emissiveIntensity:.6,roughness:.1}),(.3+i*.025)*s,0,hz+(-.3+i*.13)*s,g,0,0,-PI/2+.2,false);}
  const tip=new THREE.Object3D();tip.position.set(.42*s,0,hz+.05*s);g.add(tip);const base=new THREE.Object3D();base.position.set(.08,0,hz-.1);g.add(base);g.userData.refs={tip,base};return g;}

// ------------------------------------------------ modelo
function sneaker(L,M){const an=L.an;mesh(Box(.108,.032,.28),M.sole,0,-.072,.055,an);mesh(Box(.104,.022,.276),M.mid,0,-.048,.055,an);
  mesh(Sph(.06,14,10),M.shoe,0,-.025,.02,an).scale.set(.9,.68,1.25);mesh(Sph(.056,12,8),M.suede,0,-.022,-.045,an).scale.set(.92,.78,.9);
  const toe=grp();toe.position.set(0,-.055,.1);an.add(toe);L.toe=toe;mesh(Sph(.054,12,8),M.shoe,0,.02,.04,toe).scale.set(.92,.62,1.2);mesh(Box(.104,.032,.12),M.sole,0,-.017,.05,toe);mesh(Box(.1,.02,.11),M.mid,0,.005,.045,toe);
  for(let k=0;k<4;k++)mesh(Box(.06,.008,.012),M.lace,0,.022-k*.003,.0+k*.025,an,.3,0,0,false);mesh(Box(.05,.04,.012),M.suede,0,.025,.085,an,-.5,0,0,false);}
function dressChelo(H){const T=cheloTex(),{hips,torso,head}=H;
  const M=H.cm={shirt:new THREE.MeshStandardMaterial({color:0xffffff,map:T.shirt,roughness:.92,metalness:0}),shirtP:std('#1f5e82',0,.92),collar:std('#18506e',0,.95),
    jeans:new THREE.MeshStandardMaterial({color:0xffffff,map:T.jeans,roughness:.95,metalness:0}),jeansP:std('#2a2c31',0,.95),shoe:std('#f2f0ea',0,.6),mid:std('#fbfaf6',0,.5),sole:std('#c08a52',0,.75),suede:std('#c9c7c2',0,.95),lace:std('#e8e6e0',0,.8),
    skin:std('#b97d5c',0,.62),lip:std('#8e5444',0,.55),hair:(()=>{const m=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.78,metalness:.05});m.userData.real=1;return m;})(),brow:std('#1a1310',0,.9)};
  const part0=new Set();const keep=m=>{m.userData.keep=1;return m;};
  // cadera (jeans) y bolsillos traseros
  keep(mesh(lathe([[0,-.17],[.17,-.16],[.225,-.07],[.228,.04],[.2,.1],[0,.12]],20,1.1,.86),M.jeans,0,0,0,hips));
  for(const s of[-1,1])mesh(Box(.1,.11,.01),M.jeansP,s*.1,-.11,-.205,hips,.1,0,0,false);
  // camiseta: tronco con estampado (frente: logo · espalda: WE ARE THE Change)
  const kp=[[-.04,.232],[.1,.232],[.3,.24],[.42,.244],[.5,.238],[.57,.2],[.62,.13],[.635,.1]];const rAt=y=>{for(let i=0;i<kp.length-1;i++)if(y<=kp[i+1][0])return lerp(kp[i][1],kp[i+1][1],(y-kp[i][0])/(kp[i+1][0]-kp[i][0]));return .11;};
  const tp=[];for(let i=0;i<=18;i++){const y=lerp(-.04,.63,i/18);tp.push([rAt(y),y]);}tp.push([0,.635]);
  keep(mesh(lathe(tp,32,1.12,.8),M.shirt,0,0,0,torso));mesh(new THREE.TorusGeometry(.105,.016,8,24),M.collar,0,.615,.0,torso,PI/2,0,0).scale.set(1.05,.9,1);
  for(const s of[-1,1]){keep(mesh(Sph(.1,16,12),M.shirtP,s*.285,.495,0,torso)).scale.set(1,.95,1.05);}
  // dobladillo suelto de la camiseta (tela con física)
  const hem=clothSkirt(.228,.25,.22,26,3,1.12,.86);hem.translate(0,.1,0);M.shirtP.side=THREE.DoubleSide;H.hemC=addCloth(H,hips,hem,M.shirtP,{top:.1,len:.22,drag:.25,radial:1,k:30,damp:8,cols:['thL','thR','pelvis'],margin:.015});
  // cabeza: rostro de rasgos marcados, cejas pobladas, ojos cafés
  mesh(Cyl(.055,.064,.15,12),M.skin,0,-.03,0,head);const C=[0,.12,.02],R=[.126,.142,.135];
  const hp=[[0,-.005],[.045,0],[.08,.025],[.105,.06],[.122,.1],[.13,.14],[.128,.18],[.112,.225],[.08,.258],[.04,.275],[0,.28]];const hr=y=>{for(let i=0;i<hp.length-1;i++)if(y<=hp[i+1][1])return lerp(hp[i][0],hp[i+1][0],(y-hp[i][1])/(hp[i+1][1]-hp[i][1]));return 0;};
  mesh(lathe(hp,28,.93,1.04),M.skin,0,0,.02,head);const sZ=(x,y)=>{const r=hr(y);return .02+1.04*Math.sqrt(Math.max(0,r*r-(x/.93)**2));};
  eyes2(head,[0,.135,.02],[hr(.135)*.93,1,hr(.135)*1.04],.047,.135,.017,0x3a2214,M.skin);
  for(const s of[-1,1]){const bp=[];for(let i=0;i<=4;i++){const x=s*lerp(.022,.088,i/4),y=lerp(.168,.162,i/4)+Math.sin(i/4*PI)*.006;bp.push([x,y,sZ(x,y)+.004]);}mesh(taperG(bp,.011,.007,8,5),M.brow,0,0,0,head);
    mesh(Sph(.03,10,8),M.skin,s*.118,.12,0,head).scale.set(.42,1,.75);}
  mesh(Box(.022,.065,.03),M.skin,0,.118,sZ(0,.118)+.004,head,-.28,0,0);mesh(Sph(.019,10,8),M.skin,0,.09,sZ(0,.09)+.012,head).scale.set(1.1,.9,1);for(const s of[-1,1])mesh(Sph(.012,8,6),M.skin,s*.017,.085,sZ(.017,.085)+.004,head);
  mesh(Sph(.027,10,8),M.lip,0,.058,sZ(0,.058)-.004,head,0,0,0,false).scale.set(1.3,.3,.42);mesh(Sph(.027,10,8),M.lip,0,.048,sZ(0,.048)-.005,head,0,0,0,false).scale.set(1.2,.36,.42);
  // pelo rizado y abundante (melena tipo mullet): rizos individuales
  const top=[],back=[];const HC=[0,.15,-.015],HR=[.148,.15,.158];
  for(let i=0;i<380;i++){const u=RND()*2-1,a=RND()*TAU,r=Math.sqrt(1-u*u);const n=[r*Math.cos(a),u,r*Math.sin(a)];
    const face=n[2]>.3&&n[1]<.42,side=Math.abs(n[0])>.55;if(face)continue;if(n[1]<-.12&&!(n[2]<-.25)&&!(side&&n[1]>-.2&&n[2]<.1))continue;if(n[1]<-.88)continue;
    const kk=.96+RND()*.12,px=HC[0]+n[0]*HR[0]*kk,py=HC[1]+n[1]*HR[1]*kk,pz=HC[2]+n[2]*HR[2]*kk;const sz=rr(.024,.038)*(n[1]>.5?1.15:1);
    const g=new THREE.IcosahedronGeometry(sz,1);g.scale(rr(.8,1.25),rr(.8,1.2),rr(.8,1.25));g.rotateX(RND()*3);g.rotateY(RND()*3);const isB=n[1]<-.05&&n[2]<.1;g.translate(px,py-(isB?.08:0),pz-(isB?-.1:0));const shade=rr(.018,.035);
    (isB?back:top).push(part(g,new THREE.Color(shade,shade*.75,shade*.62)));}
  for(let i=0;i<9;i++){const x=-.1+i*.025;const g=new THREE.IcosahedronGeometry(rr(.022,.03),1);g.translate(x,.235-Math.abs(x)*.4+rr(-.012,.012),.118-Math.abs(x)*.35);top.push(part(g,new THREE.Color(.025,.019,.015)));}
  M.hairBase=std('#120c0a',0,.95);M.hairBase.userData.real=1;{const c1=mesh(new THREE.SphereGeometry(.146,24,14,0,TAU,0,PI*.5),M.hairBase,0,.15,-.012,head,-.42,0,0);c1.scale.set(1.0,1.02,1.06);keep(c1);const c2=mesh(new THREE.SphereGeometry(.142,20,12,PI+.55,PI-1.1,PI*.3,PI*.42),M.hairBase,0,.13,-.02,head);c2.scale.set(1.02,1,1.05);keep(c2);}
  keep(mesh(merge(top),M.hair,0,0,0,head));const hb=grp();hb.position.set(0,.08,-.1);head.add(hb);H.hairB=hb;keep(mesh(merge(back),M.hair,0,0,0,hb));
  // brazos: mangas anchas y caídas, piel, manos
  for(const A of[H.RA,H.LA]){mesh(Sph(.062,12,10),M.skin,0,-.02,0,A.sh);mesh(limbL(.34,.062,.058,.05),M.skin,0,0,0,A.sh);keep(mesh(lathe([[.084,-.24],[.09,-.23],[.094,-.08],[.098,0],[.085,.06],[.04,.1]],18,1,1),M.shirtP,0,0,0,A.sh));mesh(Cyl(.086,.086,.012,18),M.collar,0,-.238,0,A.sh);
    mesh(Sph(.05,10,8),M.skin,0,0,0,A.el);mesh(limbL(.3,.05,.048,.039),M.skin,0,0,0,A.el);fist(A.wr,.045,M.skin,A.side);}
  // piernas: jeans anchos con dobladillo y tenis blancos de suela de goma
  for(const L of[H.LL,H.RL]){keep(mesh(limbL(.44,.122,.118,.112),M.jeans,0,0,0,L.th));keep(mesh(limbL(.4,.114,.116,.12),M.jeans,0,0,0,L.kn));mesh(band(.12,.126,.06,16),M.jeansP,0,-.335,0,L.kn);sneaker(L,M);}
  H.capeC=null;H.skinG={};}
const HCFG_CH={scale:.92,shX:.31,legX:.12,thR:.12,uaR:.07,chestR:.21,backR:.15,pelR:.22};
function buildChelo(){const H=rig2(HCFG_CH);H.tiers=[];H.tierRefs=[];for(let k=0;k<7;k++){const a=mkAxe(k);a.rotation.z=PI;H.RA.wr.add(a);H.tiers[k]=[a];H.tierRefs[k]=a.userData.refs;}H.trailC=[1,.7,.3];H.elR=1.5;dressChelo(H);H.root.traverse(o=>{if(o.isMesh)o.userData.keep=1;});return H;}
// sustituye la construcción de héroes para incluir a Chelo
buildHeroes=function(){hmats();HEROES.espadachin=buildKnight();HEROES.arquera=buildArcher();HEROES.mago=buildMage();HEROES.troll=buildTroll();HEROES.chelo=buildChelo();
  CLASS_IDS.forEach(id=>{heroAnkles(HEROES[id]);bake(HEROES[id].root);});CLASS_IDS.forEach(id=>{if(id!=='chelo')extendTiers(HEROES[id],id);});
  CLASS_IDS.forEach(id=>{HEROES[id].root.visible=false;HEROES[id].id=id;setTier(HEROES[id],PROG[id].w);});initSkins();};

// ------------------------------------------------ aspectos desbloqueables
const SKINS=[{id:'base',n:'Original',ic:'👕',d:'Camiseta de la academia, jeans y tenis.',req:()=>true,rq:''},
  {id:'vikingo',n:'Vikingo medieval',ic:'🛡️',d:'Jubón de cuero con malla, pieles y botas.',req:()=>(STATS.cheloK||0)>=50,rq:'Derrota 50 enemigos con Chelo'},
  {id:'robot',n:'Robótico',ic:'🤖',d:'Placas de acero, visor y circuitos de luz.',req:()=>(STATS.cheloK||0)>=150,rq:'Derrota 150 enemigos con Chelo'},
  {id:'neon',n:'Futurista neón',ic:'🌐',d:'Traje negro con líneas de neón rojo y verde.',req:()=>PROG.chelo.lvl>=70,rq:'Lleva a Chelo al nivel 70'},
  {id:'infernal',n:'Infernal',ic:'🔥',d:'Piel de ceniza y grietas de lava.',req:()=>(STATS.cheloBoss||0)>=3,rq:'Derrota 3 jefes con Chelo'},
  {id:'dorado',n:'Leyenda dorada',ic:'👑',d:'Todo de oro, con aura de sol.',req:()=>(STATS.cheloK||0)>=500,rq:'Derrota 500 enemigos con Chelo'}];
function initSkins(){const H=HEROES.chelo;if(!H||H.skinInit)return;H.skinInit=1;const M=H.cm,G=H.skinG;const T=cheloTex();
  M.base={};for(const k of['shirt','shirtP','jeans','jeansP','shoe','suede','skin','collar']){const m=M[k];M.base[k]={c:m.color.clone(),map:m.map,met:m.metalness,rough:m.roughness,em:m.emissive.clone(),ei:m.emissiveIntensity};}
  const mk=()=>{const g=grp();return g;};
  // vikingo: pieles en hombros, cinturón con hebilla y brazales
  G.vikingo=[];{const fur=std('#6a5038',0,1),lea=std('#4a2e18',0,.8),gold=std('#c8a040',.8,.3);const f=mk();mesh(lathe([[.3,.42],[.32,.44],[.27,.56],[.17,.64],[.15,.62]],22,1.12,.92),fur,0,0,0,f);H.torso.add(f);G.vikingo.push(f);
    const b=mk();mesh(band(.245,.25,.07,20,1.12,.88,.02),lea,0,.11,0,b);mesh(new THREE.TorusGeometry(.04,.012,6,14),gold,0,.08,.225,b);H.hips.add(b);G.vikingo.push(b);
    for(const A of[H.RA,H.LA]){const g=mk();mesh(lathe([[.05,-.27],[.06,-.26],[.064,-.08],[.054,-.06]],14),lea,0,0,0,g);A.el.add(g);G.vikingo.push(g);}}
  // robot: visor, placas en pecho, hombros y rodillas
  G.robot=[];{const met=std('#a8b0ba',.9,.25),glow=new THREE.MeshBasicMaterial({color:0x40e8ff});const v=mk();mesh(new THREE.TorusGeometry(.125,.022,6,24,PI*.75),met,0,.135,.02,v,0,0,PI*.125).scale.set(1,1,1.15);mesh(Box(.15,.022,.02),glow,0,.135,.142,v,0,0,0,false);H.head.add(v);G.robot.push(v);
    const c=mk();mesh(Box(.26,.2,.04),met,0,.36,.19,c,-.08,0,0);mesh(Sph(.03,10,8),glow,0,.38,.215,c,0,0,0,false);H.torso.add(c);G.robot.push(c);
    for(const A of[H.RA,H.LA]){const g=mk();mesh(new THREE.SphereGeometry(.1,12,8,0,TAU,0,PI*.5),met,0,.02,0,g);A.sh.add(g);G.robot.push(g);}
    for(const L of[H.LL,H.RL]){const g=mk();mesh(Sph(.08,10,8),met,0,0,.08,g).scale.set(1,1,.6);L.kn.add(g);G.robot.push(g);}}
  // neón: hombreras de luz y visor holográfico
  G.neon=[];{const gr=new THREE.MeshBasicMaterial({color:0x9aff7a}),rd=new THREE.MeshBasicMaterial({color:0xff2a3a});const v=mk();mesh(Box(.17,.03,.02),new THREE.MeshBasicMaterial({color:0xff2a3a,transparent:true,opacity:.75}),0,.135,.145,v,0,0,0,false);H.head.add(v);G.neon.push(v);
    const c=mk();for(const s of[-1,1])mesh(Box(.012,.5,.012),s>0?gr:rd,s*.12,.3,.2,c,0,0,0,false);H.torso.add(c);G.neon.push(c);}
  // infernal: cuernos y brasas
  G.infernal=[];{const hn=std('#2a1810',0,.6);const h=mk();for(const s of[-1,1])mesh(taperG([[s*.08,.2,.04],[s*.15,.29,.0],[s*.17,.38,-.07]],.03,.006,10,6),hn,0,0,0,h);H.head.add(h);G.infernal.push(h);}
  // dorado: aura
  G.dorado=[];{const a=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd060,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));a.scale.set(2.4,3.2,1);a.position.y=.9;H.rig.add(a);G.dorado.push(a);}
  for(const k in G)G[k].forEach(o=>o.visible=false);applySkin(STATS.cheloSkin||'base');}
function setMat(m,o){const b=o.base;m.color.copy(o.c||b.c);m.map=o.map!==undefined?o.map:b.map;m.metalness=o.met!==undefined?o.met:b.met;m.roughness=o.rough!==undefined?o.rough:b.rough;m.emissive.copy(o.em||b.em);m.emissiveIntensity=o.ei!==undefined?o.ei:b.ei;m.needsUpdate=true;}
function applySkin(id){const H=HEROES.chelo;if(!H||!H.cm.base)return;const M=H.cm,B=M.base,T=cheloTex(),C=c=>col(c);
  for(const k in B)setMat(M[k],{base:B[k]});
  const S={vikingo:{shirt:{c:C(0xffffff),map:T.chain,rough:.8},shirtP:{c:C('#5a3a22')},collar:{c:C('#3a2414')},jeans:{c:C('#3a2a1e'),map:null},jeansP:{c:C('#2a1e14')},shoe:{c:C('#5a3e28')},suede:{c:C('#7a5a3a')}},
    robot:{shirt:{c:C(0xffffff),map:T.robot,met:.85,rough:.3,em:C(0x0a3040),ei:.4},shirtP:{c:C('#8c939c'),met:.85,rough:.3},collar:{c:C('#4a5058'),met:.8},jeans:{c:C('#3a3f46'),map:null,met:.7,rough:.35},jeansP:{c:C('#2a2e34'),met:.7},shoe:{c:C('#5a6068'),met:.8},suede:{c:C('#40e8ff'),em:C(0x40e8ff),ei:.8}},
    neon:{shirt:{c:C(0xffffff),map:T.neon,em:C(0x200808),ei:.3},shirtP:{c:C('#0e0e12')},collar:{c:C('#ff2a3a'),em:C(0xff2a3a),ei:.6},jeans:{c:C('#121216'),map:null},jeansP:{c:C('#9aff7a'),em:C(0x9aff7a),ei:.8},shoe:{c:C('#ffffff'),em:C(0x9aff7a),ei:.25},suede:{c:C('#ff2a3a'),em:C(0xff2a3a),ei:.6}},
    infernal:{shirt:{c:C(0xffffff),map:T.lava,em:C(0xff4a00),ei:.35},shirtP:{c:C('#1a1210')},collar:{c:C('#ff5a10'),em:C(0xff5a10),ei:.8},jeans:{c:C('#1a1412'),map:null},jeansP:{c:C('#ff5a10'),em:C(0xff5a10),ei:.6},skin:{c:C('#7a5446')},shoe:{c:C('#2a1a14')},suede:{c:C('#ff6a10'),em:C(0xff6a10),ei:.5}},
    dorado:{shirt:{c:C('#ffd060'),map:null,met:.9,rough:.25,em:C(0x402800),ei:.3},shirtP:{c:C('#e8b840'),met:.9,rough:.25},collar:{c:C('#fff0a0'),met:.9},jeans:{c:C('#c89a30'),map:null,met:.85,rough:.3},jeansP:{c:C('#a07820'),met:.85},shoe:{c:C('#fff2c0'),met:.9,rough:.2},suede:{c:C('#ffd060'),met:.9}}}[id]||{};
  for(const k in S)setMat(M[k],Object.assign({base:B[k]},S[k]));for(const k in H.skinG)H.skinG[k].forEach(o=>o.visible=k===id);H.skin=id;}

// ------------------------------------------------ desbloqueo
function unlockChelo(silent){if(STATS.cheloOK)return;STATS.cheloOK=1;const best=Math.max(...['espadachin','arquera','mago','troll'].map(k=>PROG[k].lvl));const p=PROG.chelo;p.lvl=Math.max(50,best);p.w=Math.max(p.w,3);p.sk=Array.from(new Set(p.sk.concat([3,4])));p.sp+=p.lvl-1;setTier(HEROES.chelo,p.w);
  if(!silent){showMsg('🪓 ¡CHELO SE UNE A TU AVENTURA!',3.5);toast('🔓 Nuevo héroe desbloqueado: Chelo, el guerrero del hacha (elígelo en el menú)','g');CAMS(.6);try{saveNow();}catch(e){}}}
let _chT=0;function checkCheloUnlock(dt){_chT-=dt;if(_chT>0)return;_chT=1;if(!STATS.cheloOK&&FINAL.dead&&hellKills()>=7)unlockChelo();}
{const _ml=misList;misList=function(){const L=_ml();if(PIT.unlocked)L.push({k:'chelo',t:'Recompensa final: Chelo, el guerrero del hacha, se une a ti',d:!!STATS.cheloOK});return L;};}

// ------------------------------------------------ menú: tarjeta bloqueada, selector de aspectos
{const st=document.createElement('style');st.textContent=`.heroes{grid-template-columns:repeat(5,1fr)!important}.hcard.lock img{filter:brightness(.25) grayscale(1)}.hcard.lock::after{content:'🔒';position:absolute;top:34%;left:50%;transform:translate(-50%,-50%);font-size:30px}
.skins{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.skins button{background:#241b2a;border:1px solid var(--line);color:#e9dcc0;border-radius:9px;padding:6px 9px;font-weight:700;font-size:12px;cursor:pointer}.skins button.on{border-color:#ffd76a;color:#ffd76a;background:#3a2c1a}.skins button.lk{opacity:.5}`;document.head.appendChild(st);}
{const _bm=buildMenu;buildMenu=function(){_bm();updCheloCard();};}
function updCheloCard(){const c=document.querySelector('.hcard[data-h="chelo"]');if(c)c.classList.toggle('lock',!cheloOK());}
{const _ph=pickHero;pickHero=function(id){_ph(id);updCheloCard();if(id!=='chelo')return;const d=$('heroDet');if(!d)return;
  const box=document.createElement('div');box.className='abil';box.style.gridColumn='1 / -1';
  if(!cheloOK())box.innerHTML='<b>🔒 Héroe bloqueado</b>Termina la aventura para desbloquearlo: derrota a Malvor y a los 7 jefes del Pozo del Infierno.'+(PIT.unlocked?` <br><small>Jefes del Infierno: ${hellKills()}/7</small>`:'');
  else box.innerHTML='<b>🎨 Aspectos</b><div class="skins">'+SKINS.map(s=>{const ok=s.req();return `<button data-s="${s.id}" class="${ok?'':'lk'} ${HEROES.chelo.skin===s.id?'on':''}" title="${ok?s.d:s.rq}">${ok?s.ic:'🔒'} ${s.n}</button>`;}).join('')+'</div><small>'+SKINS.filter(s=>!s.req()).map(s=>'🔒 '+s.n+': '+s.rq).join(' · ')+'</small>';
  d.appendChild(box);box.querySelectorAll('button').forEach(b=>b.onclick=()=>{const s=SKINS.find(x=>x.id===b.dataset.s);if(!s.req()){toast('🔒 '+s.rq,'r');return;}STATS.cheloSkin=s.id;applySkin(s.id);try{saveNow();}catch(e){}pickHero('chelo');});};}
{const _sg=startGame;startGame=function(){if(menuHero==='chelo'&&!cheloOK()){toast('🔒 Chelo se desbloquea al terminar la aventura (Malvor + 7 jefes del Infierno)','r');return;}_sg();};}
{const _pa=previewAttack;previewAttack=function(){if(P.cls==='chelo'){PV.atk={kind:'melee',stage:3,t:0,dur:MELEE.chelo[3].dur*1.3,from:Object.assign({},RESTS.chelo)};PV.next=6;return;}_pa();};}
{const _as=applySave;applySave=function(d){const r=_as(d);try{if(HEROES.chelo){setTier(HEROES.chelo,PROG.chelo.w);applySkin(STATS.cheloSkin||'base');}updCheloCard();}catch(e){}return r;};}
ultUnlocked=(function(_u){return function(){return P.cls==='chelo'?true:_u();};})(ultUnlocked);

// ------------------------------------------------ pasiva, estadísticas, muertes
{const _hs=heroStats;heroStats=function(id){const s=_hs(id);if(id==='chelo'){if(CH.sun>0)s.dmg*=1.5;if(CH.noon>0){s.dmg*=1.5;s.red=1-(1-s.red)*.6;}}return s;};}
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){const was=e&&e.state==='dead';const r=_de(e,dmg,o);if(P.cls==='chelo'&&e&&!was&&e.state==='dead'&&!(e.T&&e.T.animal)){STATS.cheloK=(STATS.cheloK||0)+1;if(e.T&&e.T.boss)STATS.cheloBoss=(STATS.cheloBoss||0)+1;
  if(P.alive&&P.stats){P.hp=Math.min(P.stats.maxHp,P.hp+P.stats.maxHp*.05);P.mana=Math.min(P.stats.maxMana,P.mana+6);}const nw=SKINS.find(s=>s.req()&&!(STATS.cheloSeen||[]).includes(s.id));if(nw){STATS.cheloSeen=(STATS.cheloSeen||[]).concat(nw.id);if(nw.id!=='base')toast('🎨 Nuevo aspecto de Chelo: '+nw.n,'g');}}return r;};}
{const _hp=hurtPlayer;hurtPlayer=function(...a){const r=_hp.apply(this,a);if(P.cls==='chelo')P.kv.multiplyScalar(.2);return r;};}
{const _mh=meleeHit;meleeHit=function(reach,arcCos,mult,o={}){const any=_mh(reach,arcCos,mult,o);if(any&&P.cls==='chelo'&&CH.sun>0){const fx=Math.sin(P.yaw),fz=Math.cos(P.yaw),x=P.pos.x+fx*2,z=P.pos.z+fz*2;aoe(x,z,3,.8*P.stats.specMul,{burn:3,kb:3,col:'#ffb040'});for(let i=0;i<30;i++)emit(big,x+rr(-1,1),P.pos.y+rr(.3,1.5),z+rr(-1,1),rr(-3,3),rr(1,4),rr(-3,3),.5,1,.6,.15,-1,1);}return any;};}

// ------------------------------------------------ especial: hacha boomerang
{const _sp=specPress;specPress=function(){if(P.cls!=='chelo')return _sp();if(mode!=='play'||!P.alive||P.dodge||(P.atk&&(P.atk.kind==='spec'||P.atk.kind==='skill'))||CH.thrown)return;if(ST.disarm>0)return;
  const cost=P.stats.specCost;if(P.mana<cost){lowBar('mpB');showMsg('Necesitas '+cost+' de maná',1.4);return;}P.mana-=cost;const iy=inputDirYaw();if(iy!==null)P.yaw=iy;else{P.yaw=CAM.yaw;autoTarget(16);}P.atk={kind:'spec',t:0,dur:.62,done:{},hits:0};};}
{const _us=updSpecial;updSpecial=function(A,p,dt){if(P.cls!=='chelo')return _us(A,p,dt);if(p>=.42&&!A.done.t){A.done.t=true;throwAxe();}if(p>=1)P.atk=null;};}
function throwAxe(){const H=P.H,src=H.tiers[H.tier][0];H.RA.wr.getWorldPosition(_v1);const g=src.clone(true);g.scale.setScalar(H.root.scale.x*1.1);g.position.copy(_v1);scene.add(g);H.tiers[H.tier].forEach(o=>o.visible=false);
  CH.thrown={g,x:_v1.x,y:_v1.y,z:_v1.z,dx:Math.sin(P.yaw),dz:Math.cos(P.yaw),d:0,st:'out',hit:new Set(),spin:0};CAMS(.15);}
function updThrown(dt){const T=CH.thrown;if(!T)return;const H=P.H,m=P.stats.specMul;T.spin+=dt*22;
  if(T.st==='out'){const sp=27*dt;T.x+=T.dx*sp;T.z+=T.dz*sp;T.d+=sp;const gy=heightAt(T.x,T.z)+1.1;T.y=lerp(T.y,gy,1-Math.exp(-6*dt));if(T.d>=17||(T.d>2&&axeBlocked(T.x,T.z))){T.st='back';T.hit.clear();}}
  else{H.RA.wr.getWorldPosition(_v1);const dx=_v1.x-T.x,dy=_v1.y-T.y,dz=_v1.z-T.z,d=Math.hypot(dx,dy,dz);const sp=Math.min(d,34*dt);T.x+=dx/d*sp;T.y+=dy/d*sp;T.z+=dz/d*sp;
    if(d<.9){scene.remove(T.g);CH.thrown=null;setTier(H,H.tier);CAMS(.25);for(let i=0;i<20;i++)emit(sparks,_v1.x,_v1.y,_v1.z,rr(-3,3),rr(0,3),rr(-3,3),.35,1,.8,.4,8,1);showMsg('🪓',.3);return;}}
  T.g.position.set(T.x,T.y,T.z);T.g.rotation.set(PI/2,0,0);T.g.rotateY(-T.spin);
  if(RND()<.8)emit(soft,T.x,T.y,T.z,0,0,0,.25,.9,.8,.6,0,0);
  forTargets(T.x,T.z,1.7,(h,dd)=>{if(T.hit.has(h.o))return;T.hit.add(h.o);const r=rollDmg(P.stats.dmg*(T.st==='out'?2:1.6)*m);applyHit(h,r.v,{kx:T.dx,kz:T.dz,kb:5,heavy:true,crit:r.crit});weaponFx(h);hitstop=Math.max(hitstop,.04);CAMS(.2);
    for(let i=0;i<14;i++)emit(sparks,h.o.x,(h.o.y||0)+1.2,h.o.z,rr(-4,4),rr(0,4),rr(-4,4),.4,1,.75,.35,10,1);});}
function axeBlocked(x,z){const p={x,z};const t=collide(p,.3);return Math.hypot(p.x-x,p.z-z)>.05||!!t;}
{const _ap=attackPress;attackPress=function(){if(P.cls==='chelo'&&CH.thrown){if(CH.thrown.st==='out'){CH.thrown.st='back';CH.thrown.hit.clear();showMsg('🪃 ¡Vuelve!',.5);}return;}return _ap();};}

// ------------------------------------------------ habilidades
{const _kp=skillPress;skillPress=function(slot){if(P.cls==='chelo'&&CH.thrown){showMsg('Primero recupera el hacha (ataque)',.9);return;}_kp(slot);if(P.cls!=='chelo'||!P.atk||P.atk.kind!=='skill')return;const A=P.atk;
  if(A.sk==='grieta'){const iy=inputDirYaw();if(iy!==null)P.yaw=iy;else{P.yaw=CAM.yaw;autoTarget(16);}}
  if(A.sk==='relampago'){const L=ENEMIES.filter(e=>e.state!=='dead'&&e.state!=='gone'&&e.state!=='freed'&&!e.T.animal&&Math.hypot(e.x-P.pos.x,e.z-P.pos.z)<20).sort((a,b)=>Math.hypot(a.x-P.pos.x,a.z-P.pos.z)-Math.hypot(b.x-P.pos.x,b.z-P.pos.z)).slice(0,6);A.tg=L;A.dur=Math.max(.45,.18+.16*L.length);A.i=0;A.nt=.08;P.inv=A.dur+.3;}};}
function fissure(x0,z0,yaw,m){const fx=Math.sin(yaw),fz=Math.cos(yaw);for(let k=0;k<9;k++)CH.fx.push({kind:'erupt',t:-k*.07,x:x0+fx*(1.6+k*1.8),z:z0+fz*(1.6+k*1.8),m,yaw});}
const _ghostMat=new THREE.MeshBasicMaterial({color:0x80e8ff,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false});
function ghostAxe(){const g=mkAxe(Math.min(6,Math.max(3,P.H.tier%7)));const rm=[];g.traverse(o=>{if(o.isMesh)o.material=_ghostMat;if(o.isSprite)rm.push(o);});rm.forEach(o=>o.parent.remove(o));g.scale.setScalar(1.6);return g;}
{const _uk=updSkill;updSkill=function(A,p,dt){if(P.cls!=='chelo')return _uk(A,p,dt);const m=P.stats.specMul,H=P.H,fx=Math.sin(P.yaw),fz=Math.cos(P.yaw);
  switch(A.sk){
  case 'grieta':if(p>=.45&&!A.done.f){A.done.f=true;fissure(P.pos.x,P.pos.z,P.yaw,m);slamFx(P.pos.x+fx*1.6,P.pos.z+fz*1.6,2.5,[.55,.4,.3]);CAMS(.7);hitstop=.08;}break;
  case 'tiron':if(p>=.25&&!A.done.p){A.done.p=true;let n=0;forTargets(P.pos.x,P.pos.z,14,(h,dd)=>{if(h.k!=='e'||dd<1.5)return;const e=h.o,dx=P.pos.x-e.x,dz=P.pos.z-e.z;const k=e.T.boss?.15:Math.max(0,(dd-2.2)/dd);e.x+=dx*k;e.z+=dz*k;stunEnemy(e,1.2);n++;
      for(let i=0;i<12;i++){const t=i/12;emit(sparks,lerp(e.x,P.pos.x,t),P.pos.y+1.2,lerp(e.z,P.pos.z,t),0,0,0,.35,.7,.4,1,0,0);}});if(n)showMsg('🧲 ¡'+n+' atraído'+(n>1?'s':'')+'!',.9);CAMS(.4);}
    if(p<.25)for(let i=0;i<6;i++){const a=RND()*TAU,r=rr(4,13);emit(soft,P.pos.x+Math.cos(a)*r,P.pos.y+rr(.3,2),P.pos.z+Math.sin(a)*r,-Math.cos(a)*r*3,0,-Math.sin(a)*r*3,.3,.6,.3,.9,0,0);}
    if(p>=.55&&p<.9){H.body.rotation.y=(p-.55)/.35*TAU*1.5;}else H.body.rotation.y=0;
    if(p>=.7&&!A.done.s){A.done.s=true;meleeHit(4.2,-2,2.6*m,{heavy:true,kb:9,launch:4});const rg=showRing(P.pos.x,P.pos.z,4.2,.4);rg.m.material.color.set(0xb080ff);}break;
  case 'filosolar':if(!A.done.f&&p>=.5){A.done.f=true;CH.sun=12;refreshStats();showMsg('🔆 ¡FILO SOLAR! (12 s)',1.4);for(let i=0;i<60;i++)emit(big,P.pos.x,P.pos.y+2.2,P.pos.z,rr(-4,4),rr(1,6),rr(-4,4),.6,1,.7,.2,2,1);CAMS(.3);}break;
  case 'tormenta':if(p>=.4&&!A.done.f){A.done.f=true;let L=ENEMIES.filter(e=>e.state!=='dead'&&e.state!=='gone'&&e.state!=='freed'&&!e.T.animal&&Math.hypot(e.x-P.pos.x,e.z-P.pos.z)<22).sort((a,b)=>Math.hypot(a.x-P.pos.x,a.z-P.pos.z)-Math.hypot(b.x-P.pos.x,b.z-P.pos.z)).slice(0,8);
      if(!L.length){const t=computeAim();for(let i=0;i<6;i++){const a=i/6*TAU;L.push({x:t.x+Math.cos(a)*2.5,z:t.z+Math.sin(a)*2.5,fake:1});}}
      L.forEach((e,i)=>{const g=ghostAxe();scene.add(g);CH.fx.push({kind:'axefall',t:-i*.12,e,g,x:e.x,z:e.z,y:heightAt(e.x,e.z)+16,m});});showMsg('⚔️ ¡Tormenta de hachas!',.9);}break;
  case 'relampago':{A.nt-=dt;if(A.tg&&A.i<A.tg.length&&A.nt<=0){const e=A.tg[A.i++];A.nt=.16;if(e.state!=='dead'){const ox=P.pos.x,oz=P.pos.z,a=Math.atan2(P.pos.x-e.x,P.pos.z-e.z),d=e.R.r+.9;P.pos.x=e.x+Math.sin(a)*d;P.pos.z=e.z+Math.cos(a)*d;P.pos.y=heightAt(P.pos.x,P.pos.z);P.yaw=Math.atan2(e.x-P.pos.x,e.z-P.pos.z);
        boltLine(new THREE.Vector3(ox,heightAt(ox,oz)+1.2,oz),new THREE.Vector3(P.pos.x,P.pos.y+1.2,P.pos.z));const r=rollDmg(P.stats.dmg*3*m);damageEnemy(e,r.v,{kx:Math.sin(P.yaw),kz:Math.cos(P.yaw),kb:4,heavy:true,crit:r.crit,col:'#bfe8ff'});aoe(e.x,e.z,2.4,.8*m,{kb:3});if(e.state!=='dead'&&!e.T.boss)stunEnemy(e,1);
        for(let i=0;i<24;i++)emit(sparks,e.x,(e.y||0)+1.2,e.z,rr(-6,6),rr(0,6),rr(-6,6),.35,.75,.9,1,6,1);CAMS(.35);hitstop=Math.max(hitstop,.05);H.body.rotation.y=(A.i%2?1:-1)*.6;}}
      if(!A.tg||!A.tg.length){if(p<.6)tryMove(fx*30*dt,fz*30*dt);if(!A.done.f&&p>.5){A.done.f=true;meleeHit(3.5,-.2,2*m,{heavy:true,kb:6});}}
      if(p>=1)H.body.rotation.y=0;break;}
  case 'solimp':{const sunS=CH.sunM;if(!A.done.c){A.done.c=true;const g=new THREE.Mesh(new THREE.SphereGeometry(1,24,18),new THREE.MeshBasicMaterial({color:col('#ff5a00'),fog:false,transparent:true,opacity:.9}));mesh(new THREE.SphereGeometry(.72,18,12),new THREE.MeshBasicMaterial({color:col('#ffc040'),fog:false}),0,0,0,g,0,0,0,false);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa020,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.setScalar(4);g.add(gl);scene.add(g);CH.sunM=g;g.scale.setScalar(.01);
      let tx,tz;const L=ENEMIES.filter(e=>e.state!=='dead'&&e.state!=='gone'&&!e.T.animal&&Math.hypot(e.x-P.pos.x,e.z-P.pos.z)<24);if(L.length){let best=L[0],bs=-1;for(const e of L){const n=L.filter(o=>Math.hypot(o.x-e.x,o.z-e.z)<8).length;if(n>bs){bs=n;best=e;}}tx=best.x;tz=best.z;}else{tx=P.pos.x+fx*12;tz=P.pos.z+fz*12;}A.tx=tx;A.tz=tz;P.yaw=Math.atan2(tx-P.pos.x,tz-P.pos.z);}
    const g=CH.sunM;if(!g)break;if(p<.55){const q=p/.55;g.scale.setScalar(.2+q*1.6);g.position.set(P.pos.x,P.pos.y+3.6+q*.8,P.pos.z);if(RND()<.8)emit(big,g.position.x+rr(-2,2),g.position.y+rr(-2,2),g.position.z+rr(-2,2),0,0,0,.4,1,.75,.3,0,0);}
    else if(p<.82){const q=(p-.55)/.27,sx=P.pos.x,sz=P.pos.z,gy=heightAt(A.tx,A.tz);g.position.set(lerp(sx,A.tx,q),lerp(P.pos.y+4.4,gy+1,q)+Math.sin(q*PI)*3,lerp(sz,A.tz,q));g.scale.setScalar(1.8+q*.6);}
    else if(!A.done.b){A.done.b=true;scene.remove(g);CH.sunM=null;const x=A.tx,z=A.tz;aoe(x,z,11,6*m,{heavy:true,launch:8,burn:5,kb:10,col:'#ffd060'});novaFx(x,z,11);slamFx(x,z,11,[1,.6,.2]);const rg=showRing(x,z,11,.9);rg.m.material.color.set(0xffc040);
      for(let i=0;i<160;i++){const a=RND()*TAU,s=rr(4,22);emit(big,x,heightAt(x,z)+1,z,Math.cos(a)*s,rr(2,12),Math.sin(a)*s,rr(.6,1.2),1,rr(.5,.85),.15,4,1);}CAMS(1.2);hitstop=.16;CH.noon=15;refreshStats();showMsg('🌞 ¡SOL IMPERIAL! · Mediodía (15 s)',2);}
    break;}
  }
  if(p>=1){P.atk=null;H.body.position.y=.55;H.body.rotation.y=0;}};}
{const _up=ultPress;ultPress=function(){if(P.cls!=='chelo')return _up();if(mode!=='play'||!P.alive||P.dodge||CH.thrown)return;const U=ULT.chelo;if(ultCd>0){showMsg('⏳ '+U.n+': '+Math.ceil(ultCd)+' s',.8);return;}if(P.mana<U.cost){lowBar('mpB');showMsg('Necesitas '+U.cost+' de maná',1.2);return;}
  P.mana-=U.cost;ultCd=U.cd;P.inv=1.8;P.atk={kind:'skill',sk:'solimp',t:0,dur:SK_DUR.solimp,done:{},hit:new Set()};};}
function updCheloFx(dt){for(let i=CH.fx.length-1;i>=0;i--){const f=CH.fx[i];f.t+=dt;if(f.t<0)continue;
    if(f.kind==='erupt'){if(!f.done){f.done=1;const gy=heightAt(f.x,f.z);aoe(f.x,f.z,2.3,1.6*f.m,{heavy:true,launch:7,kb:4,col:'#ffb060'});const sp=grp();sp.position.set(f.x,gy,f.z);scene.add(sp);const sm=std('#6a5a4e',0,.9,{flatShading:true});
        for(let k=0;k<5;k++){const a=RND()*TAU,r=RND()*.9;mesh(Cone(rr(.25,.45),rr(1.2,2.4),5),sm,Math.cos(a)*r,0,Math.sin(a)*r,sp,rr(-.3,.3),RND()*3,rr(-.3,.3));}
        const cr=new THREE.Mesh(new THREE.PlaneGeometry(.6,2.2),new THREE.MeshBasicMaterial({color:0xff6a10,transparent:true,opacity:.85,depthWrite:false}));cr.rotation.set(-PI/2,0,-f.yaw);cr.position.set(f.x,gy+.06,f.z);scene.add(cr);f.sp=sp;f.cr=cr;sp.scale.y=.01;
        for(let k=0;k<26;k++)emit(soft,f.x,gy+.3,f.z,rr(-3,3),rr(3,8),rr(-3,3),.7,.5,.4,.32,10,2);for(let k=0;k<12;k++)emit(sparks,f.x,gy+.3,f.z,rr(-3,3),rr(4,9),rr(-3,3),.5,1,.6,.2,12,1);CAMS(.25);}
      const q=f.t;f.sp.scale.y=q<.15?q/.15:q<1.6?1:Math.max(.01,1-(q-1.6)/.5);f.cr.material.opacity=Math.max(0,.85-q*.3);if(q>2.2){scene.remove(f.sp);scene.remove(f.cr);CH.fx.splice(i,1);}}
    else if(f.kind==='axefall'){if(f.e&&!f.e.fake&&f.e.state!=='dead'&&!f.hitd){f.x=f.e.x;f.z=f.e.z;}const gy=heightAt(f.x,f.z);
      if(!f.hitd){f.y-=dt*34;f.g.position.set(f.x,f.y+.6,f.z);f.g.rotation.set(0,f.t*3,f.t*14);if(f.y<=gy+.2){f.hitd=1;f.ht=f.t;f.g.position.y=gy+1.1;f.g.rotation.set(0,f.t*3,PI*.85);aoe(f.x,f.z,3.2,2.4*f.m,{heavy:true,stun:1.2,kb:6,launch:3,col:'#9ae8ff'});
        slamFx(f.x,f.z,3.2,[.6,.9,1]);const rg=showRing(f.x,f.z,3.2,.35);rg.m.material.color.set(0x80e8ff);for(let k=0;k<30;k++)emit(sparks,f.x,gy+.4,f.z,rr(-6,6),rr(2,9),rr(-6,6),.6,.6,.9,1,12,1);CAMS(.35);}}
      else if(f.t-f.ht>.9){_ghostMat.opacity=.6;scene.remove(f.g);CH.fx.splice(i,1);}}}}
// pose de Chelo en especial y habilidades (antes de la física de ropa)
function cheloPose(H,S,dt){const A=S.atk;
  if(H.hairB){const tg=-(.08*(S.move||0)+.18*(S.run||0))+Math.sin(H.phase*2)*.05*(S.move||0);H.hairV=(H.hairV||0)+((tg-H.hairB.rotation.x)*60-(H.hairV||0)*8)*Math.max(dt,0);H.hairB.rotation.x+=H.hairV*Math.max(dt,0);H.hairB.rotation.x=clamp(H.hairB.rotation.x,-.5,.3);}
  if(!A||!S.pos)return;const p=A.t/A.dur;let R=null,L=null;
  if(A.kind==='spec'){R=p<.35?{x:-2.7,y:-.4,z:.3,w:.4}:{x:-1.3,y:.15,z:0,w:1.45};L={x:-1,y:-.3,z:.1};}
  else if(A.kind==='skill'){switch(A.sk){
    case 'grieta':R=p<.42?{x:-3,y:-.2,z:0,w:.85}:{x:-.4,y:.05,z:0,w:1.65};L=p<.42?{x:-2.9,y:.2,z:0}:{x:-.6,y:.1,z:0};H.torso.rotation.x=p<.42?-.15:.45;break;
    case 'tiron':R=p<.55?{x:-2.2,y:-.4,z:.3,w:1}:{x:-1.5,y:-1.6,z:.2,w:1.4};L=p<.55?{x:-1.55,y:-.1,z:-.1}:{x:-.6,y:.3,z:.1};break;
    case 'filosolar':R={x:-3.05,y:0,z:-.15,w:1.6};L={x:-2.8,y:-.2,z:.1};break;
    case 'tormenta':R={x:-2.9,y:-.2,z:.2,w:1.2};L={x:-2.9,y:.2,z:-.2};break;
    case 'relampago':R={x:-1.4,y:(A.i%2?1.3:-1.6),z:.2,w:1.4};L={x:-.8,y:.4,z:.2};break;
    case 'solimp':R=p<.55?{x:-3.1,y:-.1,z:0,w:1.5}:{x:-1.2,y:.1,z:0,w:1.4};L=p<.55?{x:-3.1,y:.1,z:0}:{x:-1.4,y:-.1,z:0};break;}}
  if(R){H.RA.sh.rotation.set(R.x,R.y,R.z);H.RA.wr.rotation.x=R.w;}if(L)H.LA.sh.rotation.set(L.x,L.y,L.z);}
// actualización por cuadro
{const _upl=updPlayer;updPlayer=function(dt){_upl(dt);checkCheloUnlock(dt);if(P.cls!=='chelo'){if(CH.thrown){scene.remove(CH.thrown.g);CH.thrown=null;}return;}
  updThrown(dt);updCheloFx(dt);if(CH.sun>0){CH.sun-=dt;if(P.H.tip&&RND()<.7){P.H.tip.getWorldPosition(_v1);emit(big,_v1.x,_v1.y,_v1.z,rr(-.5,.5),rr(.5,2),rr(-.5,.5),.4,1,.6,.15,-1,1);}if(CH.sun<=0)refreshStats();}
  if(CH.noon>0){CH.noon-=dt;if(RND()<.5)emit(sparks,P.pos.x+rr(-.5,.5),P.pos.y+rr(.3,2.2),P.pos.z+rr(-.5,.5),0,1.5,0,.5,1,.85,.4,0,0);if(CH.noon<=0){refreshStats();showMsg('El mediodía se desvanece',1);}}
  if(HEROES.chelo.skin==='infernal'&&RND()<.25)emit(soft,P.pos.x+rr(-.3,.3),P.pos.y+rr(.3,1.8),P.pos.z+rr(-.3,.3),0,1.2,0,.5,1,.4,.1,-1,0);};}
