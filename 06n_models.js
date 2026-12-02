{const _ebo=THREE.Box3.prototype.expandByObject;THREE.Box3.prototype.expandByObject=function(o,pr){if(o.isSprite)return this;return _ebo.call(this,o,pr);};}
// =====================================================================
//  MODELOS REALISTAS DE ENEMIGOS: cuerpos orgánicos (loft / torno),
//  sombreado por vértices (lomo oscuro, vientre claro) y detalles
// =====================================================================
// --- cuerpo a lo largo de Z: secciones [z, y, rx, ry, x?]
function loftG(S,seg=14,caps=true){const pos=[],idx=[],n=S.length,a0=-PI/2;
  for(let i=0;i<n;i++){const [z,y,rx,ry,x=0]=S[i];for(let j=0;j<=seg;j++){const a=a0+j/seg*TAU;pos.push(x+Math.cos(a)*rx,y+Math.sin(a)*ry,z);}}
  for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;idx.push(a,a+1,b,a+1,b+1,b);}
  if(caps){const c0=pos.length/3;pos.push(S[0][4]||0,S[0][1],S[0][0]);for(let j=0;j<seg;j++)idx.push(c0,j+1,j);
    const c1=pos.length/3,L=(n-1)*(seg+1);pos.push(S[n-1][4]||0,S[n-1][1],S[n-1][0]);for(let j=0;j<seg;j++)idx.push(c1,L+j,L+j+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;}
// --- miembro a lo largo de -Y: secciones [y, r, (rz)] (y decreciente)
function limbG(S,seg=10){const pts=S.map(s=>[s[0],s[1],s[2]===undefined?s[1]:s[2]]);const pos=[],idx=[],n=pts.length;
  for(let i=0;i<n;i++){const [y,rx,rz]=pts[i];for(let j=0;j<=seg;j++){const a=j/seg*TAU;pos.push(Math.sin(a)*rx,y,Math.cos(a)*rz);}}
  for(let i=0;i<n-1;i++)for(let j=0;j<seg;j++){const a=i*(seg+1)+j,b=a+seg+1;idx.push(a,b,a+1,a+1,b,b+1);}
  const c0=pos.length/3;pos.push(0,pts[0][0]+pts[0][1]*.6,0);for(let j=0;j<seg;j++)idx.push(c0,j,j+1);
  const c1=pos.length/3,L=(n-1)*(seg+1);pos.push(0,pts[n-1][0]-pts[n-1][1]*.6,0);for(let j=0;j<seg;j++)idx.push(c1,L+j+1,L+j);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();return g;}
// --- color por vértice: f(x,y,z) -> multiplicador (o [r,g,b])
function vcol(g,f){if(typeof f!=="function"){const c0=f;f=()=>c0;}const p=g.attributes.position,n=p.count,c=new Float32Array(n*3);for(let i=0;i<n;i++){const v=f(p.getX(i),p.getY(i),p.getZ(i));if(typeof v==='number'){c[i*3]=c[i*3+1]=c[i*3+2]=v;}else{c[i*3]=v[0];c[i*3+1]=v[1];c[i*3+2]=v[2];}}g.setAttribute('color',new THREE.BufferAttribute(c,3));return g;}
// une varias geometrías (con su transformación) en una sola malla
function combo(par,mat,items){const parts=items.map(([geo,x,y,z,rx,ry,rz])=>{let g0=geo.index?geo.toNonIndexed():geo;if(!g0.attributes.color)vcol(g0,1);g0.applyMatrix4(M4(x,y,z,rx||0,ry||0,rz||0));if(g0.attributes.uv)g0.deleteAttribute('uv');return g0;});const m=mesh(merge(parts),mat,0,0,0,par,0,0,0,false);return m;}
const vM=(hex,extra)=>eM(hex,Object.assign({vertexColors:true},extra||{}));
// lomo oscuro / vientre claro según la altura relativa a un eje
const counter=(yc,span,dk=.62,lt=1.3)=>(x,y,z)=>lerp(lt,dk,clamp((y-yc)/span*.5+.5,0,1));
function bend(g,f){const p=g.attributes.position;for(let i=0;i<p.count;i++){const v=f(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,v[0],v[1],v[2]);}g.computeVertexNormals();return g;}
// mechones de pelo (conos finos inclinados hacia atrás)
function furTufts(par,mat,n,cx,cy,cz,rx,ry,len,back=-.9,seed=1){for(let i=0;i<n;i++){const a=(i/n)*PI*1.2-PI*.1+Math.sin(i*seed*7.1)*.2;const x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,z=cz+Math.sin(i*3.7+seed)*.04;
  const m=mesh(Cone(len*.22,len,4),mat,x,y,z,par,back+Math.sin(i*2.3)*.2,0,(Math.cos(a))*-.9);m.castShadow=false;}}
function clawSet(par,mat,n,w,y,z,len,rx=1.2){for(let k=0;k<n;k++)mesh(Cone(len*.22,len,5),mat,(k-(n-1)/2)*w,y,z,par,rx,0,0,false);}
function eyeBall(par,x,y,z,r,irisHex,glow){const e=mesh(Sph(r,10,8),std('#0a0806',0,.15),x,y,z,par,0,0,0,false);mesh(Sph(r*.62,8,6),basic(irisHex),x+Math.sign(x)*r*.18,y,z+r*.62,par,0,0,0,false);mesh(Sph(r*.2,5,4),basic(0xffffff),x+Math.sign(x)*r*.05,y+r*.42,z+r*.86,par,0,0,0,false);
  if(glow){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:irisHex,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(x,y,z+r);s.scale.setScalar(r*5);par.add(s);}return e;}

// ====================== LOBO SOMBRÍO ======================
function mkLobo(){const g=grp(),fur=vM('#5a554e'),furM=eM('#4a453f'),dark=eM('#222024'),nose=std('#0c0b0c',0,.3),claw=std('#e6dccb',0,.45),tooth=std('#f2ecdc',0,.35);
  const body=grp();body.position.y=.78;g.add(body);
  // torso: grupa, cintura recogida, pecho profundo
  const torso=vcol(loftG([[-.6,.04,.12,.13],[-.5,.05,.18,.2],[-.32,.05,.21,.23],[-.1,.04,.18,.2],[.1,.0,.2,.26],[.3,-.02,.22,.3],[.45,.02,.2,.27],[.56,.08,.13,.17]],16),counter(.02,.28,.6,1.32));
  mesh(torso,fur,0,0,0,body);
  // cuello y gorguera
  const neck=vcol(loftG([[.48,.1,.16,.2],[.6,.17,.15,.17],[.72,.22,.12,.13]],12,false),counter(.17,.2,.62,1.25));mesh(neck,fur,0,0,0,body);
  for(let i=0;i<14;i++){const a=i/14*TAU;mesh(Cone(.05,.22,4),furM,Math.cos(a)*.17,.14+Math.sin(a)*.2,.52,body,-1.25,0,-Math.cos(a)*.6);}
  for(let i=0;i<9;i++)mesh(Cone(.045,.2,4),furM,Math.sin(i*1.7)*.04,.3-i*.005,.4-i*.11,body,-1.35,0,0);
  // cabeza
  const head=grp();head.position.set(0,.2,.76);body.add(head);
  mesh(vcol(loftG([[-.12,.03,.09,.1],[-.04,.05,.13,.13],[.05,.05,.13,.12],[.12,.02,.1,.09]],14),counter(.04,.12,.65,1.25)),fur,0,0,0,head);
  mesh(vcol(loftG([[.1,.0,.085,.075],[.2,-.02,.065,.058],[.3,-.035,.05,.045],[.36,-.04,.035,.03]],12),counter(-.02,.06,.7,1.35)),fur,0,0,0,head);
  mesh(Sph(.032,8,6),nose,0,-.03,.365,head).scale.set(1.2,.85,1);
  const jaw=grp();jaw.position.set(0,-.07,.1);head.add(jaw);mesh(loftG([[0,0,.07,.03],[.12,-.005,.05,.025],[.24,-.005,.035,.02]],10),furM,0,0,0,jaw);
  for(const s of[-1,1]){mesh(Cone(.012,.055,4),tooth,s*.03,.0,.21,jaw,0,0,0,false);mesh(Cone(.013,.06,4),tooth,s*.035,-.07,.28,head,PI,0,0,false);
    const ear=mesh(Cone(.055,.15,4),furM,s*.075,.15,-.04,head,-.25,0,-s*.25);ear.scale.set(1,1,.45);mesh(Cone(.035,.1,4),dark,s*.075,.145,-.03,head,-.25,0,-s*.25).scale.set(1,1,.3);
    eyeBall(head,s*.072,.07,.115,.022,0xffa020,true);mesh(Box(.06,.018,.04),furM,s*.07,.1,.115,head,0,0,s*.25);
    for(let k=0;k<4;k++)mesh(Cone(.03,.12,4),furM,s*(.11+k*.005),.0-k*.03,-.02-k*.02,head,-1.3,0,-s*.9);}
  // cola espesa
  const tail=grp();tail.position.set(0,.1,-.56);tail.rotation.x=.6;body.add(tail);
  mesh(vcol(loftG([[0,0,.05,.05],[-.12,0,.08,.08],[-.32,-.01,.1,.1],[-.52,-.02,.075,.075],[-.66,-.02,.02,.02]],10),(x,y,z)=>z<-.5?1.5:counter(0,.1,.6,1.1)(x,y,z)),fur,0,0,0,tail);
  // patas: delanteras rectas, traseras con corvejón
  const legs=[];
  const front=s=>{const l=grp();l.position.set(s*.14,-.05,.38);body.add(l);
    mesh(vcol(limbG([[.05,.1,.11],[-.12,.085,.1],[-.3,.05,.06]],10),counter(-.1,.2,.75,1.15)),fur,0,0,.02,l);
    mesh(taperG([[0,-.25,.02],[0,-.45,.03],[0,-.67,.04]],.05,.034,8,7),furM,0,0,0,l);mesh(Sph(.05,8,6),dark,0,-.69,.05,l).scale.set(1,.55,1.3);clawSet(l,claw,4,.022,-.71,.11,.04,1.4);return l;};
  const hind=s=>{const l=grp();l.position.set(s*.14,-.03,-.4);body.add(l);
    mesh(vcol(limbG([[.08,.13,.14],[-.1,.12,.12],[-.28,.065,.07]],10),counter(-.05,.2,.7,1.15)),fur,0,0,.05,l);
    mesh(taperG([[0,-.22,.04],[0,-.36,-.06],[0,-.46,-.13],[0,-.58,-.1],[0,-.68,-.08]],.055,.034,10,7),furM,0,0,0,l);mesh(Sph(.05,8,6),dark,0,-.69,-.05,l).scale.set(1,.55,1.3);clawSet(l,claw,4,.022,-.71,.01,.04,1.4);return l;};
  legs.push(front(-1),front(1),hind(-1),hind(1));
  return {g,body,head,jaw,tail,legs,mats:[fur],hc:.8,hb:1.7,r:.7};}

// --- tubo que se afina (cuernos, colas, tentáculos, costillas, garras)
function taperG(pts,r0,r1=0,seg=10,rad=7){const cv=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])));const g=new THREE.TubeGeometry(cv,seg,1,rad,false);const p=g.attributes.position,c=new THREE.Vector3(),v=new THREE.Vector3();
  for(let i=0;i<=seg;i++){const t=i/seg;cv.getPointAt(t,c);const r=lerp(r0,r1,t);for(let j=0;j<=rad;j++){const k=i*(rad+1)+j;v.fromBufferAttribute(p,k).sub(c).multiplyScalar(r).add(c);p.setXYZ(k,v.x,v.y,v.z);}}
  g.computeVertexNormals();return g;}
// --- cuerpo vertical (eje Y): secciones [y, atrás, ancho, fondo]
function vloft(S,seg=14,caps=true){const g=loftG(S.map(s=>[s[0],s[1]||0,s[2],s[3]]),seg,caps);g.rotateX(-PI/2);g.computeVertexNormals();return g;}
// cabeza de lobo reutilizable (k = escala)
function wolfHead(head,k,fur,furM,dark,tooth,iris,snarl){const nose=std('#0c0b0c',0,.3),S=a=>a.map(s=>s.map((v,i)=>i?v*k:v*k));
  mesh(vcol(loftG(S([[-.12,.03,.09,.1],[-.04,.05,.13,.13],[.05,.05,.13,.12],[.12,.02,.1,.09]]),14),counter(.04*k,.12*k,.65,1.25)),fur,0,0,0,head);
  mesh(vcol(loftG(S([[.1,.0,.085,.075],[.2,-.02,.065,.058],[.3,-.035,.05,.045],[.36,-.04,.035,.03]]),12),counter(-.02*k,.06*k,.7,1.35)),fur,0,0,0,head);
  mesh(Sph(.032*k,8,6),nose,0,-.03*k,.365*k,head).scale.set(1.2,.85,1);
  const jaw=grp();jaw.position.set(0,-.07*k,.1*k);head.add(jaw);mesh(loftG(S([[0,0,.07,.03],[.12,-.005,.05,.025],[.24,-.005,.035,.02]]),10),furM,0,0,0,jaw);
  if(snarl){mesh(loftG(S([[.02,.02,.06,.02],[.2,.02,.035,.015]]),8),std('#5a1a1a',0,.6),0,0,0,jaw);}
  for(const s of[-1,1]){for(let t=0;t<(snarl?3:1);t++){mesh(Cone(.012*k,.055*k,4),tooth,s*(.03-t*.006)*k,0,(.21-t*.05)*k,jaw,0,0,0,false);mesh(Cone(.013*k,.06*k,4),tooth,s*(.035-t*.006)*k,-.07*k,(.28-t*.05)*k,head,PI,0,0,false);}
    const ear=mesh(Cone(.055*k,.15*k,4),furM,s*.075*k,.15*k,-.04*k,head,-.25,0,-s*.25);ear.scale.set(1,1,.45);mesh(Cone(.035*k,.1*k,4),dark,s*.075*k,.145*k,-.03*k,head,-.25,0,-s*.25).scale.set(1,1,.3);
    eyeBall(head,s*.072*k,.07*k,.115*k,.022*k,iris,true);mesh(Box(.06*k,.018*k,.04*k),furM,s*.07*k,.1*k,.115*k,head,0,0,s*.25);
    for(let q=0;q<4;q++)mesh(Cone(.03*k,.12*k,4),furM,s*(.11+q*.005)*k,(0-q*.03)*k,(-.02-q*.02)*k,head,-1.3,0,-s*.9);}
  return jaw;}

