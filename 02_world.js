// =====================================================================
//  GENERACIÓN DEL MUNDO
// =====================================================================
function makeTextures(){
  groundTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#d8d8d8';g.fillRect(0,0,w,h);const r=rng(7);for(let i=0;i<5000;i++){const v=150+r()*105|0;g.fillStyle=`rgba(${v},${v},${v},${.25+r()*.4})`;const s=1+r()*3;g.fillRect(r()*w,r()*h,s,s);}for(let i=0;i<60;i++){const v=120+r()*60|0;g.fillStyle=`rgba(${v},${v},${v},.18)`;g.beginPath();const x=r()*w,y=r()*h,rad=4+r()*12;for(const ox of[-w,0,w])for(const oy of[-h,0,h]){g.moveTo(x+ox+rad,y+oy);g.arc(x+ox,y+oy,rad,0,TAU);}g.fill();}},[25,25],true);
  stoneTex=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#2a2826';g.fillRect(0,0,w,h);const r=rng(3);const bh=32,bw=64;for(let row=0;row<h/bh;row++){const off=(row%2)*bw/2;for(let x=-bw;x<w+bw;x+=bw){const v=88+r()*40|0;g.fillStyle=`rgb(${v},${v-4|0},${v-10|0})`;g.fillRect(x+off+2,row*bh+2,bw-4,bh-4);for(let k=0;k<30;k++){const q=r()*40-20;g.fillStyle=`rgba(${v+q|0},${v+q|0},${v+q|0},.5)`;g.fillRect(x+off+2+r()*(bw-6),row*bh+2+r()*(bh-6),2,2);}}}});
  woodTex=canvasTex(128,128,(g,w,h)=>{g.fillStyle='#7a5434';g.fillRect(0,0,w,h);const r=rng(11);for(let i=0;i<40;i++){g.strokeStyle=`rgba(${40+r()*30|0},${25+r()*20|0},${10},${.3+r()*.4})`;g.lineWidth=1+r()*2;g.beginPath();const y=r()*h;g.moveTo(0,y);g.bezierCurveTo(w*.3,y+r()*6-3,w*.6,y+r()*6-3,w,y);g.stroke();}g.fillStyle='rgba(30,18,8,.6)';for(let y=0;y<h;y+=32)g.fillRect(0,y,w,2);});
}

// ---------- color del suelo ----------
const GC={sand:col('#a8916a'),wet:col('#4c4034'),g1:col('#34501f'),g2:col('#5a7230'),rock:col('#5e5853'),dirt:col('#5e4630'),cur1:col('#251c2a'),cur2:col('#3e2a3c'),plaza:col('#55504a'),cobble:col('#5c5650')};
const _gc2=new THREE.Color(),_gc3=new THREE.Color();
function insideWalls(x,z,m=0){return Math.abs(x-CASTLE.x)<CW-m&&Math.abs(z-CASTLE.z)<CW-m;}
function groundColor(x,z,y,slope,c){
  c.copy(GC.g1).lerp(GC.g2,fbm(x*.04,z*.04,2));
  c.lerp(GC.sand,1-smooth(.5,1.8,y));
  c.lerp(GC.wet,1-smooth(-1.5,.3,y));
  c.lerp(GC.rock,Math.max(smooth(.22,.42,slope),.6*smooth(13,20,y)));
  c.lerp(GC.dirt,pathW(x,z)*.85);
  const cw=cursedW(x,z);if(cw>0){_gc2.copy(GC.cur1).lerp(GC.cur2,vnoise(x*.15,z*.15));c.lerp(_gc2,cw*.92);}
  {const vd=Math.hypot(x-VOLC.x,z-VOLC.z)/VOLC.r;if(vd<1.5){_gc2.setRGB(.16,.13,.12).lerp(_gc3.setRGB(.28,.22,.2),vnoise(x*.2,z*.2));c.lerp(_gc2,(1-smooth(1.05,1.5,vd))*.95);if(vd<.3)c.lerp(_gc3.setRGB(.55,.16,.04),(1-smooth(.15,.3,vd))*.8);}}
  const cd=Math.max(Math.abs(x-CASTLE.x),Math.abs(z-CASTLE.z));
  c.lerp(GC.plaza,(1-smooth(CW+2,CW+30,cd))*.85);
  if(cd<CW){c.copy(GC.cobble);if(Math.abs(x-CASTLE.x)<6.5||Math.hypot(x-CASTLE.x,z-CASTLE.z-26)<14||Math.hypot(x-CASTLE.x,z-(CASTLE.z-34))<21)c.lerp(GC.plaza,.6).multiplyScalar(1.1);}
  c.lerp(GC.dirt,(1-smooth(5,12,Math.hypot(x-CAMP.x,z-CAMP.z)))*.6);
  c.lerp(GC.plaza,(1-smooth(14,22,Math.hypot(x-RUINS.x,z-RUINS.z)))*.55);
  for(const g of GOB_CAMPS)c.lerp(GC.dirt,(1-smooth(4,10,Math.hypot(x-g.x,z-g.z)))*.7);
  c.multiplyScalar(.85+.3*vnoise(x*.35,z*.35));
  return c;
}
function chooseGoblinCamps(){
  for(const [x,z] of[[85,160],[-80,165],[125,60],[-60,95],[118,-85],[-20,-60]]){
    for(let i=0;i<80;i++){const px=x+(R1()-.5)*24,pz=z+(R1()-.5)*24,h=heightRaw(px,pz);if(h>2&&h<14&&cursedW(px,pz)<.05&&pathW(px,pz)<.01&&Math.hypot(px-RUINS.x,pz-RUINS.z)>35){GOB_CAMPS.push({x:px,z:pz,h:clamp(h,2.5,12)});break;}}
  }
}

// ---------- terreno por bloques ----------
const terrainTiles=[];
function buildTerrain(){
  buildHeightGrid();
  const W=GN+1,NX=new Float32Array(W*W),NY=new Float32Array(W*W),NZ=new Float32Array(W*W);
  for(let j=0;j<W;j++)for(let i=0;i<W;i++){const hl=HG[j*W+Math.max(0,i-1)],hr=HG[j*W+Math.min(GN,i+1)],hd=HG[Math.max(0,j-1)*W+i],hu=HG[Math.min(GN,j+1)*W+i];
    let nx=(hl-hr)/(2*GSTEP),nz=(hd-hu)/(2*GSTEP),ny=1;const l=Math.hypot(nx,ny,nz);NX[j*W+i]=nx/l;NY[j*W+i]=ny/l;NZ[j*W+i]=nz/l;}
  const mat=new THREE.MeshLambertMaterial({vertexColors:true,map:groundTex});
  const tsz=TS/TILES,c=new THREE.Color();
  for(let ty=0;ty<TILES;ty++)for(let tx=0;tx<TILES;tx++){
    const g=new THREE.PlaneGeometry(tsz,tsz,TSEG,TSEG);g.rotateX(-PI/2);
    const ox=-THALF+tx*tsz+tsz/2,oz=-THALF+ty*tsz+tsz/2;g.translate(ox,0,oz);
    const pa=g.attributes.position,na=g.attributes.normal,cA=new Float32Array(pa.count*3);
    for(let jj=0;jj<=TSEG;jj++)for(let ii=0;ii<=TSEG;ii++){const v=jj*(TSEG+1)+ii,gi=tx*TSEG+ii,gj=ty*TSEG+jj,k=gj*W+gi;
      const x=pa.getX(v),z=pa.getZ(v),h=HG[k];pa.setY(v,h);na.setXYZ(v,NX[k],NY[k],NZ[k]);
      groundColor(x,z,h,1-NY[k],c);cA[v*3]=c.r;cA[v*3+1]=c.g;cA[v*3+2]=c.b;}
    g.setAttribute('color',new THREE.BufferAttribute(cA,3));g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;scene.add(m);terrainTiles.push(m);
  }
}

