// =====================================================================
//  FASE 16 · ARBUSTOS Y SOTOBOSQUE DENSO, VIENTO CON RÁFAGAS QUE MUEVE
//  PASTO, ÁRBOLES, ARBUSTOS Y HOJAS QUE CAEN Y VUELAN
// =====================================================================
// ---------------- viento compartido: dirección que gira y ráfagas que barren el mapa ----------------
const WDIR={value:new THREE.Vector2(1,.3).normalize()};let wAng=.3;
const WIND_GLSL=`uniform float uT;uniform float uK;uniform vec2 uD;
vec2 windAt(vec3 w,float h){float gust=.55+.45*sin(dot(w.xz,uD)*.045-uT*1.6)+.25*sin(dot(w.xz,vec2(-uD.y,uD.x))*.11+uT*2.3);
 float flut=sin(uT*2.1+w.x*.7+w.z*.5)*.08;float k=(gust+flut)*uK*h;return uD*k;}`;
function windShader(mat,amp,hRef,base){mat.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.uniforms.uK=WINDK;s.uniforms.uD=WDIR;
  s.vertexShader=WIND_GLSL+'\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec3 wP=(instanceMatrix*vec4(position,1.)).xyz;
  #else
  vec3 wP=(modelMatrix*vec4(position,1.)).xyz;
  #endif
  float hh=max(0.,position.y-${base.toFixed(2)})/${hRef.toFixed(2)};vec2 wd=windAt(wP,hh*hh)*${amp.toFixed(3)};transformed.x+=wd.x;transformed.z+=wd.y;transformed.y-=length(wd)*.25*hh;`);};mat.needsUpdate=true;}

// ---------------- geometrías de arbustos ----------------
function leafBlob(r,s,col,seed){const g=new THREE.IcosahedronGeometry(s,1);const p=g.attributes.position,n=new Float32Array(p.count*3),c=new Float32Array(p.count*3),base=new THREE.Color(col);
  for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),l=Math.hypot(x,y,z)||1;const bump=1+.16*Math.sin(x*23+seed)*Math.sin(y*19+seed*.7)*Math.sin(z*21);p.setXYZ(k,x*bump,y*bump*.82,z*bump);
    n[k*3]=x/l;n[k*3+1]=y/l;n[k*3+2]=z/l;const sh=.34+.36*((y/l)*.5+.5)+.08*Math.sin(x*31+z*27+seed);c[k*3]=base.r*sh*.8;c[k*3+1]=base.g*sh*1.05;c[k*3+2]=base.b*sh*.6;}
  g.setAttribute('normal',new THREE.BufferAttribute(n,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;}
function bushGeo(seed,berry){const r=rng(seed),parts=[];const n=isTouch?6:8;const greens=['#2c4e24','#34592b','#3d6631','#27461f','#447036'];
  parts.push(part(Cyl(.05,.09,.45,5),'#3a2a1a',M4(0,.22,0)));
  for(let i=0;i<n;i++){const a=i/n*TAU+r()*.6,d=i===0?0:.25+r()*.32,s=(i===0?.55:.32+r()*.22),y=(i===0?.75:.45+r()*.45);const g=leafBlob(r,s,greens[Math.floor(r()*greens.length)],seed+i*7);
    g.rotateY(r()*6);g.translate(Math.cos(a)*d,y,Math.sin(a)*d);parts.push(g.index?g.toNonIndexed():g);}
  if(berry)for(let i=0;i<16;i++){const a=r()*TAU,y=.45+r()*.65,rr0=.45+r()*.25;const sg=Sph(.045,6,4);sg.translate(Math.cos(a)*rr0,y,Math.sin(a)*rr0);const g0=sg.index?sg.toNonIndexed():sg;vcol(g0,r()<.5?[.7,.08,.12]:[.35,.1,.45]);parts.push(g0);}
  return merge(parts.map(g=>{if(!g.attributes.color)vcol(g,1);if(g.attributes.uv)g.deleteAttribute('uv');return g;}));}
function fernGeo(seed){const r=rng(seed),parts=[];const n=9;for(let i=0;i<n;i++){const a=i/n*TAU+r()*.4,L=.8+r()*.5;const g=new THREE.PlaneGeometry(.22,L,1,5);const p=g.attributes.position;
    for(let k=0;k<p.count;k++){const v=(p.getY(k)+L/2)/L,x=p.getX(k);const w=Math.sin(v*PI)*(1-v*.3);p.setXYZ(k,x*w*1.6,0,v*L);}
    for(let k=0;k<p.count;k++){const v=p.getZ(k)/L;p.setY(k,Math.sin(v*1.9)*L*.55-v*v*L*.25);}
    g.rotateY(a);g.computeVertexNormals();parts.push(part(g,['#2e5a26','#386a2c','#2a4e22'][i%3],M4(0,.02,0)));}
  return merge(parts);}
function bramble(seed){const r=rng(seed),parts=[];for(let i=0;i<10;i++){const a=r()*TAU,L=.8+r()*.7;parts.push(part(taperG([[0,0,0],[Math.cos(a)*L*.4,.5+r()*.4,Math.sin(a)*L*.4],[Math.cos(a+.6)*L,.2+r()*.6,Math.sin(a+.6)*L]],.05,.01,6,4),'#2a1424',M4(0,0,0)));
    for(let k=0;k<4;k++)parts.push(part(Cone(.02,.1,3),'#3a1a2a',M4(Math.cos(a)*L*(.3+k*.18),.4+k*.05,Math.sin(a)*L*(.3+k*.18),r()*2,0,r()*2)));}
  for(let i=0;i<5;i++)parts.push(part(new THREE.IcosahedronGeometry(.25+r()*.15,0),'#3a2440',M4((r()-.5)*.8,.35,(r()-.5)*.8)));return merge(parts);}

// ---------------- reparto por la isla ----------------
const BUSH={chunks:[],mat:null,fmat:null};
function buildBushes(){const mat=new THREE.MeshLambertMaterial({vertexColors:true});windShader(mat,.3,1.4,.25);const fmat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});windShader(fmat,.45,.9,.05);BUSH.mat=mat;BUSH.fmat=fmat;
  const G={b0:bushGeo(3,false),b1:bushGeo(17,false),b2:bushGeo(41,true),f0:fernGeo(5),f1:fernGeo(23),d0:bramble(9)};const L={b0:[],b1:[],b2:[],f0:[],f1:[],d0:[]};
  const MAX=isTouch?3000:5200;const BG=new Map(),bk=(x,z)=>Math.floor(x/3)+','+Math.floor(z/3);const bFree=(x,z,r)=>{const cx=Math.floor(x/3),cz=Math.floor(z/3);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const a=BG.get((cx+i)+','+(cz+j));if(a)for(const o of a)if(Math.hypot(o.x-x,o.z-z)<o.r+r)return false;}return true;};let n=0;
  for(let i=0;i<MAX*6&&n<MAX;i++){const x=(R1()*2-1)*R*.96,z=(R1()*2-1)*R*.96,h=heightAt(x,z);if(h<1.2||h>28||reserved(x,z)||pathW(x,z)>.25)continue;
    if(Math.hypot(x-TW.x,z-TW.z)<TW.R+3||Math.hypot(x-VOLC.x,z-VOLC.z)<VOLC.r*1.2||Math.hypot(x-CAMP.x,z-CAMP.z)<14||insideWalls(x,z,3))continue;
    const forest=fbm(x*.022+3,z*.022,2),cw=cursedW(x,z);const dens=cw>.3?.7:smooth(.38,.62,forest)*.9+.08;if(R1()>dens)continue;
    const sl=Math.abs(heightAt(x+1,z)-h)+Math.abs(heightAt(x,z+1)-h);if(sl>1.3)continue;
    let k;if(cw>.3)k='d0';else{const q=R1();k=forest>.5?(q<.35?'f0':q<.55?'f1':q<.8?'b0':q<.93?'b1':'b2'):(q<.5?'b0':q<.8?'b1':q<.9?'f0':'b2');}
    const s=(k[0]==='f'?.9:1)*(.75+R1()*.7),rad=(k[0]==='f'?.7:.95)*s;if(!plFree(x,z,rad*.9)||!bFree(x,z,rad))continue;const kk=bk(x,z);if(!BG.has(kk))BG.set(kk,[]);BG.get(kk).push({x,z,r:rad});L[k].push({x,y:h-.08,z,s,ry:R1()*TAU});n++;}
  for(const k in L){if(!L[k].length)continue;const cs=chunked(G[k],k[0]==='f'?fmat:mat,L[k],{r:2,chunk:110,shadow:false});cs.forEach(c=>{c.mesh.castShadow=false;c.mesh.receiveShadow=false;});BUSH.chunks.push(...cs);}
  BUSH.count=n;}

// ---------------- el pasto y los árboles usan el mismo viento con ráfagas ----------------
function windEverything(){if(GR9.mat){GR9.mat.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.uniforms.uK=WINDK;s.uniforms.uD=WDIR;s.vertexShader=WIND_GLSL+'\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  vec3 wP=(instanceMatrix*vec4(position,1.)).xyz;vec2 wd=windAt(wP,position.y*position.y*3.2)*.2;transformed.x+=wd.x;transformed.z+=wd.y;transformed.y-=length(wd)*.35;`);};GR9.mat.needsUpdate=true;}
  windShader(vegMat,.022,1,1.2);}

