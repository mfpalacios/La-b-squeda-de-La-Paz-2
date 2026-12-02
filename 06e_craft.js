// =====================================================================
//  MESA DE ARTESANÍA (crear accesorios y objetos con materiales)
// =====================================================================
const ACC={};
const TABLE={x:10.5,z:CAMP.z+6.5};
const RECIPES=[
  {k:'bolsa',g:'acc',n:'Bolsa de cuero',ic:'👝',d:'Llevas 4 pociones más (máximo 10).',cost:{cuero:6,madera:2}},
  {k:'morral',g:'acc',n:'Morral del aventurero',ic:'🎒',d:'Llevas 5 pociones más (máximo 15). Necesita la Bolsa.',cost:{cuero:10,hierro:4,colmillo:4},need:'bolsa'},
  {k:'cinturon',g:'acc',n:'Cinturón de pociones',ic:'🧴',d:'Tus pociones curan el 65% de la vida en vez del 45%.',cost:{cuero:4,cristal:2,esencia:1}},
  {k:'carcaj',g:'acc',n:'Carcaj de hueso',ic:'🏹',d:'La Arquera lleva 60 flechas más.',cost:{hueso:8,cuero:4}},
  {k:'amuleto',g:'acc',n:'Amuleto de colmillos',ic:'📿',d:'+6% de probabilidad de golpe crítico.',cost:{colmillo:8,hierro:2}},
  {k:'anillo',g:'acc',n:'Anillo de cristal',ic:'💍',d:'+30 de maná máximo y +30% de recuperación de maná.',cost:{cristal:4,hierro:2}},
  {k:'talisman',g:'acc',n:'Talismán oscuro',ic:'🧿',d:'Recuperas 1.5 de vida por segundo.',cost:{esencia:5,hueso:4}},
  {k:'botas',g:'acc',n:'Botas de pelaje',ic:'🥾',d:'Te mueves un 10% más rápido.',cost:{cuero:8,colmillo:3,pelaje:1}},
  {k:'garra',g:'acc',n:'Guanteletes de hueso',ic:'🦴',d:'Arma de hueso para tu mano libre: +8% de daño.',cost:{hueso:10,colmillo:6,hierro:3}},
  {k:'escudo_dr',g:'acc',n:'Coraza de escamas',ic:'🐉',d:'Escamas de dragón bajo la armadura: −8% de daño recibido.',cost:{escama:4,cuero:6,hierro:4}},
  {k:'saco',g:'acc',n:'Saco de cuero',ic:'🧥',d:'Agilidad: esquivar gasta un 30% menos de aguante y te mueves un 5% más rápido.',cost:{cuero:14,pelaje:2,oro:600}},
  {k:'gorra',g:'acc',n:'Gorra de cazador',ic:'🧢',d:'Ves a los enemigos en el minimapa desde el doble de distancia y a los jefes en el mapa grande.',cost:{cuero:10,colmillo:4,oro:500}},
  {k:'capa',g:'acc',n:'Capa de pelaje',ic:'🧣',d:'+60 de vida máxima.',cost:{pelaje:4,cuero:10,oro:900}},
  {k:'guantes',g:'acc',n:'Guantes curtidos',ic:'🧤',d:'Atacas un 10% más rápido.',cost:{cuero:12,hierro:4,oro:800}},
  {k:'hombreras',g:'acc',n:'Hombreras de hueso',ic:'🦴',d:'−5% de daño recibido.',cost:{hueso:16,hierro:6,oro:900}},
  {k:'munequeras',g:'acc',n:'Muñequeras de hierro',ic:'⛓️',d:'+10% de daño a enemigos cercanos.',cost:{hierro:12,cuero:6,oro:900}},
  {k:'cinto',g:'acc',n:'Cinto de cazador',ic:'🎗️',d:'+10% de daño a enemigos lejanos.',cost:{cuero:10,colmillo:6,oro:900}},
  {k:'collar',g:'acc',n:'Collar de cristal',ic:'🔮',d:'Tus habilidades hacen un 15% más de daño.',cost:{cristal:8,esencia:4,oro:1400}},
  {k:'linterna',g:'acc',n:'Linterna de cristal',ic:'🏮',d:'Más luz en cuevas y mazmorras y +15% de recuperación de maná.',cost:{cristal:6,hierro:4,oro:700}},
  {k:'perlas',g:'acc',n:'Collar de perlas',ic:'🦪',d:'Perlas del río: +40 de vida, +40 de maná y recuperas 1 de vida por segundo.',cost:{perla:6,cristal:2,oro:1200}},
  {k:'pmayor',g:'obj',n:'3 pociones fuertes',ic:'⚗️',d:'Tres pociones de vida preparadas con cristal.',cost:{carne:4,cristal:1,esencia:1,oro:150},give:()=>addItem('pocion',3)},
  {k:'efuerza',g:'obj',n:'Elixir de fuerza',ic:'💪',d:'+30% de daño durante 90 s.',cost:{colmillo:4,esencia:2,oro:250},give:()=>addBuff('fuerza',90)},
  {k:'tpiedra',g:'obj',n:'Tónico de piedra',ic:'🪨',d:'−30% de daño recibido durante 90 s.',cost:{piedra:6,cristal:1,oro:250},give:()=>addBuff('piedra',90)},
  {k:'aceite',g:'obj',n:'Aceite venenoso',ic:'☠️',d:'Tus armas envenenan durante 120 s.',cost:{esencia:2,hueso:3,oro:200},give:()=>addBuff('aceite',120)},
  {k:'pergamino',g:'obj',n:'Pergamino de regreso',ic:'📜',d:'Úsalo desde el inventario de la pausa (o tecla H) para volver al campamento al instante.',cost:{madera:2,cristal:1,oro:300},give:()=>{INV.pergamino=(INV.pergamino||0)+1;}},
  {k:'cuchillos',g:'obj',n:'3 cuchillos de hueso',ic:'🗡️',d:'Arrojadizos (botón 🗡️ o tecla Z). Rápidos y certeros.',cost:{hueso:2,madera:1},give:()=>INV.cuchillos+=3},
  {k:'bomba',g:'obj',n:'2 bombas',ic:'💣',d:'Arrojadizas: explotan en un área y queman.',cost:{esencia:1,madera:2,carne:1},give:()=>INV.bomba+=2},
  {k:'pocion',g:'obj',n:'Poción casera',ic:'🧪',d:'Una poción de vida hecha con carne y hierbas.',cost:{carne:2,madera:1},give:()=>addItem('pocion',1)},
  {k:'flechas',g:'obj',n:'15 flechas de hueso',ic:'🏹',d:'Munición para la Arquera.',cost:{hueso:2,madera:2},give:()=>{P.arrows=Math.min(heroStats('arquera').cap,P.arrows+15);}},
  {k:'elixir',g:'obj',n:'Elixir de maná',ic:'💧',d:'Recupera todo tu maná.',cost:{cristal:1,esencia:1},give:()=>{P.mana=P.stats.maxMana;}}
];
(()=>{const g={bolsa:200,morral:600,cinturon:500,carcaj:300,amuleto:700,anillo:700,talisman:900,botas:500,garra:900,escudo_dr:1500};RECIPES.forEach(r=>{if(g[r.k])r.cost.oro=g[r.k];});})();
function buildCraftTable(){const x=TABLE.x,z=TABLE.z,h=heightAt(x,z),G=new THREE.Group();G.position.set(x,h,z);G.rotation.y=-.9;scene.add(G);
  const wood=new THREE.MeshLambertMaterial({map:woodTex}),dk=std('#3a2614'),met=std('#7a7a80',.6,.4),lea=std('#6a4a30');
  mesh(Box(2.4,.18,1.2),wood,0,.95,0,G);for(const sx of[-1,1])for(const sz of[-1,1])mesh(Box(.14,.95,.14),dk,sx*1.05,.47,sz*.48,G);mesh(Box(2.2,.08,1),dk,0,.3,0,G);
  mesh(Box(.5,.25,.3),met,-.7,1.17,.1,G);mesh(Box(.25,.12,.3),met,-.4,1.12,.1,G);mesh(Cyl(.03,.03,.5,6),dk,.2,1.08,.2,G,0,0,PI/2);mesh(Box(.14,.08,.08),met,.47,1.08,.2,G);
  mesh(Box(.5,.04,.4),lea,.6,1.06,-.2,G,0,.3,0);for(let i=0;i<3;i++)mesh(Box(.06,.06,.4),std('#d8d0b8'),.2+i*.12,1.07,-.25,G,0,.2*i,0);
  mesh(Cyl(.12,.1,.2,8),std('#5a8a6a'),-.9,1.14,-.35,G);mesh(Cyl(.1,.08,.18,8),std('#a8603a'),-.65,1.13,-.4,G);
  const sp=new THREE.Group();sp.position.set(1.4,0,.7);G.add(sp);mesh(Cyl(.05,.05,1.8,6),dk,0,.9,0,sp);mesh(new THREE.PlaneGeometry(1.4,.48),new THREE.MeshLambertMaterial({map:signTex('ARTESANÍA'),side:THREE.DoubleSide}),0,1.6,0,sp,0,0,0,false);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffb050,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.set(0,1.5,0);gl.scale.set(1.4,1.4,1);G.add(gl);
  bake(G);addCull(G,x,z,150);addCircle(x,z,1.3);
  INTERACT.push({x:x+Math.sin(-.9+PI/2)*0,z:z,r:2.8,ic:'🔨',label:'CREAR',hint:'Usar la mesa de artesanía',fn:()=>openCraft()});}