// ====================== HOMBRE LOBO ======================
function mkLobisome(){const g=grp(),fur=vM('#4e4238'),furM=eM('#3e342c'),dk=eM('#1e1a18'),skin=vM('#5a463c'),claw=std('#e8e0cc',0,.4),tooth=std('#f2ecdc',0,.35),lea=eM('#3a2618'),iron=std('#6a6a70',.75,.35);
  const hips=grp();hips.position.y=1.25;g.add(hips);
  mesh(vcol(vloft([[-.15,0,.24,.17],[0,0,.27,.19],[.15,.02,.25,.18]],12),counter(0,.3,.8,1.1)),fur,0,0,0,hips);
  // taparrabos de cuero desgarrado y cinturón con hebilla
  mesh(Cyl(.28,.29,.08,14),lea,0,.1,0,hips);mesh(Box(.1,.08,.03),iron,0,.1,.2,hips);
  for(let i=0;i<5;i++){const a=(i/4-.5)*1.4;mesh(Box(.12,.32-i%2*.08,.02),lea,Math.sin(a)*.27,-.08,Math.cos(a)*.2,hips,.1,a,0);}
  const torso=grp();torso.position.y=.15;torso.rotation.x=.35;hips.add(torso);
  mesh(vcol(vloft([[0,0,.24,.18],[.2,.02,.3,.22],[.42,.05,.42,.28],[.62,.08,.48,.27],[.76,.13,.32,.2],[.84,.16,.18,.14]],16),(x,y,z)=>z>.1?1.15+(y>.2&&y<.55?Math.abs(Math.sin(x*14))*.0:0):.7),fur,0,0,0,torso);
  // pecho con músculos marcados
  for(const s of[-1,1]){mesh(Sph(.17,10,8),skin,s*.14,.52,.17,torso).scale.set(1.1,.7,.55);}
  for(let k=0;k<3;k++)for(const s of[-1,1])mesh(Sph(.06,8,6),skin,s*.06,.36-k*.1,.17,torso).scale.set(1,.65,.35);
  // melena y lomo erizado
  for(let i=0;i<18;i++){const a=(i/17-.5)*2.6;mesh(Cone(.07,.34,4),furM,Math.sin(a)*.3,.78+Math.cos(a)*.08,-.1-Math.cos(a)*.12,torso,-1.0+Math.cos(a)*.3,0,-Math.sin(a)*.8);}
  for(let i=0;i<7;i++)mesh(Cone(.06,.3,4),dk,Math.sin(i*2.1)*.05,.75-i*.11,-.3+i*.012,torso,-1.4,0,0);
  const head=grp();head.position.set(0,.98,.2);head.rotation.x=-.3;torso.add(head);
  const jaw=wolfHead(head,1.65,fur,furM,dk,tooth,0xffb020,true);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.52,.66,0);torso.add(a);
    mesh(Sph(.2,10,8),fur,0,0,0,a).scale.set(1.1,1,1);mesh(vcol(limbG([[.02,.16,.15],[-.15,.165,.15],[-.42,.11,.11],[-.62,.1,.1]],10),counter(-.3,.4,.75,1.1)),fur,0,0,0,a);
    for(let k=0;k<5;k++)mesh(Cone(.05,.2,4),furM,s*.12,-.1-k*.1,-.05,a,-.5,0,s*1.1);
    const f=grp();f.position.y=-.62;a.add(f);mesh(vcol(limbG([[0,.1],[-.14,.12,.115],[-.42,.08],[-.53,.07]],10),counter(-.3,.3,.85,1.1)),skin,0,0,0,f);
    for(let k=0;k<4;k++)mesh(Cone(.045,.2,4),furM,s*.08,-.08-k*.1,-.06,f,-.5,0,s*1.2);
    mesh(Sph(.1,8,6),dk,0,-.6,0,f).scale.set(1,.9,1.1);
    for(let k=0;k<4;k++){const x=(k-1.5)*.05;mesh(limbG([[0,.025],[-.1,.02]],6),dk,x,-.64,.05,f,.3,0,0);mesh(taperG([[0,0,0],[0,-.08,.04],[0,-.15,.11]],.02,.002,6,5),claw,x,-.74,.08,f);}
    mesh(taperG([[0,0,0],[0,-.06,.04],[0,-.1,.1]],.02,.002,6,5),claw,-s*.08,-.66,.06,f);return {a,f};};
  const RA=arm(-1),LA=arm(1);
  // brazalete de hierro roto en un brazo (pasado humano)
  mesh(Cyl(.105,.105,.08,12),iron,0,-.22,0,LA.f);mesh(Box(.02,.12,.05),iron,.12,-.3,0,LA.f,0,0,.4);
  const leg=s=>{const l=grp();l.position.set(s*.2,-.05,0);hips.add(l);
    mesh(vcol(limbG([[.05,.17,.18],[-.2,.16,.17],[-.45,.11],[-.62,.09]],10),counter(-.2,.4,.75,1.1)),fur,0,0,0,l);
    const k=grp();k.position.y=-.6;k.rotation.x=.75;l.add(k);mesh(limbG([[.0,.09],[-.15,.085],[-.5,.06]],9),fur,0,0,0,k);
    for(let q=0;q<4;q++)mesh(Cone(.04,.16,4),furM,0,-.05-q*.1,-.07,k,-.4,0,0);
    const ft=grp();ft.position.y=-.52;ft.rotation.x=-.75;k.add(ft);mesh(loftG([[-.06,0,.07,.05],[.08,-.02,.08,.045],[.18,-.03,.06,.03]],10),dk,0,-.02,0,ft);clawSet(ft,claw,3,.045,-.04,.24,.08,1.45);return l;};
  const tail=grp();tail.position.set(0,0,-.2);tail.rotation.x=.9;hips.add(tail);
  mesh(vcol(loftG([[0,0,.06,.06],[-.15,0,.1,.1],[-.4,0,.12,.12],[-.65,0,.08,.08],[-.82,0,.02,.02]],10),counter(0,.12,.6,1.1)),fur,0,0,0,tail);
  return {g,hips,torso,head,jaw,RA,LA,LL:leg(1),RL:leg(-1),tail,mats:[fur,skin,dk],hc:1.45,hb:3,r:.75};}

// ====================== DRAGONES ======================
function mkWing(s,mat,bone){const w=grp();
  // brazo del ala y dedos que sostienen la membrana
  const wrist=[1.55*s,.12,.35],tips=[[3.5*s,.2,.15],[3.15*s,.05,-.85],[2.45*s,0,-1.5],[1.55*s,0,-1.75]];
  mesh(taperG([[0,0,0],[.7*s,.12,.35],wrist],.14,.08,8,6),bone,0,0,0,w);
  tips.forEach((t,i)=>mesh(taperG([wrist,[(wrist[0]+t[0])/2,(wrist[1]+t[1])/2+.06,(wrist[2]+t[2])/2],t],.06,.015,8,5),bone,0,0,0,w));
  mesh(Cone(.06,.25,5),std('#e8dcc0',0,.4),wrist[0]+.05*s,wrist[1]+.15,wrist[2]+.1,w,-.6,0,-s*.3);
  const sh=new THREE.Shape();const P=[[0,0],[wrist[0]*s,-wrist[2]],...tips.map(t=>[t[0]*s,-t[2]]),[.15,-1.05],[0,-.6]];
  sh.moveTo(0,0);sh.lineTo(P[1][0],P[1][1]);sh.lineTo(P[2][0],P[2][1]);
  for(let i=2;i<P.length-1;i++){const a=P[i],b=P[i+1],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=-(b[1]-a[1]),dy=(b[0]-a[0]),L=Math.hypot(dx,dy)||1;sh.quadraticCurveTo(mx+dx/L*.35*(i===2?-1:1)*-1,my+dy/L*.35*-1,b[0],b[1]);}
  sh.lineTo(0,0);
  const geo=new THREE.ShapeGeometry(sh,8);geo.rotateX(PI/2);if(s<0)geo.scale(-1,1,1);
  vcol(geo,(x,y,z)=>{const d=Math.min(...tips.map(t=>{const vx=t[0]-wrist[0],vz=t[2]-wrist[2],px=x-wrist[0],pz=z-wrist[2],tt=clamp((px*vx+pz*vz)/(vx*vx+vz*vz),0,1);return Math.hypot(px-vx*tt,pz-vz*tt);}));return .62+Math.min(.55,d*.55);});
  const mm=mat.clone();mm.vertexColors=true;mesh(geo,mm,0,0,0,w,0,0,0,true);
  return w;}
function mkDragon(){const g=grp(),sc=vM('#7a2a1a',{flatShading:false}),dk=eM('#3a1410'),horn=std('#e8dcc0',0,.45),hornD=std('#5a4a3a',0,.5),wingM=std('#6a1e14',0,.8,{side:THREE.DoubleSide}),tooth=std('#f4eee0',0,.3);
  const belly=(yc,span)=>(x,y,z)=>{const b=clamp((yc-y)/span,0,1);const band=b>.35?(Math.abs(Math.sin(z*7.5))<.18?.62:1):1;return lerp(.62,1.5,b)*band;};
  const body=grp();body.position.y=2.1;g.add(body);
  mesh(vcol(loftG([[-1.75,.05,.42,.45],[-1.3,.05,.72,.7],[-.6,.05,.95,.88],[.2,.0,1.0,.92],[.9,.12,.86,.82],[1.45,.35,.58,.6],[1.75,.5,.4,.42]],18),belly(-.1,.9)),sc,0,0,0,body);
  for(let i=0;i<11;i++){const z=1.5-i*.33,h=.9-Math.abs(z)*.12;mesh(Cone(.13,.45-Math.abs(i-4)*.025,4),hornD,0,h+.05,z,body,-.45,0,0).scale.set(.45,1,1.3);}
  for(const s of[-1,1])for(let i=0;i<6;i++)mesh(Sph(.14,6,5),dk,s*.92,.2+Math.sin(i)*.1,.9-i*.4,body).scale.set(.4,.8,1);
  // cuello
  const neck=grp();neck.position.set(0,.45,1.55);neck.rotation.x=.75;body.add(neck);
  mesh(vcol(vloft([[-.1,0,.52,.55],[.5,0,.44,.46],[1.1,0,.36,.38],[1.75,0,.3,.33]],14),(x,y,z)=>{const b=clamp(z/.4,0,1);return lerp(.68,1.45,b)*(b>.5&&Math.abs(Math.sin(y*8))<.2?.65:1);}),sc,0,0,0,neck);
  for(let i=0;i<5;i++)mesh(Cone(.1,.38,4),hornD,0,.2+i*.36,-.4+i*.02,neck,-1.1,0,0).scale.set(.45,1,1.3);
  // cabeza
  const head=grp();head.position.set(0,1.7,0);head.rotation.x=-.75;neck.add(head);
  mesh(vcol(loftG([[-.35,.02,.3,.27],[-.05,.07,.36,.3],[.3,.03,.3,.25],[.65,-.04,.22,.18],[.95,-.07,.16,.13],[1.1,-.08,.1,.08]],16),belly(-.05,.3)),sc,0,0,0,head);
  for(const s of[-1,1]){mesh(Box(.16,.07,.4),dk,s*.2,.24,.28,head,-.12,s*.2,0);
    mesh(taperG([[0,0,0],[0,.12,-.4],[0,.05,-.85],[0,-.15,-1.1]],.11,.015,10,7),horn,s*.22,.25,-.15,head,0,s*.25,0);
    mesh(taperG([[0,0,0],[s*.1,0,-.3],[s*.12,-.08,-.55]],.06,.01,6,5),horn,s*.32,.02,-.1,head);
    eyeBall(head,s*.27,.13,.35,.065,0xffd030,true);
    for(let k=0;k<5;k++)mesh(Cone(.03,.13,4),tooth,s*(.15-k*.012),-.1,.42+k*.15,head,PI,0,0,false);
    mesh(Sph(.035,6,5),std('#140808',0,.4),s*.08,.0,1.1,head,0,0,0,false);
    for(let k=0;k<4;k++)mesh(Cone(.05,.2,4),hornD,s*(.3+k*.02),-.08-k*.04,.05-k*.12,head,0,0,-s*1.3);}
  const jaw=grp();jaw.position.set(0,-.18,.2);head.add(jaw);
  mesh(vcol(loftG([[-.1,0,.26,.08],[.3,-.02,.22,.07],[.65,-.03,.15,.06],[.85,-.03,.1,.05]],12),belly(.0,.1)),sc,0,0,0,jaw);
  mesh(loftG([[0,.05,.18,.03],[.6,.04,.11,.02]],10),std('#6a1414',0,.5),0,0,0,jaw);
  for(const s of[-1,1])for(let k=0;k<5;k++)mesh(Cone(.025,.1,4),tooth,s*(.15-k*.015),.08,.15+k*.15,jaw,0,0,0,false);
  const mouth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff7020,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mouth.position.set(0,-.15,1.2);mouth.scale.set(1.4,1.4,1);head.add(mouth);
  const wingL=mkWing(1,wingM,dk),wingR=mkWing(-1,wingM,dk);wingL.position.set(.6,.7,.4);wingR.position.set(-.6,.7,.4);body.add(wingL);body.add(wingR);
  // cola
  const tail=grp();tail.position.set(0,-.1,-1.6);tail.rotation.x=.15;body.add(tail);
  mesh(vcol(taperG([[0,.1,0],[0,0,-1],[0,-.15,-2],[0,-.1,-3.1]],.5,.08,14,10),(x,y,z)=>y<-.1+z*.03-.15?1.35:.72),sc,0,0,0,tail);
  for(let i=0;i<7;i++)mesh(Cone(.1-i*.008,.38-i*.03,4),hornD,0,.48-i*.06,-.2-i*.42,tail,-.5,0,0).scale.set(.45,1,1.3);
  const tip=grp();tip.position.z=-3.1;tail.add(tip);mesh(Cone(.38,.7,4),dk,0,0,-.25,tip,-PI/2,0,0).scale.set(1.6,1,.3);
  const legs=[];for(const [x,z] of[[.78,.9],[-.78,.9],[.78,-.9],[-.78,-.9]]){const l=grp();l.position.set(x,-.45,z);body.add(l);const s=Math.sign(x),bk=z<0;
    mesh(vcol(limbG([[.2,.36,.4],[-.15,.33,.36],[-.55,.22],[-.8,.18]],10),counter(-.3,.6,.7,1.15)),sc,0,0,bk?-.1:0,l);
    mesh(limbG([[-.75,.18],[-1.05,.16],[-1.3,.15]],9),sc,0,0,bk?-.12:.05,l);
    mesh(loftG([[-.15,0,.2,.12],[.15,-.02,.22,.1],[.35,-.04,.15,.07]],10),dk,0,-1.4,.05,l);
    for(let k=-1;k<=1;k++)mesh(taperG([[0,0,0],[0,-.02,.12],[0,-.12,.22]],.05,.005,6,5),horn,k*.13,-1.42,.38,l);
    mesh(taperG([[0,0,0],[0,-.05,-.12],[0,-.12,-.18]],.04,.005,6,5),horn,0,-1.42,-.15,l);legs.push(l);}
  return {g,body,neck,head,jaw,mouth,wingL,wingR,tail,legs,mats:[sc,dk],hc:2.2,hb:4.4,r:1.9};}
