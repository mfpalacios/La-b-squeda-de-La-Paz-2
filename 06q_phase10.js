// =====================================================================
//  FASE 10 · HABILIDADES ESPECIALES PARA TODOS, VARIANTES, CRÁTERES,
//  ENT TERRORÍFICO, TORRE DEL VIGÍA Y SU SERPIENTE, ARMAS ENTERRADAS
// =====================================================================
// ---------- estados extra: sangrado y ceguera (tinta) ----------
ST.bleed=0;ST.bTick=0;ST.blind=0;
{const _sa=stApply;stApply=function(kind,o={}){if(kind==='bleed'){if(ST.bleed<=0)showMsg('🩸 ¡Sangras!',.9);ST.bleed=Math.max(ST.bleed,o.t||4);return;}if(kind==='blind'){ST.blind=Math.max(ST.blind,o.t||3);return;}return _sa(kind,o);};}
let _blindEl=null;
{const _us=updStatus;updStatus=function(dt){_us(dt);
  if(ST.bleed>0&&P.alive){ST.bleed-=dt;ST.bTick-=dt;if(ST.bTick<=0){ST.bTick=.5;const d=Math.max(1,Math.round(P.stats.maxHp*.01));P.hp-=d;dmgNum(P.pos.x,P.pos.y+1.8,P.pos.z,'-'+d,'hurt','#ff4a4a');for(let i=0;i<4;i++)emit(sparks,P.pos.x,P.pos.y+1,P.pos.z,rr(-1,1),rr(0,1),rr(-1,1),.5,.8,.05,.05,10,0);if(P.hp<=0){P.hp=0;die();}}}
  if(!_blindEl){_blindEl=document.createElement('div');_blindEl.className='ov';_blindEl.style.cssText='opacity:0;pointer-events:none;background:radial-gradient(ellipse at center,rgba(5,5,12,.55) 10%,rgba(2,2,6,.97) 70%)';document.body.appendChild(_blindEl);}
  if(ST.blind>0)ST.blind-=dt;_blindEl.style.opacity=(ST.blind>0?Math.min(1,ST.blind):0).toFixed(2);if(!P.alive)ST.bleed=ST.blind=0;};}

// ---------- ayudas para los ataques ----------
function eProj(e,o){const from=new THREE.Vector3(e.x,e.y+(o.y||e.R.hc||1.2),e.z);const n=o.n||1;for(let i=0;i<n;i++){const a=Math.atan2(P.pos.x-from.x,P.pos.z-from.z)+(n>1?(i/(n-1)-.5)*(o.spread||.5):0),sp=o.spd||15,l=Math.max(2,Math.hypot(P.pos.x-from.x,P.pos.z-from.z));
  const v=new THREE.Vector3(Math.sin(a)*sp,(P.pos.y+1-from.y)/(l/sp)+(o.arc||0),Math.cos(a)*sp);const p=spawnProj('orb',from.clone(),v,{owner:'enemy',dmg:(o.dmg||1)*e.dmg,life:o.life||3,homing:o.hom||0});p.m.material.color.set(o.col||0xffffff);if(o.scale)p.m.scale.setScalar(o.scale);if(o.el)p.el=o.el;if(o.onHit)p.onHit=o.onHit;}}
const AOEQ=[];
function aoeAt(x,z,r,delay,dmg,o={}){showRing(x,z,r,delay);AOEQ.push({x,z,r,t:delay,dmg,o});}
function updAOE(dt){for(let i=AOEQ.length-1;i>=0;i--){const q=AOEQ[i];q.t-=dt;if(q.t>0)continue;AOEQ.splice(i,1);const gy=heightAt(q.x,q.z)+.2,c=q.o.col||[.7,.6,.5];
  for(let k=0;k<28;k++){const a=k/28*TAU;emit(soft,q.x+Math.cos(a)*q.r*.6,gy,q.z+Math.sin(a)*q.r*.6,Math.cos(a)*q.r*1.5,rr(.5,2.5),Math.sin(a)*q.r*1.5,.7,c[0],c[1],c[2],0,3);}
  if(q.o.crater)crater(q.x,q.z,q.r*.6);if(Math.hypot(P.pos.x-q.x,P.pos.z-q.z)<q.r+.3&&P.alive){if(hurtPlayer(q.dmg,q.x,q.z,{kb:q.o.kb||6,el:q.o.el})&&q.o.onHit)q.o.onHit();}}}
