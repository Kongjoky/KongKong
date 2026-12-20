/* 콩콩 3D 캐릭터: three.js로 입체 캐릭터를 만들고, 한 번 그린 그림은 저장해서 다시 써요. */
(function(){
'use strict';
const T=window.THREE;
const KK3D={ok:false};window.KK3D=KK3D;
if(!T)return;
let R=null;
try{const cv=document.createElement('canvas');R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
  R.setClearColor(0x000000,0);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.08}catch(e){return}
const PI=Math.PI;
/* ---------- 재료 ---------- */
const MC=new Map();
function M(c,o={}){const k=c+'|'+JSON.stringify(o);let m=MC.get(k);if(m)return m;
  const P=Object.assign({color:new T.Color(c),roughness:.55,metalness:0},o);if(o.tex){P.map=o.tex;delete P.tex}delete P.phys;
  m=o.phys?new T.MeshPhysicalMaterial(Object.assign(P,{clearcoat:.6,clearcoatRoughness:.35})):new T.MeshStandardMaterial(P);MC.set(k,m);return m}
const gloss=c=>M(c,{roughness:.32});
const metal=c=>M(c,{roughness:.28,metalness:.85});
const GC=new Map();const G=(k,f)=>{let g=GC.get(k);if(!g){g=f();GC.set(k,g)}return g};
const sph=(r,ws=28,hs=20)=>G('s'+r+ws,()=>new T.SphereGeometry(r,ws,hs));
const cap=(r,l)=>G('c'+r+'_'+l,()=>new T.CapsuleGeometry(r,l,8,18));
const cyl=(a,b,h,s=24,open=false)=>G('y'+a+'_'+b+'_'+h+s+open,()=>new T.CylinderGeometry(a,b,h,s,1,open));
const cone=(r,h,s=20)=>G('k'+r+'_'+h+s,()=>new T.ConeGeometry(r,h,s));
const tor=(r,t,a=PI*2)=>G('t'+r+'_'+t+'_'+a,()=>new T.TorusGeometry(r,t,12,36,a));
const box=(x,y,z)=>G('b'+x+'_'+y+'_'+z,()=>new T.BoxGeometry(x,y,z));
function mesh(g,m,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){const o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(rx,ry,rz);return o}
const grp=(...a)=>{const g=new T.Group();a.forEach(o=>o&&g.add(o));return g};
function star3(r=.1,d=.04){return G('st'+r+d,()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,rr=i%2?r*.45:r;const x=Math.cos(a)*rr,y=Math.sin(a)*rr;i?s.lineTo(x,y):s.moveTo(x,y)}s.closePath();const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:d*.3,bevelSize:d*.3,bevelSegments:2});g.center();return g})}
function heart3(r=.1,d=.04){return G('ht'+r+d,()=>{const s=new T.Shape();s.moveTo(0,-r*.9);s.bezierCurveTo(-r*1.4,-r*.1,-r*.9,r,0,r*.35);s.bezierCurveTo(r*.9,r,r*1.4,-r*.1,0,-r*.9);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelThickness:d*.3,bevelSize:d*.3,bevelSegments:2});g.center();return g})}
/* ---------- 색 ---------- */
const hx=c=>{if(!c||c[0]!=='#')return '#888888';return c};
const shade=(c,p)=>{const n=parseInt(hx(c).slice(1),16),r=n>>16,g=n>>8&255,b=n&255,t=p<0?0:255,k=Math.abs(p);return '#'+[r,g,b].map(v=>Math.round(v+(t-v)*k).toString(16).padStart(2,'0')).join('')};
function skinOf(eq){try{return (SKIN[eq.skin]||SKIN.s2)[0]}catch(e){return '#ffe2cf'}}
function hairOf(eq,girl){try{const k=HAIRC[eq.hairc]?eq.hairc:(girl?'c_brown':'c_choco');const h=HAIRC[k];if(k==='c_ombre')return ['#e86aa0','#ffcf8f',1];if(k==='c_galaxy')return ['#4b3aa8','#a98bff',2];return [h[0],h[2],0]}catch(e){return ['#7d4c33','#b9835e',0]}}
function eyeOf(eq,fm){try{let c=EYEC[eq.eyec];if(c&&c[0]!=='#')return 'rainbow';return c||(fm==='sprout'||fm==='kid'?'#7b4a35':'#a0603a')}catch(e){return '#7b4a35'}}
function bodyCol(eq){try{const b=BODY[eq.body]||BODY.green;if(eq.body==='rainbow')return '#b49cff';if(eq.body==='gold')return '#ffc83d';return b[0]}catch(e){return '#8fd46a'}}
/* ---------- 얼굴 그림 (머리 공에 감싸는 그림) ---------- */
const FTC=new Map();
function faceTex(f){const k=JSON.stringify(f);let t=FTC.get(k);if(t)return t;
  const W=1024,H=512,cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
  c.fillStyle=f.skin;c.fillRect(0,0,W,H);
  /* 얼굴 중심: 위상 u=.25, 높이 v */
  const cx=W*.25,ey=H*(f.bean?.47:.555),sp=f.bean?62:74,er=f.bean?19:31;
  const ink='#2a2036';
  const ell=(x,y,rx,ry,col,rot=0)=>{c.beginPath();c.ellipse(x,y,rx,ry,rot,0,PI*2);c.fillStyle=col;c.fill()};
  const arc=(x,y,r,a0,a1,col,w)=>{c.beginPath();c.arc(x,y,r,a0,a1);c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke()};
  const line=(pts,col,w)=>{c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.stroke()};
  const starP=(x,y,r,col)=>{c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,rr=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}c.closePath();c.fillStyle=col;c.fill()};
  const heartP=(x,y,s,col)=>{c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.4,y,x-s*.9,y-s,x,y-s*.3);c.bezierCurveTo(x+s*.9,y-s,x+s*1.4,y,x,y+s*.9);c.fillStyle=col;c.fill()};
  /* 볼터치 */
  const blush=(a)=>{for(const s of [-1,1]){const g=c.createRadialGradient(cx+s*(sp+12),ey+er+14,2,cx+s*(sp+12),ey+er+14,26);g.addColorStop(0,`rgba(255,120,150,${a})`);g.addColorStop(1,'rgba(255,120,150,0)');c.fillStyle=g;c.fillRect(cx+s*(sp+12)-30,ey+er-16,60,60)}};
  blush(f.face==='blush'?.75:.5);
  const EC=f.eye==='rainbow'?null:f.eye;
  const eye=(x,s)=>{const st=f.heye;
    if(st==='smile'||st==='happy'){arc(x,ey+8,er*.9,PI*1.12,PI*1.88,ink,7);return}
    if(st==='wink'&&s>0){arc(x,ey+8,er*.9,PI*1.12,PI*1.88,ink,7);return}
    if(st==='sleepy'||st==='dreamy'&&false){line([[x-er,ey+2],[x+er,ey+2]],ink,7);return}
    if(st==='dot'){ell(x,ey+2,er*.42,er*.55,ink);ell(x-3,ey-4,3.5,3.5,'#fff');return}
    let rx=er*.86,ry=er*1.12;if(st==='sharp'||st==='cool'){ry=er*.82;rx=er*.95}if(st==='gentle'){ry=er*.95}if(st==='cat'){ry=er*1.0;rx=er*.95}if(st==='idol'||st==='shine'||st==='sparkle'||st==='galaxy'||st==='star'){ry=er*1.22;rx=er*.95}
    /* 흰자 없이 큰 눈동자 */
    let g=c.createLinearGradient(0,ey-ry,0,ey+ry);
    if(EC){g.addColorStop(0,shade(EC,-.55));g.addColorStop(.55,EC);g.addColorStop(1,shade(EC,.35))}else{['#ff5c8a','#ffb020','#ffe14d','#2fd08a','#4aa8ff','#9a6bff'].forEach((q,i)=>g.addColorStop(i/5,q))}
    if(st==='galaxy'){g=c.createLinearGradient(0,ey-ry,0,ey+ry);g.addColorStop(0,'#1a1450');g.addColorStop(.6,'#6b4cf0');g.addColorStop(1,'#ff9ee8')}
    ell(x,ey,rx,ry,g);
    if(st!=='galaxy')ell(x,ey+ry*.08,rx*.5,ry*.55,'rgba(25,15,40,.85)');
    if(st==='star'){starP(x,ey+2,rx*.62,'#fff')}else{ell(x-rx*.32,ey-ry*.38,rx*.36,ry*.3,'#fff');ell(x+rx*.35,ey+ry*.42,rx*.14,rx*.14,'#fff')}
    if(st==='galaxy'){starP(x-6,ey-6,6,'#fff');starP(x+7,ey+8,4,'#fff')}
    if(st==='idol'||st==='shine'||st==='sparkle'){starP(x+rx*.25,ey-ry*.2,5,'#fff')}
    /* 위 눈꺼풀 선 */
    c.beginPath();c.ellipse(x,ey+2,rx*1.08,ry*1.02,0,PI*1.08,PI*1.92);c.strokeStyle=ink;c.lineWidth=f.girl?7:6;c.lineCap='round';c.stroke();
    if(st==='sharp'||st==='cool'||st==='cat'){line([[x-s*rx*1.05,ey-ry*.55],[x+s*rx*1.25,ey-ry*.95]],ink,5)}
    if(st==='dreamy'){c.fillStyle=f.skin;c.fillRect(x-rx-4,ey-ry-4,rx*2+8,ry*.85);line([[x-rx*1.05,ey-ry*.2],[x+rx*1.05,ey-ry*.2]],ink,6)}
    if(f.girl||st==='lash'||st==='lashes'){for(const k of [0,1]){const a=PI*(1.08+k*.08),px=x+Math.cos(a)*rx*1.08*(s<0?1:-1)*-1,py=ey+2+Math.sin(a)*ry;line([[x+s*rx*(.95+k*.05),ey-ry*(.35+k*.25)],[x+s*(rx*1.3+k*3),ey-ry*(.55+k*.35)]],ink,4.5)}}
  };
  if(f.heye==='heart'){heartP(cx-sp,ey,er*.95,'#ff4d8d');heartP(cx+sp,ey,er*.95,'#ff4d8d')}else{eye(cx-sp,-1);eye(cx+sp,1)}
  /* 눈썹 */
  const by=ey-er*1.75,bw=er*.95;const brow=f.brow;
  if(brow!=='hide')for(const s of [-1,1]){const x=cx+s*sp;
    if(brow==='straight')line([[x-bw,by],[x+bw,by]],ink,6);
    else if(brow==='up'||brow==='angry'||brow==='sharp'||brow==='thick')line([[x-s*bw,by+ (brow==='up'?-4:8)],[x+s*bw,by-(brow==='up'?2:0)]],ink,brow==='thick'?9:6);
    else if(brow==='thin')arc(x,by+14,bw*1.1,PI*1.25,PI*1.75,ink,3.5);
    else if(brow==='worried')line([[x-s*bw,by-6],[x+s*bw,by+6]],ink,6);
    else if(brow==='round')arc(x,by+10,bw*.8,PI*1.15,PI*1.85,ink,7);
    else arc(x,by+16,bw*1.15,PI*1.25,PI*1.75,ink,6)}
  /* 코 */
  const ny=ey+er*1.35;
  if(f.nose==='line')line([[cx,ny-6],[cx-2,ny+4]],shade(f.skin,-.3),4);else if(f.nose==='shadow'){ell(cx+3,ny,4,8,shade(f.skin,-.12))}else if(f.nose==='sharp')line([[cx+2,ny-10],[cx+5,ny+3],[cx,ny+5]],shade(f.skin,-.3),3.5);else if(!f.bean)ell(cx,ny,3.5,2.6,shade(f.skin,-.25));
  /* 입 */
  const my=ey+er*2.15,m=f.mouth;
  if(m==='open'||m==='grin'||m==='teeth'){c.beginPath();c.moveTo(cx-17,my-2);c.quadraticCurveTo(cx,my+24,cx+17,my-2);c.closePath();c.fillStyle='#7a2840';c.fill();ell(cx,my+9,8,4,'#ff8fa8');if(m!=='open'){c.fillStyle='#fff';c.fillRect(cx-12,my-2,24,6)}}
  else if(m==='cat'){line([[cx-14,my],[cx-7,my+7],[cx,my],[cx+7,my+7],[cx+14,my]],ink,5)}
  else if(m==='tongue'){arc(cx,my-4,13,PI*.15,PI*.85,ink,5);ell(cx+3,my+9,7,8,'#ff7a95')}
  else if(m==='oh'){ell(cx,my+3,8,10,'#7a2840')}
  else if(m==='kiss'||m==='pout'){heartP(cx,my+2,7,'#ff6b8e')}
  else if(m==='lips'){ell(cx,my+3,13,7,'#ff5c7a');ell(cx-3,my+1,5,2,'rgba(255,255,255,.7)')}
  else if(m==='smirk')line([[cx-12,my+3],[cx+6,my+3],[cx+14,my-3]],ink,5);
  else if(m==='fang'){arc(cx,my-4,13,PI*.15,PI*.85,ink,5);c.beginPath();c.moveTo(cx+4,my+7);c.lineTo(cx+8,my+15);c.lineTo(cx+11,my+6);c.fillStyle='#fff';c.fill()}
  else if(m==='cool')line([[cx-11,my+4],[cx+11,my+4]],ink,5);
  else if(m==='soft')arc(cx,my-6,11,PI*.25,PI*.75,ink,5);
  else arc(cx,my-6,14,PI*.18,PI*.82,ink,6);
  /* 얼굴 꾸미기 */
  if(f.face==='sparkles'){starP(cx-sp-34,ey-24,10,'#ffd23f');starP(cx+sp+36,ey+30,8,'#fff3a0')}
  if(f.face==='freckles'){for(const s of [-1,1])for(let i=0;i<4;i++)ell(cx+s*(sp+(i%2)*10+2),ey+er+8+(i>>1)*9,2.6,2.6,'#b97650')}
  if(f.face==='heartcheek'){heartP(cx+sp+18,ey+er+14,10,'#ff4d8d')}
  if(f.face==='band'){c.save();c.translate(cx-sp-14,ey+er+12);c.rotate(-.4);c.fillStyle='#f3c99a';c.fillRect(-22,-8,44,16);c.fillStyle='#e8b37e';c.fillRect(-7,-8,14,16);c.restore()}
  if(f.face==='stache'){c.beginPath();c.moveTo(cx,my-8);c.bezierCurveTo(cx-20,my-18,cx-34,my,cx-24,my+2);c.bezierCurveTo(cx-14,my-2,cx-6,my-2,cx,my-6);c.bezierCurveTo(cx+6,my-2,cx+14,my-2,cx+24,my+2);c.bezierCurveTo(cx+34,my,cx+20,my-18,cx,my-8);c.fillStyle='#4a3428';c.fill()}
  t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;FTC.set(k,t);return t}