function magmaDragon(k){const R=mkDragon();R.g.traverse(o=>{if(o.isMesh&&o.material&&o.material.isMeshStandardMaterial&&!o.material.transparent){o.material=o.material.clone();const c=o.material.color;if(c.r>.6&&c.g>.6)c.set('#2a2424');else c.setRGB(.035+c.r*.06,.025+c.g*.03,.022+c.b*.02);}});
  const glow=new THREE.MeshBasicMaterial({color:0xff7a20}),glow2=new THREE.MeshBasicMaterial({color:0xffb040});
  // grietas de magma entre las escamas
  for(let i=0;i<26;i++){const z=1.4-i*.12,a=(i%2?1:-1)*(.5+R1()*.5);mesh(taperG([[0,0,0],[.12,.05,-.15],[.05,.1,-.32]],.035,.01,4,4),i%3?glow:glow2,Math.cos(a)*.88,Math.sin(a)*.6+.1,z,R.body,0,a,0,false);}
  for(let i=0;i<6;i++)mesh(taperG([[0,0,0],[.05,0,-.3],[0,0,-.6]],.04,.01,4,4),glow,(i%2?.3:-.3),.25,-.3-i*.45,R.tail,0,0,0,false);
  for(let i=0;i<4;i++)mesh(taperG([[0,0,0],[0,.25,.05],[0,.5,0]],.04,.01,4,4),glow,(i%2?.25:-.25),.2+i*.35,.3,R.neck,0,0,0,false);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff4010,transparent:true,opacity:.14,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(3.5,2,1);R.body.add(gl);
  if(k&&k!==1){R.g.scale.setScalar(k);R.hc*=k;R.hb*=k;R.r*=k;}return R;}

// ====================== CABEZA HUMANOIDE ======================
function faceHead(head,o){const k=o.k||1,skin=o.skin;
  mesh(vcol(vloft([[-.13*k,.0,.11*k,.12*k],[-.06*k,-.01*k,.125*k,.13*k],[.04*k,.0,.13*k,.135*k],[.12*k,.015*k,.11*k,.115*k],[.17*k,.02*k,.06*k,.07*k]],14),(x,y,z)=>z>.08*k?1.05:.9),skin,0,0,0,head);
  // mandíbula y mentón
  mesh(vloft([[-.16*k,-.02*k,.075*k,.08*k],[-.1*k,-.01*k,.1*k,.1*k]],12),skin,0,0,.015*k,head);
  // nariz, cejas, orejas, labios
  mesh(loftG([[.0,0,.018*k,.02*k],[.05*k,-.02*k,.022*k,.022*k],[.07*k,-.035*k,.015*k,.012*k]],8),skin,0,-.0*k,.115*k,head,-.4,0,0);
  for(const s of[-1,1]){mesh(Box(.07*k,.018*k,.03*k),o.brow||skin,s*.05*k,.045*k,.11*k,head,0,0,-s*(o.angry?.3:.1));
    const ear=mesh(Sph(.03*k,8,6),skin,s*.125*k,.0,-.01*k,head);ear.scale.set(.4,1.2,.8);if(o.pointy)mesh(Cone(.025*k,.12*k,5),skin,s*.14*k,.07*k,-.03*k,head,-.3,0,-s*.8);
    eyeBall(head,s*.045*k,.02*k,.1*k,.02*k,o.iris||0x6a4a2a,!!o.glow);
    mesh(Sph(.03*k,8,6),o.shade||skin,s*.045*k,.012*k,.095*k,head).scale.set(1.2,.5,.6);}
  mesh(Box(.06*k,.012*k,.02*k),o.lip||std('#7a4a4a',0,.6),0,-.075*k,.12*k,head);
  if(o.fangs)for(const s of[-1,1])mesh(Cone(.007*k,.035*k,4),std('#ffffff',0,.3),s*.018*k,-.09*k,.125*k,head,PI,0,0,false);}

// ====================== VAMPIRO ======================
function mkVampiro(){const g=grp(),skin=std('#d6ccd2',0,.55),suit=vM('#1a141e'),vest=vM('#5a0a14'),hair=std('#0a0808',0,.35),capeO=std('#0a0608',0,.75,{side:THREE.DoubleSide}),capeI=std('#6a0814',.1,.5,{side:THREE.DoubleSide}),gold=std('#c8a040',.8,.28),lace=eM('#e8e0d8'),boot=std('#0e0a0c',.2,.35);
  const hips=grp();hips.position.y=1.02;g.add(hips);mesh(vcol(vloft([[-.12,0,.19,.12],[.05,0,.2,.13],[.15,0,.18,.12]],12),counter(0,.3,.8,1)),suit,0,0,0,hips);
  // faldones del jubón
  for(const s of[-1,1])mesh(Box(.2,.38,.02),suit,s*.1,-.18,-.13,hips,.15,0,s*.08);
  const torso=grp();torso.position.y=.1;hips.add(torso);
  mesh(vcol(vloft([[0,0,.18,.12],[.2,0,.2,.13],[.42,0,.24,.14],[.56,.0,.25,.13],[.64,.0,.14,.1]],14),counter(.3,.6,.8,1.05)),suit,0,0,0,torso);
  mesh(vcol(vloft([[.02,-.01,.13,.11],[.4,-.01,.17,.12]],10,false),counter(.2,.5,.8,1.1)),vest,0,0,.025,torso);
  for(let k=0;k<5;k++)mesh(Sph(.013,6,4),gold,0,.08+k*.07,.15,torso,0,0,0,false);
  for(let k=0;k<6;k++)for(const s of[-1,1])mesh(Box(.07,.008,.008),gold,s*.07,.06+k*.06,.145,torso,0,0,s*.2,false);
  mesh(Cone(.07,.12,8),lace,0,.52,.13,torso,PI,0,0);mesh(new THREE.OctahedronGeometry(.035,0),basic(0xb00018),0,.58,.155,torso,0,0,0,false);mesh(new THREE.TorusGeometry(.04,.01,6,12),gold,0,.58,.15,torso);
  for(const s of[-1,1])mesh(Sph(.08,8,6),suit,s*.24,.56,0,torso).scale.set(1.2,.6,1);
  const head=grp();head.position.y=.82;torso.add(head);mesh(Cyl(.05,.06,.12,8),skin,0,-.15,0,head);
  faceHead(head,{skin,k:1.05,pointy:true,iris:0xff1020,glow:true,fangs:true,angry:true,brow:hair,lip:std('#4a0a14',0,.4),shade:std('#8a7a88',0,.6)});
  mesh(new THREE.SphereGeometry(.142,14,8,0,TAU,0,PI*.42),hair,0,.03,-.015,head);mesh(Cone(.035,.1,4),hair,0,.12,.11,head,2.3,0,0);mesh(Box(.24,.12,.05),hair,0,.02,-.12,head);
  // cuello alto de la capa (estilo noble medieval)
  mesh(new THREE.CylinderGeometry(.26,.15,.3,16,1,true,PI*.3,PI*1.4),capeI,0,.74,-.03,torso,-.2,0,0,false);mesh(new THREE.CylinderGeometry(.265,.155,.305,16,1,true,PI*.3,PI*1.4),capeO,0,.74,-.035,torso,-.2,0,0,false);
  const cg=new THREE.PlaneGeometry(1.05,1.75,6,8);cg.translate(0,-.875,0);bend(cg,(x,y,z)=>[x,y,-Math.abs(x)*.25-Math.sin(x*9+y*2)*.03+Math.cos(x*2)*-.05]);const cape=grp();cape.position.set(0,.64,-.15);torso.add(cape);
  mesh(cg,capeO,0,0,-.006,cape,0,0,0,false);mesh(cg.clone(),capeI,0,0,.006,cape,0,0,0,false);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.27,.58,0);torso.add(a);mesh(vcol(limbG([[0,.07],[-.3,.06],[-.55,.055]],10),counter(-.2,.4,.8,1)),suit,0,0,0,a);
    mesh(Cone(.09,.12,10),lace,0,-.6,0,a,PI,0,0);mesh(loftG([[-.04,0,.035,.02],[.04,0,.04,.022]],8),skin,0,-.68,0,a,PI/2,0,0);
    for(let k=0;k<4;k++)mesh(taperG([[0,0,0],[0,-.06,.01],[0,-.12,.03]],.008,.003,4,4),skin,(k-1.5)*.017,-.72,.0,a);
    mesh(new THREE.TorusGeometry(.012,.004,4,8),gold,(s>0?.02:-.02),-.74,.0,a,PI/2,0,0);return a;};
  const RA=arm(-1),LA=arm(1);
  const leg=s=>{const l=grp();l.position.set(s*.1,-.1,0);hips.add(l);mesh(vcol(limbG([[0,.08],[-.4,.065],[-.5,.055]],10),counter(-.3,.4,.8,1)),suit,0,0,0,l);
    mesh(vcol(limbG([[-.45,.065],[-.86,.055]],10),counter(-.7,.3,.7,1.2)),boot,0,0,0,l);mesh(loftG([[-.05,0,.05,.04],[.1,-.01,.045,.03],[.16,-.02,.025,.02]],8),boot,0,-.88,0,l);return l;};
  return {g,hips,torso,head,cape,RA,LA,LL:leg(1),RL:leg(-1),mats:[suit,skin],hc:1.1,hb:2.1,r:.5};}

// ====================== ESQUELETO ======================
function boneG(len,r,knob){return limbG([[0,r*knob],[-r*1.5,r*knob*.9],[-r*3,r],[-len*.5,r*.85],[-len+r*3,r],[-len+r*1.5,r*knob*.9],[-len,r*knob]],8);}
function skull(head,bone,k,eyeHex){const dk=basic(0x0a0806);
  mesh(vcol(Sph(.15*k,16,12),(x,y,z)=>y<0?.85:1.05),bone,0,.03*k,-.01*k,head).scale.set(.92,1,1.1);
  mesh(vloft([[-.13*k,-.02*k,.075*k,.06*k],[-.05*k,-.03*k,.105*k,.09*k],[.0,-.02*k,.11*k,.1*k]],12),bone,0,0,.05*k,head);
  for(const s of[-1,1]){mesh(Sph(.042*k,8,6),dk,s*.05*k,.0,.115*k,head,0,0,0,false);if(eyeHex)eyeBall(head,s*.05*k,.0,.105*k,.014*k,eyeHex,true);mesh(Box(.035*k,.07*k,.05*k),bone,s*.1*k,-.05*k,.07*k,head,0,0,s*.2);}
  mesh(Cone(.02*k,.05*k,3),dk,0,-.045*k,.15*k,head,PI,0,0,false);
  const jw=grp();jw.position.set(0,-.08*k,.02*k);head.add(jw);mesh(loftG([[-.06*k,0,.08*k,.02*k],[.06*k,-.02*k,.075*k,.025*k],[.11*k,-.03*k,.04*k,.025*k]],10),bone,0,0,0,jw);
  for(let i=0;i<8;i++){const a=(i/7-.5)*1.6;mesh(Box(.014*k,.022*k,.012*k),bone,Math.sin(a)*.07*k,.02*k,.05*k+Math.cos(a)*.06*k,jw,0,0,0,false);mesh(Box(.014*k,.022*k,.012*k),bone,Math.sin(a)*.07*k,-.065*k,.05*k+Math.cos(a)*.065*k,head,0,0,0,false);}
  return jw;}
function ribCage(par,bone,y0,w,h){mesh(limbG([[y0+h+.05,.035],[y0-.1,.03]],6),bone,0,0,-.05,par);
  for(let i=0;i<6;i++){const y=y0+h-i*h/6,r=w*(1-Math.abs(i-2)*.08);for(const s of[-1,1])mesh(taperG([[0,0,-.06],[s*r*.95,-.02,-.02],[s*r*.85,-.05,.1],[s*r*.25,-.08,.16]],.016,.01,10,5),bone,0,y,0,par);}
  mesh(Box(.04,h*.7,.03),bone,0,y0+h*.6,.16,par);}
