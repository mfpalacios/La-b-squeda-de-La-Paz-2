// =====================================================================
//  BUHONEROS, TIENDA, MALVOR Y LAS HORDAS
// =====================================================================
const MERCHANTS=[];
function mkMerchantNPC(cloak,hatC,beardC){const g=grp();const robe=std(cloak,0,.9),skin=std('#d8a888',0,.7),beard=std(beardC,0,.9),hat=std(hatC,0,.9),lea=std('#5a3a20',0,.85),apron=std('#c8b898',0,.9);
  mesh(Cyl(.25,.42,1.1,16),robe,0,.55,0,g);mesh(Box(.46,.52,.32),robe,0,1.33,0,g);mesh(Box(.48,.07,.34),lea,0,1.1,0,g);mesh(Box(.34,.7,.02),apron,0,.95,.21,g);mesh(Box(.12,.14,.06),lea,.2,1.02,.18,g);
  const head=grp();head.position.y=1.78;g.add(head);
  mesh(Cyl(.06,.07,.12,8),skin,0,-.12,0,head);mesh(Sph(.15,16,12),skin,0,0,0,head);eyesFace(head,.02,.125,.05,.02);
  mesh(Sph(.035,8,6),skin,0,-.02,.15,head).scale.set(1,1.2,1.1);mesh(Cone(.12,.3,10),beard,0,-.17,.08,head,PI,0,0);for(const s of[-1,1])mesh(Cone(.03,.12,6),beard,s*.05,-.06,.14,head,0,0,s*1.9);
  mesh(Cyl(.36,.36,.035,20),hat,0,.12,0,head);mesh(Cyl(.15,.18,.22,16),hat,0,.24,0,head);mesh(Cyl(.185,.185,.04,16),std('#8a1a16'),0,.16,0,head);mesh(Cone(.025,.35,5),std('#c03020'),.14,.3,-.05,head,-.4,0,-.5);
  const pack=grp();pack.position.set(0,1.32,-.3);g.add(pack);mesh(Box(.44,.6,.3),lea,0,0,0,pack);mesh(Cyl(.12,.12,.5,10),std('#6a5a8a'),0,.38,0,pack,0,0,PI/2);
  mesh(Cyl(.08,.06,.16,8),std('#a8603a'),.28,-.05,0,pack);mesh(Cyl(.06,.06,.12,8),std('#5a8a6a'),-.28,.1,0,pack);mesh(Box(.1,.1,.1),std('#8a7040'),.27,.2,.05,pack);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.27,1.5,0);g.add(a);mesh(Cyl(.065,.08,.55,10),robe,0,-.27,0,a);mesh(Sph(.06,8,6),skin,0,-.58,0,a);return a;};
  const armR=arm(-1),armL=arm(1);armL.rotation.set(-.2,0,.5);
  const lan=grp();lan.position.y=-.62;armR.add(lan);mesh(Cyl(.008,.008,.18,4),std('#1a1a1a'),0,-.09,0,lan);mesh(Box(.12,.16,.12),std('#2a2a2a',.6,.4),0,-.24,0,lan);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb050,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.y=-.24;gl.scale.set(1.1,1.1,1);lan.add(gl);
  return {g,head,armR,armL,lantern:gl};}
