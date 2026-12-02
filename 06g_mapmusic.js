// =====================================================================
//  MAPA GRANDE TÁCTIL · PERGAMINO DE REGRESO · MÚSICA DINÁMICA
// =====================================================================
function useScroll(){if(!(INV.pergamino>0)){showMsg('No tienes pergaminos de regreso',1.6);return;}if(mode!=='play'||!P.alive)return;
  if(BOSS.active||FINAL.active){showMsg('¡No puedes huir en mitad de una batalla de jefe!',2);return;}
  INV.pergamino--;for(let i=0;i<40;i++)emit(sparks,P.pos.x,P.pos.y+rr(0,2.5),P.pos.z,rr(-2,2),rr(0,4),rr(-2,2),1,1,.85,.4,0,1);
  if(inDungeon())exitDungeon();P.pos.set(SPAWN.x,heightAt(SPAWN.x,SPAWN.z),SPAWN.z);P.yaw=PI;CAM.yaw=PI;const f=camBasis();CAM.pos.set(P.pos.x-f.fx*CAM.dist,P.pos.y+CAM.up+.5,P.pos.z-f.fz*CAM.dist);
  showMsg('📜 Vuelves al campamento',1.8);saveSoon();}

// ---------- mapa grande ----------
const WM={zoom:1.6,cx:0,cz:0,ptr:new Map(),last:null,pinch:0,prev:'play',D:null,dpr:1};
function openWorldMap(){if(mode!=='play'&&mode!=='pause')return;WM.prev=mode;if(mode==='pause')hideScreen('pause');mode='map';input.atkHeld=false;
  WM.D=inDungeon()?dunOf(P.pos.x,P.pos.z).map:null;WM.cx=P.pos.x;WM.cz=P.pos.z;WM.zoom=WM.D?1.4:1.5;showScreen('wmap');wmResize();drawWM();}
