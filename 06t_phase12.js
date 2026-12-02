// =====================================================================
//  FASE 12 · GRÁFICOS (niebla por altura, materiales PBR con detalle,
//  sombras y luz), CABEZA REALISTA DE VHARZUL, MINOTAURO DEL ALTAR,
//  TIBURÓN DEL LAGO ESPEJO, ERUPCIÓN DEL VOLCÁN, EMBOSCADAS EN LAS
//  CASAS DE LA CIUDADELA Y CASCADAS DE LAVA EN LA CUEVA
// =====================================================================
// ---------- niebla por altura: los valles se llenan de bruma ----------
THREE.ShaderChunk.fog_pars_vertex='#ifdef USE_FOG\n varying float fogDepth;varying float vFogY;\n#endif';
THREE.ShaderChunk.fog_vertex='#ifdef USE_FOG\n fogDepth = - mvPosition.z;vec3 _fv=mvPosition.xyz-viewMatrix[3].xyz;vFogY=dot(vec3(viewMatrix[0].y,viewMatrix[1].y,viewMatrix[2].y),_fv);\n#endif';
THREE.ShaderChunk.fog_pars_fragment='#ifdef USE_FOG\n uniform vec3 fogColor;varying float fogDepth;varying float vFogY;\n #ifdef FOG_EXP2\n uniform float fogDensity;\n #else\n uniform float fogNear;uniform float fogFar;\n #endif\n#endif';
THREE.ShaderChunk.fog_fragment='#ifdef USE_FOG\n #ifdef FOG_EXP2\n float hk=mix(1.9,.55,smoothstep(-2.,26.,vFogY));float fogFactor=1.0-exp(-fogDensity*fogDensity*hk*fogDepth*fogDepth);\n #else\n float fogFactor=smoothstep(fogNear,fogFar,fogDepth);\n #endif\n gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);\n#endif';

// ---------- materiales más realistas y mejor luz ----------
function graphicsUpgrade(){
  const conv=new Map();
  scene.traverse(o=>{if(!o.isMesh||!o.material||Array.isArray(o.material))return;const m=o.material;
    if(m===vegMat||(m.vertexColors&&m.map))return;if(m.isMeshLambertMaterial&&m.map&&!o.isInstancedMesh){if(!conv.has(m)){const c=m.color||new THREE.Color(1,1,1),sat=Math.max(c.r,c.g,c.b)-Math.min(c.r,c.g,c.b);
        const n=new THREE.MeshStandardMaterial({map:m.map||null,color:m.color?m.color.clone():0xffffff,vertexColors:m.vertexColors,roughness:.9,metalness:0,side:m.side,transparent:m.transparent,opacity:m.opacity,alphaTest:m.alphaTest});
        if(m.onBeforeCompile&&m.onBeforeCompile.toString().length>40&&m!==vegMat){conv.set(m,m);return;}const big=m===vegMat||(m.vertexColors&&m.map);if(!(big&&isTouch))realSkin(n,big?8:sat<.12?3:8);conv.set(m,n);}o.material=conv.get(m);}});
  for(const id in HEROES)HEROES[id].root.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial&&!o.material.transparent)realSkin(o.material,o.material.metalness>.45?7:8);});
  renderer.toneMappingExposure=1.08;hemi.color.set(0x8c94d4);hemi.groundColor.set(0x3a2c22);
  sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;if(sun.shadow.radius!==undefined)sun.shadow.radius=2.5;
  const rim=new THREE.DirectionalLight(0x6a7ac8,.35);rim.position.set(-SUN_DIR.x,.5,-SUN_DIR.z);scene.add(rim);applyQuality();}