function signTex(text){return canvasTex(256,96,(g)=>{g.fillStyle='#5a3a20';g.fillRect(0,0,256,96);g.strokeStyle='#2a1a0a';g.lineWidth=8;g.strokeRect(4,4,248,88);g.fillStyle='#ffe2a0';g.font='bold 34px Georgia, serif';g.textAlign='center';g.textBaseline='middle';g.fillText(text,128,50);});}
function buildMerchants(){
  // Buhonero del campamento con su carreta
  const wx=13,wz=CAMP.z-2,wy=heightAt(wx,wz),wr=-.5;
  const cart=grp();cart.position.set(wx,wy,wz);cart.rotation.y=wr;scene.add(cart);
  const wood=new THREE.MeshLambertMaterial({map:woodTex}),dk=std('#3a2614');
  mesh(Box(2.2,.5,3.6),wood,0,.95,0,cart);for(const s of[-1,1]){mesh(Box(.1,.5,3.6),wood,s*1.05,1.4,0,cart);}mesh(Box(2.2,.5,.1),wood,0,1.4,-1.75,cart);
  for(const sx of[-1,1])for(const sz of[-1,1]){mesh(Cyl(.55,.55,.14,16),dk,sx*1.2,.55,sz*1.1,cart,0,0,PI/2);mesh(Cyl(.1,.1,.18,8),std('#8a7050',.4,.5),sx*1.2,.55,sz*1.1,cart,0,0,PI/2);}
  const can=new THREE.CylinderGeometry(1.15,1.15,3.4,18,1,true,PI/2,PI);can.rotateX(PI/2);mesh(can,std('#e8dcc0',0,.9,{side:THREE.DoubleSide}),0,1.65,0,cart);
  for(const z of[-1.2,0,1.2]){const t=new THREE.TorusGeometry(1.16,.04,4,18,PI);mesh(t,std('#8a1a16'),0,1.65,z,cart);}
  mesh(Box(.12,.12,1.6),dk,0,.85,2.5,cart);
  for(let i=0;i<4;i++)mesh(Box(.5,.4,.5),wood,rr2(-.7,.7),1.4,rr2(-1.3,1.3),cart,0,R1(),0);
  mesh(Cyl(.25,.3,.6,10),std('#b8a070'),.6,1.5,.8,cart);mesh(Cyl(.25,.3,.6,10),std('#a89060'),-.6,1.5,-.6,cart);
  const lg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb050,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));lg.position.set(0,2.9,1.7);lg.scale.set(1.6,1.6,1);cart.add(lg);
  const sp=new THREE.Group();sp.position.set(wx-2.6,wy,wz+2.2);scene.add(sp);mesh(Cyl(.06,.06,2.2,6),dk,0,1.1,0,sp);const sb=mesh(new THREE.PlaneGeometry(1.6,.6),new THREE.MeshLambertMaterial({map:signTex('BUHONERO'),side:THREE.DoubleSide}),0,1.9,0,sp);sb.rotation.y=.4;
  addBox(wx-1.9,wx+1.9,wz-2.2,wz+2.2);addCull(cart,wx,wz,170);addCull(sp,wx,wz,170);
  const n1=mkMerchantNPC('#5a3a6a','#3a2a1a','#d8d4cc');bake(n1.g);n1.g.position.set(wx-2.3,heightAt(wx-2.3,wz-1.5),wz-1.5);n1.g.rotation.y=-1.2;scene.add(n1.g);
  addCull(n1.g,wx,wz,170);MERCHANTS.push({x:wx-2.3,z:wz-1.5,name:'Tobías, el buhonero',hello:'¡Bienvenido, valiente! Tengo armas que harán temblar a Malvor.',npc:n1});
  addCircle(wx-2.3,wz-1.5,.6);
  // Mercader de la ciudadela
  const mx=CMARKET.x,mz=CMARKET.z,my=CASTLE_H;
  mesh(Box(3.4,1.1,1.4),wood,mx,my+.55,mz+1.2);for(const a of[-1,1])mesh(Box(.14,2.8,.14),dk,mx+a*1.6,my+1.4,mz+.6);mesh(Box(3.8,.1,2.4),std('#2a6a5a'),mx,my+2.8,mz+.6,null,-.15,0,0);
  for(let i=0;i<4;i++)mesh(Cyl(.08,.07,.22,8),std(['#c03030','#3060c0','#30a060','#b080e0'][i]),mx-1.2+i*.8,my+1.22,mz+1.2);
  addBox(mx-1.7,mx+1.7,mz+.5,mz+1.9);
  const n2=mkMerchantNPC('#2a5a4a','#5a2a3a','#6a4a2a');bake(n2.g);addCull(n2.g,mx,mz,170);n2.g.position.set(mx,my,mz-.2);n2.g.rotation.y=0;scene.add(n2.g);
  MERCHANTS.push({x:mx,z:mz-.2,name:'Mirella, la mercader',hello:'Malvor no puede cruzar mi círculo de runas. Aquí estás a salvo.',npc:n2});
  addCircle(mx,mz-.2,.6);
}
function updMerchants(dt){for(const m of MERCHANTS){const d=Math.hypot(P.pos.x-m.x,P.pos.z-m.z),n=m.npc;n.head.rotation.y=d<8?wrapA(Math.atan2(P.pos.x-m.x,P.pos.z-m.z)-n.g.rotation.y)*.6:Math.sin(time*.5)*.3;
  n.armR.rotation.x=d<5?-1.6+Math.sin(time*6)*.25:-.8+Math.sin(time*1.5)*.05;n.g.position.y=heightAt(m.x,m.z)+Math.abs(Math.sin(time*1.2))*.02;n.lantern.scale.setScalar(1+Math.sin(time*9)*.08);}}

