// =====================================================================
//  MANDOS XBOX / PLAYSTATION / SWITCH: detección, glifos y cambio automático de interfaz
// =====================================================================
function touchUI(){return isTouch&&INMODE!=='pad';}
{const st=document.createElement('style');st.textContent=`
.pgl{text-shadow:none;display:inline-flex;align-items:center;justify-content:center;min-width:20px;height:20px;padding:0 5px;border-radius:10px;font-weight:900;font-size:12px;line-height:1;color:#111;vertical-align:middle;box-sizing:border-box}
.pgl.pf{border-radius:50%;width:20px;padding:0;box-shadow:inset 0 -2px 0 rgba(0,0,0,.25)}
.pgl.ps{background:#e6dfcf!important;color:#111!important;border-radius:5px}.pgl.pd{background:#3a3a44;color:#fff;border-radius:5px}
#skBar kbd .pgl,#actHint kbd .pgl{margin:-2px 0}#skBar kbd:has(.pgl),#actHint kbd:has(.pgl){background:none!important;border:none!important;padding:0!important}#remap .rmK .pgl{margin:0 1px}
#padLegend{position:fixed;right:16px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:60;display:none;gap:14px;background:rgba(10,6,14,.82);border:1px solid rgba(255,210,122,.45);border-radius:12px;padding:7px 14px;font-weight:800;font-size:14px;color:#f1e6cc;align-items:center;pointer-events:none}
#padLegend span.l{display:inline-flex;gap:6px;align-items:center}
#padBadge{position:absolute;right:12px;top:calc(176px + env(safe-area-inset-top));font-size:12px;font-weight:800;background:rgba(0,0,0,.55);border:1px solid rgba(255,210,122,.4);border-radius:8px;padding:3px 8px;display:none;color:#f1e6cc}`;document.head.appendChild(st);}
{const d=document.createElement('div');d.id='padLegend';document.body.appendChild(d);const b=document.createElement('div');b.id='padBadge';$('hud').appendChild(b);}
function setInMode(m){if(INMODE===m)return;INMODE=m;hudCache.kb='';hudCache.act='';
  if(mode==='play'){const tu=touchUI();$('btns').style.display=tu?'block':'none';if(tu){$('skBar').innerHTML='';$('actHint').style.display='none';}
    try{if(_ultBtn&&!tu)_ultBtn.style.display='none';}catch(e){}}
  padUI();}
function padUI(){const L=$('padLegend'),B=$('padBadge');const on=INMODE==='pad'&&PC.padOn;
  B.style.display=on&&mode==='play'?'block':'none';if(on)B.innerHTML='🎮 '+PADNAME[PADT];
  if(on&&mode!=='play'&&mode!=='load'){L.style.display='flex';L.innerHTML=`<span class="l">${btnGl(0)} Aceptar</span><span class="l">${btnGl(1)} Volver</span><span class="l"><span class="pgl pd">✚</span> Elegir</span>`+(mode==='map'?`<span class="l">${btnGl(6)}${btnGl(7)} Zoom</span>`:'');}else L.style.display='none';}
// detectar con qué estás jugando
addEventListener('touchstart',()=>setInMode('touch'),{passive:true,capture:true});
addEventListener('keydown',e=>{if(!e._syn&&!isTouch)setInMode('kb');},true);
addEventListener('mousedown',()=>{if(!isTouch)setInMode('kb');},true);
addEventListener('gamepadconnected',e=>{PADT=padType(e.gamepad.id);setTimeout(()=>{toast('🎮 Mando de '+PADNAME[PADT]+' listo','g');if(e.gamepad.mapping!=='standard')toast('Este mando no usa el mapeo estándar: si algún botón no coincide, cámbialo en Controles.','r');},50);setInMode('pad');try{rmRender();}catch(_){}});
let _lastMode='';
(function padWatch(){const p=getPad();if(p){const t=padType(p.id);if(t!==PADT){PADT=t;hudCache.kb='';}
  if(performance.now()-PC.lastPadT<150)setInMode('pad');}
  if(mode!==_lastMode){_lastMode=mode;padUI();}requestAnimationFrame(padWatch);})();
// al empezar a jugar con mando en iPad: sin botones táctiles
{const _sg=startGame;startGame=function(){_sg();if(INMODE==='pad'){$('btns').style.display='none';$('stickHint').style.display='none';hudCache.kb='';}padUI();};}