const CRATERS=[];let craterTex=null;
function crater(x,z,r){if(!craterTex){craterTex=canvasTex(128,128,g=>{const gr=g.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(8,6,5,.95)');gr.addColorStop(.55,'rgba(30,22,16,.85)');gr.addColorStop(.75,'rgba(70,56,40,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);for(let i=0;i<18;i++){g.strokeStyle='rgba(10,8,6,.7)';g.lineWidth=2;g.beginPath();g.moveTo(64,64);const a=Math.random()*6.28;g.lineTo(64+Math.cos(a)*60,64+Math.sin(a)*60);g.stroke();}});}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(r*2.4,r*2.4).rotateX(-PI/2),new THREE.MeshBasicMaterial({map:craterTex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,heightAt(x,z)+.05,z);m.rotation.y=R1()*TAU;scene.add(m);
  CRATERS.push({m,t:40});if(CRATERS.length>14){const c=CRATERS.shift();scene.remove(c.m);}
  foeSlam(x,z,r);}
function buff(e,k,t,col){if(e.bf)return;e.bf={t,T:e.T};e.T=Object.assign(Object.create(e.T),{speed:e.T.speed*k});e.dmg*=k;e.bfK=k;const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:col||0xff3020,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.y=e.R.hc;gl.scale.setScalar(e.R.hb*1.1);e.R.g.add(gl);e.bf.gl=gl;}
function updBuff(e,dt){if(!e.bf)return;e.bf.t-=dt;e.bf.gl.material.opacity=.45+Math.sin(time*10)*.25;if(e.bf.t<=0||e.state==='dead'){e.T=e.bf.T;e.dmg/=e.bfK;e.R.g.remove(e.bf.gl);e.bf=null;}}

// ---------- una habilidad especial para cada enemigo ----------
// w: preparación (s), r: distancia mínima/máxima, cd: recarga, f: efecto
const SPEC={
  lobo:{n:'Aullido de manada',w:.7,r:[0,18],cd:[9,14],f(e){showMsg('🐺 ¡Aullido! La manada se enfurece',1);ENEMIES.forEach(o=>{if((o.type==='lobo'||o.type==='lobogigante')&&o.state!=='dead'&&Math.hypot(o.x-e.x,o.z-e.z)<18){buff(o,1.35,6,0xff4020);if(o.state==='idle'||o.state==='home')o.state='chase';}});}},
  lobo2:{n:'Mordida desgarradora',w:.35,r:[0,3.3],cd:[4,7],f(e){if(frontHit(e,3.4,.3,e.dmg*1.1,5))stApply('bleed',{t:4});}},
  hombrelobo:{n:'Frenesí',w:.8,r:[0,14],cd:[12,16],f(e){buff(e,1.45,6,0xff2010);showMsg('🐺 ¡El hombre lobo entra en frenesí!',1);}},
  hombrelobo2:{n:'Zarpazo desgarrador',w:.4,r:[0,3.6],cd:[4,6],f(e){if(frontHit(e,3.8,.2,e.dmg*1.2,7))stApply('bleed',{t:5});}},
  duende:{n:'Lanza arrojadiza',w:.5,r:[5,16],cd:[6,9],f(e){eProj(e,{col:0x9a8a70,spd:20,dmg:.9,scale:.5});}},
  esqueleto:{n:'Lluvia de flechas',w:.7,r:[6,22],cd:[7,11],f(e){eProj(e,{col:0xd8d0b8,spd:22,dmg:.6,n:3,spread:.45,scale:.4});}},
  espectro:{n:'Alarido',w:.6,r:[0,8],cd:[8,12],f(e){aoeAt(e.x,e.z,6,.01,e.dmg*.4,{col:[.6,.3,1],onHit:()=>{stApply('daze',{t:2});stApply('slow',{t:2.5,k:.5});}});}},
  golem:{n:'Piel de piedra',w:.6,r:[0,20],cd:[12,16],f(e){e.armorT=5;showMsg('🪨 El gólem endurece su piel',.9);for(let i=0;i<20;i++)emit(soft,e.x+rr(-1,1),e.y+rr(0,3),e.z+rr(-1,1),0,1,0,.8,.6,.6,.6,0,2);}},
  golem2:{n:'Terremoto',w:.9,r:[3,14],cd:[9,13],f(e){for(let i=0;i<3;i++)aoeAt(P.pos.x+rr(-3,3),P.pos.z+rr(-3,3),2.8,.8+i*.35,e.dmg*.8,{crater:true,kb:9});}},
  aldeano:{n:'Antorcha lanzada',w:.5,r:[4,14],cd:[7,11],f(e){eProj(e,{col:0xff8a30,spd:14,dmg:.8,arc:3,el:'fire',onHit:()=>{P.burn=Math.max(P.burn||0,2.5);}});}},
  zombi:{n:'Vómito ácido',w:.7,r:[2,8],cd:[6,9],f(e){aoeAt(P.pos.x,P.pos.z,2.6,.6,e.dmg*.6,{col:[.5,.8,.2],onHit:()=>stApply('poison',{t:4,dmg:.01})});}},
  zombi2:{n:'Embestida',w:.3,r:[3,9],cd:[5,8],f(e){goTo(e,P.pos.x,P.pos.z,e.T.speed*2.6);e.state='chase';e.dashT=.5;}},
  trollcueva:{n:'Onda de choque',w:1,r:[0,12],cd:[9,13],f(e){for(let i=1;i<=3;i++)aoeAt(e.x,e.z,2.5+i*2.5,.15+i*.25,e.dmg*.7,{kb:10});CAMS(.5);}},
  dragon:{n:'Escupitajo de ácido',w:.7,r:[6,24],cd:[7,10],f(e){eProj(e,{col:0x8aff3a,spd:16,dmg:.6,n:3,spread:.4,y:3,onHit:()=>stApply('poison',{t:5,dmg:.012})});}},
  dragon2:{n:'Zarpazo y coletazo',w:.55,r:[0,6.5],cd:[5,8],f(e){if(frontHit(e,6,.1,e.dmg*1.1,9))stApply('bleed',{t:4});aoeAt(e.x,e.z,6.5,.45,e.dmg*.8,{kb:12,col:[.5,.3,.2]});}},
  salamandra:{n:'Rastro de lava',w:.4,r:[0,16],cd:[8,12],f(e){e.trailT=5;}},
  salamandra2:{n:'Latigazo de cola',w:.45,r:[0,4],cd:[4,7],f(e){aoeAt(e.x,e.z,4,.2,e.dmg*.9,{kb:9,col:[1,.4,.1]});}},
  pirana:{n:'Frenesí de sangre',w:.2,r:[0,3],cd:[5,8],f(e){if(frontHit(e,2.6,.2,e.dmg,3))stApply('bleed',{t:3});}},
  nessa:{n:'Trombas de agua',w:1,r:[0,40],cd:[10,14],f(e){for(let i=0;i<4;i++)aoeAt(P.pos.x+rr(-5,5),P.pos.z+rr(-5,5),3,.9+i*.3,e.dmg*.7,{col:[.6,.8,1],kb:10});}},
  ptero:{n:'Escupitajo ácido',w:.5,r:[4,22],cd:[6,9],f(e){eProj(e,{col:0x9aff3a,spd:16,dmg:.6,onHit:()=>stApply('poison',{t:4,dmg:.01})});}},
  aguila:{n:'Plumas afiladas',w:.5,r:[4,22],cd:[6,9],f(e){eProj(e,{col:0xe8dcc0,spd:24,dmg:.45,n:5,spread:.7,scale:.35,onHit:()=>stApply('bleed',{t:2.5})});}},
  gargola:{n:'Púas de piedra',w:.6,r:[4,20],cd:[6,9],f(e){eProj(e,{col:0x8a8890,spd:20,dmg:.55,n:4,spread:.6,scale:.45});}},
  vampiro:{n:'Drenar sangre',w:.6,r:[3,16],cd:[8,11],f(e){eProj(e,{col:0xc00018,spd:15,dmg:.8,hom:.35,onHit:()=>{e.hp=Math.min(e.maxHp,e.hp+e.maxHp*.08);dmgNum(e.x,e.y+2.4,e.z,'+'+Math.round(e.maxHp*.08),'heal','#ff4a6a');}});}},
  liche:{n:'Llamar espectros',w:1.1,r:[0,30],cd:[13,17],f(e){const n=ENEMIES.filter(o=>o.summon&&o.state!=='dead'&&o.state!=='gone').length;if(n>=5)return;showMsg('👻 ¡El Señor de los Espectros llama a su séquito!',1.3);for(let i=0;i<2;i++){const a=R1()*TAU,s=spawnEnemy('espectro',e.x+Math.cos(a)*4,e.z+Math.sin(a)*4,e.lvl);s.summon=true;s.state='chase';s.home={x:e.x,z:e.z};s.respawn=1e9;}}},
  liche2:{n:'Beso del vacío',w:.7,r:[0,10],cd:[7,10],f(e){aoeAt(P.pos.x,P.pos.z,3.2,.8,e.dmg*.6,{col:[.3,.5,.6],onHit:()=>{P.mana=Math.max(0,P.mana-P.stats.maxMana*.35);stApply('slow',{t:3,k:.45});stApply('daze',{t:1.6});showMsg('🥶 Te roba el alma: pierdes maná',1);}});}},
  pulpo:{n:'Nube de tinta',w:.5,r:[0,12],cd:[10,14],f(e){aoeAt(e.x,e.z,7,.2,e.dmg*.3,{col:[.05,.05,.1],onHit:()=>stApply('blind',{t:3})});}},
  golemlava:{n:'Erupción',w:.9,r:[0,18],cd:[8,12],f(e){for(let i=0;i<3;i++)aoeAt(P.pos.x+rr(-2.5,2.5),P.pos.z+rr(-2.5,2.5),2.4,.7+i*.3,e.dmg*.8,{col:[1,.4,.05],el:'fire',onHit:()=>{P.burn=Math.max(P.burn||0,3);}});}},
  dragonmagma:{n:'Escupitajo de magma',w:.7,r:[6,24],cd:[7,10],f(e){eProj(e,{col:0xff5010,spd:16,dmg:.6,n:3,spread:.4,y:3,el:'fire',onHit:()=>{P.burn=Math.max(P.burn||0,3);stApply('slow',{t:2,k:.6});}});}},
};
SPEC.lobogigante=SPEC.lobo;SPEC.globo=SPEC.hombrelobo;SPEC.gduende=SPEC.duende;SPEC.gesqueleto=SPEC.esqueleto;SPEC.ggolem=SPEC.golem2;SPEC.golemgigante=SPEC.golem2;SPEC.trollgigante=SPEC.trollcueva;SPEC.calamar=SPEC.pulpo;SPEC.ignar=SPEC.dragon2;SPEC.dragonmagma2=SPEC.dragon2;
const SPEC2={lobo:'lobo2',lobogigante:'lobo2',hombrelobo:'hombrelobo2',globo:'hombrelobo2',golem:'golem2',zombi:'zombi2',dragon:'dragon2',dragonmagma:'dragon2',salamandra:'salamandra2',liche:'liche2'};
// las IA conservan sus estados; se añade un estado 'spw' (preparación) y 'sprec'
function wrapAI(k){const f=AI[k];if(!f||f._w)return;const g=function(e,dt){if(e.state==='spw'){halt(e);facePlayer(e);if(RND()<.5)emit(sparks,e.x+rr(-.5,.5),e.y+e.R.hc*rr(.5,1.5),e.z+rr(-.5,.5),0,1.2,0,.4,1,.6,.2,0,0);if(e.t<=0){const S=e.spS;e.state='sprec';e.t=.45;try{S.f(e);}catch(err){}}return;}
  if(e.state==='sprec'){if(!e.dashT)halt(e);if(e.t<=0){e.state='chase';e.dashT=0;}return;}return f(e,dt);};g._w=1;AI[k]=g;}
function trySpecial(e,dt){if(e.state!=='chase'||!P.alive||e.T.boss&&!e.T.mini)return;e.spc=(e.spc==null?rr(2,5):e.spc)-dt;e.spc2=(e.spc2==null?rr(1,3):e.spc2)-dt;
  const pick=(key,slot)=>{const S=SPEC[key];if(!S)return false;if(e.d<S.r[0]||e.d>S.r[1])return false;e.spS=S;e.state='spw';e.t=S.w;halt(e);facePlayer(e);e[slot]=rr(S.cd[0],S.cd[1]);return true;};
  const k=e.type;if(e.spc2<=0&&SPEC2[k]&&pick(SPEC2[k],'spc2'))return;if(e.spc<=0)pick(e.T.spec||k,'spc');}
// el gólem con piel de piedra y el trol con escudo reciben menos daño
{const _de=damageEnemy;damageEnemy=function(e,dmg,o){if(e&&e.state!=='dead'){if(e.armorT>0)dmg=Math.max(1,Math.round(dmg*.35));
  if(e.shield){const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw),dx=P.pos.x-e.x,dz=P.pos.z-e.z;if((dx*fx+dz*fz)/Math.max(.1,Math.hypot(dx,dz))>.3){dmg=Math.max(1,Math.round(dmg*.35));if(RND()<.4)dmgNum(e.x,e.y+e.R.hb,e.z,'🛡️ Bloqueado','miss');}}}return _de(e,dmg,o);};}
