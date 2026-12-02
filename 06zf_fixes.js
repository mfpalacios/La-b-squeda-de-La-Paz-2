// =====================================================================
//  ARREGLOS: acechador aterrador, enemigos que no atacan, movimiento fluido,
//  objetos encimados, "Renacer del mundo" (nueva vuelta) y rendimiento
// =====================================================================

// ---------------- ACECHADOR: insecto-mantis orgánico y aterrador ----------------
function mkInsecto2(){const g=grp();const n3=(x,y,z)=>Math.sin(x*23+y*7)*Math.sin(z*19-y*11)*.5+.5;
  const chit=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.62,metalness:0}),bone=std('#b8ab86',0,.6),dk=std('#0e0c0a',0,.5),
    eyeM=new THREE.MeshStandardMaterial({color:col('#6a0400'),emissive:new THREE.Color(0xff1400),emissiveIntensity:.85,roughness:.1,metalness:.2}),gl=basic(0xffd020),
    wingM=std('#3a3020',0,.6,{transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false}),gum=std('#5a1818',0,.4);
  const paint=(geo,belly)=>vcol(geo,(x,y,z)=>{const k=.55+.6*n3(x,y,z);const b=belly&&z>.02?.9:0;return [lerp(.022*k,.16,b),lerp(.028*k,.14,b),lerp(.016*k,.09,b)];});
  const hips=grp();hips.position.y=1.25;g.add(hips);mesh(paint(vloft([[-.1,0,.14,.11],[.1,0,.12,.09]],10)),chit,0,0,0,hips);
  // abdomen segmentado con púas
  const abd=grp();abd.position.set(0,-.02,-.12);hips.add(abd);mesh(paint(loftG([[0,0,.11,.1],[-.25,-.06,.19,.16],[-.5,-.18,.17,.14],[-.72,-.32,.1,.09],[-.88,-.45,.03,.03]],12),true),chit,0,0,0,abd);
  for(let i=0;i<4;i++)mesh(Cone(.025,.14,5),bone,0,.12-i*.05,-.18-i*.18,abd,-.9,0,0);
  // tórax encorvado, costillas expuestas, espinas en la espalda
  const torso=grp();torso.position.y=.1;torso.rotation.x=.7;hips.add(torso);mesh(paint(vloft([[0,0,.11,.09],[.2,.02,.15,.11],[.42,.04,.19,.13],[.58,.05,.12,.1]],12),true),chit,0,0,0,torso);
  for(let k=0;k<4;k++)mesh(new THREE.TorusGeometry(.13-k*.01,.012,4,14,PI*.9),bone,0,.16+k*.08,.03,torso,PI/2,0,PI*.05);
  for(let i=0;i<6;i++){const sp=mesh(Cone(.03-i*.002,.2+(i%2)*.08,5),bone,0,.08+i*.1,-.12,torso,-2.4,0,0);sp.castShadow=true;}
  for(const s of[-1,1])for(let i=0;i<3;i++)mesh(Cone(.025,.16-i*.03,5),bone,s*(.17+i*.03),.55-i*.05,-.02,torso,-.4,0,-s*(1+i*.3));
  // alas rotas y venosas
  const wings=[];for(const s of[-1,1]){const w=grp();w.position.set(s*.1,.45,-.13);torso.add(w);const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(s*.32,.35);sh.lineTo(s*.22,.55);sh.lineTo(s*.36,.85);sh.lineTo(s*.18,1.05);sh.lineTo(s*.12,.7);sh.lineTo(s*.03,.4);sh.lineTo(0,0);
    const wg=new THREE.ShapeGeometry(sh,4);wg.rotateX(-PI/2.3);mesh(wg,wingM,0,0,0,w,0,0,0,false);wings.push(w);}
  // cabeza alargada: racimo de ojos rojos, ojos menores amarillos, mandíbulas y fauces con dientes
  const head=grp();head.position.set(0,.66,.1);torso.add(head);mesh(paint(loftG([[-.1,0,.1,.11],[.06,-.01,.12,.1],[.2,-.05,.08,.06],[.3,-.08,.03,.03]],12)),chit,0,0,0,head);
  for(const s of[-1,1]){const e=mesh(Sph(.06,12,10),eyeM,s*.085,.05,.06,head,0,0,0,false);e.scale.set(.8,1.1,1.1);mesh(Sph(.018,6,4),gl,s*.04,.08,.13,head,0,0,0,false);mesh(Sph(.014,6,4),gl,s*.07,.1,.09,head,0,0,0,false);
    mesh(taperG([[0,0,0],[s*.09,-.04,.08],[s*.06,-.1,.18],[s*.01,-.12,.22]],.03,.006,8,5),bone,s*.05,-.06,.17,head);mesh(taperG([[0,0,0],[s*.05,-.06,.06],[s*.02,-.1,.1]],.02,.004,6,4),dk,s*.03,-.09,.2,head);
    mesh(taperG([[0,0,0],[s*.12,.22,.06],[s*.28,.38,-.08],[s*.4,.42,-.22]],.012,.003,10,3),dk,s*.04,.08,.1,head);}
  mesh(Sph(.05,10,8),gum,0,-.07,.2,head).scale.set(1.1,.6,1);for(let i=0;i<7;i++){const a=(i/6-.5)*1.8;mesh(Cone(.008,.04,4),bone,Math.sin(a)*.04,-.05,.2+Math.cos(a)*.02,head,PI,0,0,false);mesh(Cone(.008,.035,4),bone,Math.sin(a)*.035,-.1,.2+Math.cos(a)*.02,head,0,0,0,false);}
  // brazos-guadaña de mantis con dientes de sierra
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.2,.48,.02);torso.add(a);mesh(paint(limbG([[0,.055],[-.3,.04],[-.36,.05]],8)),chit,0,0,0,a);mesh(paint(limbG([[-.34,.045],[-.66,.035]],8)),chit,0,0,0,a);
    const w=grp();w.position.y=-.68;a.add(w);const bs=new THREE.Shape();bs.moveTo(-.02,0);bs.quadraticCurveTo(.09,-.25,.03,-.62);bs.lineTo(-.02,-.58);bs.quadraticCurveTo(.02,-.25,-.06,0);
    const bg=new THREE.ExtrudeGeometry(bs,{depth:.02,bevelEnabled:false});bg.translate(0,0,-.01);bg.rotateY(PI/2);mesh(bg,bone,0,0,.0,w);for(let i=0;i<6;i++)mesh(Cone(.012,.05,4),dk,0,-.08-i*.08,.035+Math.sin(i*.6)*.01,w,-1.2,0,0,false);
    return {a,w};};
  const RA=arm(-1),LA=arm(1);
  // patas digitígradas con garras
  const leg=s=>{const l=grp();l.position.set(s*.12,-.05,0);hips.add(l);mesh(paint(limbG([[0,.065],[-.5,.045]],8)),chit,0,0,.04,l,-.35,0,0);const k=grp();k.position.set(0,-.47,.2);l.add(k);mesh(paint(limbG([[0,.045],[-.62,.03]],8)),chit,0,0,0,k,.55,0,0);
    const f=grp();f.position.set(0,-.52,-.32);k.add(f);for(const t of[-1,0,1])mesh(taperG([[0,0,0],[t*.05,-.06,.1],[t*.07,-.1,.18]],.022,.004,6,4),bone,0,0,0,f);return l;};
  const R={g,hips,torso,head,abd,wings,RA,LA,LL:leg(1),RL:leg(-1),mats:[chit],hc:1.3,hb:2.45,r:.55};return R;}