// ---------- VHARZUL: cabeza de víbora realista (se conserva la corona) ----------
function viperHead(R){const H=R.head;const keep=H.children.filter(c=>c.isMesh&&(c.geometry.type==='ShapeGeometry'||(c.material&&c.material.color&&(c.material.color.getHexString()==='2a2018'||c.material.color.getHexString()==='1a2a12'))));
  H.children.slice().forEach(c=>{if(!keep.includes(c))H.remove(c);});
  const sk=vM('#3a5a2a',{roughness:.45}),plate=vM('#24381a',{roughness:.4}),lip=vM('#c8c088',{roughness:.5}),mouth=std('#8a2a3a',0,.5),fang=std('#f6f2e2',0,.2),gold=std('#e0a820',.1,.15),dk=basic(0x050505);
  const shade=(x,y,z)=>{if(y<-.12)return [1.55,1.5,1.1];const stripe=Math.abs(y-.05+z*.12)<.05&&z<.5&&Math.abs(x)>.3;return stripe?[.25,.25,.18]:[.9+.2*Math.sin(x*14+z*9),1,.88];};
  mesh(vcol(loftG([[-.6,.02,.42,.32],[-.25,.06,.6,.36],[.15,.05,.6,.33],[.55,.0,.46,.25],[.85,-.04,.3,.17],[1.02,-.06,.16,.1],[1.08,-.07,.06,.05]],20),shade),sk,0,0,0,H);
  // placas de la cabeza y escamas supraoculares
  for(let r=0;r<4;r++)for(let c=-2;c<=2;c++){if(Math.abs(c)>3-r)continue;mesh(new THREE.CylinderGeometry(.11,.12,.04,6),plate,c*.17,.36-r*.02,.55-r*.24,H,-.08,0,0);}
  for(const s of[-1,1]){mesh(new THREE.CylinderGeometry(.13,.14,.05,6),plate,s*.34,.33,.45,H,-.1,0,s*.35).scale.set(1.6,1,1);
    // ojo dorado con pupila vertical
    mesh(Sph(.11,14,12),gold,s*.43,.18,.52,H,0,0,0,false);mesh(Box(.025,.16,.04),dk,s*.43+s*.05,.18,.6,H,0,s*.6,0,false);mesh(Sph(.025,6,5),basic(0xffffff),s*.43+s*.02,.24,.62,H,0,0,0,false);
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffc020,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(s*.45,.18,.6);gl.scale.setScalar(.45);H.add(gl);
    mesh(Sph(.035,6,5),dk,s*.12,.05,1.02,H,0,0,0,false);mesh(Sph(.04,6,5),dk,s*.3,.08,.84,H,0,0,0,false);// fosas nasales y foseta térmica
    for(let k=0;k<7;k++)mesh(Box(.1,.07,.13),lip,s*(.5-k*.055),-.12,.3+k*.11,H,0,s*.15,0);// escamas labiales
    mesh(taperG([[0,0,0],[0,-.22,.06],[0,-.42,.02],[0,-.5,-.06]],.05,.006,10,6),fang,s*.2,-.1,.86,H);}
  const jaw=grp();jaw.position.set(0,-.2,.05);H.add(jaw);mesh(vcol(loftG([[-.45,0,.42,.1],[.2,-.02,.42,.1],[.65,-.02,.27,.08],[.95,-.02,.12,.05]],14),[1.5,1.45,1.1]),lip,0,0,0,jaw);
  mesh(loftG([[-.3,.06,.32,.04],[.75,.05,.12,.03]],10),mouth,0,0,0,jaw);for(const s of[-1,1])for(let k=0;k<6;k++)mesh(Cone(.012,.06,4),fang,s*(.3-k*.04),.09,.1+k*.12,jaw,0,0,0,false);
  const tongue=grp();tongue.position.set(0,-.1,.95);H.add(tongue);for(const s of[-1,1])mesh(taperG([[0,0,0],[0,0,.45],[s*.12,.02,.68]],.03,.006,8,5),std('#a0102a',0,.35),0,0,0,tongue);
  // la capucha con el dibujo de "anteojos"
  keep.forEach(c=>{if(c.geometry.type==='ShapeGeometry'){vcol(c.geometry,(x,y,z)=>{const e1=Math.hypot(x-.75,y-.55),e2=Math.hypot(x+.75,y-.55);return (e1<.28||e2<.28)?[1.4,1.3,.8]:(e1<.38||e2<.38)?[.2,.2,.15]:[.8+.2*Math.sin(x*6+y*4),.95,.8];});c.material=vM('#3a5a2a',{side:THREE.DoubleSide,roughness:.5});}});
  R.jaw=jaw;R.tongue=tongue;H.traverse(o=>{if(o.isMesh&&o.material.isMeshStandardMaterial&&!o.material.userData.real)realSkin(o.material,2);});}
{const o2=mkSerpiente;mkSerpiente=function(){const R=o2();viperHead(R);R.head.scale.setScalar(1.3);return R;};ET.serpiente.build=mkSerpiente;}
// cuerpo con dibujo de rombos y escamas ventrales
{const _mt=makeSerpTube;makeSerpTube=function(){const m=_mt();const c=m.geometry.attributes.color.array,M=SERP_M;for(let i=0;i<SERP_N;i++)for(let j=0;j<=M;j++){const a=j/M*TAU,k=(i*(M+1)+j)*3,sa=Math.sin(a),ca=Math.cos(a);let v;
    if(sa<-.45)v=(i%2?[1.5,1.42,1.05]:[1.32,1.25,.92]);else{const u=i*.5,w=Math.atan2(sa,ca)*1.6,dm=Math.abs(((u+w)%2+2)%2-1)+Math.abs(((u-w)%2+2)%2-1);v=dm<.55?[.28,.32,.18]:dm<.75?[1.25,1.15,.7]:[.85+.1*Math.sin(i+j),.98,.8];}
    c[k]=v[0];c[k+1]=v[1];c[k+2]=v[2];}m.material.roughness=.42;return m;};}