// ---------- tienda ----------
let shopM=null,shopTab='armas',shopHero=null;
const SELL={madera:3,cuero:6,colmillo:8,carne:4,hueso:6,piedra:4,hierro:10,cristal:25,esencia:30,pelaje:20,escama:45,perla:35};
const SUPPLY=[{k:'cuch',n:'5 cuchillos arrojadizos',ic:'🗡️',d:'Se lanzan con el botón 🗡️ (tecla Z).',price:30,give:()=>{INV.cuchillos+=5;}},{k:'bom',n:'2 bombas',ic:'💣',d:'Explotan en área y queman a los enemigos.',price:45,give:()=>{INV.bomba+=2;}},{k:'pocion',n:'Poción de vida',ic:'🧪',d:'Cura el 45% de tu vida.',price:30,give:()=>{addItem('pocion',1);}},{k:'pocion5',n:'5 pociones de vida',ic:'🧪',d:'Paquete para las grandes batallas.',price:130,give:()=>{addItem('pocion',5);}},{k:'flechas',n:'20 flechas',ic:'🏹',d:'Para el arco o la ballesta de la Arquera.',price:15,give:()=>{P.arrows=Math.min(heroStats('arquera').cap,P.arrows+20);}},{k:'mana',n:'Elixir de maná',ic:'💧',d:'Recupera todo tu maná al instante.',price:25,give:()=>{P.mana=P.stats.maxMana;}}];
function openShop(m){if(mode!=='play')return;shopM=m;if(shopTab==='acc'||shopTab==='obj')shopTab='armas';shopHero=P.cls;mode='shop';showScreen('shop');renderShop();input.atkHeld=false;stick=null;$('stick').style.display='none';}
function closeShop(){hideScreen('shop');mode='play';saveSoon();}
function costHTML(cost){return Object.entries(cost).map(([k,v])=>{const have=INV[k]||0;return `<span class="cost ${have>=v?'ok':'no'}">${ITEMS[k][1]} ${v}<small>/${have}</small></span>`;}).join('');}
function canPay(cost){return Object.entries(cost).every(([k,v])=>(INV[k]||0)>=v);}
function pay(cost){Object.entries(cost).forEach(([k,v])=>INV[k]-=v);}
const SHOP_TABS=[['armas','⚔️ Armas'],['hab','✨ Habilidades'],['armaduras','🛡️ Armaduras'],['sum','🧪 Suministros'],['vender','💰 Vender']],CRAFT_TABS=[['acc','🎒 Accesorios'],['obj','💣 Objetos']];
function renderShop(){
  $('shopName').textContent=shopM.name;$('shopHello').textContent='«'+shopM.hello+'»';$('shopGold').textContent='🪙 '+INV.oro;
  const tabs=shopM.craft?CRAFT_TABS:SHOP_TABS;const te=$('shopTabs');te.innerHTML=tabs.map(([k,n])=>`<button data-s="${k}" class="${k===shopTab?'on':''}">${n}</button>`).join('');te.querySelectorAll('button').forEach(b=>b.onclick=()=>{shopTab=b.dataset.s;renderShop();});
  const body=$('shopBody');
  if(shopM.craft){renderCraft(body);return;}
  const hTabs=`<div class="htabs">${CLASS_IDS.map(k=>`<button data-h="${k}" class="${k===shopHero?'on':''}">${CLASSES[k].icon} ${CLASSES[k].name}</button>`).join('')}</div>`;
  if(shopTab==='armas'){const list=WEAPONS[shopHero],cur=PROG[shopHero].w,sks=SKILLS[shopHero];
    body.innerHTML=hTabs+`<div class="wgrid">${list.map((w,i)=>{const own=i<=cur,next=i===cur+1&&!w.legend;const sk=i>0&&i<=3?sks[i-1]:null;
      const skl=sk?`<div class="skl">${sk.ic} Nueva habilidad: <b>${sk.n}</b></div>`:'';const fx=(w.fx||[]).map(f=>({burn:'🔥 Quema',poison:'☠️ Envenena',slow:'❄️ Ralentiza',stun:'💫 Aturde',fireboom:'💥 Explota'}[f])).filter(Boolean).join(' · ');
      return `<div class="wcard ${i===cur?'eq':''} ${w.legend?'legend':''}"><div class="wic">${w.ic}</div><b>${w.n}</b><p>${w.d}</p>${fx?`<div class="skl">${fx}</div>`:''}${skl}${i===0?'<div class="tag">Equipo inicial</div>':own?'<div class="tag ok">'+(i===cur?'✔ Equipado':'Comprado')+'</div>':w.legend?'<div class="tag leg">⭐ LEGENDARIA · Sólo la suelta el Troll Gigante de la cueva</div>':`<div class="costs">${costHTML(w.cost)}</div><button class="buy" data-i="${i}" ${next&&canPay(w.cost)?'':'disabled'}>${next?'Comprar':'Primero la mejora anterior'}</button>`}</div>`;}).join('')}</div>`;}
  else if(shopTab==='hab'){const pr=PROG[shopHero];
    body.innerHTML=hTabs+`<p class="sub">Las 3 primeras habilidades se ganan mejorando el arma. Las <b>habilidades maestras</b> se aprenden aquí pagando mucho oro.</p><div class="wgrid">${SKILLS[shopHero].map((sk,i)=>{const on=skillOn(shopHero,i);
      return `<div class="wcard ${on?'eq':''} ${i>=3?'legend':''}"><div class="wic">${sk.ic}</div><b>${sk.n}</b><p>${sk.d}</p><div class="skl">💧 ${sk.cost} de maná · ⏱️ ${sk.cd} s · tecla ${bLab('sk'+i,P.cls)}</div>${on?'<div class="tag ok">✔ Aprendida</div>':i<3?`<div class="tag">Se gana con el arma: ${WEAPONS[shopHero][i+1].ic} ${WEAPONS[shopHero][i+1].n}</div>`:`<div class="costs">${costHTML(sk.price)}</div><button class="buy" data-sk="${i}" ${(i===3||pr.sk.includes(3))&&canPay(sk.price)?'':'disabled'}>${i===4&&!pr.sk.includes(3)?'Primero: '+SKILLS[shopHero][3].n:'Aprender'}</button>`}</div>`;}).join('')}</div>`;}
  else if(shopTab==='armaduras'){const cur=PROG[shopHero].a;
    body.innerHTML=hTabs+`<div class="wgrid">${ARMORS.map((w,i)=>{const own=i<=cur,next=i===cur+1;return `<div class="wcard ${i===cur?'eq':''}"><div class="wic">${w.ic}</div><b>${armorName(shopHero,i)}</b><p>${w.d}</p>${i?'<div class="skl">🛡️ −'+Math.round(w.red*100)+'% daño · ❤️ +'+w.hp+' vida</div>':''}${i===0?'<div class="tag">Equipo inicial</div>':own?'<div class="tag ok">'+(i===cur?'✔ Equipada':'Comprada')+'</div>':`<div class="costs">${costHTML(w.cost)}</div><button class="buy" data-i="${i}" ${next&&canPay(w.cost)?'':'disabled'}>${next?'Comprar':'Primero la mejora anterior'}</button>`}</div>`;}).join('')}</div>`;}
  else if(shopTab==='sum'){body.innerHTML=`<div class="wgrid">${SUPPLY.map((it,i)=>`<div class="wcard"><div class="wic">${it.ic}</div><b>${it.n}</b><p>${it.d}</p><div class="costs"><span class="cost ${INV.oro>=it.price?'ok':'no'}">🪙 ${it.price}</span></div><button class="buy" data-sup="${i}" ${INV.oro>=it.price?'':'disabled'}>Comprar</button></div>`).join('')}</div><p class="sub" style="margin-top:10px">Tienes 🧪 ${INV.pocion}/${potCap()} pociones, 🏹 ${P.arrows} flechas, 🗡️ ${INV.cuchillos} cuchillos y 💣 ${INV.bomba} bombas.</p>`;}
  else{body.innerHTML=`<p class="sub">El mercader compra tus materiales. ¡Cuidado! Los necesitas para las mejoras y la mesa de artesanía.</p><div class="inv">${Object.keys(SELL).map(k=>`<div class="slot ${INV[k]?'':'empty'}"><em>${INV[k]||0}</em><span class="ic">${ITEMS[k][1]}</span>${ITEMS[k][0]}<br><small style="color:#ffd27a">🪙 ${SELL[k]} c/u</small><div class="sellb"><button data-sell="${k}" data-n="1" ${INV[k]?'':'disabled'}>1</button><button data-sell="${k}" data-n="all" ${INV[k]?'':'disabled'}>Todo</button></div></div>`).join('')}</div>`;}
  body.querySelectorAll('.htabs button').forEach(b=>b.onclick=()=>{shopHero=b.dataset.h;renderShop();});
  body.querySelectorAll('button.buy').forEach(b=>b.onclick=()=>{
    if(b.dataset.sk!==undefined){const i=+b.dataset.sk,sk=SKILLS[shopHero][i];if(!canPay(sk.price))return;pay(sk.price);PROG[shopHero].sk.push(i);toast(sk.ic+' ¡'+sk.n+'!','g');for(let k=0;k<60;k++)emit(sparks,P.pos.x+rr(-.8,.8),P.pos.y+rr(0,2.4),P.pos.z+rr(-.8,.8),0,rr(1,4),0,1,.6,.8,1,1,1);saveSoon();renderShop();return;}
    if(b.dataset.sup!==undefined){const it=SUPPLY[+b.dataset.sup];if(INV.oro<it.price)return;INV.oro-=it.price;it.give();toast(it.ic+' '+it.n,'g');}
    else{const i=+b.dataset.i,isW=shopTab==='armas',w=(isW?WEAPONS[shopHero]:ARMORS)[i];if(!canPay(w.cost))return;pay(w.cost);
      if(isW){PROG[shopHero].w=i;setTier(HEROES[shopHero],i);}else PROG[shopHero].a=i;
      if(shopHero===P.cls){refreshStats();setHeroHUD();}
      toast(w.ic+' ¡'+(isW?w.n:armorName(shopHero,i))+'!','g');for(let k=0;k<50;k++)emit(sparks,P.pos.x+rr(-.8,.8),P.pos.y+rr(0,2.4),P.pos.z+rr(-.8,.8),0,rr(1,4),0,1,1,.85,.4,1,1);updObjectives();}
    saveSoon();renderShop();});
  body.querySelectorAll('button[data-sell]').forEach(b=>b.onclick=()=>{const k=b.dataset.sell,n=b.dataset.n==='all'?INV[k]:1;if(!n)return;INV[k]-=n;INV.oro+=n*SELL[k];toast('🪙 +'+n*SELL[k]+' oro');saveSoon();renderShop();});
}
function initShop(){$('shopClose').onclick=closeShop;}

