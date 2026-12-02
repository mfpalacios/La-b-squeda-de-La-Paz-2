// =====================================================================
//  PARTIDAS GUARDADAS (3 ranuras) · NUEVA PARTIDA SIN BORRAR LAS DEMÁS
// =====================================================================
function slotLocal(n){try{const s=localStorage.getItem(slotKey(n));return s?JSON.parse(s):null;}catch(e){return null;}}
async function slotCloud(n){if(!cloudDB||!cloudUID)return null;try{const snap=await Promise.race([cloudDB.doc('data/users/'+cloudUID+'/'+slotDoc(n)).get(),new Promise((_,r)=>setTimeout(()=>r(0),6000))]);return snap&&snap.exists?snap.data():null;}catch(e){return null;}}
function slotInfo(d){if(!d||!d.PROG)return null;let best=null;for(const k of CLASS_IDS){const p=d.PROG[k];if(p&&(!best||p.lvl>best.lvl||(p.lvl===best.lvl&&k===d.cls)))best={k,lvl:p.lvl};}
  const rel=d.REL?Object.keys(d.REL).length:0,fin=d.fin||{};const stage=fin.dead?'🏆 Malvor vencido':fin.entered?'🗝️ En la mazmorra':d.boss?'👑 Sylvaran vencido':d.gate?'🏰 Dentro de la ciudadela':'🌲 Explorando la isla';
  return {cls:d.cls||best.k,best,oro:(d.INV&&d.INV.oro)||0,rel,stage,t:d.t||0};}
const SLOTDATA={};
function openSlots(msg){const el=$('slots');$('slotMsg').innerHTML=msg||'Cada ranura guarda una aventura distinta. Puedes jugar varias partidas sin perder ninguna.';showScreen('slots');renderSlots();
  for(const n of[1,2,3])slotCloud(n).then(d=>{if(!d)return;const l=slotLocal(n);if(!l||(d.t||0)>(l.t||0)){SLOTDATA[n]=d;renderSlots();}});}
function renderSlots(){$('slotList').innerHTML=[1,2,3].map(n=>{const d=n===SLOT?saveData():(SLOTDATA[n]||slotLocal(n)),I=hasProgressData(d)?slotInfo(d):null,cur=n===SLOT;
  const date=I&&I.t?new Date(I.t).toLocaleDateString('es',{day:'numeric',month:'short'})+' '+new Date(I.t).toLocaleTimeString('es',{hour:'2-digit',minute:'2-digit'}):'';
  return `<div class="sslot ${cur?'cur':''}"><div class="sn">${n}</div><div class="si">${I?`<b>${CLASSES[I.cls].icon} ${CLASSES[I.cls].name} · Nv ${I.best.lvl}</b><span>${I.stage} · 🪙 ${I.oro} · 🎁 ${I.rel}/4 reliquias</span><small>${cur?'Partida actual':'Guardada '+date}</small>`:`<b>Ranura vacía</b><span>Lista para una nueva aventura</span>`}</div>
    <div class="sb">${cur?'<button class="go" data-a="play" data-n="'+n+'">▶ Jugar</button>':I?'<button class="go" data-a="load" data-n="'+n+'">▶ Cargar</button>':'<button class="go" data-a="new" data-n="'+n+'">✨ Nueva partida</button>'}${I?`<button class="go alt" data-a="del" data-n="${n}">${cur?'↺ Empezar de nuevo':'🗑️ Borrar'}</button>`:''}</div></div>`;}).join('');
  $('slotList').querySelectorAll('button').forEach(b=>b.onclick=()=>slotAction(b.dataset.a,+b.dataset.n,b));}
function hasProgressData(d){if(!d||!d.PROG)return false;return CLASS_IDS.some(k=>d.PROG[k]&&(d.PROG[k].lvl>1||d.PROG[k].xp>0))||(d.STATS&&d.STATS.chests>0);}
async function slotAction(a,n,b){
  if(a==='play'){hideScreen('slots');return;}
  if(a==='load'||a==='new'){saveNow();noSave=true;try{localStorage.setItem('lbdlp.slot',String(n));}catch(e){}if(a==='new'){try{localStorage.removeItem(slotKey(n));}catch(e){}if(cloudDB&&cloudUID){try{await cloudDB.doc('data/users/'+cloudUID+'/'+slotDoc(n)).delete();}catch(e){}}}
    $('slotMsg').innerHTML=a==='new'?'✨ Preparando una nueva aventura…':'📂 Cargando la partida '+n+'…';setTimeout(()=>{try{location.reload();}catch(e){}},250);return;}
  if(a==='del'){if(b.dataset.ok!=='1'){b.dataset.ok='1';b.innerHTML='⚠️ ¿Seguro? Pulsa otra vez';setTimeout(()=>{if(b.isConnected){b.dataset.ok='';b.innerHTML=n===SLOT?'↺ Empezar de nuevo':'🗑️ Borrar';}},3500);return;}
    if(n===SLOT){resetProgress();return;}try{localStorage.removeItem(slotKey(n));}catch(e){}delete SLOTDATA[n];if(cloudDB&&cloudUID){try{await cloudDB.doc('data/users/'+cloudUID+'/'+slotDoc(n)).delete();}catch(e){}}renderSlots();}}
function initSlots(){document.querySelectorAll('.bSlots').forEach(b=>b.onclick=()=>openSlots());document.querySelectorAll('.bNew').forEach(b=>b.onclick=()=>openSlots('Elige una ranura <b>vacía</b> para empezar una aventura nueva. Tus otras partidas no se tocan.'));$('slotClose').onclick=()=>hideScreen('slots');
  const tag=$('slotTag');if(tag)tag.textContent='📂 Partida '+SLOT;}
