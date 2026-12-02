// =====================================================================
//  HÉROES
// =====================================================================
const CLASSES={
  espadachin:{name:'Espadachín',icon:'🗡️',role:'GUERRERO EQUILIBRADO',diff:'Fácil',res:'Aguante',
    desc:'Un guerrero valiente de la aldea con espada y escudo. Aguanta bien los golpes y castiga de cerca con combos rápidos.',
    hp:130,mana:60,stam:100,speed:1,dmg:13,def:.15,crit:.12,regen:2,passiveRed:.15,
    bars:{Vida:3,Daño:3,Velocidad:3,Alcance:2,Defensa:4},
    atk:{name:'Combo de espada',desc:'3 espadazos seguidos (4 con los sables gemelos). El último es un golpe pesado.',icon:'⚔️'},
    spec:{name:'Torbellino',desc:'Gira con la espada y golpea a todos los enemigos a tu alrededor.',cost:25,icon:'🌪️'},
    passive:{name:'Escudo firme',desc:'Recibe 15% menos daño.'},weak:'Sufre contra enemigos a distancia (esqueletos arqueros, espectros).'},
  arquera:{name:'Arquera',icon:'🏹',role:'TIRADORA A DISTANCIA',diff:'Media',res:'Flechas',
    desc:'Cazadora de los bosques. Ataca desde lejos con una puntería letal, pero tiene poca vida y debe cuidar sus flechas.',
    hp:90,mana:70,stam:115,speed:1.12,dmg:15,def:.05,crit:.25,regen:2.5,passiveRed:0,
    bars:{Vida:2,Daño:3,Velocidad:5,Alcance:5,Defensa:1},
    atk:{name:'Disparo certero',desc:'Dispara hacia la mira. Con la ballesta de repetición dispara ráfagas de 3.',icon:'🏹'},
    spec:{name:'Abanico de flechas',desc:'Dispara 5 flechas en abanico (gasta 5 flechas y maná).',cost:20,icon:'🎯'},
    passive:{name:'Ojo de halcón',desc:'25% de probabilidad de golpe crítico.'},weak:'Poca vida. Si la rodean de cerca está en peligro. Necesita conseguir flechas.'},
  mago:{name:'Mago',icon:'🔮',role:'HECHICERO ARCANO',diff:'Media',res:'Maná',
    desc:'El último sabio del pueblo. Empieza con una simple varita, pero con un bastón o un báculo aprende hechizos devastadores.',
    hp:85,mana:140,stam:90,speed:.98,dmg:17,def:0,crit:.1,regen:7,passiveRed:0,
    bars:{Vida:2,Daño:4,Velocidad:3,Alcance:4,Defensa:1},
    atk:{name:'Orbe arcano',desc:'Lanza un orbe que explota y daña a los enemigos cercanos. Gasta 6 de maná.',icon:'✨'},
    spec:{name:'Nova de fuego',desc:'Un anillo de fuego estalla a tu alrededor y quema a todos los enemigos.',cost:35,icon:'🔥'},
    passive:{name:'Fuente arcana',desc:'Recupera maná mucho más rápido que los demás.'},weak:'Sin defensa. Si se queda sin maná solo puede dar bastonazos.'},
  troll:{name:'Troll',icon:'🧌',role:'TANQUE PESADO',diff:'Media',res:'Vida',
    desc:'Un troll bonachón de las montañas que se unió al pueblo. Aguanta mucho y golpea fuerte, pero es lento y le cuesta esquivar.',
    hp:185,mana:50,stam:110,speed:.82,dmg:20,def:.2,crit:.08,regen:1.5,passiveRed:.2,
    bars:{Vida:4,Daño:4,Velocidad:1,Alcance:3,Defensa:4},
    atk:{name:'Garrotazo',desc:'2 golpes pesados con su arma. El segundo aplasta el suelo.',icon:'🪵'},
    spec:{name:'Pisotón sísmico',desc:'Salta y golpea el suelo: daña y lanza por los aires a los enemigos cercanos.',cost:28,icon:'💥'},
    passive:{name:'Piel de piedra',desc:'Recibe 20% menos daño y no lo empujan.'},weak:'Muy lento y su esquiva es corta. Los enemigos lo rodean con facilidad.'}
};
const CLASS_IDS=['espadachin','arquera','mago','troll'];
const WEAPONS={
  espadachin:[{n:'Espada y escudo',ic:'🗡️',dmg:1,crit:0,reach:0,d:'Equilibrada. El escudo te protege.'},
    {n:'Sable largo',ic:'⚔️',dmg:1.35,crit:.08,reach:.6,d:'Hoja más larga: +35% de daño y +8% de crítico.',cost:{oro:150,hierro:6,colmillo:3}},
    {n:'Mandoble de fuego',ic:'🔥',dmg:1.7,crit:.1,reach:.9,fx:['burn'],d:'Una espada enorme de filo ardiente: +70% de daño y quema a los enemigos.',cost:{oro:400,hierro:10,cristal:3,esencia:2}},
    {n:'Sables gemelos',ic:'⚔️',dmg:2,crit:.2,reach:.5,fx:['poison','slow'],d:'Dos sables envenenados: combo de 4 golpes, +100% de daño, envenenan y ralentizan.',cost:{oro:900,hierro:14,cristal:6,hueso:6,pelaje:2}},
    {n:'Espada de escarcha',ic:'🧊',dmg:2.2,crit:.22,reach:1,fx:['slow','freeze'],m:2,tint:0x5ab8ff,d:'Un mandoble de hielo eterno: +120% de daño, ralentiza y a veces congela.',cost:{oro:2200,hierro:20,cristal:10,esencia:6,pelaje:3}},
    {n:'Hoja del Dragón',ic:'🐲',dmg:2.45,crit:.24,reach:1.1,fx:['burn','bleed'],m:2,tint:0xa01810,d:'Forjada con escamas de dragón: +145% de daño, quema y hace sangrar.',cost:{oro:3800,hierro:24,escama:6,cristal:12,esencia:8}},
    {n:'Espada del Sol',ic:'☀️',dmg:3,crit:.3,reach:1.1,fx:['burn'],legend:true,d:'LEGENDARIA. Forjada con luz solar: daño enorme, 30% de crítico y quemaduras.'}],
  arquera:[{n:'Arco de caza',ic:'🏹',dmg:1,crit:0,cap:60,d:'Rápido y ligero. Carcaj de 60 flechas.'},
    {n:'Ballesta',ic:'🎯',dmg:1.45,crit:.05,cap:120,d:'Virotes pesados: +45% de daño y carcaj de 120.',cost:{oro:150,madera:5,hierro:4,cuero:3}},
    {n:'Ballesta pesada',ic:'🎯',dmg:1.8,crit:.06,cap:150,fx:['poison'],d:'Una ballesta más grande con virotes envenenados: +80% de daño.',cost:{oro:400,hierro:10,cuero:6,esencia:2}},
    {n:'Ballesta de repetición',ic:'🎯',dmg:2.05,crit:.1,cap:190,burst:3,fx:['burn'],d:'Ráfagas de 3 virotes de fuego. +105% de daño.',cost:{oro:900,hierro:14,cristal:6,hueso:8,pelaje:2}},
    {n:'Ballesta de hielo',ic:'❄️',dmg:2.25,crit:.12,cap:220,burst:2,fx:['slow','freeze'],m:2,tint:0x6ad0ff,d:'Flechas de congelamiento: ralentizan y pueden congelar. Ráfagas de 2 virotes.',cost:{oro:2200,hierro:18,cristal:10,esencia:6,pelaje:3}},
    {n:'Ballesta del Trueno',ic:'⚡',dmg:2.45,crit:.14,cap:240,burst:3,fx:['stun','shock'],m:3,tint:0xffd830,d:'Flechas aturdidoras cargadas de rayos que saltan a otros enemigos.',cost:{oro:3800,hierro:22,cristal:14,esencia:8,escama:4}},
    {n:'Ballesta del Fénix',ic:'🐦‍🔥',dmg:2.9,crit:.15,cap:250,burst:3,fx:['fireboom','burn'],legend:true,d:'LEGENDARIA. Cada virote estalla en llamas de fénix.'}],
  mago:[{n:'Varita de aprendiz',ic:'🪄',dmg:1,crit:0,splash:2.2,d:'Una simple varita. Orbes pequeños.'},
    {n:'Bastón arcano',ic:'🦯',dmg:1.4,crit:.04,splash:2.8,d:'+40% de daño y explosiones más grandes.',cost:{oro:150,madera:6,cristal:2}},
    {n:'Báculo de escarcha',ic:'❄️',dmg:1.7,crit:.06,splash:3,fx:['slow'],d:'+70% de daño. Sus orbes congelan y ralentizan.',cost:{oro:400,cristal:5,esencia:3,hueso:4}},
    {n:'Báculo de las estrellas',ic:'🌟',dmg:2,crit:.08,splash:3.3,fx:['burn'],d:'+100% de daño y orbes ardientes.',cost:{oro:900,esencia:8,cristal:6,pelaje:2}},
    {n:'Báculo infernal',ic:'🔥',dmg:2.25,crit:.1,splash:3.5,fx:['burn','fireboom'],m:3,tint:0xff3010,d:'Sus orbes son bolas de fuego que estallan y queman. +125% de daño.',cost:{oro:2200,cristal:12,esencia:8,hueso:8,pelaje:3}},
    {n:'Báculo de la Tormenta',ic:'🌩️',dmg:2.5,crit:.12,splash:3.6,fx:['shock','stun'],m:2,tint:0xffe050,d:'Cada orbe suelta rayos a los enemigos cercanos y puede aturdir.',cost:{oro:3800,cristal:16,esencia:10,escama:4}},
    {n:'Báculo del Vacío',ic:'🕳️',dmg:2.9,crit:.12,splash:3.8,fx:['slow','burn'],legend:true,d:'LEGENDARIA. Tu especial se convierte en «Agujero negro», un hechizo letal.'}],
  troll:[{n:'Garrote',ic:'🪵',dmg:1,crit:0,reach:0,d:'Un tronco con clavos. Sencillo pero eficaz.'},
    {n:'Maza de hierro',ic:'🔨',dmg:1.3,crit:.03,reach:.3,d:'+30% de daño.',cost:{oro:150,piedra:6,hierro:4}},
    {n:'Maza, escudo y guanteletes',ic:'🛡️',dmg:1.5,crit:.04,reach:.3,red:.1,d:'+50% de daño, escudo de roble y guanteletes: −10% de daño recibido.',cost:{oro:400,madera:8,hierro:10,cuero:4}},
    {n:'Hacha de doble filo',ic:'🪓',dmg:1.85,crit:.08,reach:.6,red:.1,fx:['poison'],d:'+85% de daño y golpes amplios que desangran.',cost:{oro:900,hierro:14,cristal:6,piedra:8,pelaje:2}},
    {n:'Maza de púas',ic:'🦔',dmg:2.1,crit:.1,reach:.6,red:.12,fx:['bleed'],m:2,tint:0x5a2018,spikes:1,d:'Picos tan afilados que hacen sangrar: los enemigos pierden vida sin parar.',cost:{oro:2200,hierro:22,piedra:12,colmillo:8,pelaje:3}},
    {n:'Escudo de pinchos',ic:'🌵',dmg:2.3,crit:.1,reach:.6,red:.18,thorns:.45,fx:['bleed'],m:2,tint:0x2a2a30,spikes:2,d:'Maza de púas y escudo con pinchos: quien te golpee recibe el 45% del daño.',cost:{oro:3800,hierro:28,piedra:14,escama:4,cristal:8}},
    {n:'Maza del Titán',ic:'⚒️',dmg:2.8,crit:.1,reach:.8,red:.18,thorns:.25,fx:['stun'],legend:true,d:'LEGENDARIA. Una maza colosal: sus golpes aturden a los enemigos.'}]
};
const ARMOR_N={def:['Ropa de viaje','Cuero endurecido','Cota de malla','Placas de acero','Armadura encantada','Escamas de dragón','Armadura de mithril','Armadura rúnica','Armadura del Guardián','Armadura de La Paz'],troll:['Taparrabos','Coraza de cuero','Coraza de malla','Coraza de hierro','Coraza encantada','Coraza de dragón','Coraza de mithril','Coraza rúnica','Coraza del Guardián','Coraza de La Paz']};
const ARMORS=[{ic:'👕',red:0,hp:0,d:'Sin protección extra.'},
  {ic:'🦺',red:.1,hp:25,d:'−10% de daño recibido y +25 de vida.',cost:{oro:80,cuero:5}},
  {ic:'⛓️',red:.18,hp:50,d:'−18% de daño recibido y +50 de vida.',cost:{oro:200,hierro:8,cuero:4}},
  {ic:'🛡️',red:.26,hp:90,d:'−26% de daño recibido y +90 de vida.',cost:{oro:450,hierro:14,piedra:6}},
  {ic:'✨',red:.33,hp:140,d:'−33% de daño recibido y +140 de vida. Ideal para la ciudadela.',cost:{oro:900,cristal:6,esencia:6,hierro:10}},
  {ic:'🐉',red:.4,hp:200,d:'−40% de daño recibido y +200 de vida. Hecha con escamas de los dragones de la mazmorra.',cost:{oro:1600,escama:6,cristal:8,pelaje:4}},
  {ic:'💠',red:.45,hp:270,d:'−45% de daño y +270 de vida. Mithril ligero como una pluma.',cost:{oro:2800,hierro:30,cristal:12,pelaje:5}},
  {ic:'🔷',red:.5,hp:350,d:'−50% de daño y +350 de vida. Grabada con runas protectoras.',cost:{oro:4200,cristal:16,esencia:12,escama:6}},
  {ic:'🏵️',red:.55,hp:440,d:'−55% de daño y +440 de vida. La armadura de los antiguos guardianes.',cost:{oro:6500,cristal:20,esencia:16,escama:10,pelaje:6}},
  {ic:'🌟',red:.6,hp:550,d:'−60% de daño y +550 de vida. Bendecida con la luz de La Paz.',cost:{oro:9500,cristal:26,esencia:20,escama:14,pelaje:8}}];
