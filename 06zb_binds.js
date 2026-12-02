// =====================================================================
//  CONTROLES PERSONALIZABLES POR HÉROE (teclado, ratón y mando)
// =====================================================================
const BHEROS=['espadachin','arquera','mago','troll'];
// cada acción tiene un "código interno" que el resto del juego ya entiende
const BACT=[
  {id:'adelante',code:'KeyW',g:'Movimiento',n:()=>'⬆️ Avanzar',kb:['KeyW','ArrowUp'],nopad:1},
  {id:'atras',code:'KeyS',g:'Movimiento',n:()=>'⬇️ Retroceder',kb:['KeyS','ArrowDown'],nopad:1},
  {id:'izq',code:'KeyA',g:'Movimiento',n:()=>'⬅️ Izquierda',kb:['KeyA','ArrowLeft'],nopad:1},
  {id:'der',code:'KeyD',g:'Movimiento',n:()=>'➡️ Derecha',kb:['KeyD','ArrowRight'],nopad:1},
  {id:'correr',code:'ShiftLeft',g:'Movimiento',n:()=>'🏃 Correr',kb:['ShiftLeft','ShiftRight'],pad:'10'},
  {id:'esquivar',code:'Space',g:'Movimiento',n:()=>'🌀 Esquivar',kb:['Space',null],pad:'0'},
  {id:'atacar',code:'KeyJ',g:'Combate',n:c=>CLASSES[c].atk.icon+' '+CLASSES[c].atk.name+' (ataque)',kb:['Mouse0','KeyJ'],pad:'7'},
  {id:'especial',code:'KeyQ',g:'Combate',n:c=>CLASSES[c].spec.icon+' '+CLASSES[c].spec.name+' (especial)',kb:['Mouse2','KeyQ'],pad:'6'},
  {id:'sk0',code:'KeyF',g:'Habilidades',n:c=>skN(c,0),kb:['KeyF','Digit1'],pad:'4+0'},
  {id:'sk1',code:'KeyG',g:'Habilidades',n:c=>skN(c,1),kb:['KeyG','Digit2'],pad:'4+1'},
  {id:'sk2',code:'KeyV',g:'Habilidades',n:c=>skN(c,2),kb:['KeyV','Digit3'],pad:'4+2'},
  {id:'sk3',code:'KeyB',g:'Habilidades',n:c=>skN(c,3),kb:['KeyB','Digit4'],pad:'4+3'},
  {id:'sk4',code:'KeyN',g:'Habilidades',n:c=>skN(c,4),kb:['KeyN','Digit5'],pad:'4+5'},
  {id:'definitiva',code:'KeyU',g:'Habilidades',n:c=>(ULT[c]?ULT[c].ic+' '+ULT[c].n:'Definitiva')+' (nivel 75)',kb:['KeyU',null],pad:'15'},
  {id:'invis',code:'KeyT',g:'Habilidades',n:()=>'👻 Invisibilidad (reliquia)',kb:['KeyT',null],pad:'5'},
  {id:'lanzar',code:'KeyZ',g:'Objetos',n:()=>'💣 Lanzar bomba / cuchillos',kb:['KeyZ',null],pad:'3'},
  {id:'cambiar',code:'KeyX',g:'Objetos',n:()=>'🔁 Cambiar arrojadizo',kb:['KeyX','Wheel'],pad:'14'},
  {id:'pocion',code:'KeyR',g:'Objetos',n:()=>'🧪 Beber poción',kb:['KeyR',null],pad:'2'},
  {id:'comer',code:'KeyC',g:'Objetos',n:()=>'🍖 Comer',kb:['KeyC',null],pad:'13'},
  {id:'pergamino',code:'KeyH',g:'Objetos',n:()=>'📜 Usar pergamino',kb:['KeyH',null],pad:'12'},
  {id:'usar',code:'KeyE',g:'Objetos',n:()=>'✋ Abrir / hablar / usar',kb:['KeyE',null],pad:'1'},
  {id:'mapa',code:'KeyM',g:'Menús',n:()=>'🗺️ Mapa',kb:['KeyM',null],pad:'8'},
  {id:'pausa',code:'KeyP',g:'Menús',n:()=>'⏸️ Pausa e inventario',kb:['KeyP',null],pad:'9'},
];
const BACTI={};BACT.forEach(a=>BACTI[a.id]=a);
function skN(c,i){const s=SKILLS[c][i];return s?s.ic+' '+s.n+(skillOn(c,i)?'':' 🔒'):'Habilidad '+(i+1);}
const BKEY='lbdlp.binds';let BINDV=0;
function defBind(){const kb={},pad={};for(const a of BACT){kb[a.id]=[a.kb[0]||null,a.kb[1]||null];if(!a.nopad)pad[a.id]=a.pad||null;}return {kb,pad};}
let BIND=(()=>{try{return JSON.parse(localStorage.getItem(BKEY))||{};}catch(e){return {};}})();
function bfor(c){let b=BIND[c];if(!b||!b.kb){b=BIND[c]=defBind();}const d=defBind();for(const a of BACT){if(!(a.id in b.kb))b.kb[a.id]=d.kb[a.id];if(!a.nopad&&!(a.id in b.pad))b.pad[a.id]=d.pad[a.id];}return b;}
function saveBind(){BINDV++;try{localStorage.setItem(BKEY,JSON.stringify(BIND));}catch(e){}if(typeof hudCache!=='undefined')hudCache.kb='';}
// nombres bonitos
const KNAME={Space:'Espacio',ShiftLeft:'Shift',ShiftRight:'Shift der.',ControlLeft:'Ctrl',ControlRight:'Ctrl der.',AltLeft:'Alt',AltRight:'Alt der.',Enter:'Enter',Tab:'Tab',CapsLock:'Bloq Mayús',Backquote:'º',Minus:'-',Equal:'=',BracketLeft:'[',BracketRight:']',Semicolon:'Ñ',Quote:'´',Backslash:'\\',Comma:',',Period:'.',Slash:'-',IntlBackslash:'<',
  ArrowUp:'↑',ArrowDown:'↓',ArrowLeft:'←',ArrowRight:'→',Mouse0:'🖱️ Clic izq.',Mouse1:'🖱️ Clic rueda',Mouse2:'🖱️ Clic der.',Mouse3:'🖱️ Botón 4',Mouse4:'🖱️ Botón 5',Wheel:'🖱️ Rueda',Insert:'Insert',Home:'Inicio',End:'Fin',PageUp:'RePág',PageDown:'AvPág'};