/* ---------- 무늬 그림 ---------- */
const PTC=new Map();
function patTex(kind,a,b){const k=kind+a+b;let t=PTC.get(k);if(t)return t;const cv=document.createElement('canvas');cv.width=cv.height=256;const c=cv.getContext('2d');c.fillStyle=a;c.fillRect(0,0,256,256);c.fillStyle=b;
  if(kind==='stripe')for(let x=0;x<256;x+=32)c.fillRect(x,0,14,256);
  if(kind==='hstripe')for(let y=0;y<256;y+=40)c.fillRect(0,y,256,16);
  if(kind==='dots')for(let y=16;y<256;y+=42)for(let x=(y/42%2)*21+12;x<256;x+=42){c.beginPath();c.arc(x,y,8,0,PI*2);c.fill()}
  if(kind==='stars')for(let y=20;y<256;y+=56)for(let x=(y/56%2)*28+18;x<256;x+=56){c.beginPath();for(let i=0;i<10;i++){const q=-PI/2+i*PI/5,r=i%2?5:11;c.lineTo(x+Math.cos(q)*r,y+Math.sin(q)*r)}c.fill()}
  if(kind==='check')for(let y=0;y<256;y+=32)for(let x=((y/32)%2)*32;x<256;x+=64){c.globalAlpha=.6;c.fillRect(x,y,32,32);c.globalAlpha=1}
  if(kind==='hearts')for(let y=22;y<256;y+=52)for(let x=(y/52%2)*26+16;x<256;x+=52){c.beginPath();c.moveTo(x,y+8);c.bezierCurveTo(x-13,y,x-8,y-9,x,y-3);c.bezierCurveTo(x+8,y-9,x+13,y,x,y+8);c.fill()}
  if(kind==='denim'){for(let i=0;i<900;i++){c.fillStyle=i%2?'rgba(255,255,255,.07)':'rgba(0,0,0,.08)';c.fillRect(Math.random()*256,Math.random()*256,2,6)}}
  if(kind==='glitter'){for(let i=0;i<500;i++){c.fillStyle=`rgba(255,255,255,${Math.random()*.7})`;c.fillRect(Math.random()*256,Math.random()*256,2.5,2.5)}}
  if(kind==='spots'){for(let i=0;i<14;i++){c.beginPath();c.arc(Math.random()*256,Math.random()*256,10+Math.random()*12,0,PI*2);c.fill()}}
  t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);PTC.set(k,t);return t}
