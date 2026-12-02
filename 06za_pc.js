// =====================================================================
//  PC: RATÓN CAPTURADO (pointer lock) + MANDO (Xbox / PlayStation / genérico)
// =====================================================================
const PC={lock:false,skipUp:false,pad:null,padOn:false,prev:[],run:false,focus:null,navT:0,lastPadT:0};
const _layer=$('touch');
function canLock(){return !!(_layer.requestPointerLock||_layer.mozRequestPointerLock);}
function reqLock(){try{const r=(_layer.requestPointerLock||_layer.mozRequestPointerLock).call(_layer);if(r&&r.catch)r.catch(()=>{});}catch(e){}}
function exitLock(){try{if(document.pointerLockElement)document.exitPointerLock();}catch(e){}}
document.addEventListener('pointerlockerror',()=>{PC.noLock=true;});
document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement)PC.tries=0;const was=PC.lock;PC.lock=document.pointerLockElement===_layer;$('crossPC').style.display=PC.lock&&!isRanged()?'block':'none';
  if(was&&!PC.lock&&mode==='play'&&!PC.padOn)openPause();});
// ratón: el primer clic lo captura; después cada botón hace lo que tengas asignado (personalizable)
const MBTN={};
_layer.addEventListener('mousedown',e=>{if(mode!=='play'||isTouch)return;e.stopImmediatePropagation();e.preventDefault();
  if(!PC.lock&&!PC.noLock&&canLock()&&e.button===0){PC.tries=(PC.tries||0)+1;if(PC.tries>3)PC.noLock=true;reqLock();PC.skipUp=true;return;}
  if(!PC.lock&&e.button===0){PC.drag={x:e.clientX,y:e.clientY,m:0};return;}
  MBTN[e.button]=true;physDown('Mouse'+e.button);},true);
addEventListener('mouseup',e=>{if(isTouch)return;
  if(PC.skipUp&&e.button===0){PC.skipUp=false;e.stopImmediatePropagation();return;}
  if(PC.drag&&e.button===0){const d=PC.drag;PC.drag=null;e.stopImmediatePropagation();if(d.m<6&&mode==='play'){physDown('Mouse0');setTimeout(()=>physUp('Mouse0'),70);}return;}
  if(MBTN[e.button]){MBTN[e.button]=false;e.stopImmediatePropagation();if(e.button>2)e.preventDefault();physUp('Mouse'+e.button);}},true);
addEventListener('contextmenu',e=>{if(mode==='play')e.preventDefault();});
addEventListener('mousemove',e=>{if(PC.drag){const dx=e.clientX-PC.drag.x,dy=e.clientY-PC.drag.y;PC.drag.m+=Math.abs(dx)+Math.abs(dy);PC.drag.x=e.clientX;PC.drag.y=e.clientY;rot(dx,dy,.005);return;}if(!PC.lock||mode!=='play')return;const dx=e.movementX||0,dy=e.movementY||0;if(Math.abs(dx)>300||Math.abs(dy)>300)return;rot(dx,dy,.0026);});
// rueda: alterna el objeto arrojadizo
_layer.addEventListener('wheel',e=>{if(mode==='play'){e.preventDefault();if(physDown('Wheel'))setTimeout(()=>physUp('Wheel'),40);}},{passive:false});
// al salir del juego o abrir menús se suelta el ratón
{const _op=openPause;openPause=function(){_op();exitLock();};const _ow=openWorldMap;openWorldMap=function(){_ow();exitLock();};const _os=openShop;openShop=function(m){_os(m);exitLock();};
 const _tm=toMenu;toMenu=function(){exitLock();_tm();};}
// mira central para el ratón capturado
{const c=document.createElement('div');c.id='crossPC';c.style.cssText='position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;background:rgba(255,255,255,.75);box-shadow:0 0 3px #000;pointer-events:none;display:none;z-index:5';$('hud').appendChild(c);}
// aviso al empezar en PC
{const _sg=startGame;startGame=function(){_sg();if(!isTouch){const h=$('help');h.innerHTML='<b>🖱️ Haz clic en el juego para controlar la cámara con el ratón</b> · Esc la suelta<br>'+h.innerHTML;}if(PC.padOn)padHelp();};}

