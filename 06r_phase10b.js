// =====================================================================
//  FASE 10 (b) · MODELOS MÁS TERRORÍFICOS, TORRE Y SERPIENTE,
//  CRIATURAS ACUÁTICAS LIBRES, ARMAS ENTERRADAS Y MONTAÑAS LEJANAS
// =====================================================================
function wrapBuild(id,fn){const T=ET[id];if(!T||T._wb)return;const b=T.build;T.build=v=>{const R=b(v);try{fn(R);}catch(err){}return R;};T._wb=1;}
const grow=(R,k)=>{R.g.scale.multiplyScalar(k);R.hc*=k;R.hb*=k;R.r*=k;};
function monsterUpgrades(){
  wrapBuild('hombrelobo',R=>{R.torso.scale.set(1.28,1.12,1.25);for(const A of[R.RA,R.LA]){A.a.scale.setScalar(1.22);A.a.position.x*=1.2;}R.head.scale.setScalar(1.12);
    const dk=eM('#1a1412');for(let i=0;i<10;i++)mesh(Cone(.07,.42,4),dk,(i%2?.1:-.1),.9-i*.08,-.3+i*.02,R.torso,-1.5,0,(i%2?.2:-.2));grow(R,1.14);});
  wrapBuild('lobo',R=>{const fang=std('#f4eedc',0,.3);for(const s of[-1,1])mesh(Cone(.016,.09,4),fang,s*.04,-.08,.3,R.head,PI,0,0,false);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff3010,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));sp.position.set(0,.07,.14);sp.scale.set(.3,.12,1);R.head.add(sp);grow(R,1.1);});
  wrapBuild('salamandra',R=>{const dk=eM('#14060a'),gl=new THREE.MeshBasicMaterial({color:0xffa030});for(let i=0;i<12;i++){mesh(Cone(.07,.34,4),dk,0,.3,.75-i*.13,R.body,-.6,0,0).scale.set(.5,1,1.3);if(i%2)mesh(Sph(.04,5,4),gl,(i%4?.2:-.2),.24,.75-i*.13,R.body,0,0,0,false);}grow(R,1.15);});
  wrapBuild('ignar',R=>{const horn=std('#1a1210',.2,.4),glow=new THREE.MeshBasicMaterial({color:0xffb030}),claw=std('#2a1a14',.3,.35);
    for(let i=0;i<7;i++){const a=(i/6-.5)*2.2;mesh(taperG([[0,0,0],[Math.sin(a)*.3,.35,-.25],[Math.sin(a)*.55,.55,-.75]],.1,.01,8,5),horn,Math.sin(a)*.3,.3,-.25,R.head);}
    for(const l of R.legs)for(let k=-2;k<=2;k++)mesh(taperG([[0,0,0],[k*.05,-.05,.16],[k*.09,-.18,.3]],.06,.006,6,5),claw,k*.1,-1.42,.36,l);
    for(let i=0;i<14;i++)mesh(taperG([[0,0,0],[.15,.1,-.3],[.05,.2,-.6]],.05,.01,4,4),glow,(i%2?.9:-.9)*.95,Math.sin(i)*.5,1.3-i*.2,R.body,0,0,0,false);
    for(const w of[R.wingL,R.wingR]){const f=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5010,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));f.scale.set(4,2,1);f.position.x=(w===R.wingL?1.5:-1.5);w.add(f);}
    const cr=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff7020,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));cr.scale.set(2.2,2.2,1);cr.position.set(0,.2,.6);R.head.add(cr);grow(R,1.25);});
  wrapBuild('entmaldito',R=>{const th=std('#1a120c',0,.6),gl=0xff4a10,skull=std('#d8d0b8',0,.6);
    for(let i=0;i<40;i++){const a=R1()*TAU,y=-1+R1()*4;mesh(taperG([[0,0,0],[Math.cos(a)*.25,.08,Math.sin(a)*.25],[Math.cos(a)*.5,.2,Math.sin(a)*.5]],.07,.004,4,4),th,Math.cos(a)*.85,y,Math.sin(a)*.8,R.body);}
    for(const s of[-1,1]){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:gl,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false}));sp.position.set(s*.28,.15,.2);sp.scale.setScalar(.8);R.head.add(sp);}
    for(let i=0;i<4;i++){const sk=grp();sk.position.set(Math.cos(i*1.6)*1.1,2.6,Math.sin(i*1.6)*1.1);R.body.add(sk);mesh(taperG([[0,.6,0],[0,.3,0],[0,0,0]],.01,.01,3,3),eM('#3a2a1a'),0,0,0,sk);skull(sk,skull,1.1,0xff4a10);}
    grow(R,1.45);});
}