const pat=(kind,a,b,o={})=>M(a,Object.assign({tex:patTex(kind,a,b),color:'#ffffff'},o));
/* ---------- 몸 비율 ---------- */
const FP={bean:{hr:.7},sprout:{hr:.6,th:.42,lh:.24,sw:.25},kid:{hr:.58,th:.46,lh:.3,sw:.26},teen:{hr:.55,th:.52,lh:.42,sw:.27},star:{hr:.55,th:.54,lh:.46,sw:.27}};
/* ---------- 옷 ---------- */
/* 각 옷: {top, sleeve(0 민소매 · 1 반팔 · 2 긴팔), bottom:'pants'|'shorts'|'skirt'|'long'|'gown'|'none', bot, len, extra(fn)} */
const OUT={
 _girl:{top:'#ffd9e8',sl:1,bottom:'skirt',bot:'#7aa7e8',len:.2},
 _boy:{top:'#cfe2ff',sl:1,bottom:'shorts',bot:'#5a7fc0'},
 dress:{top:'#ff8fc2',sl:1,bottom:'skirt',bot:'#ff8fc2',len:.26,flare:1.2,x:'collarW'},
 tee:{top:'#ffd23f',sl:1,bottom:'shorts',bot:'#2b3a67',x:'starChest'},
 skirt:{top:'#fff3a8',sl:1,bottom:'skirt',bot:'#ff7fa8',len:.2,pat:['dots','#ff7fa8','#ffd1e0']},
 overalls:{top:'#ff6b6b',sl:1,bottom:'pants',bot:'#4a78c8',x:'bib'},
 tutu:{top:'#ffc2dc',sl:0,bottom:'tutu',bot:'#ffd6ea'},
 soccer:{top:'#2f9bff',sl:1,bottom:'shorts',bot:'#ffffff',x:'num'},
 leotard:{top:'#b05cff',sl:2,bottom:'none',bot:'#b05cff',legs:'#b05cff',glit:1},
 hoodie:{top:'#9b8cff',sl:2,bottom:'pants',bot:'#3a3f5c',x:'hood'},
 suit:{top:'#2b3a67',sl:2,bottom:'pants',bot:'#2b3a67',x:'tie'},
 hanbokg:{top:'#ffe066',sl:2,bottom:'long',bot:'#ff5c8a',len:.5,flare:1.5,x:'goreum',slc:'rainbow'},
 taekwondo:{top:'#ffffff',sl:2,bottom:'pants',bot:'#ffffff',x:'belt'},
 hanbokb:{top:'#7fc8ff',sl:2,bottom:'pants',bot:'#3a5fa8',x:'goreum',baggy:1},
 princess:{top:'#c9a7ff',sl:1,bottom:'gown',bot:'#c9a7ff',x:'gems',glit:1},
 astronaut:{top:'#f3f5fa',sl:2,bottom:'pants',bot:'#f3f5fa',x:'astro',baggy:1},
 idol:{top:'#ff4d8d',sl:2,bottom:'skirt',bot:'#2b2340',len:.18,x:'idolJ',glit:1},
 school:{top:'#2b3a67',sl:2,bottom:'skirt',bot:'#2b3a67',len:.2,x:'sailor',pat:['check','#3a4a7a','#55679a'],boyBottom:'pants'},
 street:{top:'#ff9f1c',sl:2,bottom:'pants',bot:'#5c6b5a',x:'hood',baggy:1},
 magic:{top:'#ff8fd0',sl:1,bottom:'skirt',bot:'#ffffff',len:.24,flare:1.3,x:'magic'},
 knight:{top:'#c9d1de',sl:2,bottom:'pants',bot:'#4a5570',x:'armor',metal:1},
 gown:{top:'#2c2a6e',sl:0,bottom:'gown',bot:'#2c2a6e',pat:['stars','#2c2a6e','#ffe27a'],x:'gems'},
 tux:{top:'#ffffff',sl:2,bottom:'pants',bot:'#ffffff',x:'tie',tie:'#2b2340'},
 hero:{top:'#e63946',sl:2,bottom:'pants',bot:'#1d3fa8',x:'cape'},
 kpop:{top:'#1d1640',sl:2,bottom:'pants',bot:'#1d1640',x:'idolJ',glit:1,chain:1},
 /* 새 옷 */
 dino:{top:'#7ad98f',sl:2,bottom:'pants',bot:'#7ad98f',x:'dino',onesie:1},
 duckrain:{top:'#ffd23f',sl:2,bottom:'pants',bot:'#ffd23f',x:'rain',onesie:1},
 racer:{top:'#ff3b3b',sl:2,bottom:'pants',bot:'#ff3b3b',x:'racer'},
 chef:{top:'#ffffff',sl:2,bottom:'pants',bot:'#3a3f5c',x:'apron'},
 pajama:{top:'#bfe3ff',sl:2,bottom:'pants',bot:'#bfe3ff',pat:['stars','#bfe3ff','#fff6b0'],x:'none'},
 denim:{top:'#5b86c8',sl:2,bottom:'pants',bot:'#2b3a67',pat:['denim','#5b86c8','#000'],x:'tee'},
 cheer:{top:'#ff4d6d',sl:0,bottom:'skirt',bot:'#ffffff',len:.17,x:'cheer'},
 pilot:{top:'#7a5236',sl:2,bottom:'pants',bot:'#4a5570',x:'fur'},
 gothic:{top:'#2a2036',sl:1,bottom:'skirt',bot:'#2a2036',len:.27,flare:1.35,x:'frill'},
 track:{top:'#2fbf71',sl:2,bottom:'pants',bot:'#2fbf71',x:'stripes'}};
/* ---------- 신발 ---------- */
const SHOE={sneakers:['#ff4d4d','#fff'],maryjane:['#2a2036','#2a2036'],boots:['#ffd23f','#e0a92a'],ballet:['#ffb3cc','#ffb3cc'],cleats:['#2b2340','#fff'],slippers:['#ffd6ea','#fff'],glitter:['#c9a7ff','#fff'],robot:['#b8c2d6','#6b7894'],_g:['#ff7fa8','#fff'],_b:['#3f6fd8','#fff']};
/* ---------- 머리카락 ---------- */
function hairMesh(id,hr,col,girl,hasHat){const [c0,c1,sp]=col;const mat=sp?M(c0,{roughness:.35,emissive:new T.Color(sp===2?'#2a1a80':'#000000'),emissiveIntensity:.25}):M(c0,{roughness:.42});
  const hl=M(c1,{roughness:.42});const g=new T.Group();
  const R=hr*1.07;
  const shell=(thL=1.95,gap=.95,sy=1)=>mesh(G('hs'+R+thL+gap,()=>new T.SphereGeometry(R,40,26,PI/2+gap,PI*2-gap*2,0,thL)),mat,0,0,0,1,sy,1);
  const top=(thL=.95,gap=.95)=>mesh(G('ht'+R+thL+gap,()=>new T.SphereGeometry(R*1.012,40,16,PI/2-gap,gap*2,0,thL)),mat);
  const lock=(x,y,z,sx,sy,sz,rz=0,rx=0,m=mat)=>mesh(sph(R*.32,20,14),m,x*R,y*R,z*R,sx,sy,sz,rx,0,rz);
  /* 앞머리: 이마를 따라 눕는 납작한 머리 다발 */
  const strand=(az,el,len=1,w=1,sway=0,m=mat)=>{const o=new T.Mesh(sph(R*.3,24,16),m);o.rotation.order='YXZ';o.rotation.set(-el-.18,az,sway);
    const ce=Math.cos(el);o.position.set(Math.sin(az)*ce*R*.97,Math.sin(el)*R*.97,Math.cos(az)*ce*R*.97);o.scale.set(.95*w,1.55*len,.34);return o};
  const fringe=(n=5,y=.36,len=1)=>{const el=Math.asin(Math.min(.9,y));for(let i=0;i<n;i++){const t=n>1?(i/(n-1))*2-1:0;g.add(strand(t*.92,el+.02-Math.abs(t)*.06,len*(1-Math.abs(t)*.15),1.05,-t*.3))}};
  const tail=(x,y,z,len,r=.2,rz=0,rx=0)=>{const m=mesh(cap(R*r,R*len),mat,x*R,y*R,z*R,1,1,1,rx,0,rz);return m};
  const tie=(x,y,z,c='#ff4d8d')=>mesh(tor(R*.13,R*.05),gloss(c),x*R,y*R,z*R,1,1,1,PI/2,0,0);
  const bun=(x,y,z,r=.36)=>mesh(sph(R*r,24,16),mat,x*R,y*R,z*R);
  switch(id){
   case 'h_short':default:g.add(shell(1.75,.9),top(.95,.9));fringe(5,.42,.9);break;
   case 'h_spiky':g.add(shell(1.75,.9),top(.9,.9));for(let i=0;i<9;i++){const a=i/9*PI*2,e=.45+(i%2)*.2;g.add(mesh(cone(R*.2,R*.6,10),mat,Math.sin(a)*R*.62,R*(.72+e*.2),Math.cos(a)*R*.62-R*.1,1,1,1,Math.cos(a)*.9,0,-Math.sin(a)*.9))}fringe(4,.42,.85);break;
   case 'h_bowl':g.add(shell(1.95,.88),top(1.15,.88));for(let i=0;i<7;i++){const t=i/6*2-1;g.add(lock(Math.sin(t*.9)*.9,.25,Math.cos(t*.9)*.9,.75,.7,.45,0,.1))}break;
   case 'h_side':g.add(shell(1.8,.9),top(.85,.9));g.add(strand(.25,.5,1.1,1.6,-1.0),strand(-.3,.48,.95,1.1,-.6),strand(-.8,.35,.9,1,.1),strand(.8,.35,.9,1,-.1));break;
   case 'h_messy':g.add(shell(1.8,.9),top(.9,.9));for(let i=0;i<10;i++){const a=i*2.4;g.add(lock(Math.sin(a)*.7,.75+(i%3)*.08,Math.cos(a)*.6-.05,.8,.8,.8))}fringe(5,.42,.9);break;
   case 'h_swept':g.add(shell(1.75,.9),top(.95,.9));g.add(mesh(sph(R*.42,24,16),mat,0,R*.82,R*.5,1.35,.55,.8,-.6,0,0),strand(-.75,.35,.8,1,.15),strand(.75,.35,.8,1,-.15));break;
   case 'h_wolf':g.add(shell(2.25,.95),top(.95,.95));for(let i=0;i<5;i++){const t=i/4*2-1;g.add(mesh(cone(R*.18,R*.5,10),mat,t*R*.55,-R*.62,-R*.55,1,1,1,PI-.3,0,t*.3))}fringe(5,.4,1.05);break;
   case 'h_idolb':g.add(shell(2.0,.95),top(.9,.95));g.add(strand(-.42,.42,1.15,1.1,.45),strand(.42,.42,1.15,1.1,-.45),strand(-.85,.3,1,1,.2),strand(.85,.3,1,1,-.2));break;
   case 'h_bob':g.add(shell(2.35,.92),top(1.05,.92));g.add(mesh(sph(R*.42,20,14),mat,-R*.82,-R*.32,R*.18,.7,1.3,.9),mesh(sph(R*.42,20,14),mat,R*.82,-R*.32,R*.18,.7,1.3,.9));fringe(6,.32,1);break;
   case 'h_twin':g.add(shell(2.05,.92),top(1,.92));fringe(6,.35,1);for(const s of [-1,1]){g.add(tail(s*1.05,-.45,-.15,1.1,.24,s*.25),tie(s*1.0,.15,-.12));g.add(bun(s*1.12,-1.2,-.12,.26))}break;
   case 'h_pony':g.add(shell(2.05,.92),top(1,.92));fringe(5,.36,1);g.add(tail(0,-.35,-1.12,1.2,.26,0,-.35),tie(0,.42,-.95),bun(0,-1.2,-1.32,.28));break;
   case 'h_long':g.add(shell(2.3,.92),top(1,.92));fringe(6,.34,1);g.add(mesh(cap(R*.75,R*1.2),mat,0,-R*.8,-R*.32,1.1,1,.55));for(const s of [-1,1])g.add(tail(s*.86,-.55,.25,.9,.2,s*.05));break;
   case 'h_bun':g.add(shell(2.05,.92),top(1,.92));fringe(5,.36,1);g.add(bun(-.6,.88,-.15),bun(.6,.88,-.15));break;
   case 'h_wavy':g.add(shell(2.3,.92),top(1,.92));fringe(6,.34,1);for(let i=0;i<6;i++){g.add(mesh(sph(R*.36,20,14),mat,(i%2?.35:-.35)*R,-R*(.55+i*.22),-R*(.48-i*.02),1.2,1,.8));g.add(mesh(sph(R*.32,20,14),mat,(i%2?-.55:.55)*R,-R*(.6+i*.2),-R*.25,1,1,.8))}break;
   case 'h_hime':g.add(shell(2.35,.92),top(1.12,.92));for(let i=0;i<7;i++){const t=i/6*2-1;g.add(lock(Math.sin(t*.85)*.9,.2,Math.cos(t*.85)*.9,.7,.65,.42))}g.add(mesh(cap(R*.7,R*1.35),mat,0,-R*.9,-R*.35,1.15,1,.55));for(const s of [-1,1])g.add(mesh(cap(R*.16,R*.55),mat,s*R*.9,-R*.45,R*.35,1,1,.7));break;
   case 'h_idolg':g.add(shell(2.3,.92),top(1,.92));g.add(strand(-.45,.4,1.2,1.15,.45),strand(.45,.4,1.2,1.15,-.45),strand(-.85,.3,1.05,1,.2),strand(.85,.3,1.05,1,-.2));g.add(mesh(cap(R*.8,R*1.3),mat,0,-R*.85,-R*.32,1.15,1,.6));for(let i=0;i<5;i++)g.add(mesh(sph(R*.3,18,12),hl,(i-2)*R*.3,-R*(1.75+(i%2)*.1),-R*.25,1,1,.7));break;
   /* 새 머리 */
   case 'h_drill':g.add(shell(2.05,.92),top(1,.92));fringe(6,.35,1);for(const s of [-1,1]){for(let i=0;i<5;i++){g.add(mesh(tor(R*(.28-i*.04),R*(.12-i*.012)),mat,s*R*1.05,-R*(.15+i*.28),-R*.05,1,1,1,PI/2+(i%2?.3:-.3),0,0))}g.add(mesh(cone(R*.1,R*.3,10),mat,s*R*1.05,-R*1.55,-R*.05,1,1,1,PI,0,0));g.add(mesh(sph(R*.18),gloss('#2a2036'),s*R*.95,R*.55,-R*.1))}break;
   case 'h_afro':for(let i=0;i<26;i++){const a=i*2.399,y=1-(i/25)*1.5,r=Math.sqrt(1-y*y);if(Math.sin(a)*r>.55&&y<.35&&y>-.6)continue;g.add(mesh(sph(R*.45,18,12),mat,Math.cos(a)*r*R*1.05,y*R*1.0+R*.15,Math.sin(a)*r*R*.95-R*.08))}break;
   case 'h_braid':g.add(shell(2.05,.92),top(1,.92));fringe(5,.36,1);for(let i=0;i<6;i++)g.add(mesh(sph(R*(.25-i*.015),18,12),mat,R*(.75+(i%2)*.08),-R*(.35+i*.3),R*.25-(i*.02)*R,1,1.15,1));g.add(tie(.8,-2.15,.12,'#ffd23f'));break;
   case 'h_sidetail':g.add(shell(2.05,.92),top(1,.92));fringe(5,.36,1);g.add(tail(1.1,-.2,-.25,1.2,.28,.45),tie(1.02,.45,-.2,'#7ee6c8'));break;
   case 'h_highpony':g.add(shell(2.0,.92),top(1,.92));fringe(5,.38,.95);g.add(mesh(sph(R*.3),mat,0,R*.95,-R*.6),tie(0,.98,-.6,'#ffd23f'));g.add(tail(0,.25,-1.25,1.3,.27,0,-.25));break;
   case 'h_pixie':g.add(shell(1.75,.88),top(.95,.88));g.add(strand(.1,.5,1.0,2.0,-1.1),strand(-.6,.4,.85,1.1,-.3),strand(.75,.38,.8,1,-.2));break;
   case 'h_mohawk':g.add(shell(1.6,.95),top(.55,.95));for(let i=0;i<6;i++){const a=.55-i*.32;g.add(mesh(cone(R*.26,R*.75,12),mat,0,Math.cos(a)*R*1.02,Math.sin(a)*R*1.02,1,1,.45,a,0,0))}break;
   case 'h_curly':g.add(shell(2.1,.92));for(let i=0;i<30;i++){const a=i*2.399,y=1-(i/29)*1.6,r=Math.sqrt(Math.max(0,1-y*y));if(Math.sin(a)*r>.5&&y<.42&&y>-.75)continue;g.add(mesh(sph(R*.3,16,10),mat,Math.cos(a)*r*R*1.05,y*R*1.05,Math.sin(a)*r*R*1.02))}break;
  }
  if(hasHat){g.children.forEach(m=>{if(m.position.y>R*.55)m.visible=false})}
  return g}