// ---------- variantes ----------
function weaponOn(par,kind){const g=grp();par.add(g);const iron=std('#7a7a82',.75,.3),wood=eM('#4a3020'),lea=eM('#3a2618');
  if(kind==='sword'){mesh(Box(.05,.9,.015),iron,0,-.5,0,g);mesh(Box(.22,.04,.05),std('#a08030',.7,.3),0,-.03,0,g);mesh(Cyl(.025,.025,.18,6),lea,0,.08,0,g);g.rotation.x=-PI/2;}
  else if(kind==='xbow'){mesh(Box(.07,.07,.7),wood,0,0,.2,g);mesh(taperG([[-.42,0,.45],[0,0,.55],[.42,0,.45]],.025,.025,8,4),iron,0,0,0,g);mesh(Box(.84,.005,.005),std('#ddd'),0,0,.45,g);}
  else if(kind==='shield'){const s=mesh(Cyl(.75,.75,.1,16),wood,0,-.4,.25,g,PI/2,0,0);mesh(Cyl(.2,.2,.14,10),iron,0,-.4,.32,g,PI/2,0,0);mesh(new THREE.TorusGeometry(.74,.05,6,20),iron,0,-.4,.25,g);}
  else if(kind==='machete'){mesh(Box(.12,.06,1.6),iron,0,0,.9,g);mesh(Box(.16,.07,.4),lea,0,0,0,g);}
  else if(kind==='axe'){mesh(taperG([[0,0,-.3],[0,0,1.9]],.08,.07,4,6),wood,0,0,0,g);const sh=new THREE.Shape();sh.moveTo(0,-.1);sh.quadraticCurveTo(.4,-.5,.75,-.6);sh.quadraticCurveTo(.9,0,.75,.6);sh.quadraticCurveTo(.4,.5,0,.1);const ag=new THREE.ExtrudeGeometry(sh,{depth:.06,bevelEnabled:true,bevelThickness:.02,bevelSize:.02,bevelSegments:1});mesh(ag,iron,.05,-.03,1.6,g,PI/2,0,0);}
  return g;}
