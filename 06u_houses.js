// =====================================================================
//  CASAS MEDIEVALES DE LA CIUDADELA: planta baja de piedra, piso alto
//  con entramado de madera y voladizo, tejados empinados de teja,
//  chimeneas, contraventanas, jardineras, letreros y escalones
// =====================================================================
function buildMedievalHouses(cx,cz,y){const stoneP=[],plasP=[],woodP=[],roofP=[],glowP=[];const r=rng(913);
  const M=(x,yy,z,ry)=>{const m=new THREE.Matrix4().makeTranslation(x,yy,z);if(ry)m.multiply(new THREE.Matrix4().makeRotationY(ry));return m;};
  const plas=['#e2d6bc','#d8cbb0','#e8dcc6','#cfc2a6'],stn=['#8a8274','#7c7466','#948a7a'],tile=['#7a3222','#6a2a1c','#5a4a44','#4a4652','#7e4a2a'],beam='#3a2616',beam2='#2e1e12';
  for(const b of HOUSE_LOTS){const X=cx+b.x,Z=cz+b.z,w=b.w,d=b.d,h1=2.7,h2=b.kind==='taberna'?3.4:2.6,jet=.35,sv=r();
    const sc=stn[(sv*3)|0],pc=plas[(r()*4)|0],tc=tile[(r()*5)|0];
    // planta baja de piedra con zócalo
    stoneP.push(part(Box(w,h1,d),sc,M(X,y+h1/2,Z)),part(Box(w+.35,.45,d+.35),'#5e5850',M(X,y+.22,Z)));
    for(const s of[-1,1])for(const t of[-1,1])stoneP.push(part(Box(.55,h1+.05,.55),'#6e675c',M(X+s*(w/2-.2),y+h1/2,Z+t*(d/2-.2))));
    // piso alto en voladizo
    const W2=w+jet*2,D2=d+jet*2,y2=y+h1;plasP.push(part(Box(W2,h2,D2),pc,M(X,y2+h2/2,Z)));
    woodP.push(part(Box(W2+.1,.28,D2+.1),beam,M(X,y2+.14,Z)),part(Box(W2+.1,.22,D2+.1),beam,M(X,y2+h2-.11,Z)));
    // entramado: postes, travesaños y cruces de San Andrés en las cuatro fachadas
    const face=(len,ox,oz,ry,depth)=>{const n=Math.max(3,Math.round(len/1.25));for(let i=0;i<=n;i++){const u=-len/2+i*len/n;const p=new THREE.Vector3(u,0,depth).applyAxisAngle(new THREE.Vector3(0,1,0),ry);woodP.push(part(Box(.16,h2,.12),beam2,M(X+ox+p.x,y2+h2/2,Z+oz+p.z,ry)));}
      for(let i=0;i<n;i+=2){const u=-len/2+(i+.5)*len/n,seg=len/n,L=Math.hypot(seg,h2*.62);const p=new THREE.Vector3(u,0,depth).applyAxisAngle(new THREE.Vector3(0,1,0),ry);
        for(const sg of[-1,1]){const g=Box(.11,L,.1);g.rotateZ(sg*Math.atan2(seg,h2*.62));g.rotateY(ry);g.translate(X+ox+p.x,y2+h2*.48,Z+oz+p.z);woodP.push(part(g,beam2));}}
      const p=new THREE.Vector3(0,0,depth).applyAxisAngle(new THREE.Vector3(0,1,0),ry);woodP.push(part(Box(len,.14,.12),beam2,M(X+ox+p.x,y2+h2*.5,Z+oz+p.z,ry)));};
    face(W2,0,0,0,D2/2+.03);face(W2,0,0,PI,D2/2+.03);face(D2,0,0,PI/2,W2/2+.03);face(D2,0,0,-PI/2,W2/2+.03);
    // tejado a dos aguas con teja, aleros y piñones
    const RH=Math.min(4.2,D2*.55)+.4,rL=Math.hypot(D2/2+.6,RH),ang=Math.atan2(RH,D2/2+.6);
    for(const s of[-1,1]){const g=Box(W2+1.1,.22,rL);g.rotateX(s*ang);g.translate(X,y2+h2+RH/2+.05,Z+s*(D2/4+.15));roofP.push(part(g,tc));}
    woodP.push(part(Box(W2+1.2,.3,.3),beam,M(X,y2+h2+RH+.08,Z)));
    for(const s of[-1,1]){const sh=new THREE.Shape();sh.moveTo(-D2/2,0);sh.lineTo(D2/2,0);sh.lineTo(0,RH);sh.lineTo(-D2/2,0);const g=new THREE.ShapeGeometry(sh);g.rotateY(PI/2*s);g.translate(X+s*(W2/2),y2+h2,Z);plasP.push(part(g,pc));
      woodP.push(part(Box(.14,RH*.95,.14),beam2,M(X+s*(W2/2+.03),y2+h2+RH*.47,Z)));}
    // chimenea de piedra
    if(sv>.25){const chx=X+(sv>.6?1:-1)*(W2/2-.9);stoneP.push(part(Box(1,RH+h2+2.2,1),'#6e675c',M(chx,y2+(RH+h2+2.2)/2,Z-D2*.18)),part(Box(1.25,.25,1.25),'#4e4840',M(chx,y2+RH+h2+2.3,Z-D2*.18)));}
    // puerta con arco, escalón, farol y ventanas con contraventanas y jardineras
    const fz=Z+d/2+.06;woodP.push(part(Box(1.3,2.2,.14),'#4a2c16',M(X,y+1.25,fz)),part(Box(1.7,.22,.2),beam,M(X,y+2.45,fz+.02)),part(Box(.18,2.4,.2),beam,M(X-.75,y+1.25,fz+.02)),part(Box(.18,2.4,.2),beam,M(X+.75,y+1.25,fz+.02)));
    for(let k=0;k<3;k++)woodP.push(part(Box(1.2,.08,.05),'#2a2a2e',M(X,y+.5+k*.7,fz+.09)));stoneP.push(part(Box(2,.25,.8),'#6a6458',M(X,y+.12,fz+.45)));
    for(const s of[-1,1]){if(w<7)continue;const wx=X+s*w*.3;glowP.push(part(Box(.8,.9,.06),(r()<.6)?'#ffb050':'#2a2222',M(wx,y+1.5,fz+.02)));woodP.push(part(Box(.95,.12,.25),beam,M(wx,y+1.02,fz+.1)),part(Box(.3,1,.06),'#5a3a22',M(wx-.6,y+1.5,fz+.06)),part(Box(.3,1,.06),'#5a3a22',M(wx+.6,y+1.5,fz+.06)));
      for(const t of[-1,0,1]){glowP.push(part(Box(.7,.85,.06),r()<.55?'#ffc060':'#241e1e',M(X+t*W2*.3,y2+h2*.55,Z+D2/2+.06)));woodP.push(part(Box(.85,.1,.18),beam,M(X+t*W2*.3,y2+h2*.55-.5,Z+D2/2+.1)));}
      if(r()<.6){woodP.push(part(Box(.9,.25,.3),'#5a3a22',M(wx,y+.9,fz+.25)));for(let f=0;f<4;f++)glowP.push(part(Sph(.09,5,4),['#e04a4a','#f0d040','#c060d0','#ffffff'][f],M(wx-.3+f*.2,y+1.08,fz+.25)));}}
    // letreros
    if(b.kind==='taberna'||b.kind==='herreria'){woodP.push(part(Box(.1,.1,1.4),'#2a2a2e',M(X+w*.42,y+3.3,fz+.7)));woodP.push(part(Box(.08,.8,1.1),b.kind==='taberna'?'#7a4a1a':'#3a3a42',M(X+w*.42,y+2.8,fz+.9)));}
    addBox(X-W2/2,X+W2/2,Z-D2/2,Z+D2/2);}
  const mk=(parts,mat,sh)=>{if(!parts.length)return;const m=new THREE.Mesh(merge(parts),mat);m.castShadow=sh;m.receiveShadow=true;scene.add(m);};
  const sM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.92});realSkin(sM,3);
  const pM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95});realSkin(pM,8);
  const wM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.85});realSkin(wM,6);
  const rM=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.8});realSkin(rM,12);
  mk(stoneP,sM,true);mk(plasP,pM,true);mk(woodP,wM,true);mk(roofP,rM,true);mk(glowP,new THREE.MeshBasicMaterial({vertexColors:true}),false);}
