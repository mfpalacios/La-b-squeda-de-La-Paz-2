// =====================================================================
//  FASE 15 · NATACIÓN, CIELO Y NUBES, HIERBA REALISTA Y EXTENSA, ABETOS
//  CON VIENTO, ICONOS EN LUGAR DE EMOJIS, ILUSTRACIONES DE LA HISTORIA
//  Y VESTUARIO QUE MEJORA CON EL NIVEL
// =====================================================================
// ---------------- NATACIÓN ----------------
P.swim=false;let swimFx=0;
function swimAnim(H,dt){const k=1-Math.exp(-8*dt);if(!P.swim){if(H.rig&&Math.abs(H.rig.rotation.x)>.01&&H.swimK){H.rig.rotation.x=lerp(H.rig.rotation.x,0,k);if(Math.abs(H.rig.rotation.x)<.02){H.rig.rotation.x=0;H.swimK=0;}}return;}
  H.swimK=1;const mv=Math.min(1,Math.hypot(P.vel?P.vel.x:0,P.vel?P.vel.z:0)/2),t=time*(2.6+mv*2.4);
  if(H.rig)H.rig.rotation.x=lerp(H.rig.rotation.x,mv>.2?1.25:.35,k);
  if(H.RA&&H.RA.sh){H.RA.sh.rotation.x=mv>.2?-((t)%TAU):-.6+Math.sin(time*2)*.5;H.LA.sh.rotation.x=mv>.2?-((t+PI)%TAU):-.6-Math.sin(time*2)*.5;H.RA.sh.rotation.z=-.15;H.LA.sh.rotation.z=.15;}
  if(H.LL){H.LL.th.rotation.x=Math.sin(time*9)*.35*(mv+.3);H.RL.th.rotation.x=-Math.sin(time*9)*.35*(mv+.3);H.LL.kn.rotation.x=.25;H.RL.kn.rotation.x=.25;}}
function updSwim(dt){if(mode!=='play')return;const inD=typeof inDungeon==='function'&&inDungeon();const was=P.swim;P.swim=!inD&&P.alive&&heightAt(P.pos.x,P.pos.z)<-1.15;
  if(P.swim&&!was){showMsg('🌊 Estás nadando: avanzas más lento y gastas energía',1.4);for(let i=0;i<30;i++)emit(soft,P.pos.x,.1,P.pos.z,rr(-3,3),rr(1,3),rr(-3,3),.6,.8,.9,1,8,0);}
  if(P.swim){const mv=Math.hypot(P.vel?P.vel.x:0,P.vel?P.vel.z:0);if(mv>.5){P.st=Math.max(0,P.st-dt*42);swimFx-=dt;if(swimFx<=0){swimFx=.12;emit(soft,P.pos.x+rr(-.6,.6),.08,P.pos.z+rr(-.6,.6),rr(-.6,.6),rr(.3,1),rr(-.6,.6),.45,.85,.92,1,4,0);}}
    if(P.st<=0){P.drownT=(P.drownT||0)-dt;if(P.drownT<=0){P.drownT=1.2;const d=Math.max(1,Math.round(P.stats.maxHp*.04));P.hp-=d;dmgNum(P.pos.x,P.pos.y+1.5,P.pos.z,'-'+d+' 🌊','hurt','#7ac8ff');if(P.hp<=0){P.hp=0;die();}}}}
  if(P.H)swimAnim(P.H,dt);}

// ---------------- CIELO: nubes con volumen, estrellas que titilan ----------------
function cloudTex2(seed){return canvasTex(256,128,g=>{const r=rng(seed);for(let L=0;L<3;L++)for(let i=0;i<22;i++){const x=30+r()*196,y=48+r()*42-L*6,rad=(14+r()*30)*(1-L*.2);const gr=g.createRadialGradient(x,y-rad*.3,0,x,y,rad);
  const top=L===2?255:235-L*20;gr.addColorStop(0,`rgba(${top},${top},${top+10},${.5-L*.1})`);gr.addColorStop(.6,`rgba(${top-50},${top-50},${top-35},${.28-L*.06})`);gr.addColorStop(1,'rgba(120,120,140,0)');g.fillStyle=gr;g.fillRect(0,0,256,128);}},null,true);}