const armorName=(id,i)=>(id==='troll'?ARMOR_N.troll:ARMOR_N.def)[i];
const SKILLS={
  espadachin:[{id:'embestida',n:'Embestida',ic:'💨',cost:20,cd:6,d:'Te lanzas hacia delante y cortas a todos los enemigos en línea.'},{id:'salto',n:'Salto devastador',ic:'⬇️',cost:28,cd:8,d:'Saltas y clavas la espada en el suelo: gran daño y aturde alrededor.'},{id:'tajo',n:'Tajo venenoso',ic:'🧪',cost:30,cd:9,d:'Una onda cortante en abanico que envenena y ralentiza.'},{id:'saltoalto',n:'Salto elevado',ic:'🦅',cost:30,cd:7,price:{oro:2500,cristal:8,esencia:5},d:'Un gran salto hasta el enemigo que apuntas (hasta 18 m) y caes golpeando el suelo.'},{id:'huracan',n:'Huracán de acero',ic:'🌪️',cost:45,cd:13,price:{oro:5500,cristal:14,esencia:10},d:'Un torbellino gigante durante 3 s que arrastra y corta a todos en un área enorme. Puedes moverte mientras giras.'}],
  arquera:[{id:'xbolt',n:'Virote explosivo',ic:'💣',cost:18,cd:5,d:'Un virote que explota y lanza por los aires (gasta 1 flecha).'},{id:'lluvia',n:'Lluvia venenosa',ic:'☠️',cost:26,cd:9,d:'Flechas envenenadas caen donde apuntas y dejan una nube tóxica.'},{id:'fenix',n:'Flecha de fuego perforante',ic:'🔥',cost:28,cd:7,d:'Una flecha ardiente que atraviesa y quema a todos en línea.'},{id:'hielo',n:'Flecha de hielo',ic:'🧊',cost:24,cd:6,price:{oro:2500,cristal:8,esencia:5},d:'Una flecha helada que atraviesa y congela a todos los enemigos en línea.'},{id:'aturdir',n:'Abanico aturdidor',ic:'💫',cost:34,cd:10,price:{oro:5500,cristal:14,esencia:10},d:'Disparas 7 flechas en abanico que aturden a todos los que tocan.'}],
  mago:[{id:'cadena',n:'Cadena de rayos',ic:'⚡',cost:22,cd:4,d:'Un rayo salta entre hasta 5 enemigos.'},{id:'ventisca',n:'Ventisca',ic:'❄️',cost:30,cd:9,d:'Congela a los enemigos donde apuntas durante unos segundos.'},{id:'meteoros',n:'Lluvia de meteoros',ic:'☄️',cost:40,cd:8,d:'Meteoros caen donde apuntas y arrasan con todo.'},{id:'llamarada',n:'Llamarada',ic:'🔥',cost:30,cd:6,price:{oro:2500,cristal:8,esencia:5},d:'Un torrente de fuego sale de tus manos y quema a todos los que tienes delante.'},{id:'rayo',n:'Rayo supremo',ic:'🌩️',cost:48,cd:11,price:{oro:5500,cristal:14,esencia:10},d:'Un rayo colosal cae del cielo donde apuntas: daño enorme y aturde a todo el área.'}],
  troll:[{id:'rugido',n:'Rugido aterrador',ic:'😤',cost:20,cd:10,d:'Aturde a todos los enemigos cercanos durante unos segundos.'},{id:'carga',n:'Carga con escudo',ic:'🛡️',cost:22,cd:7,d:'Embistes con el escudo, apartas y aturdes a los enemigos.'},{id:'terremoto',n:'Terremoto',ic:'🌋',cost:32,cd:10,d:'Golpes sísmicos en línea que lanzan a todos por los aires.'},{id:'sangria',n:'Golpe sangrante',ic:'🩸',cost:30,cd:9,price:{oro:2500,cristal:8,esencia:5},d:'Golpeas el suelo con picos: daño en un área grande y todos sangran.'},{id:'pinchos',n:'Coraza de pinchos',ic:'🌵',cost:30,cd:16,price:{oro:5500,cristal:14,esencia:10},d:'Durante 8 s te cubres de pinchos: quien te golpee recibe el 80% del daño y sangra.'}]
};
const UP_KEYS=['fuerza','cuerpo','punteria','critico','letal','vitalidad','coraza','regen','energia','mana','flujo','especial'];
const PROG={};CLASS_IDS.forEach(id=>{PROG[id]={lvl:1,xp:0,sp:0,w:0,a:0,sk:[],up:{}};UP_KEYS.forEach(k=>PROG[id].up[k]=0);});
const skillOn=(id,i)=>i<3?PROG[id].w>=i+1:PROG[id].sk.includes(i);
function skillsOf(id){return SKILLS[id].filter((s,i)=>skillOn(id,i));}
function skillCost(s){return Math.max(5,s.cost-2*PROG[P.cls].up.especial);}
const UPGRADES=[
  {k:'fuerza',n:'Fuerza',ic:'💪',d:'+5% de daño en todos tus ataques.'},
  {k:'cuerpo',n:'Combate cercano',ic:'🗡️',d:'+6% de daño a enemigos cerca de ti (menos de 5 m).'},
  {k:'punteria',n:'Puntería',ic:'🎯',d:'+6% de daño a enemigos lejanos (más de 5 m).'},
  {k:'critico',n:'Ojo crítico',ic:'👁️',d:'+1.5% de probabilidad de golpe crítico.'},
  {k:'letal',n:'Golpe letal',ic:'💥',d:'Los críticos hacen +10% más de daño.'},
  {k:'vitalidad',n:'Vitalidad',ic:'❤️',d:'+22 de vida máxima.'},
  {k:'coraza',n:'Piel dura',ic:'🛡️',d:'−1.5% de daño recibido.'},
  {k:'regen',n:'Regeneración',ic:'💚',d:'Recuperas +0.35 de vida por segundo.'},
  {k:'energia',n:'Aguante',ic:'⚡',d:'+10 de aguante máximo.'},
  {k:'mana',n:'Reserva de maná',ic:'🔵',d:'+12 de maná máximo.'},
  {k:'flujo',n:'Flujo arcano',ic:'🌀',d:'Recuperas el maná un 10% más rápido.'},
  {k:'especial',n:'Maestría',ic:'✨',d:'Habilidades +12% más fuertes y 2 de maná más baratas.'}
];
const MAXUP=50;
const xpNeed=l=>Math.round(50*Math.pow(l,1.4));
function heroStats(id){const C=CLASSES[id],p=PROG[id],u=p.up,l=p.lvl-1,W=WEAPONS[id][p.w],A=ARMORS[p.a],X=(typeof ACC!=='undefined')?ACC:{},RL=(typeof REL!=='undefined')?REL:{},B=(typeof P!=='undefined'&&P.buf)?P.buf:{};
  return {maxHp:Math.round(C.hp*(1+.09*l)+u.vitalidad*22+A.hp+(X.capa?60:0)+(RL.corazon?80:0)+(RL.corteza?120:0)+(X.perlas?40:0)),maxMana:Math.round(C.mana+6*l+u.mana*12+(X.anillo?30:0)+(X.perlas?40:0)),maxSt:Math.round(C.stam+3*l+u.energia*10),
    dmg:C.dmg*(1+.08*l)*(1+.05*u.fuerza)*W.dmg*(X.garra?1.08:1)*(RL.llama?1.2:1)*(B.fuerza>0?1.3:1),melee:(1+.06*u.cuerpo)*(X.munequeras?1.1:1),ranged:(1+.06*u.punteria)*(X.cinto?1.1:1),
    def:C.def,crit:C.crit+(W.crit||0)+(X.amuleto?.06:0)+.015*u.critico,critMul:1.7+.1*u.letal,specMul:(1+.12*u.especial)*(X.collar?1.15:1),specCost:Math.max(5,C.spec.cost-2*u.especial),
    speed:C.speed*(X.botas?1.1:1)*(X.saco?1.05:1)*(RL.colmillo?1.12:1),regen:C.regen*(X.anillo?1.3:1)*(1+.1*u.flujo)*(X.linterna?1.15:1),hpRegen:(X.talisman?1.5:0)+.35*u.regen+(RL.corazon?2:0)+(X.perlas?1:0),
    atkSpd:(X.guantes?1.1:1)*(RL.colmillo?1.2:1),dodgeCost:(X.saco?.7:1)*(RL.colmillo?.5:1),thorns:W.thorns||0,
    red:1-(1-C.passiveRed)*(1-A.red)*(1-(W.red||0))*(1-(X.escudo_dr?.08:0))*(1-(X.hombreras?.05:0))*(1-.015*u.coraza)*(1-(RL.piel?.15:0))*(1-(RL.corteza?.15:0))*(1-(B.piedra>0?.3:0))*(1-C.def*.5),
    cap:(W.cap||99)+(id==='arquera'&&X.carcaj?60:0),reach:W.reach||0,splash:W.splash||2.2,burst:W.burst||1,fx:(W.fx||[]).concat(B.aceite>0?['poison']:[]).concat(RL.llama?['burn']:[]),legend:!!W.legend};}