// ---------- mapas ----------
let hmapTex,mapCanvas;
const MAP_R=450,HM_R=520;
function buildMaps(){
  const N=256,data=new Uint8Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const x=-HM_R+i/(N-1)*HM_R*2,z=-HM_R+j/(N-1)*HM_R*2;data[j*N+i]=clamp((heightAt(x,z)+10)/20*255,0,255)|0;}
  hmapTex=new THREE.DataTexture(data,N,N,THREE.LuminanceFormat,THREE.UnsignedByteType);hmapTex.magFilter=hmapTex.minFilter=THREE.LinearFilter;hmapTex.needsUpdate=true;
  const M=320;mapCanvas=document.createElement('canvas');mapCanvas.width=mapCanvas.height=M;const g=mapCanvas.getContext('2d'),img=g.createImageData(M,M),c=new THREE.Color(),st=MAP_R*2/(M-1);
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const x=-MAP_R+i*st,z=-MAP_R+j*st,h=heightAt(x,z);const k=(j*M+i)*4;
    if(h<-.2){const d=clamp(-h/8,0,1);img.data[k]=lerp(46,14,d);img.data[k+1]=lerp(92,34,d);img.data[k+2]=lerp(110,62,d);}
    else{const s=Math.abs(heightAt(x+st,z)-heightAt(x-st,z))+Math.abs(heightAt(x,z+st)-heightAt(x,z-st));groundColor(x,z,h,clamp(s*.12,0,1),c).convertLinearToSRGB();const shade=1+clamp((heightAt(x-st,z-st)-h)*.12,-.3,.3);img.data[k]=clamp(c.r*255*1.25*shade,0,255);img.data[k+1]=clamp(c.g*255*1.25*shade,0,255);img.data[k+2]=clamp(c.b*255*1.25*shade,0,255);}
    img.data[k+3]=255;}
  g.putImageData(img,0,0);
  // casas de la ciudadela en el mapa
  g.fillStyle='rgba(60,40,40,.9)';const k=(M-1)/(MAP_R*2);for(const b of HOUSE_LOTS){g.fillRect((CASTLE.x+b.x-b.w/2+MAP_R)*k,(CASTLE.z+b.z-b.d/2+MAP_R)*k,b.w*k,b.d*k);}
  g.strokeStyle='rgba(30,26,30,.95)';g.lineWidth=2;g.strokeRect((CASTLE.x-CW+MAP_R)*k,(CASTLE.z-CW+MAP_R)*k,CW*2*k,CW*2*k);
}

// ---------- cielo, nubes y agua ----------
let sky,skyMat,ocean,cloudGroup,cloudTex;
function buildSky(){
  skyMat=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new THREE.Color(0x070b22)},hor:{value:new THREE.Color(0x3a2d4c)},sunC:{value:new THREE.Color(0xff7a3a)},sunDir:{value:SUN_DIR},curse:{value:0},peace:{value:0}},
    vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform vec3 top,hor,sunC,sunDir;uniform float curse,peace;varying vec3 vP;void main(){float y=vP.y;vec3 c=mix(hor,top,smoothstep(-.02,.5,y));float s=max(dot(vP,sunDir),0.);c+=sunC*(pow(s,5.)*.55+pow(s,40.)*.8+pow(s,600.)*3.);c=mix(c,hor*.5,smoothstep(0.,-.25,y));c=mix(c,vec3(.05,.02,.07),curse*.6);c=mix(c,c*vec3(1.1,1.05,.9)+vec3(.05,.04,.0),peace);gl_FragColor=vec4(c,1.);}'});
  sky=new THREE.Mesh(new THREE.SphereGeometry(400,32,16),skyMat);sky.renderOrder=-2;sky.frustumCulled=false;scene.add(sky);
  const n=700,p=new Float32Array(n*3);for(let i=0;i<n;i++){const a=R1()*TAU,y=.12+R1()*.88,r=Math.sqrt(1-y*y);p[i*3]=Math.cos(a)*r*360;p[i*3+1]=y*360;p[i*3+2]=Math.sin(a)*r*360;}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(p,3));
  const stars=new THREE.Points(sg,new THREE.PointsMaterial({color:0xcfd8ff,size:1.6,sizeAttenuation:false,fog:false,transparent:true,opacity:.85,depthWrite:false}));stars.frustumCulled=false;sky.add(stars);
  const moonTex=canvasTex(128,128,(g)=>{const gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,250,235,1)');gr.addColorStop(.42,'rgba(240,232,210,1)');gr.addColorStop(.46,'rgba(200,210,255,.35)');gr.addColorStop(1,'rgba(160,170,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);g.fillStyle='rgba(180,170,150,.35)';[[52,50,8],[74,70,6],[60,78,5],[78,48,4]].forEach(([x,y,r])=>{g.beginPath();g.arc(x,y,r,0,TAU);g.fill();});});
  const moon=new THREE.Sprite(new THREE.SpriteMaterial({map:moonTex,fog:false,depthWrite:false,transparent:true}));moon.scale.set(36,36,1);moon.position.set(-.55,.5,.67).normalize().multiplyScalar(330);sky.add(moon);
  cloudTex=canvasTex(256,128,(g)=>{const r=rng(5);for(let i=0;i<26;i++){const x=40+r()*176,y=50+r()*40,rad=18+r()*34;const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,256,128);}},null,true);
  cloudGroup=new THREE.Group();sky.add(cloudGroup);
  for(let i=0;i<16;i++){const a=i/16*TAU+R1()*.3;const toSun=Math.max(0,Math.cos(a-Math.atan2(SUN_DIR.x,SUN_DIR.z)));
    const m=new THREE.SpriteMaterial({map:cloudTex,fog:false,depthWrite:false,transparent:true,opacity:.42+R1()*.2,color:new THREE.Color().setRGB(lerp(.35,1,toSun),lerp(.3,.55,toSun),lerp(.5,.45,toSun))});
    const s=new THREE.Sprite(m);s.position.set(Math.sin(a)*300,50+R1()*75,Math.cos(a)*300);s.scale.set(130+R1()*100,40+R1()*25,1);cloudGroup.add(s);}
  const og=new THREE.PlaneGeometry(1400,1400,isTouch?120:160,isTouch?120:160);og.rotateX(-PI/2);
  const W='float wv(vec2 p,float t){return sin(p.x*.045+t*1.1)*.2+cos(p.y*.06+t*.8)*.16+sin((p.x+p.y)*.02+t*.5)*.12;}';
  ocean=new THREE.Mesh(og,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},hmap:{value:hmapTex},deep:{value:col('#0d2236')},shallow:{value:col('#2c6a72')},skyC:{value:col('#4a3a64')},sunC:{value:col('#ffb070')},sunDir:{value:SUN_DIR},fogC:{value:FOG_BASE.clone()},fogD:{value:.0072},camP:{value:new THREE.Vector3()},hr:{value:HM_R}},
    vertexShader:W+'uniform float t;varying vec3 vW;void main(){vec4 wp=modelMatrix*vec4(position,1.);wp.y+=wv(wp.xz,t);vW=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}',
    fragmentShader:'uniform float t,fogD,hr;uniform vec3 deep,shallow,skyC,sunC,sunDir,fogC,camP;uniform sampler2D hmap;varying vec3 vW;\n'+
    'void main(){float dx=cos(vW.x*.045+t*1.1)*.009+cos((vW.x+vW.z)*.02+t*.5)*.0024+sin(vW.x*.9+t*2.3+vW.z*.4)*.035+sin(vW.x*2.3-t*3.1)*.015;'+
    'float dz=-sin(vW.z*.06+t*.8)*.0096+cos((vW.x+vW.z)*.02+t*.5)*.0024+cos(vW.z*.8-t*2.+vW.x*.3)*.035+cos(vW.z*2.1+t*2.7)*.015;'+
    'vec3 n=normalize(vec3(-dx,1.,-dz));vec3 v=normalize(camP-vW);float fres=pow(1.-max(dot(n,v),0.),3.);'+
    'float h=texture2D(hmap,(vW.xz+hr)/(2.*hr)).r*20.-10.;float sh=smoothstep(-6.,0.,h);vec3 c=mix(deep,shallow,sh*.85);c=mix(c,skyC,fres*.75);'+
    'vec3 r=reflect(-v,n);float s=max(dot(r,sunDir),0.);c+=sunC*(pow(s,140.)*3.+pow(s,10.)*.22);'+
    'float foam=smoothstep(-1.,-.15,h)*(.55+.45*sin(t*2.2+vW.x*.6+vW.z*.5));c=mix(c,vec3(.8,.76,.7),foam*.6);'+
    'float a=mix(.78,.96,fres);a=max(a,foam*.85);float d=length(camP-vW);float f=1.-exp(-fogD*fogD*d*d);c=mix(c,fogC,f);'+
    'gl_FragColor=vec4(c,a);\n#include <tonemapping_fragment>\n#include <encodings_fragment>\n}'}));
  ocean.frustumCulled=false;ocean.renderOrder=1;scene.add(ocean);
}

