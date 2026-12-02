// =====================================================================
//  FASE 9 · ARTICULACIONES: rodillas, tobillos, codos, alas plegables
// =====================================================================
const _jb=new THREE.Box3(),_jv=new THREE.Vector3();
function childBox(c){c.updateMatrix();if(c.isMesh){if(!c.geometry.boundingBox)c.geometry.computeBoundingBox();return _jb.copy(c.geometry.boundingBox).applyMatrix4(c.matrix);}
  _jb.makeEmpty();c.updateMatrixWorld(true);const inv=new THREE.Matrix4().copy(c.parent.matrixWorld).invert();c.traverse(o=>{if(o.isMesh){if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();const b=o.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));_jb.union(b);}});if(_jb.isEmpty())_jb.setFromCenterAndSize(c.position,_jv.set(.01,.01,.01));return _jb;}
// separa la parte baja de un miembro en una articulación nueva
function splitLimb(limb,frac,opt={}){if(!limb||!limb.children.length)return null;limb.updateMatrixWorld(true);
  const info=limb.children.filter(c=>!c.isSprite&&!c.userData.joint).map(c=>{const b=childBox(c);return {c,cy:(b.min.y+b.max.y)/2,cz:(b.min.z+b.max.z)/2,min:b.min.y,max:b.max.y};});
  if(!info.length)return null;const minY=Math.min(...info.map(i=>i.min)),maxY=Math.max(...info.map(i=>i.max));if(minY>-.05)return null;
  const cut=maxY+(minY-maxY)*frac;const low=info.filter(i=>i.cy<cut&&!(opt.keep&&opt.keep.includes(i.c)));if(!low.length||low.length===info.length&&!opt.all)return null;
  const j=new THREE.Group();j.position.set(0,cut,0);j.userData.joint=true;limb.add(j);
  low.forEach(i=>{limb.remove(i.c);i.c.position.sub(j.position);j.add(i.c);});return j;}
function articulate(type,R){try{if(R.J)return;const J=R.J={legs:[],arms:[],wings:[]};
  const leg=(l,front,knF=.42,anF=.86)=>{if(!l)return;let k=l.children.find(c=>c.isGroup&&!c.isSprite&&c.children.length)||null;if(k&&!k.userData.joint&&k.position.y<-.2){/* rodilla existente */}else k=splitLimb(l,knF);if(!k)return;const a=splitLimb(k,anF>.5?.72:anF);J.legs.push({l,k,a,front,prev:l.rotation.x,f:0});};
  if(R.legs)R.legs.forEach((l,i)=>leg(l,i<2));
  if(R.LL){leg(R.LL,true);leg(R.RL,true);}
  const arm=A=>{if(!A)return;const g=A.a||A;let el=A.f||null;if(!el){const keep=[];el=splitLimb(g,.45,{keep});}if(el)J.arms.push({g,el,prev:g.rotation.x,f:0,w:!!A.w});};
  if(type!=='espectro'){arm(R.RA);arm(R.LA);}
  for(const [w,sg] of[[R.wingL,1],[R.wingR,-1]])if(w&&w.userData.wo){const W=w.userData.wo;wingJoint(R,w,sg,W.o,W.ax,W.base);}
}catch(err){}}
function updJoints(e,dt){const J=e.R.J;if(!J||dt<=0)return;const st=e.state,k=1-Math.exp(-14*dt);
  for(const q of J.legs){const r=q.l.rotation.x,v=(r-q.prev)/dt;q.prev=r;const t=st==='dead'?0:clamp(-v*.26,0,1.15)+(st==='crouch'||st==='wind'&&e.T.ai==='wolf'?.5:.05);q.f=lerp(q.f,t,k);q.k.rotation.x=q.f*(q.front?1:1);if(q.a)q.a.rotation.x=-q.f*.55+clamp(r,0,.6)*.4;}
  for(const q of J.arms){const r=q.g.rotation.x,v=(r-q.prev)/dt;q.prev=r;let t=-.32-clamp(Math.abs(v)*.05,0,.35);if(r<-1.6)t=st==='atk'||st==='slam'||st==='sweep'?-.08:-.75;else if(st==='atk')t=-.1;q.f=lerp(q.f,t,k);q.el.rotation.x=q.f;}
  for(const w of J.wings){const r=w.w.rotation.z;w.lp=lerp(w.lp==null?r:w.lp,r,1-Math.exp(-5*dt));const fold=clamp((r-w.lp)*1.8*w.s,-.9,.9)+w.base;w.o.quaternion.setFromAxisAngle(w.ax,fold);}
  const R=e.R,ph=e.phase,amt=Math.min(1,Math.hypot(e.vx,e.vz)/3);
  if(R.hips&&R.LL&&st!=='dead'){R.hips.rotation.y=Math.sin(ph)*.08*amt;if(R.torso)R.torso.rotation.y=-Math.sin(ph)*.1*amt;}
  if(R.tail&&R.legs&&!e.T.fly)R.tail.rotation.y=Math.sin(time*2.4+ph)*(.15+.2*amt);}