// ====================== LICHE · SEÑOR DE LOS ESPECTROS ======================
function mkLiche(){const g=grp(),cloth=vM('#121016',{side:THREE.DoubleSide}),cloth2=eM('#0a080c'),bone=vM('#8a8478'),void_=basic(0x000000),eye=0x60e0ff,wood=vM('#1a1410');
  const body=grp();g.add(body);
  // manto alto y raído que flota, con jirones colgando
  const cl=new THREE.CylinderGeometry(.34,.75,2.4,24,8,true);bend(cl,(x,y,z)=>{const a=Math.atan2(x,z),k=1+Math.sin(a*9+y*2)*.08;let yy=y;if(y<-1)yy=y-Math.abs(Math.sin(a*13))*.45-(Math.sin(a*5)>.3?.25:0);return [x*k,yy,z*k];});
  vcol(cl,(x,y,z)=>.55+.5*Math.abs(Math.sin(Math.atan2(x,z)*9))*clamp((y+1.2)/2.4,0,1));mesh(cl,cloth,0,1.5,0,body,0,0,0,false);
  for(let i=0;i<22;i++){const a=i/22*TAU,r=.62+R1()*.12;mesh(taperG([[0,0,0],[Math.cos(a)*.15,-.5,Math.sin(a)*.15],[Math.cos(a)*.1,-1.0-R1()*.4,Math.sin(a)*.1]],.06,.008,6,3),cloth2,Math.cos(a)*r,.4,Math.sin(a)*r,body,0,0,0,false);}
  // capucha enorme con vacío y una mandíbula pálida apenas visible
  const head=grp();head.position.y=2.75;body.add(head);
  const hood=new THREE.SphereGeometry(.42,18,12,PI/2+.7,TAU-1.4,0,PI*.78);bend(hood,(x,y,z)=>[x*1,y*1.25+(z<-.1?-.05:0),z<0?z*1.25:z]);vcol(hood,(x,y,z)=>.5+.4*Math.abs(Math.sin(x*12+y*5)));mesh(hood,cloth,0,0,-.05,head,-.15,0,0,false);
  mesh(Sph(.33,12,10),void_,0,-.05,-.04,head,0,0,0,false);
  const jw=grp();jw.position.set(0,-.2,.18);jw.scale.setScalar(.8);head.add(jw);mesh(loftG([[-.05,0,.08,.02],[.08,-.03,.06,.025]],8),bone,0,0,0,jw);for(let i=0;i<6;i++)mesh(Box(.015,.02,.012),bone,(i-2.5)*.022,.02,.1,jw,0,0,0,false);
  for(const s of[-1,1]){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:eye,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));sp.position.set(s*.09,.02,.2);sp.scale.setScalar(.22);head.add(sp);}
  // brazos: mangas anchas y manos putrefactas de dedos largos
  const arm=s=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.4,2.3,0);body.add(a);const sl=new THREE.CylinderGeometry(.1,.26,.85,14,3,true);bend(sl,(x,y,z)=>[x,y<-.3?y-Math.abs(Math.sin(Math.atan2(x,z)*5))*.18:y,z]);vcol(sl,.7);mesh(sl,cloth,0,-.42,0,a,0,0,0,false);
    const w=grp();w.position.y=-.95;a.add(w);mesh(loftG([[-.06,0,.05,.025],[.06,0,.055,.025]],8),bone,0,0,0,w,PI/2,0,0);
    for(let k=0;k<4;k++)mesh(taperG([[0,0,0],[(k-1.5)*.04,-.14,.04],[(k-1.5)*.06,-.32,.12],[(k-1.5)*.05,-.4,.2]],.014,.004,8,4),bone,(k-1.5)*.025,-.06,.02,w);
    mesh(taperG([[0,0,0],[-s*.08,-.08,.06],[-s*.12,-.2,.12]],.014,.004,6,4),bone,-s*.05,-.03,.03,w);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const st=grp();RA.w.add(st);mesh(vcol(taperG([[0,0,-.9],[0,.06,.3],[.05,-.05,1.2],[0,0,1.6]],.04,.03,10,6),(x,y,z)=>.7+.3*Math.sin(z*25)),wood,0,0,0,st);
  for(let k=0;k<5;k++){const a=k/5*TAU;mesh(taperG([[0,0,1.5],[Math.cos(a)*.16,Math.sin(a)*.16,1.65],[Math.cos(a)*.05,Math.sin(a)*.05,1.85]],.02,.004,6,4),wood,0,0,0,st);}
  mesh(Sph(.09,10,8),basic(eye),0,0,1.7,st,0,0,0,false);const og=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:eye,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));og.position.z=1.7;og.scale.set(1,1,1);st.add(og);
  const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x4080ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));hg.scale.set(.7,.7,1);LA.w.add(hg);
  return {g,body,head,RA,LA,mats:[cloth,bone],hc:1.9,hb:3.4,r:.8,float:.9};}