ET.insecto.build=mkInsecto2;
ET.insecto.beh='Mantis humanoides de caparazón oscuro y ojos rojos que se camuflan con el bosque. Te acechan invisibles, surgen de golpe con sus guadañas, saltan sobre ti y vuelven a desaparecer.';

// ---------------- ENEMIGOS QUE SE PEGAN SIN ATACAR · MOVIMIENTO FLUIDO ----------------
function markAtk(x,z){for(const e of ENEMIES){if(e.state==='dead'||e.state==='gone'||e.d>25)continue;if(Math.abs(e.x-x)<.8&&Math.abs(e.z-z)<.8){e.lastAtk=time;return;}}}
{const _hp=hurtPlayer;hurtPlayer=function(dmg,fx,fz,o){if(fx!==undefined)markAtk(fx,fz);return _hp.apply(this,arguments);};}
{const _es=enemyShoot;enemyShoot=function(e,k){if(e)e.lastAtk=time;return _es.apply(this,arguments);};}
{const _fh=frontHit;frontHit=function(e){if(e)e.lastAtk=time;return _fh.apply(this,arguments);};}
{const _ue=updEnemies;updEnemies=function(dt){_ue(dt);if(dt<=0)return;const k=1-Math.exp(-16*dt);
  for(const e of ENEMIES){if(e.state==='gone'||e.d>60)continue;const R=e.R;
    // suavizado visual de la posición: sin tirones al chocar con el entorno o entre ellos
    if(R.g.visible&&e.state!=='dead'){if(!e.sm)e.sm={x:e.x,z:e.z};const dd=Math.hypot(e.x-e.sm.x,e.z-e.sm.z);if(dd>2.2||e.T.boss){e.sm.x=e.x;e.sm.z=e.z;}else{e.sm.x=lerp(e.sm.x,e.x,k);e.sm.z=lerp(e.sm.z,e.z,k);}R.g.position.x=e.sm.x;R.g.position.z=e.sm.z;}
    // vigilante: si un enemigo está pegado a ti mucho tiempo sin atacar, ataca
    if(e.state==='dead'||e.state==='freed'||e.state==='stun'||e.T.animal||!P.alive||mode!=='play')continue;
    if(e.fAtk>0){e.fAtk-=dt;halt(e);facePlayer(e);if(e.fAtk<=0){if(e.d<e.R.r+2.9){hurtPlayer(e.dmg||10,e.x,e.z,{kb:7});}e.lastAtk=time;e.cd=Math.max(e.cd||0,1);for(let i=0;i<20;i++){const a=i/20*TAU;emit(soft,e.x+Math.cos(a)*1.5,e.y+.2,e.z+Math.sin(a)*1.5,Math.cos(a)*4,.6,Math.sin(a)*4,.5,.45,.38,.3,0,3);}}continue;}
    const close=e.d<e.R.r+2.4&&(e.state==='chase'||e.state==='rec'||e.state==='stalk'||e.state==='hurt');
    if(close&&time-(e.lastAtk||0)>1.2)e.stk=(e.stk||0)+dt;else e.stk=Math.max(0,(e.stk||0)-dt*2);
    if(e.stk>2.4){e.stk=0;e.fAtk=.55;const rg=showRing(e.x,e.z,e.R.r+2.2,.55);rg.m.material.color.set(0xff5030);}}};}

