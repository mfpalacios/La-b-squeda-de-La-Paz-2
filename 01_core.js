// =====================================================================
//  LA BÚSQUEDA DE LA PAZ — Fase 2
// =====================================================================
const $=id=>document.getElementById(id);
if(!window.THREE){$('lstep').textContent='No se pudo cargar el motor 3D. Revisa tu conexión y recarga.';return;}
const PI=Math.PI,TAU=PI*2;
const isTouch=('ontouchstart' in window)||navigator.maxTouchPoints>0;
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const lerp=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);};
const wrapA=a=>((a+PI)%TAU+TAU)%TAU-PI;
const angLerp=(a,b,t)=>a+wrapA(b-a)*t;
const easeOut=t=>1-Math.pow(1-t,3);
const easeIO=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
const dist2=(ax,az,bx,bz)=>Math.hypot(ax-bx,az-bz);
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const R1=rng(20261111);
const RND=Math.random;
const rr=(a,b)=>a+RND()*(b-a);
function hash(x,y){let h=(Math.imul(x|0,374761393)+Math.imul(y|0,668265263))|0;h=Math.imul(h^(h>>>13),1274126177);h^=h>>>16;return (h>>>0)/4294967296;}
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);const a=hash(xi,yi),b=hash(xi+1,yi),c=hash(xi,yi+1),d=hash(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function fbm(x,y,o){let s=0,a=.5,f=1,n=0;for(let i=0;i<o;i++){s+=a*vnoise(x*f,y*f);n+=a;a*=.5;f*=2.03;}return s/n;}

// ---------- configuración (se guarda en este dispositivo) ----------
const SETK='lbdlp.ajustes';
const SET=Object.assign({sens:1,invY:false,btn:1,quality:isTouch?'media':'alta',fps:false},(()=>{try{return JSON.parse(localStorage.getItem(SETK))||{};}catch(e){return{};}})());
function saveSet(){try{localStorage.setItem(SETK,JSON.stringify(SET));}catch(e){}}
const QUAL={baja:{pr:1,shadow:0,grass:.3,name:'Baja'},media:{pr:isTouch?1.35:1.5,shadow:1024,grass:.65,name:'Media'},alta:{pr:Math.min(window.devicePixelRatio||1,2),shadow:2048,grass:1,name:'Alta'}};

// ---------- mundo: alturas ----------
const R=430;
const CASTLE={x:0,z:-250},CAMP={x:0,z:230},CURSED={x:-165,z:-35},RUINS={x:58,z:-30};
const CASTLE_H=26,CAMP_H=5,CW=62;// CW = media anchura de la muralla
const GATE={x:0,z:CASTLE.z+CW};
const RIV_W=7,LAKE={x:150,z:121,rx:26,rz:19},LAKE2={x:-300,z:205,rx:30,rz:22},VOLC={x:300,z:-255,r:88,peak:58},HILL={x:-335,z:-150,r:62,h:32};
// torre del vigía: rampa en espiral (cada punto pertenece a una sola vuelta)
const TW={x:-335,z:-150,R:29,w:4.2,U:3,rise:7,B:null};
function towerH(x,z){const dx=x-TW.x,dz=z-TW.z,r=Math.hypot(dx,dz);if(r>TW.R)return null;if(TW.B===null)TW.B=heightRaw(TW.x+TW.R*.75,TW.z)+.05;let th=Math.atan2(dz,dx);if(th<0)th+=TAU;const f=th/TAU,q=(TW.R-r)/TW.w;const u=f+Math.floor(q-f);if(u<0)return null;return TW.B+TW.rise*Math.min(u,TW.U);}
function riverZ(x){return 128+12*Math.sin(x*.024+2);}
const BRIDGE=(()=>{let bz=128,bd=1e9;for(let z=100;z<160;z+=.5){const d=Math.abs(z-riverZ(Math.sin(z*.018)*24+Math.sin(z*.0063+1)*16));if(d<bd){bd=d;bz=z;}}return {x:Math.sin(bz*.018)*24+Math.sin(bz*.0063+1)*16,z:bz,hl:RIV_W+7,y:1.75};})();
function waterW(x,z){const lk=Math.min(Math.hypot((x-LAKE.x)/LAKE.rx,(z-LAKE.z)/LAKE.rz),Math.hypot((x-LAKE2.x)/LAKE2.rx,(z-LAKE2.z)/LAKE2.rz));return {w:Math.max(1-smooth(RIV_W,RIV_W+9,Math.abs(z-riverZ(x))),1-smooth(.85,1.3,lk)),lk};}
function pathX(z){return Math.sin(z*.018)*24+Math.sin(z*.0063+1)*16;}
function pathW(x,z){const wz=smooth(-132,-110,z)*(1-smooth(222,234,z));if(wz<=0)return 0;return (1-smooth(2.4,6.5,Math.abs(x-pathX(z))))*wz;}
function cursedW(x,z){const d=Math.hypot(x-CURSED.x,z-CURSED.z);return 1-smooth(58,100,d+(vnoise(x*.04,z*.04)-.5)*18);}
function heightRaw(x,z){
  const d=Math.hypot(x,z)/R;
  const m=1-smooth(.66,1.02,d);
  let h=(fbm(x*.0075+7.3,z*.0075+2.1,5)-.4)*28*m+m*4-(1-m)*7;
  h+=(fbm(x*.05,z*.05,2)-.5)*1.8*m;
  const pw=pathW(x,z);if(pw>0)h=lerp(h,clamp(h,1.6,9),pw);
  const dr=Math.hypot(x-RUINS.x,z-RUINS.z);if(dr<40)h=lerp(h,clamp(h,3,8),1-smooth(18,38,dr));
  const dc=Math.hypot(x-CASTLE.x,z-CASTLE.z);h=lerp(h,CASTLE_H,1-smooth(98,150,dc));
  const ds=Math.hypot(x-CAMP.x,z-CAMP.z);h=lerp(h,CAMP_H,1-smooth(10,28,ds));
  {const dv=Math.hypot(x-VOLC.x,z-VOLC.z)/VOLC.r;if(dv<1.4){const cone=VOLC.peak*Math.pow(1-Math.min(dv,1),1.25)+(fbm(x*.06,z*.06,2)-.5)*4*(1-Math.min(dv,1));const crater=(1-smooth(.12,.22,dv))*20;h=lerp(h,Math.max(h,cone+3)-crater,1-smooth(.95,1.35,dv));}}
  {const dh=Math.hypot(x-HILL.x,z-HILL.z)/HILL.r;if(dh<1.1){const hb=h;h+=HILL.h*(1-smooth(0,1,dh));if(dh<.62)h=lerp(h,hb+13.5,1-smooth(.52,.62,dh));}}
  {const W=waterW(x,z);if(W.w>0){const bed=W.lk<1.05?-2.4:-1.0;h=lerp(h,Math.min(h,bed),W.w);}}
  for(const g of GOB_CAMPS){const dg=Math.hypot(x-g.x,z-g.z);if(dg<16)h=lerp(h,g.h,1-smooth(6,15,dg));}
  return h;
}
// rejilla de alturas: el terreno dibujado y el juego usan exactamente la misma superficie
const TS=1000,THALF=TS/2,TILES=8,TSEG=isTouch?46:54,GN=TILES*TSEG,GSTEP=TS/GN;
let HG=null;
function buildHeightGrid(){HG=new Float32Array((GN+1)*(GN+1));for(let j=0;j<=GN;j++)for(let i=0;i<=GN;i++)HG[j*(GN+1)+i]=heightRaw(-THALF+i*GSTEP,-THALF+j*GSTEP);}
function heightAt(x,z){
  if(x>DUN_X||x<-DUN_X)return dunHeight(x,z);
  if(Math.abs(x-TW.x)<TW.R&&Math.abs(z-TW.z)<TW.R){const t=towerH(x,z);if(t!==null)return t;}
  if(!HG)return heightRaw(x,z);
  const fx=(x+THALF)/GSTEP,fz=(z+THALF)/GSTEP;if(fx<0||fz<0||fx>=GN||fz>=GN)return -8;
  const i=fx|0,j=fz|0,u=fx-i,v=fz-j,W=GN+1;
  const a=HG[j*W+i],b=HG[j*W+i+1],c=HG[(j+1)*W+i],d=HG[(j+1)*W+i+1];
  // mismo reparto de triángulos que PlaneGeometry
  const hh=u+v<1?a+(b-a)*u+(c-a)*v:d+(c-d)*(1-u)+(b-d)*(1-v);
  if(Math.abs(z-BRIDGE.z)<BRIDGE.hl&&Math.abs(x-BRIDGE.x)<2.4)return Math.max(hh,BRIDGE.y);
  return hh;
}
const GOB_CAMPS=[];
const SAFE=[];
// fase 4: guaridas de minijefes, cueva del troll, tiendas y mesa
const LAIRS={lobo:{x:-205,z:-82,name:'Guarida del Hombre Lobo'},golem:{x:-120,z:12,name:'Círculo del Gólem'}};
const CAVE={x:-222,z:-12};
const TENTS=[{x:-62,z:-98,name:'Bruno, el buhonero errante',c:'#6a3a2a',h:'#2a2a2a',b:'#6a5a4a',hello:'¡El bosque maldito es peligroso! Llévate algo antes de entrar.'},{x:-150,z:76,name:'Lía, la herbolaria',c:'#2a5a3a',h:'#4a6a2a',b:'#d8c8a8',hello:'Mis pociones curan hasta las mordidas de hombre lobo.'},{x:-246,z:-104,name:'Gael, el chatarrero',c:'#4a4a5a',h:'#1a1a1a',b:'#8a8a8a',hello:'¿Buscas mejor acero? Lo cambio por materiales raros.'}];
const DUN_X=520;// más allá de esta distancia en x estamos bajo tierra// zonas seguras {x,z,r}
// ---------- render ----------
const canvas=$('c');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(QUAL[SET.quality].pr);
renderer.setSize(innerWidth,innerHeight);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.0;
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene();
const FOG_BASE=new THREE.Color(0x2c2440),FOG_CURSE=new THREE.Color(0x150c1c);
scene.fog=new THREE.FogExp2(FOG_BASE.clone(),.0072);
const camera=new THREE.PerspectiveCamera(62,innerWidth/innerHeight,.1,430);
const col=h=>new THREE.Color(h).convertSRGBToLinear();

function canvasTex(w,h,draw,rep,linear){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());t.encoding=linear?THREE.LinearEncoding:THREE.sRGBEncoding;if(rep)t.repeat.set(rep[0],rep[1]);return t;}
const glowTex=canvasTex(64,64,(g)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);},null,true);
let groundTex,stoneTex,woodTex;

