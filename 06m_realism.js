// =====================================================================
//  ENEMIGOS MÁS REALISTAS: superficies procedurales (pelaje, escamas,
//  piedra, piel, hueso, corteza, metal), oclusión, luz de borde y detalles
// =====================================================================
const PAT_OF={lobo:1,hombrelobo:1,lobogigante:1,globo:1,aguila:1,
  dragon:2,dragonmagma:2,ignar:2,salamandra:2,nessa:2,pirana:8,
  golem:3,golemgigante:3,ggolem:3,golemlava:3,gargola:3,
  esqueleto:5,gesqueleto:5,liche:5,espectro:5,entmaldito:6};
const NOISE_GLSL=`
float h3(vec3 p){p=fract(p*0.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);
 return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb3(vec3 p){
#ifdef LOWQ
return n3(p);
#else
return n3(p)*.65+n3(p*2.03)*.35;
#endif
}`;
function realSkin(mat,pat){if(mat.userData.real)return;mat.userData.real=pat;
  mat.onBeforeCompile=sh=>{
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vOP;'+NOISE_GLSL).replace('#include <color_fragment>',`#include <color_fragment>
      {vec3 q=vOP;float k=1.0;
      #if PAT==1
        float s=fb3(q*vec3(26.,9.,26.));float t=n3(q*vec3(70.,22.,70.));k=.66+.42*s+.18*(t-.5);
      #elif PAT==2
        vec3 c=q*16.;vec2 g=fract(c.xz+vec2(0.,floor(c.y)*.5))-.5;float sc=smoothstep(.12,.5,length(g));k=.82+.22*fb3(q*5.)-.28*sc+.08*(1.-sc);
      #elif PAT==3
        float s=fb3(q*5.);float cr=smoothstep(.035,0.,abs(n3(q*7.)-.5));k=.68+.5*s-.45*cr;
      #elif PAT==5
        k=.84+.22*fb3(q*vec3(4.,14.,4.))-.12*smoothstep(.6,.9,n3(q*18.));
      #elif PAT==6
        float gr=abs(sin(q.x*38.+q.z*31.+fb3(q*3.)*7.));k=.6+.32*gr+.22*fb3(q*6.);
      #elif PAT==7
        k=.9+.14*n3(q*vec3(4.,60.,4.))-.12*smoothstep(.75,.95,n3(q*30.));
      #elif PAT==9
        vec2 dd=q.xz-vec2(-335.,-150.);float an=atan(dd.y,dd.x)*length(dd);float row=floor(q.y/.42);float bxx=fract((an+mod(row,2.)*.45)/.9);float byy=fract(q.y/.42);float mort=step(.05,bxx)*step(.09,byy)*step(bxx,.97);k=mix(.42,1.,mort)*(.8+.3*h3(vec3(floor((an+mod(row,2.)*.45)/.9),row,1.)))+.1*fb3(q*3.)-.12*smoothstep(.7,.9,n3(q*1.3));
      #elif PAT==12
        float ty=floor(q.y/.32);float tx=fract((q.x+q.z)/.42+mod(ty,2.)*.5);float tyf=fract(q.y/.32);k=(.72+.3*h3(vec3(floor((q.x+q.z)/.42+mod(ty,2.)*.5),ty,5.)))*mix(.55,1.,smoothstep(.0,.18,tyf))*mix(.7,1.,step(.06,tx));
      #elif PAT==10
        vec2 tt=q.xz/1.25+vec2(floor(q.z/1.25)*.5,0.);vec2 ff=fract(tt);float mm=step(.05,ff.x)*step(.05,ff.y);k=mix(.45,1.,mm)*(.78+.32*h3(vec3(floor(tt),3.)))+.1*fb3(q*4.);
      #else
        k=.86+.2*fb3(q*9.)+.04*sin(q.x*140.)*sin(q.y*140.);
      #endif
      k*=mix(.84,1.,smoothstep(-.3,.6,q.y));diffuseColor.rgb*=k;}`).replace('#include <tonemapping_fragment>',`{float rim=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);gl_FragColor.rgb+=rim*.2*(diffuseColor.rgb+vec3(.08,.07,.1));}
      #include <tonemapping_fragment>`);
    sh.fragmentShader='#define PAT '+mat.userData.real+'\n'+(isTouch?'#define LOWQ\n':'')+sh.fragmentShader;};
  mat.customProgramCacheKey=()=>'real'+pat;mat.needsUpdate=true;}