// ====================== MINOTAURO DEL ALTAR ======================
function mkMinotauro(){const g=grp(),fur=vM('#4a3424'),furD=eM('#2a1c12'),skin=vM('#5a4030'),horn=std('#d8ccb0',0,.35),hoof=std('#1a1410',0,.4),iron=std('#6a6a72',.8,.3),lea=vM('#3a2414'),gold=std('#b08a30',.8,.3),eye=0xff3010;
  const hair=(x,y,z)=>.75+.4*Math.abs(Math.sin(x*25+y*9)*Math.cos(z*21));
  const hips=grp();hips.position.y=1.9;g.add(hips);
  mesh(vcol(vloft([[-.2,0,.4,.3],[0,0,.44,.32],[.2,.02,.42,.3]],14),hair),fur,0,0,0,hips);
  mesh(Cyl(.47,.48,.14,18),lea,0,.14,0,hips);mesh(Box(.24,.2,.06),gold,0,.14,.46,hips);
  for(let i=0;i<7;i++){const a=(i/6-.5)*2.2;mesh(Box(.24,.7-i%2*.15,.03),lea,Math.sin(a)*.46,-.25,Math.cos(a)*.34,hips,.1,a,0);}
  const torso=grp();torso.position.y=.18;torso.rotation.x=.2;hips.add(torso);
  mesh(vcol(vloft([[0,0,.42,.3],[.3,.03,.55,.38],[.65,.06,.75,.45],[.95,.1,.82,.42],[1.12,.14,.5,.3],[1.22,.16,.3,.24]],18),(x,y,z)=>z>.15?1.1:hair(x,y,z)),skin,0,0,0,torso);
  for(const s of[-1,1]){mesh(vcol(Sph(.28,12,10),1.05),skin,s*.24,.8,.25,torso).scale.set(1.1,.75,.5);for(let k=0;k<3;k++)mesh(Sph(.1,8,6),skin,s*.11,.55-k*.14,.33,torso).scale.set(1,.7,.4);}
  for(let i=0;i<24;i++){const a=(i/23-.5)*2.6;mesh(Cone(.09,.4,4),furD,Math.sin(a)*.5,1.12+Math.cos(a)*.08,-.15-Math.cos(a)*.15,torso,-1.1+Math.cos(a)*.3,0,-Math.sin(a)*.9);}
  // hombrera de hierro con pinchos
  mesh(new THREE.SphereGeometry(.42,14,8,0,TAU,0,PI*.5),iron,-.85,1.08,0,torso,0,0,.5);for(let k=0;k<3;k++)mesh(Cone(.05,.25,5),iron,-.95-k*.05,1.32-k*.08,-.15+k*.15,torso,0,0,.6);
  // cabeza de toro con cuernos enormes y anilla
  const head=grp();head.position.set(0,1.38,.32);torso.add(head);
  mesh(vcol(loftG([[-.3,.08,.33,.36],[0,.1,.36,.36],[.3,.0,.3,.28],[.55,-.12,.24,.2],[.68,-.18,.2,.16]],16),hair),fur,0,0,0,head);
  mesh(Sph(.2,12,10),skin,0,-.2,.62,head).scale.set(1.15,.85,.7);mesh(new THREE.TorusGeometry(.12,.025,8,16),gold,0,-.32,.72,head,PI/2-.3,0,0);
  const jaw=grp();jaw.position.set(0,-.25,.2);head.add(jaw);mesh(loftG([[0,0,.22,.08],[.4,-.04,.17,.06]],10),fur,0,0,0,jaw);
  for(const s of[-1,1]){mesh(taperG([[0,0,0],[s*.45,.15,-.05],[s*.85,.45,.15],[s*.95,.85,.4]],.13,.015,12,8),horn,s*.3,.25,-.05,head);
    mesh(Sph(.035,6,5),dk2(),s*.08,-.18,.82,head,0,0,0,false);eyeBall(head,s*.27,.12,.3,.055,eye,true);mesh(Box(.16,.05,.1),furD,s*.25,.2,.3,head,0,0,-s*.4);
    const ear=mesh(Cone(.1,.25,5),fur,s*.42,.15,-.1,head,0,0,-s*1.4);ear.scale.set(1,1,.4);}
  // brazos musculosos con espadón
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.9,.95,0);torso.add(a);mesh(vcol(Sph(.3,12,10),hair),fur,0,0,0,a);
    mesh(vcol(limbG([[.05,.28],[-.25,.29],[-.6,.21],[-.8,.19]],12),hair),skin,0,0,0,a);
    mesh(vcol(limbG([[-.78,.2],[-1.0,.22],[-1.35,.16],[-1.52,.14]],12),hair),skin,0,0,0,a);mesh(Cyl(.2,.22,.24,14),lea,0,-1.3,0,a);
    const w=grp();w.position.y=-1.62;a.add(w);mesh(Sph(.16,10,8),skin,0,0,0,w).scale.set(1,1.1,1.2);for(let k=0;k<4;k++)mesh(limbG([[0,.05],[-.14,.04]],6),skin,(k-1.5)*.07,-.08,.1,w,.6,0,0);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const sw=grp();sw.rotation.x=-PI/2;RA.w.add(sw);mesh(Box(.16,2.6,.04),iron,0,-1.55,0,sw);mesh(Box(.04,2.5,.05),std('#9a9aa2',.9,.2),0,-1.55,0,sw);mesh(Box(.7,.12,.12),gold,0,-.2,0,sw);mesh(Cyl(.05,.05,.4,8),lea,0,.05,0,sw);mesh(Sph(.08,8,6),gold,0,.28,0,sw);
  // patas de toro con pezuñas
  const leg=s=>{const l=grp();l.position.set(s*.28,-.1,0);hips.add(l);mesh(vcol(limbG([[.1,.32],[-.25,.3],[-.7,.2],[-.85,.18]],12),hair),fur,0,0,0,l);
    mesh(vcol(taperG([[0,-.82,0],[0,-1.15,-.25],[0,-1.55,-.15],[0,-1.78,-.02]],.17,.12,10,8),hair),fur,0,0,0,l);mesh(Cyl(.15,.19,.2,10),hoof,0,-1.85,.04,l);mesh(Box(.04,.2,.1),dk2(),0,-1.85,.2,l);return l;};
  return {g,hips,torso,head,jaw,RA,LA,LL:leg(1),RL:leg(-1),sword:sw,mats:[fur,skin],hc:2.3,hb:4.6,r:1.2};}