// ---------- luces ----------
const SUN_DIR=new THREE.Vector3(.22,.27,-1).normalize();
const hemi=new THREE.HemisphereLight(0x8a90d0,0x3a2a22,.75);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xffb27c,1.7);
Object.assign(sun.shadow.camera,{left:-38,right:38,top:38,bottom:-38,near:1,far:240});
sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;scene.add(sun);scene.add(sun.target);
const fill=new THREE.DirectionalLight(0x6070c8,.45);fill.position.set(-.3,.6,1);scene.add(fill);
let grassChunks=[];
function applyQuality(){
  const q=QUAL[SET.quality];renderer.setPixelRatio(q.pr);renderer.setSize(innerWidth,innerHeight);
  sun.castShadow=q.shadow>0;
  if(q.shadow&&sun.shadow.mapSize.x!==q.shadow){sun.shadow.mapSize.set(q.shadow,q.shadow);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null;}}
  grassChunks.forEach(c=>c.mesh.count=Math.floor(c.max*q.grass));
}

// ---------- helpers de malla ----------
const M4=(x,y,z,rx=0,ry=0,rz=0,s=1,sy,sz)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(s,sy===undefined?s:sy,sz===undefined?s:sz));
function part(geo,hex,m){const g=geo.index?geo.toNonIndexed():geo;if(m)g.applyMatrix4(m);const n=g.attributes.position.count,c=new Float32Array(n*3),cc=typeof hex==='object'?hex:col(hex);for(let i=0;i<n;i++){c[i*3]=cc.r;c[i*3+1]=cc.g;c[i*3+2]=cc.b;}g.setAttribute('color',new THREE.BufferAttribute(c,3));if(g.attributes.uv)g.deleteAttribute('uv');return g;}
function merge(parts){let t=0;parts.forEach(g=>t+=g.attributes.position.count);const P=new Float32Array(t*3),N=new Float32Array(t*3),C=new Float32Array(t*3);let o=0;parts.forEach(g=>{P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);C.set(g.attributes.color.array,o*3);o+=g.attributes.position.count;});const out=new THREE.BufferGeometry();out.setAttribute('position',new THREE.BufferAttribute(P,3));out.setAttribute('normal',new THREE.BufferAttribute(N,3));out.setAttribute('color',new THREE.BufferAttribute(C,3));out.computeBoundingSphere();return out;}
function mesh(geo,mat,x,y,z,parent,rx=0,ry=0,rz=0,shadow=true){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=shadow!==false;m.receiveShadow=true;(parent||scene).add(m);return m;}
window.__mesh=mesh;
// une mallas fijas que comparten material (menos llamadas de dibujo)
function mergeStatic(list,parent){const by=new Map();
  for(const m of list){if(!m.isMesh||m.isInstancedMesh||m.children.length||!m.material||m.material.isShaderMaterial||Array.isArray(m.material))continue;if(!by.has(m.material))by.set(m.material,[]);by.get(m.material).push(m);}
  by.forEach((ms,mat)=>{if(ms.length<2)return;let n=0;const gs=ms.map(m=>{m.updateMatrix();const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);n+=g.attributes.position.count;return g;});
    const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;gs.forEach(g=>{const c=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);o+=c;});
    const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.computeBoundingSphere();
    const M=new THREE.Mesh(G,mat);M.castShadow=ms.some(m=>m.castShadow);M.receiveShadow=true;(parent||ms[0].parent).add(M);ms.forEach(m=>m.parent.remove(m));});}