// ---------- vegetación, rocas y pasto ----------
const TREES=[];
let treeGeos={},vegMat,treeChunks=[];
const WIND={value:0};
function buildVegetation(){
  vegMat=new THREE.MeshLambertMaterial({vertexColors:true});windVeg();
  treeGeos.pine=firGeo(7);
  treeGeos.oak=oakGeo(13);
  treeGeos.dead=merge([part(Cyl(.1,.3,5.5,6),'#1c181b',M4(0,2.75,0,.08,0,.05)),part(Cyl(.04,.1,2.2,4),'#1c181b',M4(.7,3.6,0,0,0,-.9)),part(Cyl(.03,.08,1.8,4),'#1c181b',M4(-.6,4.3,.2,.3,0,1)),part(Cyl(.03,.07,1.5,4),'#1c181b',M4(.1,4.6,-.6,-1,0,.2)),part(Cyl(.02,.05,1.2,4),'#1c181b',M4(.4,5.2,.3,.6,0,-.5))]);
  const lists={pine:[],oak:[],dead:[]},rocks=[];
  const maxT=isTouch?1500:2300;
  for(let i=0;i<40000&&lists.pine.length+lists.oak.length<maxT;i++){
    const a=R1()*TAU,r=Math.sqrt(R1())*R*.94,x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);
    if(h<1.4||h>19||reserved(x,z))continue;
    if(cursedW(x,z)>.3)continue;
    if(fbm(x*.022+3,z*.022,2)<.4&&R1()<.55)continue;
    const s=1.45+R1()*1.3;if(!plFree(x,z,1.05*s))continue;
    const type=R1()<.66?'pine':'oak';const o={x,y:h-.1,z,s,ry:R1()*TAU,type,hp:40,alive:true};
    lists[type].push(o);plAdd(x,z,1.3*s);o.col=addCircle(x,z,.45*s,o);TREES.push(o);
  }
  for(let i=0;i<9000&&lists.dead.length<300;i++){const a=R1()*TAU,r=Math.sqrt(R1())*98,x=CURSED.x+Math.cos(a)*r,z=CURSED.z+Math.sin(a)*r,h=heightAt(x,z);if(h<.6||cursedW(x,z)<.4||reserved(x,z))continue;const s=1.5+R1()*1.4;if(!plFree(x,z,1.15*s))continue;const o={x,y:h-.1,z,s,ry:R1()*TAU,rx:(R1()-.5)*.15,type:'dead',hp:30,alive:true};lists.dead.push(o);plAdd(x,z,1.15*s);o.col=addCircle(x,z,.35*s,o);TREES.push(o);}
  for(let i=0;i<12000&&rocks.length<560;i++){const a=R1()*TAU,r=Math.sqrt(R1())*R*.99,x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);if(h<-1.5||reserved(x,z))continue;const s=.4+Math.pow(R1(),2.5)*2.8;if(!plFree(x,z,s*1.1))continue;rocks.push({x,y:h-.12*s,z,s,rx:(R1()-.5)*.35,ry:R1()*6.28,rz:(R1()-.5)*.35});plAdd(x,z,s*1.1);if(s>.7)addCircle(x,z,s*.85);}
  for(const k of['pine','oak','dead'])treeChunks.push(...chunked(treeGeos[k],vegMat,lists[k],{r:7,chunk:95}));
  const rockM=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,roughness:.95,flatShading:true,map:groundTex});
  const mkRock=(seed,sq)=>{const rg=new THREE.DodecahedronGeometry(1,1),rp=rg.attributes.position,cA=new Float32Array(rp.count*3),c=new THREE.Color(),base=col('#7a756e'),dk=col('#55504a'),moss=col('#4a5a2e');
    for(let i=0;i<rp.count;i++){const x=rp.getX(i),y=rp.getY(i),z=rp.getZ(i),k=Math.round(x*97)*7+Math.round(y*97)*131+Math.round(z*97)*17,n=1+(hash(k,seed)-.5)*.3;const ny=y*sq*n;rp.setXYZ(i,x*n,ny<-.2?-.2-(-.2-ny)*.3:ny,z*1.1*n);}
    rg.computeVertexNormals();const nm=rg.attributes.normal;for(let i=0;i<rp.count;i++){const y=rp.getY(i),up=nm.getY(i);c.copy(base).lerp(dk,clamp(.4-y,0,1)*.6).lerp(moss,clamp((up-.55)*2.2,0,1)*.75);cA[i*3]=c.r;cA[i*3+1]=c.g;cA[i*3+2]=c.b;}rg.setAttribute('color',new THREE.BufferAttribute(cA,3));return rg;};
  const rgs=[mkRock(3,.7),mkRock(11,.55),mkRock(29,.85)];[0,1,2].forEach(v=>treeChunks.push(...chunked(rgs[v],rockM,rocks.filter((r,i)=>i%3===v),{r:3,chunk:95})));
  // pasto en parches, con viento
  const blade=(w,h,lean,ang,c0,c1)=>{const ca=Math.cos(ang),sa=Math.sin(ang);return {P:[-w*ca,0,-w*sa, w*ca,0,w*sa, lean*sa,h,-lean*ca],C:[...c0,...c0,...c1]};};
  function tuft(c0,c1){const P=[],C=[];for(let k=0;k<4;k++){const b=blade(.07,.45+k*.08,.12,k*PI/4+.3,c0,c1);P.push(...b.P);C.push(...b.C);}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));const N=new Float32Array(P.length);for(let i=1;i<N.length;i+=3)N[i]=1;g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g;}
  const cv=h=>{const c=col(h);return[c.r,c.g,c.b];};
  const gMat=new THREE.MeshLambertMaterial({vertexColors:true,side:THREE.DoubleSide});
  gMat.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 ip=instanceMatrix[3];\n#else\nvec4 ip=vec4(0.);\n#endif\nfloat sw=sin(uT*1.8+ip.x*.35+ip.z*.27)*.14*position.y;transformed.x+=sw;transformed.z+=sw*.5;');};
  const grassA=[],grassB=[],grassC=[];
  const MAXG=isTouch?16000:22000;
  for(let p=0;p<5000&&grassA.length+grassB.length<MAXG;p++){
    let cx,cz;if(R1()<.6){cz=lerp(-110,228,R1());cx=pathX(cz)+(R1()-.5)*90;}else{const a=R1()*TAU,r=Math.sqrt(R1())*R*.88;cx=Math.cos(a)*r;cz=Math.sin(a)*r;}
    const near=Math.hypot(cx-CAMP.x,cz-CAMP.z)<80;const n=near?16:8;if(TENTS.some(t=>Math.hypot(cx-t.x,cz-t.z)<9))continue;
    for(let k=0;k<n;k++){const x=cx+(R1()-.5)*9,z=cz+(R1()-.5)*9,h=heightAt(x,z);
      if(h<1.5||h>15||pathW(x,z)>.15||Math.hypot(x-CASTLE.x,z-CASTLE.z)<92||Math.hypot(x-CAMP.x,z-CAMP.z)<6||Math.hypot(x-RUINS.x,z-RUINS.z)<15)continue;
      if(GOB_CAMPS.some(g=>Math.hypot(x-g.x,z-g.z)<5))continue;
      const sl=Math.abs(heightAt(x+1,z)-heightAt(x-1,z))+Math.abs(heightAt(x,z+1)-heightAt(x,z-1));if(sl>1.3)continue;
      const o={x,y:h-.05,z,s:.75+R1()*.7,ry:R1()*TAU};
      if(cursedW(x,z)>.3){if(grassC.length<3000)grassC.push(o);}else (R1()<.6?grassA:grassB).push(o);}
  }
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=(R1()*(i+1))|0;[a[i],a[j]]=[a[j],a[i]];}return a;};
  const gA=chunked(tuft(cv('#22381a'),cv('#6e8a3a')),gMat,shuffle(grassA),{r:1,shadow:false,chunk:45});
  const gB=chunked(tuft(cv('#2a3a18'),cv('#8a8a40')),gMat,shuffle(grassB),{r:1,shadow:false,chunk:45});
  const gC=chunked(tuft(cv('#1a1220'),cv('#4a3450')),gMat,shuffle(grassC),{r:1,shadow:false,chunk:45});
  grassChunks=[...gA,...gB,...gC];
  window.__veg={trees:TREES.length,rocks:rocks.length,grass:grassA.length+grassB.length+grassC.length};
}
// ocultar bloques lejanos (la niebla ya los esconde)
const CULL=[];function addCull(obj,x,z,r){CULL.push({obj,x,z,r});}
let cullTick=0;
function cullChunks(){if((cullTick++)%12)return;const cp=camera.position;
  for(const c of CULL){const v=Math.hypot(c.x-cp.x,c.z-cp.z)<c.r;if(c.obj.userData.hide)continue;c.obj.visible=v;}
  for(const c of grassChunks){const s=c.mesh.geometry.boundingSphere;c.mesh.visible=s.center.distanceTo(cp)-s.radius<110;}
  for(const c of treeChunks){const s=c.mesh.geometry.boundingSphere;c.mesh.visible=s.center.distanceTo(cp)-s.radius<230;}}