// ====================== SERPIENTE DE LA TORRE ======================
function mkSerpiente(){const g=grp(),sc=vM('#2e4a24'),bel=vM('#c8b878'),dk=eM('#14200e'),fang=std('#f4f0e0',0,.25),claw=std('#1a1410',.2,.35),hood=vM('#3a5a2a',{side:THREE.DoubleSide});
  const pat=(x,y,z)=>{if(y<-.25)return [1.5,1.4,1.1];const d=Math.abs(Math.sin(z*3.2+Math.abs(x)*4))<.25?.45:1;return (y>.5?.75:1)*d*(.85+.25*Math.sin(x*20+z*15));};
  const N=24,segs=[];for(let i=0;i<N;i++){const r=i<5?.95+i*.06:1.25*(1-(i-5)/(N-5)*.85)+.08;const sg=grp();g.add(sg);
    mesh(vcol(Sph(r,16,12),pat),sc,0,0,0,sg).scale.set(1,.82,1.45);mesh(vcol(Sph(r*.86,12,8),pat),bel,0,-r*.22,0,sg).scale.set(.9,.6,1.4);
    if(i%2===0&&i<N-2)mesh(Cone(r*.18,r*.7,4),dk,0,r*.78,0,sg,-.4,0,0).scale.set(.4,1,1.4);sg.userData.r=r;segs.push(sg);}
  // brazos con garras en el pecho
  const arms=[];for(const s of[-1,1]){const a=grp();a.position.set(s*.95,-.1,.3);segs[3].add(a);mesh(vcol(taperG([[0,0,0],[s*.45,-.2,.2],[s*.7,-.55,.35]],.3,.2,8,8),pat),sc,0,0,0,a);
    const el=grp();el.position.set(s*.7,-.55,.35);a.add(el);mesh(vcol(taperG([[0,0,0],[0,-.3,.35],[0,-.45,.6]],.2,.14,8,8),pat),sc,0,0,0,el);
    for(let k=-1;k<=1;k++)mesh(taperG([[0,0,0],[k*.08,-.08,.2],[k*.12,-.25,.38]],.06,.006,8,5),claw,k*.09,-.45,.6,el);arms.push({a,el,s});}
  // cabeza de cobra con capucha, cuernos y colmillos
  const head=grp();g.add(head);
  mesh(vcol(loftG([[-.4,0,.5,.38],[0,.06,.62,.42],[.45,.02,.5,.32],[.85,-.04,.32,.2],[1.05,-.06,.15,.1]],16),pat),sc,0,0,0,head);
  const hsh=new THREE.Shape();hsh.moveTo(-1.6,-.6);hsh.quadraticCurveTo(-2.1,.8,-.4,1.5);hsh.lineTo(.4,1.5);hsh.quadraticCurveTo(2.1,.8,1.6,-.6);hsh.lineTo(0,-.3);const hg=new THREE.ShapeGeometry(hsh,10);vcol(hg,(x,y,z)=>Math.abs(Math.sin(x*3+y*2))<.3?.5:1);
  const hd=mesh(hg,hood,0,-.2,-.55,head,-.25,0,0,false);
  const jaw=grp();jaw.position.set(0,-.3,.1);head.add(jaw);mesh(vcol(loftG([[-.3,0,.45,.12],[.4,-.03,.36,.1],[.9,-.03,.16,.06]],12),[1.5,1.4,1.1]),sc,0,0,0,jaw);mesh(loftG([[-.1,.08,.32,.04],[.7,.06,.14,.03]],10),std('#6a1420',0,.4),0,0,0,jaw);
  for(const s of[-1,1]){mesh(taperG([[0,0,0],[0,-.18,.05],[0,-.4,.0]],.06,.006,6,5),fang,s*.22,-.12,.82,head);eyeBall(head,s*.38,.2,.55,.11,0xffd020,true);mesh(Box(.3,.08,.2),dk,s*.36,.32,.55,head,0,0,-s*.3);
    mesh(taperG([[0,0,0],[s*.15,.3,-.4],[s*.2,.4,-.9]],.11,.01,8,5),std('#2a2018',0,.4),s*.32,.3,-.15,head);}
  const tongue=grp();tongue.position.set(0,-.12,.9);head.add(tongue);for(const s of[-1,1])mesh(taperG([[0,0,0],[0,0,.4],[s*.1,0,.6]],.025,.006,6,4),std('#a0102a',0,.4),0,0,0,tongue);
  return {g,head,jaw,tongue,segs,arms,mats:[sc,bel],hc:3.2,hb:6.4,r:2.6};}