function mkEsq(){const g=grp(),bone=vM('#d8d0b8'),cloth=eM('#3a3036',{side:THREE.DoubleSide}),lea=eM('#3a2a20'),rust=std('#6a5040',.6,.6);
  const hips=grp();hips.position.y=.95;g.add(hips);
  // pelvis y columna
  mesh(vcol(loftG([[-.08,0,.15,.07],[.06,-.02,.14,.08]],10),.9),bone,0,0,0,hips);for(const s of[-1,1])mesh(Sph(.06,8,6),bone,s*.11,.0,0,hips).scale.set(1.1,1.2,.8);
  for(let i=0;i<5;i++)mesh(Cyl(.03,.03,.04,6),bone,0,.08+i*.05,-.03,hips);
  ribCage(hips,bone,.32,.15,.3);
  mesh(taperG([[-.22,.66,0],[-.1,.63,.02],[.1,.63,.02],[.22,.66,0]],.022,.022,8,5),bone,0,0,0,hips);
  for(const s of[-1,1])mesh(Sph(.055,8,6),bone,s*.22,.64,0,hips);
  mesh(Cyl(.025,.03,.12,6),bone,0,.72,-.01,hips);
  // harapos y cinturón oxidado
  const rag=new THREE.PlaneGeometry(.34,.34,4,4);bend(rag,(x,y,z)=>[x,y-(Math.sin(x*30)>.3?.05:0),Math.sin(x*12)*.02]);mesh(rag,cloth,0,-.15,.1,hips,0,0,0,false);mesh(rag.clone(),cloth,0,-.15,-.09,hips,0,0,0,false);
  mesh(Cyl(.17,.17,.04,12),lea,0,.04,0,hips);mesh(Box(.05,.05,.02),rust,0,.04,.17,hips);
  const head=grp();head.position.y=.8;hips.add(head);skull(head,bone,1.05,0xc070ff);
  mesh(new THREE.SphereGeometry(.17,14,8,0,TAU,0,PI*.42),rust,0,.05,-.01,head).scale.set(1,1,1.1);mesh(Cyl(.24,.24,.015,16),rust,0,.1,-.01,head);mesh(Box(.02,.04,.33),rust,0,.21,-.01,head);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.24,.6,0);hips.add(a);mesh(boneG(.32,.022,1.8),bone,0,0,0,a);
    const fr=mesh(boneG(.3,.018,1.6),bone,s*.012,-.32,0,a);mesh(boneG(.3,.014,1.5),bone,-s*.012,-.32,0,a);
    const w=grp();w.position.y=-.62;a.add(w);mesh(Box(.06,.04,.05),bone,0,0,0,w);for(let k=0;k<4;k++)mesh(taperG([[0,0,0],[0,-.05,.01],[0,-.09,.03]],.007,.005,4,4),bone,(k-1.5)*.015,-.02,.0,w);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const bg=new THREE.TorusGeometry(.45,.016,4,14,PI*.8);bg.rotateZ(PI*1.1);bg.rotateY(PI/2);bg.translate(0,.45,0);mesh(bg,eM('#3a2a20'),0,0,0,LA.w);
  const leg=s=>{const l=grp();l.position.set(s*.1,-.04,0);hips.add(l);mesh(boneG(.45,.028,1.8),bone,0,0,0,l);mesh(Sph(.035,8,6),bone,0,-.46,.02,l);mesh(boneG(.43,.023,1.7),bone,0,-.47,0,l);
    mesh(loftG([[-.04,0,.04,.02],[.12,-.01,.04,.015]],8),bone,0,-.92,0,l);for(let k=0;k<3;k++)mesh(Box(.012,.012,.05),bone,(k-1)*.025,-.93,.14,l);return l;};
  return {g,hips,head,RA,LA,LL:leg(1),RL:leg(-1),mats:[bone],hc:1.15,hb:2.25,r:.45};}

// ====================== ZOMBI ======================
function mkZombie(){const g=grp(),r=Math.random,skin=vM(['#7a8a68','#8a8a72','#6a7a62'][(r()*3)|0]),cl=vM(['#4a3a32','#3a4250','#5a4a2a'][(r()*3)|0]),dk=eM('#2a2420'),pants=vM('#3a3028'),bl=std('#3a0808',0,.4),bone=std('#d8d0b8',0,.6);
  const rot=(x,y,z)=>.75+.35*Math.abs(Math.sin(x*23+y*17)*Math.cos(z*19+y*7));
  const hips=grp();hips.position.y=.92;g.add(hips);mesh(vcol(vloft([[-.1,0,.18,.12],[.1,0,.19,.12]],10),rot),pants,0,0,0,hips);
  const torso=grp();torso.position.y=.1;torso.rotation.set(.28,0,.08);hips.add(torso);
  mesh(vcol(vloft([[0,0,.18,.12],[.25,0,.21,.13],[.5,0,.24,.13],[.6,0,.14,.1]],12),rot),skin,0,0,0,torso);
  // túnica rasgada que deja ver costillas
  const tun=vloft([[-.05,0,.2,.135],[.25,0,.225,.145],[.52,0,.255,.145]],14,false);bend(tun,(x,y,z)=>[x,y-(y<.05&&Math.sin(x*40)>0?.06:0),z]);
  const tg=tun.toNonIndexed();const keep=[];{const p=tg.attributes.position;for(let i=0;i<p.count;i+=3){const cx=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,cy=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3,cz=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3;if(cz>.05&&cx>.0&&cx<.2&&cy>.15&&cy<.4)continue;for(let k=0;k<3;k++)keep.push(p.getX(i+k),p.getY(i+k),p.getZ(i+k));}}
  const tg2=new THREE.BufferGeometry();tg2.setAttribute('position',new THREE.Float32BufferAttribute(keep,3));tg2.computeVertexNormals();vcol(tg2,rot);mesh(tg2,cl,0,0,0,torso);
  for(let i=0;i<4;i++)mesh(taperG([[0,0,0],[.06,-.01,.02],[.11,-.02,.0]],.012,.008,6,4),bone,.04,.2+i*.055,.125,torso);
  mesh(Box(.06,.2,.02),bl,-.1,.36,.146,torso,0,0,.2,false);mesh(Box(.44,.06,.27),dk,0,.06,0,torso);
  const head=grp();head.position.set(0,.74,.03);head.rotation.z=.32;torso.add(head);mesh(Cyl(.05,.06,.12,8),skin,0,-.15,0,head);
  faceHead(head,{skin,k:1,iris:0xd8ff60,glow:true,shade:std('#2a2a1a',0,.7),lip:std('#3a1a1a',0,.6)});
  mesh(new THREE.SphereGeometry(.15,10,6,0,TAU,0,PI*.32),dk,.02,.04,-.02,head);mesh(Box(.05,.04,.02),bl,.06,.06,.12,head,0,0,0,false);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.26,.52,0);torso.add(a);mesh(vcol(limbG([[0,.07],[-.28,.06]],8),rot),cl,0,0,0,a);
    mesh(vcol(limbG([[-.25,.05],[-.58,.042]],8),rot),skin,0,0,0,a);mesh(loftG([[-.04,0,.04,.02],[.04,0,.045,.022]],8),skin,0,-.64,0,a,PI/2,0,0);
    for(let k=0;k<4;k++)mesh(taperG([[0,0,0],[0,-.05,.02],[0,-.1,.05]],.01,.005,4,4),skin,(k-1.5)*.02,-.68,.0,a);return a;};
  const RA=arm(-1),LA=arm(1);
  const leg=s=>{const l=grp();l.position.set(s*.1,-.1,0);hips.add(l);mesh(vcol(limbG([[0,.08],[-.42,.065]],8),rot),pants,0,0,0,l);mesh(vcol(limbG([[-.4,.055],[-.78,.048]],8),rot),skin,0,0,0,l);mesh(loftG([[-.05,0,.05,.04],[.12,-.01,.05,.03]],8),dk,0,-.8,0,l);return l;};
  return {g,hips,torso,head,RA,LA,LL:leg(1),RL:leg(-1),mats:[skin,cl],hc:1,hb:2,r:.45};}

// roca irregular (gólems)
function rockG(r,seed,det=1){const g=new THREE.IcosahedronGeometry(r,det);const p=g.attributes.position,v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*5.1+seed)*Math.cos(v.y*4.3+seed*1.7)*Math.sin(v.z*5.7+seed*.3);v.multiplyScalar(1+n*.22);p.setXYZ(i,v.x,v.y,v.z);}g.computeVertexNormals();return g;}

// ====================== ESBIRRO (DUENDE) ======================
function mkDuende(){const g=grp(),skin=vM('#5a7a36'),rag=vM('#3a2448'),lea=vM('#4a3220'),met=std('#7a7a82',.65,.38),wood=eM('#4a3020'),tooth=std('#e8dcb8',0,.4);
  const warts=(x,y,z)=>.85+.3*Math.abs(Math.sin(x*41+z*13)*Math.sin(y*37));
  const hips=grp();hips.position.y=.55;g.add(hips);
  mesh(vcol(vloft([[-.02,0,.15,.11],[.12,.02,.17,.13],[.3,.04,.2,.14],[.44,.06,.17,.12],[.5,.07,.08,.07]],12),counter(.2,.5,.75,1.1)),rag,0,0,0,hips);
  // peto de cuero tachonado y cinturón
  mesh(vcol(vloft([[.12,.0,.18,.14],[.4,.04,.19,.14]],12,false),counter(.25,.3,.8,1.1)),lea,0,0,.012,hips);
  for(let i=0;i<6;i++)mesh(Sph(.014,5,4),met,(i%3-1)*.07,.18+Math.floor(i/3)*.12,.15,hips,0,0,0,false);
  mesh(Cyl(.165,.165,.05,12),lea,0,.04,0,hips);mesh(Box(.05,.05,.02),met,0,.04,.165,hips);
  for(let i=0;i<5;i++){const a=(i/4-.5)*2.2;mesh(Box(.08,.18,.015),rag,Math.sin(a)*.16,-.06,Math.cos(a)*.12,hips,.1,a,0);}
  for(const s of[-1,1]){const pd=mesh(new THREE.SphereGeometry(.09,10,6,0,TAU,0,PI*.5),met,s*.2,.44,0,hips,0,0,-s*.5);pd.scale.set(1,.7,1);}
  const head=grp();head.position.y=.68;hips.add(head);
  mesh(vcol(Sph(.19,16,12),warts),skin,0,0,0,head).scale.set(1,.92,1);
  mesh(vcol(loftG([[0,-.04,.13,.09],[.12,-.07,.11,.07],[.2,-.1,.07,.05]],12),warts),skin,0,0,.02,head);
  mesh(loftG([[0,0,.035,.04],[.08,-.03,.04,.04],[.14,-.06,.025,.025]],8),skin,0,-.0,.17,head,-.3,0,0);
  for(const s of[-1,1]){const ear=mesh(loftG([[0,0,.06,.025],[.14,.03,.04,.015],[.3,.08,.008,.006]],8),skin,s*.17,.03,-.02,head,0,s*1.45,0);
    eyeBall(head,s*.075,.035,.15,.03,0xffd020,true);mesh(Box(.09,.025,.04),skin,s*.07,.07,.16,head,0,0,-s*.35);
    mesh(Cone(.016,.06,4),tooth,s*.05,-.1,.2,head,0,0,s*.1,false);}
  mesh(Box(.12,.015,.02),std('#2a1a14',0,.6),0,-.09,.2,head);
  mesh(new THREE.SphereGeometry(.2,14,8,0,TAU,0,PI*.48),met,0,.04,-.01,head).scale.set(1.02,1,1.04);mesh(Cyl(.205,.205,.035,14),eM('#4a3a2a'),0,.05,-.01,head);mesh(Box(.03,.16,.03),met,0,.02,.2,head,-.15,0,0);
  for(const s of[-1,1])mesh(taperG([[0,0,0],[s*.08,.08,0],[s*.1,.2,-.04]],.035,.004,6,5),std('#d8ccb0',0,.4),s*.15,.12,0,head);
  const arm=s=>{const a=grp();a.position.set(s*.2,.42,0);hips.add(a);mesh(vcol(limbG([[0,.055],[-.2,.045],[-.42,.04]],8),warts),skin,0,0,0,a);
    mesh(Cyl(.05,.055,.12,10),lea,0,-.32,0,a);mesh(Sph(.045,8,6),skin,0,-.45,.01,a);for(let k=0;k<3;k++)mesh(Cone(.01,.05,4),tooth,(k-1)*.02,-.5,.03,a,1.2,0,0,false);return a;};
  const RA=arm(-1),LA=arm(1);
  const sp=grp();sp.position.y=-.42;RA.add(sp);mesh(Cyl(.022,.022,1.6,6),wood,0,0,.3,sp,PI/2,0,0);for(let k=0;k<3;k++)mesh(Cyl(.026,.026,.04,6),lea,0,0,-.2+k*.06,sp,PI/2,0,0);
  mesh(taperG([[0,0,0],[0,0,.12],[0,0,.3]],.055,.003,6,4),met,0,0,1.1,sp);mesh(Box(.14,.02,.02),met,0,0,1.1,sp);
  const leg=s=>{const l=grp();l.position.set(s*.09,0,0);hips.add(l);mesh(vcol(limbG([[0,.065],[-.25,.05],[-.48,.045]],8),warts),skin,0,0,0,l);
    mesh(Cyl(.055,.06,.16,8),lea,0,-.4,0,l);mesh(loftG([[-.05,0,.05,.035],[.08,-.01,.05,.03],[.16,.0,.02,.02]],8),lea,0,-.52,0,l);return l;};
  return {g,hips,head,RA,LA,LL:leg(1),RL:leg(-1),mats:[skin,rag],hc:.8,hb:1.7,r:.5};}

// ====================== GÓLEM DE PIEDRA ======================
function mkGolem(){const g=grp(),st=eM('#6e6862',{flatShading:true}),st2=eM('#5a5650',{flatShading:true}),moss=eM('#4a5a2e',{flatShading:true}),gl=basic(0x60d0ff),gl2=basic(0x9af0ff);
  const body=grp();body.position.y=1.7;g.add(body);
  mesh(rockG(1,1.3),st,0,0,0,body).scale.set(1.1,1,.85);mesh(rockG(.6,2.1),st2,0,-.55,.2,body).scale.set(1.2,.8,.9);
  for(let i=0;i<6;i++)mesh(rockG(.25+R1()*.12,i*3.1,0),i%2?moss:st2,Math.cos(i)*.8,.4+Math.sin(i*2)*.3,-.5+Math.sin(i)*.2,body);
  for(let i=0;i<9;i++)mesh(rockG(.12,i*1.7,0),moss,(i/8-.5)*1.6,.82+Math.sin(i*1.3)*.08,-.1,body).scale.set(1,.5,1);
  // runas brillantes en el pecho
  mesh(taperG([[-.3,.3,.86],[-.1,.05,.9],[.1,.15,.9],[.3,-.1,.85]],.03,.03,10,4),gl,0,0,0,body);mesh(new THREE.TorusGeometry(.14,.025,4,12),gl2,0,.1,.9,body);
  const head=grp();head.position.set(0,1.05,.15);body.add(head);mesh(rockG(.38,4.4),st,0,0,0,head).scale.set(1,.85,.9);
  mesh(Box(.5,.08,.12),st2,0,.1,.26,head);for(const s of[-1,1]){mesh(Sph(.06,8,6),gl2,s*.13,.02,.3,head,0,0,0,false);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60d0ff,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));sp.position.set(s*.13,.02,.35);sp.scale.setScalar(.35);head.add(sp);}
  for(const s of[-1,1])mesh(rockG(.5,s*5,1),st2,s*1.05,.45,0,body);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*1.15,.35,0);body.add(a);mesh(rockG(.4,s*7),st,0,-.45,0,a).scale.set(1,1.35,1);
    mesh(rockG(.3,s*9,0),st2,0,-.85,0,a);mesh(rockG(.5,s*11),moss,0,-1.2,0,a).scale.set(1,.9,1);for(let k=0;k<3;k++)mesh(rockG(.15,k+s,0),st,(k-1)*.22,-1.55,.2,a);
    mesh(taperG([[0,-.2,.38],[0,-.5,.42],[0,-.8,.35]],.025,.02,6,4),gl,0,0,0,a);return a;};
  const leg=s=>{const l=grp();l.position.set(s*.5,-.8,0);body.add(l);mesh(rockG(.38,s*13),st,0,-.3,0,l).scale.set(1,1.2,1);mesh(rockG(.42,s*17),st2,0,-.78,.08,l).scale.set(1.1,.6,1.3);return l;};
  return {g,body,head,LA:arm(1),RA:arm(-1),LL:leg(1),RL:leg(-1),mats:[st,moss],hc:1.8,hb:3.7,r:1.35};}