const _zero=new THREE.Matrix4().makeScale(0,0,0);
const falling=[];
function chopTree(t,fromX,fromZ){
  t.alive=false;t.col.r=0;t.im.setMatrixAt(t.idx,_zero);t.im.instanceMatrix.needsUpdate=true;
  const m=new THREE.Mesh(treeGeos[t.type],vegMat);m.castShadow=true;const pivot=new THREE.Group();pivot.position.set(t.x,t.y,t.z);pivot.add(m);m.scale.setScalar(t.s);m.rotation.y=t.ry;scene.add(pivot);
  const ax=t.x-fromX,az=t.z-fromZ,l=Math.hypot(ax,az)||1;falling.push({p:pivot,m,dx:ax/l,dz:az/l,t:0});
  for(let i=0;i<20;i++)emit(soft,t.x+rr(-1,1),t.y+rr(2,5)*t.s,t.z+rr(-1,1),rr(-2,2),rr(0,2),rr(-2,2),1,.15,t.type==='dead'?.1:.3,t.type==='dead'?.12:.1,3,1);
}
const _ax=new THREE.Vector3();
function updFalling(dt){for(let i=falling.length-1;i>=0;i--){const f=falling[i];f.t+=dt;const a=Math.min(1,f.t*f.t*1.2)*PI/2;f.p.rotation.set(0,0,0);f.p.rotateOnWorldAxis(_ax.set(f.dz,0,-f.dx),a);
  if(f.t>1.2&&!f.boom){f.boom=true;CAMS(.15);for(let k=0;k<16;k++)emit(soft,f.p.position.x+f.dx*4,f.p.position.y+.3,f.p.position.z+f.dz*4,rr(-3,3),rr(.5,2),rr(-3,3),.8,.2,.17,.12,2,2);}
  if(f.t>2.6){f.p.position.y-=dt*1.5;}if(f.t>4){scene.remove(f.p);falling.splice(i,1);}}}