function animSerp(e,dt,s,amt,st){const R=e.R,g=R.g;g.updateMatrixWorld(true);
  if(!e.trail){e.trail=[];for(let i=0;i<80;i++)e.trail.push({x:e.x-Math.sin(e.yaw)*i*.45,z:e.z-Math.cos(e.yaw)*i*.45});}
  const f=e.trail[0];if(Math.hypot(e.x-f.x,e.z-f.z)>.3){e.trail.unshift({x:e.x,z:e.z});if(e.trail.length>140)e.trail.pop();}
  const rest=st==='idle'||st==='home',raise=rest?.6:1;const sp=1.25;let k=0,acc=0;const inv=new THREE.Matrix4().copy(g.matrixWorld).invert();const wv=new THREE.Vector3(),wv2=new THREE.Vector3();
  const pt=d=>{let a=0;for(let i=0;i<e.trail.length-1;i++){const p=e.trail[i],q=e.trail[i+1],l=Math.hypot(q.x-p.x,q.z-p.z);if(a+l>=d){const t=(d-a)/Math.max(l,1e-4);return {x:lerp(p.x,q.x,t),z:lerp(p.z,q.z,t)};}a+=l;}return e.trail[e.trail.length-1];};
  R.segs.forEach((sg,i)=>{const p=pt(i*sp+.4),wig=Math.sin(time*3-i*.6)*.35*(i>4?1:0)*(.3+amt);const gy=heightAt(p.x,p.z);const lift=i<5?(5-i)*.85*raise:0;
    wv.set(p.x+Math.cos(e.yaw)*wig,gy+sg.userData.r*.75+lift,p.z-Math.sin(e.yaw)*wig);sg.position.copy(wv).applyMatrix4(inv);
    const p2=pt(Math.max(0,i*sp-.6));wv2.set(p2.x,heightAt(p2.x,p2.z)+sg.userData.r*.75+(i<5?(5-i+.7)*.85*raise:0),p2.z);sg.lookAt(wv2);});
  // cabeza: se lanza al morder y mira al jugador
  const hb=R.segs[0].position;let fw=1.2,hy=1.2;if(st==='bitew'){fw=.3;hy=1.8;}else if(st==='bite'){fw=4.2;hy=.2;}else if(st==='spitw'){fw=.8;hy=2.2;}
  R.head.position.lerp(new THREE.Vector3(hb.x,hb.y+hy,hb.z+fw),1-Math.exp(-(st==='bite'?22:8)*dt));R.head.rotation.x=lerp(R.head.rotation.x,st==='bite'?.35:st==='spitw'?-.35:Math.sin(time*1.4)*.08,dt*8);
  R.jaw.rotation.x=lerp(R.jaw.rotation.x,st==='bitew'||st==='spitw'?.9:st==='bite'?.1:.06,dt*14);R.tongue.position.z=.9+Math.max(0,Math.sin(time*7))*(rest?.35:.15);R.tongue.scale.setScalar(rest?1:.6);
  R.arms.forEach(A=>{const up=st==='clawq'?-1.6:st==='claw'?.6:Math.sin(time*2+A.s)*.12;A.a.rotation.x=lerp(A.a.rotation.x,up,dt*12);A.el.rotation.x=lerp(A.el.rotation.x,st==='clawq'?-.8:st==='claw'?.4:-.2,dt*12);});}
AI.serpiente=function(e,dt){if(baseStates(e,dt))return;const f=e.hp<e.maxHp*.5?1.35:1;e.cl=(e.cl==null?2:e.cl)-dt;e.sp=(e.sp==null?4:e.sp)-dt;e.tl=(e.tl==null?6:e.tl)-dt;
  const fx=Math.sin(e.yaw),fz=Math.cos(e.yaw),dx=P.pos.x-e.x,dz=P.pos.z-e.z,behind=(dx*fx+dz*fz)/Math.max(.1,e.d)<-.25;
  if(e.state==='chase'){if(behind&&e.d<10&&e.tl<=0){e.state='tailw';e.t=.7/f;halt(e);aoeAt(e.x,e.z,10,.7/f,e.dmg*.9,{kb:14,col:[.3,.5,.2]});e.tl=rr(6,9);}
    else if(e.d<6.5&&e.cd<=0){e.state='bitew';e.t=.6/f;halt(e);facePlayer(e);}else if(e.d<5.5&&e.cl<=0){e.state='clawq';e.t=.45/f;halt(e);facePlayer(e);}
    else if(e.d>7&&e.sp<=0){e.state='spitw';e.t=.8/f;halt(e);facePlayer(e);}else goTo(e,P.pos.x,P.pos.z,e.T.speed*f);}
  else if(e.state==='bitew'){halt(e);facePlayer(e);if(e.t<=0){e.state='bite';e.t=.35;if(frontHit(e,7.5,.35,e.dmg*1.3,9))stApply('poison',{t:7,dmg:.02});CAMS(.3);}}
  else if(e.state==='clawq'){halt(e);facePlayer(e);if(e.t<=0){e.state='claw';e.t=.3;if(frontHit(e,6,.0,e.dmg,10))stApply('bleed',{t:5});}}
  else if(e.state==='spitw'){halt(e);facePlayer(e);if(e.t<=0){eProj(e,{col:0x7aff30,spd:17,dmg:.55,n:f>1?5:3,spread:.6,y:4,onHit:()=>stApply('poison',{t:5,dmg:.016})});for(let i=0;i<(f>1?3:2);i++)aoeAt(P.pos.x+rr(-3,3),P.pos.z+rr(-3,3),2.2,1+i*.25,e.dmg*.5,{col:[.4,.9,.2],onHit:()=>stApply('poison',{t:4,dmg:.012})});e.state='rec';e.t=.5;e.sp=rr(5,8)/f;}}
  else if(e.state==='tailw'){halt(e);if(e.t<=0){e.state='rec';e.t=.4;CAMS(.5);}}
  else if(e.state==='bite'||e.state==='claw'){halt(e);if(e.t<=0){e.state='rec';e.t=.55;if(e.state==='rec'){e.cd=rr(1.6,2.6)/f;e.cl=rr(2,3.5)/f;}}}
  else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}};