// ---------- Malvor, el elfo hechicero ----------
const BOSS={e:null,active:false,dead:false,waves:0,best:0,hordeAlive:0,shield:false,blasts:[],thr:[.8,.55,.3],potion:null,won:false};
function mkMalvor(){const g=grp();const skin=std('#ecdccc',0,.6),hair=std('#e4e6f0',.1,.45),robe=std('#2a1240',0,.85),robe2=std('#4a1a6a',0,.8),gold=std('#d4aa50',.7,.3),dark=std('#140820',0,.9),glowM=basic(0xe0a0ff);
  const body=grp();g.add(body);
  mesh(Cyl(.27,.66,1.55,18),robe,0,.78,0,body);mesh(Cyl(.67,.68,.07,18),gold,0,.04,0,body);mesh(Box(.24,1.4,.03),robe2,0,.85,.46,body,-.33,0,0);
  mesh(Box(.46,.62,.3),robe2,0,1.85,0,body);mesh(Box(.48,.08,.32),gold,0,1.56,0,body);mesh(new THREE.OctahedronGeometry(.08,0),basic(0xc070ff),0,1.56,.17,body);
  for(const s of[-1,1]){mesh(Box(.04,.5,.02),gold,s*.1,1.88,.155,body,0,0,s*.35);const pd=mesh(Sph(.17,12,8),gold,s*.32,2.12,0,body);pd.scale.set(1,.6,1.1);for(let k=0;k<3;k++)mesh(Cone(.035,.22,5),gold,s*(.36+k*.05),2.22,-.08+k*.08,body,0,0,-s*.9);}
  mesh(Box(.66,.62,.04),robe,0,2.35,-.2,body,-.25,0,0);
  const head=grp();head.position.y=2.42;body.add(head);
  mesh(Cyl(.055,.065,.14,10),skin,0,-.12,0,head);const hd=mesh(Sph(.15,18,14),skin,0,.03,0,head);hd.scale.set(.92,1.15,1);
  for(const s of[-1,1]){mesh(Sph(.025,8,6),glowM,s*.055,.05,.125,head,0,0,0,false);mesh(Box(.07,.012,.02),hair,s*.06,.1,.13,head,0,0,-s*.3,false);const ear=mesh(Cone(.04,.34,8),skin,s*.17,.08,-.02,head,0,0,0);ear.rotation.set(-.35,0,-s*1.15);}
  mesh(Cone(.02,.06,6),skin,0,.01,.155,head,PI/2,0,0,false);mesh(Box(.05,.008,.01),basic(0x5a2a3a),0,-.06,.135,head,0,0,0,false);
  mesh(new THREE.SphereGeometry(.165,16,10,0,TAU,0,PI*.5),hair,0,.06,-.015,head);mesh(Box(.34,.95,.08),hair,0,-.3,-.12,head,.1,0,0);for(const s of[-1,1])mesh(Box(.06,.7,.06),hair,s*.14,-.25,.04,head);
  mesh(new THREE.TorusGeometry(.16,.015,6,20),gold,0,.12,0,head,PI/2-.15,0,0);mesh(new THREE.OctahedronGeometry(.035,0),basic(0xd080ff),0,.14,.16,head);
  const arm=(s)=>{const a=grp();a.rotation.order='YXZ';a.position.set(s*.3,2.05,0);body.add(a);mesh(Cyl(.07,.17,.62,12),robe2,0,-.3,0,a);mesh(Cyl(.175,.175,.05,12),gold,0,-.6,0,a);mesh(Sph(.06,8,6),skin,0,-.68,0,a);const w=grp();w.position.y=-.7;a.add(w);return {a,w};};
  const RA=arm(-1),LA=arm(1);
  const st=grp();RA.w.add(st);mesh(Cyl(.035,.045,2.3,8),dark,0,0,.45,st,PI/2,0,0);for(let k=0;k<4;k++)mesh(new THREE.TorusGeometry(.05,.012,4,10),gold,0,0,-.4+k*.45,st);
  const orbM=mesh(Sph(.2,16,12),basic(0xc070ff),0,0,1.68,st,0,0,0,false);const rings=grp();rings.position.z=1.68;st.add(rings);mesh(new THREE.TorusGeometry(.32,.015,4,24),gold,0,0,0,rings);mesh(new THREE.TorusGeometry(.38,.012,4,24),gold,0,0,0,rings,PI/2,0,0);
  const og=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xb050ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));og.position.z=1.68;og.scale.set(1.6,1.6,1);st.add(og);
  const hg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xc060ff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));hg.position.y=-.1;hg.scale.set(.9,.9,1);LA.w.add(hg);
  const cg=new THREE.PlaneGeometry(.9,2.1,1,8);cg.translate(0,-1.05,0);const cape=mesh(cg,std('#3a0a5a',0,.8,{side:THREE.DoubleSide,transparent:true,opacity:.92}),0,2.25,-.22,body);
  const sh=new THREE.Mesh(Sph(2.3,24,16),new THREE.MeshBasicMaterial({color:0x9a40ff,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));sh.position.y=1.5;sh.visible=false;g.add(sh);
  return {g,body,head,RA,LA,rings,orbGlow:og,handGlow:hg,cape,shieldM:sh,mats:[],hc:1.7,hb:3.4,r:.9,float:1};}