/* ---------- 모자 ---------- */
function hatMesh(id,hr,eq){const g=new T.Group(),R=hr;
  switch(id){
   case 'ribbon':{const m=gloss('#ff4d8d');g.add(mesh(cone(R*.22,R*.4,16),m,R*.5,R*.88,R*.15,1,1,.5,0,0,PI/2+.3),mesh(cone(R*.22,R*.4,16),m,R*.95,R*1.03,R*.15,1,1,.5,0,0,-PI/2+.3),mesh(sph(R*.11),gloss('#e0306f'),R*.72,R*.96,R*.18));break}
   case 'cap':{const m=M('#2f9bff',{roughness:.5});g.add(mesh(G('cap',()=>new T.SphereGeometry(R*1.1,32,16,0,PI*2,0,PI*.5)),m,0,R*.18,0),mesh(cyl(R*.62,R*.62,R*.05,24),M('#1c7ad6'),0,R*.2,R*.75,1.2,1,1,.15,0,0),mesh(sph(R*.08),M('#1c7ad6'),0,R*1.28,0));break}
   case 'flower':{const p=gloss('#ff9ec4');for(let i=0;i<5;i++){const a=i/5*PI*2;g.add(mesh(sph(R*.1),p,R*.78+Math.cos(a)*R*.12,R*.82+Math.sin(a)*R*.12,R*.48))}g.add(mesh(sph(R*.08),gloss('#ffd23f'),R*.78,R*.82,R*.55));break}
   case 'party':{const tx=patTex('hstripe','#9a6bff','#ffd23f');const m=M('#fff',{tex:tx,roughness:.5});g.add(mesh(cone(R*.42,R*1.0,24),m,R*.1,R*1.35,0,1,1,1,0,0,-.2),mesh(sph(R*.13),gloss('#ff4d8d'),R*.2,R*1.85,0));break}
   case 'cat':{const m=M(eq._hair||'#7d4c33');for(const s of [-1,1]){g.add(mesh(cone(R*.3,R*.55,4),m,s*R*.62,R*1.02,-R*.05,1,1,.55,0,PI/4,s*-.4));g.add(mesh(cone(R*.18,R*.35,4),M('#ffb3cc'),s*R*.62,R*.98,R*.02,1,1,.4,0,PI/4,s*-.4))}break}
   case 'crown':{const m=metal('#ffc83d');g.add(mesh(cyl(R*.5,R*.45,R*.25,24,true),M('#ffc83d',{roughness:.25,metalness:.9,side:T.DoubleSide}),0,R*1.12,0));for(let i=0;i<6;i++){const a=i/6*PI*2;g.add(mesh(cone(R*.1,R*.25,8),m,Math.sin(a)*R*.48,R*1.35,Math.cos(a)*R*.48))}g.add(mesh(sph(R*.08),gloss('#ff4d8d'),0,R*1.12,R*.5),mesh(sph(R*.06),gloss('#2f9bff'),R*.35,R*1.12,R*.35),mesh(sph(R*.06),gloss('#14b789'),-R*.35,R*1.12,R*.35));break}
   case 'beanie':{const m=pat('stripe','#e63946','#ff6b78');g.add(mesh(G('bn',()=>new T.SphereGeometry(R*1.12,32,16,0,PI*2,0,PI*.52)),m,0,R*.12,0),mesh(tor(R*1.08,R*.12),M('#b5172a'),0,R*.12,0,1,1,1,PI/2,0,0),mesh(sph(R*.2),M('#ffffff',{roughness:.9}),0,R*1.3,0));break}
   case 'tiara':{const m=metal('#e8ecf5');g.add(mesh(tor(R*.62,R*.04,PI),m,0,R*.92,R*.15,1,1,1,-.3,0,0));for(let i=-2;i<=2;i++)g.add(mesh(cone(R*.06,R*(i?0.18:.3),6),m,i*R*.22,R*(1.08+(i?0:.06)),R*.35,1,1,1));g.add(mesh(sph(R*.07),gloss('#ff4d8d'),0,R*1.08,R*.4));break}
   case 'bunny':{for(const s of [-1,1]){g.add(mesh(cap(R*.16,R*.75),M('#ffffff'),s*R*.32,R*1.45,-R*.05,1,1,.6,0,0,s*.15));g.add(mesh(cap(R*.09,R*.55),M('#ffc2d8'),s*R*.32,R*1.45,R*.03,1,1,.4,0,0,s*.15))}break}
   case 'phones':{g.add(mesh(tor(R*1.12,R*.07,PI),M('#3b3550',{roughness:.4}),0,R*.05,0));for(const s of [-1,1])g.add(mesh(cyl(R*.26,R*.26,R*.18,24),gloss('#ff4d8d'),s*R*1.12,R*.05,0,1,1,1,0,0,PI/2));break}
   case 'wizard':{const m=pat('stars','#5b3fd1','#ffd23f');g.add(mesh(cone(R*.75,R*1.5,24),m,0,R*1.55,-R*.05,1,1,1,-.12,0,.15),mesh(cyl(R*1.3,R*1.3,R*.06,32),M('#4a30b8'),0,R*.8,0));break}
   case 'helmet':{g.add(mesh(sph(R*1.42,32,24),new T.MeshPhysicalMaterial({color:'#bfe9ff',transparent:true,opacity:.28,roughness:.05,metalness:0,transmission:0}),0,0,0),mesh(tor(R*1.0,R*.12),metal('#dfe6ef'),0,-R*.9,0,1,1,1,PI/2,0,0));break}
   case 'flowercrown':{const cs=['#ff9ec4','#ffd23f','#b59cff','#7ee6c8'];for(let i=0;i<9;i++){const a=-PI*.55+i/8*PI*1.1;g.add(mesh(sph(R*.12,14,10),gloss(cs[i%4]),Math.sin(a)*R*.95,R*.78,Math.cos(a)*R*.55))}break}
   case 'spiky':{const m=M('#3b2a22');for(let i=0;i<5;i++)g.add(mesh(cone(R*.16,R*.45,8),m,(i-2)*R*.2,R*1.05,0,1,1,1,0,0,(i-2)*-.25));break}
   case 'pigtails':{const m=M('#4a3428');for(const s of [-1,1])g.add(mesh(sph(R*.3),m,s*R*.95,R*.6,0),mesh(sph(R*.08),gloss('#ff4d8d'),s*R*.78,R*.82,R*.1));break}
   /* 새 모자 */
   case 'tophat':{const m=M('#1d1640',{roughness:.35});g.add(mesh(cyl(R*.55,R*.55,R*.75,28),m,0,R*1.35,0,1,1,1,-.1,0,0),mesh(cyl(R*.95,R*.95,R*.05,32),m,0,R*.98,0,1,1,1,-.1,0,0),mesh(cyl(R*.56,R*.56,R*.14,28),M('#e63946'),0,R*1.08,0,1,1,1,-.1,0,0));break}
   case 'beret':{g.add(mesh(sph(R*.95,28,16),M('#e63946',{roughness:.8}),R*.1,R*.92,0,1,.32,1,0,0,-.18),mesh(sph(R*.08),M('#b5172a'),R*.12,R*1.25,0));break}
   case 'bucket':{const m=pat('check','#f5d49a','#c9973f',{roughness:.8});g.add(mesh(cyl(R*.8,R*1.0,R*.5,28),m,0,R*1.05,0),mesh(cyl(R*1.35,R*1.35,R*.05,32),m,0,R*.8,0),mesh(sph(R*.8,24,12),m,0,R*1.28,0,1,.25,1));break}
   case 'chefhat':{const m=M('#ffffff',{roughness:.85});g.add(mesh(cyl(R*.68,R*.68,R*.45,28),m,0,R*1.15,0));for(let i=0;i<5;i++){const a=i/5*PI*2;g.add(mesh(sph(R*.38),m,Math.sin(a)*R*.4,R*1.55,Math.cos(a)*R*.3))}break}
  }
  return g}