// ---------------- OBJETOS ENCIMADOS: quita vegetación y rocas metidas dentro de estructuras ----------------
function declutter(){const m=new THREE.Matrix4(),p=new THREE.Vector3(),z0=new THREE.Matrix4().makeScale(0,0,0);let n=0;
  const inStruct=(x,z)=>{for(const b of BOXES)if(x>b.minx-.3&&x<b.maxx+.3&&z>b.minz-.3&&z<b.maxz+.3)return true;let bad=false;nearCircles(x,z,c=>{if(!bad&&c.r>=1.6&&!(c.ref&&c.ref.hp)&&Math.hypot(c.x-x,c.z-z)<c.r*.8)bad=true;});return bad;};
  scene.traverse(o=>{if(!o.isInstancedMesh||o.userData.noDeclutter)return;let ch=false;for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);if(m.elements[0]===0&&m.elements[5]===0)continue;p.setFromMatrixPosition(m);o.localToWorld(p);if(inStruct(p.x,p.z)){o.setMatrixAt(i,z0);ch=true;n++;}}if(ch)o.instanceMatrix.needsUpdate=true;});
  return n;}

// ---------------- RENACER DEL MUNDO (nueva vuelta) ----------------
{const _sl=setEnemyLevel;setEnemyLevel=function(e,L){_sl(e,L);const c=STATS.ngp||0;if(c>0){const f=1+.3*c;const r=e.hp/e.maxHp;e.maxHp=Math.round(e.maxHp*f);e.hp=Math.max(1,Math.round(e.maxHp*r));e.dmg*=1+.15*c;e.xp=Math.round(e.xp*(1+.25*c));}};}
async function rebornWorld(){const d=JSON.parse(JSON.stringify(saveData()));d.chests=[];d.boss=false;d.fin={dead:false,entered:false};d.INV.llave=0;
  const S=d.STATS;S.mb={};S.gen=0;S.hell={};S.pitIn=0;S.pitMsg=0;S.ngp=(S.ngp||0)+1;S.reborn=1;d.t=Date.now();
  try{localStorage.setItem(SAVEK,JSON.stringify(d));}catch(e){}if(cloudRef){try{await cloudRef.set(d);}catch(e){}}noSave=true;$('lstep')&&($('lstep').textContent='RENACIENDO EL MUNDO…');try{location.reload();}catch(e){}}