function closeWorldMap(){hideScreen('wmap');mode='play';}
function wmBase(){const c=$('wmC'),R=WM.D?WM.D.R:MAP_R;return Math.min(c.width,c.height)/(2*R);}
function wmResize(){const c=$('wmC'),dpr=Math.min(2,window.devicePixelRatio||1);WM.dpr=dpr;c.width=Math.round(c.clientWidth*dpr);c.height=Math.round(c.clientHeight*dpr);}
function wmClamp(){const R=WM.D?WM.D.R:MAP_R,ox=WM.D?WM.D.cx:0,oz=WM.D?WM.D.cz:0;WM.zoom=clamp(WM.zoom,1,9);WM.cx=clamp(WM.cx,ox-R,ox+R);WM.cz=clamp(WM.cz,oz-R,oz+R);}
function drawWM(){if(mode!=='map')return;const c=$('wmC'),g=c.getContext('2d'),W=c.width,H=c.height,d=WM.dpr,s=wmBase()*WM.zoom;
  const pt=(x,z)=>[W/2+(x-WM.cx)*s,H/2+(z-WM.cz)*s];
  g.fillStyle=WM.D?'#0c0810':'#0d2236';g.fillRect(0,0,W,H);g.imageSmoothingEnabled=true;
  if(WM.D){const M=WM.D,a=pt(M.cx-M.R,M.cz-M.R);g.drawImage(M.img,a[0],a[1],M.R*2*s,M.R*2*s);}
  else{const a=pt(-MAP_R,-MAP_R);g.drawImage(mapCanvas,a[0],a[1],MAP_R*2*s,MAP_R*2*s);
    g.setLineDash([6*d,6*d]);g.strokeStyle='rgba(255,220,160,.6)';g.lineWidth=2*d;g.beginPath();for(let z=226;z>=-112;z-=4){const p=pt(pathX(z),z);z===226?g.moveTo(p[0],p[1]):g.lineTo(p[0],p[1]);}const gp=pt(GATE.x,GATE.z);g.lineTo(gp[0],gp[1]);g.stroke();g.setLineDash([]);}
  const grd=g.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);grd.addColorStop(0,'rgba(0,0,0,0)');grd.addColorStop(1,'rgba(0,0,0,.5)');g.fillStyle=grd;g.fillRect(0,0,W,H);
  const on=(p)=>p[0]>-60&&p[0]<W+60&&p[1]>-60&&p[1]<H+60;
  const lab=(x,z,ic,t,sub,big)=>{const p=pt(x,z);if(!on(p))return;g.textAlign='center';g.textBaseline='middle';g.font=`${(big?30:24)*d}px serif`;g.fillStyle='#fff';g.fillText(ic,p[0],p[1]);if(!t||WM.zoom<(big?1:1.8))return;
    g.font=`700 ${(big?15:12.5)*d}px Cinzel, serif`;g.lineWidth=4*d;g.strokeStyle='rgba(0,0,0,.85)';g.strokeText(t,p[0],p[1]+22*d);g.fillStyle='#ffe2a0';g.fillText(t,p[0],p[1]+22*d);
    if(sub){g.font=`${11.5*d}px "Alegreya Sans", sans-serif`;g.strokeText(sub,p[0],p[1]+37*d);g.fillStyle='#d8c8a0';g.fillText(sub,p[0],p[1]+37*d);}};
  for(const ch of CHESTS){if((ch.x>DUN_X||ch.x<-DUN_X)!==!!WM.D)continue;const p=pt(ch.x,ch.z);if(!on(p))continue;g.fillStyle=ch.open?'#666':'#ffd040';g.strokeStyle='#000';g.lineWidth=1.5*d;g.fillRect(p[0]-4*d,p[1]-3*d,8*d,6*d);g.strokeRect(p[0]-4*d,p[1]-3*d,8*d,6*d);}
  if(WM.D){const D=dunOf(P.pos.x,P.pos.z);D.shapes.forEach((sh,i)=>lab(D.ox+sh.x,D.oz+sh.z,i===0?'🌙':D.id==='cueva'&&i===2?'👹':D.id==='mazmorra'&&i===5?'💀':'',D.rooms[i],i===0?'Salida':'',true));}
  else{
    lab(CAMP.x,CAMP.z,'🔥','Campamento','Nv 1 · zona segura',true);lab(CASTLE.x,CASTLE.z+30,'🏰','Ciudadela de Malvor','Nv 18+',true);lab(CURSED.x,CURSED.z,'💀','Bosque Maldito','Nv 40+',true);lab(RUINS.x,RUINS.z,'🏛️','Ruinas','A tu nivel',true);lab(150,175,'⛰️','Colinas de Eldoria','A tu nivel',true);lab(LAKE.x,LAKE.z,'🐍','Lago de las Mareas','Jefe: Nessa',true);lab(VOLC.x,VOLC.z,'🌋','Volcán Ardiente',BOSS.dead?'Jefe: Ignar · Nv 50+':'Sellado hasta vencer a Sylvaran',true);lab(HILL.x,HILL.z,'🗼','Colina del Vigía','Nv 20+',true);lab(LAKE2.x,LAKE2.z,'💧','Lago Espejo','Calamares',true);lab(ENT_HOME.x,ENT_HOME.z,'🌳','Ent Maldito','Jefe · Nv 45+');lab(BRIDGE.x+14,BRIDGE.z,'🌉','Puente','');lab(-200,riverZ(-200),'🌊','Río de las Mareas','Pirañas gigantes');GENERALS.forEach(e=>{if(e.state!=='gone'&&e.state!=='dead')lab(e.x,e.z,'⚑','',e.T.name);});
    GOB_CAMPS.forEach(q=>lab(q.x,q.z,'👺','Campamento de esbirros',''));lab(LAIRS.lobo.x,LAIRS.lobo.z,'🐺','Guarida de Fenrok','Jefe del bosque');lab(LAIRS.golem.x,LAIRS.golem.z,'🗿','Círculo de Gorr','Jefe del bosque');lab(CAVE.x,CAVE.z,'🕳️','Cueva de Grumbar','Jefe · arma legendaria');
    TENTS.forEach(t=>lab(t.x,t.z,'⛺',t.name.split(',')[0],'Buhonero'));lab(TABLE.x+5,TABLE.z,'🔨','Artesanía','');lab(STAIRS.x,STAIRS.z,'🗝️','Mazmorra',INV.llave>0||FINAL.entered?'Abierta':'Necesita la llave');
    if(!BOSS.dead)lab(ARENA.x,ARENA.z,'👑','Sylvaran','Tiene la llave de la mazmorra',true);MERCHANTS.filter(m=>!m.tent).forEach(m=>lab(m.x,m.z,'🧳',m.name.split(',')[0],'Buhonero'));}
  if(ACC.gorra)for(const e of ENEMIES){if(!(e.T.mini||e.elite)||e.state==='dead'||e.state==='gone')continue;const p=pt(e.x,e.z);if(!on(p))continue;g.beginPath();g.arc(p[0],p[1],(e.T.mini?8:5)*d,0,TAU);g.fillStyle=e.T.mini?'#ff3020':'#ff9a30';g.fill();g.lineWidth=2*d;g.strokeStyle='#000';g.stroke();}
  const p=pt(P.pos.x,P.pos.z);g.save();g.translate(p[0],p[1]);g.rotate(-P.yaw+PI);g.beginPath();g.moveTo(0,-13*d);g.lineTo(9*d,10*d);g.lineTo(0,5*d);g.lineTo(-9*d,10*d);g.closePath();g.fillStyle='#ffd27a';g.fill();g.lineWidth=2.5*d;g.strokeStyle='#000';g.stroke();g.restore();
  g.font=`700 ${12*d}px Cinzel, serif`;g.fillStyle='#ffd27a';g.textAlign='left';g.fillText('▪ Cofres   ▲ Tú'+(ACC.gorra?'   ● Jefes y élites':''),14*d,H-14*d);}