/* ---------- 안경 ---------- */
function glassMesh(id,R,fy){const g=new T.Group(),y=fy;const az=.44,rr=R*1.1,ex=Math.sin(az)*rr,z=Math.cos(az)*rr+R*.06;
  const L=(geo,m,s,ry=0)=>{const o=mesh(geo,m,s*ex,y,z);o.rotation.y=s*az+ry;return o};
  const fr=(c)=>{for(const s of [-1,1])g.add(L(tor(R*.24,R*.035),gloss(c),s));g.add(mesh(cyl(R*.025,R*.025,R*.3,8),gloss(c),0,y+R*.04,R*1.12,1,1,1,0,0,PI/2))};
  if(id==='round')fr('#3b3550');
  if(id==='sun'){for(const s of [-1,1]){const o=L(cyl(R*.27,R*.27,R*.04,24),M('#1d1640',{roughness:.12}),s);o.rotation.x=PI/2;o.rotation.order='YXZ';o.rotation.set(PI/2,s*az,0);g.add(o)}g.add(mesh(box(R*.36,R*.05,R*.05),M('#1d1640'),0,y+R*.08,R*1.1))}
  if(id==='heartg'){for(const s of [-1,1])g.add(L(heart3(R*.26,R*.04),M('#ff4d8d',{roughness:.25,transparent:true,opacity:.88}),s));g.add(mesh(box(R*.3,R*.04,R*.04),gloss('#ff4d8d'),0,y+R*.06,R*1.1))}
  if(id==='goggles'){g.add(mesh(tor(R*1.06,R*.07),M('#2f9bff'),0,y+R*.05,0,1.04,1,1,PI/2,0,0));for(const s of [-1,1]){const o=mesh(cyl(R*.28,R*.28,R*.14,24),M('#7fd6ff',{roughness:.08,metalness:.2,transparent:true,opacity:.75}),s*ex,y,z);o.rotation.order='YXZ';o.rotation.set(PI/2,s*az,0);g.add(o)}}
  if(id==='starg'){for(const s of [-1,1])g.add(L(star3(R*.32,R*.04),M('#ffd23f',{roughness:.25,transparent:true,opacity:.9}),s));g.add(mesh(box(R*.3,R*.04,R*.04),gloss('#ffd23f'),0,y+R*.06,R*1.1))}
  return g}
/* ---------- 손에 든 것 ---------- */
function handMesh(id,s){const g=new T.Group();
  switch(id){
   case 'balloon':g.add(mesh(sph(s*.32,24,18),gloss('#ff5c7a'),0,s*1.4,0,1,1.15,1),mesh(cyl(s*.006,s*.006,s*1.1,4),M('#777'),0,s*.62,0));break;
   case 'lolli':{const cv=document.createElement('canvas');cv.width=cv.height=128;const c=cv.getContext('2d');c.fillStyle='#ff8fc2';c.fillRect(0,0,128,128);c.strokeStyle='#fff';c.lineWidth=10;c.beginPath();for(let a=0;a<18;a+=.2){const r=a*3.4;c.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}c.stroke();const tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;
     g.add(mesh(cyl(s*.03,s*.03,s*.6,8),M('#ffffff'),0,s*.3,0),mesh(cyl(s*.22,s*.22,s*.06,32),new T.MeshStandardMaterial({map:tx,roughness:.3}),0,s*.68,0,1,1,1,PI/2,0,0));break}
   case 'wand':g.add(mesh(cyl(s*.03,s*.03,s*.65,8),gloss('#6c4cf5'),0,s*.3,0),mesh(star3(s*.18,s*.05),M('#ffd23f',{roughness:.2,emissive:new T.Color('#ffb000'),emissiveIntensity:.3}),0,s*.7,0));break;
   case 'ball':{const tx=patTex('spots','#ffffff','#2a2340');g.add(mesh(sph(s*.22),M('#fff',{tex:tx,roughness:.4}),0,s*.12,s*.05));break}
   case 'mic':g.add(mesh(cyl(s*.05,s*.04,s*.4,12),M('#555',{roughness:.3}),0,s*.2,0),mesh(sph(s*.1),metal('#9aa0aa'),0,s*.45,0));break;
   case 'teddy':{const m=M('#c98d5f',{roughness:.85});g.add(mesh(sph(s*.16),m,0,s*.15,0,1,1.1,1),mesh(sph(s*.13),m,0,s*.42,0),mesh(sph(s*.05),m,-s*.1,s*.52,0),mesh(sph(s*.05),m,s*.1,s*.52,0),mesh(sph(s*.045),M('#f1d3b5'),0,s*.39,s*.11));break}
   case 'trophy':{const m=metal('#ffc83d');g.add(mesh(cyl(s*.17,s*.06,s*.26,20),m,0,s*.42,0),mesh(cyl(s*.04,s*.04,s*.14,8),m,0,s*.24,0),mesh(box(s*.22,s*.06,s*.14),M('#a86f00'),0,s*.15,0));break}
  }
  return g}