// ---------- texturas pintadas para los héroes ----------
function ctex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;}t.anisotropy=4;return t;}
function heroTextures(){if(HM.tabard)return;
  HM.tabard=new THREE.MeshStandardMaterial({roughness:.85,side:THREE.DoubleSide,map:ctex(128,256,(g,w,h)=>{g.fillStyle='#7a1210';g.fillRect(0,0,w,h);g.fillStyle='#5a0c0a';for(let y=0;y<h;y+=6)g.fillRect(0,y,w,1);
    g.strokeStyle='#d8b058';g.lineWidth=7;g.strokeRect(5,5,w-10,h-10);g.lineWidth=2;g.strokeRect(13,13,w-26,h-26);
    g.fillStyle='#e0b85a';g.fillRect(w/2-9,40,18,120);g.fillRect(w/2-38,78,76,18);g.beginPath();g.arc(w/2,87,24,0,7);g.lineWidth=5;g.strokeStyle='#e0b85a';g.stroke();
    g.beginPath();g.moveTo(w/2,170);g.lineTo(w/2-30,215);g.lineTo(w/2+30,215);g.closePath();g.fill();})});
  HM.capeK=new THREE.MeshStandardMaterial({roughness:.9,side:THREE.DoubleSide,map:ctex(128,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7e1412');gr.addColorStop(1,'#4a0a08');g.fillStyle=gr;g.fillRect(0,0,w,h);
    g.fillStyle='#d8b058';g.fillRect(0,h-14,w,8);g.fillRect(0,0,6,h);g.fillRect(w-6,0,6,h);g.beginPath();g.arc(w/2,90,30,0,7);g.lineWidth=5;g.strokeStyle='#d8b058';g.stroke();g.fillRect(w/2-5,60,10,60);g.fillRect(w/2-28,85,56,10);})});
  HM.robeT=new THREE.MeshStandardMaterial({roughness:.85,map:ctex(256,128,(g,w,h)=>{g.fillStyle='#24337a';g.fillRect(0,0,w,h);g.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<300;i++)g.fillRect(Math.random()*w,Math.random()*h,2,2);
    g.fillStyle='#c8a048';g.fillRect(0,h-26,w,20);g.fillStyle='#24337a';g.font='bold 15px serif';const R='ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃ';for(let i=0;i<16;i++)g.fillText(R[i%R.length],i*16+3,h-10);
    g.fillStyle='rgba(200,160,72,.55)';for(let i=0;i<8;i++){g.beginPath();g.arc(16+i*32,30+(i%2)*26,3,0,7);g.fill();}},true)});
  HM.leatherT=new THREE.MeshStandardMaterial({roughness:.8,map:ctex(128,128,(g,w,h)=>{g.fillStyle='#5a3a22';g.fillRect(0,0,w,h);for(let i=0;i<500;i++){g.fillStyle=`rgba(${20+Math.random()*40|0},10,0,${Math.random()*.25})`;g.fillRect(Math.random()*w,Math.random()*h,3,2);}
    g.strokeStyle='#8a6a3a';g.lineWidth=2;g.setLineDash([4,3]);g.strokeRect(6,6,w-12,h-12);g.setLineDash([]);g.beginPath();for(let x=0;x<w;x+=16){g.moveTo(x,h/2);g.quadraticCurveTo(x+8,h/2-10,x+16,h/2);}g.stroke();},true)});
  HM.tattoo=new THREE.MeshStandardMaterial({roughness:.8,map:ctex(256,256,(g,w,h)=>{g.fillStyle='#7d9a5a';g.fillRect(0,0,w,h);for(let i=0;i<900;i++){g.fillStyle=`rgba(40,70,30,${Math.random()*.18})`;g.beginPath();g.arc(Math.random()*w,Math.random()*h,Math.random()*4,0,7);g.fill();}
    g.strokeStyle='rgba(40,60,110,.55)';g.lineWidth=5;g.lineCap='round';for(let k=0;k<4;k++){const x=30+k*60;g.beginPath();g.moveTo(x,20);g.lineTo(x+18,60);g.lineTo(x,100);g.lineTo(x+18,140);g.stroke();g.beginPath();g.arc(x+9,190,14,0,7);g.stroke();}},true)});
  HM.loin=new THREE.MeshStandardMaterial({roughness:.9,side:THREE.DoubleSide,map:ctex(64,128,(g,w,h)=>{g.fillStyle='#6a4426';g.fillRect(0,0,w,h);g.fillStyle='#a8302a';for(let y=14;y<h;y+=30){g.fillRect(0,y,w,6);g.fillStyle='#e8d8b0';for(let x=4;x<w;x+=12)g.fillRect(x,y+10,6,6);g.fillStyle='#a8302a';}
    g.fillStyle='#3a2414';for(let x=0;x<w;x+=8){g.beginPath();g.moveTo(x,h);g.lineTo(x+4,h-10);g.lineTo(x+8,h);g.fill();}})});
}
// ---------- materiales ----------
const HM={};
function hmats(){
  HM.steel=std('#b4bcc6',.55,.32);HM.steel2=std('#8a929c',.55,.4);HM.dark=std('#4a5058',.5,.5);HM.chain=std('#6a7078',.6,.55);HM.cloth=std('#8a1a16',0,.9);HM.leather=std('#4a3020',0,.85);HM.leather2=std('#6a4a30',0,.85);HM.skin=std('#d8a888',0,.65);HM.gold=std('#d0a84e',.6,.35);
  HM.blade=new THREE.MeshStandardMaterial({color:col('#e4ebf2'),metalness:.5,roughness:.2,emissive:new THREE.Color(0x4a7aff),emissiveIntensity:0});
  HM.white=basic(0xf4f0e8);HM.pupil=basic(0x1a1410);
  HM.fireblade=new THREE.MeshStandardMaterial({color:col('#f0d0b0'),metalness:.6,roughness:.25,emissive:new THREE.Color(0xff5010),emissiveIntensity:.55});HM.sunblade=new THREE.MeshStandardMaterial({color:col('#fff0b0'),metalness:.8,roughness:.2,emissive:new THREE.Color(0xffb020),emissiveIntensity:.8});
  HM.ice=new THREE.MeshStandardMaterial({color:col('#a8e8ff'),emissive:new THREE.Color(0x40a8ff),emissiveIntensity:1,roughness:.1,flatShading:true});HM.void=new THREE.MeshStandardMaterial({color:col('#1a0828'),emissive:new THREE.Color(0x6020c0),emissiveIntensity:.8,roughness:.2,flatShading:true});HM.titan=new THREE.MeshStandardMaterial({color:col('#c8b070'),metalness:.7,roughness:.3,emissive:new THREE.Color(0xff9020),emissiveIntensity:.25});HM.phoenix=new THREE.MeshStandardMaterial({color:col('#c83a1a'),metalness:.4,roughness:.35,emissive:new THREE.Color(0xff3a00),emissiveIntensity:.35});
  HM.green=std('#2f5a2a',0,.9);HM.green2=std('#1f3a1c',0,.9);HM.hair=std('#8a3a1a',0,.8);HM.bow=std('#5a3a1a',0,.6);HM.wood=std('#6a4426',0,.75);
  HM.robe=std('#22306e',0,.85);HM.robe2=std('#141c44',0,.9);HM.beard=std('#ece8e0',0,.9);HM.staff=std('#4a2e18',0,.7);
  HM.crystal=new THREE.MeshStandardMaterial({color:col('#7affb0'),emissive:new THREE.Color(0x3aff90),emissiveIntensity:1.2,roughness:.2,flatShading:true});
  HM.crystalP=new THREE.MeshStandardMaterial({color:col('#c8a0ff'),emissive:new THREE.Color(0x8a50ff),emissiveIntensity:1.3,roughness:.2,flatShading:true});
  HM.tskin=std('#7d9a5a',0,.8);HM.tskin2=std('#6a8a4c',0,.8);HM.belly=std('#a8bb80',0,.8);HM.thair=std('#a85a2a',0,.85);HM.tusk=std('#f2ead4',0,.5);HM.club=std('#5a3a20',0,.9);HM.fur=std('#8a6a4a',0,.95);HM.stone=std('#8a8580',0,.9,{flatShading:true});
}
function rigBase(o){
  const root=new THREE.Group();root.scale.setScalar(o.scale||.92);scene.add(root);
  const body=new THREE.Group();body.position.y=.55;root.add(body);
  const rig=new THREE.Group();rig.position.y=-.55;body.add(rig);
  const hips=new THREE.Group();hips.position.y=.98;rig.add(hips);
  const torso=new THREE.Group();torso.position.y=.08;hips.add(torso);
  const head=new THREE.Group();head.position.y=o.headY||.66;torso.add(head);
  const L1=o.armL1||.34,L2=o.armL2||.3;
  function arm(side,ua,la,mU,mL,handM,cuff){const sh=new THREE.Group();sh.rotation.order='YXZ';sh.position.set(side*(o.shX||.33),o.shY||.5,0);torso.add(sh);
    mesh(Cyl(ua,ua*.88,L1,10),mU,0,-L1/2,0,sh);mesh(Sph(ua*.95,10,8),mU,0,-L1,0,sh);mesh(Cyl(la,la*1.08,L2,10),mL,0,-L1-L2/2+.02,0,sh);
    if(cuff)mesh(Cyl(la*1.25,la*1.3,.09,10),cuff,0,-L1-L2+.08,0,sh);
    const wr=new THREE.Group();wr.position.y=-(L1+L2-.02);sh.add(wr);mesh(Box((o.hand||.075)*1.5,(o.hand||.075)*1.7,(o.hand||.075)*1.3),handM||mU,0,-.03,0,wr);return {sh,wr};}
  function leg(side,mU,mL,mB,knee){const th=new THREE.Group();th.position.set(side*(o.legX||.12),-.06,0);hips.add(th);const r=o.thR||.09;
    mesh(Cyl(r,r*.84,.44,10),mU,0,-.22,0,th);const kn=new THREE.Group();kn.position.y=-.44;th.add(kn);
    if(knee)mesh(Sph(r*.95,10,8),knee,0,0,.03,kn);
    mesh(Cyl(r*.87,r*.74,.4,10),mL,0,-.2,0,kn);mesh(Box(r*1.55,.11,.28),mB,0,-.43,.05,kn);return {th,kn};}
  return {root,body,rig,hips,torso,head,arm,leg,phase:0,pose:{x:-.35,y:-.15,z:0,w:.5},tiers:[[],[],[],[],[]],tierRefs:[{},{},{},{},{}]};
}
function eyesFace(head,y,z,sep,r,mat){for(const s of[-1,1]){mesh(Sph(r,10,8),HM.white,s*sep,y,z,head,0,0,0,false);mesh(Sph(r*.55,8,6),mat||HM.pupil,s*sep,y,z+r*.6,head,0,0,0,false);}}
function mkSaber(len,curve){const g=new THREE.Group();
  mesh(Cyl(.03,.03,.26,8),HM.leather,0,0,0,g,PI/2,0,0);mesh(Box(.32,.05,.07),HM.gold,0,0,.14,g);mesh(Sph(.045,8,6),HM.gold,0,0,-.14,g);
  const seg=3,sl=len/seg;for(let i=0;i<seg;i++){const z=.18+sl*(i+.5),y=curve*Math.pow((i+.5)/seg,2);mesh(Box(.075-i*.008,.02,sl+.02),HM.blade,0,y,z,g,-curve*1.6*(i/seg),0,0);}
  const tip=new THREE.Object3D();tip.position.set(0,curve,.18+len);g.add(tip);const base=new THREE.Object3D();base.position.z=.3;g.add(base);return {g,tip,base};}
function mkGreat(len,w,bm,gm,glowC,sunny){const g=new THREE.Group();
  mesh(Cyl(.032,.032,.34,8),HM.leather,0,0,-.04,g,PI/2,0,0);mesh(Box(.5,.06,.09),gm,0,0,.15,g);mesh(Sph(.06,10,8),gm,0,0,-.23,g);
  mesh(Box(w,.03,len),bm,0,0,.2+len/2,g,0,0,0);mesh(Cone(w*.5,.25,4),bm,0,0,.2+len+.12,g,PI/2,0,PI/4);mesh(Box(w*.25,.035,len*.85),gm,0,0,.2+len*.45,g);
  if(sunny){mesh(new THREE.TorusGeometry(.16,.03,6,16),gm,0,0,.15,g,0,0,0);for(let i=0;i<8;i++){const a=i/8*TAU;mesh(Cone(.03,.14,4),gm,Math.cos(a)*.24,Math.sin(a)*.24,.15,g,0,0,a-PI/2);}}
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:glowC,transparent:true,opacity:.6,blending:THREE.AdditiveBlending,depthWrite:false}));gl.position.z=.2+len*.6;gl.scale.set(w*6,len*1.2,1);g.add(gl);
  const tip=new THREE.Object3D();tip.position.z=.2+len+.2;g.add(tip);const base=new THREE.Object3D();base.position.z=.35;g.add(base);return {g,tip,base};}
