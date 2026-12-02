// =====================================================================
//  CONTROLES, BUCLE PRINCIPAL Y ARRANQUE
// =====================================================================
const keys={};
const ATKKEYS=['KeyJ','KeyK','Enter'];
addEventListener('keydown',e=>{keys[e.code]=true;
  if(e.code==='KeyM'){if(mode==='map')closeWorldMap();else if(mode==='play')openWorldMap();return;}
  if(e.code==='Escape'&&mode==='map'){closeWorldMap();return;}
  if(e.code==='Escape'||e.code==='KeyP'){if(mode==='play')openPause();else if(mode==='pause')closePause();else if(mode==='shop')closeShop();return;}
  if(mode!=='play')return;
  if(e.code==='Space'){e.preventDefault();dodgePress();}
  if(ATKKEYS.includes(e.code)){attackPress();input.atkHeld=true;}
  if(e.code==='KeyQ')specPress();if(e.code==='KeyR')usePotion();if(e.code==='KeyE')interact();if(e.code==='KeyF')skillPress(0);if(e.code==='KeyG')skillPress(1);if(e.code==='KeyV')skillPress(2);if(e.code==='KeyB')skillPress(3);if(e.code==='KeyN')skillPress(4);if(e.code==='KeyT')invisPress();if(e.code==='KeyH')useScroll();if(e.code==='KeyZ')throwPress();if(e.code==='KeyX')swapThrow();});
addEventListener('keyup',e=>{keys[e.code]=false;if(ATKKEYS.includes(e.code))input.atkHeld=false;});
const layer=$('touch'),stickEl=$('stick'),knob=$('knob');let stick=null,look=null;const SR=55;
const rot=(dx,dy,k)=>{CAM.yaw-=dx*k*SET.sens;CAM.pitch=clamp(CAM.pitch+dy*k*.7*SET.sens*(SET.invY?-1:1),-.4,.75);};
layer.addEventListener('touchstart',e=>{e.preventDefault();for(const t of e.changedTouches){if(!stick&&t.clientX<innerWidth*.45){stick={id:t.identifier,ox:t.clientX,oy:t.clientY,x:0,y:0};stickEl.style.display='block';stickEl.style.left=t.clientX+'px';stickEl.style.top=t.clientY+'px';knob.style.transform='';$('stickHint').style.display='none';}else if(!look){look={id:t.identifier,x:t.clientX,y:t.clientY};}}},{passive:false});
layer.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches){if(stick&&t.identifier===stick.id){let dx=t.clientX-stick.ox,dy=t.clientY-stick.oy;const l=Math.hypot(dx,dy);if(l>SR){dx*=SR/l;dy*=SR/l;}stick.x=dx/SR;stick.y=-dy/SR;knob.style.transform=`translate(${dx}px,${dy}px)`;}
  else if(look&&t.identifier===look.id){rot(t.clientX-look.x,t.clientY-look.y,.0065);look.x=t.clientX;look.y=t.clientY;}}},{passive:false});
function tEnd(e){for(const t of e.changedTouches){if(stick&&t.identifier===stick.id){stick=null;stickEl.style.display='none';}if(look&&t.identifier===look.id)look=null;}}
layer.addEventListener('touchend',tEnd);layer.addEventListener('touchcancel',tEnd);
let md=false,mm=0,mx0=0,my0=0;
layer.addEventListener('mousedown',e=>{md=true;mm=0;mx0=e.clientX;my0=e.clientY;if(isRanged())input.atkHeld=true;});
addEventListener('mousemove',e=>{if(!md)return;const dx=e.clientX-mx0,dy=e.clientY-my0;mm+=Math.abs(dx)+Math.abs(dy);rot(dx,dy,.005);mx0=e.clientX;my0=e.clientY;});
addEventListener('mouseup',()=>{if(md&&mm<6)attackPress();md=false;input.atkHeld=false;});
function bindBtn(el,down,up){const on=e=>{e.preventDefault();e.stopPropagation();el.classList.add('on');down();},off=e=>{e.preventDefault();el.classList.remove('on');up&&up();};
  el.addEventListener('touchstart',on,{passive:false});el.addEventListener('touchend',off);el.addEventListener('touchcancel',off);el.addEventListener('mousedown',on);el.addEventListener('mouseup',off);el.addEventListener('mouseleave',e=>{if(el.classList.contains('on'))off(e);});}