function rebornUI(){const u=document.querySelector('#menu .util');if(!u)return;let b=u.querySelector('.bReborn');if(!b){b=document.createElement('button');b.className='bReborn';u.insertBefore(b,u.firstChild);
    b.onclick=()=>{if(!b.classList.contains('danger')){b.classList.add('danger');b.innerHTML='¿Seguro? Toca otra vez';setTimeout(()=>{b.classList.remove('danger');rebornUI();},4500);return;}b.innerHTML='Renaciendo…';rebornWorld();};}
  b.style.display=STATS.cheloOK?'':'none';if(!b.classList.contains('danger'))b.innerHTML='🔁 Renacer del mundo'+(STATS.ngp?' (vuelta '+(STATS.ngp+1)+')':'');
  b.title='Vuelven todos los cofres, monstruos, jefes, Malvor y sus súbditos. Conservas niveles, armas, objetos y a Chelo. Los enemigos son más fuertes en cada vuelta.';}
{const _bm=buildMenu;buildMenu=function(){_bm();rebornUI();};}
{const _tm=toMenu;toMenu=function(){_tm();rebornUI();};}
{const _as=applySave;applySave=function(d){const r=_as(d);try{rebornUI();}catch(e){}return r;};}
{const _sg=startGame;startGame=function(){_sg();if(STATS.reborn&&mode==='play'){STATS.reborn=0;showMsg('🔁 El mundo ha renacido · Vuelta '+((STATS.ngp||0)+1)+'<br><small>Los monstruos son más fuertes. ¡Malvor ha vuelto!</small>',4);}};}
{const _ml=misList;misList=function(){const L=_ml();if(STATS.ngp)L.unshift({k:'ngp',t:'🔁 Vuelta '+(STATS.ngp+1)+' · el mundo ha renacido',d:true});return L;};}

// ---------------- RENDIMIENTO: detalle de enemigos por distancia ----------------
// los detalles pequeños (dientes, remaches, ojos, púas) se ocultan de lejos: muchas menos llamadas de dibujo
const _bs=new THREE.Sphere(),_wsv=new THREE.Vector3();let _edT=0;
function enemyDetail(dt){_edT-=dt;if(_edT>0)return;_edT=.35;const far=isTouch?18:24;
  for(const e of ENEMIES){const R=e.R;if(!R||!R.g.visible)continue;
    if(!R.small){R.small=[];R.g.updateMatrixWorld(true);R.g.traverse(o=>{if(!o.isMesh||!o.geometry||o===R.g)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();o.getWorldScale(_wsv);const r=g.boundingSphere.radius*Math.max(_wsv.x,_wsv.y,_wsv.z);if(r<.11*(R.big||1)||(o.material&&o.material.isMeshBasicMaterial&&r<.2))R.small.push(o);});R.lodFar=null;}
    const isFar=e.d>far&&!e.T.boss&&!e.T.mini;if(R.lodFar===isFar)continue;R.lodFar=isFar;for(const o of R.small)o.visible=!isFar;}}
{const _ue2=updEnemies;updEnemies=function(dt){_ue2(dt);enemyDetail(dt);};}