function buildBoss(){
  ET.malvor={name:'Sylvaran, el elfo siervo de Malvor',build:mkMalvor,hp:4200,dmg:30,speed:3,xp:2500,aggro:0,poise:true,boss:true,drops:[],zone:'Salón del Trono',beh:'',tip:''};ET.malvor.hp=4200;
  const e=spawnEnemy('malvor',THRONE.x,THRONE.z+2,14);e.maxHp=4200;e.hp=4200;e.state='dormant';e.R.g.position.y=CASTLE_H+2;BOSS.e=e;
}
function bossAlreadyDead(){BOSS.dead=true;const e=BOSS.e;if(e){e.state='gone';e.R.g.visible=false;e.respawn=1e9;}
  ENEMIES.forEach(a=>{if(a.type==='aldeano'&&a.state!=='gone'){a.state='gone';a.R.g.visible=false;a.respawn=1e9;}});}
function bossBarShow(v){$('bossbar').style.display=v?'block':'none';}
function updBossBar(){const e=BOSS.e;$('bossName').textContent='SYLVARAN, EL ELFO SIERVO DE MALVOR';$('bossFill').style.width=Math.max(0,e.hp/e.maxHp*100)+'%';$('bossShield').style.display=BOSS.shield?'inline-block':'none';$('bossShield').textContent='🛡️ ESCUDO · Derrota la horda ('+BOSS.hordeAlive+')';}
function startBoss(){const e=BOSS.e;BOSS.active=true;e.state='intro';e.t=2.6;bossBarShow(true);updBossBar();CAMS(.6);
  showMsg('<b style="color:#c48cff">Sylvaran:</b> «Mi amo Malvor me confió este trono y la llave de su mazmorra.<br>¡Pueblo hechizado, aplasta a este intruso!»',4.6);
  ENEMIES.forEach(a=>{if(a.type==='aldeano'&&a.state!=='gone'&&a.state!=='freed'&&insideWalls(a.x,a.z)){a.called=true;if(a.state==='idle'||a.state==='home')goChase(a);}});}