// ---------- ciudadela de Malvor ----------
let barrier,orb,orbLight,castleTorches=[],braziers=[];
const HOUSE_LOTS=[];
const ARENA={x:CASTLE.x,z:CASTLE.z-34,r:20};
const THRONE={x:CASTLE.x,z:CASTLE.z-49};
const CMARKET={x:CASTLE.x-9,z:CASTLE.z+24};
function planHouses(){
  const r=rng(77);
  for(const lz of[50,36,8,-4])for(const lx of[-20,-37,-53,20,37,53]){
    if(lz===36&&Math.abs(lx)===20)continue;// mercado
    if(lz===-4&&Math.abs(lx)===20)continue;// hacia la muralla interior
    if(lz===-4)continue;
    const w=8+r()*2.5,d=7+r()*1.8;HOUSE_LOTS.push({x:lx+(r()-.5)*0,z:lz+(r()-.5)*0,w:Math.min(w,9.6),d:Math.min(d,7.6),h:4.5+r()*2.2,rot:(r()<.5?0:0),kind:'casa',s:r()});
  }
  for(const lz of[22])for(const lx of[-37,-53,37,53]){const w=8+r()*2,d=8;HOUSE_LOTS.push({x:lx,z:lz,w,d,h:4.5+r()*2,kind:'casa',s:r()});}
  HOUSE_LOTS[3].kind='taberna';HOUSE_LOTS[3].w=12;HOUSE_LOTS[3].h=7;
  HOUSE_LOTS[8].kind='herreria';
}
function buildCitadel(){
  const n0=scene.children.length;
  const cx=CASTLE.x,cz=CASTLE.z,y=CASTLE_H,W=CW,H=14;
  const wallM=new THREE.MeshLambertMaterial({map:stoneTex,color:col('#b8b0a8')});wallM.map.repeat.set(10,1.6);
  const wallS=new THREE.MeshLambertMaterial({map:stoneTex.clone(),color:col('#b0a8a0')});wallS.map.needsUpdate=true;wallS.map.repeat.set(4,1.6);
  const towerM=new THREE.MeshLambertMaterial({map:stoneTex.clone(),color:col('#a8a098')});towerM.map.needsUpdate=true;towerM.map.repeat.set(3,5);
  const roofM=std('#24202e',.2,.7);
  // murallas exteriores
  mesh(Box(2*W,H,3),wallM,cx,y+H/2,cz-W);addBox(cx-W-1.5,cx+W+1.5,cz-W-1.5,cz-W+1.5);
  mesh(Box(3,H,2*W),wallM,cx-W,y+H/2,cz);addBox(cx-W-1.5,cx-W+1.5,cz-W-1.5,cz+W+1.5);
  mesh(Box(3,H,2*W),wallM,cx+W,y+H/2,cz);addBox(cx+W-1.5,cx+W+1.5,cz-W-1.5,cz+W+1.5);
  for(const s of[-1,1]){mesh(Box(W-6,H,3),wallS,cx+s*(6+(W-6)/2),y+H/2,cz+W);addBox(s<0?cx-W:cx+6,s<0?cx-6:cx+W,cz+W-1.5,cz+W+1.5);}
  mesh(Box(12.4,4,3.4),wallS,cx,y+H-2,cz+W);
  // almenas
  const crens=[];for(let i=-W+9;i<=W-9;i+=2.4){crens.push({x:cx+i,z:cz-W,r:0},{x:cx-W,z:cz+i,r:1},{x:cx+W,z:cz+i,r:1});if(Math.abs(i)>14)crens.push({x:cx+i,z:cz+W,r:0});}
  const ci=new THREE.InstancedMesh(Box(1.1,1.4,3.2),wallS,crens.length);crens.forEach((c,i)=>ci.setMatrixAt(i,M4(c.x,y+H+.7,c.z,0,c.r?PI/2:0,0)));ci.castShadow=true;ci.frustumCulled=false;scene.add(ci);
  // torres
  const tower=(x,z,r,h,roofH)=>{mesh(Cyl(r,r*1.08,h,20),towerM,x,y+h/2,z);mesh(Cyl(r*1.12,r*1.12,1.2,20),towerM,x,y+h+.6,z);mesh(Cone(r*1.25,roofH,20),roofM,x,y+h+1.2+roofH/2,z);addBox(x-r,x+r,z-r,z+r);
    const w=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.6),basic(0xffa24a));w.position.set(x,y+h*.7,z+r+.02);scene.add(w);};
  for(const sx of[-1,1])for(const sz of[-1,1])tower(cx+sx*W,cz+sz*W,7,26,10);
  for(const sx of[-1,1])tower(cx+sx*W,cz,5.5,21,8);
  for(const sx of[-1,1])tower(cx+sx*9.5,cz+W+1,4.6,20,7);
  // muralla interior con arco
  for(const s of[-1,1]){mesh(Box(W-9,8,2),wallS,cx+s*(9+(W-9)/2),y+4,cz-14);addBox(s<0?cx-W:cx+9,s<0?cx-9:cx+W,cz-15,cz-13);}
  mesh(Box(18.4,2.5,2.4),wallS,cx,y+8.6,cz-14);for(const s of[-1,1]){mesh(Box(1.6,9.5,2.6),wallS,cx+s*9,y+4.75,cz-14);}
  // palacio y torre de Malvor
  mesh(Box(44,20,9),wallM,cx,y+10,cz-57);addBox(cx-22,cx+22,cz-61.5,cz-52.5);
  mesh(Cone(32,8,4),roofM,cx,y+24,cz-57,null,0,PI/4,0).scale.set(1,1,.32);
  for(const s of[-1,1]){tower(cx+s*24,cz-56,5,30,10);}
  mesh(Cyl(4.2,4.8,46,20),towerM,cx,y+23,cz-58);mesh(Cone(5.2,13,20),roofM,cx,y+46+6.5,cz-58);
  orb=new THREE.Mesh(Sph(1.6,20,16),basic(0xd27bff,{fog:false}));orb.position.set(cx,y+64,cz-58);scene.add(orb);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa040ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));halo.scale.set(22,22,1);orb.add(halo);orb.userData.halo=halo;
  orbLight=new THREE.PointLight(0xb050ff,2.5,140,1.4);orbLight.position.copy(orb.position);scene.add(orbLight);
  const winB=basic(0xc070ff),winA=basic(0xffa24a),wg=new THREE.PlaneGeometry(1.2,2.2);
  for(let i=-3;i<=3;i++)for(const h of[7,13]){if(i===0&&h===7)continue;const w=new THREE.Mesh(wg,(i+h)%3?winB:winA);w.position.set(cx+i*5.6,y+h,cz-52.45);scene.add(w);}
  mesh(Box(5,8,.4),basic(0x120a18),cx,y+4,cz-52.4,null,0,0,0,false);
  // trono
  mesh(Box(14,1,6),wallS,cx,y+.5,THRONE.z);mesh(Box(10,1,4),wallS,cx,y+1.5,THRONE.z-.5);
  const thM=std('#3a1a4a',.3,.5),gold=std('#c9a24a',.7,.35);
  mesh(Box(2.2,1.2,1.8),thM,cx,y+2.6,THRONE.z-.8);mesh(Box(2.4,4,.5),thM,cx,y+4.2,THRONE.z-1.7);for(const s of[-1,0,1])mesh(Cone(.25,1.2,6),gold,cx+s*.9,y+6.8-(s?0.4:0),THRONE.z-1.7);
  addBox(cx-7,cx+7,THRONE.z-3,THRONE.z+3);
  // arena: pilares y braseros
  for(let i=0;i<8;i++){const a=i/8*TAU+PI/8,px=ARENA.x+Math.cos(a)*18,pz=ARENA.z+Math.sin(a)*18;if(pz<THRONE.z+4)continue;mesh(Cyl(1,1.2,8,10),towerM,px,y+4,pz);mesh(Box(2.6,.8,2.6),wallS,px,y+8.4,pz);
    const b=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xb050ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));b.position.set(px,y+9.6,pz);b.scale.set(3,3.6,1);scene.add(b);braziers.push(b);addCircle(px,pz,1.2);}
  // casas medievales con entramado de madera
  buildMedievalHouses(cx,cz,y);
  // pozo, puestos y faroles
  const wx=cx+8,wz=cz+30;mesh(Cyl(1.4,1.5,1,14),wallS,wx,y+.5,wz);mesh(Cyl(1.15,1.15,1.05,14),basic(0x0a1018),wx,y+.55,wz,null,0,0,0,false);for(const s of[-1,1])mesh(Box(.2,2.6,.2),std('#3a2a1a'),wx+s*1.3,y+1.8,wz);mesh(Cone(1.9,1.2,4),std('#5a2a1a',0,.9,{flatShading:true}),wx,y+3.4,wz,null,0,PI/4,0);addCircle(wx,wz,1.6);
  const stallC=['#8a1a16','#2a4a7a','#4a7a2a'];for(let i=0;i<3;i++){const sx=cx+[8,12,-10][i],sz=cz+[18,24,34][i];mesh(Box(3,1,1.4),new THREE.MeshLambertMaterial({map:woodTex}),sx,y+.5,sz);for(const a of[-1,1])mesh(Box(.12,2.6,.12),std('#3a2a1a'),sx+a*1.4,y+1.3,sz-.6);mesh(Box(3.4,.1,2),std(stallC[i]),sx,y+2.6,sz-.2,null,-.2,0,0);addBox(sx-1.5,sx+1.5,sz-.8,sz+.8);}
  for(let k=0;k<6;k++){const lz=cz+56-k*12,lx=cx+(k%2?7.5:-7.5);mesh(Cyl(.1,.14,4,6),std('#1a1a1a'),lx,y+2,lz);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(lx,y+4.2,lz);s.scale.set(2,2,1);scene.add(s);castleTorches.push(s);}
  // estandartes y antorchas de la puerta
  const banM=std('#3a1450',0,.9,{side:THREE.DoubleSide});
  for(const sx of[-1,1]){mesh(new THREE.PlaneGeometry(3,8),banM,cx+sx*16,y+8,cz+W+1.56,null,0,0,0,false);mesh(new THREE.CircleGeometry(.9,16),basic(0xc070ff),cx+sx*16,y+9.2,cz+W+1.58,null,0,0,0,false);}
  for(const sx of[-1,1]){const t=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));t.position.set(cx+sx*7,y+5.2,cz+W+2);t.scale.set(2.4,2.4,1);scene.add(t);castleTorches.push(t);mesh(Cyl(.08,.1,.9,6),std('#3a2a1a'),cx+sx*7,y+4.5,cz+W+1.8);}
  // barrera mágica
  barrier=new THREE.Mesh(new THREE.PlaneGeometry(12,10),new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},o:{value:1}},
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float t,o;varying vec2 vU;void main(){vec2 p=vU-.5;float r=length(p);float a=atan(p.y,p.x);float s=sin(a*6.+t*2.-r*18.)*.5+.5;float e=smoothstep(.5,.35,abs(p.x))*smoothstep(.5,.3,abs(p.y));float v=(.12+s*.3+sin(vU.y*40.-t*4.)*.05)*e*o;gl_FragColor=vec4(vec3(.65,.25,1.)*v,1.);}'}));
  barrier.position.set(cx,y+5,cz+W+.1);scene.add(barrier);
  barrierBox={minx:cx-6,maxx:cx+6,minz:cz+W-1.5,maxz:cz+W+1.5,tag:'barrier'};BOXES.push(barrierBox);
  mergeStatic(scene.children.slice(n0).filter(o=>o!==barrier&&o!==orb));
  SAFE.push({x:CMARKET.x,z:CMARKET.z,r:6.5});
  const rune=new THREE.Mesh(new THREE.RingGeometry(5.9,6.5,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0x5affb0,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));rune.position.set(CMARKET.x,y+.06,CMARKET.z);scene.add(rune);
}
let barrierBox=null;

