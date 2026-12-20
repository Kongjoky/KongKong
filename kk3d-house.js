/* 콩콩 3D 방: 방 꾸미기 화면과 똑같은 시점으로 가구를 입체 모형으로 그려요. 벽·바닥·벽에 거는 물건은 원래 그림을 쓰고, 그 위에 가구와 그림자를 얹어요. */
(function(){
'use strict';
const T=window.THREE,K=window.KK3D;if(!T||!K||!K.ok)return;
const PI=Math.PI;
let R=null;try{R=new T.WebGLRenderer({antialias:true,alpha:true});R.setClearColor(0,0);R.outputColorSpace=T.SRGBColorSpace;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.05;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap}catch(e){return}
const CV=R.domElement;CV.className='h3dcv';
/* 방 크기 (방 그림과 같은 단위) */
const RW=400,WH=165,RH=250,SD=34,F=1000,CX=200,CY=-335,CZ=1000,EYE=500,DEP=CZ*(1-RW/(RW+2*SD));
const sc=v=>F/(CZ-v); /* 깊이 Z에서 화면 배율 */
const scene=new T.Scene();
const hemi=new T.HemisphereLight(0xfff8ef,0x9c8bc0,1.15);scene.add(hemi);
const sun=new T.DirectionalLight(0xfff1dc,2.1);sun.position.set(470,620,520);sun.target.position.set(200,0,60);scene.add(sun,sun.target);
sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-320,right:320,top:320,bottom:-320,near:100,far:1800});sun.shadow.bias=-.0015;sun.shadow.radius=4;
const fillL=new T.DirectionalLight(0xdfe9ff,.5);fillL.position.set(-200,300,600);scene.add(fillL);
const cam=new T.PerspectiveCamera();cam.position.set(CX,EYE,CZ);cam.updateMatrixWorld();
/* 그림자 받는 판 */
const shM=new T.ShadowMaterial({opacity:.26}),shW=new T.ShadowMaterial({opacity:.16});
const floorP=new T.Mesh(new T.PlaneGeometry(RW+2*SD+80,DEP+60),shM);floorP.rotation.x=-PI/2;floorP.position.set(CX,.3,DEP/2);floorP.receiveShadow=true;scene.add(floorP);
const backP=new T.Mesh(new T.PlaneGeometry(RW,WH),shW);backP.position.set(CX,WH/2,.3);backP.receiveShadow=true;scene.add(backP);
const leftP=new T.Mesh(new T.PlaneGeometry(DEP,WH),shW);leftP.rotation.y=PI/2;leftP.position.set(.3,WH/2,DEP/2);leftP.receiveShadow=true;scene.add(leftP);
const rightP=new T.Mesh(new T.PlaneGeometry(DEP,WH),shW);rightP.rotation.y=-PI/2;rightP.position.set(RW-.3,WH/2,DEP/2);rightP.receiveShadow=true;scene.add(rightP);
const items=new T.Group();scene.add(items);
/* ---------- 재료와 모양 ---------- */
const MC=new Map();
function M(c,o={}){const k=c+JSON.stringify(o);let m=MC.get(k);if(m)return m;const P=Object.assign({color:new T.Color(c),roughness:.6,metalness:0},o);m=new T.MeshStandardMaterial(P);MC.set(k,m);return m}
const glossM=c=>M(c,{roughness:.3}),metM=c=>M(c,{roughness:.3,metalness:.8}),glassM=()=>M('#cfeefc',{roughness:.05,transparent:true,opacity:.35}),glowM=c=>M(c,{emissive:new T.Color(c),emissiveIntensity:1.1,roughness:.4});
const GC=new Map();const G=(k,f)=>{let g=GC.get(k);if(!g){g=f();GC.set(k,g)}return g};
const r1=v=>Math.round(v*2)/2;
function rbox(w,h,d,r){w=r1(w);h=r1(h);d=r1(d);r=Math.min(r1(r),w/2-.1,h/2-.1,d/2-.1);if(r<=.4)return G(`b${w}_${h}_${d}`,()=>new T.BoxGeometry(w,h,d));
  return G(`rb${w}_${h}_${d}_${r}`,()=>{const s=new T.Shape(),x=-w/2+r,y=-h/2+r,ww=w-2*r,hh=h-2*r;s.moveTo(x,y-r);s.lineTo(x+ww,y-r);s.quadraticCurveTo(x+ww+r,y-r,x+ww+r,y);s.lineTo(x+ww+r,y+hh);s.quadraticCurveTo(x+ww+r,y+hh+r,x+ww,y+hh+r);s.lineTo(x,y+hh+r);s.quadraticCurveTo(x-r,y+hh+r,x-r,y+hh);s.lineTo(x-r,y);s.quadraticCurveTo(x-r,y-r,x,y-r);
    const g=new T.ExtrudeGeometry(s,{depth:Math.max(.5,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r*.0001,bevelSegments:3,curveSegments:5});g.translate(0,0,-(d-2*r)/2);return g})}
const cylG=(a,b,h,s=20)=>G(`c${r1(a)}_${r1(b)}_${r1(h)}_${s}`,()=>new T.CylinderGeometry(r1(a),r1(b),r1(h),s));
const sphG=(r,s=20)=>G(`s${r1(r)}_${s}`,()=>new T.SphereGeometry(r1(r),s,Math.max(8,s*.7|0)));
const conG=(r,h,s=16)=>G(`k${r1(r)}_${r1(h)}_${s}`,()=>new T.ConeGeometry(r1(r),r1(h),s));
const torG=(r,t,a=PI*2,s=32)=>G(`t${r1(r)}_${r1(t)}_${a.toFixed(2)}`,()=>new T.TorusGeometry(r1(r),Math.max(.3,r1(t)),10,s,a));
function add(g,geo,mat,x,y,z,o={}){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);if(o.s)m.scale.set(...o.s);if(o.r)m.rotation.set(...o.r);m.castShadow=o.cs!==false;m.receiveShadow=true;g.add(m);return m}
/* 상자: 가운데 x, 바닥 y, 가운데 z */
const box=(g,x,y,z,w,h,d,mat,r=2,o)=>add(g,rbox(w,h,d,r),mat,x,y+h/2,z,o);
const cyl=(g,x,y,z,ra,rb,h,mat,s=20,o)=>add(g,cylG(ra,rb,h,s),mat,x,y+h/2,z,o);
const sph=(g,x,y,z,r,mat,s=[1,1,1],seg=20)=>add(g,sphG(r,seg),mat,x,y,z,{s});
const legs=(g,W,D,h,mat,ins=4,r=1.6)=>{for(const sx of [-1,1])for(const sz of [-1,1])cyl(g,sx*(W/2-ins),0,-D/2+sz*(D/2-ins),r,r*.8,h,mat,8)};
const shade=(c,p)=>{if(!c||c[0]!=='#')return c||'#888';const n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255,t=p<0?0:255,k=Math.abs(p);return '#'+[r,g,b].map(v=>Math.round(v+(t-v)*k).toString(16).padStart(2,'0')).join('')};
const fab=k=>{try{return HOUSE.FAB[k]?HOUSE.FAB[k][2]:null}catch(e){return null}};
const WD={oak:'#c8955c',walnut:'#6e4327',white:'#efebe4',black:'#2b2624',cherry:'#8f3d27'};
const BOOKC=['#e63946','#2f9bff','#ffd23f','#2fbf71','#9b6dff','#ff8a3d','#f1ede6','#2b2a30'];
/* ---------- 가구 모형 ---------- */
/* W 너비, H 높이(화면 그림과 같은 크기), 앞면 z=0, 뒤로 -D */
function model(id,W,H){const g=new T.Group();const p=id.split('_'),k=p[0];let D=Math.min(W*.5,70);
  const col=fab(p[2])||fab(p[1])||null;
  try{
  if(k==='sofa'){const c=col||'#d9c4a3',m=M(c,{roughness:.85}),dk=M(shade(c,-.12),{roughness:.85}),lt=M(shade(c,.1),{roughness:.85});D=Math.min(W*.42,60);const st=p[1],seat=H*.42;
    const lg=M('#4a2f18');legs(g,W*.92,D*.85,H*.1,lg,6,2);
    box(g,0,H*.1,-D/2,W,seat-H*.1,D,dk,st==='curve'?8:3);
    const n=st==='sect'?3:2;for(let i=0;i<n;i++)box(g,-W/2+W*.1+(i+.5)*(W*.8/n),seat,-D*.42,W*.8/n-2,H*.15,D*.72,lt,st==='chester'?2:4);
    box(g,0,seat-H*.05,-D+D*.16,W*(st==='curve'?.9:.96),H*.62,D*.28,m,st==='curve'?10:4);
    for(const s of [-1,1]){if(st==='chester')add(g,cylG(H*.17,H*.17,D,16),m,s*(W/2-H*.12),H*.6,-D/2,{r:[PI/2,0,0]});box(g,s*(W/2-W*.06),H*.1,-D/2,W*.12,st==='chester'?H*.48:H*.46,D,m,st==='curve'?8:4)}
    if(st==='sect')box(g,W/2-W*.17,H*.1,D*.25,W*.34,seat-H*.05,D*.6,dk,3);
    for(let i=0;i<2;i++)box(g,-W*.25+i*W*.5,seat+H*.1,-D*.62,W*.18,H*.28,D*.16,M(shade(c,i?.3:.42)),5,{r:[-.25,0,i?-.1:.1]});return [g,D]}
  if(k==='arm'){const c=col||'#d9a33a',m=M(c,{roughness:.85}),lt=M(shade(c,.12),{roughness:.85});D=Math.min(W*.8,50);const st=p[1];
    if(st==='egg'){add(g,G('egg',()=>new T.SphereGeometry(1,32,24,0,PI*2,0,PI*.72)),M(c,{roughness:.35,side:T.DoubleSide}),0,H*.55,-D*.5,{s:[W*.5,H*.5,D*.5],r:[-.9,0,0]});cyl(g,0,0,-D*.5,W*.25,W*.3,H*.1,metM('#c0c6d0'),24);sph(g,0,H*.42,-D*.35,W*.3,M(shade(c,-.2),{roughness:.8}),[1,.35,.8]);return [g,D]}
    legs(g,W*.8,D*.8,H*.12,M('#4a2f18'),5,2);box(g,0,H*.12,-D/2,W*.9,H*.3,D,m,4);box(g,0,H*.42,-D*.42,W*.7,H*.12,D*.7,lt,4);
    box(g,0,H*.35,-D+D*.14,W*.85,H*(st==='wing'?.65:.5),D*.22,m,st==='wing'?6:4);for(const s of [-1,1])box(g,s*W*.38,H*.12,-D/2,W*.14,H*(st==='wing'?.55:.42),D,m,4);return [g,D]}
  if(k==='bed'){const st=p[1],c=col||'#8ec5f0';D=Math.min(W*.7,105);const wood=st==='k'?'#c99a2e':st==='p'?'#ffffff':st==='d'||st==='c'?WD.walnut:WD.oak;const wm=st==='k'?metM(wood):M(wood,{roughness:.55});
    legs(g,W*.95,D*.95,H*.1,wm,4,2.2);box(g,0,H*.1,-D/2,W,H*.18,D,wm,2);box(g,0,H*.28,-D/2,W*.96,H*.16,D*.96,M('#f7f4ef',{roughness:.9}),5);
    box(g,0,H*.36,-D*.4,W*.97,H*.1,D*.7,M(c,{roughness:.85}),4);box(g,0,H*.36,-D*.4+D*.3,W*.97,H*.02,4,M(shade(c,.3)),1);
    const np=st==='d'||st==='k'||st==='c'?2:1;for(let i=0;i<np;i++)box(g,np===1?0:(i?W*.22:-W*.22),H*.44,-D*.88,W*(np===1?.4:.36),H*.12,D*.16,M('#ffffff',{roughness:.9}),5);
    box(g,0,0,-D+3,W,H*(st==='p'||st==='k'?1.15:.95),6,st==='p'?M('#ffd6ea'):wm,st==='p'?10:3);
    if(st==='c'||st==='p'){const pm=st==='p'?M('#ffffff'):wm;for(const sx of [-1,1])for(const sz of [0,1])cyl(g,sx*(W/2-2),0,-D+3+sz*(D-6),2,2,H*1.9,pm,8);box(g,0,H*1.9,-D/2,W+4,4,D,pm,1);
      for(const sx of [-1,1])add(g,G('drape',()=>new T.PlaneGeometry(1,1)),M(st==='p'?'#ffc2dc':shade(c,.2),{transparent:true,opacity:.6,side:T.DoubleSide}),sx*(W/2-1),H*1.2,-D/2,{s:[D,H*1.4,1],r:[0,PI/2,0],cs:false})}
    return [g,D]}
  if(k==='tbl'){const st=p[1],w=st==='marble'||st==='diningM'?'#f2f0ee':st==='gaming'?'#26242e':WD[st==='desk'?'walnut':'oak'];const tm=st==='glass'?glassM():M(w,{roughness:st==='marble'||st==='diningM'?.25:.55});D=Math.min(st==='dining'||st==='diningM'?W*.55:W*.55,60);
    if(st==='side'){cyl(g,0,H*.85,-D/2,W*.5,W*.5,H*.15,tm,28);cyl(g,0,0,-D/2,2.5,2.5,H*.85,M(shade(w,-.2)),10);cyl(g,0,0,-D/2,W*.3,W*.34,3,M(shade(w,-.2)),20);return [g,D]}
    box(g,0,H*.8,-D/2,W,H*.2,D,tm,1.5);const lm=st==='glass'?metM('#b9c0c9'):M(shade(w,-.22));legs(g,W,D,H*.8,lm,5,st==='coffee'?2:2.2);
    if(st==='desk')box(g,W*.28,H*.3,-D/2,W*.36,H*.5,D*.9,M(shade(w,-.06)),2);
    if(st==='gaming')box(g,0,H*.8,1,W,2,2,glowM('#ff4dd2'),.5);return [g,D]}
  if(k==='chair'){const st=p[1];
    if(st==='bag'){const c=col||'#f2a7b8';D=W*.9;sph(g,0,H*.42,-D/2,W*.5,M(c,{roughness:.9}),[1,H*.42/(W*.5),.9],28);return [g,D]}
    if(st==='office'){D=W*.8;cyl(g,0,0,-D/2,2,2,H*.4,metM('#aab'),8);for(let i=0;i<5;i++){const a=i/5*PI*2;box(g,Math.sin(a)*W*.25,0,-D/2+Math.cos(a)*W*.25,4,3,4,M('#222'),1)}box(g,0,H*.4,-D/2,W*.7,H*.1,D*.7,M('#3a3d48'),3);box(g,0,H*.48,-D+6,W*.6,H*.5,6,M('#2d2f38'),4);return [g,D]}
    if(st==='throne'){D=W*.7;const gm=metM('#d4a82c');box(g,0,0,-D/2,W,H*.38,D,gm,3);box(g,0,H*.38,-D*.45,W*.75,H*.08,D*.75,M('#b3122b',{roughness:.8}),3);box(g,0,H*.38,-D+5,W*.8,H*.62,8,gm,4);box(g,0,H*.45,-D+9,W*.6,H*.45,3,M('#b3122b',{roughness:.8}),2);for(const s of [-1,1])sph(g,s*W*.4,H,-D+5,W*.07,gm);return [g,D]}
    if(st==='rock'){D=W*.9;const wm=M(WD.oak);for(const s of [-1,1])add(g,torG(D*.6,1.5,PI*.6),wm,s*W*.4,D*.55,-D/2,{r:[0,PI/2,PI*1.2]});box(g,0,H*.35,-D/2,W*.8,4,D*.7,wm,1);box(g,0,H*.35,-D+4,W*.8,H*.6,4,wm,1,{r:[-.15,0,0]});return [g,D]}
    D=W*.9;const wm=M(WD.oak);legs(g,W,D,H*.5,M(shade(WD.oak,-.2)),3,1.4);box(g,0,H*.5,-D/2,W,4,D,wm,1);box(g,0,H*.5,-D+2,W,H*.5,3,wm,1);return [g,D]}
  if(k==='st'||k==='k'){const st=p[1];
    if(k==='k'){D=Math.min(W*.4,40);box(g,0,0,-D/2,W,H*.92,D,M('#f1ede6'),1.5);box(g,0,H*.92,-D/2,W+2,H*.08,D+2,M(st==='island'?'#2b2a30':'#d8d3cc',{roughness:.3}),1);for(let i=0;i<Math.max(2,W/30|0);i++){const n=Math.max(2,W/30|0),x=-W/2+(i+.5)*W/n;box(g,x,H*.1,1,W/n-3,H*.75,1,M('#e5e0d8'),.5);box(g,x+W/n*.3,H*.6,1.6,2,10,1,metM('#9aa0aa'),.5)}if(st==='counter')cyl(g,W*.2,H,-D/2,8,8,2,metM('#c0c6d0'),16);return [g,D]}
    if(st==='ward'){D=Math.min(W*.5,45);const c=WD.white;box(g,0,0,-D/2,W,H,D,M(c),2);for(const s of [-1,1]){box(g,s*W*.25,H*.05,1,W*.47,H*.9,1,M(shade(c,-.04)),1);box(g,s*4,H*.5,1.6,2,14,1.2,metM('#b8a77a'),.5)}return [g,D]}
    if(st==='book'||st==='bookW'){D=Math.min(W*.4,30);const c=st==='bookW'?WD.white:WD.walnut,m=M(c);box(g,0,0,-D/2,W,H,D,m,1);const n=Math.max(2,Math.round(H/22));
      for(let r=0;r<n;r++){const y=H*.06+r*(H*.9/n);box(g,0,y-2,-D/2+1,W-6,2,D-4,M(shade(c,-.15)),.3);let x=-W/2+5;let i=r*3;while(x<W/2-8){const bw=4+((i*7)%4),bh=H*.9/n*(.6+((i*13)%4)*.08);box(g,x+bw/2,y,-D/2+2,bw,bh,D*.7,M(BOOKC[i%BOOKC.length]),.3);x+=bw+.6;i++}}return [g,D]}
    if(st==='tv'){D=Math.min(W*.35,32);box(g,0,H*.12,-D/2,W,H*.88,D,M(WD.walnut),2);for(let i=0;i<3;i++)box(g,-W/3+i*W/3,H*.2,1,W/3-3,H*.7,1,M(shade(WD.walnut,.08)),1);legs(g,W*.9,D*.8,H*.12,metM('#333'),4,1.5);return [g,D]}
    if(st==='glass'){D=Math.min(W*.45,35);box(g,0,0,-D/2,W,H,D,M(WD.walnut),2);box(g,0,H*.08,1,W*.86,H*.84,1,glassM(),.5);for(let r=1;r<4;r++)box(g,0,H*r/4,-D/2,W*.86,1.5,D*.8,glassM(),.3);for(let r=0;r<3;r++)for(let i=0;i<3;i++)sph(g,-W*.25+i*W*.25,H*(r/4+.07)+4,-D/2,3.5,glossM(['#ff9ec4','#ffd23f','#9fd4ff'][(r+i)%3]));return [g,D]}
    /* 서랍장 */
    D=Math.min(W*.45,35);const c=st==='dresserP'?'#ffd6ea':WD.oak;box(g,0,H*.06,-D/2,W,H*(st==='dresserP'?.55:.94),D,M(c),2);const hh=st==='dresserP'?H*.55:H*.94,n=3;for(let i=0;i<n;i++){box(g,0,H*.06+hh*(i/n)+2,1,W*.9,hh/n-4,1,M(shade(c,.06)),1);sph(g,0,H*.06+hh*((i+.5)/n),2.5,2,metM('#c9a646'))}legs(g,W*.9,D*.8,H*.06,M(shade(c,-.2)),4,1.6);
    if(st==='dresserP'){box(g,0,H*.62,-D+4,W*.6,H*.36,3,M('#ffffff'),3);box(g,0,H*.65,-D+5.8,W*.5,H*.3,.5,M('#dff4ff',{roughness:.05,metalness:.6}),1)}return [g,D]}
  if(k==='tv'||k==='wtv'){D=10;const big=+p[1]||32;box(g,0,H*.25,-4,W,H*.72,4,M('#121218',{roughness:.2}),1);box(g,0,H*.28,-1.8,W*.95,H*.66,.5,M('#1d2a4a',{roughness:.1,emissive:new T.Color('#2a4a8a'),emissiveIntensity:.35}),.2);cyl(g,0,0,-4,W*.12,W*.14,H*.04,metM('#555'),20);box(g,0,0,-4,5,H*.27,3,metM('#555'),.5);return [g,D]}
  if(k==='fr'){D=Math.min(W*.8,45);const c=p[1]==='fr'?'#dfe3ea':'#f2f4f7';box(g,0,0,-D/2,W,H,D,metM(c),3);box(g,0,H*.62,1,W*.96,1,1,M('#b9c0c9'),.3);if(p[1]!=='1'){box(g,0,0,1.2,1,H*.98,1,M('#b9c0c9'),.2)}for(const s of (p[1]==='1'?[1]:[-1,1]))box(g,s*W*.12,H*.4,2.5,2,H*.3,2,metM('#9aa0aa'),.5);return [g,D]}
  if(k==='washer'||k==='dryer'){D=W*.9;box(g,0,0,-D/2,W,H,D,M('#f2f4f7',{roughness:.3}),3);add(g,torG(W*.28,2.5),metM('#b9c0c9'),0,H*.42,1,{});add(g,cylG(W*.26,W*.26,1,28),M(k==='dryer'?'#3a3f5c':'#7fc8ff',{roughness:.05,transparent:true,opacity:.8}),0,H*.42,.5,{r:[PI/2,0,0]});box(g,0,H*.85,1,W*.8,H*.08,1,M('#cfd6e0'),.5);return [g,D]}
  if(k==='vac'){D=W;cyl(g,0,0,-D/2,W*.5,W*.5,H*.8,M('#2b2a30',{roughness:.3}),28);cyl(g,0,H*.8,-D/2,W*.2,W*.2,1,glowM('#4fd1ff'),20);return [g,D]}
  if(k==='ac'){D=W*.6;box(g,0,0,-D/2,W,H,D,M('#f5f7fa',{roughness:.35}),4);for(let i=0;i<5;i++)box(g,0,H*.6+i*3,1,W*.7,1,1,M('#cfd6e0'),.2);return [g,D]}
  if(k==='speaker'){D=W*.8;box(g,0,0,-D/2,W,H,D,M('#2b2a30'),2);for(const y of [.3,.72])cyl(g,0,H*y,1,W*.3,W*.3,2,M('#555'),20,{r:[PI/2,0,0]});return [g,D]}
  if(k==='piano'){if(p[1]==='up'){D=W*.4;box(g,0,0,-D/2,W,H,D,M('#1d1a1f',{roughness:.2}),2);box(g,0,H*.5,4,W*.96,3,10,M('#fff'),.5);for(let i=0;i<14;i++)box(g,-W*.44+i*W*.067,H*.53,6,2,2,6,M('#111'),.2);return [g,D]}
    const c=p[1]==='gold'?'#d4a82c':'#141216',m=p[1]==='gold'?metM(c):M(c,{roughness:.15});D=Math.min(W*.85,90);add(g,G('pg',()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(.5,0);s.lineTo(.5,.45);s.bezierCurveTo(.5,1,-.1,1,-.2,.75);s.bezierCurveTo(-.3,.55,-.5,.6,-.5,.45);s.closePath();const gg=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false,curveSegments:12});gg.rotateX(PI/2);return gg}),m,0,H*.6,0,{s:[W,1,D]});
    box(g,0,H*.55,-D*.2,W*.9,H*.05,D*.05,m,1);box(g,0,H*.6,2,W*.95,3,8,M('#fff'),.5);legs(g,W*.8,D*.6,H*.6,m,4,2.5);add(g,G('plid',()=>new T.PlaneGeometry(1,1)),M(c,{roughness:.15,side:T.DoubleSide}),0,H*.95,-D*.55,{s:[W*.9,D*.8,1],r:[-1.1,0,0]});return [g,D]}
  if(k==='aqua'){D=W*.45;box(g,0,0,-D/2,W,H*.35,D,M(WD.walnut),2);box(g,0,H*.35,-D/2,W,H*.6,D,M('#7fd6ff',{roughness:.05,transparent:true,opacity:.45}),1,{cs:false});for(let i=0;i<4;i++)sph(g,-W*.3+i*W*.2,H*(.5+(i%2)*.15),-D*.4,4,glossM(['#ff8a3d','#ffd23f','#ff5c8a','#4aa8ff'][i]),[1.4,.8,.6],12);box(g,0,H*.95,-D/2,W+2,H*.05,D+2,M('#2b2a30'),1);return [g,D]}
  if(k==='fire'){D=W*.35;box(g,0,0,-D/2,W,H,D,M('#c9b8a6',{roughness:.9}),2);box(g,0,H*.1,1,W*.6,H*.55,1,M('#2a1a14'),2);for(let i=0;i<3;i++)add(g,conG(6-i,18-i*3,8),glowM(['#ff6a1f','#ffb020','#ffe066'][i]),-8+i*8,H*.25,-D*.1,{cs:false});box(g,0,H*.92,-D/2,W+6,H*.08,D+4,M('#8a6e58'),1);return [g,D]}
  if(k==='lamp'){const st=p[1];
    if(st==='arc'){D=W*.4;cyl(g,-W*.35,0,-D/2,8,9,4,metM('#333'),20);add(g,G('arc',()=>new T.TorusGeometry(1,.012,6,30,PI*.55)),metM('#333'),-W*.35+W*.4,H*.5,-D/2,{s:[W*.4,H*.5,W*.4],r:[0,0,PI*.25]});add(g,G('dome',()=>new T.SphereGeometry(1,20,10,0,PI*2,0,PI/2)),M('#2b2a30',{side:T.DoubleSide}),W*.35,H*.88,-D/2,{s:[12,10,12]});sph(g,W*.35,H*.82,-D/2,4,glowM('#fff3c4'));return [g,D]}
    D=W*.8;const tall=st==='tri';if(tall){for(let i=0;i<3;i++){const a=i/3*PI*2;add(g,cylG(1,1,H*.8,6),M(WD.walnut),Math.sin(a)*5,H*.4,-D/2+Math.cos(a)*5,{r:[Math.cos(a)*.12,0,-Math.sin(a)*.12]})}}else cyl(g,0,0,-D/2,W*.2,W*.25,H*.55,glossM('#ffb3cc'),16);
    cyl(g,0,tall?H*.72:H*.55,-D/2,W*.35,W*.45,H*(tall?.28:.4),M('#fff4dc',{emissive:new T.Color('#ffe0a0'),emissiveIntensity:.5,roughness:.8}),20);return [g,D]}
  if(k==='pend'){D=W;cyl(g,0,H*.4,-D/2,.6,.6,H*.6,M('#222'),6);add(g,G('dome',()=>new T.SphereGeometry(1,20,10,0,PI*2,0,PI/2)),M('#2b2a30',{side:T.DoubleSide}),0,H*.4,-D/2,{s:[W*.5,H*.35,W*.5]});sph(g,0,H*.32,-D/2,4,glowM('#fff3c4'));return [g,D]}
  if(k==='chand'){D=W*.8;const gm=p[1]==='g'?metM('#d4a82c'):metM('#dfe6ef');cyl(g,0,H*.6,-D/2,.6,.6,H*.4,gm,6);add(g,torG(W*.36,1.4),gm,0,H*.45,-D/2,{r:[PI/2,0,0]});for(let i=0;i<8;i++){const a=i/8*PI*2;sph(g,Math.sin(a)*W*.36,H*.5,-D/2+Math.cos(a)*W*.3,3,glowM('#fff3c4'));if(p[1]==='c')add(g,conG(2,7,6),M('#ffffff',{roughness:.05,transparent:true,opacity:.7}),Math.sin(a)*W*.3,H*.3,-D/2+Math.cos(a)*W*.25,{r:[PI,0,0],cs:false})}return [g,D]}
  if(k==='clock'&&p[1]==='g'){D=W*.6;box(g,0,0,-D/2,W,H,D,M(WD.walnut,{roughness:.35}),2);cyl(g,0,H*.75,1,W*.32,W*.32,2,M('#fff8e6'),24,{r:[PI/2,0,0]});box(g,0,H*.12,1,W*.5,H*.45,1,M('#2a1a14'),1);sph(g,0,H*.25,1.8,W*.12,metM('#d4a82c'),[1,1,.3]);return [g,D]}
  if(k==='plant'||(k==='y'&&['round','apple','cherry','pine','palm','bush','olive'].includes(p[1]))||k==='bonsai'){const st=p[1];const yard=k==='y';D=Math.min(W*.8,yard?80:40);const pot=!yard;
    if(pot)cyl(g,0,0,-D/2,W*.22,W*.17,H*.24,M(st==='olive'||st==='palm'?'#e8e2d8':'#c96f4a',{roughness:.7}),20);const by=pot?H*.24:0;
    if(st==='cactus'){add(g,G('cac',()=>new T.CapsuleGeometry(1,1,8,12)),M('#3f9e5a'),0,by+H*.38,-D/2,{s:[W*.16,H*.25,W*.16]});add(g,G('cac',()=>null),M('#3f9e5a'),W*.17,by+H*.42,-D/2,{s:[W*.08,H*.1,W*.08]});return [g,D]}
    if(st==='mon'||st==='olive'||st==='palm'&&!yard){cyl(g,0,by,-D/2,1.5,1.5,H*.35,M('#6b4a2b'),6);for(let i=0;i<9;i++){const a=i*2.4,r=W*.22;sph(g,Math.cos(a)*r*.8,by+H*(.38+(i%3)*.14),-D/2+Math.sin(a)*r*.5,W*(st==='olive'?.12:.18),M(st==='olive'?'#7a9a5a':'#2f8f4e',{roughness:.6}),[1,.55,1],12)}return [g,D]}
    if(st==='pine'){cyl(g,0,0,-D/2,3,4,H*.2,M('#6b4a2b'),8);for(let i=0;i<3;i++)cyl(g,0,H*(.15+i*.25),-D/2,0.01,W*(.5-i*.12),H*.4,M('#2f7a4a'),14);return [g,D]}
    if(st==='palm'){add(g,cylG(2.5,4,H*.75,8),M('#9a6b3f'),0,H*.37,-D/2,{r:[0,0,.08]});for(let i=0;i<7;i++){const a=i/7*PI*2;add(g,G('frond',()=>new T.SphereGeometry(1,12,8)),M('#2f9e5a'),W*.03+Math.cos(a)*W*.2,H*.78,-D/2+Math.sin(a)*W*.15,{s:[W*.22,2.5,W*.07],r:[0,-a,-.35]})}return [g,D]}
    /* 둥근 나무·덤불 */
    const leaf=st==='cherry'?'#ffb3cc':st==='bush'?'#3f9e5a':'#3f9e5a';if(st!=='bush')cyl(g,0,0,-D/2,W*.06,W*.09,H*.45,M('#7a5236'),10);
    const cy=st==='bush'?H*.45:H*.66,cr=st==='bush'?Math.min(W,H)*.48:W*.36;for(let i=0;i<6;i++){const a=i*2.1;sph(g,Math.cos(a)*cr*.45,cy+Math.sin(i*1.3)*cr*.25,-D/2+Math.sin(a)*cr*.3,cr*.62,M(leaf,{roughness:.8}),[1,.9,1],14)}
    if(st==='apple')for(let i=0;i<7;i++){const a=i*2.6;sph(g,Math.cos(a)*cr*.7,cy+Math.sin(i*1.7)*cr*.45,-D/2+cr*.55,cr*.08,glossM('#e63946'),[1,1,1],10)}return [g,D]}
  if(k==='vase'){D=W*.8;const c=['#f1ede6','#2f6fd6','#e8b4c8'][+p[1]||0];add(g,G('vase',()=>new T.LatheGeometry([[0,0],[.35,0],[.45,.3],[.3,.75],[.22,.9],[.28,1]].map(q=>new T.Vector2(q[0],q[1])),24)),glossM(c),0,0,-D/2,{s:[W,H*.55,W]});for(let i=0;i<5;i++){const a=i*1.3;cyl(g,Math.cos(a)*3,H*.5,-D/2+Math.sin(a)*2,.5,.5,H*.3,M('#3f9e5a'),4);sph(g,Math.cos(a)*5,H*.82+i%2*3,-D/2+Math.sin(a)*3,4,glossM(['#ff5c8a','#ffd23f','#ff9ec4','#b59cff','#ffffff'][i]),[1,1,1],10)}return [g,D]}
  if(k==='teddy'||k==='bigted'||k==='bear'){D=W*.8;const m=M('#c98d5f',{roughness:.9});const s=Math.min(W,H);sph(g,0,s*.28,-D/2,s*.3,m,[1,1,.85]);sph(g,0,s*.7,-D/2,s*.24,m);for(const x of [-1,1]){sph(g,x*s*.17,s*.88,-D/2,s*.08,m);sph(g,x*s*.28,s*.35,-D/2+s*.08,s*.1,m);sph(g,x*s*.14,s*.08,-D/2+s*.14,s*.1,m)}sph(g,0,s*.66,-D/2+s*.2,s*.08,M('#f1d3b5'));for(const x of [-1,1])sph(g,x*s*.08,s*.74,-D/2+s*.2,s*.025,glossM('#2a2036'));return [g,D]}
  if(k==='toybox'){D=W*.6;box(g,0,0,-D/2,W,H*.7,D,M('#ff9f1c'),3);box(g,0,H*.7,-D/2,W+2,H*.08,D+2,M('#e63946'),2);sph(g,-W*.2,H*.85,-D/2,W*.12,glossM('#2f9bff'));box(g,W*.15,H*.75,-D/2,W*.2,W*.2,W*.2,M('#ffd23f'),1);return [g,D]}
  if(k==='globe'){D=W*.7;cyl(g,0,0,-D/2,W*.25,W*.3,H*.06,M(WD.walnut),20);cyl(g,0,0,-D/2,1.2,1.2,H*.45,metM('#d4a82c'),6);sph(g,0,H*.68,-D/2,W*.32,M('#4aa8ff',{roughness:.35}),[1,1,1],24);add(g,torG(W*.36,1),metM('#d4a82c'),0,H*.68,-D/2,{r:[0,0,.4]});return [g,D]}
  if(k==='trophy'){D=W*.6;const m=metM('#ffc83d');box(g,0,0,-D/2,W*.6,H*.15,W*.4,M('#3a2a1a'),1);cyl(g,0,H*.15,-D/2,2,2,H*.3,m,8);cyl(g,0,H*.45,-D/2,W*.35,W*.15,H*.4,m,20);for(const s of [-1,1])add(g,torG(W*.12,1.5),m,s*W*.36,H*.7,-D/2,{});return [g,D]}
  if(k==='cat'||k==='dog'||(k==='y'&&p[1]==='dog')){if(k==='y'){D=W*.8;box(g,0,0,-D/2,W,H*.6,D,M('#c96f4a'),2);add(g,G('roof',()=>{const s=new T.Shape();s.moveTo(-.6,0);s.lineTo(0,.5);s.lineTo(.6,0);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),M('#7d2338'),0,H*.6,-D/2,{s:[W,H*.8,D*1.05]});box(g,0,0,1,W*.35,H*.42,1,M('#2a1a14'),5);return [g,D]}
    D=W*.7;const c=k==='cat'?'#ffb877':'#e8c9a0',m=M(c,{roughness:.85}),s=Math.min(W,H);sph(g,0,s*.3,-D/2,s*.3,m,[1.2,.9,1]);sph(g,s*.18,s*.62,-D/2+s*.05,s*.24,m);if(k==='cat'){for(const x of [-1,1])add(g,conG(s*.08,s*.16,8),m,s*.18+x*s*.12,s*.84,-D/2+s*.05,{})}else{for(const x of [-1,1])sph(g,s*.18+x*s*.2,s*.6,-D/2+s*.05,s*.08,M(shade(c,-.3)),[.6,1.3,.6])}for(const x of [-1,1])sph(g,s*.18+x*s*.08,s*.66,-D/2+s*.27,s*.03,glossM('#2a2036'));add(g,G('tail',()=>new T.TorusGeometry(1,.15,8,16,PI)),m,-s*.35,s*.45,-D/2,{s:[s*.18,s*.18,s*.18],r:[0,0,PI*.3]});return [g,D]}
  if(k==='xmas'){D=W*.8;cyl(g,0,0,-D/2,W*.18,W*.2,H*.12,M('#c96f4a'),16);for(let i=0;i<3;i++)cyl(g,0,H*(.1+i*.25),-D/2,.01,W*(.48-i*.11),H*.38,M('#2f7a4a'),16);add(g,G('st5',()=>{const s=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.45:1;i?s.lineTo(Math.cos(a)*r,Math.sin(a)*r):s.moveTo(Math.cos(a)*r,Math.sin(a)*r)}const e=new T.ExtrudeGeometry(s,{depth:.3,bevelEnabled:false});e.center();return e}),glowM('#ffd23f'),0,H*.95,-D/2,{s:[6,6,6]});
    for(let i=0;i<10;i++){const a=i*2.3,y=H*(.2+(i%5)*.13);sph(g,Math.cos(a)*W*(.4-(i%5)*.07),y,-D/2+Math.sin(a)*W*.3,2.5,glossM(['#e63946','#ffd23f','#2f9bff','#ffffff'][i%4]),[1,1,1],10)}return [g,D]}
  if(k==='balloon'){D=W*.6;for(let i=0;i<3;i++){const x=(i-1)*W*.25,y=H*(.7+(i%2)*.15);cyl(g,x*.3,0,-D/2,.3,.3,y,M('#999'),4);sph(g,x,y,-D/2,W*.18,glossM(['#ff5c7a','#ffd23f','#4aa8ff'][i]),[1,1.15,1],20)}return [g,D]}
  if(k==='guitar'){D=12;sph(g,0,H*.18,-6,W*.4,glossM('#c8752a'),[1,1.1,.3]);sph(g,0,H*.38,-6,W*.3,glossM('#c8752a'),[1,1,.3]);box(g,0,H*.42,-5,W*.12,H*.5,3,M('#4a2f18'),.5);cyl(g,0,H*.22,-3,W*.1,W*.1,1,M('#2a1a14'),16,{r:[PI/2,0,0]});return [g,D]}
  if(k==='scope'){D=W*.6;for(let i=0;i<3;i++){const a=i/3*PI*2;add(g,cylG(1,1,H*.55,6),M('#3a3f5c'),Math.sin(a)*6,H*.27,-D/2+Math.cos(a)*6,{r:[Math.cos(a)*.2,0,-Math.sin(a)*.2]})}add(g,cylG(4,5,W*.9,16),glossM('#e8ecf5'),0,H*.65,-D/2,{r:[0,0,1.1]});return [g,D]}
  if(k==='fount'||(k==='y'&&(p[1]==='fount'||p[1]==='bath'))){D=W*.7;const st=M('#d8d3cc',{roughness:.7}),wa=M('#7fd6ff',{roughness:.05,transparent:true,opacity:.75});cyl(g,0,0,-D/2,W*.48,W*.5,H*.18,st,28);cyl(g,0,H*.16,-D/2,W*.44,W*.44,1,wa,28);cyl(g,0,H*.18,-D/2,3,4,H*.4,st,10);cyl(g,0,H*.55,-D/2,W*.22,W*.15,H*.1,st,20);if(p[1]!=='bath')add(g,conG(4,H*.35,10),wa,0,H*.8,-D/2,{cs:false});return [g,D]}
  if(k==='y'){const st=p[1];D=Math.min(W*.7,80);
    if(st==='hedge'){box(g,0,0,-D/2,W,H,D*.6,M('#3f8f4e',{roughness:.9}),6);return [g,D]}
    if(['flr','fly','flp','tulip','sunfl'].includes(st)){D=W*.6;const c={flr:'#ff5c7a',fly:'#ffd23f',flp:'#b59cff',tulip:'#ff5c8a',sunfl:'#ffc83d'}[st];const n=st==='sunfl'?2:6;for(let i=0;i<n;i++){const x=-W*.38+i*(W*.76/(n-1||1)),hh=H*(st==='sunfl'?.85:.6+(i%2)*.15);cyl(g,x,0,-D/2+(i%2)*6,.7,.7,hh,M('#3f9e5a'),5);sph(g,x,hh,-D/2+(i%2)*6,st==='sunfl'?W*.2:4,glossM(c),[1,st==='sunfl'?1:.9,st==='sunfl'?.4:1],12);if(st==='sunfl')sph(g,x,hh,-D/2+2,W*.09,M('#6b3f1f'),[1,1,.4])}return [g,D]}
    if(st==='veg'){box(g,0,0,-D/2,W,H*.25,D,M('#6b4a2b',{roughness:.95}),2);for(let i=0;i<6;i++)sph(g,-W*.38+i*W*.15,H*.35,-D/2+(i%2)*8-4,5,M(i%2?'#2f9e5a':'#ff8a3d'),[1,1.3,1],10);return [g,D]}
    if(st==='swing'){D=W*.5;const m=M('#c8955c');for(const s of [-1,1]){add(g,cylG(1.5,1.5,H,8),m,s*W*.45,H/2,-D/2-8,{r:[.2,0,0]});add(g,cylG(1.5,1.5,H,8),m,s*W*.45,H/2,-D/2+8,{r:[-.2,0,0]})}box(g,0,H*.97,-D/2,W,3,3,m,.5);for(const s of [-1,1])cyl(g,s*W*.15,H*.3,-D/2,.4,.4,H*.66,M('#777'),4);box(g,0,H*.27,-D/2,W*.4,3,10,M('#e63946'),1);return [g,D]}
    if(st==='slide'){D=W*.4;box(g,-W*.3,0,-D/2,W*.25,H*.65,D,M('#ffd23f'),2);add(g,rbox(W*.75,3,D*.8,1),M('#ff5c7a',{roughness:.3}),W*.08,H*.35,-D/2,{r:[0,0,-.55]});return [g,D]}
    if(st==='tramp'){D=W*.8;cyl(g,0,H*.35,-D/2,W*.48,W*.48,3,M('#2b2a30'),28);add(g,torG(W*.48,2),M('#2f9bff'),0,H*.42,-D/2,{r:[PI/2,0,0]});for(let i=0;i<4;i++){const a=i/4*PI*2+.4;cyl(g,Math.sin(a)*W*.45,0,-D/2+Math.cos(a)*W*.35,1.2,1.2,H*.38,metM('#aaa'),6)}return [g,D]}
    if(st==='pool'){D=W*.6;cyl(g,0,0,-D/2,W*.5,W*.5,H*.55,M('#4aa8ff',{roughness:.4}),32);cyl(g,0,H*.5,-D/2,W*.46,W*.46,1,M('#9fe6ff',{roughness:.05,transparent:true,opacity:.85}),32);add(g,torG(W*.5,3),M('#ff5c8a'),0,H*.56,-D/2,{r:[PI/2,0,0]});return [g,D]}
    if(st==='sand'){box(g,0,0,-D/2,W,H*.35,D,M('#c8955c'),2);box(g,0,H*.3,-D/2,W*.9,H*.1,D*.85,M('#f2d68a',{roughness:1}),3);add(g,conG(6,10,10),M('#e8c56a'),W*.2,H*.4,-D/2,{});return [g,D]}
    if(st==='seesaw'){D=W*.3;add(g,conG(6,H*.45,4),M('#2f9bff'),0,H*.22,-D/2,{});add(g,rbox(W,3,10,1),M('#ffd23f'),0,H*.5,-D/2,{r:[0,0,.15]});return [g,D]}
    if(st==='tent'){D=W*.6;add(g,G('tentg',()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(0,1);s.lineTo(.5,0);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),M('#ff8a3d',{roughness:.8}),0,0,-D/2,{s:[W,H,D]});add(g,G('tentd',()=>{const s=new T.Shape();s.moveTo(-.5,0);s.lineTo(0,1);s.lineTo(.5,0);s.closePath();return new T.ShapeGeometry(s)}),M('#7a2a10'),0,0,.4,{s:[W*.35,H*.6,1],cs:false});return [g,D]}
    if(st==='ball'){D=W;sph(g,0,H*.5,-D/2,Math.min(W,H)*.5,glossM('#ff5c7a'),[1,1,1],24);return [g,D]}
    if(st==='bench'||st==='table'){const m=M('#c8955c');D=W*.45;if(st==='table'){box(g,0,H*.62,-D/2,W,4,D,m,1);for(const s of [-1,1])box(g,0,H*.32,-D/2+s*D*.7,W,3,D*.3,m,1)}else{box(g,0,H*.4,-D/2,W,3,D*.6,m,1);box(g,0,H*.45,-D*.8,W,H*.45,3,m,1)}legs(g,W*.9,D*.7,st==='table'?H*.62:H*.4,metM('#555'),3,1.5);return [g,D]}
    if(st==='lamp'){D=W;cyl(g,0,0,-D/2,1.6,1.6,H*.85,metM('#3a3f5c'),8);box(g,0,H*.82,-D/2,W*.7,H*.14,W*.7,glowM('#fff3c4'),2);add(g,conG(W*.5,H*.08,4),metM('#3a3f5c'),0,H*.97,-D/2,{r:[0,PI/4,0]});return [g,D]}
    if(st==='mail'){D=W*.6;cyl(g,0,0,-D/2,1.5,1.5,H*.6,M('#7a5236'),6);box(g,0,H*.6,-D/2,W,H*.35,D,M('#2f9bff',{roughness:.4}),4);box(g,W*.45,H*.75,-D/2,2,H*.2,2,M('#e63946'),.5);return [g,D]}
    if(st==='pond'){D=W*.6;cyl(g,0,0,-D/2,W*.5,W*.5,2,M('#7a8a9a'),28,{s:[1,1,.6]});cyl(g,0,1,-D/2,W*.44,W*.44,1.5,M('#4aa8ff',{roughness:.05}),28,{s:[1,1,.6]});return [g,D]}
    if(st==='gnome'){D=W;cyl(g,0,0,-D/2,W*.32,W*.38,H*.45,M('#2f9bff'),16);sph(g,0,H*.5,-D/2,W*.25,M('#f3c99a'));sph(g,0,H*.42,-D/2+W*.12,W*.2,M('#ffffff'),[1,1.2,.8]);add(g,conG(W*.3,H*.45,16),M('#e63946'),0,H*.75,-D/2,{});return [g,D]}
    if(st==='bbq'){D=W*.6;add(g,G('bbqd',()=>new T.SphereGeometry(1,20,10,0,PI*2,PI/2,PI/2)),M('#2b2a30',{roughness:.3,side:T.DoubleSide}),0,H*.6,-D/2,{s:[W*.4,H*.3,W*.4]});for(let i=0;i<3;i++){const a=i/3*PI*2;add(g,cylG(1,1,H*.6,6),metM('#555'),Math.sin(a)*W*.25,H*.3,-D/2+Math.cos(a)*W*.2,{})}box(g,0,H*.6,-D/2,W*.7,1,W*.6,metM('#888'),.3);return [g,D]}
    if(st==='stones'){D=W*.5;for(let i=0;i<4;i++)sph(g,-W*.35+i*W*.23,2,-D/2+(i%2)*6,W*.12,M('#b9b2a8',{roughness:.9}),[1,.3,.8],12);return [g,D]}
    if(st==='snow'){D=W*.8;const m=M('#ffffff',{roughness:.6});const s=Math.min(W,H);sph(g,0,s*.22,-D/2,s*.25,m);sph(g,0,s*.56,-D/2,s*.18,m);sph(g,0,s*.8,-D/2,s*.13,m);add(g,conG(s*.03,s*.12,8),M('#ff8a3d'),0,s*.8,-D/2+s*.17,{r:[PI/2,0,0]});add(g,torG(s*.14,s*.03),M('#e63946'),0,s*.68,-D/2,{r:[PI/2,0,0]});return [g,D]}
    if(st==='well'){D=W*.7;cyl(g,0,0,-D/2,W*.4,W*.4,H*.35,M('#a89a8a',{roughness:.9}),20);cyl(g,0,H*.33,-D/2,W*.34,W*.34,1,M('#2a4a8a',{roughness:.1}),20);for(const s of [-1,1])cyl(g,s*W*.38,H*.35,-D/2,1.6,1.6,H*.45,M('#7a5236'),6);add(g,G('roof',()=>{const s=new T.Shape();s.moveTo(-.6,0);s.lineTo(0,.5);s.lineTo(.6,0);s.closePath();const e=new T.ExtrudeGeometry(s,{depth:1,bevelEnabled:false});e.translate(0,0,-.5);return e}),M('#7d2338'),0,H*.78,-D/2,{s:[W,H*.4,D]});return [g,D]}
  }
  if(k==='bowl'){D=W;cyl(g,0,0,-D/2,W*.5,W*.38,H,glossM('#ff9ec4'),24);cyl(g,0,H-1,-D/2,W*.44,W*.44,1,M('#c98a4f'),24);return [g,D]}
  if(k==='massage'){D=W*.7;box(g,0,0,-D/2,W*.9,H*.4,D,M('#2b2a30',{roughness:.4}),5);box(g,0,H*.35,-D+8,W*.8,H*.6,12,M('#3a3d48',{roughness:.4}),6,{r:[-.25,0,0]});for(const s of [-1,1])box(g,s*W*.4,H*.3,-D/2,W*.14,H*.3,D,M('#2b2a30',{roughness:.4}),5);return [g,D]}
  if(k==='comp'){D=W*.6;box(g,0,0,-D/2,W,H*.55,D,M(WD.white),1.5);box(g,0,H*.55,-D*.75,W*.55,H*.4,3,M('#1d1a1f',{roughness:.2}),1);box(g,0,H*.6,-D*.75+1.7,W*.5,H*.32,.5,M('#1d2a4a',{emissive:new T.Color('#2f6fd6'),emissiveIntensity:.5}),.2);box(g,0,H*.55,-D*.3,W*.45,1.5,10,M('#e5e0d8'),.5);return [g,D]}
  if(k==='record'){D=W*.6;box(g,0,0,-D/2,W,H*.75,D,M(WD.walnut),2);box(g,0,H*.75,-D/2,W*.9,H*.08,D*.9,M('#2b2a30'),1);cyl(g,-W*.1,H*.83,-D/2,W*.3,W*.3,1,M('#111',{roughness:.2}),28);return [g,D]}
  if(k==='console'){D=W*.6;box(g,0,0,-D/2,W,H*.6,D,M('#2b2a30',{roughness:.3}),3);box(g,W*.25,H*.6,-D/2,W*.3,H*.15,D*.4,M('#e63946'),3);box(g,-W*.25,H*.6,-D/2,W*.3,H*.15,D*.4,M('#2f9bff'),3);return [g,D]}
  if(k==='statue'){D=W*.6;box(g,0,0,-D/2,W*.7,H*.35,W*.5,M('#e8e2d8',{roughness:.5}),1);sph(g,0,H*.55,-D/2,W*.25,M('#f2efe9',{roughness:.4}),[1,1.1,1]);sph(g,0,H*.82,-D/2,W*.18,M('#f2efe9',{roughness:.4}));return [g,D]}
  }catch(e){console.warn('model',id,e)}
  return null}