ET.serpiente={name:'Vharzul, la Serpiente del Vigía',build:mkSerpiente,hp:7200,dmg:46,speed:4.2,xp:3000,aggro:16,poise:true,mini:true,key:'serpiente',ai:'serpiente',anim:animSerp,turn:2.6,leash:22,respawn:400,ref:40,minL:40,zone:'Cima de la Torre del Vigía',beh:'Una serpiente colosal con garras que custodia la cima de la torre. Muerde con veneno mortal, desgarra con sus garras, escupe ácido y barre con la cola a quien la rodea.',tip:'Nunca te quedes detrás de ella: su coletazo es enorme. Cuando echa la cabeza atrás va a morder: esquiva hacia un lado.',drops:[['escama',4,8,1],['cristal',3,5,1],['esencia',3,5,1]]};
ET_IDS3.push('serpiente');

// ====================== TORRE DEL VIGÍA ======================
function buildTower(){const T=TW,B=T.B===null?(T.B=heightRaw(T.x+T.R*.75,T.z)+.05):T.B,G=new THREE.Group();scene.add(G);addCull(G,T.x,T.z,420);
  const floorM=vM('#7a746a',{side:THREE.DoubleSide}),wallM=vM('#8e877c'),capM=vM('#6a645a');realSkin(floorM,10);realSkin(wallM,9);realSkin(capM,9);
  const rad=v=>T.R-T.w*v,P2=(v,r,y)=>[T.x+Math.cos(TAU*v)*r,y,T.z+Math.sin(TAU*v)*r],stoneC=(x,y,z)=>.75+.35*Math.abs(Math.sin(x*1.3+z*.9)*Math.cos(y*1.7));
  // rampa en espiral
  {const pos=[],idx=[],n=T.U*90;for(let i=0;i<=n;i++){const u=i/n*T.U,y=B+T.rise*u+.03;pos.push(...P2(u,rad(u),y),...P2(u,rad(u+1)+.05,y));if(i<n){const a=i*2;idx.push(a,a+2,a+1,a+1,a+2,a+3);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();vcol(g,(x,y,z)=>{const q=Math.floor(x*.8)+Math.floor(z*.8);return q%2?.85:1;});const m=new THREE.Mesh(g,floorM);m.receiveShadow=true;G.add(m);}
  // plataforma de la cima
  {const pos=[T.x,B+T.rise*T.U+.03,T.z],idx=[],n=90;for(let i=0;i<=n;i++){const v=T.U+i/n;pos.push(...P2(v,rad(v)+.05,B+T.rise*T.U+.03));if(i<n)idx.push(0,i+2,i+1);}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();vcol(g,(x,y,z)=>{const r=Math.hypot(x-T.x,z-T.z);return Math.abs(Math.sin(r*1.2))<.08?.6:.95;});const m=new THREE.Mesh(g,floorM);m.receiveShadow=true;G.add(m);}
  // muros entre vueltas (con parapeto) y fachada exterior
  {const parts=[];const n=(T.U+1)*110;let prev=null;for(let i=0;i<=n;i++){const v=i/n*(T.U+1),r=rad(v),yb=B+T.rise*Math.max(0,v-1)-(v<1?1.5:0),yt=B+T.rise*Math.min(v,T.U)+1.15;
      const cur=[P2(v,r+.35,yb),P2(v,r+.35,yt),P2(v,r-.35,yt),P2(v,r-.35,yb)];if(prev){const q=(a,b,c,d)=>parts.push(a,b,c,a,c,d);q(prev[0],cur[0],cur[1],prev[1]);q(prev[1],cur[1],cur[2],prev[2]);q(prev[2],cur[2],cur[3],prev[3]);}prev=cur;}
    const pos=[];parts.forEach(p=>pos.push(...p));const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.computeVertexNormals();vcol(g,(x,y,z)=>stoneC(x,y,z)*(Math.abs(Math.sin(y*2.2))<.07?.6:1));
    const m=new THREE.Mesh(g,wallM);m.castShadow=true;m.receiveShadow=true;G.add(m);}
  // almenas
  {const L=[];for(let v=.08;v<T.U+1;v+=1.6/(TAU*rad(v))){const r=rad(v),y=B+T.rise*Math.min(v,T.U)+1.15;const q=Math.floor(v*TAU*rad(v)/1.6);if(q%2)continue;const p=P2(v,r,y+.35);const geo=Box(.95,.7,.8);geo.rotateY(-TAU*v);geo.translate(...p);L.push(part(geo,'#ffffff'));}
    const m=new THREE.Mesh(merge(L),capM);m.castShadow=true;G.add(m);}
  // torreón central con faro
  {const top=B+T.rise*T.U,k=new THREE.Mesh(vcol(new THREE.CylinderGeometry(3,3.4,15,20,6),stoneC),wallM);k.position.set(T.x,top+7.5,T.z);k.castShadow=true;G.add(k);
    for(let i=0;i<10;i++){const a=i/10*TAU;mesh(Box(1,1.1,.9),capM,T.x+Math.cos(a)*3,top+15.5,T.z+Math.sin(a)*3,G,0,-a,0);}
    const fire=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa040,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));fire.position.set(T.x,top+17,T.z);fire.scale.set(9,11,1);G.add(fire);TW.fire=fire;
    const L=new THREE.PointLight(0xffa050,2.2,60,1.6);L.position.set(T.x,top+17,T.z);G.add(L);TW.light=L;addCircle(T.x,T.z,3.4);
    for(let i=0;i<4;i++){const a=i/4*TAU+.4;mesh(new THREE.PlaneGeometry(1.2,3),std('#7a1a1a',0,.8,{side:THREE.DoubleSide}),T.x+Math.cos(a)*3.15,top+11,T.z+Math.sin(a)*3.15,G,0,-a+PI/2,0,false);}}
  // antorchas a lo largo de la rampa
  for(let v=.15;v<T.U+.9;v+=.125){const r=rad(v)-.1,y=B+T.rise*Math.min(v,T.U)+1.9;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff8a30,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}));s.position.set(...P2(v,r,y));s.scale.set(1.4,1.8,1);G.add(s);}
  // puerta de entrada
  {const r0=T.R-T.w*.5,p=P2(0,r0,B);const arch=new THREE.Group();arch.position.set(p[0],B,p[2]);G.add(arch);for(const s of[-1,1])mesh(Box(1,6,1),wallM,s*(T.w*.5+.3),3,0,arch);mesh(Box(T.w+1.6,1,1.1),wallM,0,6.3,0,arch);arch.rotation.y=PI/2;}
  // colisiones: un muro continuo de círculos sobre la curva de la espiral
  for(let v=.06;v<T.U+.92;){const r=rad(v);const p=P2(v,r,0);addCircle(p[0],p[2],.6);v+=1.1/(TAU*Math.max(r,4));}
  G.traverse(o=>{if(o.isMesh)o.matrixAutoUpdate=false,o.updateMatrix();});}