function keyLab(c){if(!c)return '—';if(KNAME[c])return KNAME[c];if(c.startsWith('Key'))return c.slice(3);if(c.startsWith('Digit'))return c.slice(5);if(c.startsWith('Numpad'))return 'Num '+c.slice(6);return c;}
// ---- tipo de mando y glifos de sus botones ----
let PADT='gen',INMODE=isTouch?'touch':'kb';
function padType(id){id=(id||'').toLowerCase();if(/xbox|xinput|045e|microsoft/.test(id))return 'xbox';if(/dualsense|dualshock|playstation|054c|wireless controller|ps4|ps5/.test(id))return 'ps';if(/nintendo|057e|pro controller|joy-con/.test(id))return 'nin';return 'gen';}
const PADNAME={xbox:'Xbox',ps:'PlayStation',nin:'Nintendo Switch',gen:'genérico'};
const GL={
 xbox:{0:['A','#5fcf5a'],1:['B','#e8564d'],2:['X','#4d9be8'],3:['Y','#f0c63c'],4:['LB'],5:['RB'],6:['LT'],7:['RT'],8:['View'],9:['Menú'],10:['LS'],11:['RS']},
 ps:{0:['✕','#8fb4ff'],1:['○','#ff6b6b'],2:['□','#f08fd0'],3:['△','#5fd6a8'],4:['L1'],5:['R1'],6:['L2'],7:['R2'],8:['Share'],9:['Options'],10:['L3'],11:['R3']},
 nin:{0:['B','#ddd'],1:['A','#ddd'],2:['Y','#ddd'],3:['X','#ddd'],4:['L'],5:['R'],6:['ZL'],7:['ZR'],8:['−'],9:['+'],10:['LS'],11:['RS']},
 gen:{0:['A / ✕','#5fcf5a'],1:['B / ○','#e8564d'],2:['X / □','#4d9be8'],3:['Y / △','#f0c63c'],4:['LB / L1'],5:['RB / R1'],6:['LT / L2'],7:['RT / R2'],8:['View / Share'],9:['Menú / Options'],10:['L3'],11:['R3']}};
const DPAD={12:'↑',13:'↓',14:'←',15:'→'};
function btnTxt(b){b=+b;if(DPAD[b])return 'Cruceta '+DPAD[b];const g=(GL[PADT]||GL.gen)[b];return g?g[0]:'Botón '+b;}
function btnGl(b){b=+b;if(DPAD[b])return `<span class="pgl pd">✚${DPAD[b]}</span>`;const g=(GL[PADT]||GL.gen)[b];if(!g)return `<span class="pgl">${b}</span>`;
  return g[1]?`<span class="pgl pf" style="background:${g[1]}">${g[0]}</span>`:`<span class="pgl ps">${g[0]}</span>`;}