function variantModel(t,R){const r=RND();
  if(t==='esqueleto'){const bow=R.LA.w&&R.LA.w.children.find(c=>c.geometry&&c.geometry.type==='TorusGeometry');
    if(r<.22){R.g.scale.multiplyScalar(1.55);R.hc*=1.55;R.hb*=1.55;R.r*=1.4;R.vk='gigante';}
    else if(r<.45){if(bow)R.LA.w.remove(bow);weaponOn(R.LA.w,'xbow');R.vk='ballesta';}
    else if(r<.7){if(bow)R.LA.w.remove(bow);weaponOn(R.RA.w,'sword');const sh=weaponOn(R.LA.w,'shield');sh.scale.setScalar(.55);R.vk='espada';}}
  else if(t==='trollcueva'){const v=r<.33?'escudo':r<.66?'machete':'hacha';if(R.wp)R.wp.visible=false;const w=grp();w.position.y=-.88;R.RA.f.add(w);
    if(v==='escudo'){weaponOn(w,'machete');const s=weaponOn(R.LA.f,'shield');s.position.y=-.5;s.scale.setScalar(1.5);}else if(v==='machete')weaponOn(w,'machete');else weaponOn(w,'axe');R.vk=v;}}
function variantize(e){const t=e.type,R=e.R,T0=e.T,ov=o=>{e.T=Object.assign(Object.create(T0),o);e.name=(e.elite?'Élite · ':'')+e.T.name;};const v=R.vk;
  if(t==='esqueleto'){if(v==='gigante')ov({name:'Esqueleto Gigante',hp:T0.hp*2.6,dmg:T0.dmg*1.7,xp:T0.xp*2.2,poise:true});else if(v==='ballesta')ov({name:'Esqueleto Ballestero',dmg:T0.dmg*1.5,spec:'xbow'});else if(v==='espada'){ov({name:'Esqueleto Espadachín',ai:'esqespada',anim:animEsqEsp,speed:T0.speed*1.15,hp:T0.hp*1.3,spec:'esqesp'});e.shield=true;}}
  else if(t==='trollcueva'){if(v==='escudo'){ov({name:'Troll Escudado',hp:T0.hp*1.25});e.shield=true;}else if(v==='machete')ov({name:'Troll del Machete',speed:T0.speed*1.2,spec:'trollmach'});else if(v==='hacha')ov({name:'Troll Hachero',dmg:T0.dmg*1.4});}
  else if(t==='zombi')ov({speed:T0.speed*1.4,aggro:(T0.aggro||12)*1.3});
  if(e.T!==T0&&typeof relevel==='function'&&lvOn)relevel(e,true);}
{const _dt=detailEnemy;detailEnemy=function(t,R){_dt(t,R);try{variantModel(t,R);}catch(err){}};}
SPEC.xbow={n:'Virote pesado',w:.9,r:[5,26],cd:[4,6],f(e){eProj(e,{col:0x6a5a40,spd:30,dmg:1.6,scale:.5,onHit:()=>{P.kv.x+=Math.sin(e.fy)*8;P.kv.z+=Math.cos(e.fy)*8;}});}};
SPEC.esqesp={n:'Estocada',w:.35,r:[0,3.5],cd:[4,6],f(e){if(frontHit(e,3.6,.3,e.dmg*1.3,6))stApply('bleed',{t:3});}};
SPEC.trollmach={n:'Tajo sangriento',w:.5,r:[0,4.5],cd:[4,7],f(e){if(frontHit(e,4.8,.1,e.dmg,8))stApply('bleed',{t:5});}};
AI.esqespada=function(e,dt){if(baseStates(e,dt))return;
  if(e.state==='chase'){if(e.d<2.8&&e.cd<=0){e.state='wind';e.t=.45;halt(e);facePlayer(e);}else goTo(e,P.pos.x,P.pos.z,e.T.speed);}
  else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.3;frontHit(e,3,.3,e.dmg,5);}}
  else if(e.state==='atk'){halt(e);if(e.t<=0){e.state='rec';e.t=.5;e.cd=rr(.9,1.5);}}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}else e.state='chase';};