// ====================== TROLL DE LAS CAVERNAS ======================
function mkCaveTroll(){const g=grp(),skin=vM('#6a7462'),dk=eM('#3a4438'),cl=vM('#4a3a28'),bone=std('#d8d0b8',0,.55),wood=vM('#4a3020'),iron=std('#5a5450',.6,.45),eye=0xffc030;
  const warts=(x,y,z)=>{const w=Math.abs(Math.sin(x*9.1+z*5.3)*Math.sin(y*8.7+x*3.1));return (y>.3?.8:1.05)*(.85+.3*w);};
  const body=grp();body.position.y=1.6;g.add(body);
  mesh(vcol(vloft([[-.75,.05,.72,.6],[-.4,.05,.95,.75],[0,.08,1.0,.82],[.35,.18,.98,.78],[.62,.35,.75,.6],[.82,.5,.4,.4]],16),warts),skin,0,0,0,body);
  mesh(vcol(Sph(.62,14,10),(x,y,z)=>1.15*(.9+.15*Math.sin(y*9))),skin,0,-.25,.4,body).scale.set(1,.85,.65);
  for(const s of[-1,1]){mesh(vcol(Sph(.42,12,10),warts),skin,s*.62,.48,-.05,body).scale.set(1.1,.8,1);}
  // collar de huesos y calaveras
  for(let i=0;i<9;i++){const a=(i/8-.5)*2.4;mesh(taperG([[0,0,0],[0,-.08,.04],[0,-.18,.03]],.035,.01,5,4),bone,Math.sin(a)*.55,.62,.45+Math.cos(a)*.05-.1,body);}
  for(const s of[-1,0,1]){const sk=grp();sk.position.set(s*.32,.38,.72);sk.rotation.x=-.2;body.add(sk);skull(sk,bone,.55,0);}
  mesh(taperG([[-.6,.66,.2],[-.2,.62,.55],[.2,.62,.55],[.6,.66,.2]],.025,.025,10,4),eM('#3a2a18'),0,0,0,body);
  // taparrabos y cinturón
  mesh(Cyl(.82,.86,.32,16),cl,0,-.72,0,body);mesh(Cyl(.84,.84,.08,16),eM('#2a1a10'),0,-.58,0,body);mesh(Box(.22,.16,.05),iron,0,-.58,.84,body);
  for(let i=0;i<5;i++){const a=(i/4-.5)*1.6;mesh(Box(.32,.6,.04),cl,Math.sin(a)*.82,-1.02,Math.cos(a)*.78,body,.08,a,0);}
  const head=grp();head.position.set(0,.72,.58);body.add(head);
  mesh(vcol(Sph(.36,14,12),warts),skin,0,0,0,head).scale.set(1.1,.92,1);
  mesh(Box(.56,.12,.18),dk,0,.12,.26,head,0,0,0);mesh(vcol(loftG([[0,-.02,.14,.12],[.14,-.06,.13,.11],[.22,-.1,.08,.07]],10),warts),skin,0,0,.28,head);
  mesh(vcol(loftG([[-.05,-.18,.3,.14],[.2,-.2,.27,.12],[.33,-.22,.2,.08]],12),warts),skin,0,0,0,head);
  for(const s of[-1,1]){mesh(taperG([[0,0,0],[s*.02,.1,.05],[s*.06,.2,.0]],.045,.006,6,5),bone,s*.15,-.2,.3,head);eyeBall(head,s*.13,.04,.3,.04,eye,true);
    mesh(loftG([[0,0,.08,.04],[.18,.04,.05,.02],[.32,.1,.01,.01]],8),skin,s*.32,.02,0,head,0,s*1.4,0);mesh(new THREE.TorusGeometry(.035,.01,5,10),iron,s*.46,.0,-.02,head,0,PI/2,0);}
  for(let i=0;i<5;i++)mesh(Cone(.03,.12,4),eM('#2a2a22'),(i-2)*.08,.32,-.05,head,-.5,0,0);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*1.02,.32,0);body.add(a);mesh(vcol(Sph(.34,12,10),warts),skin,0,0,0,a);
    mesh(vcol(limbG([[.05,.28],[-.2,.3],[-.55,.24],[-.9,.21]],12),warts),skin,0,0,0,a);
    const f=grp();f.position.y=-.9;a.add(f);mesh(vcol(limbG([[0,.21],[-.2,.25],[-.55,.22],[-.75,.2]],12),warts),skin,0,0,0,f);
    mesh(Cyl(.25,.27,.2,12),iron,0,-.5,0,f);for(let k=0;k<4;k++){const aa=k/4*TAU;mesh(Cone(.04,.1,4),iron,Math.cos(aa)*.27,-.5,Math.sin(aa)*.27,f,0,0,-PI/2).rotation.set(0,-aa,-PI/2);}
    mesh(vcol(Sph(.28,10,8),warts),dk,0,-.88,0,f).scale.set(1,.85,1.1);for(let k=0;k<4;k++)mesh(limbG([[0,.07],[-.2,.06]],6),dk,(k-1.5)*.13,-1.0,.12,f,.4,0,0);return {a,f};};
  const RA=arm(-1),LA=arm(1);
  // garrote de tronco con clavos y huesos
  const wp=grp();wp.position.y=-.88;RA.f.add(wp);mesh(vcol(taperG([[0,0,-.3],[0,0,.6],[0,.05,1.5],[0,.08,1.9]],.09,.32,12,8),(x,y,z)=>.8+.3*Math.abs(Math.sin(z*14+x*20))),wood,0,0,0,wp);
  for(let k=0;k<10;k++){const a=k/10*TAU*2.3;mesh(Cone(.04,.22,4),iron,Math.cos(a)*.27,Math.sin(a)*.27+.06,1.1+k*.08,wp,0,0,a-PI/2);}mesh(Cyl(.12,.12,.25,8),eM('#3a2a18'),0,0,0,wp,PI/2,0,0);
  const leg=s=>{const l=grp();l.position.set(s*.46,-.82,0);body.add(l);mesh(vcol(limbG([[.1,.36],[-.3,.32],[-.65,.27]],12),warts),skin,0,0,0,l);
    mesh(vcol(loftG([[-.2,0,.25,.13],[.15,-.02,.27,.12],[.35,-.04,.2,.09]],12),warts),dk,0,-.78,0,l);for(let k=-1;k<=1;k++)mesh(Sph(.06,6,5),bone,k*.13,-.8,.38,l).scale.set(1,.6,1);return l;};
  return {g,body,head,RA,LA,LL:leg(1),RL:leg(-1),wp,mats:[skin,dk],hc:1.6,hb:3.3,r:1.1};}

// ====================== SALAMANDRA DE FUEGO ======================
function mkSalamandra(){const g=grp(),sc=vM('#4a1610'),dk=eM('#1e0806'),glow=new THREE.MeshBasicMaterial({color:0xff8a20}),glow2=new THREE.MeshBasicMaterial({color:0xffd040}),claw=std('#2a2420',0,.4),frill=std('#d0500e',0,.6,{side:THREE.DoubleSide});
  const scales=(x,y,z)=>{const b=y<-.05?1.6:.75;return b*(.85+.25*Math.abs(Math.sin(x*30)*Math.sin(z*30)));};
  const body=grp();body.position.y=.55;g.add(body);
  mesh(vcol(loftG([[-.9,.02,.16,.12],[-.7,.03,.3,.2],[-.3,.04,.4,.25],[.2,.03,.42,.26],[.6,.06,.34,.22],[.9,.1,.2,.16]],16),scales),sc,0,0,0,body);
  for(let i=0;i<12;i++){const z=.75-i*.14;mesh(Cone(.05,.18+Math.sin(i*.5)*.05,4),dk,0,.24-Math.abs(z)*.05,z,body,-.6,0,0).scale.set(.5,1,1.4);}
  for(let i=0;i<14;i++){const s=i%2?1:-1;mesh(Sph(.045,6,5),i%3?glow:glow2,s*(.22+Math.sin(i)*.06),.2,.7-i*.12,body,0,0,0,false);}
  const head=grp();head.position.set(0,.1,.95);body.add(head);
  mesh(vcol(loftG([[-.1,.0,.2,.13],[.12,.02,.22,.12],[.35,-.01,.16,.08],[.5,-.03,.08,.05]],14),scales),sc,0,0,0,head);
  const jaw=grp();jaw.position.set(0,-.08,.05);head.add(jaw);mesh(vcol(loftG([[0,0,.18,.04],[.3,-.01,.13,.03],[.42,-.01,.06,.02]],10),1.4),sc,0,0,0,jaw);
  mesh(loftG([[.02,.03,.13,.015],[.3,.02,.08,.01]],8),new THREE.MeshBasicMaterial({color:0xff5010}),0,0,0,jaw);
  for(const s of[-1,1]){eyeBall(head,s*.15,.1,.18,.04,0xffe040,true);mesh(Box(.1,.03,.05),dk,s*.15,.15,.18,head,0,0,-s*.3);
    const fr=new THREE.ShapeGeometry((()=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(.12,.32);sh.lineTo(.2,.12);sh.lineTo(.3,.3);sh.lineTo(.34,.05);sh.lineTo(.44,.18);sh.lineTo(.4,-.06);sh.lineTo(0,-.1);return sh;})());if(s<0)fr.scale(-1,1,1);mesh(fr,frill,s*.17,.04,-.08,head,0,s*-1.2,0,false);
    for(let k=0;k<4;k++)mesh(Cone(.012,.05,4),std('#f0e0c0',0,.4),s*(.12-k*.02),-.03,.28+k*.05,head,PI,0,0,false);}
  const mouth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff6a10,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mouth.position.set(0,-.05,.6);mouth.scale.set(.8,.8,1);head.add(mouth);
  const tail=grp();tail.position.z=-.85;body.add(tail);mesh(vcol(taperG([[0,.02,0],[.05,0,-.6],[-.05,-.03,-1.2],[0,-.04,-1.7]],.17,.02,14,8),scales),sc,0,0,0,tail);
  for(let i=0;i<7;i++)mesh(Cone(.04,.14-i*.01,4),dk,0,.14-i*.016,-.15-i*.22,tail,-.6,0,0).scale.set(.5,1,1.4);mesh(Sph(.1,8,6),glow,0,.0,-1.65,tail,0,0,0,false);
  const legs=[];for(const [x,z] of[[.4,.55],[-.4,.55],[.4,-.5],[-.4,-.5]]){const l=grp();l.position.set(x,-.05,z);body.add(l);const s=Math.sign(x);
    mesh(vcol(taperG([[0,0,0],[s*.2,.08,0],[s*.32,-.05,.02]],.1,.07,8,7),scales),sc,0,0,0,l);mesh(taperG([[s*.32,-.05,.02],[s*.36,-.25,.04],[s*.38,-.4,.06]],.07,.05,6,7),sc,0,0,0,l);
    mesh(loftG([[-.05,0,.08,.03],[.1,-.01,.1,.025]],8),dk,s*.38,-.43,.06,l);for(let k=-1;k<=1;k++)mesh(taperG([[0,0,0],[k*.03,-.01,.06],[k*.06,-.03,.1]],.015,.002,4,4),claw,s*.38+k*.04,-.43,.15,l);legs.push(l);}
  g.scale.setScalar(1.35);return {g,body,head,jaw,mouth,tail,legs,mats:[sc,dk],hc:.7,hb:1.4,r:1};}

// ====================== NESSA ======================
function mkNessa(){const g=grp(),sc=vM('#2a5a52'),dk=eM('#14302c'),fin=std('#3a8a7a',0,.6,{side:THREE.DoubleSide}),teeth=std('#f0eee0',0,.35),barn=eM('#8a8a78',{flatShading:true});
  const scales=(x,y,z)=>{const b=y<-.1?1.45:.7;return b*(.85+.25*Math.abs(Math.sin(x*6)*Math.sin(z*6+y*3)));};
  const body=grp();g.add(body);
  for(let i=0;i<3;i++){const z0=-4-i*3.4,r=1.5-i*.25;mesh(vcol(loftG([[z0+1.9*r/1.5,-.3,r*.25,r*.2],[z0+1.1,.1,r*.85,r*.7],[z0,.15,r,r*.78],[z0-1.1,.1,r*.85,r*.7],[z0-1.9*r/1.5,-.3,r*.25,r*.2]],16),scales),sc,0,0,0,body);
    for(let k=0;k<4;k++)mesh(Cone(.16,.62-Math.abs(k-1.5)*.1,4),dk,0,r*.78+.1,z0-.75+k*.5,body,-.4,0,0).scale.set(.4,1,1.5);
    for(let k=0;k<5;k++)mesh(rockG(.09,k+i,0),barn,Math.sin(k*2)*r*.6,r*.6,z0+Math.cos(k*3)*.8,body);}
  const neck=grp();neck.position.set(0,0,-.6);body.add(neck);const segs=[];let par=neck;
  for(let i=0;i<6;i++){const sg=grp();sg.position.y=i?1.25:0;sg.rotation.x=i?.2:-.4;par.add(sg);const r=1.05-i*.1;
    mesh(vcol(vloft([[-.1,0,r,r*.95],[.7,0,r*.93,r*.9],[1.45,0,r*.86,r*.84]],14),(x,y,z)=>{const b=clamp(z/(r*.6),0,1);return lerp(.68,1.45,b)*(b>.5&&Math.abs(Math.sin(y*6))<.2?.7:1)*(.9+.15*Math.sin(x*9+y*5));}),sc,0,0,0,sg);
    mesh(Cone(.13,.5,4),dk,0,.7,-r*.88,sg,-1.1,0,0).scale.set(.4,1,1.5);
    const f=mesh(new THREE.PlaneGeometry(.06,.9),fin,0,.6,-(r*.9),sg,0,PI/2,0,false);segs.push(sg);par=sg;}
  const head=grp();head.position.y=1.4;head.rotation.x=-.75;par.add(head);
  mesh(vcol(loftG([[-.55,.0,.7,.6],[-.1,.08,.72,.55],[.5,.02,.55,.42],[1.1,-.08,.4,.3],[1.6,-.12,.24,.18],[1.75,-.13,.12,.1]],16),scales),sc,0,0,0,head);
  const jaw=grp();jaw.position.set(0,-.38,.2);head.add(jaw);mesh(vcol(loftG([[-.3,0,.6,.15],[.5,-.02,.45,.12],[1.2,-.03,.25,.08],[1.45,-.03,.12,.05]],12),1.35),sc,0,0,0,jaw);
  mesh(loftG([[0,.1,.4,.04],[1.1,.08,.18,.03]],10),std('#3a1a20',0,.5),0,0,0,jaw);
  for(const s of[-1,1]){eyeBall(head,s*.5,.25,.6,.1,0x7affe0,true);mesh(Box(.3,.08,.15),dk,s*.48,.36,.6,head,0,0,-s*.25);
    const fsh=new THREE.Shape();fsh.moveTo(0,0);fsh.lineTo(.5,.7);fsh.lineTo(.6,.25);fsh.lineTo(1,.6);fsh.lineTo(.95,.1);fsh.lineTo(1.3,.25);fsh.lineTo(1.1,-.15);fsh.lineTo(0,-.2);
    const fg=new THREE.ShapeGeometry(fsh);if(s<0)fg.scale(-1,1,1);mesh(fg,fin,s*.6,.1,-.3,head,0,s*-1.0,0,false);
    for(let k=0;k<7;k++){mesh(Cone(.04,.2,4),teeth,s*(.4-k*.04),-.35,.4+k*.18,head,PI,0,0,false);mesh(Cone(.035,.17,4),teeth,s*(.38-k*.04),.14,.2+k*.18,jaw,0,0,0,false);}
    mesh(taperG([[0,0,0],[s*.2,-.3,.2],[s*.35,-.8,.1],[s*.3,-1.2,.3]],.04,.005,10,5),dk,s*.25,-.35,1.3,head);}
  for(let k=0;k<6;k++)mesh(Cone(.1,.55-k*.04,4),dk,0,.55-k*.02,-.4+k*.3,head,-1.25,0,0).scale.set(.4,1,1.5);
  const mouth=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x60e0ff,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));mouth.position.set(0,-.2,1.9);mouth.scale.set(1.6,1.6,1);head.add(mouth);
  return {g,body,neck,segs,head,jaw,mouth,mats:[sc],hc:6,hb:9,r:2.6};}