function padLab(v){if(v==null||v==='')return '—';v=String(v);if(v.includes('+')){const [m,b]=v.split('+');return btnTxt(m)+' + '+btnTxt(b);}return btnTxt(v);}
function padGlyph(v){if(v==null||v==='')return '—';v=String(v);if(v.includes('+')){const [m,b]=v.split('+');return btnGl(m)+'+'+btnGl(b);}return btnGl(v);}
// etiqueta de la acción según lo que estés usando ahora (teclado o mando)
function bLab(id,c){if(INMODE==='pad'){const v=bfor(c||P.cls).pad[id];if(v!==undefined)return padGlyph(v);}const b=bfor(c||P.cls).kb[id]||[];return keyLab(b[0]||b[1]);}
function kbHelp(){const L=id=>bLab(id);return `${L('adelante')}${L('izq')}${L('atras')}${L('der')}: moverte · Ratón: cámara · ${L('atacar')}: atacar · ${L('especial')}: especial · ${L('esquivar')}: esquivar · ${L('lanzar')}: lanzar · ${L('pocion')}: poción · ${L('usar')}: usar · ${L('mapa')}: mapa · Esc: pausa`;}

// ---------- traductor: tecla física → acción del héroe actual → código interno ----------
const BHELD={};
function kbAction(code){const b=bfor(P.cls).kb;for(const a of BACT){const v=b[a.id];if(v&&(v[0]===code||v[1]===code))return a;}return null;}
function emitK(type,code,rep){const ev=new KeyboardEvent(type,{code,key:code,bubbles:true,repeat:!!rep});ev._syn=true;dispatchEvent(ev);}
function physDown(code,rep){if(RM.cap&&RM.cap.kind==='kb'){rmAssign(code);return true;}const a=kbAction(code);if(!a)return false;if(rep&&BHELD[code]){emitK('keydown',BHELD[code],true);return true;}BHELD[code]=a.code;emitK('keydown',a.code,false);return true;}
function physUp(code){const c=BHELD[code];if(!c)return;delete BHELD[code];if(!Object.values(BHELD).includes(c))emitK('keyup',c);}
function releaseAll(){for(const k in BHELD)physUp(k);}
addEventListener('blur',releaseAll);
addEventListener('keydown',e=>{if(e._syn)return;
  if(RM.cap&&RM.cap.kind==='kb'){e.preventDefault();e.stopImmediatePropagation();if(e.code==='Escape')rmCancel();else if(e.code==='Backspace'||e.code==='Delete')rmAssign(null);else rmAssign(e.code);return;}
  if(e.code==='Escape')return;
  if(mode!=='play'&&mode!=='map')return;
  const a=kbAction(e.code);if(!a&&mode==='map')return;
  e.stopImmediatePropagation();if(['Space','Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Slash','Quote'].includes(e.code)||e.altKey)e.preventDefault();
  if(a)physDown(e.code,e.repeat);},true);
addEventListener('keyup',e=>{if(e._syn)return;if(BHELD[e.code]){e.stopImmediatePropagation();physUp(e.code);}},true);
// ratón durante la asignación
document.addEventListener('mousedown',e=>{if(!(RM.cap&&RM.cap.kind==='kb'))return;if(e.target.closest&&e.target.closest('.rmK')===RM.cap.el)return;e.preventDefault();e.stopImmediatePropagation();RM.eatClick=true;rmAssign('Mouse'+e.button);},true);
document.addEventListener('click',e=>{if(RM.eatClick){RM.eatClick=false;e.preventDefault();e.stopImmediatePropagation();}},true);
document.addEventListener('wheel',e=>{if(RM.cap&&RM.cap.kind==='kb'){e.preventDefault();rmAssign('Wheel');}},{passive:false,capture:true});
document.addEventListener('contextmenu',e=>{if(RM.cap)e.preventDefault();});