// ---------------------------------------------------------------- MANDO
// Mapeo estándar: 0 A/✕ · 1 B/○ · 2 X/□ · 3 Y/△ · 4 LB · 5 RB · 6 LT · 7 RT · 8 View/Share · 9 Menu/Options · 10 L3 · 11 R3 · 12-15 cruceta
const PADKEY={0:'Space',1:'KeyE',2:'KeyR',3:'KeyZ',5:'KeyT',6:'KeyQ',7:'KeyJ',8:'KeyM',9:'Escape',12:'KeyH',13:'KeyC',14:'KeyX',15:'KeyU'};
const PADSK={0:'KeyF',1:'KeyG',2:'KeyV',3:'KeyB',5:'KeyN'}; // con LB mantenido
function fakeKey(type,code){const ev=new KeyboardEvent(type,{code,key:code,bubbles:true});ev._syn=true;dispatchEvent(ev);}
function padHelp(){const h=$('help');h.innerHTML='🎮 <b>Mando:</b> Stick izq. mover (L3 correr) · Stick der. cámara · RT atacar · LT especial · A esquivar · B usar · X poción · Y lanzar · RB invisible · <b>LB + A/B/X/Y/RB</b> habilidades 1-5 · Cruceta: ↑ pergamino ↓ comer ← cambiar arrojadizo → definitiva · View mapa · Menu pausa';h.style.opacity=1;clearTimeout(h._t);h._t=setTimeout(()=>h.style.opacity=0,11000);}
addEventListener('gamepadconnected',e=>{PC.padOn=true;toast('🎮 Mando conectado: '+(e.gamepad.id||'').replace(/\(.*\)/,'').slice(0,40),'g');if(mode==='play')padHelp();exitLock();});
addEventListener('gamepaddisconnected',()=>{PC.padOn=false;PC.held={};toast('🎮 Mando desconectado','r');});
PC.held={};
function getPad(){const ps=navigator.getGamepads?navigator.getGamepads():[];for(const p of ps)if(p&&p.connected)return p;return null;}
const dz=(v,d=.18)=>Math.abs(v)<d?0:(v-Math.sign(v)*d)/(1-d);
function pressed(p,i){const b=p.buttons[i];return !!b&&(b.pressed||b.value>.45);}
// navegación de menús con el mando
function visScreen(){const s=[...document.querySelectorAll('.screen')].filter(e=>e.style.display&&e.style.display!=='none');return s[s.length-1]||null;}
function navItems(root){return [...root.querySelectorAll('button,[data-tab],.card,.hcard,.slot,input,select,a,[onclick]')].filter(e=>{if(e.disabled)return false;const r=e.getBoundingClientRect();return r.width>4&&r.height>4&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(e).visibility!=='hidden';});}
function setFocus(el){if(PC.focus)PC.focus.classList.remove('padF');PC.focus=el;if(el){el.classList.add('padF');el.scrollIntoView&&el.scrollIntoView({block:'nearest'});}}
function navMove(dx,dy){const root=visScreen();if(!root)return;const it=navItems(root);if(!it.length)return;if(!PC.focus||!it.includes(PC.focus)){setFocus(it[0]);return;}
  const a=PC.focus.getBoundingClientRect(),ax=a.left+a.width/2,ay=a.top+a.height/2;let best=null,bs=1e9;
  for(const e of it){if(e===PC.focus)continue;const b=e.getBoundingClientRect(),bx=b.left+b.width/2,by=b.top+b.height/2,vx=bx-ax,vy=by-ay;const along=vx*dx+vy*dy;if(along<=4)continue;const perp=Math.abs(vx*dy-vy*dx);const s=along+perp*2.2;if(s<bs){bs=s;best=e;}}
  if(best)setFocus(best);}
{const st=document.createElement('style');st.textContent='.padF{outline:3px solid #ffd76a!important;outline-offset:2px;box-shadow:0 0 14px #ffd76a!important}';document.head.appendChild(st);}
function padFrame(dt){const p=getPad();if(!p){PC.padOn=false;return;}if(!PC.padOn){PC.padOn=true;}
  const now=[];for(let i=0;i<17;i++)now[i]=pressed(p,i);const prev=PC.prev;const down=i=>now[i]&&!prev[i],up=i=>!now[i]&&prev[i];
  const ax=p.axes||[];if(RM.cap&&RM.cap.kind==='pad'){padCapture(now,prev);PC.prev=now;return;}let any=now.some(x=>x)||ax.some(v=>Math.abs(v)>.3);if(any)PC.lastPadT=performance.now();
  if(mode==='play'){
    padBinds(now);
    const lx=dz(ax[0]||0),ly=dz(ax[1]||0);if(lx||ly){PC.stick={x:lx,y:-ly};}else{PC.stick=null;if(Math.hypot(ax[0]||0,ax[1]||0)<.1)PC.run=false;}
    const rx=dz(ax[2]||0,.15),ry=dz(ax[3]||0,.15);if(rx||ry){const k=Math.min(dt,.05)*620;rot(Math.sign(rx)*rx*rx*k,Math.sign(ry)*ry*ry*k*.75,.0055);}
    if(PC.focus)setFocus(null);
  }else{
    padRelease();PC.stick=null;
    PC.navT-=dt;const lx=ax[0]||0,ly=ax[1]||0;let dx=0,dy=0;
    if(now[14]||lx<-.6)dx=-1;else if(now[15]||lx>.6)dx=1;else if(now[12]||ly<-.6)dy=-1;else if(now[13]||ly>.6)dy=1;
    if(dx||dy){if(PC.navT<=0){navMove(dx,dy);PC.navT=PC.navT<-.05?.28:.13;}}else PC.navT=-1;
    if(down(0)){const r=visScreen();if(PC.focus&&r&&r.contains(PC.focus))PC.focus.click();else navMove(0,1);}
    if(down(1)||down(9)){if(mode==='map')closeWorldMap();else if(mode==='pause')closePause();else if(mode==='shop')closeShop();else if(mode==='victory'){$('vGo').click();}else fakeKey('keydown','Escape');}
    if(down(8)&&mode==='map')closeWorldMap();
    if(mode==='map'&&typeof WM!=='undefined'){const rx=dz(ax[2]||0),ry=dz(ax[3]||0);if(rx||ry){WM.cx=(WM.cx||0)+rx*dt*260/(WM.zoom||1);WM.cz=(WM.cz||0)+ry*dt*260/(WM.zoom||1);try{wmClamp();drawWM();}catch(e){}}
      if(now[7]||now[5]){WM.zoom*=1+dt*1.5;try{wmClamp();drawWM();}catch(e){}}if(now[6]||now[4]){WM.zoom/=1+dt*1.5;try{wmClamp();drawWM();}catch(e){}}}
  }
  PC.prev=now;}
// movimiento: el stick del mando se suma al teclado
{const _ri=readInput;readInput=function(){_ri();if(PC.stick&&!stick){input.x=PC.stick.x;input.y=PC.stick.y;}if(PC.run&&(input.x||input.y))input.run=true;};}
// vibración al recibir daño
{const _hp=hurtPlayer;hurtPlayer=function(...a){const r=_hp.apply(this,a);try{const p=getPad();if(p&&p.vibrationActuator)p.vibrationActuator.playEffect('dual-rumble',{duration:140,strongMagnitude:.6,weakMagnitude:.4});}catch(e){}return r;};}
let _padLast=performance.now();(function padLoop(){const t=performance.now(),dt=Math.min(.1,(t-_padLast)/1000);_padLast=t;try{padFrame(dt);}catch(e){}requestAnimationFrame(padLoop);})();
