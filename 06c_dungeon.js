// =====================================================================
//  CUEVAS Y MAZMORRA (zonas subterráneas)
// =====================================================================
const DUNGEONS={
  cueva:{id:'cueva',ox:-700,oz:0,name:'Cueva del Troll Gigante',tint:'#3a2a4a',
    shapes:[{x:0,z:60,r:10},{x:0,z:28,r:14},{x:-4,z:-22,r:26}],tun:[[0,1,6],[1,2,7]],
    rooms:['Entrada de la cueva','Túnel de los huesos','Guarida del Troll Gigante']},
  mazmorra:{id:'mazmorra',ox:700,oz:0,name:'Mazmorra de Malvor',tint:'#2a2228',
    shapes:[{x:0,z:122,r:12},{x:0,z:82,r:17},{x:-46,z:46,r:20},{x:6,z:2,r:23},{x:56,z:-46,r:28},{x:0,z:-114,r:31}],tun:[[0,1,7],[1,2,7],[2,3,7],[3,4,8],[4,5,9]],
    rooms:['Escaleras de la mazmorra','Cripta de los no-muertos','Cubil de los licántropos','Caverna de los trolls','Nido de los dragones','Santuario de Malvor']}
};
Object.values(DUNGEONS).forEach(D=>D.rooms.forEach((r,i)=>{ZONES[D.id+i]=[r,D.name];}));
function segDist(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,l=dx*dx+dz*dz;let t=l?((px-ax)*dx+(pz-az)*dz)/l:0;t=clamp(t,0,1);return Math.hypot(px-(ax+dx*t),pz-(az+dz*t));}
function dunMask(D,lx,lz){let m=-1e9;for(const s of D.shapes){const v=s.r-Math.hypot(lx-s.x,lz-s.z);if(v>m)m=v;}
  for(const [a,b,w] of D.tun){const A=D.shapes[a],B=D.shapes[b];const v=w/2-segDist(lx,lz,A.x,A.z,B.x,B.z);if(v>m)m=v;}
  return D.id==='mazmorra'?m-1.7+(vnoise(lx*.15,lz*.15)-.5)*1:m+(vnoise(lx*.15,lz*.15)-.5)*2.2;}