function animEsqEsp(e,dt,s,amt,st){const R=e.R;R.LL.rotation.x=s*.7*amt;R.RL.rotation.x=-s*.7*amt;R.hips.position.y=.95+Math.abs(Math.cos(e.phase))*.05*amt;
  const ra=st==='wind'?-2.6:st==='atk'?-.4:-s*.4*amt-.2;R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*(st==='atk'?25:10));R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,-1.1,dt*6);}
{const _se=spawnEnemy;spawnEnemy=function(type,x,z,lvl,o){const e=_se(type,x,z,lvl,o);try{if(!o||!o.noVar)variantize(e);}catch(err){}return e;};}
// ---------- efectos por enemigo cada fotograma ----------
function updPhase10E(e,dt){if(e.state==='dead'||e.state==='gone'||e.state==='freed'){e.pst=e.state;return;}if(e.armorT>0){e.armorT-=dt;if(RND()<.2)emit(soft,e.x+rr(-1,1),e.y+rr(0,e.R.hb),e.z+rr(-1,1),0,.5,0,.5,.6,.6,.65,0,0);}
  updBuff(e,dt);if(e.dashT>0){e.dashT-=dt;}
  if(e.trailT>0&&e.state!=='dead'){e.trailT-=dt;e.trT=(e.trT||0)-dt;if(e.trT<=0){e.trT=.35;const L={x:e.x,z:e.z,r:1.1,tmp:4,y:e.y};LAVA.push(L);const m=new THREE.Mesh(new THREE.CircleGeometry(1.1,10).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xff6010,transparent:true,opacity:.9,depthWrite:false}));m.position.set(e.x,e.y+.06,e.z);scene.add(m);L.m=m;}}
  // al caer en picada dejan un cráter
  if(e.T.fly){if(e.pst==='dive'&&e.state!=='dive'&&e.alt<3.2)crater(e.x,e.z,1.3);}e.pst=e.state;
  trySpecial(e,dt);}