bindBtn($('bAtk'),()=>{input.atkHeld=true;attackPress();},()=>input.atkHeld=false);
bindBtn($('bDodge'),dodgePress);bindBtn($('bSk0'),()=>skillPress(0));bindBtn($('bSk1'),()=>skillPress(1));bindBtn($('bSk2'),()=>skillPress(2));bindBtn($('bSk3'),()=>skillPress(3));bindBtn($('bSk4'),()=>skillPress(4));bindBtn($('bInvis'),invisPress);bindBtn($('bThrow'),throwPress);bindBtn($('bSwap'),swapThrow);bindBtn($('bSpec'),specPress);bindBtn($('bPot'),usePotion);bindBtn($('bAct'),interact);bindBtn($('bPause'),openPause);
function swapThrow(){P.throwSel=P.throwSel==='bomba'?'cuchillos':'bomba';toast(ITEMS[P.throwSel][1]+' '+ITEMS[P.throwSel][0]+': '+(INV[P.throwSel]||0));}
function isFS(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}
function toggleFS(){const el=document.documentElement;try{if(isFS()){(document.exitFullscreen||document.webkitExitFullscreen).call(document);}else{const f=el.requestFullscreen||el.webkitRequestFullscreen;if(!f)throw 0;const r=f.call(el);if(r&&r.catch)r.catch(()=>fsFail());}}catch(e){fsFail();}setTimeout(fsLabel,300);}
function fsFail(){toast('Tu navegador no permite pantalla completa aquí. En iPad: Compartir → «Añadir a pantalla de inicio».','r');}
function fsLabel(){document.querySelectorAll('.bFS').forEach(b=>{const f=isFS(),p=!!b.closest('.pfoot');b.innerHTML=f?(p?'🗗 Ventana':'🗗 Salir de pantalla completa'):'⛶ Pantalla completa';});}
function manualSave(){if(mode==='menu'&&!hasProgress()){toast('Todavía no hay progreso que guardar.');return;}saveNow();toast('💾 Partida guardada','g');document.querySelectorAll('.bSave').forEach(b=>{const t=b.dataset.t||(b.dataset.t=b.innerHTML);b.classList.add('ok');b.innerHTML='✔ ¡Partida guardada!';setTimeout(()=>{b.classList.remove('ok');b.innerHTML=t;},1500);});}
document.querySelectorAll('.bSave').forEach(b=>b.onclick=manualSave);document.querySelectorAll('.bFS').forEach(b=>b.onclick=toggleFS);
document.addEventListener('fullscreenchange',fsLabel);document.addEventListener('webkitfullscreenchange',fsLabel);
document.addEventListener('gesturestart',e=>e.preventDefault());
document.addEventListener('dblclick',e=>e.preventDefault());
function readInput(){let x=0,y=0,run=false;
  if(keys.KeyW||keys.ArrowUp)y+=1;if(keys.KeyS||keys.ArrowDown)y-=1;if(keys.KeyD||keys.ArrowRight)x+=1;if(keys.KeyA||keys.ArrowLeft)x-=1;if(keys.ShiftLeft||keys.ShiftRight)run=true;
  if(x&&y){x*=.7071;y*=.7071;}if(stick){x=stick.x;y=stick.y;}input.x=x;input.y=y;input.run=run;}

// ---------- transiciones ----------
function startGame(){
  hideScreen('menu');hideScreen('victory');mode='play';playing=true;selectHero(menuHero);setHeroHUD();lvOn=true;relevelAll(true);
  P.pos.set(SPAWN.x,heightAt(SPAWN.x,SPAWN.z),SPAWN.z);P.yaw=PI;P.alive=true;P.inv=1;P.H.root.rotation.y=PI;
  CAM.yaw=PI;CAM.pitch=.12;const f=camBasis();CAM.pos.set(P.pos.x-f.fx*CAM.dist,P.pos.y+CAM.up+.5,P.pos.z-f.fz*CAM.dist);
  $('hud').style.display='block';layer.style.display='block';
  if(isTouch){$('btns').style.display='block';$('stickHint').style.display='flex';}else{$('stickHint').style.display='none';$('bPause').style.display='flex';}
  updObjectives();zone='campamento';showZone('campamento');
  const C=CLASSES[P.cls];const h=$('help');
  h.innerHTML=(isTouch?'Joystick izquierdo: moverte · Desliza a la derecha: cámara · Toca el minimapa: mapa grande<br>':kbHelp()+'<br>')+`${C.atk.icon} ${C.atk.name} · ${C.spec.icon} ${C.spec.name} (${P.stats.specCost} de maná)`+(skillsOf(P.cls).length?' · '+skillsOf(P.cls).map((s,i)=>s.ic+' '+s.n+(isTouch?'':' ('+bLab('sk'+i)+')')).join(' · '):'')+(isRanged()?' · Apunta con la mira del centro':'')+'<br>🧳 Buhonero y 🔨 mesa de artesanía en el campamento · ⭐ Jefes en el Bosque Maldito';
  h.style.opacity=1;setTimeout(()=>h.style.opacity=0,9000);
  try{const el=document.documentElement;if(isTouch)(el.requestFullscreen||el.webkitRequestFullscreen||function(){}).call(el);}catch(e){}
}
function toMenu(){saveNow();bossBarShow(false);MINIBAR=null;mode='menu';playing=false;$('hud').style.display='none';layer.style.display='none';$('btns').style.display='none';showScreen('menu');pickHero(P.cls);P.atk=null;P.dodge=null;
  document.querySelectorAll('.mnav button[data-tab]')[0].click();}