// ---------- mando ----------
const PADST={};
function padParse(v){if(v==null||v==='')return null;v=String(v);if(v.includes('+')){const [m,b]=v.split('+');return {m:+m,b:+b};}return {m:-1,b:+v};}
function padBinds(now){const pb=bfor(P.cls).pad;const combo=new Set();for(const id in pb){const q=padParse(pb[id]);if(q&&q.m>=0)combo.add(q.b);}
  for(const a of BACT){if(a.nopad)continue;const q=padParse(pb[a.id]);let on=false;if(q){on=q.m>=0?(now[q.m]&&now[q.b]):(now[q.b]&&!(now[4]&&combo.has(q.b)&&q.b!==4));}
    const was=!!PADST[a.id];if(on&&!was){PADST[a.id]=1;if(a.id==='correr')PC.run=!PC.run;else emitK('keydown',a.code);}else if(!on&&was){PADST[a.id]=0;if(a.id!=='correr')emitK('keyup',a.code);}}}
function padRelease(){for(const id in PADST)if(PADST[id]){PADST[id]=0;if(id!=='correr')emitK('keyup',BACTI[id].code);}}
function padCapture(now,prev){const c=RM.cap;if(performance.now()-c.t0>8000){rmCancel();return;}
  for(let i=0;i<16;i++){if(i===4)continue;if(now[i]&&!prev[i]){rmAssign(now[4]?'4+'+i:String(i));return;}}
  if(now[4])c.lb=true;else if(c.lb&&prev[4]){rmAssign('4');}}
padHelp=function(){const pb=bfor(P.cls).pad,h=$('help');const L=id=>padGlyph(pb[id]);h.innerHTML=`🎮 <b>Mando:</b> Stick izq. mover · Stick der. cámara · ${L('atacar')}: atacar · ${L('especial')}: especial · ${L('esquivar')}: esquivar · ${L('usar')}: usar · ${L('pocion')}: poción · Habilidades: ${['sk0','sk1','sk2','sk3','sk4'].map(L).join(', ')} · <i>Personalízalo en Pausa → Controles</i>`;h.style.opacity=1;clearTimeout(h._t);h._t=setTimeout(()=>h.style.opacity=0,11000);};