function upgradeSky(){const texs=[cloudTex2(11),cloudTex2(29),cloudTex2(47)];cloudGroup.children.forEach((s,i)=>{s.material.map=texs[i%3];s.material.needsUpdate=true;});
  for(let i=0;i<26;i++){const a=R1()*TAU,m=new THREE.SpriteMaterial({map:texs[i%3],fog:false,depthWrite:false,transparent:true,opacity:.8});const s=new THREE.Sprite(m);s.position.set(Math.sin(a)*(260+R1()*80),35+R1()*45,Math.cos(a)*(260+R1()*80));s.scale.set(160+R1()*140,45+R1()*30,1);cloudGroup.add(s);}
  sky.children.forEach(c=>{if(c.isPoints)SKY15.stars=c;});}
const SKY15={stars:null};
function updSky15(dt){if(SKY15.stars)SKY15.stars.material.opacity=.65+Math.sin(time*1.7)*.15;cloudGroup.children.forEach((s,i)=>{s.position.y+=Math.sin(time*.05+i)*.004;});}

// ---------------- HIERBA REALISTA Y MÁS EXTENSA ----------------
grass9Geo=function(){const P0=[],C=[],N=[];const blades=isTouch?7:9;
  for(let b=0;b<blades;b++){const ang=R1()*PI,ca=Math.cos(ang),sa=Math.sin(ang),ox=(R1()-.5)*.45,oz=(R1()-.5)*.45,h=.28+R1()*.42,w=.022+R1()*.018,lean=.12+R1()*.25,la=R1()*TAU,lx=Math.cos(la)*lean,lz=Math.sin(la)*lean;
    const rows=[[0,1],[.5,.7],[1,0]];const V=[];rows.forEach(([v,wk])=>{const bx=lx*v*v,bz=lz*v*v;V.push([ox+(-w*wk)*ca+bx,v*h,oz+(-w*wk)*sa+bz],[ox+(w*wk)*ca+bx,v*h,oz+(w*wk)*sa+bz]);});
    const shade=v=>[lerp(.3,1.15,v)*.92,lerp(.32,1.1,v),lerp(.25,.8,v)];const tri=[[0,1,2],[1,3,2],[2,3,4]];
    for(const t of tri)for(const k of t){const v=V[k],c=shade(v[1]/h);P0.push(...v);C.push(...c);N.push(lx*.5,1,lz*.5);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P0,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.computeBoundingSphere();return g;};
// anillo lejano con menos densidad: la hierba llega más lejos sin pesar tanto
{const _gc=genCell;genCell=function(ix,iz){const S=GR9.size,d=Math.hypot((ix+.5)*S-camera.position.x,(iz+.5)*S-camera.position.z),far=d>(isTouch?34:46)*(PERF.grassK||1)+S*.4;
  const q0=QUAL[SET.quality];const old=q0.grass;q0.grass=(old||1)*(far?.28:1);const m=_gc(ix,iz);q0.grass=old;m.userData.far=far;return m;};}
{const _ug=updGrass9;updGrass9=function(){if(!GR9.geo)return;const S=GR9.size,cx=camera.position.x,cz=camera.position.z,RAD=(isTouch?34:46)*(PERF.grassK||1),FAR=RAD*1.85;const inD=typeof inDungeon==='function'&&inDungeon();
  const i0=Math.floor((cx-FAR)/S),i1=Math.floor((cx+FAR)/S),j0=Math.floor((cz-FAR)/S),j1=Math.floor((cz+FAR)/S);let made=0;
  for(const [k,m] of GR9.cells){const [i,j]=k.split(',').map(Number);const d=Math.hypot((i+.5)*S-cx,(j+.5)*S-cz);const wantFar=d>RAD+S*.4;if(d>FAR+S*1.2||inD||(m.userData.far&&!wantFar&&made<1)){if(m.userData.far&&!wantFar&&!inD&&d<=FAR+S*1.2)made++;scene.remove(m);m.dispose();GR9.cells.delete(k);}else m.visible=d<FAR+S*.6;}
  if(!inD)for(let i=i0;i<=i1&&made<1;i++)for(let j=j0;j<=j1&&made<1;j++){const k=i+','+j;if(GR9.cells.has(k))continue;const d=Math.hypot((i+.5)*S-cx,(j+.5)*S-cz);if(d>FAR+S*.5)continue;GR9.cells.set(k,genCell(i,j));made++;}};}

// ---------------- ABETOS REALISTAS ----------------
function firGeo(seed){const r=rng(seed),parts=[];parts.push(part(Cyl(.12,.3,4.2,7),'#3a281a',M4(0,2.1,0)));
  const tiers=7;for(let t=0;t<tiers;t++){const y=2.5+t*.6,rad=lerp(1.75,.3,t/(tiers-1)),h=lerp(1.5,.9,t/(tiers-1));const g=new THREE.ConeGeometry(rad,h,10,1,true);const p=g.attributes.position;
    for(let i=0;i<p.count;i++){const vy=p.getY(i);if(vy<-h*.4){const a=Math.atan2(p.getZ(i),p.getX(i));const j=.75+.35*Math.abs(Math.sin(a*7+t*1.3))+(r()-.5)*.15;p.setX(i,p.getX(i)*j);p.setZ(i,p.getZ(i)*j);p.setY(i,vy-(.15+.25*Math.abs(Math.sin(a*5+t)))*(j));}}
    g.computeVertexNormals();const c=['#163020','#1a3824','#1f4029','#24482e'][t%4];parts.push(part(g,c,M4(0,y,0,0,r()*6,0)));
    const gi=new THREE.ConeGeometry(rad*.8,h*.9,6,1,true);parts.push(part(gi,'#0e2016',M4(0,y-.05,0)));}
  parts.push(part(Cone(.22,.7,6),'#2a5232',M4(0,2.5+tiers*.6,0)));return merge(parts);}
const WINDK={value:1};
function windVeg(){vegMat.onBeforeCompile=s=>{s.uniforms.uT=WIND;s.uniforms.uK=WINDK;s.vertexShader='uniform float uT;uniform float uK;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec4 ip=instanceMatrix[3];float hh=max(0.,position.y-1.2);float sw=(sin(uT*1.3+ip.x*.07+ip.z*.05)*.6+sin(uT*2.9+ip.x*.13)*.25)*.018*hh*hh*uK;transformed.x+=sw;transformed.z+=sw*.55;\n#endif');};vegMat.needsUpdate=true;}

// ---------------- ICONOS (en lugar de emojis) ----------------
const ICONS={
  sword:['M19 2l3 0-.2 3.2L9.6 17.4l1.7 1.7-1.6 1.6-1.6-1.6-2.8 2.8-1.9-1.9 2.8-2.8-1.6-1.6 1.6-1.6 1.7 1.7z','#e8e0d0'],
  shield:['M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z','#d8b060'],
  castle:['M3 21V9h2V6h2v3h2V6h2v3h2V6h2v3h2V6h2v3h2v12h-7v-5a2 2 0 0 0-4 0v5z','#c8c0b0'],
  key:['M8 3a5 5 0 0 1 4.6 7L21 18.4V21h-3v-2h-2v-2h-2l-3.3-3.3A5 5 0 1 1 8 3zm-1 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z','#f0c040'],
  skull:['M12 2C7 2 4 5.5 4 10c0 3 1.5 5 3 6v3h2v-2h2v2h2v-2h2v2h2v-3c1.5-1 3-3 3-6 0-4.5-3-8-8-8zm-3.5 7a2 2 0 1 1 0 4 2 2 0 0 1 0-4zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4z','#e8e0d0'],
  fire:['M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 1.5 1 2 2.5 2 4 1-2 1-5 1-8z','#ff7a20'],
  tent:['M12 3L2 21h20zM12 10l-4 11h8z','#d89a50'],
  map:['M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 5v14l6 2V7z','#d8c090'],
  monster:['M4 3l3 5h10l3-5-1 7c1 2 1 6-2 9-1.5 1.5-3.5 2-5 2s-3.5-.5-5-2c-3-3-3-7-2-9zm5 9a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zm6 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z','#e05040'],
  chart:['M3 21h18v-2H3zM5 17h3V9H5zm5 0h3V5h-3zm5 0h3v-6h-3z','#7ad070'],
  pad:['M7 7h10a5 5 0 0 1 4.6 7l-1.6 3.4a2 2 0 0 1-3.4.3L14.5 15h-5l-2.1 2.7a2 2 0 0 1-3.4-.3L2.4 14A5 5 0 0 1 7 7zm0 3v1.5H5.5V13H7v1.5h1.5V13H10v-1.5H8.5V10zm9 .5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm-2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z','#c8c8d8'],
  star:['M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z','#ffd860'],
  folder:['M3 5h7l2 2h9v12H3z','#e0b860'],save:['M4 3h13l3 3v15H4zm3 0v6h9V3zm1 11v5h8v-5z','#90b0e0'],full:['M3 3h7v2H5v5H3zm11 0h7v7h-2V5h-5zM3 14h2v5h5v2H3zm16 0h2v7h-7v-2h5z','#e0d0b0'],
  potion:['M9 2h6v2h-1v4.5c3 1 5 3.5 5 7a7 7 0 0 1-14 0c0-3.5 2-6 5-7V4H9z','#e05070'],coin:['M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zm0 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12z','#f0c040'],
  bow:['M6 2c9 3 13 11 9 20h-2c3-8 0-14-7-17zM6 2v20','#c89060'],orb:['M12 3a7 7 0 1 1 0 14 7 7 0 0 1 0-14zM7 19h10v3H7z','#a070ff'],club:['M14 2c3 0 6 3 6 6 0 2-1 3-3 4L8 21l-3-3 9-9c1-2 0-4 0-7z','#a07850'],
  temple:['M12 2l10 5v2H2V7zM4 10h3v8H4zm6.5 0h3v8h-3zM17 10h3v8h-3zM2 19h20v3H2z','#d8d0c0'],volcano:['M2 21l6-10h8l6 10zM10 11l2-4 2 4M12 2v3','#c05030'],
  tower:['M8 2h8v3h-1v15h3v2H6v-2h3V5H8z','#c8c0b0'],crown:['M3 7l4 4 5-7 5 7 4-4-2 12H5z','#ffd040'],dragon:['M3 14c3-6 8-9 15-9l-3 3 4 1-4 2c2 2 2 6-1 8l-2-4-4 3 1-4-6 0z','#d04030'],
  wolf:['M4 3l4 4h8l4-4v8l-3 4v4l-5 3-5-3v-4l-3-4z','#a0a0a8'],tree:['M12 2l6 8h-3l5 7h-6v5h-4v-5H4l5-7H6z','#3a8a40'],book:['M4 3h7c1 0 1 1 1 1s0-1 1-1h7v16h-7c-1 0-1 1-1 1s0-1-1-1H4z','#c09060'],
  gear:['M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm-1.5-6h3l.6 2.6 2.3 1 2.3-1.4 2.1 2.1-1.4 2.3 1 2.3 2.6.6v3l-2.6.6-1 2.3 1.4 2.3-2.1 2.1-2.3-1.4-2.3 1-.6 2.6h-3l-.6-2.6-2.3-1-2.3 1.4-2.1-2.1 1.4-2.3-1-2.3L2 13.5v-3l2.6-.6 1-2.3-1.4-2.3 2.1-2.1 2.3 1.4 2.3-1z','#c0c0c8'],
  chest:['M3 9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v11H3zm8 4v3h2v-3z','#c08040'],merchant:['M4 9l2-6h12l2 6zM5 10h14v11H5zm4 3v6h6v-6z','#e0a040'],anvil:['M3 6h14c0 3 2 4 4 4v2h-6l-1 3h3v4H7v-4h3l-1-3H3z','#a0a0b0'],
  wave:['M2 12c3-3 5-3 8 0s5 3 8 0 3-1 4 0v4c-1-1-1-1-4 0s-5 3-8 0-5-3-8 0z','#60b0ff'],pit:['M12 6c6 0 10 2 10 5s-4 5-10 5-10-2-10-5 4-5 10-5zm0 3c-4 0-6 1-6 2s2 2 6 2 6-1 6-2-2-2-6-2z','#ff4020'],
  gem:['M6 3h12l4 6-10 13L2 9z','#60e0d0'],heart:['M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z','#e04050'],cave:['M2 21C2 10 6 4 12 4s10 6 10 17h-6c0-4-2-7-4-7s-4 3-4 7z','#8a7060']};
const EMO={'⚔️':'sword','🗡️':'sword','🛡️':'shield','🏰':'castle','🗝️':'key','🔑':'key','💀':'skull','☠️':'skull','🔥':'fire','⛺':'tent','🏕️':'tent','🗺️':'map','👹':'monster','👺':'monster','📈':'chart','🎮':'pad','✨':'star','⭐':'star','📂':'folder','💾':'save','⛶':'full',
  '🧪':'potion','🪙':'coin','🏹':'bow','🔮':'orb','🪵':'club','🪓':'club','🏛️':'temple','🌋':'volcano','🗼':'tower','👑':'crown','🐉':'dragon','🐺':'wolf','🌲':'tree','🌳':'tree','📖':'book','📜':'book','⚙️':'gear','🧰':'chest','📦':'chest','🛒':'merchant','⚒️':'anvil','🔨':'anvil','🌊':'wave','🔻':'pit','💎':'gem','❤️':'heart','🕳️':'cave','🧌':'club','🧙':'orb','🧝':'bow','🤺':'sword'};
const EMO2={};for(const k in EMO)EMO2[k.replace(/\uFE0F/g,'')]=EMO[k];function iconSVG(k,sz){const I=ICONS[k];return `<svg class="ic15" viewBox="0 0 24 24" width="${sz||'1.15em'}" height="${sz||'1.15em'}" style="vertical-align:-.2em;filter:drop-shadow(0 1px 1px rgba(0,0,0,.6))"><path d="${I[0]}" fill="${I[1]}" fill-rule="evenodd"/></svg>`;}
const EMO_RE=new RegExp('('+Object.keys(EMO).map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\uFE0F?','g');
function deEmoji(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null);const L=[];let n;while(n=w.nextNode()){if(EMO_RE.test(n.nodeValue))L.push(n);EMO_RE.lastIndex=0;}
  L.forEach(t=>{const sp=document.createElement('span');sp.innerHTML=t.nodeValue.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(EMO_RE,(m,e)=>iconSVG(EMO[e]));t.parentNode.replaceChild(sp,t);});}
function initIcons(){const ids=['menu','wmap','pause','victory'];ids.forEach(id=>{const el=$(id);if(!el)return;deEmoji(el);let busy=false;new MutationObserver(()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{deEmoji(el);busy=false;});}).observe(el,{childList:true,subtree:true,characterData:true});});
  // los mapas dibujan iconos en vez de emojis
  const P2={};for(const k in ICONS)P2[k]=new Path2D(ICONS[k][0]);const ft=CanvasRenderingContext2D.prototype.fillText;
  CanvasRenderingContext2D.prototype.fillText=function(t,x,y,mw){const key=typeof t==='string'&&EMO2[t.replace(/\uFE0F/g,'')];if(!key||!this.canvas.isConnected)return ft.call(this,t,x,y,mw);
    const m=/(\d+(?:\.\d+)?)px/.exec(this.font),s=m?parseFloat(m[1]):16;const al=this.textAlign,bl=this.textBaseline;let cx=x,cy=y;if(al==='left'||al==='start')cx+=s*.5;else if(al==='right'||al==='end')cx-=s*.5;if(bl==='alphabetic'||bl==='bottom'||bl==='ideographic')cy-=s*.38;else if(bl==='top'||bl==='hanging')cy+=s*.5;
    this.save();this.globalAlpha*=1;this.beginPath();this.arc(cx,cy,s*.62,0,TAU);this.fillStyle='rgba(28,18,10,.88)';this.fill();this.lineWidth=Math.max(1,s*.08);this.strokeStyle='#c8a050';this.stroke();
    this.translate(cx-s*.45,cy-s*.45);this.scale(s*.9/24,s*.9/24);this.fillStyle=ICONS[key][1];this.fill(P2[key],'evenodd');this.restore();};}