/* ---------- 캐릭터 만들기 ---------- */
function buildChar(eq,gender,fm,opt={}){const girl=gender!=='boy';const g=new T.Group();
  if(fm==='bean')return buildBean(eq,girl);
  const P=FP[fm]||FP.kid,hr=P.hr,lh=P.lh,th=P.th,sw=P.sw;
  const sk=skinOf(eq),skM=M(sk,{roughness:.6});
  const outId=eq.outfit&&OUT[eq.outfit]?eq.outfit:(fm==='sprout'?'_onesie':girl?'_girl':'_boy');
  const O=outId==='_onesie'?{top:bodyCol(eq),sl:2,bottom:'pants',bot:bodyCol(eq),onesie:1,x:'sprout'}:OUT[outId];
  const topM=O.pat?pat(O.pat[0],O.pat[1],O.pat[2]):O.metal?metal(O.top):O.glit?pat('glitter',O.top,'#fff',{roughness:.35,metalness:.25}):M(O.top,{roughness:.6});
  const botM=O.pat&&O.bottom!=='pants'?topM:O.metal?metal(O.bot):M(O.bot,{roughness:.6});
  let bottom=O.bottom;if(!girl&&O.boyBottom)bottom=O.boyBottom;
  const hipY=lh+.04,torY=lh+th/2+.02,shY=lh+th-.04,headY=lh+th+hr*.88;
  /* 다리 */
  const legM=O.legs?M(O.legs):(bottom==='pants'||bottom==='long'||bottom==='gown')?botM:skM;
  for(const s of [-1,1]){g.add(mesh(cap(.085*(O.baggy?1.3:1),Math.max(.04,lh-.12)),legM,s*.1,lh/2+.04,0));
    if(bottom==='shorts')g.add(mesh(cap(.115,Math.max(.03,lh*.25)),botM,s*.1,lh-.02,0))}
  /* 신발 */
  const sh=SHOE[eq.shoes]||SHOE[girl?'_g':'_b'];const shM=eq.shoes==='glitter'?pat('glitter',sh[0],'#fff',{roughness:.3,metalness:.4}):eq.shoes==='robot'?metal(sh[0]):gloss(sh[0]);
  for(const s of [-1,1]){g.add(mesh(sph(.12,20,14),shM,s*.11,.065,.04,.95,.62,1.35));g.add(mesh(cyl(.105,.11,.03,20),M(sh[1]),s*.11,.018,.04,1,1,1.35));
    if(eq.shoes==='boots')g.add(mesh(cyl(.1,.1,.18,18),shM,s*.11,.15,0));if(eq.shoes==='slippers')g.add(mesh(sph(.07,12,10),M('#ffffff',{roughness:.95}),s*.11,.1,.13))}
  /* 몸통 */
  g.add(mesh(cap(sw*.86,Math.max(.05,th-sw*1.4)),topM,0,torY,0,1.12,1,.82));
  if(O.onesie||O.x==='sprout'){}
  /* 치마류 */
  const flare=O.flare||1;
  if(bottom==='skirt'){const L=(O.len||.2);g.add(mesh(cyl(sw*.95,sw*(1.35+.4*flare),L,32,true),M(O.bot,Object.assign({side:T.DoubleSide,roughness:.6},O.pat?{tex:patTex(O.pat[0],O.pat[1],O.pat[2]),color:'#fff'}:{})),0,hipY+.12-L/2+.06,0,1,1,.85))}
  if(bottom==='long'){const L=O.len||.5;g.add(mesh(cyl(sw*.95,sw*1.9*flare,Math.min(L,hipY+.05),32,true),M(O.bot,{side:T.DoubleSide,roughness:.55}),0,hipY+.12-Math.min(L,hipY+.05)/2,0,1,1,.85))}
  if(bottom==='gown'){const L=hipY+.12;g.add(mesh(cyl(sw*.95,sw*2.1,L,36,true),O.pat?M('#fff',{tex:patTex(O.pat[0],O.pat[1],O.pat[2]),side:T.DoubleSide,roughness:.5}):pat('glitter',O.bot,'#fff',{side:T.DoubleSide,roughness:.4,metalness:.15}),0,L/2,0,1,1,.85));g.add(mesh(tor(sw*2.08,.03),gloss('#ffffff'),0,.02,0,1,.85,1,PI/2,0,0))}
  if(bottom==='tutu'){for(let k=0;k<3;k++)g.add(mesh(cyl(sw*.95,sw*(2.0-k*.15),.05,32,true),M(O.bot,{side:T.DoubleSide,transparent:true,opacity:.85,roughness:.7}),0,hipY+.06-k*.035,0,1,1,.9))}
  /* 팔 */
  const holding=!!eq.hand&&eq.hand!=='balloon';
  const slM=O.slc==='rainbow'?pat('hstripe','#ff5c8a','#7fd3ff'):topM;
  const arm=(s)=>{const a=new T.Group();a.position.set(s*(sw+.05),shY,0);const ang=s*(holding&&s>0?.9:.32);a.rotation.z=ang;if(holding&&s>0)a.rotation.x=-.6;
    const L=.3;a.add(mesh(cap(.07,L),O.sl===2?slM:skM,0,-L/2-.03,0));if(O.sl===1)a.add(mesh(cap(.085,.08),slM,0,-.08,0));
    a.add(mesh(sph(.075,16,12),skM,0,-L-.08,0));g.add(a);return a};
  arm(-1);const rA=arm(1);
  if(eq.hand){const hm=handMesh(eq.hand,.85);hm.position.set(0,-.4,.02);if(eq.hand==='balloon'){hm.rotation.z=-.32}else{hm.rotation.x=.6;hm.rotation.z=-.9}rA.add(hm)}
  /* 목 */
  g.add(mesh(cyl(.07,.08,.08,12),skM,0,shY+.06,0));
  /* 머리 */
  const head=new T.Group();head.position.set(0,headY,0);g.add(head);
  const face={skin:sk,girl,heye:(eq.heye||'').replace('e_','')||{sprout:'round',kid:'shine',teen:girl?'lash':'sharp',star:girl?'idol':'sharp'}[fm],eye:eyeOf(eq,fm),brow:(eq.hbrow||'').replace('b_','')||(fm==='teen'&&!girl?'straight':'soft'),nose:(eq.nose||'').replace('n_','')||'dot',mouth:(eq.hmouth||'').replace('m_','')||(fm==='sprout'?'open':'smile'),face:eq.face||''};
  const hm=mesh(sph(hr,48,32),M('#ffffff',{tex:faceTex(face),roughness:.62}),0,0,0,1.06,.96,1);hm.rotation.y=0;head.add(hm);
  /* 귀 */
  for(const s of [-1,1])head.add(mesh(sph(hr*.18,12,10),skM,s*hr*1.03,-hr*.05,0,.6,1,.8));
  /* 머리카락 */
  const hc=hairOf(eq,girl);eq._hair=hc[0];
  const hid=eq.hair&&eq.hair.startsWith('h_')?eq.hair:(girl?(fm==='sprout'||fm==='kid'?'h_twin':fm==='teen'?'h_long':'h_wavy'):(fm==='sprout'||fm==='kid'?'h_short':fm==='teen'?'h_side':'h_idolb'));
  const bigHat=['wizard','tophat','beanie','cap','bucket','chefhat','beret','helmet'].includes(eq.hat);
  if(O.onesie||O.x==='sprout'||O.x==='dino'||O.x==='rain'){/* 후드 */
    const hood=new T.Group();const hc2=O.x==='rain'?'#ffd23f':O.x==='dino'?O.top:bodyCol(eq);const hmM=M(hc2,{roughness:.6});
    hood.add(mesh(G('hood'+hr,()=>new T.SphereGeometry(hr*1.17,40,26,PI/2+.95,PI*2-1.9,0,PI*.92)),hmM));
    hood.add(mesh(G('hoodt'+hr,()=>new T.SphereGeometry(hr*1.18,40,14,PI/2-.95,1.9,0,.82)),hmM));
    hood.add(mesh(tor(hr*.86,hr*.1),hmM,0,-hr*.02,hr*.3,1,1.08,1,0,0,0));
    if(O.x==='sprout'){hood.add(mesh(cone(hr*.25,hr*.6,8),M('#5aa63c'),hr*.18,hr*1.25,0,1,1,.35,0,0,-.6),mesh(cone(hr*.25,hr*.6,8),M('#5aa63c'),-hr*.18,hr*1.25,0,1,1,.35,0,0,.6))}
    if(O.x==='dino'){for(let i=0;i<5;i++)hood.add(mesh(cone(hr*.15,hr*.32,6),M('#3a9a55'),0,hr*(1.12-i*.12)-(i>2?hr*.2*(i-2):0),-hr*(-.25+i*.35),1,1,.5,-.3*i,0,0));for(const s of [-1,1])hood.add(mesh(sph(hr*.17),M('#ffffff'),s*hr*.42,hr*1.0,hr*.55),mesh(sph(hr*.09),M('#2a2036'),s*hr*.42,hr*1.0,hr*.7))}
    if(O.x==='rain'){hood.add(mesh(cyl(hr*1.25,hr*1.25,hr*.05,32),M('#ffd23f'),0,hr*.62,hr*.15,1,1,1,.25,0,0))}
    head.add(hood)}
  else{head.add(hairMesh(hid,hr,hc,girl,bigHat))}
  if(eq.hat&&!['spiky','pigtails'].includes(eq.hat)){const hh=hatMesh(eq.hat,hr,eq);head.add(hh)}
  if(eq.glasses)head.add(glassMesh(eq.glasses,hr,-hr*.17));
  if(eq.acc==='earrings'){for(const s of [-1,1])head.add(mesh(star3(hr*.12,hr*.04),M('#ffd23f',{roughness:.2,metalness:.6}),s*hr*1.03,-hr*.3,0))}
  /* 옷 덧붙임 */
  const X=O.x,fz=sw*.86*.82;
  if(X==='bib'){g.add(mesh(box(sw*.9,th*.55,.05),botM,0,torY-.02,fz+.02));for(const s of [-1,1])g.add(mesh(box(.05,th*.45,.04),botM,s*sw*.35,torY+th*.25,fz));for(const s of [-1,1])g.add(mesh(sph(.025),metal('#ffd23f'),s*sw*.35,torY+.06,fz+.05))}
  if(X==='tie'){g.add(mesh(G('vneck',()=>new T.CircleGeometry(.11,3)),M(O.tie?'#ffffff':'#ffffff'),0,shY-.06,fz+.035,1,1.1,1,0,0,-PI/2));g.add(mesh(box(.05,th*.5,.02),gloss(O.tie||'#e63946'),0,torY+.02,fz+.045));}
  if(X==='belt')g.add(mesh(tor(sw*.98,.03),M('#1d1640'),0,hipY+.13,0,1,.82,1,PI/2,0,0),mesh(box(.12,.05,.04),M('#1d1640'),0,hipY+.12,fz+.03));
  if(X==='goreum')g.add(mesh(box(.04,.18,.02),gloss('#e63946'),.04,torY+.02,fz+.04,1,1,1,0,0,.25),mesh(sph(.04),gloss('#e63946'),.02,torY+.12,fz+.04));
  if(X==='starChest')g.add(mesh(star3(.07,.02),M('#ffffff'),0,torY+.03,fz+.03));
  if(X==='num'){g.add(mesh(box(.1,.03,.01),M('#fff'),0,torY+.08,fz+.03),mesh(box(.03,.12,.01),M('#fff'),.03,torY,fz+.03))}
  if(X==='hood'||X==='street')g.add(mesh(tor(hr*.62,.07),topM,0,shY+.03,-.05,1,1,1,PI/2-.25,0,0),mesh(box(sw*.8,.08,.03),topM,0,torY-.08,fz+.02));
  if(X==='astro'){g.add(mesh(box(.32,.36,.16),M('#dfe6ef'),0,torY+.02,-fz-.06),mesh(box(.16,.1,.02),M('#2f9bff'),0,torY+.04,fz+.03),mesh(sph(.025),gloss('#ff4d4d'),-.04,torY+.04,fz+.05),mesh(sph(.025),gloss('#22c55e'),.04,torY+.04,fz+.05))}
  if(X==='idolJ'){g.add(mesh(tor(sw*.9,.02),metal('#ffd23f'),0,shY-.03,0,1,.82,1,PI/2,0,0));if(O.chain)g.add(mesh(tor(.08,.012,PI),metal('#e8ecf5'),0,torY+.06,fz+.03,1,1,1,PI,0,0));g.add(mesh(star3(.05,.015),metal('#ffd23f'),.07,torY+.07,fz+.035))}
  if(X==='sailor')g.add(mesh(G('sail',()=>new T.CircleGeometry(.13,3)),M('#ffffff',{side:T.DoubleSide}),0,shY-.07,fz+.03,1.2,1,1,0,0,-PI/2),mesh(box(.08,.05,.03),gloss('#e63946'),0,shY-.1,fz+.05));
  if(X==='magic'){g.add(mesh(heart3(.06,.02),gloss('#ff4d8d'),0,torY+.06,fz+.035),mesh(cone(.06,.12,12),gloss('#ff4d8d'),-.07,torY+.08,fz+.03,1,1,.5,0,0,PI/2),mesh(cone(.06,.12,12),gloss('#ff4d8d'),.07,torY+.08,fz+.03,1,1,.5,0,0,-PI/2))}
  if(X==='armor'){g.add(mesh(sph(sw*.75,24,16),metal('#c9d1de'),0,torY+.04,.02,1.15,.9,.85));for(const s of [-1,1])g.add(mesh(sph(.1,16,12),metal('#aeb8c8'),s*(sw+.06),shY,0,1,.75,1));g.add(mesh(box(.04,.14,.01),M('#e63946'),0,torY+.05,fz+.07))}
  if(X==='gems'){for(let i=-1;i<=1;i++)g.add(mesh(sph(.025),M('#ffffff',{roughness:.05,metalness:.3,emissive:new T.Color('#88ccff'),emissiveIntensity:.2}),i*.06,torY+.1,fz+.03))}
  if(X==='cape'){const cp=mesh(G('cape',()=>new T.CylinderGeometry(sw*.95,sw*1.6,th+lh*.7,24,1,true,PI*.6,PI*.8)),M('#ffd23f',{side:T.DoubleSide,roughness:.5}),0,torY-lh*.3,-.02);g.add(cp);g.add(mesh(star3(.07,.02),M('#ffd23f'),0,torY+.04,fz+.03))}
  if(X==='dino'){g.add(mesh(cone(.12,.4,12),M(O.top),0,hipY+.08,-fz-.15,1,1,1,-PI/2-.35,0,0));g.add(mesh(sph(sw*.5,20,14),M('#fff3b0'),0,torY-.02,fz-.05,1,1.1,.5))}
  if(X==='rain'){for(let i=0;i<3;i++)g.add(mesh(sph(.022),gloss('#ff9a3d'),0,torY+.1-i*.08,fz+.03))}
  if(X==='racer'){g.add(mesh(box(.06,th*.9,.01),M('#ffffff'),-.06,torY,fz+.035),mesh(box(.06,th*.9,.01),M('#ffffff'),.06,torY,fz+.035))}
  if(X==='apron'){g.add(mesh(box(sw*1.0,th*.9,.02),M('#ff8fa8'),0,torY-.05,fz+.03),mesh(sph(.025),gloss('#2a2036'),0,shY-.08,fz+.05))}
  if(X==='tee'){g.add(mesh(box(sw*.55,th*.75,.02),M('#ffffff'),0,torY,fz+.025))}
  if(X==='cheer'){g.add(mesh(box(sw*1.3,.06,.02),M('#ffffff'),0,torY+.05,fz+.025),mesh(star3(.05,.015),M('#ffd23f'),0,torY-.04,fz+.035))}
  if(X==='fur'){g.add(mesh(tor(sw*.85,.06),M('#f3e7d6',{roughness:1}),0,shY-.02,0,1,.82,1,PI/2,0,0))}
  if(X==='frill'){g.add(mesh(cyl(sw*1.0,sw*2.0,.06,32,true),M('#ffffff',{side:T.DoubleSide}),0,hipY+.12-(O.len||.27)+.04,0,1,1,.85),mesh(tor(.05,.015),gloss('#e63946'),0,shY-.06,fz+.04))}
  if(X==='stripes'){for(const s of [-1,1])g.add(mesh(box(.02,.3,.01),M('#ffffff'),s*(sw*.75),torY,fz-.02))}
  if(X==='collarW')g.add(mesh(tor(.1,.03,PI),M('#ffffff'),0,shY-.03,fz-.04,1,1,1,PI,0,0));
  /* 장신구 */
  if(eq.acc==='bowtie')g.add(mesh(cone(.07,.1,12),gloss('#6c4cf5'),-.055,shY-.04,fz+.04,1,1,.5,0,0,PI/2),mesh(cone(.07,.1,12),gloss('#6c4cf5'),.055,shY-.04,fz+.04,1,1,.5,0,0,-PI/2),mesh(sph(.03),gloss('#4a30c8'),0,shY-.04,fz+.05));
  if(eq.acc==='necklace')for(let i=0;i<11;i++){const a=PI*.15+i/10*PI*.7;g.add(mesh(sph(.022,10,8),M('#ffffff',{roughness:.15}),Math.cos(a)*.15,shY-.02-Math.sin(a)*.09,fz*.75+Math.sin(a)*.04))}
  if(eq.acc==='scarf')g.add(mesh(tor(.14,.05),pat('stripe','#e63946','#ff8a95'),0,shY+.02,0,1,1,1,PI/2,0,0),mesh(box(.08,.2,.04),pat('stripe','#e63946','#ff8a95'),.08,shY-.1,fz+.03,1,1,1,0,0,.15));
  if(eq.acc==='backpack')g.add(mesh(sph(.2,20,14),M('#ffb020',{roughness:.6}),0,torY+.02,-fz-.08,1,1.1,.6),mesh(box(.2,.1,.05),M('#ff8a00'),0,torY-.06,-fz-.2));
  if(eq.acc==='medal')g.add(mesh(cyl(.06,.06,.015,20),metal('#ffc83d'),0,torY+.02,fz+.04,1,1,1,PI/2,0,0),mesh(box(.04,.12,.01),M('#2f9bff'),-.03,torY+.12,fz+.03,1,1,1,0,0,-.3),mesh(box(.04,.12,.01),M('#e63946'),.03,torY+.12,fz+.03,1,1,1,0,0,.3));
  if(fm==='star'){for(let i=0;i<3;i++)g.add(mesh(star3(.06,.02),M('#ffe27a',{emissive:new T.Color('#ffc800'),emissiveIntensity:.5}),[-.55,.6,.5][i],[1.6,1.9,.9][i],-.1))}
  g.userData.h=headY+hr*1.1;g.userData.head=head;g.userData.headY=headY;g.userData.hr=hr;return g}