/* ---------- 원래 그림을 세워 쓰기 (모형이 없는 물건) ---------- */
const TXC=new Map();
function artTex(id,w,h,svgInner,done){const k=id;let t=TXC.get(k);if(t){if(t.ready)return t.tex;t.cb.push(done);return t.tex}
  const cv=document.createElement('canvas'),s=2;cv.width=Math.max(4,Math.ceil(w*s));cv.height=Math.max(4,Math.ceil(h*s));const tex=new T.CanvasTexture(cv);tex.colorSpace=T.SRGBColorSpace;t={tex,ready:false,cb:[done]};TXC.set(k,t);
  let defs='';try{const d=document.getElementById('hdefs');if(d)defs=d.innerHTML.replace(/^<svg[^>]*>|<\/svg>$/g,'')}catch(e){}
  const src=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w*s}" height="${h*s}" viewBox="0 0 ${w} ${h}">${defs}${svgInner}</svg>`;
  const img=new Image();img.onload=()=>{const c=cv.getContext('2d');c.drawImage(img,0,0,cv.width,cv.height);tex.needsUpdate=true;t.ready=true;t.cb.forEach(f=>{try{f()}catch(e){}});t.cb=[]};img.onerror=()=>{t.ready=true};img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(src);return tex}
function standee(id,W,H,w,h,svg){const g=new T.Group();const tex=artTex(id,w,h,svg,()=>draw());const m=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.45,roughness:.7,side:T.DoubleSide});
  const p=new T.Mesh(G('plane',()=>new T.PlaneGeometry(1,1)),m);p.scale.set(W,H,1);p.position.set(0,H/2,-2);p.castShadow=true;p.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tex,alphaTest:.45});g.add(p);return [g,6]}