function dk2(){return basic(0x0a0806);}
function animMino(e,dt,s,amt,st){const R=e.R;const run=st==='charge';R.LL.rotation.x=s*(run?1:.6)*amt;R.RL.rotation.x=-s*(run?1:.6)*amt;R.hips.position.y=1.9+Math.abs(Math.cos(e.phase))*.08*amt;
  let ra=-s*.3*amt-.3,la=s*.3*amt-.2,tx=.2,hx=0;if(st==='slashw'){ra=-2.8;tx=-.1;}else if(st==='slash'){ra=-.2;tx=.45;}else if(st==='chargew'){tx=.7;hx=.5;}else if(run){tx=.8;hx=.6;ra=.3;la=.3;}else if(st==='stompw'){ra=la=-2.6;tx=-.2;}else if(st==='stomp'){ra=la=-.4;tx=.5;}else if(st==='parry'){ra=-1.5;la=-1.3;tx=.1;}
  R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*(st==='slash'?26:9));R.RA.a.rotation.z=st==='parry'?.8:0;R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,la,dt*9);R.torso.rotation.x=lerp(R.torso.rotation.x,tx,dt*8);R.head.rotation.x=lerp(R.head.rotation.x,hx,dt*8);
  R.jaw.rotation.x=st==='chargew'||st==='stompw'?.4:.05;if(e.parryFx)e.parryFx.material.opacity=st==='parry'?.75+Math.sin(time*20)*.2:0;}
AI.minotauro=function(e,dt){if(baseStates(e,dt))return;const f=e.hp<e.maxHp*.5?1.3:1;e.ch=(e.ch==null?5:e.ch)-dt;e.stp=(e.stp==null?7:e.stp)-dt;e.par=(e.par==null?6:e.par)-dt;
  if(e.state==='chase'){if(e.par<=0&&e.d<14&&(e.hitsTaken||0)>=2){e.state='parry';e.t=1.6;halt(e);facePlayer(e);e.hitsTaken=0;e.par=rr(6,9);showMsg('🐂 ¡El Minotauro se pone en guardia: devolverá tus ataques!',1.3);}
    else if(e.d<4.8&&e.cd<=0){e.state='slashw';e.t=.55/f;halt(e);facePlayer(e);e.combo=(e.combo||0)+1;}else if(e.d>8&&e.d<26&&e.ch<=0){e.state='chargew';e.t=.8;halt(e);facePlayer(e);e.ch=rr(6,9)/f;}
    else if(e.d<7&&e.stp<=0){e.state='stompw';e.t=.9/f;halt(e);aoeAt(e.x,e.z,7,.9/f,e.dmg*.9,{kb:12,crater:true,col:[.6,.45,.3]});e.stp=rr(7,10)/f;}else goTo(e,P.pos.x,P.pos.z,e.T.speed*f);}
  else if(e.state==='slashw'){halt(e);facePlayer(e);if(e.t<=0){e.state='slash';e.t=.3;if(frontHit(e,5.5,.1,e.dmg,9))stApply('bleed',{t:3});CAMS(.25);}}
  else if(e.state==='slash'){halt(e);if(e.t<=0){if(e.combo%3!==0){e.state='slashw';e.t=.35/f;e.combo++;}else{e.state='rec';e.t=.7;e.cd=rr(1.2,2)/f;}}}
  else if(e.state==='chargew'){halt(e);facePlayer(e);if(e.t<=0){e.state='charge';e.t=1.1;e.hit=false;e.cv={x:Math.sin(e.fy)*19,z:Math.cos(e.fy)*19};}}
  else if(e.state==='charge'){e.vx=e.cv.x;e.vz=e.cv.z;if(RND()<.6)emit(soft,e.x,e.y+.2,e.z,rr(-1,1),rr(.5,1.5),rr(-1,1),.6,.5,.42,.32,0,2);if(!e.hit&&e.d<2.8){e.hit=true;hurtPlayer(e.dmg*1.5,e.x,e.z,{kb:18});stApply('daze',{t:1.5});CAMS(.7);}if(e.t<=0){e.state='rec';e.t=1;}}
  else if(e.state==='stompw'){halt(e);if(e.t<=0){e.state='stomp';e.t=.4;CAMS(.6);}}else if(e.state==='stomp'){halt(e);if(e.t<=0){e.state='rec';e.t=.6;}}
  else if(e.state==='parry'){halt(e);facePlayer(e);if(e.t<=0){e.state='chase';}}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}};
// la guardia del Minotauro devuelve el golpe (y sus efectos) al jugador
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){if(e&&e.type==='minotauro'&&e.state!=='dead'){e.hitsTaken=(e.hitsTaken||0)+1;
    if(e.state==='parry'){const fx=P.stats.fx||[];dmgNum(e.x,e.y+e.R.hb,e.z,'🛡️ ¡Devuelto!','miss');for(let i=0;i<20;i++)emit(sparks,e.x,e.y+2.5,e.z,rr(-3,3),rr(0,4),rr(-3,3),.5,1,.85,.3,6,0);
      if(P.alive&&P.inv<=0){hurtPlayer(Math.round(dmg*.8),e.x,e.z,{kb:8});if(fx.includes('poison'))stApply('poison',{t:5,dmg:.014});if(fx.includes('burn'))P.burn=Math.max(P.burn||0,3);if(fx.includes('slow')||fx.includes('freeze'))stApply('slow',{t:3,k:.5});if(fx.includes('stun'))stApply('daze',{t:1.5});showMsg('🐂 ¡El Minotauro te devuelve tu propio ataque!',1);}return false;}}return _de(e,dmg,o);};}