/* 아기 콩 */
function buildBean(eq,girl){const g=new T.Group(),bc=bodyCol(eq),bm=eq.body==='gold'?M('#ffc83d',{roughness:.25,metalness:.6}):eq.body==='rainbow'?pat('hstripe','#ff9ec4','#9fd8ff',{roughness:.35}):M(bc,{roughness:.35,phys:1});
  const face={skin:bc==='#ffc83d'?'#ffd968':bc,bean:1,girl,heye:{dot:'dot',lash:'lash',happy:'happy',sparkle:'sparkle',cool:'cool',wink:'wink',sleepy:'sleepy',star:'star',heart:'heart'}[eq.eyes]||'round',eye:'#2a2036',brow:{soft:'soft',thick:'thick',round:'round',angry:'angry',worried:'worried'}[eq.brows]||'none',nose:'none',mouth:{smile:'smile',grin:'grin',tongue:'tongue',oh:'oh',cat:'cat',teeth:'teeth',kiss:'kiss'}[eq.mouth]||'smile',face:eq.face||''};
  if(face.brow==='none')face.brow='hide';
  const body=mesh(sph(.62,48,32),M('#ffffff',{tex:faceTex(face),roughness:.35}),0,.72,0,1,1.18,.95);g.add(body);
  /* 옷: 아랫부분을 감싸는 띠 */
  if(eq.outfit&&OUT[eq.outfit]){const O=OUT[eq.outfit];g.add(mesh(G('bw',()=>new T.SphereGeometry(.625,40,20,0,PI*2,PI*.62,PI*.38)),O.pat?pat(O.pat[0],O.pat[1],O.pat[2]):M(O.bot||O.top,{roughness:.55}),0,.72,0,1,1.18,.95))}
  for(const s of [-1,1]){g.add(mesh(sph(.13,16,12),M(shade(bc,-.12),{roughness:.4}),s*.62,.62,.05,.8,1,.8));const sh=SHOE[eq.shoes]||[shade(bc,-.2),'#fff'];g.add(mesh(sph(.14,16,12),gloss(sh[0]),s*.24,.07,.08,1,.6,1.3))}
  const hasHat=eq.hat&&!['ribbon','flower','cat','bunny','spiky','pigtails','flowercrown','tiara'].includes(eq.hat);
  if(!hasHat)g.add(mesh(cyl(.02,.025,.18,8),M('#5aa63c'),0,1.52,0),mesh(sph(.12,14,10),M('#7fd36a'),-.1,1.62,0,1.3,.45,.8,0,0,.5),mesh(sph(.12,14,10),M('#7fd36a'),.1,1.62,0,1.3,.45,.8,0,0,-.5));
  const head=new T.Group();head.position.set(0,.84,0);g.add(head);
  if(eq.hat){const h=hatMesh(eq.hat,.62,{_hair:bc});h.position.y=.0;h.scale.set(1,1.05,1);head.add(h)}
  if(eq.glasses)head.add(glassMesh(eq.glasses,.62,-.04));
  if(eq.hand){const hm=handMesh(eq.hand,.6);hm.position.set(.72,.35,.1);g.add(hm)}
  if(eq.acc==='bowtie')g.add(mesh(cone(.07,.1,12),gloss('#6c4cf5'),-.055,.42,.56,1,1,.5,0,0,PI/2),mesh(cone(.07,.1,12),gloss('#6c4cf5'),.055,.42,.56,1,1,.5,0,0,-PI/2));
  if(eq.acc==='scarf')g.add(mesh(tor(.5,.07),pat('stripe','#e63946','#ff8a95'),0,.42,0,1,1,.9,PI/2,0,0));
  if(eq.acc==='necklace')for(let i=0;i<11;i++){const a=PI*.15+i/10*PI*.7;g.add(mesh(sph(.025,10,8),M('#ffffff',{roughness:.15}),Math.cos(a)*.3,.5-Math.sin(a)*.12,.5))}
  if(eq.acc==='medal')g.add(mesh(cyl(.07,.07,.015,20),metal('#ffc83d'),0,.42,.58,1,1,1,PI/2,0,0));
  if(eq.acc==='backpack')g.add(mesh(sph(.25,20,14),M('#ffb020'),0,.7,-.6,1,1.1,.6));
  g.userData.h=1.75;g.userData.head=head;g.userData.headY=.84;g.userData.hr=.62;return g}