/* ---------- 방 그리기 ---------- */
let host=null,svgEl=null,ROOM=null,SEL=-1,objs=[],raf=0,selRing=null;
function svgBox(){const r=svgEl.getBoundingClientRect(),hr=host.getBoundingClientRect(),m=svgEl.getScreenCTM();if(!m||!r.width)return null;
  const toSvg=(px,py)=>[(px-m.e)/m.a,(py-m.f)/m.d];const [xl,yt]=toSvg(r.left,r.top),[xr,yb]=toSvg(r.right,r.bottom);return {r,hr,xl,xr,yt,yb}}
function place(obj,o){const it=HOUSE.IT[o.id]||HOUSE.IT.me;const [w,h]=HOUSE.art(o.id);
  if(it.anc==='ceil'){const Zc=12,s=sc(Zc),top=EYE-(8-CY)*(CZ-Zc)/F;obj.position.set(CX+(o.x-CX)/s,top-h/s,Zc);const f=1/s;obj.scale.set(o.f?-f:f,f,f);return}
  const yy=Math.max(WH,Math.min(RH+4,o.y)),Z=Math.max(0,CZ-EYE*F/(yy-CY)),s=sc(Z),k=HOUSE.depth(o.y);const X=CX+(o.x-CX)/s;
  obj.position.set(X,0,Z);const f=k/s;obj.scale.set(o.f?-f:f,f,f)}