// ---------- ruinas de Eldoria ----------
function buildRuins(){
  const G=new THREE.Group();scene.add(G);addCull(G,RUINS.x,RUINS.z,210);const mesh=(geo,mat,x,y,z,parent,rx,ry,rz,sh)=>window.__mesh(geo,mat,x,y,z,parent||G,rx,ry,rz,sh);
  const m=new THREE.MeshLambertMaterial({map:stoneTex.clone(),color:col('#c8c0b0')});m.map.needsUpdate=true;m.map.repeat.set(1,2);const r=rng(9);
  for(let i=0;i<12;i++){const a=i/12*TAU,x=RUINS.x+Math.cos(a)*15,z=RUINS.z+Math.sin(a)*15,h=heightAt(x,z),ch=r()<.4?2+r()*2:5+r()*3;mesh(Cyl(.8,.95,ch,10),m,x,h+ch/2,z);if(ch>5)mesh(Box(2,.6,2),m,x,h+ch+.3,z);addCircle(x,z,1);}
  for(let i=0;i<8;i++){const x=RUINS.x+(r()-.5)*24,z=RUINS.z+(r()-.5)*24;if(Math.hypot(x-RUINS.x,z-RUINS.z)<5)continue;mesh(Box(1.6,1,2.4),m,x,heightAt(x,z)+.4,z,null,r(),r()*3,r()*.3);}
  const h0=heightAt(RUINS.x,RUINS.z);mesh(Box(4,1.2,2.4),m,RUINS.x,h0+.6,RUINS.z);mesh(Box(3,.3,1.8),std('#3a1a4a'),RUINS.x,h0+1.35,RUINS.z);addBox(RUINS.x-2,RUINS.x+2,RUINS.z-1.2,RUINS.z+1.2);
  mergeStatic(G.children.slice(),G);plAdd(RUINS.x,RUINS.z,20);
}

// ---------- campamento del valiente ----------
let fireLight,flag;
const FIRE={x:-5,z:CAMP.z+5};
const HERO_SPOT={x:3.5,z:CAMP.z+3};
const CPOS=(x,dz)=>[x,CAMP.z+dz];
function buildCamp(){
  const n0=scene.children.length;
  const y0=heightAt(FIRE.x,FIRE.z);
  const stoneM=std('#5c5650',0,.95,{flatShading:true});
  for(let i=0;i<9;i++){const a=i/9*TAU;mesh(new THREE.DodecahedronGeometry(.28,0),stoneM,FIRE.x+Math.cos(a)*.8,y0+.1,FIRE.z+Math.sin(a)*.8,null,i,i*2,0);}
  const logM=std('#3a2618',0,.9);
  mesh(Cyl(.12,.12,1.3,7),logM,FIRE.x,y0+.18,FIRE.z,null,0,.4,PI/2);mesh(Cyl(.12,.12,1.3,7),logM,FIRE.x,y0+.25,FIRE.z,null,0,-.9,PI/2);
  for(const [dx,dz,r] of[[2.5,0,0],[-2.3,1,1.1],[0,-2.5,1.6]]){mesh(Cyl(.25,.25,1.8,8),std('#4a3322'),FIRE.x+dx,heightAt(FIRE.x+dx,FIRE.z+dz)+.25,FIRE.z+dz,null,0,r,PI/2);}
  addCircle(FIRE.x,FIRE.z,1.1);
  fireLight=new THREE.PointLight(0xff8a3a,2.6,26,1.5);fireLight.position.set(FIRE.x,y0+1.4,FIRE.z);scene.add(fireLight);
  for(const [x,dz,c,r] of[[-11,12,'#7a1c18',.5],[9,14,'#3e4a2a',-.4],[-15,-2,'#5a4630',1.2]]){const z=CAMP.z+dz,h=heightAt(x,z);mesh(Cone(2.6,3.2,4),std(c,0,.95,{flatShading:true}),x,h+1.6,z,null,0,PI/4+r,0);mesh(Cyl(.05,.05,3.8,5),logM,x,h+1.9,z);addCircle(x,z,2.1);}
  const fx=5,fz=CAMP.z+9,fh=heightAt(fx,fz);mesh(Cyl(.07,.08,5,6),logM,fx,fh+2.5,fz);
  const fg=new THREE.PlaneGeometry(1.8,1.1,8,4);fg.translate(.9,0,0);
  flag=mesh(fg,std('#9a1a14',0,.9,{side:THREE.DoubleSide}),fx,fh+4.4,fz);flag.userData.base=Float32Array.from(fg.attributes.position.array);addCircle(fx,fz,.3);
  const barM=std('#5a3c22');[CPOS(8,2),CPOS(8.9,2.9)].forEach(([x,z])=>{mesh(Cyl(.42,.38,1,10),barM,x,heightAt(x,z)+.5,z);addCircle(x,z,.5);});
  const crateM=new THREE.MeshLambertMaterial({map:woodTex});
  [CPOS(-12.5,6),CPOS(-12.5,7.3)].forEach(([x,z],i)=>{mesh(Box(.9,.9,.9),crateM,x,heightAt(x,z)+.45,z,null,0,i*.3,0);addCircle(x,z,.6);});
  mergeStatic(scene.children.slice(n0).filter(o=>o!==flag));
  SAFE.push({x:CAMP.x,z:CAMP.z,r:24});
}