ET.minotauro={name:'Asterion, el Minotauro',build:mkMinotauro,hp:5200,dmg:42,speed:5.2,xp:2600,aggro:30,poise:true,mini:true,key:'minotauro',ai:'minotauro',anim:animMino,turn:4,leash:45,respawn:1e9,ref:35,minL:35,zone:'Altar de las Ruinas',beh:'Una bestia invocada en el altar. Encadena tajos con su espadón, embiste con los cuernos, pisa con fuerza y, en guardia, devuelve tus ataques con sus efectos.',tip:'Si brilla dorado está en guardia: deja de atacar o te devolverá el golpe. Esquiva de lado su embestida.',drops:[['pielmino',2,3,1],['cuernomino',1,2,1],['cristal',3,5,1]]};
ET_IDS3.push('minotauro');
Object.assign(ITEMS,{pielmino:['Piel de Minotauro','🐂'],cuernomino:['Cuerno de Minotauro','📯'],escamatib:['Escama de tiburón','🦈'],dientetib:['Diente de tiburón','🦷']});
let ALTAR=null;
function buildAltar(){const x=RUINS.x,z=RUINS.z,h=heightAt(x,z),G=new THREE.Group();G.position.set(x,h,z);scene.add(G);const st=vM('#8a8278');realSkin(st,9);const rk=std('#5a554e',0,.95,{flatShading:true});realSkin(rk,3);
  mesh(Cyl(3.2,3.6,.5,8),st,0,.25,0,G);mesh(Cyl(2.4,2.6,.5,8),st,0,.75,0,G);mesh(Box(2.2,1.1,1.3),st,0,1.55,0,G);mesh(Box(2.5,.15,1.6),st,0,2.15,0,G);
  for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Box(.7,3.4+R1()*1.5,.7),st,Math.cos(a)*5.5,1.7,Math.sin(a)*5.5,G,0,a,R1()*.15);mesh(rockG(.5,i,0),rk,Math.cos(a+.4)*6.4,.2,Math.sin(a+.4)*6.4,G);}
  for(const s of[-1,1]){mesh(taperG([[0,0,0],[s*.3,.4,0],[s*.5,.9,.15]],.12,.02,8,6),std('#d8ccb0',0,.4),s*.6,2.25,0,G);}
  const rune=new THREE.Mesh(new THREE.RingGeometry(3.6,4.1,40).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff4020,transparent:true,opacity:.4,blending:THREE.AdditiveBlending,depthWrite:false}));rune.position.y=.08;G.add(rune);
  const fire=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5020,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));fire.position.y=2.8;fire.scale.set(2,2.6,1);G.add(fire);
  ALTAR={x,z,rune,fire,e:null};addCircle(x,z,1.6);
  INTERACT.push({x:x+2.5,z,r:3.2,ic:'🐂',label:'INVOCAR',hint:'Invocar al Minotauro (5 esencias)',fn:()=>{if(ALTAR.e&&ALTAR.e.state!=='dead'&&ALTAR.e.state!=='gone'){showMsg('El Minotauro ya está aquí.',1);return;}if((INV.esencia||0)<5){showMsg('El altar exige <b>5 esencias oscuras</b> como ofrenda.',1.8);return;}
    INV.esencia-=5;showMsg('🐂 ¡La tierra tiembla… Asterion, el Minotauro, ha despertado!',2.4);CAMS(1);for(let i=0;i<80;i++)emit(sparks,x+rr(-3,3),h+rr(0,3),z+rr(-3,3),rr(-3,3),rr(2,8),rr(-3,3),1.2,1,.4,.1,6,1);
    const e=spawnEnemy('minotauro',x,z+6,Math.max(35,PROG[P.cls].lvl+2),{noVar:true});e.home={x,z:z+6};e.state='chase';ALTAR.e=e;const pf=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd040,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));pf.position.y=e.R.hc;pf.scale.setScalar(6);e.R.g.add(pf);e.parryFx=pf;}});}