function initWorldMap(){const c=$('wmC');
  c.addEventListener('pointerdown',e=>{c.setPointerCapture(e.pointerId);WM.ptr.set(e.pointerId,{x:e.clientX,y:e.clientY});WM.pinch=0;});
  c.addEventListener('pointermove',e=>{if(!WM.ptr.has(e.pointerId))return;const old=WM.ptr.get(e.pointerId),now={x:e.clientX,y:e.clientY};WM.ptr.set(e.pointerId,now);const s=wmBase()*WM.zoom/WM.dpr;
    if(WM.ptr.size===1){WM.cx-=(now.x-old.x)/s;WM.cz-=(now.y-old.y)/s;}
    else if(WM.ptr.size===2){const [a,b]=[...WM.ptr.values()],dd=Math.hypot(a.x-b.x,a.y-b.y);if(WM.pinch)WM.zoom*=dd/WM.pinch;WM.pinch=dd;}
    wmClamp();drawWM();});
  const up=e=>{WM.ptr.delete(e.pointerId);WM.pinch=0;};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('wheel',e=>{e.preventDefault();WM.zoom*=e.deltaY<0?1.15:1/1.15;wmClamp();drawWM();},{passive:false});
  $('wmIn').onclick=()=>{WM.zoom*=1.4;wmClamp();drawWM();};$('wmOut').onclick=()=>{WM.zoom/=1.4;wmClamp();drawWM();};$('wmMe').onclick=()=>{WM.cx=P.pos.x;WM.cz=P.pos.z;wmClamp();drawWM();};$('wmX').onclick=closeWorldMap;
  const mini=$('mini');mini.style.pointerEvents='auto';mini.style.cursor='pointer';mini.addEventListener('click',e=>{e.stopPropagation();openWorldMap();});
  mini.addEventListener('touchstart',e=>{e.stopPropagation();},{passive:true});
  window.addEventListener('resize',()=>{if(mode==='map'){wmResize();drawWM();}});}