// ---------- campamentos de esbirros ----------
let gobFires=[];
function buildGoblinCamps(){
  const poleM=std('#2a1c12'),banM=std('#3a1450',0,.9,{side:THREE.DoubleSide}),boneM=std('#d8d0b8',0,.7),tentM=std('#3a2a3a',0,.95,{flatShading:true}),crateM=new THREE.MeshLambertMaterial({map:woodTex,color:col('#8a7a6a')});
  for(const g of GOB_CAMPS){
    const h=g.h;const G=new THREE.Group();scene.add(G);addCull(G,g.x,g.z,170);const mesh=(geo,mat,x,y,z,parent,rx,ry,rz,sh)=>window.__mesh(geo,mat,x,y,z,parent||G,rx,ry,rz,sh);
    mesh(Cyl(.1,.14,4,6),poleM,g.x,h+2,g.z);addCircle(g.x,g.z,.3);
    mesh(Sph(.3,10,8),boneM,g.x,h+4.2,g.z);mesh(Sph(.08,6,4),basic(0x000000),g.x-.11,h+4.25,g.z+.25,null,0,0,0,false);mesh(Sph(.08,6,4),basic(0x000000),g.x+.11,h+4.25,g.z+.25,null,0,0,0,false);
    mesh(Cone(.06,.5,5),boneM,g.x-.25,h+4.4,g.z,null,0,0,.8);mesh(Cone(.06,.5,5),boneM,g.x+.25,h+4.4,g.z,null,0,0,-.8);
    mesh(new THREE.PlaneGeometry(1,1.8),banM,g.x+.55,h+3.1,g.z,null,0,0,0,false);
    for(const [dx,dz,r] of[[5,3,.3],[-5,2.5,-.6]]){mesh(Cone(1.8,2.4,4),tentM,g.x+dx,h+1.2,g.z+dz,null,0,PI/4+r,0);addCircle(g.x+dx,g.z+dz,1.5);}
    const fx=g.x-1.5,fz=g.z-3;for(let i=0;i<7;i++){const a=i/7*TAU;mesh(new THREE.DodecahedronGeometry(.22,0),std('#4a4440'),fx+Math.cos(a)*.6,h+.08,fz+Math.sin(a)*.6,null,i,i,0);}
    const fs=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff7020,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));fs.position.set(fx,h+.6,fz);fs.scale.set(2,2.4,1);G.add(fs);gobFires.push({s:fs,x:fx,z:fz,y:h});addCircle(fx,fz,.8);
    mesh(Box(.8,.8,.8),crateM,g.x+3,h+.4,g.z-2,null,0,.4,0);addCircle(g.x+3,g.z-2,.6);
    plAdd(g.x,g.z,11);
  }
}

// ---------- cofres ----------
const CHESTS=[];
function chestSpots(){
  const progZ=(z)=>z;// ayuda de lectura
  const want=[
    {n:4,f:()=>{const a=R1()*TAU,r=35+R1()*45;return[CAMP.x+Math.cos(a)*r,CAMP.z+Math.sin(a)*r];}},
    {n:8,f:()=>[rr2(-200,200),rr2(60,200)],ok:(x,z)=>Math.hypot(x-CAMP.x,z-CAMP.z)>60},
    {n:9,f:()=>[rr2(-120,230),rr2(-90,60)],ok:(x,z)=>cursedW(x,z)<.1},
    {n:5,f:()=>{const a=R1()*TAU,r=250+R1()*25;return[Math.cos(a)*r,Math.sin(a)*r];},ok:(x,z)=>Math.hypot(x-CASTLE.x,z-CASTLE.z)>150},
    {n:8,f:()=>{const a=R1()*TAU,r=R1()*85;return[CURSED.x+Math.cos(a)*r,CURSED.z+Math.sin(a)*r];},ok:(x,z)=>cursedW(x,z)>.5},
    {n:3,f:()=>{const a=R1()*TAU,r=108+R1()*35;return[CASTLE.x+Math.cos(a)*r,CASTLE.z+Math.sin(a)*r];},ok:(x,z)=>z>CASTLE.z}
  ];
  for(const w of want){let n=0;for(let i=0;i<1500&&n<w.n;i++){const [x,z]=w.f(),h=heightAt(x,z);if(h<1.4||h>18||reserved(x,z)||(w.ok&&!w.ok(x,z))||!plFree(x,z,3.2))continue;
    const sl=Math.abs(heightAt(x+1.2,z)-heightAt(x-1.2,z))+Math.abs(heightAt(x,z+1.2)-heightAt(x,z-1.2));if(sl>1.2)continue;
    CHESTS.push({x,z,y:h});plAdd(x,z,3.2);n++;}}
  for(const g of GOB_CAMPS)CHESTS.push({x:g.x+.5,z:g.z-6,y:heightAt(g.x+.5,g.z-6),gob:true});
  CHESTS.push({x:RUINS.x,z:RUINS.z+4,y:heightAt(RUINS.x,RUINS.z+4),rich:true});
  for(const [lx,lz] of[[-28,44],[28,15],[-46,15],[46,44],[-14,-8],[14,-8]])CHESTS.push({x:CASTLE.x+lx,z:CASTLE.z+lz,y:CASTLE_H,rich:true});
  dungeonChests();extraChests();
}
function rr2(a,b){return a+R1()*(b-a);}
function buildChests(){
  const W=col('#7a5434'),Wd=col('#5a3a20'),G=col('#c9a24a'),D=col('#2a1c10');
  const baseG=merge([part(Box(1.1,.6,.7),W,M4(0,.3,0)),part(Box(1.12,.04,.72),Wd,M4(0,.15,0)),part(Box(1.12,.04,.72),Wd,M4(0,.45,0)),part(Box(.08,.62,.72),G,M4(-.42,.3,0)),part(Box(.08,.62,.72),G,M4(.42,.3,0)),part(Box(.16,.2,.06),G,M4(0,.48,.37)),part(Box(.06,.08,.02),D,M4(0,.46,.405))]);
  const lidG=merge([part(new THREE.CylinderGeometry(.35,.35,1.1,12,1,false,0,PI),W,M4(0,0,.35,0,0,PI/2)),part(new THREE.CylinderGeometry(.365,.365,.08,12,1,false,0,PI),G,M4(-.42,0,.35,0,0,PI/2)),part(new THREE.CylinderGeometry(.365,.365,.08,12,1,false,0,PI),G,M4(.42,0,.35,0,0,PI/2))]);
  const mat=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,metalness:.15});
  for(const c of CHESTS){
    const g=new THREE.Group();g.position.set(c.x,c.y,c.z);g.rotation.y=insideWalls(c.x,c.z)?(c.z>CASTLE.z?0:PI):Math.atan2(CAMP.x-c.x,CAMP.z-c.z)+R1()-.5;scene.add(g);
    const bm=new THREE.Mesh(baseG,mat);bm.castShadow=bm.receiveShadow=true;g.add(bm);
    const lid=new THREE.Group();lid.position.set(0,.6,-.35);g.add(lid);const lm=new THREE.Mesh(lidG,mat);lm.castShadow=true;lid.add(lm);
    const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c.rich?0xffe080:0xffc040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,opacity:.5}));glow.position.set(0,.9,0);glow.scale.set(c.rich?3:2.2,c.rich?3:2.2,1);g.add(glow);
    c.g=g;c.lid=lid;c.glow=glow;c.open=false;c.t=0;addCircle(c.x,c.z,.75);addCull(g,c.x,c.z,130);
  }
}

