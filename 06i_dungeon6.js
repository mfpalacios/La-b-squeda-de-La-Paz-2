// =====================================================================
//  FASE 6 · MAZMORRA-CASTILLO (muros, antorchas, cadenas) · VAMPIROS Y LICHES
// =====================================================================
function mkVampiro(){const g=grp(),skin=std('#d8d0d8',0,.6),suit=eM('#18121c'),vest=eM('#6a0a14'),hair=std('#0a0808',0,.5),capeO=std('#0a0608',0,.8,{side:THREE.DoubleSide}),capeI=std('#7a0a18',0,.7,{side:THREE.DoubleSide}),eye=basic(0xff1020),gold=std('#c8a040',.7,.3);
  const hips=grp();hips.position.y=1.02;g.add(hips);mesh(Box(.36,.22,.22),suit,0,0,0,hips);
  const torso=grp();torso.position.y=.1;hips.add(torso);mesh(Box(.44,.6,.26),suit,0,.34,0,torso);mesh(Box(.24,.5,.02),vest,0,.34,.135,torso);mesh(Sph(.05,8,6),gold,0,.56,.15,torso);
  const head=grp();head.position.y=.82;torso.add(head);mesh(Cyl(.06,.07,.12,8),skin,0,-.1,0,head);mesh(Sph(.15,14,12),skin,0,.02,0,head).scale.set(.9,1.15,1);
  mesh(new THREE.SphereGeometry(.158,12,8,0,TAU,0,PI*.45),hair,0,.04,-.01,head);mesh(Cone(.04,.12,4),hair,0,.15,.13,head,2.2,0,0);
  for(const s of[-1,1]){mesh(Sph(.025,6,4),eye,s*.055,.04,.13,head,0,0,0,false);mesh(Cone(.012,.05,4),std('#ffffff'),s*.025,-.07,.13,head,PI,0,0,false);mesh(Cone(.04,.14,4),skin,s*.15,.06,-.02,head,0,0,-s*1.2);}
  const col=mesh(new THREE.PlaneGeometry(.7,.45),capeI,0,.78,-.12,torso,-.35,0,0,false);
  const cg=new THREE.PlaneGeometry(.95,1.7,1,6);cg.translate(0,-.85,0);const cape=grp();cape.position.set(0,.66,-.15);torso.add(cape);mesh(cg,capeO,0,0,-.005,cape,0,0,0,false);mesh(cg.clone(),capeI,0,0,.005,cape,0,0,0,false);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.27,.6,0);torso.add(a);mesh(Cyl(.06,.055,.62,8),suit,0,-.31,0,a);mesh(Box(.08,.12,.07),skin,0,-.66,0,a);for(let k=-1;k<=1;k++)mesh(Cone(.012,.1,4),std('#e8e0e0'),k*.025,-.76,.02,a,PI,0,0,false);return a;};
  const RA=arm(-1),LA=arm(1);const leg=(s)=>{const l=grp();l.position.set(s*.1,-.1,0);hips.add(l);mesh(Cyl(.07,.055,.86,8),suit,0,-.43,0,l);mesh(Box(.1,.07,.22),hair,0,-.88,.04,l);return l;};
  return {g,hips,torso,head,cape,RA,LA,LL:leg(1),RL:leg(-1),mats:[suit,skin],hc:1.1,hb:2.1,r:.5};}