// ---------------- hojas que caen y vuelan con el viento ----------------
let leafT=0;const LEAFC=[[.35,.5,.18],[.55,.45,.15],[.6,.32,.12],[.3,.42,.16]];
function updLeaves(dt){if(mode!=='play'||(typeof inDungeon==='function'&&inDungeon()))return;leafT-=dt;const k=WINDK.value;if(leafT>0)return;leafT=.06/Math.max(.5,k);
  const x=P.pos.x+rr(-14,14),z=P.pos.z+rr(-14,14),f=fbm(x*.022+3,z*.022,2);if(f<.42&&RND()<.7)return;const cw=cursedW(x,z);const c=cw>.3?[.25,.18,.22]:LEAFC[Math.floor(RND()*4)];
  const w=WDIR.value;emit(soft,x,heightAt(x,z)+rr(3,8),z,w.x*k*rr(1.5,3.5),rr(-.9,-.4),w.y*k*rr(1.5,3.5),rr(4,7),c[0],c[1],c[2],0,0);}
function updWind(dt){wAng+=dt*.02*Math.sin(time*.013);WDIR.value.set(Math.cos(wAng),Math.sin(wAng));if(typeof cloudGroup!=='undefined')cloudGroup.children.forEach(s=>{s.position.x+=WDIR.value.x*dt*.6*WINDK.value;s.position.z+=WDIR.value.y*dt*.6*WINDK.value;if(Math.hypot(s.position.x,s.position.z)>420){s.position.x*=-.9;s.position.z*=-.9;}});}
let bushT=0;function cullBushes(dt){bushT-=dt;if(bushT>0)return;bushT=.3;const cp=camera.position,D=(isTouch?95:125)*(PERF.lvl>=2?.75:1);for(const c of BUSH.chunks){const s=c.mesh.geometry.boundingSphere;c.mesh.visible=Math.hypot(s.center.x-cp.x,s.center.z-cp.z)-s.radius<D;}}
function updPhase16(dt){updWind(dt);updLeaves(dt);cullBushes(dt);updGiants(dt);}