function openCraft(){if(mode!=='play')return;shopM={name:'Mesa de artesanía',hello:'Convierte los materiales de tus batallas en objetos útiles.',craft:true};shopTab='acc';mode='shop';showScreen('shop');renderShop();input.atkHeld=false;stick=null;$('stick').style.display='none';}
function renderCraft(body){
  const list=RECIPES.filter(r=>r.g===shopTab);
  body.innerHTML=`<p class="sub">${shopTab==='acc'?'Los accesorios se crean una sola vez y sirven a <b>todos tus héroes</b>.':'Objetos que se gastan: puedes crearlos tantas veces como quieras.'}</p><div class="wgrid">${list.map(r=>{const own=r.g==='acc'&&ACC[r.k],locked=r.need&&!ACC[r.need];
    const have={cuchillos:INV.cuchillos,bomba:INV.bomba,pocion:INV.pocion+'/'+potCap(),pmayor:INV.pocion+'/'+potCap(),flechas:P.arrows,elixir:Math.round(P.mana),pergamino:INV.pergamino||0,efuerza:P.buf.fuerza>0?Math.ceil(P.buf.fuerza)+' s':'—',tpiedra:P.buf.piedra>0?Math.ceil(P.buf.piedra)+' s':'—',aceite:P.buf.aceite>0?Math.ceil(P.buf.aceite)+' s':'—'};const extra=r.g==='obj'?`<div class="tag">Tienes: ${have[r.k]}</div>`:'';
    return `<div class="wcard ${own?'eq':''}"><div class="wic">${r.ic}</div><b>${r.n}</b><p>${r.d}</p>${extra}${own?'<div class="tag ok">✔ Creado</div>':`<div class="costs">${costHTML(r.cost)}</div><button class="buy" data-r="${r.k}" ${!locked&&canPay(r.cost)?'':'disabled'}>${locked?'Primero: '+RECIPES.find(q=>q.k===r.need).n:'Crear'}</button>`}</div>`;}).join('')}</div>`;
  body.querySelectorAll('button[data-r]').forEach(b=>b.onclick=()=>{const r=RECIPES.find(q=>q.k===b.dataset.r);if(!canPay(r.cost))return;pay(r.cost);
    if(r.g==='acc'){ACC[r.k]=1;refreshStats();}else r.give();toast(r.ic+' '+r.n,'g');for(let k=0;k<30;k++)emit(sparks,TABLE.x+rr(-.8,.8),heightAt(TABLE.x,TABLE.z)+1.2,TABLE.z+rr(-.5,.5),rr(-1,1),rr(1,4),rr(-1,1),.8,1,.75,.3,6,1);saveSoon();renderShop();});
}