// ---------------- ILUSTRACIONES DE LA HISTORIA (pestaña El Mundo) ----------------
const ART_DEFS=`<defs><linearGradient id="a_sky1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1236"/><stop offset=".55" stop-color="#3a2f63"/><stop offset="1" stop-color="#d98a5a"/></linearGradient>
<linearGradient id="a_sky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#14060e"/><stop offset=".6" stop-color="#4a0f1e"/><stop offset="1" stop-color="#a0281a"/></linearGradient>
<linearGradient id="a_sky3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050816"/><stop offset="1" stop-color="#1a2246"/></linearGradient>
<linearGradient id="a_sky4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1a40"/><stop offset=".6" stop-color="#d07040"/><stop offset="1" stop-color="#f0c070"/></linearGradient>
<linearGradient id="a_sky5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0202"/><stop offset=".5" stop-color="#3a0804"/><stop offset="1" stop-color="#ff5a10"/></linearGradient>
<radialGradient id="a_moon"><stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="#f4ecd0"/><stop offset="1" stop-color="#f4ecd0" stop-opacity="0"/></radialGradient>
<radialGradient id="a_glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<radialGradient id="a_pot"><stop offset="0" stop-color="#b8ffe8"/><stop offset=".5" stop-color="#30c8a0"/><stop offset="1" stop-color="#0a5a48"/></radialGradient>
<linearGradient id="a_fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8b8e0" stop-opacity="0"/><stop offset="1" stop-color="#c8b8e0" stop-opacity=".35"/></linearGradient></defs>`;
function artStars(n,seed){const r=rng(seed);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${(r()*800)|0}" cy="${(r()*150)|0}" r="${(r()*1.4+.3).toFixed(1)}" fill="#fff" opacity="${(r()*.7+.3).toFixed(2)}"/>`;return s;}
function artHouse(x,y,s,lit){return `<g transform="translate(${x},${y}) scale(${s})"><rect x="-20" y="-26" width="40" height="26" fill="#5a4636"/><rect x="-22" y="-44" width="44" height="18" fill="#e2d6bc"/><path d="M-22-44h44M-22-35h44M-11-44v18M0-44v18M11-44v18" stroke="#3a2616" stroke-width="2"/><path d="M-28-44L0-66 28-44z" fill="#7a3222"/><rect x="10" y="-72" width="6" height="16" fill="#6e675c"/>${lit?'<rect x="-14" y="-20" width="8" height="10" fill="#ffc060"/><rect x="6" y="-20" width="8" height="10" fill="#ffc060"/><circle cx="0" cy="-15" r="26" fill="url(#a_glow)" opacity=".35"/>':''}<rect x="-4" y="-16" width="8" height="16" fill="#3a2414"/></g>`;}
const NEW_ART=[
 `<rect width="800" height="300" fill="url(#a_sky1)"/>${artStars(70,3)}<circle cx="640" cy="70" r="70" fill="url(#a_glow)" opacity=".4"/><circle cx="640" cy="70" r="30" fill="url(#a_moon)"/><path d="M0 200L80 150 170 185 260 130 350 175 450 120 560 170 660 135 800 180V300H0z" fill="#2a2450" opacity=".8"/><path d="M0 225L120 195 240 215 380 185 520 210 660 190 800 205V300H0z" fill="#1d3a2a"/>${[90,180,280,520,610,700].map((x,i)=>artHouse(x,250-(i%2)*6,1-i%3*.08,true)).join('')}<path d="M380 250V180" stroke="#4a3222" stroke-width="5"/><path d="M380 182l34 9-34 9z" fill="#b02020"/><rect width="800" height="300" fill="url(#a_fog)"/><path d="M0 268q200-14 400 0t400 0V300H0z" fill="#142a1c"/>`,
 `<rect width="800" height="300" fill="url(#a_sky2)"/>${artStars(30,8)}<path d="M0 210L140 160 260 190 400 140 560 185 700 150 800 175V300H0z" fill="#2a0c16"/><g fill="#14060a"><rect x="300" y="110" width="200" height="120"/><rect x="290" y="70" width="40" height="160"/><rect x="470" y="70" width="40" height="160"/><rect x="380" y="40" width="40" height="120"/><path d="M285 70l25-30 25 30zM465 70l25-30 25 30zM375 40l25-34 25 34z"/>${[0,1,2,3,4,5,6].map(i=>`<rect x="${300+i*30}" y="100" width="14" height="12"/>`).join('')}</g><circle cx="400" cy="120" r="80" fill="#a020ff" opacity=".18"/><path d="M400 130q-30 40-10 80" stroke="#b040ff" stroke-width="3" fill="none" opacity=".7"/><g fill="#6aff40" opacity=".55">${[0,1,2,3,4].map(i=>`<circle cx="${150+i*130}" cy="${255+(i%2)*8}" r="${10+i%3*4}"/>`).join('')}</g><path d="M0 262q200-16 400 0t400 0V300H0z" fill="#12060a"/>`,
 `<rect width="800" height="300" fill="url(#a_sky3)"/>${artStars(110,15)}<path d="M0 300V230L60 210 120 230 180 200 260 240 330 205 420 235 500 200 580 230 650 205 720 228 800 210V300z" fill="#0c0e1c"/><g transform="translate(400,170)"><circle r="95" fill="url(#a_glow)" opacity=".5"/><path d="M-14-60h28v18c24 9 40 32 40 58a54 54 0 0 1-108 0c0-26 16-49 40-58z" fill="url(#a_pot)" stroke="#e8fff8" stroke-width="2.5"/><rect x="-18" y="-72" width="36" height="14" rx="3" fill="#8a5a2a"/><path d="M-30 10q30 14 60 0" stroke="#e8fff8" stroke-width="2" fill="none" opacity=".6"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${Math.cos(i)*70}" cy="${-20+Math.sin(i*2)*50}" r="2.5" fill="#b8ffe8"/>`).join('')}</g>`,
 `<rect width="800" height="300" fill="url(#a_sky4)"/><circle cx="400" cy="230" r="120" fill="#ffd890" opacity=".45"/><path d="M0 240L100 200 220 230 330 190 470 225 600 185 720 220 800 200V300H0z" fill="#3a2440"/><path d="M0 262L160 238 300 256 460 236 640 258 800 240V300H0z" fill="#1c1420"/>
  <g fill="#120a12">${['M180 262v-60l10-16 10 16v60z','M330 262l-6-62 18-22 14 22-4 62z','M470 262v-58c0-12 20-12 20 0v58z','M610 262l-4-50 16-26 18 26-6 50z'].map(d=>`<path d="${d}"/>`).join('')}<path d="M190 186l-12-36M190 186l40-40" stroke="#120a12" stroke-width="5"/><path d="M342 178l50-60" stroke="#120a12" stroke-width="4"/><circle cx="480" cy="190" r="18"/><path d="M630 186l26-50" stroke="#120a12" stroke-width="7"/></g><rect width="800" height="300" fill="url(#a_fog)" opacity=".6"/>`,
 `<rect width="800" height="300" fill="url(#a_sky5)"/><ellipse cx="400" cy="255" rx="260" ry="40" fill="#ff7a20" opacity=".55"/><ellipse cx="400" cy="258" rx="180" ry="24" fill="#0a0000"/><path d="M0 300V240L120 225 220 250 300 230 520 230 600 250 700 225 800 240V300z" fill="#1a0604"/>
  ${[0,1,2,3,4,5,6].map(i=>`<path d="M${330+i*24} 250q${(i%2?8:-8)} -60 ${(i%2?-6:6)} -120" stroke="#ff5010" stroke-width="${3+i%3}" fill="none" opacity=".55"/>`).join('')}<g fill="#0a0202"><path d="M250 240l30-70 40 40 30-60 20 50 40-40 30 70z" opacity=".75"/></g><circle cx="400" cy="120" r="140" fill="#ff3a10" opacity=".12"/>`];
function upgradeStory(){NEW_ART.forEach((a,i)=>{if(SLIDES[i])SLIDES[i].svg=ART_DEFS+a;});if(SLIDES.length<5)SLIDES.push({bg:['#0a0202','#ff5a10'],t:'El Pozo del Infierno',d:'Dicen que, cuando Malvor caiga, la tierra se abrirá en algún lugar de la isla. Del pozo surgirá el Infierno, donde los jefes caídos esperan al héroe más valiente.',svg:ART_DEFS+NEW_ART[4]});}

// ---------------- VESTUARIO SEGÚN EL NIVEL ----------------
const RANKS=[[1,'Aprendiz'],[15,'Veterano'],[40,'Maestro'],[75,'Leyenda']];
function rankOf(lv){let r=0;RANKS.forEach((R,i)=>{if(lv>=R[0])r=i;});return r;}
function outfit(H,id,rank){if(H.rk===rank)return;H.rk=rank;if(H.rankG)H.rankG.forEach(g=>g.parent&&g.parent.remove(g));H.rankG=[];const add=(par,g)=>{if(par){par.add(g);H.rankG.push(g);}};
  const gold=std('#d0a040',.85,.25),red=std('#8a1a1a',0,.7,{side:THREE.DoubleSide}),grn=std('#2a5a2a',0,.75,{side:THREE.DoubleSide}),blue=std('#1a2a6a',.1,.6,{side:THREE.DoubleSide}),bone=std('#e0d8c0',0,.55),glowS=c=>new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,transparent:true,opacity:.5,blending:THREE.AdditiveBlending,depthWrite:false}));
  const T=H.torso||H.body,Hd=H.head;
  if(rank===0)return;
  if(id==='espadachin'){const g=grp();for(let i=0;i<4;i++)mesh(Cone(.04,.4,5),i%2?red:std('#f0e8e0',0,.7),(i-1.5)*.03,.35,-.05-i*.02,g,-.4,0,0);add(Hd,g);
    if(rank>=2){const c=grp();const cg=new THREE.PlaneGeometry(.7,1.2,3,6);cg.translate(0,-.6,0);mesh(Box(.72,.05,.04),gold,0,.45,-.24,c);for(const s of[-1,1])for(let k=0;k<3;k++)mesh(Cone(.03,.14,5),gold,s*(.3+k*.04),.55,0,c,0,0,-s*.8);add(T,c);}
    if(rank>=3){const w=grp();for(const s of[-1,1])mesh(new THREE.ShapeGeometry((()=>{const sh=new THREE.Shape();sh.moveTo(0,0);sh.quadraticCurveTo(s*.3,.2,s*.25,.45);sh.quadraticCurveTo(s*.1,.25,0,.05);return sh;})()),gold,s*.12,.15,0,w,0,s*.3,0,false);const a=glowS(0xffd060);a.scale.setScalar(2.4);a.position.y=-.2;w.add(a);add(Hd,w);}}
  else if(id==='arquera'){const g=grp();for(const s of[-1,1])for(let k=0;k<3;k++)mesh(Cone(.06,.22,4),grn,s*(.22+k*.03),.5-k*.05,0,g,0,0,-s*(1.2+k*.2));add(T,g);
    if(rank>=2){const c=grp();const cg=new THREE.PlaneGeometry(.6,1.1,3,6);cg.translate(0,-.55,0);mesh(new THREE.TorusGeometry(.12,.012,6,18),std('#d8d8e0',.9,.2),0,.12,0,c);add(T,c);mesh(new THREE.TorusGeometry(.13,.012,6,18),std('#d8d8e0',.9,.2),0,.08,0,grp());}
    if(rank>=3){const w=grp();for(let i=0;i<10;i++){const a=(i/9-.5)*1.6;mesh(Cone(.04,.5,4),std('#c8ffd8',0,.3,{transparent:true,opacity:.6}),Math.sin(a)*.3,.3-Math.abs(a)*.1,-.25,w,-1.2,0,a);}const gl=glowS(0x80ffa0);gl.scale.setScalar(2);w.add(gl);add(T,w);}}
  else if(id==='mago'){const g=grp();mesh(new THREE.TorusGeometry(.2,.025,6,20),gold,0,-.05,0,g,PI/2,0,0);mesh(new THREE.OctahedronGeometry(.05,0),basic(0x60c0ff),0,.35,.2,g);add(T,g);
    if(rank>=2){const b=grp();for(let i=0;i<5;i++)mesh(new THREE.OctahedronGeometry(.025,0),gold,Math.cos(i*1.3)*.16,.18,Math.sin(i*1.3)*.16,b);add(Hd,b);const m=grp();for(const s of[-1,1])mesh(new THREE.SphereGeometry(.16,10,6,0,TAU,0,PI*.5),blue,s*.2,.48,0,m,0,0,-s*.4);add(T,m);}
    if(rank>=3){const o=grp();o.userData.orbit=1;for(let i=0;i<3;i++){const s=mesh(Sph(.07,10,8),basic([0x60c0ff,0xa060ff,0xffd060][i]),Math.cos(i*2.1)*.6,.9,Math.sin(i*2.1)*.6,o);const gl=glowS([0x60c0ff,0xa060ff,0xffd060][i]);gl.scale.setScalar(.5);gl.position.copy(s.position);o.add(gl);}add(H.root,o);H.orbit=o;}}
  else if(id==='troll'){const g=grp();for(let i=0;i<9;i++){const a=(i/8-.5)*2.4;mesh(taperG([[0,0,0],[0,-.08,.04],[0,-.16,.03]],.03,.008,4,4),bone,Math.sin(a)*.32,.55,.15+Math.cos(a)*.1,g);}add(T,g);
    if(rank>=2){const h=grp();for(const s of[-1,1])mesh(taperG([[0,0,0],[s*.15,.12,0],[s*.22,.32,-.05]],.06,.008,8,5),bone,s*.15,.15,0,h);mesh(new THREE.SphereGeometry(.24,10,6,0,TAU,0,PI*.45),std('#5a4636',.2,.6),0,.04,0,h);add(Hd,h);}
    if(rank>=3){const t=grp();mesh(Cyl(.04,.04,1.6,6),std('#4a3020',0,.8),0,.6,-.44,t);mesh(new THREE.PlaneGeometry(.5,.7),red,.27,1.1,-.44,t,0,0,0,false);skull(t,bone,.8,0xff6020);add(T,t);const gl=glowS(0xff6020);gl.scale.setScalar(2.2);add(T,gl);}}}
function updOutfits(dt){for(const id in HEROES){const H=HEROES[id];const lv=PROG[id]?PROG[id].lvl:1;outfit(H,id,rankOf(lv));if(H.orbit)H.orbit.rotation.y+=dt*1.2;}}

// ---------------- montaje ----------------
function init15(){try{upgradeSky();}catch(e){}try{upgradeStory();if(typeof buildWorldTab==='function')buildWorldTab();}catch(e){}try{initIcons();}catch(e){}}
function updPhase15(dt){updSwim(dt);updSky15(dt);updOutfits(dt);WINDK.value=lerp(WINDK.value,{despejado:.7,nublado:1.1,lluvia:1.8,tormenta:2.8}[WX.next||WX.cur]||1,dt*.3);}