function buildKnight(){
  const H=rigBase({});const {hips,torso,head}=H;
  heroTextures();const PL=HM.steel,PL2=HM.steel2,TR=HM.gold;
  // cadera: faldón de malla, cinturón, escarcelas y sobreveste
  mesh(Cyl(.26,.34,.36,18),HM.chain,0,-.15,0,hips);mesh(Cyl(.255,.265,.09,18),HM.leather,0,0,0,hips);mesh(Box(.1,.08,.035),TR,0,0,.262,hips);mesh(Box(.04,.05,.04),HM.steel2,0,0,.28,hips);
  for(const s of[-1,1]){const ts=new THREE.Group();ts.position.set(s*.18,-.05,.1);ts.rotation.set(-.1,s*.25,s*.16);hips.add(ts);for(let k=0;k<3;k++){mesh(Box(.19,.08,.045),PL,0,-k*.07,k*.012,ts,.15,0,0);mesh(Box(.192,.012,.047),TR,0,-k*.07+.034,k*.012,ts,.15,0,0);}
    mesh(Cyl(.11,.1,.14,10,1,true),PL,s*.24,-.02,-.02,hips,0,0,s*.35);}
  mesh(new THREE.PlaneGeometry(.3,.46),HM.tabard,0,-.27,.27,hips,-.08,0,0,false);mesh(new THREE.PlaneGeometry(.3,.46),HM.tabard,0,-.27,-.27,hips,.08,PI,0,false);
  // torso: peto redondeado, gorguera, sobreveste y cinto
  mesh(Sph(.3,20,16),PL,0,.36,.0,torso).scale.set(.92,1.05,.66);mesh(Box(.48,.24,.3),PL,0,.17,0,torso);mesh(Box(.025,.36,.03),TR,0,.36,.205,torso,-.05,0,0);
  mesh(new THREE.PlaneGeometry(.3,.42),HM.tabard,0,.27,.205,torso,-.08,0,0,false);
  for(let k=0;k<3;k++)mesh(Cyl(.255-k*.004,.26-k*.004,.05,18),k===1?TR:PL2,0,.08+k*.045,0,torso);
  mesh(Cyl(.16,.2,.14,18),PL,0,.6,0,torso);mesh(Cyl(.165,.165,.025,18),TR,0,.67,0,torso);mesh(Cyl(.205,.205,.025,18),TR,0,.54,0,torso);
  for(const s of[-1,1]){const pa=new THREE.Group();pa.position.set(s*.34,.55,0);torso.add(pa);for(let k=0;k<3;k++){const m=mesh(new THREE.SphereGeometry(.17-k*.012,16,10,0,TAU,0,PI*.5),k?PL2:PL,s*k*.025,-k*.06,0,pa,0,0,s*(.25+k*.12));m.scale.set(1,.8,1.15);}
    const tr=mesh(new THREE.TorusGeometry(.165,.012,6,20,PI),TR,0,0,0,pa,0,PI/2,s>0?-PI/2-.25:PI/2+.25);for(let k=0;k<3;k++)mesh(Sph(.018,6,4),TR,s*.12,.04,-.08+k*.08,pa,0,0,0,false);}
  // cabeza: yelmo con visera, camal de malla, corona y penacho
  mesh(Cyl(.07,.08,.12,10),HM.skin,0,-.02,0,head);mesh(Cyl(.16,.21,.15,16,1,true),HM.chain,0,-.01,0,head);
  mesh(new THREE.SphereGeometry(.18,20,14,0,TAU,0,PI*.55),PL,0,.12,0,head);mesh(Cyl(.18,.168,.16,20),PL,0,.06,0,head);
  mesh(new THREE.CylinderGeometry(.192,.18,.15,18,1,true,-1,2),PL2,0,.07,0,head);mesh(Box(.022,.2,.03),PL,0,.1,.19,head);
  for(const s of[-1,1]){mesh(Box(.07,.016,.02),basic(0x050505),s*.05,.11,.193,head,0,0,0,false);for(let k=0;k<3;k++)mesh(Sph(.008,4,3),basic(0x050505),s*.06+s*k*.022,.02,.185,head,0,0,0,false);}
  mesh(new THREE.TorusGeometry(.182,.016,6,24),TR,0,.17,0,head,PI/2,0,0);for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Cone(.02,.06,4),TR,Math.cos(a)*.18,.21,Math.sin(a)*.18,head);}
  for(let i=0;i<7;i++){const f=mesh(Sph(.05,8,6),HM.cloth,0,.32-i*.012,.06-i*.075,head,-.2-i*.15,0,0);f.scale.set(.6,1.6,1);}mesh(Cyl(.025,.03,.08,8),TR,0,.27,.05,head);
  const cg=new THREE.PlaneGeometry(.6,1.15,1,8);cg.translate(0,-.575,0);H.cape=mesh(cg,HM.capeK,0,.6,-.19,torso);
  H.RA=H.arm(-1,.075,.07,HM.chain,PL,PL,PL2);H.LA=H.arm(1,.075,.07,HM.chain,PL,PL,PL2);
  for(const A of[H.RA,H.LA]){mesh(Cyl(.085,.08,.18,12),PL,0,-.12,0,A.sh);mesh(Sph(.088,12,8),PL2,0,-.34,.02,A.sh);mesh(Cone(.07,.08,8),PL,0,-.34,.07,A.sh,PI/2,0,0);
    mesh(Cyl(.082,.075,.2,12),PL,0,-.5,0,A.sh);mesh(Cyl(.086,.086,.02,12),TR,0,-.42,0,A.sh);mesh(Cyl(.07,.1,.09,12),PL2,0,.03,0,A.wr);for(let k=0;k<3;k++)mesh(Box(.12,.025,.1),PL,0,-.06-k*.03,.01,A.wr);}
  // tier 0: espada + escudo
  const sw=new THREE.Group();H.RA.wr.add(sw);
  mesh(Cyl(.03,.03,.24,8),HM.leather,0,0,0,sw,PI/2,0,0);mesh(Box(.36,.045,.06),HM.gold,0,0,.13,sw);mesh(Sph(.045,8,6),HM.gold,0,0,-.13,sw);
  mesh(Box(.075,.018,1.05),HM.blade,0,0,.68,sw);mesh(Cone(.037,.12,4),HM.blade,0,0,1.26,sw,PI/2,0,PI/4);
  const t0=new THREE.Object3D();t0.position.z=1.25;sw.add(t0);const b0=new THREE.Object3D();b0.position.z=.25;sw.add(b0);
  const shd=new THREE.Group();shd.position.set(.1,.08,.04);H.LA.wr.add(shd);
  mesh(Cyl(.36,.36,.05,24),HM.cloth,0,0,0,shd,0,0,PI/2);mesh(new THREE.TorusGeometry(.37,.025,6,24),HM.gold,.03,0,0,shd,0,PI/2,0);mesh(Sph(.08,12,8),HM.gold,.04,0,0,shd);
  mesh(Box(.02,.5,.06),HM.gold,.035,0,0,shd);mesh(Box(.02,.06,.5),HM.gold,.035,0,0,shd);
  H.tiers[0].push(sw,shd);H.tierRefs[0]={tip:t0,base:b0};
  // tier 1: sable largo
  const s1=mkSaber(1.45,.09);H.RA.wr.add(s1.g);H.tiers[1].push(s1.g);H.tierRefs[1]={tip:s1.tip,base:s1.base};
  // tier 2: mandoble de fuego
  const gs=mkGreat(1.75,.15,HM.fireblade,HM.dark,0xff6020);H.RA.wr.add(gs.g);H.tiers[2].push(gs.g);H.tierRefs[2]={tip:gs.tip,base:gs.base};
  // tier 3: sables gemelos
  const s2=mkSaber(1.35,.12),s3=mkSaber(1.35,.12);H.RA.wr.add(s2.g);H.LA.wr.add(s3.g);H.tiers[3].push(s2.g,s3.g);H.tierRefs[3]={tip:s2.tip,base:s2.base,tipL:s3.tip,baseL:s3.base};
  // tier 4: Espada del Sol
  const sun=mkGreat(2.05,.19,HM.sunblade,HM.gold,0xffc040,true);H.RA.wr.add(sun.g);H.tiers[4].push(sun.g);H.tierRefs[4]={tip:sun.tip,base:sun.base};
  H.LL=H.leg(1,HM.chain,HM.steel,HM.steel2,HM.steel);H.RL=H.leg(-1,HM.chain,HM.steel,HM.steel2,HM.steel);
  for(const L of[H.LL,H.RL]){mesh(Cyl(.1,.09,.3,12),HM.steel,0,-.17,.01,L.th);mesh(Box(.04,.26,.03),HM.gold,0,-.17,.1,L.th);mesh(Sph(.085,12,8),HM.steel2,0,0,.04,L.kn);mesh(Cone(.06,.08,8),HM.steel,0,.02,.1,L.kn,PI/2,0,0);
    mesh(Cyl(.085,.07,.32,12),HM.steel,0,-.2,0,L.kn);mesh(Box(.13,.06,.3),HM.steel2,0,-.43,.07,L.kn);for(let k=0;k<3;k++)mesh(Box(.12,.04,.07),HM.steel,0,-.41,.14+k*.06,L.kn,.15,0,0);}
  H.trailC=[.45,.65,1];return H;
}
function mkCrossbow(rep,big,fen){const g=new THREE.Group();const wm=fen?HM.phoenix:HM.wood;
  mesh(Box(.07,.09,.8),wm,0,0,.25,g);mesh(Box(.05,.05,.25),wm,0,-.08,-.05,g,.4,0,0);if(big){mesh(Box(.1,.12,.5),HM.steel2,0,-.02,.35,g);mesh(Box(.04,.18,.06),HM.leather,0,-.12,.05,g);}
  if(fen){for(const s of[-1,1])mesh(Cone(.05,.3,4),HM.gold,s*.42,.02,.48,g,0,0,s*PI/2);const fl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xff5a10,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));fl.position.set(0,.06,.62);fl.scale.set(.9,.9,1);g.add(fl);}
  for(const s of[-1,1]){const l=new THREE.Group();l.position.set(0,.02,.6);l.rotation.y=s*.28;g.add(l);mesh(Cyl(.018,.026,.42,6),HM.bow,s*.2,0,0,l,0,0,PI/2);}
  mesh(Box(.1,.06,.08),HM.steel2,0,.02,.62,g);mesh(new THREE.TorusGeometry(.07,.012,4,10),HM.steel2,0,0,.7,g);
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute([-.38,.02,.49,0,.04,.32,.38,.02,.49],3));g.add(new THREE.Line(sg,new THREE.LineBasicMaterial({color:0xe8e0c8})));
  mesh(Cyl(.012,.012,.4,4),HM.steel2,0,.07,.5,g,PI/2,0,0,false);
  if(rep){mesh(Box(.12,.14,.3),HM.leather2,0,.14,.32,g);mesh(Box(.13,.02,.31),HM.gold,0,.21,.32,g);mesh(Cyl(.015,.015,.22,5),HM.steel2,.1,.1,.2,g,0,0,1.2);}
  if(big)g.scale.setScalar(1.25);const muz=new THREE.Object3D();muz.position.set(0,.07,.75);g.add(muz);return {g,muz};}