/* ---------- 장면 ---------- */
const scene=new T.Scene();
scene.add(new T.HemisphereLight(0xffffff,0xb9a7d9,1.25));
const key=new T.DirectionalLight(0xffffff,2.3);key.position.set(2.5,4,5);scene.add(key);
const rim=new T.DirectionalLight(0xbfe4ff,1.6);rim.position.set(-3,3,-4);scene.add(rim);
const fill=new T.DirectionalLight(0xffe2f0,.55);fill.position.set(-4,1,3);scene.add(fill);
const cam=new T.PerspectiveCamera(24,1,.1,50);
let root=null;
const BX=new T.Box3(),BV=new T.Vector3(),BC=new T.Vector3();
function fitCam(c,ch,view,pad=1.08){c.fov=24;if(view==='bust'){const hy=ch.userData.headY,hr=ch.userData.hr||.6;c.position.set(0,hy+.08,hr*6.6);c.lookAt(0,hy-.02,0);c.updateProjectionMatrix();return}
  BX.setFromObject(ch);BX.getSize(BV);BX.getCenter(BC);const t=Math.tan(c.fov*PI/360);const hh=Math.max(BV.y,BV.x/(c.aspect||1))*pad/2;const d=hh/t+BV.z/2+.2;
  c.position.set(BC.x*.3,BC.y+d*.09,d);c.lookAt(BC.x*.3,BC.y,0);c.updateProjectionMatrix()}
function frame(ch,view){cam.aspect=1;fitCam(cam,ch,view)}
const keyOf=(eq,g,fm,view)=>[fm,g,view,...['body','eyes','brows','mouth','outfit','hat','shoes','glasses','acc','hand','face','skin','hair','hairc','heye','eyec','hbrow','nose','hmouth'].map(k=>eq[k]||'')].join('|');
const IMG=new Map();
function snap(eq,gender,fm,view,size=256){const k=keyOf(eq,gender,fm,view)+'@'+size;let u=IMG.get(k);if(u)return u;
  if(root){scene.remove(root)}root=buildChar(Object.assign({},eq),gender,fm);scene.add(root);frame(root,view);root.rotation.y=.28;
  if(R.domElement.width!==size){R.setSize(size,size,false)}R.render(scene,cam);u=R.domElement.toDataURL('image/png');
  IMG.set(k,u);if(IMG.size>160){IMG.delete(IMG.keys().next().value)}return u}
/* 그림을 SVG로 감싸서 돌려줘요 (예전 그림 자리를 그대로 쓰도록) */
/* 한 번에 너무 오래 그리지 않도록: 시간이 넘으면 자리만 두고 다음 프레임에 그려요 */
let BUD=0,BUDT=0;const Q=new Map();let QR=0;
function runQ(){QR=0;const t0=performance.now();for(const [k,a] of Q){if(performance.now()-t0>24)break;Q.delete(k);const u=snap(...a);document.querySelectorAll(`[data-kk3="${CSS.escape(k)}"]`).forEach(sv=>{const im=sv.querySelector('image');if(im)im.setAttribute('href',u);sv.classList.remove('kkph');sv.removeAttribute('data-kk3')})}if(Q.size)QR=requestAnimationFrame(runQ)}
KK3D.svg=function(eq,cls,gender,view,fm){const big=/\bxl\b/.test(cls||'');const v=view==='bust'?'bust':'full',sz=big?512:256,k=keyOf(eq,gender,fm,v)+'@'+sz;
  let bg='';try{bg=avBg(eq.bg,s=>s+'k'+(++AVN))}catch(e){}
  const now=performance.now();if(now-BUDT>50){BUDT=now;BUD=0}
  let u=IMG.get(k),ph='';
  if(!u){if(BUD<60){const t0=performance.now();u=snap(Object.assign({},eq),gender,fm,v,sz);BUD+=performance.now()-t0}else{Q.set(k,[Object.assign({},eq),gender,fm,v,sz]);if(!QR)QR=requestAnimationFrame(runQ);u='';ph=` data-kk3="${k.replace(/"/g,'')}"`}}
  return `<svg class="${cls||''} av3${u?'':' kkph'}"${ph} viewBox="0 0 120 120" aria-hidden="true"${cls?'':' width="120" height="120"'}>${bg}<image href="${u}" x="0" y="0" width="120" height="120"/></svg>`};
/* ---------- 움직이는 무대 (꾸미기 화면) ---------- */
let LV=null;
KK3D.live=function(host,eq,gender,fm){try{
  if(!LV){const r=new T.WebGLRenderer({antialias:true,alpha:true});r.setClearColor(0,0);r.outputColorSpace=T.SRGBColorSpace;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.08;
    const sc=new T.Scene();sc.add(new T.HemisphereLight(0xffffff,0xb9a7d9,1.25));const k2=key.clone(),r2=rim.clone(),f2=fill.clone();sc.add(k2,r2,f2);
    const c=new T.PerspectiveCamera(24,1,.1,50);LV={r,sc,c,ch:null,ry:.28,vy:0,drag:null,t0:performance.now(),host:null,key:''};
    const el=r.domElement;el.className='kk3dlive';el.style.touchAction='pan-y';
    el.addEventListener('pointerdown',e=>{LV.drag={x:e.clientX,ry:LV.ry,t:Date.now()};try{el.setPointerCapture(e.pointerId)}catch(x){}});
    el.addEventListener('pointermove',e=>{if(!LV.drag)return;LV.ry=LV.drag.ry+(e.clientX-LV.drag.x)*.012});
    const up=e=>{if(!LV.drag)return;const d=LV.drag;LV.drag=null;if(Date.now()-d.t<250&&Math.abs(e.clientX-d.x)<6){LV.vy=1}};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    const loop=()=>{requestAnimationFrame(loop);if(!LV.host||!document.body.contains(LV.host)||document.hidden)return;const w=LV.host.clientWidth|0,h=LV.host.clientHeight|0;if(!w||!h)return;
      const dpr=Math.min(2,devicePixelRatio||1);if(el.width!==Math.round(w*dpr)||el.height!==Math.round(h*dpr)){r.setPixelRatio(dpr);r.setSize(w,h,false);LV.c.aspect=w/h;if(LV.ch){const ry=LV.ch.rotation.y;LV.ch.rotation.y=0;fitCam(LV.c,LV.ch,'full',1.12);LV.ch.rotation.y=ry}}
      const t=(performance.now()-LV.t0)/1000;if(!LV.drag)LV.ry+=(.28+Math.sin(t*.5)*.35-LV.ry)*.02;
      if(LV.ch){LV.ch.rotation.y=LV.ry;LV.vy*=.9;LV.ch.position.y=Math.abs(Math.sin(t*2.2))*.03+(LV.vy>.02?Math.sin((1-LV.vy)*PI)*.25:0);const hd=LV.ch.userData.head;if(hd)hd.rotation.z=Math.sin(t*1.3)*.05}
      r.render(LV.sc,LV.c)};loop()}
  const k=keyOf(eq,gender,fm,'live');if(LV.key!==k){if(LV.ch)LV.sc.remove(LV.ch);LV.ch=buildChar(Object.assign({},eq),gender,fm);LV.sc.add(LV.ch);LV.key=k;LV.ch.rotation.y=0;fitCam(LV.c,LV.ch,'full',1.12);LV.vy=1}
  LV.host=host;host.appendChild(LV.r.domElement);return true}catch(e){console.warn(e);return false}};
KK3D.png=(eq,gender,fm,view,size)=>snap(eq,gender,fm,view,size);
KK3D.ok=true;
})();