function dunOf(x,z){return x>0?((z||0)>350&&DUNGEONS.volcan?DUNGEONS.volcan:DUNGEONS.mazmorra):((z||0)>350&&DUNGEONS.infierno?DUNGEONS.infierno:DUNGEONS.cueva);}
function dunHeight(x,z){const D=dunOf(x,z),lx=x-D.ox,lz=z-D.oz,m=dunMask(D,lx,lz);if(m<=0)return -8;return D.id==='mazmorra'?0:(vnoise(lx*.25,lz*.25)-.5)*.35;}
const inDungeon=()=>P.pos.x>DUN_X||P.pos.x<-DUN_X;
let curDun=null,outsidePos=null,playerLight=null;
function dunRoom(D,lx,lz){let best=0,bd=1e9;D.shapes.forEach((s,i)=>{const d=Math.hypot(lx-s.x,lz-s.z)-s.r;if(d<bd){bd=d;best=i;}});return best;}
function buildDungeon(D){
  let minx=1e9,maxx=-1e9,minz=1e9,maxz=-1e9;for(const s of D.shapes){minx=Math.min(minx,s.x-s.r);maxx=Math.max(maxx,s.x+s.r);minz=Math.min(minz,s.z-s.r);maxz=Math.max(maxz,s.z+s.r);}
  minx-=14;maxx+=14;minz-=14;maxz+=14;const st=1.5,nx=Math.ceil((maxx-minx)/st),nz=Math.ceil((maxz-minz)/st);
  const g=new THREE.PlaneGeometry(nx*st,nz*st,nx,nz);g.rotateX(-PI/2);g.translate(D.ox+minx+nx*st/2,0,D.oz+minz+nz*st/2);
  const pa=g.attributes.position,cA=new Float32Array(pa.count*3),c=new THREE.Color(),floor=col('#3a3430'),wall=col('#4a4248'),tint=col(D.tint),lava=col('#6a2a10'),moss=col('#2a3a2a');
  for(let i=0;i<pa.count;i++){const x=pa.getX(i),z=pa.getZ(i),lx=x-D.ox,lz=z-D.oz,m=dunMask(D,lx,lz);let y;
    if(m>0){y=D.id==='mazmorra'?-.02:(vnoise(lx*.25,lz*.25)-.5)*.35;c.copy(floor).lerp(moss,vnoise(lx*.1,lz*.1)*.5);if((D.id==='mazmorra'&&dunRoom(D,lx,lz)===4)||D.lava)c.lerp(lava,D.lava?.3+vnoise(lx*.08,lz*.08)*.3:.45);}
    else{const k=-m;y=Math.min(16,k*2.4+fbm(lx*.12,lz*.12,3)*5*Math.min(1,k*.4));c.copy(wall).lerp(tint,clamp(k*.08,0,.8));}
    c.multiplyScalar(.75+.4*vnoise(lx*.4,lz*.4));pa.setY(i,y);cA[i*3]=c.r;cA[i*3+1]=c.g;cA[i*3+2]=c.b;}
  g.setAttribute('color',new THREE.BufferAttribute(cA,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({vertexColors:true,map:groundTex}));m.receiveShadow=true;m.castShadow=false;scene.add(m);D.mesh=m;
  // decoración
  const n0=scene.children.length,r=rng(D.ox|0);const stoneM=std('#5a5058',0,.95,{flatShading:true}),boneM=std('#d8d0b8',0,.7),wood=std('#3a2a1a');
  const torchSpr=[];D.torches=torchSpr;
  D.shapes.forEach((s,si)=>{
    const nT=Math.max(3,Math.round(s.r/4));for(let k=0;k<nT;k++){const a=k/nT*TAU+r(),x=D.ox+s.x+Math.cos(a)*(s.r-1.5),z=D.oz+s.z+Math.sin(a)*(s.r-1.5);if(heightAt(x,z)<-1)continue;
      mesh(Cyl(.08,.1,1.6,6),wood,x,.8,z);const t=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:si===0?0x7affc0:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));t.position.set(x,1.8,z);t.scale.set(2,2.3,1);scene.add(t);torchSpr.push(t);}
    for(let k=0;k<Math.round(s.r/3);k++){const a=r()*TAU,d=r()*(s.r-3),x=D.ox+s.x+Math.cos(a)*d,z=D.oz+s.z+Math.sin(a)*d;if(Math.hypot(x-D.ox-s.x,z-D.oz-s.z)<5)continue;const kind=D.id==='mazmorra'?.5:r();
      if(kind<.4){const h=1+r()*2.5;mesh(Cone(.4+r()*.4,h,6),stoneM,x,h/2,z);addCircle(x,z,.6);}
      else if(kind<.7){for(let q=0;q<4;q++)mesh(Box(.08,.08,.5),boneM,x+rr2(-.5,.5),.05,z+rr2(-.5,.5),null,0,r()*3,0,false);mesh(Sph(.15,8,6),boneM,x,.12,z,null,0,0,0,false);}
      else{const cc=D.id==='cueva'?0x9a6aff:si===4?0xff6a20:0x5affd0;const cm=new THREE.MeshStandardMaterial({color:new THREE.Color(cc),emissive:new THREE.Color(cc),emissiveIntensity:.9,flatShading:true});for(let q=0;q<4;q++)mesh(Cone(.18,.8+r()*.8,5),cm,x+rr2(-.4,.4),.4,z+rr2(-.4,.4),null,rr2(-.4,.4),0,rr2(-.4,.4),false);}}
  });
  if(D.id==='mazmorra'){const L=D.shapes[4];const lm=new THREE.MeshBasicMaterial({color:0xb83008});for(let k=0;k<4;k++){const a=k/4*TAU+.4,x=D.ox+L.x+Math.cos(a)*14,z=D.oz+L.z+Math.sin(a)*14;const pool=new THREE.Mesh(new THREE.CircleGeometry(2.6+r()*1.5,18).rotateX(-PI/2),lm);pool.position.set(x,.08,z);scene.add(pool);addCircle(x,z,2.6);const lg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff6a10,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));lg.position.set(x,.8,z);lg.scale.set(7,2.5,1);scene.add(lg);torchSpr.push(lg);}
    const S=D.shapes[5];for(let k=0;k<8;k++){const a=k/8*TAU,x=D.ox+S.x+Math.cos(a)*22,z=D.oz+S.z+Math.sin(a)*22;mesh(Cyl(1,1.2,9,10),stoneM,x,4.5,z);const b=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60ff90,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));b.position.set(x,9.6,z);b.scale.set(3,3.6,1);scene.add(b);torchSpr.push(b);addCircle(x,z,1.3);}
    mesh(Box(10,1,6),stoneM,D.ox+S.x,.5,D.oz+S.z-20);const rune=new THREE.Mesh(new THREE.RingGeometry(9,9.6,48).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0x40ff80,transparent:true,opacity:.45,blending:THREE.AdditiveBlending,depthWrite:false}));rune.position.set(D.ox+S.x,.06,D.oz+S.z);scene.add(rune);}
  mergeStatic(scene.children.slice(n0));
  // portal de salida
  const E=D.shapes[0],ex=D.ox+E.x,ez=D.oz+E.z+4;const beam=new THREE.Mesh(Cyl(1.2,1.2,12,16,1),new THREE.MeshBasicMaterial({color:0x9affd0,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false}));beam.position.set(ex,6,ez);scene.add(beam);
  INTERACT.push({x:ex,z:ez,r:3,ic:'🌙',label:'SALIR',hint:'Volver a la superficie',fn:()=>exitDungeon()});
  D.entry={x:D.ox+E.x,z:D.oz+E.z-2};
  // mapa de la zona
  const M=200,cv=document.createElement('canvas');cv.width=cv.height=M;const gx=cv.getContext('2d'),img=gx.createImageData(M,M);const R=Math.max(maxx-minx,maxz-minz)/2,cx=(minx+maxx)/2,cz=(minz+maxz)/2;
  for(let j=0;j<M;j++)for(let i=0;i<M;i++){const lx=cx-R+i/(M-1)*R*2,lz=cz-R+j/(M-1)*R*2,mm=dunMask(D,lx,lz),k=(j*M+i)*4;const fl=mm>0;img.data[k]=fl?70:22;img.data[k+1]=fl?62:16;img.data[k+2]=fl?60:26;img.data[k+3]=255;}
  gx.putImageData(img,0,0);D.map={img:cv,cx:D.ox+cx,cz:D.oz+cz,R};
}
function buildDungeons(){
  buildDungeon(DUNGEONS.cueva);buildDungeon(DUNGEONS.mazmorra);
  playerLight=new THREE.PointLight(0xffc890,0,22,1.6);scene.add(playerLight);
  // entrada de la cueva en el bosque maldito
  const G=new THREE.Group();scene.add(G);addCull(G,CAVE.x,CAVE.z,200);const h=heightAt(CAVE.x,CAVE.z);const rk=std('#3a3238',0,.95,{flatShading:true});
  for(let i=0;i<9;i++){const a=PI*(i/8),x=CAVE.x+Math.cos(a)*3.6,y=h+Math.sin(a)*4.2;mesh(new THREE.DodecahedronGeometry(1.3+R1()*.4,0),rk,x,y,CAVE.z,G,R1(),R1(),R1());}
  for(const s of[-1,1])mesh(new THREE.DodecahedronGeometry(2.4,0),rk,CAVE.x+s*5.5,h+1,CAVE.z-1,G,R1(),R1(),R1());
  mesh(new THREE.CircleGeometry(3.3,20,0,PI),basic(0x050208),CAVE.x,h,CAVE.z-.6,G,0,0,0,false);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x8a40ff,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(CAVE.x,h+2,CAVE.z-.4);gl.scale.set(6,5,1);G.add(gl);
  for(let i=0;i<6;i++)mesh(Box(.08,.08,.5),std('#d8d0b8'),CAVE.x+rr2(-3,3),h+.05,CAVE.z+rr2(1,4),G,0,R1()*3,0,false);
  addCircle(CAVE.x-4.2,CAVE.z-1,2.2);addCircle(CAVE.x+4.2,CAVE.z-1,2.2);
  INTERACT.push({x:CAVE.x,z:CAVE.z+1.2,r:3.2,ic:'🕳️',label:'ENTRAR',hint:'Entrar a la Cueva del Troll Gigante',fn:()=>enterDungeon('cueva')});
  // escaleras de la mazmorra dentro de la ciudadela
  const sx=STAIRS.x,sz=STAIRS.z,sy=CASTLE_H;const wallS=new THREE.MeshLambertMaterial({map:stoneTex,color:col('#a8a098')});
  mesh(Box(6,1.2,.8),wallS,sx,sy+.6,sz-3);mesh(Box(.8,1.2,6),wallS,sx-3,sy+.6,sz);mesh(Box(.8,1.2,6),wallS,sx+3,sy+.6,sz);
  for(let i=0;i<4;i++)mesh(Box(5,.3,1),std('#3a3438'),sx,sy-.2-i*.35,sz+1.8-i*1.1,null,0,0,0,false);
  mesh(new THREE.PlaneGeometry(5,5).rotateX(-PI/2),basic(0x050308),sx,sy+.02,sz,null,0,0,0,false);
  STAIRS.seal=new THREE.Mesh(new THREE.CircleGeometry(2.4,32).rotateX(-PI/2),new THREE.MeshBasicMaterial({color:0xb050ff,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));STAIRS.seal.position.set(sx,sy+.1,sz);scene.add(STAIRS.seal);
  for(const k of[-1,1]){mesh(Cyl(.12,.15,2.4,8),wallS,sx+k*3,sy+1.2,sz+3);const tf=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));tf.position.set(sx+k*3,sy+2.7,sz+3);tf.scale.set(1.8,2.2,1);scene.add(tf);castleTorches.push(tf);}
  const sg=mesh(new THREE.PlaneGeometry(2.2,.75),new THREE.MeshLambertMaterial({map:signTex('MAZMORRA'),side:THREE.DoubleSide}),sx,sy+1.6,sz-2.55,null,0,0,0,false);
  addBox(sx-3.4,sx+3.4,sz-3.4,sz-2.6);addBox(sx-3.4,sx-2.6,sz-3,sz+3);addBox(sx+2.6,sx+3.4,sz-3,sz+3);
  INTERACT.push({x:sx,z:sz+3.2,r:3,ic:'🗝️',label:'BAJAR',hint:'Bajar a la mazmorra',fn:()=>{if(INV.llave>0||FINAL.entered)enterDungeon('mazmorra');else showMsg('Un sello mágico bloquea las escaleras.<br>Necesitas la <b>Llave de la mazmorra</b>: la tiene el elfo del trono.',3.2);}});
}
const STAIRS={x:ARENA.x+11,z:ARENA.z-8};
function enterDungeon(id){const D=DUNGEONS[id];if(!inDungeon())outsidePos={x:P.pos.x,z:P.pos.z};curDun=D;
  P.pos.set(D.entry.x,heightAt(D.entry.x,D.entry.z),D.entry.z);P.yaw=PI;CAM.yaw=PI;const f=camBasis();CAM.pos.set(P.pos.x-f.fx*CAM.dist,P.pos.y+CAM.up+.5,P.pos.z-f.fz*CAM.dist);
  if(id==='mazmorra'){FINAL.entered=true;if(INV.llave>0)INV.llave=0;updObjectives();saveSoon();}
  showZone2(D.name,id==='cueva'?'El Troll Gigante duerme en lo más profundo':'Malvor te espera en su santuario');zone=id+'0';for(let i=0;i<40;i++)emit(sparks,P.pos.x,P.pos.y+rr(0,3),P.pos.z,rr(-2,2),rr(0,3),rr(-2,2),1,.6,1,.8,0,1);}