// ====================== CRIATURAS ACUÁTICAS MÁS LIBRES ======================
function aquaWander(e,dt){e.awt=(e.awt||0)-dt;if(!e.aw||e.awt<=0||Math.hypot(e.aw.x-e.x,e.aw.z-e.z)<1.5){for(let i=0;i<14;i++){const a=RND()*TAU,r=rr(4,22),x=e.home.x+Math.cos(a)*r,z=e.home.z+Math.sin(a)*r;if(heightAt(x,z)<-.8){e.aw={x,z};break;}}e.awt=rr(3,7);}
  if(e.aw){const sp=e.T.speed*(.35+.25*Math.sin(time*.7+e.phase));const dx=e.aw.x-e.x,dz=e.aw.z-e.z,l=Math.hypot(dx,dz)||1;const ty=Math.atan2(dx,dz);e.fy=angLerp(e.fy,ty,1-Math.exp(-2*dt));e.vx=lerp(e.vx,Math.sin(e.fy)*sp,dt*2);e.vz=lerp(e.vz,Math.cos(e.fy)*sp,dt*2);}}
function aquaWrap(k){const f=AI[k];if(!f||f._aq)return;const g=function(e,dt){if((e.state==='idle'||e.state==='home')&&!e.T.boss){if(e.state==='home'&&Math.hypot(e.x-e.home.x,e.z-e.home.z)>30){return f(e,dt);}aquaWander(e,dt);if(canAggro(e))goChase(e);return;}return f(e,dt);};g._aq=1;g._w=f._w;AI[k]=g;}
function aquaAnim(e,dt){const R=e.R,sp=Math.hypot(e.vx,e.vz);if(e.type==='pirana'){if(R.tail)R.tail.rotation.y=Math.sin(time*(8+sp*3)+e.phase)*.55;if(R.body)R.body.rotation.y=-Math.sin(time*(8+sp*3)+e.phase)*.12;if(R.jaw)R.jaw.rotation.x=e.state==='chase'?.25+Math.sin(time*9)*.15:.05;}
  else if((e.type==='pulpo'||e.type==='calamar')&&R.body){const p=Math.sin(time*2.4+e.phase);R.body.scale.set(1+p*.05,1-p*.06,1+p*.05);R.body.rotation.x=-Math.min(.5,sp*.08);}}