const Box=(w,h,d)=>new THREE.BoxGeometry(w,h,d),Cyl=(a,b,h,s=10)=>new THREE.CylinderGeometry(a,b,h,s),Sph=(r,a=12,b=10)=>new THREE.SphereGeometry(r,a,b),Cone=(r,h,s=10)=>new THREE.ConeGeometry(r,h,s);
const std=(hex,metal=0,rough=.85,extra)=>new THREE.MeshStandardMaterial(Object.assign({color:col(hex),metalness:metal,roughness:rough},extra||{}));
const lam=(hex,extra)=>new THREE.MeshLambertMaterial(Object.assign({color:col(hex)},extra||{}));
const basic=(hex,extra)=>new THREE.MeshBasicMaterial(Object.assign({color:hex},extra||{}));

// instancias por bloques: solo se dibujan los bloques que la cámara ve
function chunked(geo,mat,list,opts={}){
  const size=opts.chunk||70,groups=new Map();
  list.forEach(o=>{const k=Math.floor(o.x/size)+','+Math.floor(o.z/size);if(!groups.has(k))groups.set(k,[]);groups.get(k).push(o);});
  const out=[];
  groups.forEach(items=>{
    let cx=0,cz=0,cy=0;items.forEach(o=>{cx+=o.x;cz+=o.z;cy+=o.y;});cx/=items.length;cz/=items.length;cy/=items.length;
    let rad=0;items.forEach(o=>rad=Math.max(rad,Math.hypot(o.x-cx,o.z-cz,(o.y-cy))+(opts.r||6)*(o.s||1)));
    const g=geo.clone();g.boundingSphere=new THREE.Sphere(new THREE.Vector3(cx,cy,cz),rad);
    const im=new THREE.InstancedMesh(g,mat,items.length);
    items.forEach((o,i)=>{im.setMatrixAt(i,M4(o.x,o.y,o.z,o.rx||0,o.ry||0,o.rz||0,o.s||1,o.sy,o.sz));o.im=im;o.idx=i;});
    im.instanceMatrix.needsUpdate=true;im.castShadow=opts.shadow!==false;im.receiveShadow=true;
    // el culling usa la esfera del bloque completo
    im.frustumCulled=true;scene.add(im);out.push({mesh:im,max:items.length});
  });
  return out;
}