function mkLiche(){const g=grp(),robe=eM('#2a1a3a'),robe2=eM('#4a2a5a'),bone=std('#e0d8c0',0,.6),gold=std('#c8a040',.7,.3),eye=basic(0x50ff90),dark=basic(0x050208);
  const body=grp();g.add(body);mesh(Cone(.6,1.7,10,1,true),robe,0,.85,0,body,0,0,0).material.side=THREE.DoubleSide;mesh(Cyl(.24,.32,.7,10),robe2,0,1.9,0,body);mesh(Box(.7,.12,.3),bone,0,2.18,0,body);
  for(let k=0;k<4;k++)mesh(Box(.36,.03,.03),bone,0,1.72+k*.1,.16,body,0,0,0,false);
  const head=grp();head.position.y=2.45;body.add(head);mesh(Sph(.17,12,10),bone,0,0,0,head).scale.set(.95,1.05,1.05);mesh(Box(.16,.08,.12),bone,0,-.14,.04,head);for(const s of[-1,1]){mesh(Sph(.045,8,6),dark,s*.06,.02,.13,head,0,0,0,false);mesh(Sph(.025,6,4),eye,s*.06,.02,.16,head,0,0,0,false);}
  mesh(new THREE.SphereGeometry(.24,12,8,0,TAU,0,PI*.55),robe,0,.02,-.04,head);const cr=grp();cr.position.y=.17;head.add(cr);mesh(Cyl(.15,.16,.08,10,1,true),gold,0,0,0,cr);for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Cone(.03,.16,4),gold,Math.cos(a)*.15,.1,Math.sin(a)*.15,cr);}
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.32,2.05,0);body.add(a);mesh(Cyl(.07,.16,.6,8),robe2,0,-.3,0,a);mesh(Cyl(.025,.025,.3,5),bone,0,-.68,0,a);const w=grp();w.position.y=-.82;a.add(w);return {a,w};};
  const RA=arm(-1),LA=arm(1);const st=grp();RA.w.add(st);mesh(Cyl(.03,.035,2.2,6),std('#2a1a10'),0,0,.4,st,PI/2,0,0);mesh(Sph(.12,10,8),bone,0,0,1.5,st);
  const og=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0x50ff90,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));og.position.z=1.5;og.scale.set(1,1,1);st.add(og);
  const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xa060ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));hg.scale.set(.7,.7,1);LA.w.add(hg);
  return {g,body,head,RA,LA,mats:[robe,robe2],hc:1.6,hb:2.8,r:.6,float:.7};}
Object.assign(ET,{
  vampiro:{name:'Conde Vampiro',build:mkVampiro,hp:150,dmg:13,speed:5.4,xp:80,aggro:22,leash:70,anim:animVamp,zone:'Mazmorra de Malvor',beh:'Se convierte en murciélagos, aparece a tu espalda y te muerde: se cura con tu sangre.',tip:'Cuando desaparece en una nube de murciélagos, gírate: aparecerá detrás de ti.',drops:[['esencia',1,3,.8],['cristal',1,2,.6],['oro',20,40,1]]},
  liche:{name:'Liche',build:mkLiche,hp:170,dmg:15,speed:2.6,xp:110,aggro:26,leash:60,ranged:true,anim:animLiche,zone:'Mazmorra de Malvor',beh:'Un hechicero no-muerto. Lanza orbes malditos, maldice el suelo y levanta esqueletos.',tip:'Mantente encima de él: si te alejas, te castiga con su magia.',drops:[['esencia',2,3,1],['cristal',1,3,.8],['hueso',2,4,.8]]}
});
ET_IDS3.push('vampiro','liche');
function animVamp(e,dt,s,amt,st){const R=e.R;const vis=st!=='mist';R.g.visible=vis&&e.R.g.visible;R.LL.rotation.x=s*.5*amt;R.RL.rotation.x=-s*.5*amt;R.cape.rotation.x=.15+amt*.5+Math.sin(time*3)*.05;
  let ra=-s*.4*amt,la=s*.4*amt;if(st==='wind'){ra=-2.4;la=-1.2;}else if(st==='atk'){ra=-.6;la=-2;}else if(st==='drink'){ra=la=-1.4;}R.RA.rotation.x=lerp(R.RA.rotation.x,ra,dt*14);R.LA.rotation.x=lerp(R.LA.rotation.x,la,dt*14);}