function buildArcher(){
  const H=rigBase({scale:.9,shX:.3,legX:.11,thR:.08});const {hips,torso,head}=H;
  heroTextures();
  // cadera: falda de tiras de cuero, cinturón con bolsas y daga
  mesh(Cyl(.2,.27,.3,14),HM.green2,0,-.15,0,hips);mesh(Cyl(.215,.225,.08,14),HM.leatherT,0,0,0,hips);mesh(new THREE.TorusGeometry(.04,.01,6,12),HM.gold,0,0,.23,hips);
  for(let i=0;i<8;i++){const a=i/8*TAU;if(Math.abs(Math.sin(a))>.92)continue;mesh(Box(.1,.24,.02),HM.leatherT,Math.sin(a)*.23,-.16,Math.cos(a)*.23,hips,Math.cos(a)*-.12,a,0);}
  mesh(Box(.11,.12,.07),HM.leather2,.2,-.05,.12,hips);mesh(Box(.09,.1,.06),HM.leather2,-.2,-.05,.12,hips);mesh(Box(.045,.25,.03),HM.leather,.23,-.15,-.05,hips,0,0,.2);mesh(Box(.02,.06,.04),HM.gold,.23,.0,-.05,hips);
  // torso: túnica, corsé con cordones, manto corto
  mesh(Box(.4,.5,.24),HM.green,0,.32,0,torso);mesh(Sph(.22,16,12),HM.green,0,.4,.03,torso).scale.set(1,.85,.7);
  mesh(Cyl(.205,.215,.28,16),HM.leatherT,0,.2,0,torso);for(let k=0;k<4;k++){mesh(Box(.08,.008,.01),basic(0xe8d8b0),0,.1+k*.06,.215,torso,0,0,.6,false);mesh(Box(.08,.008,.01),basic(0xe8d8b0),0,.1+k*.06,.215,torso,0,0,-.6,false);}
  mesh(Cyl(.21,.21,.03,16),HM.gold,0,.34,0,torso);
  const mt=mesh(new THREE.CylinderGeometry(.17,.36,.24,18,1,true),std('#2a4a24',0,.9,{side:THREE.DoubleSide}),0,.56,0,torso);mesh(Cyl(.365,.365,.02,18,1,true),HM.gold,0,.44,0,torso);
  mesh(new THREE.OctahedronGeometry(.035,0),HM.gold,-.1,.6,.15,torso);
  // cabeza: rostro, pelo con trenza, capucha
  mesh(Cyl(.06,.07,.12,10),HM.skin,0,-.02,0,head);mesh(Sph(.15,20,16),HM.skin,0,.12,0,head).scale.set(.95,1.05,1);
  eyesFace(head,.13,.125,.055,.024,basic(0x2a7a3a));for(const s of[-1,1]){mesh(Box(.055,.012,.02),HM.hair,s*.055,.168,.14,head,0,0,-s*.18,false);mesh(Box(.04,.006,.01),basic(0x1a1008),s*.055,.15,.15,head,0,0,0,false);mesh(Sph(.02,6,4),std('#e8a090',0,.8),s*.08,.08,.125,head,0,0,0,false);mesh(new THREE.TorusGeometry(.012,.004,4,8),HM.gold,s*.15,.08,.0,head,0,PI/2,0,false);}
  mesh(Cone(.018,.05,6),HM.skin,0,.105,.158,head,PI/2,0,0,false);mesh(Box(.05,.012,.012),basic(0xb8504a),0,.055,.145,head,0,0,0,false);
  mesh(new THREE.SphereGeometry(.163,18,12,0,TAU,0,PI*.47),HM.hair,0,.16,-.012,head);for(let i=0;i<5;i++)mesh(Sph(.04,8,6),HM.hair,-.1+i*.05,.24,.1-Math.abs(i-2)*.02,head).scale.set(1,.7,.8);
  for(const s of[-1,1])mesh(Cyl(.03,.02,.2,6),HM.hair,s*.14,.04,.06,head,0,0,s*.1);
  for(let i=0;i<7;i++)mesh(Sph(.05-i*.005,8,6),HM.hair,0,.1-i*.075,-.17-i*.012,head).scale.set(1,.85,1);mesh(Cyl(.022,.022,.03,8),HM.gold,0,-.42,-.25,head);
  const hood=new THREE.Mesh(new THREE.SphereGeometry(.205,18,12,PI/2+.95,TAU-1.9,0,PI*.62),std('#2a4a24',0,.9,{side:THREE.DoubleSide}));hood.position.set(0,.13,-.02);hood.rotation.x=-.15;hood.castShadow=true;head.add(hood);mesh(Cone(.07,.2,8),std('#2a4a24',0,.9),0,.12,-.24,head,-2.2,0,0);
  const cg=new THREE.PlaneGeometry(.5,.85,1,6);cg.translate(0,-.42,0);H.cape=mesh(cg,std('#1f3a1c',0,.9,{side:THREE.DoubleSide}),0,.58,-.15,torso);
  const q=new THREE.Group();q.position.set(-.1,.38,-.2);q.rotation.z=-.4;torso.add(q);mesh(Cyl(.08,.07,.5,12),HM.leatherT,0,0,0,q);mesh(Cyl(.085,.085,.04,12),HM.gold,0,.2,0,q);mesh(Cyl(.085,.085,.04,12),HM.gold,0,-.2,0,q);mesh(Box(.02,.7,.04),HM.leather,.07,.0,.05,q,0,0,-.5);
  for(let i=0;i<6;i++){const x=((i%3)-1)*.04,z=(i>2?.03:-.03);mesh(Cyl(.007,.007,.25,4),HM.bow,x,.3,z,q);mesh(Box(.035,.07,.004),basic(i%2?0xd8d0c0:0xa83a2a),x,.43,z,q);}
  H.RA=H.arm(-1,.058,.052,HM.green,HM.leather2,HM.leather,HM.leather);H.LA=H.arm(1,.058,.052,HM.green,HM.leather2,HM.leather,HM.leather);
  mesh(Cyl(.07,.065,.2,12),HM.leatherT,0,-.47,0,H.LA.sh);for(let k=0;k<3;k++)mesh(Cyl(.072,.072,.012,12),HM.gold,0,-.4-k*.07,0,H.LA.sh);
  const sp=mesh(new THREE.SphereGeometry(.1,14,8,0,TAU,0,PI*.5),HM.leatherT,0,.02,0,H.RA.sh,0,0,-.3);sp.scale.set(1,.7,1.1);for(const A of[H.RA,H.LA])mesh(Cyl(.065,.062,.06,10),HM.leather,0,.03,0,A.wr);
  // tier 0: arco
  const bow=new THREE.Group();H.LA.wr.add(bow);H.bow=bow;
  const limb=(s)=>{const g=new THREE.Group();g.rotation.x=s*-.3;bow.add(g);mesh(Cyl(.018,.026,.6,6),HM.bow,0,.03,s*.3,g,PI/2,0,0);return g;};
  limb(1);limb(-1);mesh(Cyl(.03,.03,.14,6),HM.leather,0,0,0,bow,PI/2,0,0);
  H.tipA=new THREE.Vector3(0,.2,.57);H.tipB=new THREE.Vector3(0,.2,-.57);
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));H.string=new THREE.Line(sg,new THREE.LineBasicMaterial({color:0xe8e0c8}));H.string.frustumCulled=false;bow.add(H.string);
  const arrow=new THREE.Group();bow.add(arrow);mesh(Cyl(.008,.008,.75,4),HM.bow,0,0,0,arrow,PI/2,0,0,false);mesh(Cone(.02,.07,4),HM.steel,0,0,.4,arrow,PI/2,0,0,false);mesh(Box(.005,.05,.08),basic(0xd8d0c0),0,0,-.33,arrow,0,0,0,false);
  H.nocked=arrow;arrow.visible=false;
  const m0=new THREE.Object3D();bow.add(m0);H.tiers[0].push(bow);H.tierRefs[0]={muzzle:m0};
  const cbs=[mkCrossbow(false),mkCrossbow(false,true),mkCrossbow(true),mkCrossbow(true,true,true)];cbs.forEach((c,i)=>{H.RA.wr.add(c.g);H.tiers[i+1].push(c.g);H.tierRefs[i+1]={muzzle:c.muz};});
  H.LL=H.leg(1,HM.green2,HM.leather2,HM.leather);H.RL=H.leg(-1,HM.green2,HM.leather2,HM.leather);
  for(const L of[H.LL,H.RL]){mesh(Cyl(.078,.072,.36,12),HM.leather,0,-.17,0,L.kn);mesh(new THREE.CylinderGeometry(.095,.085,.09,12,1,true),HM.leather2,0,-.01,0,L.kn);mesh(Cyl(.08,.08,.02,12),HM.gold,0,-.06,0,L.kn);mesh(Box(.02,.12,.02),HM.leather2,.07,-.2,.02,L.kn);}
  H.trailC=[.6,1,.5];return H;
}
function buildMage(){
  const H=rigBase({scale:.94,shX:.3});const {hips,torso,head}=H;
  heroTextures();
  // túnica exterior con runas bordadas, túnica interior, faja y objetos colgados
  const rob=mesh(Cyl(.24,.52,1.04,20),HM.robeT,0,-.5,0,hips);mesh(Box(.16,.96,.02),std('#8a7aa8',0,.85),0,-.5,.37,hips,-.23,0,0);mesh(Cyl(.525,.53,.04,20),HM.gold,0,-1.01,0,hips);
  mesh(Cyl(.26,.28,.08,16),std('#6a1a2a',0,.85),0,-.02,0,hips);mesh(Box(.07,.32,.02),std('#6a1a2a',0,.85),.12,-.2,.27,hips,-.1,0,.1);mesh(Box(.07,.26,.02),std('#6a1a2a',0,.85),.2,-.18,.25,hips,-.1,0,.25);
  const bk=new THREE.Group();bk.position.set(-.27,-.15,.08);bk.rotation.set(0,.3,.1);hips.add(bk);mesh(Box(.06,.22,.17),std('#4a2a14'),0,0,0,bk);mesh(Box(.065,.2,.15),std('#e8dcc0'),.005,0,0,bk);for(const y of[-.1,.1])for(const z of[-.08,.08])mesh(Box(.07,.03,.03),HM.gold,0,y,z,bk);
  for(let i=0;i<3;i++){const x=.08+i*.07;mesh(Cyl(.025,.03,.08,8),new THREE.MeshStandardMaterial({color:[0xff4a4a,0x4a8aff,0x6aff8a][i],emissive:[0x801010,0x102080,0x108030][i],emissiveIntensity:.5,roughness:.1,transparent:true,opacity:.85}),x,-.09,.23-i*.04,hips,0,0,0,false);mesh(Cyl(.012,.012,.03,6),std('#8a5a2a'),x,-.03,.23-i*.04,hips,0,0,0,false);}
  // torso: túnica, manto con cuello alto, amuleto
  mesh(Box(.44,.56,.3),HM.robe,0,.32,0,torso);mesh(Box(.14,.5,.02),std('#8a7aa8',0,.85),0,.32,.155,torso);for(let k=0;k<4;k++)mesh(Sph(.015,6,4),HM.gold,0,.16+k*.1,.17,torso,0,0,0,false);
  mesh(new THREE.CylinderGeometry(.2,.38,.26,20,1,true),std('#141c44',0,.9,{side:THREE.DoubleSide}),0,.55,0,torso);mesh(Cyl(.385,.385,.025,20,1,true),HM.gold,0,.42,0,torso);
  mesh(new THREE.CylinderGeometry(.24,.2,.22,18,1,true,PI*.65,PI*.7),std('#141c44',0,.9,{side:THREE.DoubleSide}),0,.76,0,torso);
  mesh(new THREE.TorusGeometry(.12,.008,4,20,PI),HM.gold,0,.58,.1,torso,PI/2+.5,0,PI);mesh(new THREE.OctahedronGeometry(.045,0),HM.crystal,0,.46,.19,torso,0,0,0,false);mesh(new THREE.TorusGeometry(.05,.01,6,14),HM.gold,0,.46,.185,torso);
  // cabeza: cejas pobladas, nariz, barba larga en capas, sombrero torcido de ala ancha
  mesh(Cyl(.06,.07,.12,10),HM.skin,0,-.02,0,head);mesh(Sph(.15,20,16),HM.skin,0,.12,0,head);
  eyesFace(head,.15,.12,.055,.022,basic(0x3a5aba));for(const s of[-1,1]){mesh(Box(.08,.03,.04),HM.beard,s*.06,.19,.13,head,0,0,-s*.3,false);mesh(Cone(.04,.15,6),HM.beard,s*.06,.07,.15,head,0,0,s*1.8,false);mesh(Sph(.042,8,6),HM.skin,s*.15,.12,0,head).scale.set(.5,1,1);}
  mesh(Sph(.035,8,6),HM.skin,0,.12,.16,head,0,0,0,false).scale.set(1,1.4,1.3);
  for(let k=0;k<4;k++){const b=mesh(Cone(.15-k*.025,.3+k*.1,10),HM.beard,0,-.06-k*.11,.09-k*.02,head,PI+.12*k,0,0);}for(const s of[-1,1])mesh(Cone(.05,.28,6),HM.beard,s*.09,-.08,.08,head,PI,0,s*.2);
  mesh(Cyl(.4,.36,.025,24),HM.robe2,0,.24,0,head);mesh(Cyl(.205,.21,.08,18),std('#6a1a2a',0,.85),0,.29,0,head);mesh(Box(.07,.07,.02),HM.gold,0,.29,.21,head);
  const ht=new THREE.Group();ht.position.y=.32;head.add(ht);mesh(Cone(.2,.36,18,1,true),HM.robe,0,.18,0,ht);const ht2=new THREE.Group();ht2.position.set(0,.34,-.02);ht2.rotation.x=-.5;ht.add(ht2);mesh(Cone(.1,.32,14),HM.robe,0,.14,0,ht2);const ht3=new THREE.Group();ht3.position.y=.27;ht3.rotation.x=-.7;ht2.add(ht3);mesh(Cone(.045,.18,10),HM.robe,0,.07,0,ht3);mesh(Sph(.03,8,6),HM.gold,0,.16,0,ht3);
  for(let i=0;i<4;i++){const a=i*1.7;const st=mesh(new THREE.OctahedronGeometry(.03,0),HM.gold,Math.sin(a)*.15,.1+i*.06,Math.cos(a)*.13,ht,0,0,0,false);st.scale.set(1,1,.3);st.lookAt(Math.sin(a)*2,.1+i*.06,Math.cos(a)*2);}
  const cg=new THREE.PlaneGeometry(.58,1.18,1,8);cg.translate(0,-.59,0);H.cape=mesh(cg,std('#141c44',0,.9,{side:THREE.DoubleSide}),0,.58,-.17,torso);
  H.RA=H.arm(-1,.075,.085,HM.robe,HM.robe2,HM.skin,HM.gold);H.LA=H.arm(1,.075,.085,HM.robe,HM.robe2,HM.skin,HM.gold);
  for(const A of[H.RA,H.LA]){mesh(new THREE.CylinderGeometry(.09,.17,.3,14,1,true),std('#22306e',0,.85,{side:THREE.DoubleSide}),0,-.5,0,A.sh);mesh(new THREE.TorusGeometry(.17,.012,6,20),HM.gold,0,-.65,0,A.sh,PI/2,0,0);mesh(new THREE.TorusGeometry(.04,.008,4,10),HM.gold,0,.0,.0,A.wr,PI/2,0,0);}
  const mkGlow=(c,s)=>{const g=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false}));g.scale.set(s,s,1);return g;};
  // tier 0: varita
  const w0=new THREE.Group();H.RA.wr.add(w0);mesh(Cyl(.016,.022,.48,8),HM.staff,0,0,.18,w0,PI/2,0,0);mesh(Cyl(.026,.026,.05,8),HM.gold,0,0,.05,w0,PI/2,0,0);mesh(new THREE.OctahedronGeometry(.04,0),HM.crystal,0,0,.44,w0,PI/2,0,0,false);
  const g0=mkGlow(0x5aff9a,.35);g0.position.z=.44;w0.add(g0);const m0=new THREE.Object3D();m0.position.z=.44;w0.add(m0);
  // tier 1: bastón
  const w1=new THREE.Group();H.RA.wr.add(w1);mesh(Cyl(.03,.035,1.75,8),HM.staff,0,0,.35,w1,PI/2,0,0);
  const cr1=mesh(new THREE.OctahedronGeometry(.11,0),HM.crystal,0,0,1.3,w1,PI/2,0,0,false);for(let i=0;i<3;i++){const a=i/3*TAU;mesh(Cyl(.012,.012,.22,4),HM.gold,Math.cos(a)*.07,Math.sin(a)*.07,1.18,w1,PI/2,0,0,false);}
  const g1=mkGlow(0x5aff9a,.7);g1.position.z=1.3;w1.add(g1);const m1=new THREE.Object3D();m1.position.z=1.3;w1.add(m1);
  // tier 2: báculo de las estrellas
  const w2=new THREE.Group();H.RA.wr.add(w2);mesh(Cyl(.032,.04,2,8),HM.staff,0,0,.45,w2,PI/2,0,0);mesh(Cyl(.045,.045,.08,8),HM.gold,0,0,.1,w2,PI/2,0,0);mesh(Cyl(.045,.045,.08,8),HM.gold,0,0,1.2,w2,PI/2,0,0);
  mesh(new THREE.TorusGeometry(.24,.03,6,20,PI*1.5),HM.gold,0,0,1.62,w2,0,PI/2,PI*.25);
  const cr2=mesh(new THREE.OctahedronGeometry(.15,0),HM.crystalP,0,0,1.62,w2,PI/2,0,0,false);
  const orbit=new THREE.Group();orbit.position.z=1.62;w2.add(orbit);for(let i=0;i<3;i++){const a=i/3*TAU;mesh(new THREE.OctahedronGeometry(.045,0),HM.crystal,Math.cos(a)*.33,Math.sin(a)*.33,0,orbit,0,0,0,false);}
  const g2=mkGlow(0xb070ff,1.1);g2.position.z=1.62;w2.add(g2);const m2=new THREE.Object3D();m2.position.z=1.62;w2.add(m2);
  const wf=new THREE.Group();H.RA.wr.add(wf);mesh(Cyl(.03,.036,1.85,8),std('#d8e8f0',.3,.4),0,0,.4,wf,PI/2,0,0);const crF=mesh(new THREE.OctahedronGeometry(.14,0),HM.ice,0,0,1.42,wf,PI/2,0,0,false);for(let i=0;i<5;i++){const a=i/5*TAU;mesh(Cone(.03,.26,4),HM.ice,Math.cos(a)*.12,Math.sin(a)*.12,1.3,wf,PI/2+.3*Math.sin(a),0,-.3*Math.cos(a),false);}
  const gF=mkGlow(0x80d0ff,.9);gF.position.z=1.42;wf.add(gF);const mF=new THREE.Object3D();mF.position.z=1.42;wf.add(mF);
  const wv=new THREE.Group();H.RA.wr.add(wv);mesh(Cyl(.035,.045,2.15,8),std('#120818',.2,.5),0,0,.5,wv,PI/2,0,0);for(let k=0;k<3;k++)mesh(new THREE.TorusGeometry(.06,.014,4,10),HM.gold,0,0,.1+k*.5,wv);
  const crV=mesh(Sph(.17,16,12),HM.void,0,0,1.72,wv,0,0,0,false);const orV=new THREE.Group();orV.position.z=1.72;wv.add(orV);mesh(new THREE.TorusGeometry(.32,.018,4,24),HM.void,0,0,0,orV);mesh(new THREE.TorusGeometry(.4,.014,4,24),HM.gold,0,0,0,orV,PI/2,0,0);
  const gV=mkGlow(0x8030ff,1.4);gV.position.z=1.72;wv.add(gV);const mV=new THREE.Object3D();mV.position.z=1.72;wv.add(mV);
  H.tiers[0].push(w0);H.tiers[1].push(w1);H.tiers[2].push(wf);H.tiers[3].push(w2);H.tiers[4].push(wv);
  H.tierRefs[0]={muzzle:m0,tip:m0,base:m0,glow:g0,glowS:.35,crystal:null};H.tierRefs[1]={muzzle:m1,tip:m1,base:m1,glow:g1,glowS:.7,crystal:cr1};H.tierRefs[3]={muzzle:m2,tip:m2,base:m2,glow:g2,glowS:1.1,crystal:cr2,orbit};H.tierRefs[2]={muzzle:mF,tip:mF,base:mF,glow:gF,glowS:.9,crystal:crF};H.tierRefs[4]={muzzle:mV,tip:mV,base:mV,glow:gV,glowS:1.4,crystal:null,orbit:orV};
  H.LL=H.leg(1,HM.robe2,HM.robe2,HM.leather);H.RL=H.leg(-1,HM.robe2,HM.robe2,HM.leather);
  H.trailC=[.4,1,.6];return H;
}
function buildTroll(){
  const H=rigBase({scale:1.36,shX:.42,shY:.48,armL1:.4,armL2:.38,hand:.12,handM:HM.tskin,legX:.16,thR:.13,headY:.7});const {hips,torso,head}=H;
  heroTextures();const TS=HM.tattoo;
  // cadera: taparrabos pintado, cinturón con hebilla de calavera, faldón de piel
  mesh(Cyl(.37,.43,.36,16),HM.fur,0,-.13,0,hips);mesh(Cyl(.4,.41,.11,16),HM.leatherT,0,.03,0,hips);
  const sk=new THREE.Group();sk.position.set(0,.03,.41);hips.add(sk);mesh(Sph(.09,12,10),HM.tusk,0,0,0,sk).scale.set(1,1,.6);for(const s of[-1,1])mesh(Sph(.025,6,4),basic(0x1a1008),s*.035,.015,.05,sk,0,0,0,false);mesh(Box(.07,.03,.03),HM.tusk,0,-.07,.02,sk);
  mesh(new THREE.PlaneGeometry(.34,.5),HM.loin,0,-.3,.43,hips,-.12,0,0,false);mesh(new THREE.PlaneGeometry(.38,.5),HM.loin,0,-.3,-.43,hips,.12,PI,0,false);
  // torso: pecho tatuado, arnés de cuero cruzado, hombrera de acero con pinchos, manto de piel, collar de huesos
  mesh(Box(.68,.58,.42),TS,0,.34,0,torso);for(const s of[-1,1])mesh(Sph(.2,14,10),TS,s*.15,.45,.13,torso).scale.set(1,.75,.6);mesh(Sph(.3,16,12),HM.belly,0,.17,.12,torso).scale.set(1.1,.85,.75);
  for(const s of[-1,1]){mesh(Box(.1,.8,.03),HM.leatherT,s*.02,.34,.24,torso,0,0,s*.65);mesh(new THREE.TorusGeometry(.05,.014,6,12),HM.steel2,0,.36,.26,torso);}
  mesh(Box(.72,.08,.46),HM.leatherT,0,.04,0,torso);mesh(Box(.12,.1,.04),HM.steel2,0,.04,.24,torso);
  const pa=new THREE.Group();pa.position.set(-.44,.58,0);torso.add(pa);mesh(new THREE.SphereGeometry(.24,16,10,0,TAU,0,PI*.5),HM.steel2,0,0,0,pa,0,0,.3).scale.set(1,.75,1.1);mesh(new THREE.SphereGeometry(.2,14,8,0,TAU,0,PI*.5),HM.steel,-.03,-.07,0,pa,0,0,.45).scale.set(1,.7,1.05);
  for(let i=0;i<3;i++)mesh(Cone(.04,.16,6),HM.steel,-.06+i*.06,.13,-.08+i*.08,pa,0,0,.3);
  mesh(Sph(.3,12,10),HM.fur,.4,.6,0,torso).scale.set(1.15,.7,1.2);mesh(Sph(.22,10,8),HM.fur,0,.64,-.18,torso).scale.set(2,.6,.8);
  mesh(new THREE.TorusGeometry(.22,.012,4,18,PI),HM.leather,0,.64,.08,torso,PI/2+.35,0,PI);for(let i=0;i<7;i++){const a=PI*(.15+i*.117);mesh(Cone(.025,.09,5),HM.tusk,Math.cos(a)*.22,.6-Math.sin(a)*.06,.18+Math.sin(a)*.05,torso,PI,0,0,false);}
  // cabeza: rasgos amables, nariz grande, colmillos, orejas puntiagudas, moño con aro de hueso y barba trenzada
  mesh(Sph(.25,22,18),HM.tskin,0,.13,.05,head).scale.set(1.05,.98,1);mesh(Box(.36,.13,.2),HM.tskin2,0,-.02,.14,head);mesh(Box(.38,.06,.12),HM.tskin2,0,.21,.2,head);
  eyesFace(head,.16,.24,.085,.042,basic(0x6a4a1a));for(const s of[-1,1])mesh(Box(.12,.035,.05),HM.thair,s*.085,.23,.255,head,0,0,-s*.15,false);
  mesh(Sph(.075,12,10),HM.tskin2,0,.1,.3,head).scale.set(1.1,.85,1.1);for(const s of[-1,1])mesh(Sph(.02,6,4),basic(0x2a3a1a),s*.03,.07,.36,head,0,0,0,false);
  for(const s of[-1,1]){mesh(Cone(.035,.11,6),HM.tusk,s*.09,.04,.24,head,0,0,s*.2,false);const e=mesh(Cone(.08,.26,8),HM.tskin,s*.27,.18,-.02,head,0,0,-s*1.25);e.scale.set(1,1,.45);mesh(new THREE.TorusGeometry(.03,.008,4,10),HM.tusk,s*.32,.12,0,head,0,PI/2,0,false);}
  mesh(Sph(.12,12,10),HM.thair,0,.36,-.04,head);mesh(Cyl(.07,.07,.05,10),HM.tusk,0,.45,-.06,head);mesh(Cone(.07,.24,8),HM.thair,0,.58,-.08,head,-.3,0,0);
  for(let i=0;i<4;i++){mesh(Sph(.045-i*.006,8,6),HM.thair,0,-.12-i*.065,.22-i*.01,head);if(i%2)mesh(Cyl(.03,.03,.02,8),HM.gold,0,-.12-i*.065,.22-i*.01,head);}
  H.RA=H.arm(-1,.13,.12,TS,HM.tskin2,HM.tskin,HM.leather);H.LA=H.arm(1,.13,.12,TS,HM.tskin2,HM.tskin,HM.leather);
  for(const A of[H.RA,H.LA]){mesh(Cyl(.135,.135,.05,12),HM.gold,0,-.14,0,A.sh);mesh(Cyl(.135,.14,.16,12),HM.leatherT,0,-.66,0,A.sh);for(let k=0;k<2;k++)mesh(Cyl(.14,.14,.015,12),HM.leather,0,-.6-k*.1,0,A.sh);}
  // tier 0: garrote
  const club=new THREE.Group();H.RA.wr.add(club);mesh(Cyl(.06,.17,1.3,10),HM.club,0,0,.55,club,PI/2,0,0);
  for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Cone(.04,.14,5),HM.steel,Math.cos(a)*.15,Math.sin(a)*.15,.95+(i%2)*.15,club,0,0,0,false).lookAt(Math.cos(a)*2,Math.sin(a)*2,.95);}
  const t0=new THREE.Object3D();t0.position.z=1.2;club.add(t0);const b0=new THREE.Object3D();b0.position.z=.4;club.add(b0);
  // tier 1: maza de hierro
  const mkMace=(m,head,sp,scale)=>{const g=new THREE.Group();mesh(Cyl(.05,.06,1.3,8),HM.wood,0,0,.5,g,PI/2,0,0);mesh(Sph(.24,14,10),head,0,0,1.15,g);for(let i=0;i<8;i++){const a=i/8*TAU;mesh(Box(.04,.16,.32),head,Math.cos(a)*.2,Math.sin(a)*.2,1.15,g,0,0,a);}
    if(sp)for(let i=0;i<6;i++){const a=i/6*TAU;mesh(Cone(.05,.18,5),sp,Math.cos(a)*.3,Math.sin(a)*.3,1.15,g,0,0,a-PI/2,false);}if(scale)g.scale.setScalar(scale);const t=new THREE.Object3D();t.position.z=1.2;g.add(t);const b=new THREE.Object3D();b.position.z=.5;g.add(b);return {g,t,b};};
  const mc1=mkMace(HM.steel2,HM.steel2,null);H.RA.wr.add(mc1.g);
  // tier 2: maza + escudo + guanteletes
  const mc2=mkMace(HM.steel2,HM.steel,HM.steel);H.RA.wr.add(mc2.g);
  const tsh=new THREE.Group();tsh.position.set(.16,.05,.05);H.LA.wr.add(tsh);mesh(Cyl(.5,.5,.08,20),HM.wood,0,0,0,tsh,0,0,PI/2);mesh(new THREE.TorusGeometry(.5,.035,6,24),HM.steel2,.04,0,0,tsh,0,PI/2,0);mesh(Sph(.11,10,8),HM.steel,.05,0,0,tsh);for(const a of[0,PI/2])mesh(Box(.02,.9,.08),HM.steel2,.045,0,0,tsh,a,0,0);
  const gl1=new THREE.Group();H.RA.wr.add(gl1);mesh(Box(.24,.2,.22),HM.steel2,0,.02,0,gl1);const gl2=new THREE.Group();H.LA.wr.add(gl2);mesh(Box(.24,.2,.22),HM.steel2,0,.02,0,gl2);
  // tier 3: hacha doble
  const axe=new THREE.Group();H.RA.wr.add(axe);mesh(Cyl(.05,.06,1.5,8),HM.wood,0,0,.6,axe,PI/2,0,0);mesh(Cyl(.07,.07,.25,8),HM.steel2,0,0,1.2,axe,PI/2,0,0);
  for(const s of[-1,1]){mesh(new THREE.CylinderGeometry(.42,.42,.035,20,1,false,0,PI),HM.steel,s*.06,0,1.2,axe,0,s>0?0:PI,0);}
  mesh(Cone(.05,.18,6),HM.steel,0,0,1.42,axe,PI/2,0,0);
  const t2=new THREE.Object3D();t2.position.z=1.3;axe.add(t2);const b2=new THREE.Object3D();b2.position.z=.6;axe.add(b2);
  // tier 4: Maza del Titán
  const mc4=mkMace(HM.titan,HM.titan,HM.gold,1.35);H.RA.wr.add(mc4.g);const rg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:0xffa030,transparent:true,opacity:.7,blending:THREE.AdditiveBlending,depthWrite:false}));rg.position.z=1.15;rg.scale.set(1.3,1.3,1);mc4.g.add(rg);
  const gl3=new THREE.Group();H.LA.wr.add(gl3);mesh(Box(.26,.22,.24),HM.titan,0,.02,0,gl3);
  H.tiers[0].push(club);H.tiers[1].push(mc1.g);H.tiers[2].push(mc2.g,tsh,gl1,gl2);H.tiers[3].push(axe);H.tiers[4].push(mc4.g,gl3);H.tierRefs[0]={tip:t0,base:b0};H.tierRefs[1]={tip:mc1.t,base:mc1.b};H.tierRefs[2]={tip:mc2.t,base:mc2.b};H.tierRefs[3]={tip:t2,base:b2};H.tierRefs[4]={tip:mc4.t,base:mc4.b};
  H.LL=H.leg(1,HM.tskin,HM.tskin2,HM.leather,HM.tskin2);H.RL=H.leg(-1,HM.tskin,HM.tskin2,HM.leather,HM.tskin2);
  for(const L of[H.LL,H.RL]){mesh(Cyl(.13,.12,.2,12),HM.fur,0,-.15,0,L.kn);mesh(Cyl(.1,.1,.02,12),HM.leather,0,-.08,0,L.kn);mesh(Cyl(.1,.1,.02,12),HM.leather,0,-.22,0,L.kn);for(let k=-1;k<=1;k++)mesh(Sph(.035,6,4),HM.tskin,k*.05,-.46,.18,L.kn,0,0,0,false);}
  H.trailC=[1,.6,.25];return H;
}
function tintMat(m,t){const c=m.clone();if(c.color)c.color.lerp(new THREE.Color(t),.55);if(c.emissive){c.emissive=new THREE.Color(t);c.emissiveIntensity=Math.max(c.emissiveIntensity||0,.35);}return c;}
function pathTo(root,o){const p=[];while(o&&o!==root){if(!o.parent)return null;p.unshift(o.parent.children.indexOf(o));o=o.parent;}return o===root?p:null;}
function extendTiers(H,id){H.tiers[6]=H.tiers[4];H.tierRefs[6]=H.tierRefs[4];
  for(const k of[4,5]){const W=WEAPONS[id][k],src=W.m;H.tiers[k]=[];H.tierRefs[k]={};const cache=new Map();
    H.tiers[src].forEach(o=>{const c=o.clone(true);c.traverse(q=>{if(q.material){if(!cache.has(q.material))cache.set(q.material,tintMat(q.material,W.tint));q.material=cache.get(q.material);}});o.parent.add(c);H.tiers[k].push(c);
      for(const key in H.tierRefs[src]){const pth=pathTo(o,H.tierRefs[src][key]);if(pth){let q=c;for(const i of pth)q=q.children[i];H.tierRefs[k][key]=q;}}});
    const L=H.tiers[k];
    if(W.spikes){const sm=std('#d0d0d8',.6,.3);const n=W.spikes>1?12:8;const mace=L[0];for(let i=0;i<n;i++){const a=i/n*TAU;mesh(Cone(.045,.2,5),sm,Math.cos(a)*.3,Math.sin(a)*.3,1.15+(i%2?.1:-.1),mace,0,0,a-PI/2,false);}
      if(W.spikes>1&&L[1]){for(let i=0;i<10;i++){const a=i/10*TAU;mesh(Cone(.05,.22,5),sm,.1,Math.sin(a)*.36,Math.cos(a)*.36,L[1],0,0,-PI/2,false);}mesh(Cone(.08,.3,6),sm,.12,0,0,L[1],0,0,-PI/2,false);}}
    if(id==='espadachin'&&k===5&&L[0])L[0].scale.multiplyScalar(1.08);
    if(id==='mago'||id==='arquera')L.forEach(o=>{const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:W.tint,transparent:true,opacity:.55,blending:THREE.AdditiveBlending,depthWrite:false}));gl.scale.set(.6,.6,1);gl.position.z=id==='mago'?1.6:.5;o.add(gl);});}}