function build(){items.clear();objs=[];if(!ROOM)return;const list=ROOM.items||[];
  list.forEach((o,k)=>{const it=HOUSE.IT[o.id]||HOUSE.IT.me;if(it.anc==='wall'||it.flat)return;let [w,h,svg]=HOUSE.art(o.id);let r=null;
    if(o.id==='me'){try{const eq=window.__h3dEq||PR.eq;const u=K.png(Object.assign({},eq.bg?Object.assign({},eq,{bg:'none'}):eq),window.__h3dG||PR.gender,formOf(eq),'full',256);const img=new Image();img.src=u;
        const tex=new T.Texture(img);tex.colorSpace=T.SRGBColorSpace;img.onload=()=>{tex.needsUpdate=true;draw()};const mm=new T.MeshStandardMaterial({map:tex,transparent:true,alphaTest:.4,roughness:.7});const p=new T.Mesh(G('plane',()=>new T.PlaneGeometry(1,1)),mm);const S=h*1.25;p.scale.set(S,S,1);p.position.set(0,S/2-S*.04,0);p.castShadow=true;p.customDepthMaterial=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:tex,alphaTest:.4});const gg=new T.Group();gg.add(p);r=[gg,4]}catch(e){}}
    else r=model(o.id,w,h);
    if(!r)r=standee(o.id,w,h,w,h,svg);
    const [grp]=r;grp.userData.k=k;place(grp,o);if(grp.traverse)grp.traverse(m=>{if(m.isMesh&&m.castShadow===undefined)m.castShadow=true});items.add(grp);objs[k]=grp});
  /* 고른 물건 표시 */
  if(SEL>=0&&objs[SEL]){const o=list[SEL],[w]=HOUSE.art(o.id);const ring=new T.Mesh(torG(Math.max(10,w*.55),1.6),new T.MeshBasicMaterial({color:'#ffd43b'}));ring.rotation.x=PI/2;ring.position.y=1;const g=new T.Group();g.add(ring);g.position.copy(objs[SEL].position);g.scale.set(Math.abs(objs[SEL].scale.x),1,Math.abs(objs[SEL].scale.z));g.position.z-=Math.min(w*.25,30)*Math.abs(objs[SEL].scale.z);items.add(g);selRing=g}else selRing=null}