// ====================== TIBURÓN DEL LAGO ESPEJO ======================
function mkTiburon(){const g=grp(),sk=vM('#5a6a78',{roughness:.5}),fin=vM('#4a5a68',{side:THREE.DoubleSide}),tooth=std('#f4f0e6',0,.25);
  const cs=(x,y,z)=>y<-.05?[1.6,1.6,1.55]:[.8+.1*Math.sin(z*3),.9,1];
  const body=grp();body.position.y=.3;g.add(body);
  mesh(vcol(loftG([[-2.6,.1,.08,.12],[-2,.08,.32,.45],[-1,.04,.62,.78],[.2,0,.78,.88],[1.3,-.04,.6,.68],[2.0,-.12,.36,.4],[2.35,-.18,.12,.14]],18),cs),sk,0,0,0,body);
  const df=new THREE.Shape();df.moveTo(-.7,0);df.quadraticCurveTo(-.4,.7,.25,1.25);df.quadraticCurveTo(.2,.5,.6,0);const dg=new THREE.ShapeGeometry(df,8);dg.rotateY(PI/2);vcol(dg,.85);mesh(dg,fin,0,.82,-.1,body,0,0,0);
  for(const s of[-1,1]){const pf=new THREE.Shape();pf.moveTo(0,0);pf.quadraticCurveTo(-.4,-.9,-.9,-1.2);pf.quadraticCurveTo(-.4,-.4,.5,0);const pg=new THREE.ShapeGeometry(pf,6);pg.rotateY(PI/2);vcol(pg,.85);mesh(pg,fin,s*.6,-.45,.6,body,0,0,s*.6);
    eyeBall(body,s*.48,.12,1.55,.07,0x101010,false);for(let k=0;k<5;k++)mesh(Box(.02,.32,.06),basic(0x2a3038),s*.68,0,.6-k*.15,body,0,0,0,false);}
  const jaw=grp();jaw.position.set(0,-.38,1.3);body.add(jaw);mesh(vcol(loftG([[-.3,0,.45,.12],[.6,-.05,.32,.1],[.9,-.05,.12,.06]],12),[1.5,1.5,1.45]),sk,0,0,0,jaw);
  for(let i=0;i<9;i++){const a=(i/8-.5)*2;mesh(Cone(.04,.14,4),tooth,Math.sin(a)*.38,.1,.4+Math.cos(a)*.35,jaw,0,0,0,false);mesh(Cone(.04,.15,4),tooth,Math.sin(a)*.4,-.25,1.72+Math.cos(a)*.3-.3,body,PI,0,0,false);}
  const tail=grp();tail.position.z=-2.5;body.add(tail);const tf=new THREE.Shape();tf.moveTo(0,0);tf.quadraticCurveTo(-.3,.9,-.9,1.6);tf.quadraticCurveTo(-.5,.3,-.6,0);tf.quadraticCurveTo(-.5,-.4,-.7,-.9);tf.quadraticCurveTo(-.2,-.4,0,0);const tg=new THREE.ShapeGeometry(tf,8);tg.rotateY(PI/2);vcol(tg,.85);mesh(tg,fin,0,.1,0,tail);
  g.scale.setScalar(1.25);return {g,body,jaw,tail,mats:[sk],hc:.4,hb:1.6,r:2.4};}
function animShark(e,dt,s,amt,st){const R=e.R,sp=Math.hypot(e.vx,e.vz),k=time*(4+sp*.8)+e.phase;R.tail.rotation.y=Math.sin(k)*.5;R.body.rotation.y=-Math.sin(k)*.08;R.jaw.rotation.x=lerp(R.jaw.rotation.x,st==='bitew'||st==='breach'?.7:.08,dt*12);R.body.rotation.z=Math.sin(time*.8)*.05;}
AI.tiburon=function(e,dt){if(baseStates(e,dt))return;const nearW=heightAt(P.pos.x,P.pos.z)<.6;
  if(e.state==='chase'){if(!nearW&&e.d>9){e.state='home';return;}if(e.d<4.5&&e.cd<=0){e.state='bitew';e.t=.45;halt(e);facePlayer(e);}else if(e.d<10&&e.cd<=0&&!(heightAt(P.pos.x,P.pos.z)<-.3)){e.state='breach';e.t=.9;e.hit=false;facePlayer(e);showMsg('🦈 ¡El tiburón salta del agua!',1);}else goTo(e,P.pos.x,P.pos.z,e.T.speed);}
  else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){if(frontHit(e,5,.3,e.dmg,8))stApply('bleed',{t:5});e.state='rec';e.t=.7;e.cd=rr(1.6,2.6);}}
  else if(e.state==='breach'){e.alt=Math.sin((.9-e.t)/.9*PI)*3;goTo(e,P.pos.x,P.pos.z,e.T.speed*1.6);if(!e.hit&&e.d<3.5){e.hit=true;hurtPlayer(e.dmg*1.3,e.x,e.z,{kb:12});stApply('bleed',{t:4});}if(e.t<=0){e.alt=0;for(let i=0;i<30;i++)emit(sparks,e.x,.2,e.z,rr(-3,3),rr(2,6),rr(-3,3),.6,.75,.85,1,12,0);e.state='rec';e.t=.9;e.cd=rr(3,5);}}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}};
ET.tiburon={name:'Colmillo Gris, el Tiburón del Lago',build:mkTiburon,hp:3400,dmg:36,speed:6.5,xp:1500,aggro:18,poise:true,mini:true,key:'tiburon',swim:true,ai:'tiburon',anim:animShark,turn:3,leash:60,respawn:420,ref:30,minL:28,zone:'Lago Espejo',beh:'Un tiburón enorme que patrulla el Lago Espejo. Muerde haciéndote sangrar y salta fuera del agua para atrapar a quien se acerca a la orilla.',tip:'Aléjate de la orilla cuando se hunda: va a saltar. Atácalo justo después de que caiga.',drops:[['escamatib',3,5,1],['dientetib',2,4,1],['perla',2,3,1]]};
ET_IDS3.push('tiburon');
RECIPES.push({k:'arm_tiburon',g:'acc',n:'Armadura de escamas de tiburón',ic:'🦈',d:'−15% de daño recibido, +80 de vida y recuperas 1 de vida por segundo.',cost:{escamatib:6,cuero:8,oro:2600},b:{red:.15,hp:80,regen:1}},
  {k:'manto_mino',g:'acc',n:'Manto de piel de Minotauro',ic:'🐂',d:'+150 de vida y +10% de daño.',cost:{pielmino:3,cuero:10,oro:3000},b:{hp:150,dmg:1.1}},
  {k:'yelmo_mino',g:'acc',n:'Yelmo de cuernos de Minotauro',ic:'📯',d:'+12% de probabilidad de crítico y +30% de daño crítico.',cost:{cuernomino:2,hierro:8,oro:2500},b:{crit:.12,critMul:.3}},
  {k:'daga_tib',g:'acc',n:'Daga de diente de tiburón',ic:'🔪',d:'+8% de daño y tus golpes envenenan.',cost:{dientetib:4,hierro:4,oro:1500},b:{dmg:1.08,fx:'poison'}});