// ---------------- bosque siniestro: movimiento lento, crujidos y temblores ----------------
let _gMat=null;
function giantMat(){if(_gMat)return _gMat;const m=new THREE.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.uT=WIND;
  s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec4 ip=instanceMatrix[3];float ph=ip.x*.031+ip.z*.017;float hh=max(0.,position.y-2.)/14.;float h2=hh*hh;
  float slow=sin(uT*.32+ph)*.9+sin(uT*.13+ph*2.)*.6;float shud=pow(max(0.,sin(uT*.21+ph*3.)),24.)*sin(uT*9.+ph)*.35;
  float tw=(sin(uT*.17+ph)*.05+shud*.04)*hh;float cs=cos(tw),sn=sin(tw);transformed.xz=mat2(cs,-sn,sn,cs)*transformed.xz;
  transformed.x+=(slow*.55+shud)*h2;transformed.z+=(cos(uT*.27+ph)*.4+shud*.6)*h2;transformed.y-=abs(slow)*.08*h2;
  #endif`);};_gMat=m;return m;}
function giantDetails(){const G=new THREE.Group();scene.add(G);const moss=new THREE.MeshLambertMaterial({color:0x3a3a2a}),eyeM=0xff3a10;let n=0;
  for(const t of GIANTS){if(n++>70)break;for(let k=0;k<5;k++){const a=R1()*TAU,y=t.y+(7+R1()*7)*t.s,L=(1.5+R1()*3)*t.s;const m=new THREE.Mesh(taperG([[0,0,0],[.15,-L*.5,.1],[0,-L,0]],.06*t.s,.01,5,3),moss);m.position.set(t.x+Math.cos(a)*(2+R1()*3)*t.s,y,t.z+Math.sin(a)*(2+R1()*3)*t.s);G.add(m);}
    if(R1()<.25){const a=R1()*TAU;for(const s of[-1,1]){const e=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:eyeM,transparent:true,opacity:.0,blending:THREE.AdditiveBlending,depthWrite:false}));e.position.set(t.x+Math.cos(a)*1.2*t.s+Math.sin(a)*s*.35,t.y+4.5*t.s,t.z+Math.sin(a)*1.2*t.s-Math.cos(a)*s*.35);e.scale.setScalar(.45);e.userData.ph=R1()*10;G.add(e);GEYES.push(e);}}}
  G.traverse(o=>{if(o.isMesh){o.matrixAutoUpdate=false;o.updateMatrix();}});GIANTS.G=G;}