// ---------- música dinámica (generada en el momento, sin archivos) ----------
const MUS={on:true,vol:.6,ctx:null,d:0,hold:0,ex:{next:0,step:0},cb:{next:0,step:0},mel:{n:62,len:0}};
try{const m=JSON.parse(localStorage.getItem('lbdlp.music')||'{}');if(m.on!==undefined)MUS.on=m.on;if(m.vol!==undefined)MUS.vol=m.vol;}catch(e){}
function musSave(){try{localStorage.setItem('lbdlp.music',JSON.stringify({on:MUS.on,vol:MUS.vol}));}catch(e){}}
const mf=n=>440*Math.pow(2,(n-69)/12);
function musInit(){if(MUS.ctx)return;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;let c;try{c=new AC();}catch(e){return;}MUS.ctx=c;
  const comp=c.createDynamicsCompressor();comp.connect(c.destination);MUS.master=c.createGain();MUS.master.gain.value=0;MUS.master.connect(comp);
  const len=Math.floor(c.sampleRate*2.4),ir=c.createBuffer(2,len,c.sampleRate);for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.8);}
  const rv=c.createConvolver();rv.buffer=ir;const rvG=c.createGain();rvG.gain.value=.4;rv.connect(rvG);rvG.connect(MUS.master);
  MUS.gEx=c.createGain();MUS.gCb=c.createGain();MUS.gEx.gain.value=1;MUS.gCb.gain.value=0;for(const g of[MUS.gEx,MUS.gCb]){g.connect(MUS.master);g.connect(rv);}
  const nb=c.createBuffer(1,c.sampleRate,c.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;MUS.noise=nb;
  MUS.ex.next=MUS.cb.next=c.currentTime+.15;setInterval(musSched,45);}
function musUnlock(){musInit();if(MUS.ctx&&MUS.ctx.state!=='running'){try{MUS.ctx.resume();}catch(e){}}}
['pointerdown','touchend','keydown'].forEach(ev=>window.addEventListener(ev,musUnlock,{passive:true}));
function env(g,t,a,v,dur){g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0005,t+dur);}
function osc(type,f,t,dur){const o=MUS.ctx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.start(t);o.stop(t+dur+.05);return o;}
function pluck(dst,t,n,v,dur){const c=MUS.ctx,f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.setValueAtTime(3200,t);f.frequency.exponentialRampToValueAtTime(420,t+dur*.8);
  const a=osc('triangle',mf(n),t,dur),b=osc('sawtooth',mf(n)*1.003,t,dur),bg=c.createGain();bg.gain.value=.22;a.connect(f);b.connect(bg);bg.connect(f);f.connect(g);env(g,t,.004,v,dur);g.connect(dst);}
function flute(dst,t,n,v,dur){const c=MUS.ctx,g=c.createGain(),o=osc('sine',mf(n),t,dur),o2=osc('triangle',mf(n)*2,t,dur),g2=c.createGain(),l=osc('sine',5.2,t,dur),lg=c.createGain();g2.gain.value=.12;lg.gain.value=mf(n)*.006;l.connect(lg);lg.connect(o.frequency);
  o.connect(g);o2.connect(g2);g2.connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.09);g.gain.setValueAtTime(v,t+dur*.7);g.gain.exponentialRampToValueAtTime(.0005,t+dur);g.connect(dst);}
function pad(dst,t,ns,v,dur,type,cut){const c=MUS.ctx,f=c.createBiquadFilter(),g=c.createGain();f.type='lowpass';f.frequency.value=cut||800;ns.forEach(n=>{for(const det of[-.004,.004]){const o=osc(type||'sawtooth',mf(n)*(1+det),t,dur);o.connect(f);}});
  f.connect(g);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.6,dur*.3));g.gain.setValueAtTime(v,t+dur*.75);g.gain.linearRampToValueAtTime(0,t+dur);g.connect(dst);}
function noiseHit(dst,t,v,dur,type,fr,q){const c=MUS.ctx,s=c.createBufferSource();s.buffer=MUS.noise;const f=c.createBiquadFilter();f.type=type;f.frequency.value=fr;f.Q.value=q||1;const g=c.createGain();s.connect(f);f.connect(g);env(g,t,.002,v,dur);g.connect(dst);s.start(t);s.stop(t+dur+.05);}
function drum(dst,t,v,f0,f1,dur){const c=MUS.ctx,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur*.5);o.connect(g);env(g,t,.003,v,dur);g.connect(dst);o.start(t);o.stop(t+dur+.05);}
const PROGS={campo:{roots:[50,48,46,48],q:[[0,3,7],[0,4,7],[0,4,7],[0,4,7]],scale:[0,2,3,5,7,9,10]},
  cueva:{roots:[45,41,38,40],q:[[0,3,7],[0,4,7],[0,3,7],[0,4,7]],scale:[0,2,3,5,7,8,11]},
  batalla:{roots:[50,46,48,45],q:[[0,3,7],[0,4,7],[0,4,7],[0,4,7]]}};