NEWREC.push(...RECIPES.slice(-4));

// ====================== ERUPCIÓN DEL VOLCÁN ======================
const ERUPT={t:200,on:0,flows:[],bombs:[],light:null};
function startEruption(){const V=VOLC;ERUPT.on=28;showMsg('🌋 ¡EL VOLCÁN ESTALLA! La lava se desborda por las laderas',3);CAMS(1.2);
  if(!ERUPT.light){ERUPT.light=new THREE.PointLight(0xff5010,0,320,1.2);scene.add(ERUPT.light);}ERUPT.light.position.set(V.x,(V.top||40)+20,V.z);
  const n=6;for(let k=0;k<n;k++){let a=k/n*TAU+rr(-.3,.3),x=V.x+Math.cos(a)*V.r*.2,z=V.z+Math.sin(a)*V.r*.2;const pts=[];for(let i=0;i<70;i++){let best=null,bh=1e9;for(let j=-2;j<=2;j++){const b=a+j*.25,nx=x+Math.cos(b)*2.2,nz=z+Math.sin(b)*2.2,h=heightAt(nx,nz);if(h<bh){bh=h;best=[nx,nz,b];}}if(!best||bh<.6)break;x=best[0];z=best[1];a=lerp(a,best[2],.6);pts.push([x,z]);}
    ERUPT.flows.push({pts,i:0,acc:0,segs:[]});}}
function updEruption(dt){const V=VOLC;const near=Math.hypot(P.pos.x-V.x,P.pos.z-V.z)<330&&mode==='play'&&!(typeof inDungeon==='function'&&inDungeon());
  if(ERUPT.on<=0){if(near){ERUPT.t-=dt;if(ERUPT.t<=0){ERUPT.t=rr(300,480);startEruption();}}}
  else{ERUPT.on-=dt;const top=V.top||heightAt(V.x,V.z);ERUPT.light.intensity=6+Math.sin(time*13)*2;if(V.glow){V.glow.material.opacity=1;V.glow.scale.set(90,45,1);}
    for(let i=0;i<4;i++)emit(soft,V.x+rr(-8,8),top+rr(2,10),V.z+rr(-8,8),rr(-3,3),rr(8,16),rr(-3,3),4,.25,.2,.18,-1,2);
    for(let i=0;i<3;i++)emit(sparks,V.x+rr(-5,5),top+3,V.z+rr(-5,5),rr(-8,8),rr(10,22),rr(-8,8),2,1,.5,.1,14,1);
    if(RND()<dt*1.6){const a=RND()*TAU,r=rr(15,V.r*1.3),near2=RND()<.35&&Math.hypot(P.pos.x-V.x,P.pos.z-V.z)<V.r*1.6;const x=near2?P.pos.x+rr(-4,4):V.x+Math.cos(a)*r,z=near2?P.pos.z+rr(-4,4):V.z+Math.sin(a)*r;
      const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.9,1),new THREE.MeshBasicMaterial({color:0xff7a20}));m.position.set(V.x,top+4,V.z);scene.add(m);ERUPT.bombs.push({m,x0:V.x,z0:V.z,y0:top+4,x,z,t:0,T:2.2});showRing(x,z,3,2.2);}
    if(ERUPT.on<=0&&V.glow)V.glow.scale.set(60,26,1);}
  if(ERUPT.light&&ERUPT.on<=0)ERUPT.light.intensity=Math.max(0,ERUPT.light.intensity-dt*3);
  for(let i=ERUPT.bombs.length-1;i>=0;i--){const b=ERUPT.bombs[i];b.t+=dt;const p=b.t/b.T;b.m.position.set(lerp(b.x0,b.x,p),lerp(b.y0,heightAt(b.x,b.z),p)+Math.sin(p*PI)*40,lerp(b.z0,b.z,p));if(RND()<.6)emit(soft,b.m.position.x,b.m.position.y,b.m.position.z,0,0,0,1.2,.3,.25,.22,0,1);
    if(p>=1){scene.remove(b.m);ERUPT.bombs.splice(i,1);aoeAt(b.x,b.z,3,.01,Math.round(P.stats.maxHp*.14),{el:'fire',crater:true,col:[1,.45,.1],onHit:()=>{P.burn=Math.max(P.burn||0,3);}});lavaSpot(b.x,b.z,1.6,12);}}
  for(const f of ERUPT.flows){if(ERUPT.on>0&&f.i<f.pts.length){f.acc+=dt;while(f.acc>.12&&f.i<f.pts.length){f.acc-=.12;const [x,z]=f.pts[f.i++];f.segs.push(lavaSpot(x,z,2.1+Math.sin(f.i*.7)*.4,45+f.i*.15));}}}
  ERUPT.flows=ERUPT.flows.filter(f=>ERUPT.on>0||f.segs.some(s=>s.tmp>0));}
const _lavaM=[];function lavaSpot(x,z,r,life){const m=new THREE.Mesh(new THREE.CircleGeometry(r*1.25,12).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff6a18,transparent:true,opacity:.95,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}));
  m.position.set(x,heightAt(x,z)+.12,z);scene.add(m);const L={x,z,r,tmp:life,m,y:heightAt(x,z),cool:life};LAVA.push(L);_lavaM.push(L);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(0,.8,0);gl.scale.set(r*4,r*2,1);m.add(gl);L.gl=gl;return L;}