function upgradeLook(type,R){const base=PAT_OF[type]||4;R.g.traverse(o=>{if(!o.isMesh||!o.material||!o.material.isMeshStandardMaterial)return;const m=o.material;realSkin(m,m.metalness>.45?7:base);});}
// ---------- detalles extra de modelado (antes de unir las piezas) ----------
function tufts(parent,n,r,len,mat,y0,z0,spread){for(let i=0;i<n;i++){const a=(i/(n-1)-.5)*spread;mesh(Cone(r,len,5),mat,Math.sin(a)*r*2.2,y0+Math.cos(a)*r*.6,z0-i*len*.18,parent,-.9+R1()*.3,0,a*.6);}}
function detailEnemy(type,R){try{
  const fur=c=>std(c,0,.95);
  if(false){if(R.body){tufts(R.body,9,.07,.32,fur('#5a5048'),.25,.3,1.2);for(const s of[-1,1])mesh(Cone(.06,.22,5),fur('#6a6058'),s*.18,.05,.35,R.body,-.5,0,s*.9);}
    if(R.head){for(const s of[-1,1]){mesh(Cone(.025,.08,4),std('#f0eadc',0,.4),s*.05,-.06,.25,R.head,PI+.3,0,0,false);mesh(Sph(.025,6,4),basic(0xffffff),s*.07,.09,.2,R.head,0,0,0,false);}tufts(R.head,4,.05,.18,fur('#6a6058'),.1,-.1,1.4);}}
  else if(false){if(R.torso){tufts(R.torso,10,.08,.36,fur('#3a3028'),.85,-.25,1.6);for(const s of[-1,1])mesh(Cone(.09,.3,5),fur('#4a3e34'),s*.42,.45,.1,R.torso,0,0,s*1.2);mesh(Box(.4,.22,.26),std('#3a2a20',0,.9),0,-.12,0,R.hips||R.torso);}
    if(R.head)for(const s of[-1,1])mesh(Sph(.022,6,4),basic(0xffffff),s*.1,.09,.21,R.head,0,0,0,false);}
  else if(false){const hn=std('#e8dcc0',0,.45);
    if(R.tail)for(let i=0;i<7;i++)mesh(Cone(.12-i*.012,.4-i*.03,4),hn,0,.38-i*.04,-.4-i*.42,R.tail,-.5,0,0);
    if(R.head){for(const s of[-1,1]){for(let k=0;k<3;k++)mesh(Cone(.05,.3-k*.06,5),hn,s*(.3+k*.05),.05-k*.1,-.25-k*.08,R.head,-1.3,0,s*.7);mesh(Sph(.03,6,4),basic(0xffffff),s*.3,.14,.42,R.head,0,0,0,false);}mesh(Cone(.06,.25,4),hn,0,.35,.7,R.head,-.4,0,0);}
    if(R.body)for(let i=0;i<10;i++){const a=i/10*TAU;mesh(Sph(.16,6,5),std('#5a1a12',0,.7,{flatShading:true}),Math.cos(a)*.9,-.1+Math.sin(i)*.3,Math.sin(a)*1.4,R.body,0,0,0).scale.set(1,.4,1);}}
  else if(false){if(R.head)for(const s of[-1,1])mesh(Cone(.03,.16,4),std('#e8dcc0',0,.4),s*.18,-.1,.42,R.head,PI,0,0,false);}
  else if(false){if(R.segs)R.segs.forEach((sg,i)=>{const f=mesh(new THREE.PlaneGeometry(.1,.9),std('#3a9a8a',0,.6,{side:THREE.DoubleSide}),0,.6,-(1-i*.1),sg,0,PI/2,0,false);});if(R.head)for(const s of[-1,1])mesh(Cyl(.03,.01,.9,5),std('#2a6a5a'),s*.4,-.3,1.2,R.head,.4,0,s*.6);}
  else if(false){if(R.head){mesh(new THREE.TorusGeometry(.08,.012,6,14),std('#c8a040',.8,.25),0,-.12,.06,R.head,PI/2+.3,0,0);mesh(Sph(.03,8,6),basic(0xa00010),0,-.18,.12,R.head,0,0,0,false);}
    if(R.torso)for(let k=0;k<3;k++)mesh(Box(.08,.02,.02),std('#c8a040',.8,.25),.12,.2+k*.08,.14,R.torso);}
  else if(false){if(R.torso)for(let k=0;k<4;k++)mesh(Box(.12+R1()*.1,.02,.02),std('#5a1010',0,.9),rr2(-.15,.15),.2+k*.1,.135,R.torso,0,0,rr2(-.6,.6),false);}
  else if(false){if(R.body){for(let i=0;i<8;i++)mesh(Sph(.12,6,5),std('#4a5a4a',0,.9,{flatShading:true}),rr2(-.6,.6),rr2(-.2,.6),.6+rr2(-.1,.1),R.body,0,0,0).scale.set(1,.6,.5);for(let i=0;i<6;i++)mesh(Cone(.03,.12,4),std('#e8dcc0',0,.4),Math.cos(i)*.5,.75,.55,R.body);}}
  else if(false){R.g.updateMatrixWorld(true);const bb=new THREE.Box3().setFromObject(R.g),h=bb.max.y-bb.min.y,w=bb.max.x-bb.min.x;const moss=std('#4a6a2e',0,.95,{flatShading:true}),rune=new THREE.MeshBasicMaterial({color:0x60e0ff});
    for(let i=0;i<10;i++){const a=R1()*TAU;mesh(new THREE.DodecahedronGeometry(w*.05,0),moss,Math.cos(a)*w*.3,h*(.6+R1()*.35),Math.sin(a)*w*.25,R.g,R1(),R1(),R1());}
    for(let i=0;i<4;i++)mesh(Box(.04,.18,.03),rune,(i-1.5)*.1*w,h*.62,w*.24,R.g,0,0,i%2?.4:-.4,false);}
  else if(false){if(R.torso)for(let k=0;k<3;k++)mesh(Box(.24-k*.03,.02,.14),std('#d8d0b8',0,.6),0,.25+k*.07,.02,R.torso);}
}catch(err){}}