function resetBoss(){const e=BOSS.e;BOSS.active=false;BOSS.shield=false;BOSS.waves=0;BOSS.hordeAlive=0;BOSS.blasts.length=0;e.hp=e.maxHp;e.state='dormant';e.x=THRONE.x;e.z=THRONE.z+2;e.R.shieldM.visible=false;bossBarShow(false);
  ENEMIES.forEach(a=>{if(a.horde&&a.state!=='gone'){a.state='gone';a.R.g.visible=false;a.respawn=1e9;}a.called=false;});}
function bossHit(e,dmg,o){
  if(!BOSS.active){if(e.state==='dormant'&&gateOpen&&P.alive&&Math.hypot(P.pos.x-ARENA.x,P.pos.z-ARENA.z)<ARENA.r+20)startBoss();return;}
  if(e.state==='dead'||e.state==='intro')return;
  if(BOSS.shield){dmgNum(e.x,e.y+e.R.hb,e.z,'🛡️ Escudo','miss');e.R.shieldM.material.opacity=.45;return;}
  e.hp-=dmg;e.flash=.12;dmgNum(e.x,e.y+e.R.hb*.8,e.z,dmg,o.crit?'big':'',o.col);updBossBar();
  if(BOSS.waves<3&&e.hp/e.maxHp<BOSS.thr[BOSS.waves]&&e.state!=='summon'){e.state='summon';e.t=2;e.vx=e.vz=0;}
  if(e.hp<=0){e.hp=0;bossDefeated(e);}
}
function blast(x,z,r,delay){BOSS.blasts.push({x,z,r,t:delay});showRing(x,z,r,delay);}
function bossCast(e,kind){const by=e.y+e.R.hc+.6;
  if(kind==='orbs'){for(let i=-2;i<=2;i++){const a=Math.atan2(P.pos.x-e.x,P.pos.z-e.z)+i*.28;const v=new THREE.Vector3(Math.sin(a)*9,1,Math.cos(a)*9);spawnProj('orb',new THREE.Vector3(e.x,by,e.z),v,{owner:'enemy',dmg:e.dmg*.8,life:5,homing:.9});}}
  else if(kind==='rings'){blast(P.pos.x,P.pos.z,3.2,1.3);for(let i=0;i<3;i++){const a=RND()*TAU,r=rr(3,7);blast(P.pos.x+Math.cos(a)*r,P.pos.z+Math.sin(a)*r,3,1.3+i*.25);}}
}
function updBoss(e,dt){
  const R=e.R;
  if(e.flash>0){e.flash-=dt;}
  R.rings.rotation.z+=dt*3;R.rings.rotation.x+=dt*1.5;R.orbGlow.scale.setScalar(1.5+Math.sin(time*4)*.2);R.cape.rotation.x=.15+Math.sin(time*1.7)*.08;
  if(R.shieldM.visible!==BOSS.shield)R.shieldM.visible=BOSS.shield;if(BOSS.shield){R.shieldM.material.opacity=lerp(R.shieldM.material.opacity,.18+Math.sin(time*4)*.05,dt*4);R.shieldM.rotation.y+=dt;}
  const face=()=>{e.fy=Math.atan2(P.pos.x-e.x,P.pos.z-e.z);};
  let armR=-.25,armL=-.2;
  if(e.state==='dormant'){e.x=THRONE.x;e.z=THRONE.z+1.5;face();if(!BOSS.dead&&gateOpen&&P.alive&&mode==='play'&&Math.hypot(P.pos.x-ARENA.x,P.pos.z-ARENA.z)<ARENA.r-1)startBoss();}
  else if(e.state==='intro'){const tx=ARENA.x,tz=ARENA.z-8;e.x=lerp(e.x,tx,dt*1.5);e.z=lerp(e.z,tz,dt*1.5);face();armR=-2.6;armL=-2.4;if(RND()<.6)emit(big,e.x+rr(-1,1),e.y+rr(0,3),e.z+rr(-1,1),0,1,0,.8,.4,.1,.6,0,0);if(e.t<=0){e.state='idle';e.cd=1.5;e.tp=7;}}
  else if(e.state==='idle'){face();e.tp-=dt;const a=time*.35,tx=ARENA.x+Math.sin(a)*9,tz=ARENA.z+Math.cos(a)*6;e.x=lerp(e.x,tx,dt*.8);e.z=lerp(e.z,tz,dt*.8);
    if(e.tp<=0){e.state='tp';e.t=.45;}
    else if(e.cd<=0){e.state=RND()<.55?'orbs':'rings';e.t=e.state==='orbs'?.8:.6;}}
  else if(e.state==='orbs'||e.state==='rings'){face();armR=-2.4;armL=-1.4;if(RND()<.5)R.handGlow.getWorldPosition(_v1),emit(soft,_v1.x,_v1.y,_v1.z,rr(-.5,.5),rr(0,1),rr(-.5,.5),.4,.6,.2,1,0,1);
    if(e.t<=0){bossCast(e,e.state);e.state='idle';e.cd=BOSS.shield?rr(2.6,3.6):rr(1.6,2.4);}}
  else if(e.state==='tp'){R.body.scale.setScalar(Math.max(.05,e.t/.45));if(e.t<=0){for(let i=0;i<24;i++)emit(soft,e.x,e.y+1.5,e.z,rr(-3,3),rr(0,3),rr(-3,3),.7,.6,.2,1,0,2);const a=RND()*TAU,r=rr(7,13);e.x=ARENA.x+Math.cos(a)*r;e.z=ARENA.z+Math.sin(a)*Math.min(r,9);e.state='appear';e.t=.45;e.tp=rr(6,9);}}
  else if(e.state==='appear'){R.body.scale.setScalar(Math.max(.05,1-e.t/.45));face();if(e.t<=0){R.body.scale.setScalar(1);e.state='idle';}}
  else if(e.state==='summon'){face();armR=-2.9;armL=-2.9;e.y+=0;if(RND()<.8)emit(big,e.x+rr(-1,1),e.y+rr(0,3.5),e.z+rr(-1,1),0,2,0,.8,.5,.15,.8,0,0);CAMS(.08);
    if(e.t<=0){summonHorde(e);e.state='idle';e.cd=2;}}
  else if(e.state==='dead'){e.t2=(e.t2||0)+dt;e.y+=dt*1.2;R.body.rotation.z+=dt*2;R.body.scale.setScalar(Math.max(.01,1-e.t2*.35));if(RND()<.9)emit(big,e.x+rr(-1,1),e.y+rr(0,3),e.z+rr(-1,1),rr(-2,2),rr(0,3),rr(-2,2),1,.6,.25,1,0,1);
    if(e.t2>3){e.state='gone';R.g.visible=false;e.respawn=1e9;}R.g.position.set(e.x,e.y,e.z);return;}
  // explosiones de fuego morado
  for(let i=BOSS.blasts.length-1;i>=0;i--){const b=BOSS.blasts[i];b.t-=dt;if(b.t<=0){BOSS.blasts.splice(i,1);const gy=heightAt(b.x,b.z);for(let k=0;k<30;k++){const a=RND()*TAU;emit(sparks,b.x,gy+.3,b.z,Math.cos(a)*rr(2,6),rr(3,8),Math.sin(a)*rr(2,6),.7,.8,.3,1,12,1);}for(let k=0;k<8;k++)emit(big,b.x,gy+.5,b.z,rr(-1,1),rr(0,2),rr(-1,1),.6,.4,.1,.6,0,2);
    if(Math.hypot(P.pos.x-b.x,P.pos.z-b.z)<b.r+.3)hurtPlayer(e.dmg*1.2,b.x,b.z,{kb:9});CAMS(.25);}}
  R.RA.a.rotation.x=lerp(R.RA.a.rotation.x,armR,dt*6);R.LA.a.rotation.x=lerp(R.LA.a.rotation.x,armL,dt*6);
  if(e.flash>0){const f=Math.max(0,e.flash/.12);R.mats.forEach(m=>m.emissive.copy(m.userData.e0).lerp(_white,f));}else R.mats.forEach(m=>m.emissive.copy(m.userData.e0));
  e.yaw=angLerp(e.yaw,e.fy,1-Math.exp(-6*dt));e.y=CASTLE_H+(e.state==='dormant'?2.2:1)+Math.sin(time*1.6)*.25;R.g.position.set(e.x,e.y,e.z);R.g.rotation.y=e.yaw;
  if(BOSS.active)updBossBar();
}
const HORDES=[[['aldeano',5],['esqueleto',2]],[['aldeano',5],['lobo',2],['espectro',2],['golem',1]],[['aldeano',6],['golem',1],['trollcueva',1],['esqueleto',2],['espectro',2]]];
function summonHorde(e){const list=HORDES[Math.min(BOSS.waves,2)],vs=Object.keys(VARIANTS);let n=0;
  for(const [type,c] of list)for(let i=0;i<c;i++){let x,z;for(let k=0;k<30;k++){const a=RND()*TAU,r=rr(10,17);x=ARENA.x+Math.cos(a)*r;z=ARENA.z+Math.sin(a)*r;if(z>THRONE.z+4)break;}
    const m=spawnEnemy(type,x,z,10+Math.floor(RND()*3),{horde:true,variant:vs[(n+i)%4]});m.state='chase';m.home={x:ARENA.x,z:ARENA.z};n++;
    for(let k=0;k<26;k++)emit(big,x+rr(-.6,.6),heightAt(x,z)+rr(0,4),z+rr(-.6,.6),0,rr(1,3),0,.8,.45,.12,.75,0,0);}
  BOSS.hordeAlive=n;BOSS.shield=true;CAMS(.5);showMsg('¡Sylvaran invoca una horda!<br>Su escudo lo protege hasta que la derrotes.',3.2);
}
function onHordeKill(m){if(m.fin){onFinalHordeKill(m);return;}if(m.minion||!BOSS.active)return;BOSS.hordeAlive=Math.max(0,BOSS.hordeAlive-1);
  if(BOSS.hordeAlive===0){BOSS.shield=false;BOSS.waves++;BOSS.best=Math.max(BOSS.best,BOSS.waves);const w=BOSS.waves;
    gainXP(250+w*150,P.pos.x,P.pos.y+2.5,P.pos.z);[['oro',120*w],['pocion',2],['cristal',1+w],['esencia',w]].forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),300+i*200));
    showMsg(`¡Horda ${w} derrotada!<br><span style="color:#ffd27a">+${250+w*150} XP · +${120*w} de oro · pociones y materiales</span>`,3.4);P.mana=Math.min(P.stats.maxMana,P.mana+P.stats.maxMana*.5);updObjectives();saveSoon();}}