function animLiche(e,dt,s,amt,st){const R=e.R;let ra=-.3,la=-.2;if(st==='cast'||st==='curse'){ra=-2.3;la=-2;}else if(st==='raise'){ra=la=-2.9;}R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,ra,dt*8);R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,la,dt*8);R.body.rotation.z=Math.sin(time*1.2+e.phase)*.05;}
Object.assign(AI,{
  vampiro(e,dt){if(baseStates(e,dt))return;e.mt=(e.mt==null?rr(4,7):e.mt)-dt;
    if(e.state==='chase'){if(e.mt<=0&&e.d<18){e.state='mist';e.t=.7;halt(e);e.mt=rr(6,9);for(let i=0;i<30;i++)emit(soft,e.x+rr(-.5,.5),e.y+rr(.5,2),e.z+rr(-.5,.5),rr(-4,4),rr(0,3),rr(-4,4),.7,.15,.05,.1,0,2);}
      else if(e.d<2.4&&e.cd<=0){e.state='wind';e.t=.35;halt(e);facePlayer(e);}else goTo(e,P.pos.x,P.pos.z,e.T.speed);}
    else if(e.state==='mist'){halt(e);if(RND()<.6)emit(sparks,e.x,e.y+1.5,e.z,rr(-4,4),rr(0,3),rr(-4,4),.5,.2,.05,.1,0,1);if(e.t<=0){const bx=P.pos.x-Math.sin(P.yaw)*2.6,bz=P.pos.z-Math.cos(P.yaw)*2.6;if(heightAt(bx,bz)>-1){e.x=bx;e.z=bz;}for(let i=0;i<30;i++)emit(soft,e.x+rr(-.5,.5),e.y+rr(.5,2),e.z+rr(-.5,.5),rr(-3,3),rr(0,3),rr(-3,3),.6,.2,.05,.1,0,2);e.state='wind';e.t=.3;facePlayer(e);}}
    else if(e.state==='wind'){halt(e);facePlayer(e);if(e.t<=0){e.state='atk';e.t=.3;e.hit=false;}}
    else if(e.state==='atk'){halt(e);if(!e.hit){e.hit=true;if(frontHit(e,2.8,.2,e.dmg,5)){const h=Math.round(e.dmg*.8);e.hp=Math.min(e.maxHp,e.hp+h);dmgNum(e.x,e.y+e.R.hb,e.z,'+'+h,'','#ff3a5a');for(let i=0;i<14;i++)emit(sparks,P.pos.x,P.pos.y+1.4,P.pos.z,(e.x-P.pos.x)*2,rr(0,2),(e.z-P.pos.z)*2,.5,.9,.05,.1,0,1);}}if(e.t<=0){e.state='rec';e.t=.7;e.cd=rr(1,1.6);}}
    else if(e.state==='rec'){halt(e);if(e.t<=0)e.state='chase';}},
  liche(e,dt){if(baseStates(e,dt))return;
    if(e.state==='chase'){facePlayer(e);if(!e.raised&&e.hp<e.maxHp*.5){e.state='raise';e.t=1.4;e.raised=true;halt(e);}
      else if(e.d<7){const dx=(e.x-P.pos.x)/(e.d||1),dz=(e.z-P.pos.z)/(e.d||1);e.vx=dx*e.T.speed;e.vz=dz*e.T.speed;}else if(e.d>15)goTo(e,P.pos.x,P.pos.z,e.T.speed);else halt(e);
      if(e.state==='chase'&&e.cd<=0&&e.d<24){if(RND()<.55){e.state='cast';e.t=.8;}else{e.state='curse';e.t=1.2;e.sx=P.pos.x;e.sz=P.pos.z;e.ring=showRing(e.sx,e.sz,3.6,1.2);}halt(e);}}
    else if(e.state==='cast'){halt(e);facePlayer(e);if(e.t<=0){e.R.RA.w.getWorldPosition(_v1);_v1.y+=.4;for(let i=-1;i<=1;i++){const a=Math.atan2(P.pos.x-e.x,P.pos.z-e.z)+i*.25,v=new THREE.Vector3(Math.sin(a)*11,0,Math.cos(a)*11);const p=spawnProj('orb',_v1.clone(),v,{owner:'enemy',dmg:e.dmg*.8,life:4,homing:1.2});p.m.material.color.set(0x60ff90);}e.state='chase';e.cd=rr(2.2,3.4);}}
    else if(e.state==='curse'){halt(e);if(e.t<=0){e.ring=null;if(Math.hypot(P.pos.x-e.sx,P.pos.z-e.sz)<3.9)hurtPlayer(e.dmg*1.2,e.sx,e.sz,{kb:7});for(let i=0;i<30;i++){const a=RND()*TAU;emit(sparks,e.sx,heightAt(e.sx,e.sz)+.3,e.sz,Math.cos(a)*5,rr(2,6),Math.sin(a)*5,.7,.4,1,.5,10,1);}e.state='chase';e.cd=rr(2,3);}}
    else if(e.state==='raise'){halt(e);if(e.t<=0){for(let i=0;i<2;i++)spawnMinion('esqueleto',e.x,e.z,Math.max(1,e.lvl-1));showMsg('¡El Liche levanta a los muertos!',2);e.state='chase';e.cd=1.5;}}}
});
// ---------- decoración de castillo ----------
function flagTex(){const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.fillStyle='#2a2628';g.fillRect(0,0,256,256);const r=rng(99);
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const off=y%2?32:0,v=90+r()*50|0;g.fillStyle=`rgb(${v},${v-6|0},${v-2|0})`;g.fillRect(((x*64+off)%256)+3,y*64+3,58,58);if(x===3&&off){g.fillRect(3,y*64+3,26,58);}for(let k=0;k<30;k++){g.fillStyle=`rgba(0,0,0,${r()*.15})`;g.fillRect((x*64+off+r()*58)%256,y*64+r()*58,4,4);}}
  const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;if(renderer.capabilities.getMaxAnisotropy)t.anisotropy=4;return t;}