function updTmpLava(dt){for(let i=LAVA.length-1;i>=0;i--){const L=LAVA[i];if(L.tmp==null)continue;L.tmp-=dt;if(L.m)L.m.material.opacity=Math.min(.9,L.tmp);if(L.tmp<=0){if(L.m){scene.remove(L.m);L.m.geometry.dispose();}LAVA.splice(i,1);}}
  for(let i=CRATERS.length-1;i>=0;i--){const c=CRATERS[i];c.t-=dt;if(c.t<3)c.m.material.opacity=Math.max(0,c.t/3);if(c.t<=0){scene.remove(c.m);CRATERS.splice(i,1);}}}
// ---------- el Ent Maldito: ataques difíciles de esquivar ----------
SPEC.entmaldito={n:'Furia del bosque',w:.9,r:[0,32],cd:[4,6.5],f(e){const k=(e.entK=((e.entK||0)+1+(RND()<.3?1:0))%4);
  if(k===0){showMsg('🌰 ¡Semillas teledirigidas!',.9);eProj(e,{col:0x3a6a1a,spd:11,dmg:.55,n:4,spread:1.4,hom:.9,y:7,life:5,scale:1.4,onHit:()=>stApply('poison',{t:4,dmg:.014})});}
  else if(k===1){showMsg('🌿 ¡Brotan espinas a su alrededor!',.9);aoeAt(e.x,e.z,8,.8,e.dmg*.8,{col:[.3,.5,.1],kb:12,onHit:()=>stApply('bleed',{t:5})});aoeAt(e.x,e.z,13,1.5,e.dmg*.7,{col:[.3,.5,.1],kb:10,onHit:()=>stApply('bleed',{t:4})});}
  else if(k===2){showMsg('🏹 ¡Flechas envenenadas!',.9);eProj(e,{col:0x9a40ff,spd:24,dmg:.45,n:8,spread:1.5,y:6,scale:.5,onHit:()=>stApply('poison',{t:5,dmg:.016})});}
  else{showMsg('🍄 ¡Esporas aturdidoras!',.9);for(let i=0;i<3;i++)aoeAt(P.pos.x+(i?rr(-5,5):0),P.pos.z+(i?rr(-5,5):0),4.5,1+i*.3,e.dmg*.4,{col:[.8,.7,.3],onHit:()=>{stApply('daze',{t:2.5});stApply('slow',{t:3,k:.4});stApply('poison',{t:3,dmg:.01});}});}}};