// ---------- colisiones ----------
const CELL=8,GRID=new Map(),BOXES=[];
function addCircle(x,z,r,ref){const o={x,z,r,ref};const k=Math.floor(x/CELL)+','+Math.floor(z/CELL);if(!GRID.has(k))GRID.set(k,[]);GRID.get(k).push(o);return o;}
function addBox(minx,maxx,minz,maxz,tag){BOXES.push({minx,maxx,minz,maxz,tag});}
function nearCircles(x,z,fn){const cx=Math.floor(x/CELL),cz=Math.floor(z/CELL);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=GRID.get((cx+i)+','+(cz+j));if(a)for(const c of a)fn(c);}}
function collide(p,rad){
  let hitTag=null;
  nearCircles(p.x,p.z,c=>{if(c.r<=0)return;const dx=p.x-c.x,dz=p.z-c.z,d=Math.hypot(dx,dz),m=c.r+rad;if(d<m&&d>1e-4){p.x+=dx/d*(m-d);p.z+=dz/d*(m-d);}});
  for(const d of dummies){if(d.dead)continue;const dx=p.x-d.x,dz=p.z-d.z,dd=Math.hypot(dx,dz),m=.45+rad;if(dd<m&&dd>1e-4){p.x+=dx/dd*(m-dd);p.z+=dz/dd*(m-dd);}}
  for(const b of BOXES){const qx=clamp(p.x,b.minx,b.maxx),qz=clamp(p.z,b.minz,b.maxz),dx=p.x-qx,dz=p.z-qz,d2=dx*dx+dz*dz;
    if(d2<rad*rad){hitTag=b.tag||hitTag;if(d2>1e-8){const d=Math.sqrt(d2);p.x+=dx/d*(rad-d);p.z+=dz/d*(rad-d);}else{const l=p.x-b.minx,r=b.maxx-p.x,f=p.z-b.minz,k=b.maxz-p.z,mn=Math.min(l,r,f,k);if(mn===l)p.x=b.minx-rad;else if(mn===r)p.x=b.maxx+rad;else if(mn===f)p.z=b.minz-rad;else p.z=b.maxz+rad;}}}
  return hitTag;
}
// registro de ocupación para que nada quede encimado al generar el mundo
const PL=new Map(),PLC=6;
function plFree(x,z,r){const cx=Math.floor(x/PLC),cz=Math.floor(z/PLC),n=Math.ceil((r+4)/PLC);for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const a=PL.get((cx+i)+','+(cz+j));if(a)for(const o of a)if(Math.hypot(x-o.x,z-o.z)<r+o.r)return false;}return true;}
function plAdd(x,z,r){const k=Math.floor(x/PLC)+','+Math.floor(z/PLC);if(!PL.has(k))PL.set(k,[]);PL.get(k).push({x,z,r});}
function reserved(x,z){
  if(Math.hypot(x-TW.x,z-TW.z)<TW.R+5)return true;
  if(Math.hypot(x-CAMP.x,z-CAMP.z)<26)return true;
  if(Math.hypot(x-CASTLE.x,z-CASTLE.z)<100)return true;
  if(Math.hypot(x-RUINS.x,z-RUINS.z)<24)return true;
  for(const t of TENTS)if(Math.hypot(x-t.x,z-t.z)<10)return true;
  if(Math.hypot(x-CAVE.x,z-CAVE.z)<12)return true;for(const k in LAIRS)if(Math.hypot(x-LAIRS[k].x,z-LAIRS[k].z)<16)return true;
  for(const g of GOB_CAMPS)if(Math.hypot(x-g.x,z-g.z)<11)return true;
  return pathW(x,z)>.02;
}