function castleDecor(){const D=DUNGEONS.mazmorra,n0=scene.children.length,ft=flagTex();
  const brick=new THREE.MeshLambertMaterial({map:stoneTex,color:col('#b4aab8')}),pil=new THREE.MeshLambertMaterial({map:stoneTex,color:col('#ccc4d0')}),flame=new THREE.MeshBasicMaterial({color:0xffa040}),iron=std('#3a3a42',.7,.4),bone=std('#d8d0b8',0,.7),banner=std('#6a0c14',0,.9,{side:THREE.DoubleSide}),gold=std('#b8902a',.7,.35),wood=std('#3a2614');
  const sconceSpr=(x,y,z)=>{const t=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff9a40,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));t.position.set(x,y,z);t.scale.set(3,3.6,1);scene.add(t);D.torches.push(t);mesh(Cone(.09,.3,6),flame,x,y-.1,z,null,0,0,0,false);};
  D.shapes.forEach((s,si)=>{const cx=D.ox+s.x,cz=D.oz+s.z;
    const fm=new THREE.MeshLambertMaterial({map:ft.clone(),color:col(si===4?'#8a6a5a':'#9a9298')});fm.map.needsUpdate=true;fm.map.repeat.set(s.r/3.5,s.r/3.5);const fl=new THREE.Mesh(new THREE.CircleGeometry(s.r+.4,48).rotateX(-PI/2),fm);fl.position.set(cx,.02,cz);fl.receiveShadow=true;scene.add(fl);
    const dirs=D.tun.filter(t=>t[0]===si||t[1]===si).map(t=>{const o=D.shapes[t[0]===si?t[1]:t[0]];return Math.atan2(o.z-s.z,o.x-s.x);});
    const R0=s.r+1.1,n=Math.max(10,Math.round(TAU*R0/4)),seg=TAU*R0/n+.25,gap=Math.asin(Math.min(1,5.2/R0));
    for(let k=0;k<n;k++){const a=k/n*TAU;if(dirs.some(d=>Math.abs(wrapA(a-d))<gap))continue;const ca=Math.cos(a),sa=Math.sin(a),x=cx+ca*R0,z=cz+sa*R0,ry=-a-PI/2,ix=-ca,iz=-sa;
      mesh(Box(seg,7.5,1),brick,x,3.75,z,null,0,ry,0);
      if(k%2===0){mesh(Box(1.1,8,1.4),pil,x+ix*.3,4,z+iz*.3,null,0,ry,0);mesh(Box(1.3,.4,1.6),pil,x+ix*.3,.2,z+iz*.3,null,0,ry,0);}
      else if(k%4===1){mesh(Box(.12,.5,.12),iron,x+ix*.75,2.9,z+iz*.75);mesh(Cyl(.12,.07,.3,8),iron,x+ix*.8,3.2,z+iz*.8);sconceSpr(x+ix*.85,3.55,z+iz*.85);}
      else if(k%4===3){if(si%2===0){const b=mesh(new THREE.PlaneGeometry(1.5,3.2),banner,x+ix*.56,4.3,z+iz*.56,null,0,ry+PI,0,false);mesh(Box(1.7,.12,.12),gold,x+ix*.6,5.95,z+iz*.6,null,0,ry,0);mesh(new THREE.CircleGeometry(.38,16),gold,x+ix*.55,4.6,z+iz*.55,null,0,ry+PI,0,false);}
        else{for(let c=0;c<7;c++)mesh(new THREE.TorusGeometry(.09,.025,4,8),iron,x+ix*.6,5.6-c*.17,z+iz*.6,null,c%2?PI/2:0,ry,0,false);mesh(Sph(.14,10,8),bone,x+ix*.62,4.2,z+iz*.62,null,0,0,0,false);mesh(Box(.32,.36,.14),bone,x+ix*.62,3.85,z+iz*.62,null,0,ry,0,false);for(const q of[-1,1])mesh(Cyl(.03,.03,.6,5),bone,x+ix*.62+Math.cos(ry)*q*.25,4.05,z+iz*.62-Math.sin(ry)*q*.25,null,0,ry,q*2.5,false);}}}
    if(si===1)for(let k=0;k<5;k++){const a=k/5*TAU+.3,x=cx+Math.cos(a)*(s.r-4),z=cz+Math.sin(a)*(s.r-4);mesh(Box(1,.7,2.2),wood,x,.35,z,null,0,a,0);mesh(Box(1.1,.12,2.3),std('#2a1a10'),x,.76,z,null,0,a,0);addCircle(x,z,1.1);}
    if(si>=2&&si<=4)for(let k=0;k<3;k++){const a=k/3*TAU+1,x=cx+Math.cos(a)*(s.r*.45),z=cz+Math.sin(a)*(s.r*.45);mesh(Cyl(.5,.3,.9,10),iron,x,.45,z);mesh(Cyl(.08,.08,.7,6),iron,x,-.1,z);sconceSpr(x,1.4,z);addCircle(x,z,.6);}
  });
  D.tun.forEach(([a,b,w])=>{const A=D.shapes[a],B=D.shapes[b],dx=B.x-A.x,dz=B.z-A.z,L=Math.hypot(dx,dz),ux=dx/L,uz=dz/L,ang=Math.atan2(dx,dz);const l0=A.r-1,l1=L-B.r+1,len=l1-l0;if(len<=0)return;const mx=D.ox+A.x+ux*(l0+len/2),mz=D.oz+A.z+uz*(l0+len/2);
    const fm=new THREE.MeshLambertMaterial({map:ft.clone(),color:col('#948c92')});fm.map.needsUpdate=true;fm.map.repeat.set(w/3.5,len/3.5);mesh(new THREE.PlaneGeometry(w+1,len).rotateX(-PI/2),fm,mx,.025,mz,null,0,ang,0,false);
    for(const sd of[-1,1]){const ox=uz*sd*(w/2+1.1),oz=-ux*sd*(w/2+1.1);mesh(Box(1,6.5,len),brick,mx+ox,3.25,mz+oz,null,0,ang,0);
      for(let t=4;t<len-2;t+=8){const px=D.ox+A.x+ux*(l0+t)+uz*sd*(w/2+.4),pz=D.oz+A.z+uz*(l0+t)-ux*sd*(w/2+.4);sconceSpr(px,3.2,pz);mesh(Box(.12,.5,.12),iron,px,2.8,pz);}}
    for(const t of[0,len]){const px=D.ox+A.x+ux*(l0+t),pz=D.oz+A.z+uz*(l0+t);mesh(Box(w+3,1.2,1.3),pil,px,6.2,pz,null,0,ang,0);}
  });
  mergeStatic(scene.children.slice(n0).filter(o=>!o.isSprite));
}