// ====================== ARMAS ANCESTRALES ENTERRADAS ======================
const BURIED={espadachin:{n:'Excalibur del Rey Olvidado',ic:'👑',dmg:3.4,crit:.32,reach:1.3,fx:['burn','slow','stun'],tint:0xffd860,price:7000,lv:25,d:'La espada del primer rey de la isla. +240% de daño, quema, ralentiza y aturde.'},
  arquera:{n:'Arco del Cazador de Estrellas',ic:'🌠',dmg:3.3,crit:.38,reach:0,fx:['fireboom','poison'],tint:0x9adfff,price:7500,lv:25,d:'Sus flechas caen como estrellas: +230% de daño, explotan y envenenan.'},
  mago:{n:'Báculo del Primer Archimago',ic:'🔮',dmg:3.4,crit:.3,reach:0,fx:['burn','stun','slow'],tint:0xd080ff,price:8000,lv:25,d:'El báculo que selló a los dragones: +240% de daño, quema, aturde y ralentiza.'},
  troll:{n:'Martillo del Titán de Piedra',ic:'🔨',dmg:3.6,crit:.25,reach:1.1,fx:['stun','fireboom'],tint:0xff9a40,price:8500,lv:25,d:'Forjado por titanes: +260% de daño, aturde y hace estallar el suelo.'}};
const DIG={};
function buildAncestral(){CLASS_IDS.forEach(id=>{const H=HEROES[id],B=BURIED[id];WEAPONS[id][7]=Object.assign({m:5,buried:true},B);ITEMS['mapa_'+id]=['Mapa: '+B.n,'🗺️'];
  const src=5;H.tiers[7]=[];H.tierRefs[7]={};const cache=new Map();
  H.tiers[src].forEach(o=>{const c=o.clone(true);c.traverse(q=>{if(q.material){if(!cache.has(q.material)){const m=tintMat(q.material,B.tint);if(m.emissive)m.emissive=new THREE.Color(B.tint).multiplyScalar(.35);cache.set(q.material,m);}q.material=cache.get(q.material);}});
    c.scale.multiplyScalar(1.1);o.parent.add(c);H.tiers[7].push(c);for(const key in H.tierRefs[src]){const pth=pathTo(o,H.tierRefs[src][key]);if(pth){let q=c;for(const i of pth)q=q.children[i];H.tierRefs[7][key]=q;}}
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:B.tint,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(1.1,1.1,1);gl.position.z=id==='mago'?1.6:.7;c.add(gl);c.visible=false;});
  if(PROG[id].w===7)setTier(H,7);});}
function buildDigSpots(){const ids=CLASS_IDS.slice();let k=0;for(let i=0;i<3000&&k<ids.length;i++){const a=(k/ids.length)*TAU+R1()*1.2,r=150+R1()*200,x=Math.cos(a)*r,z=Math.sin(a)*r,h=heightAt(x,z);
    if(h<2||h>16||reserved(x,z)||cursedW(x,z)>.1||Math.hypot(x-VOLC.x,z-VOLC.z)<VOLC.r*1.3||pathW(x,z)>.1)continue;const id=ids[k++];
    const G=new THREE.Group();G.position.set(x,h,z);scene.add(G);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.6,1.2,60,12,1,true),new THREE.MeshBasicMaterial({color:BURIED[id].tint,transparent:true,opacity:.25,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));beam.position.y=30;G.add(beam);
    const xm=std('#7a1010',0,.8);mesh(Box(2.2,.06,.35),xm,0,.08,0,G,0,PI/4,0,false);mesh(Box(2.2,.06,.35),xm,0,.08,0,G,0,-PI/4,0,false);mesh(Cyl(1.2,1.4,.15,12),eM('#4a3424'),0,.02,0,G,0,0,0,false);
    DIG[id]={x,z,G};
    INTERACT.push({x,z,r:3,ic:'⛏️',label:'CAVAR',hint:'Cavar en busca del tesoro',fn:()=>digAt(id)});}}
function digAt(id){const B=BURIED[id];if(PROG[id].w===7){showMsg('Aquí ya no queda nada.',1.2);return;}if(!(INV['mapa_'+id]>0)){showMsg('La tierra parece removida… sin el mapa del mercader no sabes dónde cavar.',2);return;}
  INV['mapa_'+id]=0;PROG[id].w=7;setTier(HEROES[id],7);if(id===P.cls){setTier(P.H,7);refreshStats();setHeroHUD();}CAMS(.6);const D=DIG[id];
  for(let i=0;i<120;i++)emit(sparks,D.x+rr(-1,1),heightAt(D.x,D.z)+rr(0,3),D.z+rr(-1,1),rr(-3,3),rr(2,9),rr(-3,3),1.4,1,.85,.35,6,1);foeSlam(D.x,D.z,2);
  showMsg(`⛏️ ¡Has desenterrado <b>${B.ic} ${B.n}</b>!<br><small>Arma ancestral para ${CLASSES[id].name}</small>`,3.5);toast('⭐ '+B.n,'g');saveSoon();}