// ====================== PIRAÑA GIGANTE ======================
function mkPirana(){const g=grp(),sc=vM('#5a6a72'),fin=std('#3a4a52',0,.6,{side:THREE.DoubleSide}),teeth=std('#f4f0e0',0,.3),red=vM('#c83a20');
  const scl=(x,y,z)=>{const b=y<-.1?[1.6,.55,.4]:y<.05?[1.05,1,1]:[.75,.8,.85];const k=.85+.2*Math.abs(Math.sin(z*22+Math.abs(x)*14)*Math.sin(y*20));return [b[0]*k,b[1]*k,b[2]*k];};
  const body=grp();body.position.y=.3;g.add(body);
  mesh(vcol(loftG([[-.55,.0,.06,.12],[-.4,.0,.17,.32],[-.05,-.02,.3,.5],[.25,-.05,.28,.45],[.45,-.08,.2,.3],[.58,-.1,.1,.15]],16),scl),sc,0,0,0,body);
  const jaw=grp();jaw.position.set(0,-.22,.36);body.add(jaw);mesh(vcol(loftG([[-.1,0,.18,.08],[.12,.0,.17,.08],[.28,.04,.1,.06]],10),[1.5,.5,.4]),red,0,0,0,jaw);
  for(let i=0;i<7;i++){const a=(i/6-.5)*1.8;mesh(Cone(.025,.1,4),teeth,Math.sin(a)*.13,.1,.12+Math.cos(a)*.13,jaw,0,0,0,false);mesh(Cone(.022,.08,4),teeth,Math.sin(a)*.12,-.18,.48+Math.cos(a)*.06,body,PI,0,0,false);}
  for(const s of[-1,1]){eyeBall(body,s*.17,.0,.38,.05,0xffd020,false);
    const pf=new THREE.ShapeGeometry((()=>{const h=new THREE.Shape();h.moveTo(0,0);h.lineTo(-.15,.12);h.lineTo(-.35,.06);h.lineTo(-.3,-.06);h.lineTo(0,-.05);return h;})());pf.rotateY(PI/2);mesh(pf,fin,s*.28,-.15,.15,body,0,0,s*.5,false);}
  const df=new THREE.ShapeGeometry((()=>{const h=new THREE.Shape();h.moveTo(0,0);h.lineTo(.08,.35);h.lineTo(-.15,.3);h.lineTo(-.35,.0);return h;})());df.rotateY(PI/2);mesh(df,fin,0,.42,-.05,body,0,0,0,false);
  mesh(df.clone(),fin,0,-.42,-.15,body,PI,0,0,false);
  const tail=grp();tail.position.z=-.55;body.add(tail);const tf=new THREE.ShapeGeometry((()=>{const h=new THREE.Shape();h.moveTo(0,0);h.quadraticCurveTo(-.25,.35,-.45,.45);h.quadraticCurveTo(-.35,0,-.45,-.45);h.quadraticCurveTo(-.25,-.35,0,0);return h;})());tf.rotateY(PI/2);mesh(tf,fin,0,0,0,tail,0,0,0,false);
  return {g,body,jaw,tail,mats:[sc,red],hc:.15,hb:.9,r:.6};}

// ====================== ESPECTRO ======================
function mkEsp(){const g=grp(),cl=eM('#2a1a3a',{transparent:true,opacity:.88,emissive:col('#3a1060'),emissiveIntensity:.5,side:THREE.DoubleSide,vertexColors:true}),bone=std('#cfc6b4',0,.6),dark=basic(0x050208);
  const body=grp();g.add(body);
  // manto desgarrado con bajo dentado y pliegues
  const robe=new THREE.CylinderGeometry(.26,.62,1.55,22,6,true);bend(robe,(x,y,z)=>{const a=Math.atan2(x,z),f=1+Math.sin(a*7)*.06*(1-(y+.78)/1.55);let yy=y;if(y<-.7)yy=y-(Math.sin(a*11)>.2?.18:0)-Math.abs(Math.sin(a*5))*.1;return [x*f,yy,z*f];});
  vcol(robe,(x,y,z)=>{const a=Math.atan2(x,z);return .6+.5*Math.abs(Math.sin(a*7))*clamp((y+.8)/1.5,0,1)+(y<-.6?-.2:0);});mesh(robe,cl,0,.82,0,body,0,0,0,false);
  // capucha abierta por delante
  const hood=new THREE.SphereGeometry(.3,16,12,PI/2+.75,TAU-1.5,0,PI*.7);vcol(hood,1);mesh(hood,cl,0,1.56,-.04,body,-.1,0,0,false);
  mesh(Sph(.2,10,8),dark,0,1.55,-.06,body,0,0,0,false);
  const sk=grp();sk.position.set(0,1.52,.08);sk.scale.setScalar(.82);body.add(sk);skull(sk,bone,1,0xc080ff);
  const arm=s=>{const a=grp();a.position.set(s*.34,1.25,.05);body.add(a);
    const sl=new THREE.CylinderGeometry(.08,.17,.55,12,2,true);bend(sl,(x,y,z)=>[x,y<-.2?y-(Math.sin(Math.atan2(x,z)*5)>0?.1:0):y,z]);vcol(sl,.8);mesh(sl,cl,0,-.26,0,a,0,0,0,false);
    const hd=grp();hd.position.y=-.55;a.add(hd);for(let k=0;k<4;k++)mesh(taperG([[0,0,0],[(k-1.5)*.03,-.1,.02],[(k-1.5)*.04,-.2,.06]],.012,.004,5,4),bone,0,0,0,hd);
    const h=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa050ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));h.position.y=-.72;h.scale.set(.5,.5,1);a.add(h);return a;};
  for(let i=0;i<3;i++){const c=mesh(taperG([[0,0,0],[.05*(i-1),.2,-.1],[.1*(i-1),.1,-.4]],.05,.005,6,4),cl,(i-1)*.15,.15,-.2,body,0,0,0,false);}
  return {g,body,armL:arm(1),armR:arm(-1),mats:[cl],hc:1.2,hb:2.3,r:.6,float:.6};}

// ====================== LICHE ======================
function mkLiche(){const g=grp(),robe=eM('#2a1a3a',{side:THREE.DoubleSide,vertexColors:true}),robe2=vM('#4a2a5a'),bone=vM('#e0d8c0'),gold=std('#c8a040',.8,.28),gem=basic(0x50ff90),wood=vM('#2a1a10'),iron=std('#5a5a62',.7,.4);
  const body=grp();g.add(body);
  const rb=new THREE.CylinderGeometry(.3,.62,1.75,22,6,true);bend(rb,(x,y,z)=>{const a=Math.atan2(x,z),f=1+Math.sin(a*8)*.05*(1-(y+.87)/1.75);return [x*f,y<-.8?y-Math.abs(Math.sin(a*9))*.12:y,z*f];});vcol(rb,(x,y,z)=>.65+.45*Math.abs(Math.sin(Math.atan2(x,z)*8))*clamp((y+.9)/1.7,0,1));mesh(rb,robe,0,.87,0,body,0,0,0,false);
  mesh(vcol(vloft([[1.6,0,.3,.22],[1.85,0,.32,.22],[2.05,0,.36,.22],[2.2,0,.24,.18]],14),counter(1.9,.5,.7,1.1)),robe2,0,0,0,body);
  // estola dorada con runas y hombreras de hueso
  for(const s of[-1,1]){mesh(Box(.08,1.3,.02),gold,s*.11,1.5,.24,body,-.08,0,0);mesh(Sph(.14,10,8),bone,s*.32,2.16,0,body).scale.set(1.2,.6,1);for(let k=0;k<3;k++)mesh(taperG([[0,0,0],[s*.05,.1,0],[s*.08,.22,-.03]],.03,.004,5,4),bone,s*(.25+k*.06),2.2,-.05+k*.04,body);}
  for(let k=0;k<5;k++)mesh(new THREE.OctahedronGeometry(.025,0),gem,0,1.15+k*.18,.26,body,0,0,0,false);
  ribCage(body,bone,1.65,.13,.3);
  const head=grp();head.position.y=2.45;body.add(head);skull(head,bone,1.1,0x50ff90);
  const hood=new THREE.SphereGeometry(.26,16,10,0,TAU,0,PI*.58);bend(hood,(x,y,z)=>[x,y,z>.1&&y<.15?z-.15:z]);vcol(hood,.85);mesh(hood,robe,0,.03,-.05,head,-.2,0,0,false);
  const cr=grp();cr.position.y=.19;head.add(cr);mesh(Cyl(.15,.16,.06,14,1,true),gold,0,0,0,cr);for(let i=0;i<7;i++){const a=i/7*TAU;mesh(taperG([[0,0,0],[0,.1,0],[0,.18,.02]],.025,.003,4,4),gold,Math.cos(a)*.15,.02,Math.sin(a)*.15,cr);}mesh(new THREE.OctahedronGeometry(.035,0),gem,0,.04,.16,cr,0,0,0,false);
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.32,2.05,0);body.add(a);const sl=new THREE.CylinderGeometry(.08,.2,.65,12,2,true);bend(sl,(x,y,z)=>[x,y<-.25?y-Math.abs(Math.sin(Math.atan2(x,z)*4))*.08:y,z]);vcol(sl,.75);mesh(sl,robe,0,-.3,0,a,0,0,0,false);
    mesh(boneG(.3,.02,1.5),bone,0,-.55,0,a);const w=grp();w.position.y=-.82;a.add(w);for(let k=0;k<4;k++)mesh(taperG([[0,0,0],[(k-1.5)*.02,-.06,.02],[(k-1.5)*.03,-.12,.05]],.01,.004,4,4),bone,0,0,0,w);mesh(new THREE.TorusGeometry(.016,.005,4,8),gold,.02,-.06,0,w,PI/2,0,0);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const st=grp();RA.w.add(st);mesh(vcol(taperG([[0,0,-.7],[0,.02,.3],[0,-.02,1.35]],.035,.03,8,6),(x,y,z)=>.8+.3*Math.sin(z*30)),wood,0,0,0,st);
  for(let k=0;k<4;k++){const a=k/4*TAU;mesh(taperG([[0,0,1.3],[Math.cos(a)*.12,Math.sin(a)*.12,1.45],[Math.cos(a)*.06,Math.sin(a)*.06,1.62]],.02,.005,6,4),iron,0,0,0,st);}
  mesh(Sph(.1,10,8),bone,0,0,1.5,st);mesh(Sph(.05,8,6),gem,0,0,1.5,st,0,0,0,false);
  const og=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x50ff90,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));og.position.z=1.5;og.scale.set(1,1,1);st.add(og);
  const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa060ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));hg.scale.set(.7,.7,1);LA.w.add(hg);
  return {g,body,head,RA,LA,mats:[robe2,bone],hc:1.6,hb:2.8,r:.6,float:.7};}