function draw(){if(raf)return;raf=requestAnimationFrame(()=>{raf=0;drawNow()})}
function drawNow(){{if(!host||!svgEl||!document.body.contains(svgEl))return;const b=svgBox();if(!b)return;
  const W=Math.round(b.r.width),H=Math.round(b.r.height),dpr=Math.min(2,devicePixelRatio||1);
  CV.style.left=(b.r.left-b.hr.left)+'px';CV.style.top=(b.r.top-b.hr.top)+'px';CV.style.width=W+'px';CV.style.height=H+'px';
  if(CV.width!==Math.round(W*dpr)||CV.height!==Math.round(H*dpr)){R.setPixelRatio(dpr);R.setSize(W,H,false)}
  const n=10;cam.projectionMatrix.makePerspective(n*(b.xl-CX)/F,n*(b.xr-CX)/F,n*(CY-b.yt)/F,n*(CY-b.yb)/F,n,4000);cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  const yard=!!(ROOM&&ROOM.yard);backP.visible=leftP.visible=rightP.visible=!yard;hemi.intensity=yard?1.3:1.15;
  R.render(scene,cam)}}
K.room=function(cv,rm,sel){try{host=cv;svgEl=cv.querySelector('svg.hroom,svg#hrsvg');if(!svgEl)return;ROOM=rm;SEL=sel;if(getComputedStyle(cv).position==='static')cv.style.position='relative';cv.appendChild(CV);build();draw()}catch(e){console.warn(e)}};
K.roomMove=function(k,o){const g=objs[k];if(!g)return;place(g,o);if(selRing&&SEL===k){selRing.position.copy(g.position);selRing.position.z-=Math.min(HOUSE.art(o.id)[0]*.25,30)*Math.abs(g.scale.z)}draw()};
K.room3d=true;
/* ---------- 가게 그림: 가구를 입체 사진으로 ---------- */
const TS=new T.Scene();TS.add(new T.HemisphereLight(0xfff8ef,0xa99bc9,1.25));
const tsun=new T.DirectionalLight(0xfff1dc,2.2);tsun.position.set(260,520,420);tsun.castShadow=true;tsun.shadow.mapSize.set(512,512);Object.assign(tsun.shadow.camera,{left:-160,right:160,top:160,bottom:-160,near:50,far:1600});tsun.shadow.bias=-.002;tsun.shadow.radius=3;TS.add(tsun,tsun.target);
const tfill=new T.DirectionalLight(0xdfe9ff,.55);tfill.position.set(-300,200,400);TS.add(tfill);
const tgr=new T.Mesh(new T.PlaneGeometry(2000,2000),new T.ShadowMaterial({opacity:.22}));tgr.rotation.x=-PI/2;tgr.receiveShadow=true;TS.add(tgr);
const tcam=new T.PerspectiveCamera(26,4/3,1,6000);const TC=new Map(),TQ=[];let tBusy=0;
function thumbOf(id){if(TC.has(id))return TC.get(id);let url=null;try{const it=HOUSE.IT[id];if(!it||it.flat||it.anc==='wall')return null;const [w,h]=HOUSE.art(id);const r=model(id,w,h);if(r){const g=r[0];
    TS.add(g);g.updateMatrixWorld(true);const bb=new T.Box3().setFromObject(g),c=bb.getCenter(new T.Vector3()),sz=bb.getSize(new T.Vector3());tgr.position.y=bb.min.y+.2;
    const rad=Math.max(sz.x*.62,sz.y*.8,sz.z*.6,8),d=rad/Math.sin(13*PI/180)*1.02;const dir=new T.Vector3(.38,.42,1).normalize();tcam.position.copy(c).addScaledVector(dir,d);tcam.lookAt(c);tcam.updateProjectionMatrix();
    tsun.target.position.copy(c);tsun.position.copy(c).add(new T.Vector3(260,520,420));
    R.setPixelRatio(1);R.setSize(200,150,false);R.render(TS,tcam);url=CV.toDataURL('image/png');TS.remove(g)}}catch(e){url=null}TC.set(id,url);return url}
function tPump(){tBusy=0;if(!TQ.length)return;const t0=performance.now();while(TQ.length&&performance.now()-t0<40){const [el,id]=TQ.shift();if(!document.body.contains(el))continue;let u=null;try{u=thumbOf(id)}catch(e){console.warn('h3d',e)}if(u){el.innerHTML='<img class="h3dimg" alt="" src="'+u+'">'}}
  try{drawNow()}catch(e){console.warn('h3d',e)}if(TQ.length){tBusy=1;setTimeout(tPump,30)}}
K.thumbQ=function(el,id){if(!el)return;if(TC.has(id)){const u=TC.get(id);if(u)el.innerHTML='<img class="h3dimg" alt="" src="'+u+'">';return}TQ.push([el,id]);if(!tBusy){tBusy=1;setTimeout(tPump,0)}};
addEventListener('resize',()=>draw());
})();
