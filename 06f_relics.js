// =====================================================================
//  RELIQUIAS DE LOS JEFES, POTENCIADORES, ESPINAS, SANGRADO E INVISIBILIDAD
// =====================================================================
const REL={};
const RELICS={
  piel:{n:'Piel de Fenrok',ic:'🐺',from:'lobo',d:'Una capa hecha con la piel del Lobo Gigante. Eres INMUNE al fuego, al veneno y a las quemaduras, y recibes un 15% menos de daño.'},
  roca:{n:'Roca de Gorr',ic:'🪨',from:'golem',d:'Una piedra mágica del Gólem Colosal. Tu esquiva se convierte en un TELETRANSPORTE y puedes volverte INVISIBLE 8 s (botón 👻 o tecla T) para pasar sin ser visto.'},
  colmillo:{n:'Colmillo de Grumbar',ic:'🦷',from:'troll',d:'El colmillo del Troll Gigante te da AGILIDAD: atacas un 20% más rápido, te mueves un 12% más rápido y esquivar cuesta la mitad de aguante.'}
};
function giveRelic(k){if(REL[k])return false;REL[k]=1;refreshStats();const R=RELICS[k];toast(R.ic+' '+R.n,'g');saveSoon();return true;}
// ---------- sangrado ----------
function bleedTick(e,dt){e.bleed-=dt;e.bleedT=(e.bleedT||0)-dt;if(e.bleedT<=0){e.bleedT=.5;damageEnemy(e,e.bleedDmg||3,{kx:0,kz:0,kb:0,noStagger:true,col:'#ff3a3a',raw:true});}
  if(RND()<.4)emit(sparks,e.x+rr(-.3,.3),(e.y||0)+e.R.hc,e.z+rr(-.3,.3),rr(-.5,.5),-1,rr(-.5,.5),.5,.7,.05,.05,8,1);}
// ---------- espinas (escudo de pinchos / coraza de pinchos) ----------
function thornsHit(dmg,fx,fz){const k=Math.max(P.stats.thorns||0,P.thornsT>0?.8:0);if(!k)return;let best=null,bd=6;
  for(const e of ENEMIES){if(e.state==='dead'||e.state==='gone'||e.T.animal)continue;const d=Math.hypot(e.x-fx,e.z-fz);if(d<bd){bd=d;best=e;}}
  if(!best||Math.hypot(best.x-P.pos.x,best.z-P.pos.z)>8)return;damageEnemy(best,Math.max(1,Math.round(dmg*k)),{kx:0,kz:0,kb:2,noStagger:true,col:'#c8ff6a',raw:true});if(P.thornsT>0)bleedEnemy(best,4);
  for(let i=0;i<10;i++)emit(sparks,P.pos.x,P.pos.y+1.2,P.pos.z,(best.x-P.pos.x)*rr(.5,1.5),rr(0,2),(best.z-P.pos.z)*rr(.5,1.5),.3,.7,1,.4,0,1);}
// ---------- teletransporte (Roca de Gorr) ----------
function blinkDodge(){let y=inputDirYaw();if(y===null)y=P.yaw;P.yaw=y;const fx=Math.sin(y),fz=Math.cos(y);
  for(let i=0;i<26;i++)emit(soft,P.pos.x+rr(-.5,.5),P.pos.y+rr(0,2),P.pos.z+rr(-.5,.5),rr(-2,2),rr(0,2),rr(-2,2),.6,.6,.45,1,0,2);
  for(let k=0;k<20;k++)tryMove(fx*.5,fz*.5);P.inv=.45;P.dodge={t:0,dur:.18,dx:fx,dz:fz,blink:true};
  for(let i=0;i<26;i++)emit(sparks,P.pos.x+rr(-.5,.5),P.pos.y+rr(0,2),P.pos.z+rr(-.5,.5),rr(-2,2),rr(0,3),rr(-2,2),.6,.7,.55,1,4,1);CAMS(.15);}
// ---------- invisibilidad (Roca de Gorr) ----------
function invisPress(){if(mode!=='play'||!P.alive)return;if(!REL.roca){showMsg('Necesitas la 🪨 Roca de Gorr (vence al Gólem Colosal)',2.2);return;}if(P.invisCd>0)return;
  P.invis=8;P.invisCd=40;ENEMIES.forEach(e=>{if(!e.T.boss&&!e.horde&&(e.state==='chase'||e.state==='wind'||e.state==='atk'||e.state==='rec')){e.state='home';if(e.ring){e.ring.life=0;e.ring=null;}}});
  setGhost(true);showMsg('👻 ¡Invisible! Los enemigos no te ven durante 8 s.<br><small>Atacar o recibir daño rompe la invisibilidad.</small>',2.4);}
function breakInvis(){if(P.invis<=0)return;P.invis=0;setGhost(false);}
function setGhost(on){if(!P.H)return;P.H.root.traverse(o=>{if(o.isMesh&&o.material){const ms=Array.isArray(o.material)?o.material:[o.material];ms.forEach(m=>{if(on){if(m.userData.op0===undefined){m.userData.op0=m.opacity;m.userData.tr0=m.transparent;}m.transparent=true;m.opacity=.25;}else if(m.userData.op0!==undefined){m.opacity=m.userData.op0;m.transparent=m.userData.tr0;}m.needsUpdate=true;});}});}
// ---------- potenciadores (elixires de la mesa de artesanía) ----------
const BUFFS={fuerza:['💪','Elixir de fuerza'],piedra:['🪨','Tónico de piedra'],aceite:['☠️','Aceite venenoso']};
function addBuff(k,t){const had=P.buf[k]>0;P.buf[k]=Math.max(P.buf[k]||0,t);if(!had)refreshStats();}
function updBuffs(dt){let ch=false;for(const k in P.buf){if(P.buf[k]>0){P.buf[k]-=dt;if(P.buf[k]<=0){P.buf[k]=0;ch=true;toast(BUFFS[k][0]+' Se acabó: '+BUFFS[k][1]);}}}if(ch)refreshStats();
  if(P.thornsT>0){P.thornsT-=dt;if(RND()<.3)emit(sparks,P.pos.x+rr(-.6,.6),P.pos.y+rr(.3,2),P.pos.z+rr(-.6,.6),0,.5,0,.4,.6,1,.4,0,0);}
  if(P.invisCd>0)P.invisCd-=dt;if(P.invis>0){P.invis-=dt;if(P.invis<=0){setGhost(false);showMsg('Vuelves a ser visible',1.4);}}
  if(REL.piel&&P.burn>0)P.burn=0;}
function buffHTML(){const a=[];for(const k in P.buf)if(P.buf[k]>0)a.push(`<span>${BUFFS[k][0]} ${Math.ceil(P.buf[k])}s</span>`);if(P.thornsT>0)a.push(`<span>🌵 ${Math.ceil(P.thornsT)}s</span>`);if(P.invis>0)a.push(`<span>👻 ${Math.ceil(P.invis)}s</span>`);return a.join('');}