const GEYES=[];
function updGiants(dt){if(!GIANTS.G)return;const near=cursedW(camera.position.x,camera.position.z)>.1;GIANTS.G.visible=near;if(!near)return;
  for(const e of GEYES){const k=Math.max(0,Math.sin(time*.4+e.userData.ph))**6;e.material.opacity=k*.9;}}

// ---------------- ROBLES Y ABETOS CON MÁS DETALLE ----------------
function oakGeo(seed){const r=rng(seed),parts=[];const bark=(g)=>{vcol(g,(x,y,z)=>{const k=.55+.25*Math.abs(Math.sin(Math.atan2(x,z)*7+y*2.3))+.1*Math.sin(y*9);return [.17*k,.11*k,.07*k];});return g;};
  const tr=taperG([[0,-.3,0],[.08,1.4,.05],[-.05,2.6,.1],[0,3.3,0]],.42,.2,6,7);parts.push(bark(tr.index?tr.toNonIndexed():tr));
  for(let k=0;k<4;k++){const a=k/4*TAU+r()*.5,L=1.3+r()*.8;const g=taperG([[0,2.3+k*.15,0],[Math.cos(a)*L*.5,2.9+k*.2,Math.sin(a)*L*.5],[Math.cos(a)*L,3.4+r()*.5,Math.sin(a)*L]],.16,.05,3,4);parts.push(bark(g.index?g.toNonIndexed():g));}
  for(let i=0;i<4;i++){const a=r()*TAU,rr0=.3+r()*.55,y=-.25+r()*.3;const g=taperG([[Math.cos(a)*.2,y+.35,Math.sin(a)*.2],[Math.cos(a)*rr0*1.8,y,Math.sin(a)*rr0*1.8]],.16,.04,2,3);parts.push(bark(g.index?g.toNonIndexed():g));}
  const greens=['#22401c','#2a4a20','#30552a','#2c4a22','#3a5e2c'];const n=6;
  for(let i=0;i<n;i++){const a=i/n*TAU+r()*.5,d=i===0?0:1+r()*.7,s=i===0?1.75:1+r()*.55,y=i===0?4.3:3.6+r()*1.1;const g=leafBlob(r,s*1.14,greens[Math.floor(r()*5)],seed*3+i);g.translate(Math.cos(a)*d,y,Math.sin(a)*d);const g0=g.index?g.toNonIndexed():g;if(g0.attributes.uv)g0.deleteAttribute('uv');parts.push(g0);}
  return merge(parts.map(g=>{if(g.attributes.uv)g.deleteAttribute('uv');if(!g.attributes.color)vcol(g,1);return g;}));}