// ---------- muñecos de entrenamiento ----------
const dummies=[];
function makeDummy(x,z){
  const g=new THREE.Group(),y=heightAt(x,z);g.position.set(x,y,z);g.rotation.y=Math.atan2(0-x,CAMP.z+9-z)*.6;scene.add(g);
  const wood=std('#5a3f28'),straw=std('#b8995a',0,.95),burlap=std('#9c8058',0,.95);
  mesh(Box(.8,.16,.8),wood,0,.08,0,g);
  const pv=new THREE.Group();pv.position.y=.15;g.add(pv);
  mesh(Cyl(.07,.09,1.9,8),wood,0,.95,0,pv);mesh(Cyl(.3,.26,.85,12),straw,0,1.3,0,pv);
  mesh(Cyl(.31,.31,.05,12),std('#3a2a1a'),0,1.05,0,pv);mesh(Cyl(.31,.31,.05,12),std('#3a2a1a'),0,1.55,0,pv);
  mesh(Sph(.22,12,10),burlap,0,1.95,0,pv);mesh(Cyl(.05,.05,1.3,6),wood,0,1.55,0,pv,0,0,PI/2);
  mesh(new THREE.CircleGeometry(.17,16),lam('#a01e18'),0,1.32,.305,pv,0,0,0,false);mesh(new THREE.CircleGeometry(.07,12),lam('#e8dcc0'),0,1.32,.31,pv,0,0,0,false);
  const d={kind:'dummy',g,pv,x,z,y,mats:[straw,burlap],hp:60,max:60,tilt:new THREE.Vector2(),tv:new THREE.Vector2(),flash:0,dead:false,timer:0,pop:1,hc:1.3,r:.5,name:'Muñeco',lvl:1,barT:0};
  d.mats=bake(g);d.mats.forEach(m=>m.emissive=m.emissive||new THREE.Color());dummies.push(d);addCull(g,x,z,150);return d;
}
function buildDummies(){[[-6,-6],[-3,-7.6],[0,-8.2],[3,-7.6],[6,-6]].forEach(([x,dz])=>makeDummy(x,CAMP.z+dz));}

// ---------- ambiente ----------
let ambient,eyes=[];
function buildAmbient(){
  const ff=[],wi=[];
  for(let i=0;i<8000&&ff.length<360*3;i++){let x,z;if(i<2500){x=CAMP.x+(R1()-.5)*80;z=CAMP.z-10+(R1()-.5)*70;}else{z=lerp(-100,220,R1());x=pathX(z)+(R1()-.5)*100;}const h=heightAt(x,z);if(h<1||cursedW(x,z)>.2||insideWalls(x,z,-5))continue;ff.push(x,h+.6+R1()*2.4,z);}
  for(let i=0;i<1200&&wi.length<240*3;i++){const a=R1()*TAU,r=Math.sqrt(R1())*95,x=CURSED.x+Math.cos(a)*r,z=CURSED.z+Math.sin(a)*r,h=heightAt(x,z);if(h<0||cursedW(x,z)<.3)continue;wi.push(x,h+.4+R1()*3,z);}
  function pts(arr,size,c){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(arr),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(arr.length),3));const p=new THREE.Points(g,new THREE.PointsMaterial({size,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));p.frustumCulled=false;scene.add(p);return {p,base:Float32Array.from(arr),c};}
  ambient={ff:pts(ff,.32,[.75,1,.35]),wi:pts(wi,1.4,[.6,.25,1]),mist:pts(wi.slice(0,110*3).map((v,i)=>i%3===1?v+.5:v),10,[.16,.08,.22])};
  const em=basic(0xff2a1a,{fog:false}),eg=Sph(.05,6,4);
  for(let i=0;i<400&&eyes.length<22;i++){const a=R1()*TAU,r=15+R1()*75,x=CURSED.x+Math.cos(a)*r,z=CURSED.z+Math.sin(a)*r,h=heightAt(x,z);if(h<.5)continue;const g=new THREE.Group();g.position.set(x,h+1.5+R1()*1.2,z);g.rotation.y=R1()*TAU;mesh(eg,em,-.09,0,0,g,0,0,0,false);mesh(eg,em,.09,0,0,g,0,0,0,false);scene.add(g);g.userData.ph=R1()*10;eyes.push(g);}
  for(const [dx,dz] of[[0,0],[45,30],[-40,-35]]){const cl=new THREE.PointLight(0x8a3aff,2.2,80,1.6);cl.position.set(CURSED.x+dx,heightAt(CURSED.x+dx,CURSED.z+dz)+8,CURSED.z+dz);scene.add(cl);}
}
function updAmbient(t){
  for(const k of['ff','wi','mist']){const A=ambient[k],pa=A.p.geometry.attributes.position.array,ca=A.p.geometry.attributes.color.array,b=A.base,n=b.length/3;
    for(let i=0;i<n;i++){const s=k==='mist'?.25:k==='wi'?.5:1;pa[i*3]=b[i*3]+Math.sin(t*.3*s+i*1.7)*1.2;pa[i*3+1]=b[i*3+1]+Math.sin(t*.8*s+i)*.5;pa[i*3+2]=b[i*3+2]+Math.cos(t*.27*s+i*2.3)*1.2;
      const br=k==='mist'?1:.25+.75*Math.max(0,Math.sin(t*(k==='ff'?2:1.2)+i*3.1));ca[i*3]=A.c[0]*br;ca[i*3+1]=A.c[1]*br;ca[i*3+2]=A.c[2]*br;}
    A.p.geometry.attributes.position.needsUpdate=true;A.p.geometry.attributes.color.needsUpdate=true;}
}

// ---------- partículas ----------
function makePS(max,size){const geo=new THREE.BufferGeometry(),pos=new Float32Array(max*3),cl=new Float32Array(max*3);for(let i=0;i<max;i++)pos[i*3+1]=-9999;geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(cl,3));
  const pts=new THREE.Points(geo,new THREE.PointsMaterial({size,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pts.frustumCulled=false;scene.add(pts);
  return {max,pos,cl,geo,vel:new Float32Array(max*3),life:new Float32Array(max),ml:new Float32Array(max),base:new Float32Array(max*3),grav:new Float32Array(max),drag:new Float32Array(max),head:0,alive:0};}
function emit(ps,x,y,z,vx,vy,vz,life,r,g,b,grav=0,drag=0){const i=ps.head;ps.head=(i+1)%ps.max;ps.pos[i*3]=x;ps.pos[i*3+1]=y;ps.pos[i*3+2]=z;ps.vel[i*3]=vx;ps.vel[i*3+1]=vy;ps.vel[i*3+2]=vz;ps.life[i]=ps.ml[i]=life;ps.base[i*3]=r;ps.base[i*3+1]=g;ps.base[i*3+2]=b;ps.grav[i]=grav;ps.drag[i]=drag;}
function updPS(ps,dt){let any=false;for(let i=0;i<ps.max;i++){if(ps.life[i]<=0)continue;any=true;ps.life[i]-=dt;if(ps.life[i]<=0){ps.pos[i*3+1]=-9999;ps.cl[i*3]=ps.cl[i*3+1]=ps.cl[i*3+2]=0;continue;}
  ps.vel[i*3+1]-=ps.grav[i]*dt;const dmp=Math.exp(-ps.drag[i]*dt);ps.vel[i*3]*=dmp;ps.vel[i*3+1]*=dmp;ps.vel[i*3+2]*=dmp;
  ps.pos[i*3]+=ps.vel[i*3]*dt;ps.pos[i*3+1]+=ps.vel[i*3+1]*dt;ps.pos[i*3+2]+=ps.vel[i*3+2]*dt;
  const f=ps.life[i]/ps.ml[i],a=Math.min(1,f*1.6)*Math.min(1,(1-f)*8+.2);ps.cl[i*3]=ps.base[i*3]*a;ps.cl[i*3+1]=ps.base[i*3+1]*a;ps.cl[i*3+2]=ps.base[i*3+2]*a;}
  if(any||ps.alive){ps.geo.attributes.position.needsUpdate=true;ps.geo.attributes.color.needsUpdate=true;}ps.alive=any;}
let sparks,soft,big;
function buildParticles(){sparks=makePS(600,.22);soft=makePS(500,.9);big=makePS(220,2.6);}