function bossDefeated(e){e.state='dead';e.t2=0;BOSS.active=false;BOSS.dead=true;BOSS.shield=false;bossBarShow(false);hitstop=.3;CAMS(1);
  ENEMIES.forEach(a=>{if((a.type==='aldeano'||a.horde)&&a.state!=='gone'&&a.state!=='freed'&&a.state!=='dead'){if(a.type==='aldeano'){a.state='freed';a.t=0;a.R.wp.visible=false;a.R.aura.visible=false;a.R.eyes.color.set(0x302018);if(a.R.flame)a.R.flame.visible=false;}else{a.state='dead';a.t=0;}}});
  gainXP(2500,e.x,e.y+3,e.z);[['oro',1000],['cristal',5],['esencia',5],['pocion',3]].forEach(([it,n],i)=>setTimeout(()=>addItem(it,n),500+i*250));
  showMsg('<b style="color:#c48cff">Sylvaran:</b> «Perdóname, amo Malvor… la llave… se te escapa…»',3.4);
  setTimeout(()=>dropKey(),2600);updObjectives();saveSoon();}
function peaceWorld(anim){orb.material.color.set(0xffe8a0);orb.userData.halo.material.color.set(0xffd070);orbLight.color.set(0xffd080);skyMat.uniforms.peace.value=1;braziers.forEach(b=>b.material.color.set(0xffb040));}
function dropKey(){if(BOSS.key)return;const g=new THREE.Group();g.position.set(ARENA.x,CASTLE_H+1.2,ARENA.z);scene.add(g);const gold=new THREE.MeshStandardMaterial({color:col('#ffd060'),metalness:.8,roughness:.25,emissive:new THREE.Color(0x6a4a00),emissiveIntensity:.6});
  mesh(new THREE.TorusGeometry(.22,.06,8,20),gold,0,.35,0,g,0,0,0,false);mesh(Cyl(.05,.05,.8,8),gold,0,-.15,0,g,0,0,0,false);mesh(Box(.22,.08,.05),gold,.1,-.45,0,g,0,0,0,false);mesh(Box(.16,.08,.05),gold,.08,-.3,0,g,0,0,0,false);mesh(new THREE.OctahedronGeometry(.07,0),basic(0x60ff90),0,.35,0,g,0,0,0,false);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffd070,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(2.6,2.6,1);g.add(gl);
  const beam=new THREE.Mesh(Cyl(.5,.5,30,16,1),new THREE.MeshBasicMaterial({color:0xffe090,transparent:true,opacity:.16,blending:THREE.AdditiveBlending,depthWrite:false}));beam.position.y=14;g.add(beam);
  BOSS.key=g;if(playing)showMsg('¡Sylvaran soltó la <b style="color:#ffd060">Llave de la mazmorra</b>! Recógela.',4);}