// ====================== VOLADORES ======================
function mkFlyer(kind){const g=grp();const C={ptero:['#8a5a38','#e0b080','#5a3220'],aguila:['#5a3e24','#f0ece0','#2a1a10'],gargola:['#76727c','#5a5662','#3a3842']}[kind];
  const sc=vM(C[0],kind==='gargola'?{flatShading:true}:{}),bel=vM(C[1]),dk=eM(C[2]),beak=std(kind==='aguila'?'#e0a818':'#c8b080',0,.45),claw=std('#2a2420',0,.4);
  const wingM=std({ptero:'#a86a40',aguila:'#6a4628',gargola:'#5e5a66'}[kind],0,.85,{side:THREE.DoubleSide,vertexColors:true,flatShading:kind==='gargola'});
  const body=grp();g.add(body);
  const shade=kind==='aguila'?(x,y,z)=>z>.35?1.45:y<-.08?.95:.8+.25*Math.abs(Math.sin(z*30+x*18)):counter(0,.3,.7,1.3);
  mesh(vcol(loftG([[-.6,.02,.08,.07],[-.4,.02,.2,.2],[0,0,.3,.29],[.3,.03,.26,.26],[.5,.08,.15,.15]],14),shade),sc,0,0,0,body);
  const head=grp();head.position.set(0,.18,.62);body.add(head);
  if(kind==='ptero'){mesh(vcol(loftG([[-.15,0,.1,.12],[.05,.02,.12,.13],[.2,0,.08,.08],[.7,-.03,.03,.03],[.85,-.04,.008,.008]],12),counter(0,.1,.8,1.2)),sc,0,0,0,head);
    mesh(taperG([[0,.08,-.05],[0,.2,-.3],[0,.22,-.55]],.06,.01,8,5),dk,0,0,0,head);mesh(loftG([[0,0,.06,.01],[.55,-.01,.02,.005]],8),bel,0,-.06,.15,head);}
  else if(kind==='aguila'){mesh(vcol(Sph(.2,14,12),1.4),bel,0,0,0,head);mesh(taperG([[0,0,.1],[0,-.02,.26],[0,-.1,.32]],.08,.01,8,6),beak,0,0,0,head);
    for(let i=0;i<8;i++)mesh(Cone(.05,.18,4),bel,Math.sin(i)*.12,-.05+Math.cos(i*2)*.08,-.15,head,-1.3,0,0);}
  else{mesh(rockG(.22,3.3),sc,0,0,0,head);mesh(Box(.26,.15,.22),sc,0,-.06,.15,head);for(const s of[-1,1]){mesh(taperG([[0,0,0],[s*.08,.15,-.05],[s*.05,.3,-.18]],.05,.006,8,5),dk,s*.12,.15,-.02,head);mesh(Cone(.02,.07,4),std('#e0d8c8',0,.4),s*.07,-.12,.26,head,PI,0,0,false);}}
  for(const s of[-1,1])eyeBall(head,s*(kind==='ptero'?.1:.12),.06,kind==='gargola'?.14:.12,.035,kind==='gargola'?0xff3020:0xffc020,kind==='gargola');
  const wing=s=>{const w=grp();w.position.set(s*.25,.1,.05);body.add(w);
    if(kind==='aguila'){const o=grp();o.position.set(s*1.0,0,0);w.add(o);
      mesh(taperG([[0,0,0],[s*.7,.08,.05],[s*1.0,.07,0]],.09,.06,8,6),sc,0,0,0,w);mesh(taperG([[0,0,0],[s*.3,-.01,-.05]],.06,.05,6,6),sc,0,0,0,o);
      const iI=[],iO=[];for(let i=0;i<10;i++){const t=i/9,x=s*(.25+t*1.75),L=.55+t*.35-(t>.8?(t-.8)*1.2:0);const it=[vcol(new THREE.PlaneGeometry(.2,L,1,2).translate(0,-L/2,0).rotateX(-PI/2),(x2,y2,z2)=>z2<-L*.7?.55:1),x,0,-t*.05,0,s*(-.15-t*.5),0];if(Math.abs(x)<1.0)iI.push(it);else{it[1]-=s*1.0;iO.push(it);}}
      iI.push([vcol(new THREE.PlaneGeometry(1.0,.35).translate(s*.5,-.17,0).rotateX(-PI/2),1.15),0,.01,0]);iO.push([vcol(new THREE.PlaneGeometry(.45,.3).translate(s*.22,-.15,0).rotateX(-PI/2),1.15),0,.01,0]);
      combo(w,wingM,iI);combo(o,wingM,iO);w.userData.wo={o,ax:new THREE.Vector3(0,0,-1),s,base:0};}
    else{const W2=[.9,.15],A=[1.1,-.7];
      const si=new THREE.Shape();si.moveTo(0,.05);si.lineTo(W2[0],W2[1]);si.lineTo(A[0],A[1]);si.quadraticCurveTo(.6,-.55,0,-.55);si.lineTo(0,.05);
      const so=new THREE.Shape();so.moveTo(W2[0],W2[1]);so.lineTo(2.2,.25);so.quadraticCurveTo(1.9,-.15,1.8,-.4);so.quadraticCurveTo(1.3,-.35,A[0],A[1]);so.lineTo(W2[0],W2[1]);
      const prep=(sh,off)=>{const g0=new THREE.ShapeGeometry(sh,6);g0.rotateX(PI/2);if(s<0)g0.scale(-1,1,1);vcol(g0,(x,y,z)=>.65+.4*clamp(-z/.5,0,1)*(1-Math.abs(x)/2.4)+.2*Math.abs(Math.sin(x*6)));if(off)g0.translate(-s*W2[0],0,-W2[1]);return g0;};
      const o=grp();o.position.set(s*W2[0],0,W2[1]);w.add(o);
      mesh(prep(si,false),wingM,0,0,0,w,0,0,0,false);mesh(prep(so,true),wingM,0,0,0,o,0,0,0,false);
      mesh(taperG([[0,0,0],[s*.5,.06,.1],[s*.9,.05,.15]],.06,.035,8,5),dk,0,0,0,w);mesh(taperG([[0,.05,0],[s*.6,.04,.05],[s*1.3,.03,.1]],.035,.012,8,5),dk,0,0,0,o);mesh(taperG([[0,.05,0],[s*.3,.03,-.45],[s*.2,.02,-.85]],.03,.008,6,4),dk,0,0,0,o);
      mesh(Cone(.03,.12,4),claw,0,.1,.02,o,-.4,0,0);
      w.userData.wo={o,ax:new THREE.Vector3(s*(A[0]-W2[0]),0,A[1]-W2[1]),s,base:0};}
    return w;};
  const wingL=wing(1),wingR=wing(-1);
  const tail=grp();tail.position.z=-.6;body.add(tail);
  if(kind==='aguila'){const it=[];for(let i=0;i<7;i++){const a=(i/6-.5)*.9;it.push([vcol(new THREE.PlaneGeometry(.12,.55).translate(0,-.27,0).rotateX(-PI/2),(x,y,z)=>z<-.4?.5:1.1),Math.sin(a)*.08,0,0,0,a,0]);}combo(tail,wingM,it);}
  else{mesh(vcol(taperG([[0,0,0],[0,.03,-.4],[0,.0,-.9]],.07,.01,8,5),counter(0,.1,.7,1.2)),sc,0,0,0,tail);if(kind==='ptero')mesh(new THREE.OctahedronGeometry(.1,0),dk,0,0,-.9,tail).scale.set(.3,1,1.4);else mesh(Cone(.1,.2,4),dk,0,0,-.95,tail,-PI/2,0,0).scale.set(1.5,1,.3);}
  for(const s of[-1,1]){mesh(taperG([[0,0,0],[0,-.15,-.05],[0,-.3,-.02]],.04,.025,6,5),kind==='aguila'?beak:sc,s*.12,-.2,-.1,body);for(let k=-1;k<=1;k++)mesh(taperG([[0,0,0],[k*.03,-.02,.06],[k*.05,-.07,.09]],.012,.002,4,4),claw,s*.12,-.5,-.12,body);}
  if(kind==='gargola')for(let i=0;i<5;i++)mesh(Cone(.04,.14,4),dk,0,.3-i*.02,.35-i*.2,body,-.8,0,0);
  const k=kind==='gargola'?1.3:1.6;g.scale.setScalar(k);return {g,body,head,wingL,wingR,tail,mats:[sc,bel],hc:.1*k,hb:.8*k,r:.9*k};}

// ====================== PULPO / CALAMAR ======================
function mkPulpo(kind){const g=grp(),big=kind==='calamar',skin=vM(big?'#d0a49a':'#7a2a4a'),suck=eM(big?'#f0d8d0':'#e0a0b0'),dk=eM(big?'#a0685e':'#4a1a30');
  const mott=(x,y,z)=>{const n=Math.sin(x*11+y*7)*Math.sin(z*13-y*5)+Math.sin(x*23+z*17)*.5;return y<-.1?1.25:(.8+.25*n);};
  const body=grp();body.position.y=.4;g.add(body);
  if(big){mesh(vcol(vloft([[.0,0,.55,.55],[.6,.05,.62,.6],[1.4,.12,.5,.48],[2.1,.2,.3,.3],[2.5,.25,.08,.08]],16),mott),skin,0,0,-.2,body);
    for(const s of[-1,1]){const fn=new THREE.ShapeGeometry((()=>{const h=new THREE.Shape();h.moveTo(0,0);h.quadraticCurveTo(.7,.2,.5,.6);h.lineTo(0,.7);return h;})());if(s<0)fn.scale(-1,1,1);mesh(fn,std('#b07a70',0,.6,{side:THREE.DoubleSide}),s*.2,2.0,-.2,body,0,0,0,false);}}
  else mesh(vcol(vloft([[.15,0,.55,.5],[.6,-.08,.72,.66],[1.0,-.2,.68,.62],[1.35,-.32,.48,.45],[1.6,-.4,.15,.15]],16),mott),skin,0,0,-.1,body);
  for(const s of[-1,1]){const ey=grp();ey.position.set(s*.42,.5,.3);body.add(ey);mesh(Sph(.17,12,10),skin,0,0,0,ey);mesh(Sph(.13,12,10),std('#e8d060',0,.2),0,0,.06,ey);mesh(Box(.15,.04,.04),basic(0x0a0604),0,0,.18,ey,0,0,0,false);mesh(Sph(.03,5,4),basic(0xffffff),.03,.05,.18,ey,0,0,0,false);
    mesh(Box(.22,.05,.08),dk,0,.13,.04,ey,0,0,-s*.2);}
  for(let i=0;i<18;i++){const a=R1()*TAU,y=.5+R1()*.9;mesh(Sph(.04+R1()*.03,6,4),dk,Math.cos(a)*.6,y,Math.sin(a)*.55-.15,body).scale.set(1,.6,1);}
  const tents=[];const n=8;for(let i=0;i<n;i++){const a=i/n*TAU,t=grp();t.position.set(Math.cos(a)*.45,.1,Math.sin(a)*.45);t.rotation.y=-a+PI/2;body.add(t);let par=t;const segs=[];const L=(big&&i<2)?7:5;
    for(let k=0;k<L;k++){const sg=grp();sg.position.z=k?.38:0;sg.rotation.x=.25;par.add(sg);const r=.15*(1-k/(L+1))*(big?1.3:1),r2=.15*(1-(k+1)/(L+1))*(big?1.3:1);
      const tg=loftG([[-.03,0,r*1.02,r],[.19,0,(r+r2)/2*1.02,(r+r2)/2],[.43,0,r2*1.04,r2]],10);vcol(tg,(x,y,z)=>{if(y<-.4*r){const q=Math.sin(z*42)*Math.sin(x*30);return q>.25?[1.5,1.25,1.25]:[1.25,1.05,1.05];}return .75+.3*Math.abs(Math.sin(z*20+x*10));});
      mesh(tg,skin,0,0,0,sg);segs.push(sg);par=sg;}
    const tip=mesh(taperG([[0,0,0],[0,.02,.2],[0,.06,.35]],.15*(1/(L+1))*(big?1.3:1),.005,6,6),skin,0,0,.42,segs[L-1]);tents.push(segs);}
  const lash=new THREE.Mesh(Cyl(.08,.13,1,8),skin.clone());lash.material.vertexColors=false;lash.geometry.translate(0,.5,0);lash.geometry.rotateX(PI/2);lash.visible=false;scene.add(lash);
  const k=big?1.5:1;g.scale.setScalar(k);return {g,body,tents,lash,mats:[skin],hc:.6*k,hb:2*k,r:1.1*k};}

// ====================== JABALÍ ======================
function mkJabali(){const g=grp(),fur=vM('#4a3424'),dk=eM('#22160e'),tusk=std('#efe6cc',0,.4),snout=std('#3a2620',0,.6),hoof=std('#1a1410',0,.4);
  const bris=(x,y,z)=>(y>.2?.6:y<-.2?1.15:.9)*(.85+.25*Math.abs(Math.sin(x*40+z*25)));
  const body=grp();body.position.y=.62;g.add(body);
  mesh(vcol(loftG([[-.55,.0,.18,.2],[-.42,.03,.28,.32],[-.1,.04,.32,.36],[.2,.06,.33,.4],[.42,.05,.27,.34],[.52,.03,.18,.24]],16),bris),fur,0,0,0,body);
  for(let i=0;i<14;i++)mesh(Cone(.04,.2,4),dk,Math.sin(i*1.9)*.03,.42-Math.abs(i-4)*.012,.45-i*.07,body,-1.0,0,0);
  const head=grp();head.position.set(0,.05,.58);body.add(head);
  mesh(vcol(loftG([[-.1,.04,.19,.22],[.05,.02,.17,.19],[.2,-.03,.12,.13],[.32,-.06,.08,.08]],14),bris),fur,0,0,0,head);
  mesh(Cyl(.085,.085,.05,12),snout,0,-.06,.35,head,PI/2,0,0);for(const s of[-1,1]){mesh(Sph(.015,5,4),basic(0x0a0604),s*.03,-.06,.38,head,0,0,0,false);
    mesh(taperG([[0,0,0],[s*.03,.05,.05],[s*.02,.12,.03]],.022,.004,6,5),tusk,s*.08,-.1,.26,head);eyeBall(head,s*.1,.07,.13,.02,0x3a1a0a,false);
    const ear=mesh(Cone(.06,.14,4),fur,s*.12,.18,-.04,head,-.4,0,-s*.5);ear.scale.set(1,1,.4);}
  const legs=[];for(const [x,z] of[[-.17,.33],[.17,.33],[-.17,-.33],[.17,-.33]]){const l=grp();l.position.set(x,-.18,z);body.add(l);
    mesh(vcol(limbG([[.1,.1],[-.12,.075],[-.26,.045]],8),bris),fur,0,0,0,l);mesh(taperG([[0,-.24,0],[0,-.33,.01],[0,-.4,.02]],.042,.035,4,6),dk,0,0,0,l);mesh(Cyl(.04,.05,.06,8),hoof,0,-.43,.02,l);legs.push(l);}
  const tl=mesh(taperG([[0,0,0],[0,-.08,-.06],[0,-.18,-.05]],.02,.005,6,4),dk,0,.1,-.55,body);
  return {g,body,head,legs,mats:[fur,dk],hc:.6,hb:1.5,r:.7};}