function setTier(H,t){H.tier=t;H.tiers.forEach((arr,i)=>arr.forEach(o=>o.visible=i===t));const r=H.tierRefs[t]||{};
  H.tip=r.tip||null;H.base=r.base||null;H.tipL=r.tipL||null;H.baseL=r.baseL||null;if(r.muzzle)H.muzzle=r.muzzle;H.glow=r.glow;H.glowS=r.glowS;H.crystal=r.crystal;H.orbit=r.orbit;}
const HEROES={};
function buildHeroes(){hmats();HEROES.espadachin=buildKnight();HEROES.arquera=buildArcher();HEROES.mago=buildMage();HEROES.troll=buildTroll();CLASS_IDS.forEach(id=>{heroAnkles(HEROES[id]);bake(HEROES[id].root);});
  CLASS_IDS.forEach(id=>extendTiers(HEROES[id],id));
  CLASS_IDS.forEach(id=>{HEROES[id].root.visible=false;HEROES[id].id=id;setTier(HEROES[id],PROG[id].w);});}

// ---------- ataques ----------
const REST={x:-.35,y:-.15,z:0,w:.5};
const MELEE={
  espadachin:[null,
    {wind:{x:-1.45,y:-1.8,z:.35,w:1.35},end:{x:-1.25,y:1.3,z:-.2,w:1.45},dur:.46,cost:9,mult:1,lunge:3.2,reach:2.8,arc:.25,hitP:.4},
    {wind:{x:-1.6,y:1.4,z:-.3,w:1.45},end:{x:-1.15,y:-1.65,z:.3,w:1.3},dur:.46,cost:10,mult:1.1,lunge:3.2,reach:2.8,arc:.25,hitP:.4},
    {wind:{x:-2.95,y:-.25,z:0,w:.9},end:{x:-.55,y:.05,z:0,w:1.5},dur:.72,cost:16,mult:2.4,lunge:5,reach:3.2,arc:.2,hitP:.46,heavy:true,slam:true}],
  dual:[null,
    {wind:{x:-1.45,y:-1.8,z:.35,w:1.35},end:{x:-1.25,y:1.3,z:-.2,w:1.45},dur:.36,cost:7,mult:.9,lunge:3,reach:2.9,arc:.2,hitP:.4,side:'R'},
    {wind:{x:-1.45,y:-1.8,z:.35,w:1.35},end:{x:-1.25,y:1.3,z:-.2,w:1.45},dur:.36,cost:7,mult:.9,lunge:3,reach:2.9,arc:.2,hitP:.4,side:'L'},
    {wind:{x:-1.6,y:1.4,z:-.3,w:1.45},end:{x:-1.15,y:-1.65,z:.3,w:1.3},dur:.38,cost:8,mult:1,lunge:3,reach:2.9,arc:.2,hitP:.4,side:'R'},
    {wind:{x:-2.95,y:-.25,z:0,w:.9},end:{x:-.55,y:.05,z:0,w:1.5},dur:.62,cost:14,mult:2.1,lunge:5,reach:3.3,arc:.15,hitP:.46,heavy:true,slam:true,side:'B'}],
  troll:[null,
    {wind:{x:-1.5,y:-1.9,z:.3,w:1.2},end:{x:-1.2,y:1.4,z:-.2,w:1.3},dur:.75,cost:14,mult:1,lunge:2,reach:3.7,arc:-.05,hitP:.45,heavy:true},
    {wind:{x:-3,y:-.2,z:0,w:.8},end:{x:-.5,y:0,z:0,w:1.4},dur:1,cost:20,mult:1.7,lunge:2.5,reach:4,arc:.15,hitP:.5,heavy:true,slam:true,launch:4}]
};
const meleeSet=()=>P.cls==='espadachin'&&PROG.espadachin.w===3?MELEE.dual:MELEE[P.cls];
const RESTS={espadachin:REST,troll:{x:-.25,y:-.1,z:.1,w:.9},arquera:{x:-.2,y:0,z:.1,w:.3},mago:{x:-.25,y:.05,z:.08,w:-1.35}};
function restOf(H){if(H.id==='arquera'&&H.tier>0)return {x:-.3,y:.1,z:.05,w:1.57};return RESTS[H.id];}
const lerpPose=(a,b,t)=>({x:lerp(a.x,b.x,t),y:lerp(a.y,b.y,t),z:lerp(a.z,b.z,t),w:lerp(a.w,b.w,t)});