function updLavaLook(){for(let i=_lavaM.length-1;i>=0;i--){const L=_lavaM[i];if(L.tmp<=0){_lavaM.splice(i,1);continue;}const k=clamp(L.tmp/12,0,1);L.m.material.color.setRGB(lerp(.12,1,k),lerp(.08,.42+Math.sin(time*3+L.x)*.06,k),lerp(.06,.1,k));L.gl.material.opacity=.45*k;if(L.tmp<12)L.r=Math.max(.01,L.r*.999);}}
{const _ut=updTmpLava;updTmpLava=function(dt){for(const L of _lavaM){if(L.tmp<3&&L.m)L.m.material.opacity=Math.max(0,L.tmp/3);}_ut(dt);};}

// ====================== EMBOSCADAS EN LAS CASAS ======================
const AMBUSH=[];
function buildAmbush(){HOUSE_LOTS.forEach(h=>{const x=CASTLE.x+h.x,z=CASTLE.z+h.z;AMBUSH.push({x,z,h,cd:0});});}
function updAmbush(dt){if(mode!=='play'||!P.alive||!insideWalls(P.pos.x,P.pos.z,0))return;for(const A of AMBUSH){if(A.cd>0){A.cd-=dt;continue;}const d=Math.hypot(P.pos.x-A.x,P.pos.z-A.z);if(d>12||d<3)continue;A.cd=240;
  const a=Math.atan2(P.pos.z-A.z,P.pos.x-A.x),off=Math.max(A.h.w,A.h.d)*.5+.8,ex=A.x+Math.cos(a)*off,ez=A.z+Math.sin(a)*off;showMsg('🚪 ¡Algo sale de la casa!',1.2);CAMS(.4);
  for(let i=0;i<40;i++)emit(soft,ex+rr(-1,1),heightAt(ex,ez)+rr(0,2.5),ez+rr(-1,1),rr(-2,2),rr(0,2),rr(-2,2),.8,.35,.3,.28,0,2);
  const n=2+(RND()<.4?1:0);for(let k=0;k<n;k++){const t=['zombi','esqueleto','arana','zombi'][Math.floor(RND()*4)];const e=spawnEnemy(t,ex+rr(-1.2,1.2),ez+rr(-1.2,1.2),0);e.state='chase';e.summon=true;e.respawn=1e9;}}}

// ====================== CASCADAS DE LAVA EN LA CUEVA DEL DRAGÓN ======================
let lavaFallTex=null;const LFALLS=[];
function buildLavaFalls(){const D=DUNGEONS.volcan;lavaFallTex=canvasTex(64,256,g=>{for(let y=0;y<256;y++){const k=.5+.5*Math.sin(y*.21)*Math.sin(y*.047+1);g.fillStyle=`rgb(${255},${Math.round(80+k*120)},${Math.round(10+k*30)})`;g.fillRect(0,y,64,1);}for(let i=0;i<60;i++){g.fillStyle='rgba(60,10,0,.55)';g.fillRect(Math.random()*64,Math.random()*256,3+Math.random()*8,10+Math.random()*30);}});
  lavaFallTex.wrapS=lavaFallTex.wrapT=THREE.RepeatWrapping;lavaFallTex.encoding=THREE.sRGBEncoding;
  D.shapes.forEach((s,si)=>{const n=si===4?5:2;for(let k=0;k<n;k++){const a=k/n*TAU+si*.7+.4,r=s.r*.94,x=D.ox+s.x+Math.cos(a)*r,z=D.oz+s.z+Math.sin(a)*r;
    const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,9,1,1),new THREE.MeshBasicMaterial({map:lavaFallTex,side:THREE.DoubleSide}));m.position.set(x,4.3,z);m.lookAt(D.ox+s.x,4.3,D.oz+s.z);scene.add(m);
    const px=D.ox+s.x+Math.cos(a)*(r-2.2),pz=D.oz+s.z+Math.sin(a)*(r-2.2);const pool=new THREE.Mesh(new THREE.CircleGeometry(2.3,16).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff5a10}));pool.position.set(px,.12,pz);scene.add(pool);LAVA.push({x:px,z:pz,r:2.1,y:.1});
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(px,2,pz);gl.scale.set(7,8,1);scene.add(gl);LFALLS.push({m,px,pz});}});}

// ====================== MONTAJE ======================
function spawnWorld12(){buildAltar();buildAmbush();
  const L=LAKE2;const t=spawnEnemy('tiburon',L.x,L.z,30,{noVar:true});t.home={x:L.x,z:L.z};
  for(let i=0;i<7;i++){const a=i/7*TAU,x=L.x+Math.cos(a)*(L.rx+3),z=L.z+Math.sin(a)*(L.rz+3);if(heightAt(x,z)>.3){const c=spawnEnemy('cangrejo',x,z,0);c.home={x,z};}}
  if(AI.tiburon&&typeof aquaWrap==='function')aquaWrap('tiburon');if(typeof wrapAI==='function'){wrapAI('minotauro');wrapAI('tiburon');}}
function updPhase12(dt){updEruption(dt);updLavaLook();updAmbush(dt);if(lavaFallTex)lavaFallTex.offset.y-=dt*.35;
  if(ALTAR){ALTAR.rune.material.opacity=.3+Math.sin(time*2)*.15;const k=2+Math.sin(time*9)*.2;ALTAR.fire.scale.set(k,k*1.3,1);}}