function exitDungeon(){const D=curDun||dunOf(P.pos.x,P.pos.z);let to=D.id==='infierno'&&PIT.pos?{x:PIT.pos.x+8,z:PIT.pos.z}:D.id==='cueva'?{x:CAVE.x,z:CAVE.z+5}:D.id==='volcan'?{x:VENT.x-5,z:VENT.z}:{x:STAIRS.x,z:STAIRS.z+5};curDun=null;
  P.pos.set(to.x,heightAt(to.x,to.z),to.z);P.yaw=0;CAM.yaw=0;const f=camBasis();CAM.pos.set(P.pos.x-f.fx*CAM.dist,P.pos.y+CAM.up+.5,P.pos.z-f.fz*CAM.dist);zone='';}
function reviveSpot(){if(inDungeon()){const D=dunOf(P.pos.x,P.pos.z);return {x:D.entry.x,z:D.entry.z,yaw:PI};}return {x:SPAWN.x,z:SPAWN.z,yaw:PI};}
const _dunFog=new THREE.Color(0x07050a),_volFog=new THREE.Color(0x1a0805);
function dungeonAmbience(){const inD=(mode==='play'||mode==='dead'||mode==='pause'||mode==='shop')&&inDungeon();
  sky.visible=!inD;ocean.visible=!inD;
  if(inD){const D0id=dunOf(P.pos.x,P.pos.z).id;scene.fog.color.copy(D0id==='volcan'?_volFog:_dunFog);scene.fog.density=D0id==='mazmorra'?.026:D0id==='volcan'?.024:.038;hemi.intensity=D0id==='mazmorra'?.95:.6;sun.intensity=.25;playerLight.intensity=ACC.linterna?3.2:2.3;playerLight.position.set(P.pos.x,P.pos.y+2.6,P.pos.z);renderer.setClearColor(0x07050a);
    const D=dunOf(P.pos.x,P.pos.z);D.torches.forEach((t,i)=>{const k=1+Math.sin(time*11+i*2)*.08,b=t.userData.b||(t.userData.b=[t.scale.x,t.scale.y]);t.scale.set(b[0]*k,b[1]*k,1);});}
  else playerLight.intensity=0;
  return inD;}
function showZone2(a,b){const el=$('zone');el.innerHTML=a+'<small>'+b+'</small>';el.style.opacity=1;clearTimeout(zoneTimer);zoneTimer=setTimeout(()=>el.style.opacity=0,3400);}