// ---------- animación ----------
const _v1=new THREE.Vector3(),_v2=new THREE.Vector3(),_v3=new THREE.Vector3();
function animHero(H,S,dt,isPlayer){
  const id=H.id,amt=S.move,run=S.run,spd=S.spd||0,dual=id==='espadachin'&&H.tier===3,xbow=id==='arquera'&&H.tier>0;
  H.phase+=dt*(spd>.2?(3.2+spd*1.25)*(id==='troll'?.82:1):0);
  const s=Math.sin(H.phase),br=Math.sin(time*2)*.012;
  const lean=id==='troll'?.18:0;
  H.LL.th.rotation.x=s*.7*amt;H.RL.th.rotation.x=-s*.7*amt;
  H.LL.kn.rotation.x=Math.max(0,Math.sin(H.phase+1.4))*1.1*amt+.04+(id==='troll'?.1:0);H.RL.kn.rotation.x=Math.max(0,Math.sin(H.phase+1.4+PI))*1.1*amt+.04+(id==='troll'?.1:0);
  H.hips.position.y=.98-Math.abs(Math.cos(H.phase))*.07*amt+br-(S.atk?.06:0)-(id==='troll'?.04:0);
  if(isPlayer){const st=Math.floor(H.phase/PI);if(st!==S.stepPhase){S.stepPhase=st;if(run>.5&&!S.inWater)for(let i=0;i<3;i++)emit(soft,S.pos.x+rr(-.2,.2),S.pos.y+.1,S.pos.z+rr(-.2,.2),rr(-.5,.5),RND()*.8,rr(-.5,.5),.6,.18,.15,.11,0,2);
    if(id==='troll'&&amt>.4)CAMS(.05);
    if(S.inWater&&amt>.3)for(let i=0;i<5;i++)emit(sparks,S.pos.x,Math.max(S.pos.y,0)+.1,S.pos.z,rr(-1,1),2+RND()*2,rr(-1,1),.5,.5,.65,.8,12,0);}}
  const rest=restOf(H);let pose,L=null;const A=S.atk;let swing=false,heavy=false,useL=false;
  H.torso.rotation.y=s*.12*amt;H.torso.rotation.x=.04+run*.22+lean;
  if(A&&A.kind==='melee'){const set=dual?MELEE.dual:MELEE[id],St=set[A.stage],p=A.t/A.dur;let pp;
    if(p<.28)pp=lerpPose(A.from,St.wind,easeOut(p/.28));else if(p<.5)pp=lerpPose(St.wind,St.end,easeOut((p-.28)/.22));else if(p<.7)pp=St.end;else pp=lerpPose(St.end,rest,easeIO((p-.7)/.3));
    if(St.side==='L'){pose={x:rest.x,y:rest.y,z:0,w:rest.w};L={x:pp.x,y:-pp.y,z:-pp.z,w:pp.w};useL=true;}
    else if(St.side==='B'){pose=pp;L={x:pp.x,y:-pp.y+.2,z:-pp.z,w:pp.w};}
    else pose=pp;
    H.torso.rotation.y=(useL?-pp.y:pp.y)*.3;H.torso.rotation.x=lean+(St.slam?(p<.28?-.15:p<.7?.35:lerp(.35,0,(p-.7)/.3)):.12);
    swing=p>.22&&p<.62;heavy=!!St.heavy;
    H.LL.th.rotation.x=-.35;H.RL.th.rotation.x=.3;H.LL.kn.rotation.x=.3;H.RL.kn.rotation.x=.2;
  }else if(A&&A.kind==='spec'){const p=A.t/A.dur;
    if(id==='espadachin'){pose={x:-1.5,y:-1.6,z:.2,w:1.4};if(dual)L={x:-1.5,y:1.6,z:-.2,w:1.4};swing=p>.05&&p<.95;H.LL.kn.rotation.x=H.RL.kn.rotation.x=.4;}
    else if(id==='troll'){const up=p<.5;pose=up?{x:-2.8,y:-.2,z:0,w:.8}:{x:-.5,y:0,z:0,w:1.4};L={x:up?-2.8:-.6,y:up?.2:0,z:-.2};H.torso.rotation.x=lean+(up?-.2:.45);swing=p>.4&&p<.6;heavy=true;}
    else if(id==='mago'){const up=p<.5;pose=up?{x:-2.9,y:0,z:-.1,w:1.5}:{x:-1.0,y:.1,z:0,w:1.2};L={x:up?-2.6:-1.2,y:-.2,z:.3};}
    else{pose=aimPoseR(p,.5,xbow);L=aimPoseL(xbow);}
  }else if(A&&A.kind==='skill'){const p=A.t/A.dur;
    if(id==='espadachin'){pose={x:-1.3,y:-1.2,z:.3,w:1.4};if(dual)L={x:-1.3,y:1.2,z:-.3,w:1.4};swing=true;H.torso.rotation.x=.4;}
    else if(id==='troll'){pose={x:-2.2,y:-.6,z:.4,w:1};L={x:-2.2,y:.6,z:-.4};H.torso.rotation.x=-.25;H.head.rotation.x=-.3;}
    else if(id==='mago'){pose=p<.4?{x:-2.6,y:0,z:-.1,w:1.5}:{x:-1.4,y:.1,z:0,w:-.35};L={x:-1.4,y:-.3,z:.2};}
    else{pose=aimPoseR(p,.4,xbow);L=aimPoseL(xbow);}
  }else if(A&&A.kind==='shot'){const p=A.t/A.dur;
    if(id==='arquera'){pose=aimPoseR(p,.55,xbow);L=aimPoseL(xbow);}
    else if(id==='mago'){const pp=p<.45?easeOut(p/.45):1-easeIO((p-.45)/.55)*.6;pose=lerpPose(rest,{x:-1.45,y:.15,z:0,w:-.35},pp);}
    H.torso.rotation.y=0;
  }else if(A&&A.kind==='kick'){const p=A.t/A.dur,k=Math.sin(Math.min(1,p*1.6)*PI);H.RL.th.rotation.x=-1.6*k;H.RL.kn.rotation.x=.2;pose=rest;}
  else{pose={x:rest.x+s*.35*amt-run*.3,y:rest.y-run*.2,z:rest.z,w:rest.w+(id==='mago'||xbow?0:run*.2)};if(dual)L={x:-.35-s*.35*amt-run*.3,y:.15+run*.2,z:0,w:.5+run*.2};}
  if(isPlayer){HM.blade.emissiveIntensity=swing&&id==='espadachin'?1.4:Math.max(0,HM.blade.emissiveIntensity-dt*6);updTrail(dt,swing&&(id==='espadachin'||id==='troll'),heavy,H,useL);}
  H.pose=pose;H.RA.sh.rotation.set(pose.x,pose.y,pose.z);H.RA.wr.rotation.x=pose.w;
  if(L){H.LA.sh.rotation.set(L.x,L.y,L.z);}else H.LA.sh.rotation.set(-s*.55*amt-.3-run*.3,id==='arquera'?.1:.25,.18);
  H.LA.wr.rotation.x=dual?(L&&L.w!==undefined?L.w:.5):id==='arquera'?(L?0:.15):.3;
  H.head.rotation.x=-(H.torso.rotation.x-lean)*.5-lean*.6;
  if(H.cape)H.cape.rotation.x=.12+amt*.45+run*.35+Math.sin(time*7)*.04*amt+(A?.2:0);
  if(S.dodge){const p=S.dodge.t/S.dodge.dur,c=Math.sin(p*PI);H.hips.position.y=.98-c*.25;H.LL.th.rotation.x=H.RL.th.rotation.x=-1.2*c;H.LL.kn.rotation.x=H.RL.kn.rotation.x=1.8*c;H.torso.rotation.x=.6*c+lean;}
  if(id==='arquera'&&H.tier===0){
    const drawing=A&&(A.kind==='shot'||A.kind==='spec'||A.kind==='skill')&&A.t/A.dur<(A.kind==='shot'?.55:.5);
    H.nocked.visible=!!drawing&&(!isPlayer||P.arrows>0);
    let ny=.2;
    if(drawing){H.bow.updateMatrixWorld(true);H.RA.wr.getWorldPosition(_v1);H.bow.worldToLocal(_v1);ny=clamp(_v1.y,.2,.75);}
    const a=H.string.geometry.attributes.position.array;a[0]=H.tipA.x;a[1]=H.tipA.y;a[2]=H.tipA.z;a[3]=0;a[4]=ny;a[5]=0;a[6]=H.tipB.x;a[7]=H.tipB.y;a[8]=H.tipB.z;H.string.geometry.attributes.position.needsUpdate=true;
    if(drawing){H.nocked.rotation.set(PI/2,0,0);H.nocked.position.set(0,ny-.37,0);}
  }
  if(id==='mago'&&H.glow){const g=H.glowS*(1+(A?.5:0)+Math.sin(time*5)*.1);H.glow.scale.set(g,g,1);if(H.crystal)H.crystal.rotation.y+=dt*2;if(H.orbit)H.orbit.rotation.z+=dt*2.5;}
}
function aimPoseR(p,rel,xbow){if(xbow)return {x:-1.52,y:.22,z:0,w:1.57};const d=p<rel?easeOut(p/rel):1;return {x:-1.55,y:.75-d*.45,z:0,w:.2};}
function aimPoseL(xbow){return xbow?{x:-1.4,y:-.5,z:0}:{x:-1.55,y:-.25,z:-.05};}

