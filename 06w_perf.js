// =====================================================================
//  RENDIMIENTO: resolución dinámica y recortes automáticos si el
//  dispositivo va lento (mide los fotogramas reales)
// =====================================================================
const PERF={last:0,ema:16.7,t:0,lvl:0,pr:null,grassK:1};
function perfTune(now){if(!PERF.last){PERF.last=now;return;}const dt=Math.min(100,now-PERF.last);PERF.last=now;if(document.hidden||mode!=='play')return;
  PERF.ema=lerp(PERF.ema,dt,.05);PERF.t+=dt;if(PERF.t<2000)return;PERF.t=0;
  const base=QUAL[SET.quality].pr,minPr=isTouch?.7:.8;if(PERF.pr===null)PERF.pr=renderer.getPixelRatio();
  if(PERF.ema>23){// lento (< ~43 fps)
    if(PERF.pr>minPr+.01){PERF.pr=Math.max(minPr,PERF.pr-.15);renderer.setPixelRatio(PERF.pr);renderer.setSize(innerWidth,innerHeight);}
    else if(PERF.lvl===0){PERF.lvl=1;PERF.grassK=.7;}
    else if(PERF.lvl===1&&sun.castShadow){PERF.lvl=2;sun.castShadow=false;}
    else if(PERF.lvl===2){PERF.lvl=3;PERF.grassK=.45;}}
  else if(PERF.ema<17.5){// sobra rendimiento: se recupera calidad poco a poco
    if(PERF.lvl>=3){PERF.lvl=2;PERF.grassK=.7;}else if(PERF.lvl===2){PERF.lvl=1;sun.castShadow=QUAL[SET.quality].shadow>0;}else if(PERF.lvl===1){PERF.lvl=0;PERF.grassK=1;}
    else if(PERF.pr<base-.01){PERF.pr=Math.min(base,PERF.pr+.1);renderer.setPixelRatio(PERF.pr);renderer.setSize(innerWidth,innerHeight);}}}
// solo los enemigos cercanos proyectan sombra (la pasada de sombras es de lo más caro)
let lodT=0;
function enemyLOD(dt){lodT-=dt;if(lodT>0)return;lodT=.3;const R2=isTouch?22:32;
  for(const e of ENEMIES){if(!e.R.g.visible)continue;const want=e.d<R2;if(e.shOn===want)continue;e.shOn=want;e.R.g.traverse(o=>{if(!o.isMesh)return;if(o.userData.cs===undefined)o.userData.cs=o.castShadow;o.castShadow=want&&o.userData.cs;});}}