// alas: añade una articulación de muñeca (grupo externo) a un ala
function wingJoint(R,w,s,o,ax,base){if(!R.J)R.J={legs:[],arms:[],wings:[]};R.J.wings.push({w,o,s,ax:ax.clone().normalize(),base:base||0});}
// héroes: tobillos
function heroAnkles(H){for(const L of[H.LL,H.RL]){if(!L||!L.kn||L.an)continue;L.an=splitLimb(L.kn,.78,{all:false});}}
// redefinición del ala de dragón con muñeca articulada
function mkWing(s,mat,bone){const w=grp();
  const wrist=[1.55*s,.12,.35],tips=[[3.5*s,.2,.15],[3.15*s,.05,-.85],[2.45*s,0,-1.5],[1.55*s,0,-1.75]];
  mesh(taperG([[0,0,0],[.7*s,.12,.35],wrist],.14,.08,8,6),bone,0,0,0,w);
  const o=grp();o.position.set(...wrist);w.add(o);const rel=p=>[p[0]-wrist[0],p[1]-wrist[1],p[2]-wrist[2]];
  tips.forEach(t=>mesh(taperG([[0,0,0],rel([(wrist[0]+t[0])/2,(wrist[1]+t[1])/2+.06,(wrist[2]+t[2])/2]),rel(t)],.06,.015,8,5),bone,0,0,0,o));
  mesh(Cone(.06,.25,5),std('#e8dcc0',0,.4),.05*s,.15,.1,o,-.6,0,-s*.3);
  const sc=(sh,a,b,k)=>{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2,dx=-(b[1]-a[1]),dy=(b[0]-a[0]),L=Math.hypot(dx,dy)||1;sh.quadraticCurveTo(mx-dx/L*k,my-dy/L*k,b[0],b[1]);};
  const W2=[wrist[0]*s,-wrist[2]],T=tips.map(t=>[t[0]*s,-t[2]]);
  // membrana interior (cuerpo → muñeca → último dedo)
  const si=new THREE.Shape();si.moveTo(0,0);si.lineTo(W2[0],W2[1]);si.lineTo(T[3][0],T[3][1]);sc(si,T[3],[.15,-1.05],.3);si.lineTo(0,-.6);si.lineTo(0,0);
  const gi=new THREE.ShapeGeometry(si,8);gi.rotateX(PI/2);if(s<0)gi.scale(-1,1,1);
  const so=new THREE.Shape();so.moveTo(W2[0],W2[1]);so.lineTo(T[0][0],T[0][1]);for(let i=0;i<3;i++)sc(so,T[i],T[i+1],.32);so.lineTo(W2[0],W2[1]);
  const go=new THREE.ShapeGeometry(so,8);go.rotateX(PI/2);if(s<0)go.scale(-1,1,1);go.translate(-wrist[0],-wrist[1],-wrist[2]);
  const vein=(ox,oz)=>(x,y,z)=>{const X=x+ox,Z=z+oz;const d=Math.min(...tips.map(t=>{const vx=t[0]-wrist[0],vz=t[2]-wrist[2],px=X-wrist[0],pz=Z-wrist[2],tt=clamp((px*vx+pz*vz)/(vx*vx+vz*vz),0,1);return Math.hypot(px-vx*tt,pz-vz*tt);}));return .62+Math.min(.55,d*.55);};
  vcol(gi,vein(0,0));vcol(go,vein(wrist[0],wrist[2]));const mm=mat.clone();mm.vertexColors=true;
  mesh(gi,mm,0,0,0,w,0,0,0,true);mesh(go,mm,0,0,0,o,0,0,0,true);
  w.userData.wo={o,ax:new THREE.Vector3(tips[3][0]-wrist[0],0,tips[3][2]-wrist[2]),s};
  return w;}
// tobillos de los héroes y balanceo natural de cadera
{const _ah=animHero;animHero=function(H,S,dt,isPlayer){_ah(H,S,dt,isPlayer);for(const L of[H.LL,H.RL]){if(!L||!L.an)continue;const kn=L.kn.rotation.x,th=L.th.rotation.x;L.an.rotation.x=lerp(L.an.rotation.x,-kn*.5+clamp(th,0,.7)*.45,1-Math.exp(-14*dt));}
  if(H.hips&&!S.atk&&S.move>.1)H.hips.rotation.z=Math.sin(H.phase)*.035*S.move;};}
// aleteo natural: bajada rápida, subida lenta, el cuerpo sube y baja
animFly=function(e,dt,s,amt,st){const R=e.R;if(st==='stone'){R.wingL.rotation.z=1.2;R.wingR.rotation.z=-1.2;R.body.rotation.x=0;return;}
  const low=st==='dive';e.fph=(e.fph||e.phase)+dt*(st==='rec'||st==='stun'?13:st==='chase'?8:6.5);const p=e.fph;
  let f=Math.sin(p)*.75+Math.sin(2*p)*.18+.1;if(low)f=.95+Math.sin(time*30)*.04;else if(st==='idle'||st==='home'){const gl=Math.sin(time*.6+e.phase)>.35;if(gl)f=lerp(R.wingL.rotation.z,.12,dt*4);}
  R.wingL.rotation.z=f;R.wingR.rotation.z=-f;R.body.position.y=-Math.cos(p)*.12*(low?0:1);
  R.body.rotation.x=lerp(R.body.rotation.x,low?.65:st==='wind'?-.45:-Math.sin(p)*.05,dt*6);R.body.rotation.z=lerp(R.body.rotation.z||0,clamp(-(e.turnV||0)*.4,-.5,.5),dt*4);
  R.head.rotation.x=st==='wind'?-.4:Math.sin(p)*.06;R.tail.rotation.y=Math.sin(time*2+e.phase)*.2;R.tail.rotation.x=low?-.3:Math.cos(p)*.1;};