// ====================== CIERVO ======================
function mkCiervo(){const g=grp(),fur=vM('#8a5a32'),lt=eM('#e8d8c0'),ant=std('#d8c8a0',0,.6),hoof=std('#1a1410',0,.4);
  const sh=(x,y,z)=>y<-.08?1.45:(y>.12?.8:1)*(.9+.12*Math.sin(z*20));
  const body=grp();body.position.y=1.05;g.add(body);
  mesh(vcol(loftG([[-.5,.04,.12,.14],[-.4,.04,.19,.21],[-.1,.0,.19,.22],[.2,-.0,.2,.24],[.38,.04,.18,.22],[.48,.1,.12,.15]],14),sh),fur,0,0,0,body);
  mesh(Sph(.09,8,6),lt,0,.08,-.48,body).scale.set(1,1.1,.6);
  const neck=grp();neck.position.set(0,.12,.42);neck.rotation.x=-.55;body.add(neck);mesh(vcol(vloft([[-.05,0,.11,.13],[.25,0,.09,.11],[.52,0,.075,.085]],12),(x,y,z)=>z>.04?1.4:.9),fur,0,0,0,neck);
  const head=grp();head.position.y=.55;head.rotation.x=.55;neck.add(head);
  mesh(vcol(loftG([[-.08,.02,.08,.09],[.06,.01,.075,.08],[.2,-.03,.05,.05],[.28,-.05,.035,.035]],12),sh),fur,0,0,0,head);mesh(Sph(.03,6,5),basic(0x14100c),0,-.05,.29,head,0,0,0,false);
  for(const s of[-1,1]){const ear=mesh(Cone(.05,.16,5),fur,s*.09,.1,-.04,head,0,0,-s*1.1);ear.scale.set(1,1,.4);eyeBall(head,s*.065,.03,.08,.018,0x2a1a0a,false);
    mesh(taperG([[0,0,0],[s*.08,.2,-.05],[s*.15,.38,.02],[s*.12,.55,.08]],.022,.01,10,5),ant,s*.05,.08,-.03,head);
    mesh(taperG([[0,0,0],[s*.02,.1,.08],[s*.0,.18,.12]],.014,.005,6,4),ant,s*.12,.3,-.04,head);mesh(taperG([[0,0,0],[s*.05,.12,.05],[s*.06,.2,.03]],.012,.004,6,4),ant,s*.18,.45,0,head);}
  const legs=[];for(const [x,z] of[[-.11,.33],[.11,.33],[-.11,-.33],[.11,-.33]]){const l=grp();l.position.set(x,-.05,z);body.add(l);
    mesh(vcol(limbG([[.05,.09],[-.2,.065],[-.45,.035]],8),sh),fur,0,0,0,l);mesh(taperG([[0,-.42,0],[0,-.75,.01],[0,-.95,.02]],.03,.024,6,6),fur,0,0,0,l);mesh(Cyl(.025,.032,.05,8),hoof,0,-.98,.02,l);legs.push(l);}
  return {g,body,neck,head,legs,mats:[fur],hc:1.05,hb:2.3,r:.6};}

// ====================== ALDEANO HECHIZADO ======================
function mkAldeano(v){v=v||'antorcha';const g=grp(),r=Math.random;const tun=vM(VILL_COLS[(r()*6)|0]),pants=vM('#4a3a2a'),skinH=['#e0b090','#c08a68','#8a5a3a'][(r()*3)|0],skin=std(skinH,0,.7),hairC=std(['#3a2a1a','#6a4a2a','#a8a090','#1a1410'][(r()*4)|0],0,.6),lea=vM('#3a2a1a'),met=std('#8a8a90',.6,.4),wood=vM('#6a4426'),linen=vM('#d8c8a8');
  const fold=(x,y,z)=>.82+.24*Math.abs(Math.sin(Math.atan2(x,z)*6+y*2));
  const hips=grp();hips.position.y=.9;g.add(hips);
  // túnica larga con pliegues, camisa y cinturón
  const sk=new THREE.CylinderGeometry(.2,.27,.42,16,2,true);vcol(sk,fold);mesh(sk,tun,0,-.08,0,hips);
  mesh(vcol(vloft([[.05,0,.2,.13],[.25,0,.22,.13],[.45,0,.24,.13],[.56,0,.15,.1]],14),fold),tun,0,0,0,hips);
  mesh(vcol(vloft([[.38,-.01,.09,.11],[.56,-.01,.1,.105]],10,false),.95),linen,0,0,.03,hips);
  mesh(Cyl(.215,.215,.05,14),lea,0,.1,0,hips);mesh(Box(.04,.05,.02),met,0,.1,.215,hips);mesh(Box(.1,.12,.05),lea,.14,.02,.17,hips,0,.4,0);
  const head=grp();head.position.y=.74;hips.add(head);mesh(Cyl(.05,.06,.1,8),skin,0,-.14,0,head);
  faceHead(head,{skin,k:.95,iris:0xd080ff,glow:true,shade:std('#4a2a4a',0,.7),brow:hairC});
  if(r()<.55){mesh(new THREE.SphereGeometry(.135,14,8,0,TAU,0,PI*.5),hairC,0,.03,-.015,head);mesh(Box(.22,.12,.05),hairC,0,-.0,-.11,head);if(r()<.5)mesh(loftG([[0,0,.07,.04],[.05,-.04,.06,.03]],8),hairC,0,-.1,.09,head,.4,0,0);}
  else{mesh(new THREE.CylinderGeometry(.2,.2,.02,14),lea,0,.1,0,head);mesh(Cyl(.1,.13,.12,12),lea,0,.16,0,head);}
  const ey=basic(0xd080ff);ey.userData.keep=true;
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.25,.52,0);hips.add(a);mesh(vcol(limbG([[0,.065],[-.3,.055]],10),fold),tun,0,0,0,a);
    mesh(limbG([[-.28,.045],[-.52,.04]],8),skin,0,0,0,a);const w=grp();w.position.y=-.58;a.add(w);mesh(loftG([[-.04,0,.04,.025],[.04,0,.042,.022]],8),skin,0,0,0,w,PI/2,0,0);return {a,w};};
  const RA=arm(-1),LA=arm(1);const wp=grp();RA.w.add(wp);let flame=null;
  if(v==='antorcha'){mesh(vcol(taperG([[0,0,-.1],[0,0,.7]],.03,.038,4,6),.9),wood,0,0,0,wp);mesh(Cyl(.06,.055,.16,8),eM('#3a2a1a'),0,0,.72,wp,PI/2,0,0);for(let k=0;k<3;k++)mesh(new THREE.TorusGeometry(.058,.008,4,10),met,0,0,.66+k*.05,wp);flame=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8a30,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));flame.position.z=.84;flame.scale.set(.7,.9,1);wp.add(flame);}
  else if(v==='lanza'){mesh(vcol(taperG([[0,0,-.35],[0,0,1.55]],.025,.022,4,6),.9),wood,0,0,0,wp);mesh(taperG([[0,0,1.5],[0,0,1.65],[0,0,1.85]],.06,.003,6,4),met,0,0,0,wp);mesh(Box(.16,.02,.02),met,0,0,1.52,wp);}
  else if(v==='rastrillo'){mesh(vcol(taperG([[0,0,-.3],[0,0,1.3]],.025,.025,4,6),.9),wood,0,0,0,wp);mesh(Box(.36,.035,.035),wood,0,0,1.3,wp);for(const x of[-.15,-.05,.05,.15])mesh(taperG([[0,0,0],[0,-.03,.12],[0,-.08,.2]],.012,.004,4,4),met,x,0,1.31,wp);}
  else{mesh(vcol(taperG([[0,0,-.15],[0,0,.85]],.03,.036,4,6),.9),wood,0,0,0,wp);const ax=new THREE.Shape();ax.moveTo(0,-.05);ax.quadraticCurveTo(.15,-.2,.26,-.22);ax.quadraticCurveTo(.3,0,.26,.22);ax.quadraticCurveTo(.15,.2,0,.05);const ag=new THREE.ExtrudeGeometry(ax,{depth:.02,bevelEnabled:true,bevelThickness:.008,bevelSize:.008,bevelSegments:1});ag.translate(0,0,-.01);mesh(ag,met,.02,0,.75,wp,PI/2,0,0);}
  const aura=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x8a30ff,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));aura.position.y=1.2;aura.scale.set(1.6,2.2,1);g.add(aura);
  const leg=s=>{const l=grp();l.position.set(s*.1,-.2,0);hips.add(l);mesh(vcol(limbG([[0,.075],[-.45,.06]],8),fold),pants,0,0,0,l);mesh(vcol(limbG([[-.4,.062],[-.6,.058]],8),.85),lea,0,0,0,l);mesh(loftG([[-.05,0,.05,.035],[.12,-.01,.05,.03]],8),lea,0,-.63,0,l);return l;};
  return {g,hips,head,RA,LA,LL:leg(1),RL:leg(-1),wp,flame,aura,eyes:ey,mats:[tun,skin],hc:1.1,hb:2.1,r:.5,variant:v};}

// ====================== ENT MALDITO ======================
function mkEnt(){const g=grp(),bark=vM('#3a2a1e'),bark2=eM('#2a1e16'),moss=eM('#3a4a22',{flatShading:true}),leaf=vM('#4a2a5a',{flatShading:true}),eye=0xffd020,dark=basic(0x0a0604);
  const grain=(x,y,z)=>{const a=Math.atan2(x,z);return .65+.45*Math.abs(Math.sin(a*9+y*1.3+Math.sin(y*3)));};
  const body=grp();body.position.y=2.2;g.add(body);
  mesh(vcol(vloft([[-1.0,0,1.05,1.0],[-.3,.05,.85,.8],[.6,.1,.75,.7],[1.5,.05,.78,.72],[2.4,-.05,.65,.6],[3.1,0,.5,.48],[3.4,0,.35,.35]],18),grain),bark,0,0,0,body);
  for(let i=0;i<8;i++){const a=i/8*TAU;mesh(vcol(taperG([[Math.cos(a)*.9,-.8,Math.sin(a)*.9],[Math.cos(a)*.82,.4,Math.sin(a)*.78],[Math.cos(a+.3)*.72,1.6,Math.sin(a+.3)*.7],[Math.cos(a+.5)*.6,2.8,Math.sin(a+.5)*.55]],.13,.06,12,5),.7),bark,0,0,0,body);}
  for(let i=0;i<6;i++)mesh(rockG(.28+R1()*.15,i*2.3,0),moss,Math.cos(i*1.7)*.75,-.5+i*.6,Math.sin(i*1.7)*.7,body).scale.set(1,.45,1);
  // rostro tallado en la corteza
  const head=grp();head.position.set(0,1.5,.68);body.add(head);
  for(const s of[-1,1]){mesh(Sph(.18,10,8),dark,s*.28,.15,-.02,head,0,0,0,false);eyeBall(head,s*.28,.15,.04,.08,eye,true);mesh(vcol(taperG([[s*-.05,0,0],[s*.2,.08,.04],[s*.45,-.02,0]],.09,.05,6,6),.6),bark,s*.08,.35,.02,head);}
  mesh(vcol(taperG([[0,.1,0],[0,-.05,.12],[0,-.18,.1]],.12,.06,6,6),.8),bark,0,0,.02,head);
  const jaw=grp();jaw.position.set(0,-.35,0);head.add(jaw);mesh(Box(.6,.28,.12),dark,0,0,0,jaw,0,0,0,false);for(let i=-2;i<=2;i++){mesh(Cone(.045,.16,4),bark2,i*.12,.12,.05,jaw,PI,0,0,false);mesh(Cone(.04,.12,4),bark2,i*.12+.06,-.12,.05,jaw,0,0,0,false);}
  // copa marchita de ramas retorcidas con hojas malditas
  const crown=grp();crown.position.y=3.2;body.add(crown);
  for(let i=0;i<7;i++){const a=i/7*TAU,br=grp();br.rotation.set(.55+Math.sin(i)*.3,a,0);crown.add(br);
    mesh(vcol(taperG([[0,0,0],[.15,1,.1],[-.1,1.9,.2],[.1,2.5,0]],.2,.05,10,6),grain),bark,0,0,0,br);
    for(let k=0;k<3;k++)mesh(taperG([[0,0,0],[.3*(k-1),.4,.1],[.5*(k-1),.7,.0]],.05,.01,6,4),bark2,0,1.4+k*.35,0,br);
    for(let k=0;k<9;k++){const q=new THREE.IcosahedronGeometry(.28+((i*7+k)%4)*.08,0);vcol(q,(x,y,z)=>.6+.6*Math.abs(Math.sin(x*9+y*7+k)));mesh(q,leaf,Math.sin(k*2.4+i)*.6,2.1+Math.cos(k*1.3)*.5,Math.cos(k*2.4+i)*.6,br);}}
  for(let i=0;i<5;i++){const v2=mesh(taperG([[0,0,0],[.05,-.6,.02],[0,-1.3,.05]],.025,.008,6,4),moss,Math.cos(i*1.3)*.7,3.0,Math.sin(i*1.3)*.7,body);}
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*1,2.2,0);body.add(a);mesh(vcol(taperG([[0,.2,0],[s*.1,-.5,.05],[0,-1.2,.05],[0,-1.65,0]],.32,.22,10,8),grain),bark,0,0,0,a);
    const f=grp();f.position.y=-1.6;a.add(f);mesh(vcol(taperG([[0,0,0],[0,-.7,.08],[0,-1.4,.12]],.23,.14,10,7),grain),bark,0,0,0,f);
    for(let k=0;k<4;k++)mesh(vcol(taperG([[0,0,0],[(k-1.5)*.1,-.35,.15],[(k-1.5)*.22,-.7,.3]],.07,.01,8,5),.7),bark2,(k-1.5)*.08,-1.4,.1,f);mesh(rockG(.25,s*3,0),moss,0,-.3,.15,f).scale.set(1,.5,1);return {a,f};};
  const RA=arm(-1),LA=arm(1);const legs=[];for(let i=0;i<3;i++){const a=i/3*TAU+PI/2,l=grp();l.position.set(Math.cos(a)*.6,-.9,Math.sin(a)*.6);body.add(l);mesh(vcol(taperG([[0,.3,0],[Math.cos(a)*.3,-.5,Math.sin(a)*.3],[Math.cos(a)*.6,-1.3,Math.sin(a)*.6]],.55,.15,10,7),grain),bark2,0,0,0,l);legs.push(l);}
  for(let i=0;i<6;i++){const a=i/6*TAU;mesh(vcol(taperG([[Math.cos(a)*.8,-.9,Math.sin(a)*.8],[Math.cos(a)*1.3,-1.8,Math.sin(a)*1.3],[Math.cos(a)*1.9,-2.2,Math.sin(a)*1.9]],.2,.03,8,5),.7),bark,0,0,0,body);}
  g.scale.setScalar(1.55);return {g,body,head,jaw,RA,LA,legs,crown,mats:[bark,moss],hc:3.6*1.55,hb:6.2*1.55,r:1.6*1.55};}