// ---------- estela del arma ----------
const TRAIL_N=16;let trail;
function buildTrail(){const g=new THREE.BufferGeometry(),pos=new Float32Array(TRAIL_N*6),cl=new Float32Array(TRAIL_N*6),idx=[];for(let i=0;i<TRAIL_N-1;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}g.setIndex(idx);g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(cl,3));
  const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,side:THREE.DoubleSide,fog:false}));m.frustumCulled=false;scene.add(m);trail={m,g,pos,cl,samples:[]};}
function updTrail(dt,record,heavy,H,useL){
  const S=trail.samples;for(const s of S)s.age+=dt;while(S.length&&S[0].age>.16)S.shift();
  const tip=useL&&H.tipL?H.tipL:H.tip,base=useL&&H.baseL?H.baseL:H.base;
  if(record&&tip){base.getWorldPosition(_v1);tip.getWorldPosition(_v2);S.push({b:_v1.clone(),t:_v2.clone(),age:0});while(S.length>TRAIL_N)S.shift();}
  const n=S.length;trail.cl.fill(0);if(!n){trail.m.visible=false;return;}trail.m.visible=true;
  const c=heavy?[1,.55,.2]:H.trailC;
  for(let i=0;i<TRAIL_N;i++){const s=S[Math.min(i,n-1)];trail.pos.set([s.b.x,s.b.y,s.b.z,s.t.x,s.t.y,s.t.z],i*6);
    if(i<n){const a=(1-s.age/.16)*(i/(n||1));trail.cl.set([c[0]*a*.15,c[1]*a*.15,c[2]*a*.15,c[0]*a,c[1]*a,c[2]*a],i*6);}}
  trail.g.attributes.position.needsUpdate=true;trail.g.attributes.color.needsUpdate=true;
}