function updDig(){for(const id in DIG){const D=DIG[id];D.G.visible=(INV['mapa_'+id]>0)&&PROG[id].w!==7;}}
// pestaña de mapas en la tienda
SHOP_TABS.splice(4,0,['mapas','🗺️ Mapas del tesoro']);
{const _rs=renderShop;renderShop=function(){const saved={};CLASS_IDS.forEach(id=>{saved[id]=WEAPONS[id][7];if(WEAPONS[id].length>7)WEAPONS[id].length=7;});
  try{if(shopTab!=='mapas'||shopM.craft){_rs();return;}_rs();const body=$('shopBody');
    body.innerHTML=`<p class="sub">Cuatro armas ancestrales yacen enterradas en los bosques de la isla. Compra el mapa, ve al lugar marcado con un haz de luz y pulsa <b>CAVAR</b>. Son muy caras: necesitas nivel ${BURIED.espadachin.lv} con ese héroe.</p><div class="wgrid">${CLASS_IDS.map(id=>{const B=BURIED[id],own=PROG[id].w===7,has=INV['mapa_'+id]>0,lvOK=PROG[id].lvl>=B.lv;
      return `<div class="wcard legend ${own?'eq':''}"><div class="wic">${B.ic}</div><b>${B.n}</b><p>${B.d}</p><div class="skl">${CLASSES[id].icon} Para: ${CLASSES[id].name}</div>${own?'<div class="tag ok">✔ Desenterrada</div>':has?'<div class="tag ok">🗺️ Mapa comprado · busca el haz de luz</div>':`<div class="costs"><span class="cost ${INV.oro>=B.price?'ok':'no'}">🪙 ${B.price}</span><span class="cost ${lvOK?'ok':'no'}">⭐ Nv ${B.lv}</span></div><button class="buy" data-map="${id}" ${INV.oro>=B.price&&lvOK?'':'disabled'}>Comprar mapa</button>`}</div>`;}).join('')}</div>`;
    body.querySelectorAll('button[data-map]').forEach(b=>b.onclick=()=>{const id=b.dataset.map,B=BURIED[id];if(INV.oro<B.price||PROG[id].lvl<B.lv)return;INV.oro-=B.price;INV['mapa_'+id]=1;toast('🗺️ Mapa: '+B.n,'g');showMsg('🗺️ Busca el <b>haz de luz</b> en el bosque y pulsa CAVAR',2.5);saveSoon();renderShop();});
  }finally{CLASS_IDS.forEach(id=>{if(saved[id])WEAPONS[id][7]=saved[id];});}};}

// ====================== MONTAÑAS LEJANAS ======================
function buildFarMountains(){const parts=[];for(let i=0;i<70;i++){const a=i/70*TAU+R1()*.05,r=760+R1()*160,h=60+R1()*140,w=90+R1()*110;const g=new THREE.ConeGeometry(w,h,7,3);
    const p=g.attributes.position;for(let k=0;k<p.count;k++){const y=p.getY(k);if(y>-h/2+1&&y<h/2-1){p.setX(k,p.getX(k)*(1+Math.sin(k*7.1)*.15));p.setZ(k,p.getZ(k)*(1+Math.cos(k*5.3)*.15));}}
    g.translate(Math.cos(a)*r,h/2-12,Math.sin(a)*r);vcol(g,(x,y,z)=>{const t=clamp(y/220,0,1);return t>.55?[.55,.55,.68]:[.12+t*.2,.11+t*.18,.2+t*.25];});parts.push(g.index?g.toNonIndexed():g);}
  const P0=[],C=[];parts.forEach(g=>{P0.push(...g.attributes.position.array);C.push(...g.attributes.color.array);});const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,fog:false}));m.frustumCulled=false;m.renderOrder=-1;scene.add(m);FARMTN=m;}
let FARMTN=null;

// ====================== MONTAJE ======================
function spawnWorld10(){monsterUpgrades();for(const k in AI)wrapAI(k);['pirana','pulpo','calamar'].forEach(aquaWrap);
  ET.liche.name='Liche, Señor de los Espectros';ET.liche.hp=Math.round(ET.liche.hp*1.4);
  const top=TW.B+TW.rise*TW.U;const s=spawnEnemy('serpiente',TW.x+5,TW.z,40,{noVar:true});s.home={x:TW.x+5,z:TW.z};
  buildDigSpots();}
function updPhase10(dt){updAOE(dt);updTmpLava(dt);updDig();if(TW.fire){const k=9+Math.sin(time*9)*.8;TW.fire.scale.set(k,k*1.2,1);TW.light.intensity=2+Math.sin(time*11)*.3;}
  for(const e of ENEMIES){if(e.state==='dead'||e.state==='gone'||!e.R.g.visible)continue;if(e.T.swim)aquaAnim(e,dt);
    if(e.type==='ignar'&&RND()<.5)emit(soft,e.x+rr(-2,2),e.y+rr(1,5),e.z+rr(-2,2),rr(-.5,.5),rr(1,3),rr(-.5,.5),.8,1,.45,.1,-.5,1);
    if(e.type==='liche'&&RND()<.4)emit(soft,e.x+rr(-1,1),e.y+rr(0,1),e.z+rr(-1,1),rr(-.3,.3),rr(-.2,.3),rr(-.3,.3),1.2,.25,.3,.4,0,1);}}