function musExplore(t,st){const dst=MUS.gEx,P2=inDungeon()?PROGS.cueva:PROGS.campo,bar=Math.floor(st/16)%4,s=st%16,r=P2.roots[bar],q=P2.q[bar],sl=60/72/4;
  if(s===0){pad(dst,t,q.map(i=>r+12+i),.035,sl*16,'sawtooth',650);pluck(dst,t,r-12,.12,sl*12);}
  if(s%2===0){const pat=[0,1,2,1,3,2,1,2],k=pat[(s/2)%8],ns=[r+12+q[0],r+12+q[1],r+12+q[2],r+24];pluck(dst,t,ns[k],.07,sl*7);}
  const phrase=Math.floor(st/64)%2;if(phrase===1&&s%4===0&&MUS.mel.len<=0&&Math.random()<.6){const sc=P2.scale,base=r+24;let deg=MUS.mel.deg||0;deg=clamp(deg+[-2,-1,1,2,0][(Math.random()*5)|0],0,9);MUS.mel.deg=deg;
    const n=base-12+12*Math.floor(deg/7)+sc[deg%7]+(P2===PROGS.cueva?0:0);const L=[4,6,8][(Math.random()*3)|0];MUS.mel.len=L;flute(dst,t,n+12,.05,sl*L*1.1);}
  MUS.mel.len--;}
function musCombat(t,st){const dst=MUS.gCb,P2=PROGS.batalla,bar=Math.floor(st/16)%4,s=st%16,r=P2.roots[bar],q=P2.q[bar],sl=60/138/4;
  if(s===0||s===8||s===11)drum(dst,t,.55,110,42,.45);if(s===0||s===10)noiseHit(dst,t,.08,.35,'lowpass',260);
  if(s===4||s===12)noiseHit(dst,t,.14,.18,'bandpass',1700,.8);if(s%2===0)noiseHit(dst,t,.025,.05,'highpass',7000);
  const ost=[0,0,12,0,7,0,12,7];pluck(dst,t,r+ost[s%8],.06,sl*1.6);
  if(s===0){pad(dst,t,q.map(i=>r+12+i),.07,sl*6,'sawtooth',1600);pad(dst,t,[r-12],.09,sl*16,'sawtooth',300);}
  if(s===14&&bar===3)pad(dst,t,q.map(i=>r+24+i),.05,sl*3,'square',2200);}
function musSched(){const c=MUS.ctx;if(!c||c.state!=='running')return;const now=c.currentTime,ahead=.25;
  // ¿peligro?
  let danger=0;if(mode==='play'&&P.alive){if(BOSS.active||FINAL.active||MINIBAR)danger=1;else{let n=0;for(const e of ENEMIES){if(e.T.animal||e.state==='idle'||e.state==='home'||e.state==='dead'||e.state==='gone'||e.state==='freed')continue;if(e.d<30)n++;}if(n>=1)danger=1;}}
  if(danger)MUS.hold=5;else if(MUS.hold>0)MUS.hold-=.045;const tgt=MUS.hold>0?1:0;
  const vol=MUS.on?MUS.vol*(mode==='menu'?.35:mode==='dead'?.15:.5):0;MUS.master.gain.setTargetAtTime(vol,now,.4);
  if(tgt!==MUS.d){MUS.d=tgt;MUS.gEx.gain.setTargetAtTime(tgt?.12:1,now,1);MUS.gCb.gain.setTargetAtTime(tgt?1:0,now,tgt?.4:1.4);}
  if(!MUS.on)return;
  while(MUS.ex.next<now+ahead){if(MUS.d<1||MUS.gEx.gain.value>.15)musExplore(MUS.ex.next,MUS.ex.step);MUS.ex.step++;MUS.ex.next+=60/72/4;}
  while(MUS.cb.next<now+ahead){if(MUS.d>0||MUS.gCb.gain.value>.02)musCombat(MUS.cb.next,MUS.cb.step);MUS.cb.step++;MUS.cb.next+=60/138/4;}
  if(MUS.ex.next<now-.5)MUS.ex.next=now+.05;if(MUS.cb.next<now-.5)MUS.cb.next=now+.05;}