// ---------- bucle ----------
let last=performance.now(),zoneCheck=0,fpsAcc=0,fpsN=0,fpsT=0;
const _fp=new THREE.Vector3();
function frame(now){
  requestAnimationFrame(frame);perfTune(now);
  const rdt=Math.min(.05,(now-last)/1000);last=now;
  fpsAcc+=rdt;fpsN++;fpsT+=rdt;if(fpsT>.5){if(SET.fps)$('fps').textContent=Math.round(fpsN/fpsAcc)+' FPS · '+renderer.info.render.calls+' dibujos';fpsAcc=0;fpsN=0;fpsT=0;}
  if(mode==='load')return;
  step(rdt);
  renderer.render(scene,camera);
}
function step(rdt){
  let dt=rdt;if(hitstop>0){hitstop-=rdt;dt=rdt*.06;}
  const active=mode==='play'||mode==='dead';
  const frozen=mode==='pause'||mode==='shop'||mode==='victory';const gdt=frozen?0:dt;
  time+=gdt;
  readInput();
  if(active){updPlayer(dt);updEnemies(dt);updProj(dt);updChests(dt);updOrbs(dt);updSkillFx(dt);updGate(dt);updPotion(dt);updFoes(dt);updRelevel(dt);updGrab(dt);updHeroFx(dt);updVolcano(dt);updPhase9(dt);updPhase10(dt);updPhase11(dt);updPhase12(dt);updPhase13(dt);updPhase14(dt);autoSave(rdt);}
  if(!frozen)updMerchants(gdt);
  else if(mode==='menu'){updMenuHero(rdt);}
  updPhase15(dt);updPhase16(dt);
  if(!frozen){updDummies(gdt);updFalling(gdt);updRings(gdt);updNovas(gdt);updPS(sparks,gdt);updPS(soft,gdt);updPS(big,gdt);updAmbient(time);}
  WIND.value=time;ocean.material.uniforms.t.value=time;
  // fuego
  if(gdt>0){const fy=heightAt(FIRE.x,FIRE.z);for(let i=0;i<3;i++)emit(soft,FIRE.x+rr(-.25,.25),fy+.3,FIRE.z+rr(-.25,.25),rr(-.15,.15),1.6+RND()*1.2,rr(-.15,.15),.5+RND()*.5,1,.42+RND()*.2,.12,-.5,.5);
    if(RND()<.15)emit(sparks,FIRE.x,fy+.5,FIRE.z,rr(-.4,.4),2+RND()*2,rr(-.4,.4),1.6,1,.5,.15,-.2,.3);
    gobFires.forEach(g=>{g.s.scale.set(2+Math.sin(time*11+g.x)*.3,2.4+Math.sin(time*9+g.z)*.3,1);if(RND()<.5&&Math.hypot(P.pos.x-g.x,P.pos.z-g.z)<60)emit(soft,g.x+rr(-.2,.2),g.y+.3,g.z+rr(-.2,.2),0,1.5+RND(),0,.6,1,.4,.1,-.5,.5);});}
  fireLight.intensity=2.4+Math.sin(time*13)*.3+Math.sin(time*7.3)*.25;
  {const a=flag.geometry.attributes.position,b=flag.userData.base;for(let i=0;i<a.count;i++){const x=b[i*3];a.array[i*3+2]=Math.sin(x*3-time*5)*.15*x;}a.needsUpdate=true;}
  barrier.material.uniforms.t.value=time;orb.scale.setScalar(1+Math.sin(time*2)*.08);orbLight.intensity=2.2+Math.sin(time*2)*.5;
  castleTorches.forEach((t,i)=>{const s=2+Math.sin(time*11+i*3)*.25;t.scale.set(s,s,1);});
  if(gdt>0&&RND()<.3)emit(big,orb.position.x+rr(-1,1),orb.position.y-1,orb.position.z+rr(-1,1),rr(-.75,.75),-1.5-RND()*2,rr(-.75,.75),2.5,.25,.08,.4,0,0);
  eyes.forEach(e=>{e.visible=Math.sin(time*.7+e.userData.ph)>-.3&&Math.sin(time*9+e.userData.ph*5)>-.97;});
  cloudGroup.rotation.y=time*.004;
  // ambiente según la zona
  const ce=active?cursedW(P.pos.x,P.pos.z):0;
  scene.fog.color.copy(FOG_BASE).lerp(FOG_CURSE,ce);scene.fog.density=lerp(.0098,.026,ce);skyMat.uniforms.curse.value=ce;
  ocean.material.uniforms.fogC.value.copy(scene.fog.color);ocean.material.uniforms.fogD.value=scene.fog.density;
  hemi.intensity=lerp(.75,.4,ce);sun.intensity=lerp(1.7,.55,ce);$('vigC').style.opacity=ce*.9;applyWeather(dt,ce);
  if(dungeonAmbience()){$('vigC').style.opacity=.55;ocean.material.uniforms.fogC.value.copy(scene.fog.color);}
  if(active)_fp.copy(P.pos);else _fp.set(HERO_SPOT.x,CAMP_H,HERO_SPOT.z);
  sun.target.position.set(Math.round(_fp.x/2)*2,_fp.y,Math.round(_fp.z/2)*2);sun.position.copy(sun.target.position).addScaledVector(SUN_DIR,90);
  updCamera(dt,rdt);if(active)postCam(dt);sky.position.copy(camera.position);cullChunks();updGrass9();if(!active)updStorm(0);
  braziers.forEach((b,i)=>{const k=3+Math.sin(time*9+i)*.3;b.scale.set(k,k*1.2,1);});ocean.material.uniforms.camP.value.copy(camera.position);
  if(active){
    zoneCheck-=rdt;if(zoneCheck<=0){zoneCheck=.3;const z=zoneAt(P.pos.x,P.pos.z);if(z!==zone){zone=z;showZone(z);}}
    if(isRanged())computeAim();
    updHUD();updCompass();updMini();updEbars();
    if(insideWalls(P.pos.x,P.pos.z)&&!BOSS.dead){scene.fog.color.lerp(FOG_CURSE,.35);}
  }
  updDmg(rdt);
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});