// abetos: sombreado suave, puntas claras e interior oscuro
{const _fg=firGeo;firGeo=function(seed){const g=_fg(seed);const p=g.attributes.position,c=g.attributes.color,n=g.attributes.normal;
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),rad=Math.hypot(x,z);if(y<2.2&&rad<.4)continue;const maxR=Math.max(.3,1.9-(y-2.4)*.33);const t=clamp(rad/maxR,0,1);const k=.6+.9*t*t;
    c.setXYZ(i,c.getX(i)*k*.95,c.getY(i)*k*1.05,c.getZ(i)*k*.9);const ny=n.getY(i);const l=Math.hypot(x,z)||1;n.setXYZ(i,lerp(n.getX(i),x/l,.4),lerp(ny,.7,.4),lerp(n.getZ(i),z/l,.4));}
  for(let i=0;i<n.count;i++){const a=n.getX(i),b=n.getY(i),d=n.getZ(i),l=Math.hypot(a,b,d)||1;n.setXYZ(i,a/l,b/l,d/l);}return g;};}
// arbustos: más variedad con flores silvestres
{const _bg=bushGeo;bushGeo=function(seed,berry){const g=_bg(seed,berry);if(berry||seed%2)return g;const r=rng(seed+99),parts=[g];const fc=[[.9,.85,.3],[.85,.4,.6],[.9,.9,.95],[.5,.4,.9]][seed%4];
  for(let i=0;i<10;i++){const a=r()*TAU,y=.6+r()*.5,rr0=.4+r()*.3;const f=new THREE.OctahedronGeometry(.06,0);f.translate(Math.cos(a)*rr0,y,Math.sin(a)*rr0);const f0=f.index?f.toNonIndexed():f;vcol(f0,fc);if(f0.attributes.uv)f0.deleteAttribute('uv');parts.push(f0);}return merge(parts);};}

// ---------------- MOVIMIENTO MÁS TOSCO Y PESADO ----------------
// árboles: el tronco entero se inclina en bloque; ráfagas fuertes de vez en cuando, sin temblequeo
function roughTreeWind(mat){mat.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.uniforms.uK=WINDK;s.uniforms.uD=WDIR;
  s.vertexShader='uniform float uT;uniform float uK;uniform vec2 uD;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec4 ip=instanceMatrix[3];float ph=ip.x*.023+ip.z*.019;float hh=max(0.,position.y-.4);
  float base=sin(uT*.55+ph)*.6+sin(uT*.21+ph*1.9)*.4;float wave=dot(ip.xz,uD)*.028-uT*.85;float gust=pow(max(0.,sin(wave)),4.)*1.6;
  float stiff=smoothstep(-1.,1.,base)*2.-1.;float k=(stiff*.35+gust)*uK;vec2 off=uD*k*hh*.06+vec2(-uD.y,uD.x)*sin(uT*.4+ph)*.012*hh*uK;
  transformed.xz+=off;transformed.y-=length(off)*.12;
  #endif`);};mat.needsUpdate=true;}
// bosque siniestro: crujidos a sacudidas, como madera vieja que se resiste
function roughGiant(m){m.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
  #ifdef USE_INSTANCING
  vec4 ip=instanceMatrix[3];float ph=ip.x*.031+ip.z*.017;float hh=max(0.,position.y-1.5);
  float s1=sin(uT*.28+ph);float stepd=floor(s1*4.+.5)/4.;float creak=mix(s1,stepd,.65);
  float jolt=pow(max(0.,sin(uT*.19+ph*3.)),30.)*sign(sin(uT*6.+ph))*.9;
  vec2 off=vec2(creak*.9+jolt,cos(uT*.23+ph)*.5+jolt*.6)*hh*.03;float tw=(floor(sin(uT*.15+ph)*3.)/3.)*.025*hh/14.;float cs=cos(tw),sn=sin(tw);
  transformed.xz=mat2(cs,-sn,sn,cs)*transformed.xz+off;
  #endif`);};m.needsUpdate=true;}
function roughEverything(){roughTreeWind(vegMat);if(_gMat)roughGiant(_gMat);}