// ---------- panel de personalización ----------
const RM={cls:null,dev:isTouch?'pad':'kb',cap:null,eatClick:false};
{const st=document.createElement('style');st.textContent=`
#remap{margin-top:18px;border-top:1px solid var(--line);padding-top:10px}
#remap .rmTop{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:8px 0}
#remap .rmH button,#remap .rmD button,#remap .rmF button{background:#241b2a;border:1px solid var(--line);color:#e9dcc0;border-radius:10px;padding:7px 12px;font-weight:700;cursor:pointer;font-size:13px}
#remap .rmH button.on,#remap .rmD button.on{border-color:#ffd76a;color:#ffd76a;background:#3a2c1a}
#remap .rmT td{padding:5px 8px;font-size:13px}#remap .rmT tr.g td{color:var(--gold);font-family:Cinzel,serif;font-size:12px;letter-spacing:1px;padding-top:12px}
#remap .rmK{min-width:96px;background:#1c1622;border:1px solid #5a4a3a;color:#fff;border-radius:8px;padding:6px 10px;font-weight:800;cursor:pointer;font-size:13px}
#remap .rmK:hover{border-color:#ffd76a}#remap .rmK.cap{border-color:#ffd76a;color:#ffd76a;animation:rmBl .7s infinite alternate}
#remap .rmK.cus{border-color:#7ad87a}
@keyframes rmBl{from{box-shadow:0 0 0 #ffd76a}to{box-shadow:0 0 12px #ffd76a}}
#remap .rmF{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}`;document.head.appendChild(st);}
function rmEl(){let el=$('remap');if(!el){el=document.createElement('div');el.id='remap';}const s=$('settings');if(s&&el.parentNode!==s)s.appendChild(el);return el;}
function rmRender(){const el=rmEl();const c=RM.cls||(mode==='menu'||mode==='load'?(typeof menuHero!=='undefined'?menuHero:P.cls):P.cls);RM.cls=c;const b=bfor(c),d=defBind(),pad=RM.dev==='pad';
  let rows='',g='';for(const a of BACT){if(pad&&a.nopad)continue;if(a.g!==g){g=a.g;rows+=`<tr class="g"><td colspan="3">${g}</td></tr>`;}
    if(pad){const v=b.pad[a.id];rows+=`<tr><td>${a.n(c)}</td><td><button class="rmK${v!==d.pad[a.id]?' cus':''}" data-a="${a.id}" data-s="0">${padGlyph(v)}</button></td><td></td></tr>`;}
    else{const v=b.kb[a.id];rows+=`<tr><td>${a.n(c)}</td>`+[0,1].map(s=>`<td><button class="rmK${v[s]!==d.kb[a.id][s]?' cus':''}" data-a="${a.id}" data-s="${s}">${keyLab(v[s])}</button></td>`).join('')+'</tr>';}}
  el.innerHTML=`<h3 class="t">🎮 Personalizar controles</h3>
  <p class="sub">Cada héroe tiene sus propios controles. Toca una casilla y luego pulsa la tecla, el botón del ratón (o la rueda) o el botón del mando que quieras. <b>Supr</b> = dejar vacía · <b>Esc</b> = cancelar. Si la tecla ya estaba usada, se quita de la otra acción.${pad?' <b>Mando detectado: '+(PC.padOn?PADNAME[PADT]:'ninguno (conéctalo y pulsa un botón)')+'</b>.':''}${pad?' En el mando puedes combinar <b>LB + otro botón</b>. Los sticks siempre mueven y giran la cámara.':''}</p>
  <div class="rmTop"><div class="rmH">${BHEROS.map(h=>`<button data-h="${h}" class="${h===c?'on':''}">${CLASSES[h].icon} ${CLASSES[h].name}</button>`).join(' ')}</div>
  <div class="rmD"><button data-d="kb" class="${pad?'':'on'}">⌨️ Teclado y ratón</button> <button data-d="pad" class="${pad?'on':''}">🎮 Mando</button></div></div>
  <table class="tbl rmT">${pad?'':'<tr><th>Acción</th><th>Principal</th><th>Alternativa</th></tr>'}${rows}</table>
  <div class="rmF"><button data-x="reset">↺ Restablecer ${CLASSES[c].name}</button><button data-x="copy">📋 Copiar a todos los héroes</button><button data-x="all">↺ Restablecer todos</button></div>`;
  el.querySelectorAll('.rmH button').forEach(x=>x.onclick=()=>{rmCancel(true);RM.cls=x.dataset.h;rmRender();});
  el.querySelectorAll('.rmD button').forEach(x=>x.onclick=()=>{rmCancel(true);RM.dev=x.dataset.d;rmRender();});
  el.querySelectorAll('.rmK').forEach(x=>x.onclick=e=>{e.stopPropagation();if(RM.cap&&RM.cap.el===x){rmCancel();return;}rmCancel(true);RM.cap={kind:RM.dev,id:x.dataset.a,s:+x.dataset.s,el:x,t0:performance.now(),lb:false};x.classList.add('cap');x.textContent=RM.dev==='pad'?'Pulsa un botón…':'Pulsa una tecla…';});
  el.querySelectorAll('.rmF button').forEach(x=>x.onclick=()=>{rmCancel(true);const k=x.dataset.x;
    if(k==='reset'){BIND[c]=defBind();toast('Controles de '+CLASSES[c].name+' restablecidos','g');}
    else if(k==='copy'){for(const h of BHEROS)if(h!==c)BIND[h]=JSON.parse(JSON.stringify(bfor(c)));toast('Controles copiados a todos los héroes','g');}
    else{BIND={};toast('Todos los controles restablecidos','g');}saveBind();rmRender();});}
function rmCancel(silent){if(!RM.cap)return;RM.cap=null;if(!silent)rmRender();}
function rmAssign(v){const cap=RM.cap;if(!cap)return;RM.cap=null;const b=bfor(RM.cls);
  if(cap.kind==='kb'){if(v){for(const a of BACT){const x=b.kb[a.id];for(let s=0;s<2;s++)if(x[s]===v&&!(a.id===cap.id&&s===cap.s)){x[s]=null;if(a.id!==cap.id)toast(keyLab(v)+' se quitó de «'+a.n(RM.cls).replace(/ \(.*\)/,'')+'»');}}}b.kb[cap.id][cap.s]=v;}
  else{if(v){for(const a of BACT){if(a.nopad||a.id===cap.id)continue;if(b.pad[a.id]===v){b.pad[a.id]=null;toast(padLab(v)+' se quitó de «'+a.n(RM.cls).replace(/ \(.*\)/,'')+'»');}}}b.pad[cap.id]=v;}
  saveBind();rmRender();}
{const _bs=buildSettings;buildSettings=function(){_bs();rmRender();};}
{const _op=openPause;openPause=function(){releaseAll();padRelease();RM.cls=P.cls;if(PC.padOn)RM.dev='pad';_op();rmRender();};}
{const _tm=toMenu;toMenu=function(){_tm();RM.cls=null;try{rmRender();}catch(e){}};}
{const _ph=pickHero;pickHero=function(h){_ph(h);if(mode==='menu'&&!RM.cap){RM.cls=h;try{rmRender();}catch(e){}}};}