// ---------- pantalla de carga ----------
const TIPS=['En la <b>mesa de artesanía</b> conviertes huesos, cuero y cristales en bolsas, amuletos y bombas.','El <b>Troll Gigante</b> de la cueva suelta el arma legendaria de tu héroe.','Los <b>dragones</b> sólo queman hacia delante: ¡ponte a su costado!','Los enemigos con nivel en <b>rojo</b> son mucho más fuertes que tú. ¡Cuidado!','Junto a la <b>fogata</b> del campamento recuperas vida sin gastar pociones.','Cuando un <b>Gólem</b> marca un círculo rojo en el suelo, ¡sal de ahí!','La <b>Arquera</b> necesita flechas: búscalas en cofres y esqueletos.','Mantén presionado <b>Atacar</b> para hacer combos completos.','Esquivar te hace <b>invulnerable</b> por un instante.','Cada nivel te da un <b>punto de habilidad</b>. Úsalo en la pausa.','Los <b>lobos</b> se agachan antes de saltar: ese es tu aviso para esquivar.','Talar árboles da <b>madera</b>, que será útil en la forja.','Los cofres brillan en dorado y aparecen en el minimapa.'];
let tipI=0,tipTimer=null;
function nextTip(){$('ltip').innerHTML='💡 '+TIPS[tipI++%TIPS.length];}
const STEPS=[
  ['Encendiendo la forja…',()=>{makeTextures();buildParticles();chooseGoblinCamps();planHouses();}],
  ['Levantando la isla…',buildTerrain],
  ['Dibujando los mapas…',buildMaps],
  ['Pintando el cielo y el mar…',buildSky],
  ['Escondiendo cofres…',chestSpots],
  ['Construyendo la ciudadela de Malvor…',()=>{buildCitadel();buildRuins();buildCamp();buildGoblinCamps();buildChests();buildDummies();}],
  ['Plantando el bosque…',()=>{buildVegetation();buildWorld9();buildBushes();windEverything();giantDetails();roughEverything();}],
  ['Encendiendo las luciérnagas…',buildAmbient],
  ['Forjando a los héroes…',()=>{buildHeroes();buildAncestral();buildTrail();projAssets();buildMerchants();}],
  ['Excavando las cuevas y la mazmorra…',()=>{buildDungeons();castleDecor();buildVolcanDungeon();buildVolcano();buildTower();buildFarMountains();buildLavaFalls();buildTents();buildCraftTable();buildLairs();}],
  ['Llenando el río y el lago…',()=>{buildRiver();}],
  ['Despertando a los monstruos…',()=>{spawnAll();buildBoss();spawnDungeon();buildFinal();spawnWorld6();spawnWorld7();spawnWorld8();spawnWorld9();spawnWorld10();spawnWorld11();spawnWorld12();spawnWorld13();spawnWorld14();}],
  ['Pintando retratos…',()=>{renderPortraits();}],
  ['Cargando tu partida…',()=>{const d=localSave();if(d)applySave(d);}],
  ['Preparando el menú…',()=>{graphicsUpgrade();init15();initEbars();initCompass();initPause();initShop();initWorldMap();initSlots();buildMenu();applyQuality();}],
  ['Compilando la magia…',()=>{declutter();mode='menu';updCamera(0,1);const hid=[];scene.traverse(o=>{if(!o.visible){hid.push(o);o.visible=true;}});try{renderer.compile(scene,camera);}catch(e){}hid.forEach(o=>o.visible=false);mode='load';}]
];
let saveAcc=0;function autoSave(dt){saveAcc+=dt;if(saveAcc>25){saveAcc=0;saveNow();}}
function boot(){
  initCloud();nextTip();tipTimer=setInterval(nextTip,3200);
  let i=0;
  const run=()=>{
    if(i>=STEPS.length){$('lfill').style.width='100%';$('lstep').textContent='¡LISTO!';finishLoad();return;}
    $('lstep').textContent=STEPS[i][0].toUpperCase();$('lfill').style.width=(i/STEPS.length*100)+'%';
    setTimeout(()=>{try{STEPS[i][1]();}catch(err){console.error(err);$('lstep').textContent='Error: '+err.message;return;}i++;run();},30);
  };
  run();
}
function finishLoad(){
  clearInterval(tipTimer);
  selectHero(menuHero);placeMenuHero();
  const f=new THREE.Vector3(HERO_SPOT.x+3,CAMP_H+2,HERO_SPOT.z+5);CAM.pos.copy(f);
  mode='menu';showScreen('menu');updObjectives();
  if(cloudLoad)cloudLoad.then(d=>{if(!d)return;const loc=localSave();if(!loc||(d.t||0)>(loc.t||0)){if(mode==='menu'&&applySave(d)){pickHero(menuHero);try{localStorage.setItem(SAVEK,JSON.stringify(d));}catch(e){}}}else if(loc&&(loc.t||0)>(d.t||0))cloudWrite();});
  $('vGo').onclick=()=>{hideScreen('victory');mode='play';};fsLabel();$('vMenu').onclick=()=>{hideScreen('victory');toMenu();};
  addEventListener('pagehide',()=>{try{saveNow();}catch(e){}});
  setTimeout(()=>{$('load').style.opacity=0;setTimeout(()=>$('load').style.display='none',900);},250);
}
requestAnimationFrame(frame);
boot();
window.__scene=scene;window.__cam=camera;window.__game={ev:(c)=>eval(c),VOLC,HILL,LAKE2,VENT,GUARDS,GRAB,STAIRS2:STAIRS,ENT_HOME,SLOT,openSlots,BRIDGE,LAKE,GENERALS,REL,RELICS,giveRelic,openWorldMap,closeWorldMap,MUS,useScroll,invisPress,renderer,BOSS,FINAL,MINIS,DUNGEONS,STAIRS,ACC,RECIPES,MERCHANTS,TENTS,LAIRS,CAVE,TABLE,openShop,closeShop,openCraft,skillPress,throwPress,swapThrow,enterDungeon,exitDungeon,inDungeon,spawnMini,dropKey,manualSave,toggleFS,openGate,saveNow,applySave,saveData,get gateOpen(){return gateOpen;},P,CAM,ENEMIES,CHESTS,TREES,PROG,INV,STATS,dummies,attackPress,specPress,dodgePress,usePotion,interact,input,startGame,toMenu,openPause,closePause,heightAt,gainXP,selectHero,pickHero,get mode(){return mode;},set mode(v){mode=v;},step,hurtPlayer};