function updPotion(dt){const g=BOSS.key;if(!g||!g.visible)return;g.rotation.y+=dt*1.5;g.position.y=CASTLE_H+1.3+Math.sin(time*2)*.2;if(RND()<.3)emit(sparks,g.position.x+rr(-.4,.4),g.position.y,g.position.z+rr(-.4,.4),0,1.5,0,1,1,.85,.3,0,0);
  if(Math.hypot(P.pos.x-g.position.x,P.pos.z-g.position.z)<1.8&&P.alive){g.visible=false;INV.llave=1;for(let i=0;i<60;i++)emit(sparks,P.pos.x,P.pos.y+1.5,P.pos.z,rr(-3,3),rr(0,5),rr(-3,3),1.2,1,.85,.3,2,1);
    toast('🗝️ Llave de la mazmorra','g');showMsg('Conseguiste la <b style="color:#ffd060">Llave de la mazmorra</b>.<br>Las escaleras selladas están en la ciudadela, al este del palacio. ¡Malvor te espera abajo!',5.5);updObjectives();saveSoon();}}
function showVictory(){const pr=PROG[P.cls];$('vStats').innerHTML=`<div class="sbox">Héroe<b>${CLASSES[P.cls].name} Nv ${pr.lvl}</b></div><div class="sbox">Monstruos<b>${STATS.kills}</b></div><div class="sbox">Aldeanos liberados<b>${STATS.freed||0}</b></div><div class="sbox">Cofres<b>${STATS.chests}/${CHESTS.length}</b></div>`;
  setTimeout(()=>{mode='victory';showScreen('victory');},1200);saveSoon();}
