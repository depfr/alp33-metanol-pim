/* ===== Bab 6 · Mesin WebGL untuk model 3D pabrik =====
   Dirakit menjadi lib/pabrik3d.js (lihat README). Posisi peralatan sama dengan j17_bim.js; ukuran ilustratif, bukan dimensi desain.
   Semua tekstur dibuat di kode, tanpa berkas gambar. */
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {EffectComposer} from 'three/examples/jsm/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/examples/jsm/postprocessing/RenderPass.js';
import {GTAOPass} from 'three/examples/jsm/postprocessing/GTAOPass.js';
import {UnrealBloomPass} from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/examples/jsm/postprocessing/OutputPass.js';

const PI=Math.PI,TAU=PI*2;
const acak=b=>()=>(b=(b*16807)%2147483647)/2147483647;
const R=acak(20261);

/* ---------- tekstur prosedural ---------- */
function derau(n,sel,benih){const r=acak(benih),g=Array.from({length:sel*sel},()=>r()),o=new Float32Array(n*n),s=t=>t*t*(3-2*t);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const fx=x/n*sel,fy=y/n*sel,x0=fx|0,y0=fy|0,tx=s(fx-x0),ty=s(fy-y0),x1=(x0+1)%sel,y1=(y0+1)%sel;
  o[y*n+x]=(g[y0*sel+x0]*(1-tx)+g[y0*sel+x1]*tx)*(1-ty)+(g[y1*sel+x0]*(1-tx)+g[y1*sel+x1]*tx)*ty}return o}
const fbm=(n,s,b,ok=4)=>{const o=new Float32Array(n*n);let a=.5,t=0;for(let k=0;k<ok;k++){const d=derau(n,Math.min(n,s<<k),b+k*13);for(let i=0;i<o.length;i++)o[i]+=d[i]*a;t+=a;a*=.5}for(let i=0;i<o.length;i++)o[i]/=t;return o};
let ANI=4;
function tex(n,f,m,{data=false}={}){const c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');f(x,n);const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/m,1/m);t.anisotropy=ANI;if(!data)t.colorSpace=T.SRGBColorSpace;return t}
const titik=(x,n,fn)=>{const d=x.createImageData(n,n);for(let i=0;i<n*n;i++){const v=fn(i%n,i/n|0,i);d.data[i*4]=v[0];d.data[i*4+1]=v[1];d.data[i*4+2]=v[2];d.data[i*4+3]=v[3]==null?255:v[3]}x.putImageData(d,0,0)};
function tekstur(){
 const N=512,a=fbm(N,4,3,6),b=fbm(N,16,9,5),h=fbm(N,64,21,3);
 const X={};
 X.beton=tex(N,(x,n)=>{titik(x,n,(u,v,i)=>{const k=178+(a[i]-.5)*70+(h[i]-.5)*34;return[k,k*.985,k*.95]});x.strokeStyle='rgba(60,58,54,.75)';x.lineWidth=2;for(const p of[0,n/2]){x.beginPath();x.moveTo(p+1,0);x.lineTo(p+1,n);x.moveTo(0,p+1);x.lineTo(n,p+1);x.stroke()}
  for(let i=0;i<14;i++){const g=x.createRadialGradient(0,0,0,0,0,30);g.addColorStop(0,'rgba(50,44,38,.22)');g.addColorStop(1,'rgba(50,44,38,0)');x.save();x.translate(R()*n,R()*n);x.scale(1,.4+R());x.fillStyle=g;x.fillRect(-30,-30,60,60);x.restore()}},10);
 X.betonB=tex(N,(x,n)=>{titik(x,n,(u,v,i)=>{const k=150+(b[i]-.5)*60+(h[i]-.5)*60;return[k,k,k]});x.fillStyle='#222';for(const p of[0,n/2]){x.fillRect(p,0,3,n);x.fillRect(0,p,n,3)}},10,{data:true});
 X.aspal=tex(N,(x,n)=>titik(x,n,(u,v,i)=>{const k=66+(a[i]-.5)*34+(R()-.5)*26;return[k,k*1.01,k*1.03]}),12);
 X.rumput=tex(N,(x,n)=>titik(x,n,(u,v,i)=>{const q=a[i]*.6+b[i]*.4,k=.96+(h[i]-.5)*.34+(R()-.5)*.14;return[(92+q*44)*k,(116+q*30)*k,(56+q*26)*k]}),22);
 X.kerikil=tex(256,(x,n)=>{x.fillStyle='#8d877c';x.fillRect(0,0,n,n);for(let i=0;i<5200;i++){const k=105+R()*95;x.fillStyle=`rgb(${k},${k*.96},${k*.88})`;x.beginPath();x.ellipse(R()*n,R()*n,1.2+R()*2.4,1+R()*1.6,R()*3,0,7);x.fill()}},4);
 const alur=(x,n,by,bx,ac,dasar)=>{x.fillStyle=dasar;x.fillRect(0,0,n,n)};
 /* isolasi aluminium: gelang 1 m dengan sambungan berselang */
 X.alu=tex(N,(x,n)=>{const p=n/4;titik(x,n,(u,v,i)=>{const r=v/p|0,s=((u+(r%2)*n/4)/(n/2)|0),t=((r*7+s*13)%5)*4;const k=205+t+(a[i]-.5)*26+(h[i]-.5)*12;return[k,k*1.005,k*1.015]});
  for(let r=0;r<4;r++){x.fillStyle='rgba(40,46,54,.6)';x.fillRect(0,r*p,n,2.4);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(0,r*p+2.6,n,1.6);for(let s=0;s<2;s++){x.fillStyle='rgba(60,66,74,.5)';x.fillRect((s*n/2+(r%2)*n/4)%n,r*p,2,p)}}
  for(let i=0;i<36;i++){const X0=R()*n,y0=R()*n,l=30+R()*120,g=x.createLinearGradient(0,y0,0,y0+l);g.addColorStop(0,'rgba(96,78,58,.2)');g.addColorStop(1,'rgba(96,78,58,0)');x.fillStyle=g;x.fillRect(X0,y0,2+R()*5,l)}},4);
 X.aluB=tex(N,(x,n)=>{const p=n/4;titik(x,n,(u,v,i)=>{const q=(v%p)/p,k=120+Math.sin(q*PI)*46+(b[i]-.5)*26;return[k,k,k]});x.fillStyle='#000';for(let r=0;r<4;r++)x.fillRect(0,r*p,n,3)},4,{data:true});
 /* pelat tangki: las horizontal dan vertikal, noda hujan */
 X.pelat=tex(N,(x,n)=>{titik(x,n,(u,v,i)=>{const k=232+(a[i]-.5)*22;return[k,k*.998,k*.985]});const p=n/4;for(let r=0;r<4;r++){x.fillStyle='rgba(95,100,104,.4)';x.fillRect(0,r*p,n,1.6);for(let s=0;s<2;s++)x.fillRect((s*n/2+r*n*.17)%n,r*p,1.4,p)}
  for(let i=0;i<60;i++){const X0=R()*n,y0=R()*n,l=50+R()*210,g=x.createLinearGradient(0,y0,0,y0+l);g.addColorStop(0,'rgba(120,92,62,.17)');g.addColorStop(1,'rgba(120,92,62,0)');x.fillStyle=g;x.fillRect(X0,y0,1.5+R()*6,l)}},8);
 /* dinding dan atap bergelombang */
 X.gelom=tex(256,(x,n)=>titik(x,n,(u,v,i)=>{const s=.5+.5*Math.sin(u/n*TAU*8),k=206+s*38+(a[(v*2*N+u*2)]-.5)*26;return[k,k,k]}),2.4);
 X.gelomB=tex(256,(x,n)=>titik(x,n,u=>{const s=Math.pow(.5+.5*Math.sin(u/n*TAU*8),.6)*255;return[s,s,s]}),2.4,{data:true});
 /* casing tungku: panel berpengaku */
 X.panel=tex(N,(x,n)=>{titik(x,n,(u,v,i)=>{const k=214+(a[i]-.5)*48+(h[i]-.5)*16;return[k,k*.985,k*.96]});const p=n/4;x.fillStyle='rgba(66,58,48,.55)';for(let r=0;r<4;r++){x.fillRect(r*p,0,3,n);x.fillRect(0,r*p,n,3)}for(let r=0;r<4;r++)for(let s=0;s<4;s++)for(let q=1;q<8;q++){x.beginPath();x.arc(r*p+q*p/8,s*p+8,1.3,0,7);x.fill()}
  for(let i=0;i<70;i++){const X0=R()*n,y0=R()*n,l=30+R()*150,g=x.createLinearGradient(0,y0,0,y0+l);g.addColorStop(0,'rgba(128,74,36,.34)');g.addColorStop(1,'rgba(128,74,36,0)');x.fillStyle=g;x.fillRect(X0,y0,1.5+R()*6,l)}},8);
 X.panelB=tex(N,(x,n)=>{x.fillStyle='#808080';x.fillRect(0,0,n,n);const p=n/4;x.fillStyle='#fff';for(let r=0;r<4;r++){x.fillRect(r*p,0,7,n);x.fillRect(0,r*p,n,7)}},8,{data:true});
 X.kisi=tex(128,(x,n)=>{x.fillStyle='#2a3036';x.fillRect(0,0,n,n);x.fillStyle='#98a2aa';for(let i=0;i<n;i+=16)x.fillRect(i,0,5,n);for(let i=0;i<n;i+=32)x.fillRect(0,i,n,4)},1);
 X.jalusi=tex(128,(x,n)=>{for(let i=0;i<8;i++){const g=x.createLinearGradient(0,i*16,0,i*16+16);g.addColorStop(0,'#e7eef0');g.addColorStop(.55,'#9fb0b4');g.addColorStop(1,'#39474c');x.fillStyle=g;x.fillRect(0,i*16,n,16)}},2.4);
 X.jendela=tex(128,(x,n)=>{x.fillStyle='#20303f';x.fillRect(0,0,n,n);const g=x.createLinearGradient(0,0,n,n);g.addColorStop(0,'rgba(150,190,215,.55)');g.addColorStop(.5,'rgba(60,90,115,.2)');g.addColorStop(1,'rgba(130,170,200,.4)');x.fillStyle=g;x.fillRect(0,0,n,n);x.fillStyle='#e7ebee';x.fillRect(0,0,6,n);x.fillRect(n-6,0,6,n)},1.6);
 /* riak air → normal map */
 {const q=fbm(N,6,55,6);X.air=tex(N,(x,n)=>titik(x,n,(u,v)=>{const g=(i,j)=>q[((j+n)%n)*n+(i+n)%n],dx=(g(u+1,v)-g(u-1,v))*9,dy=(g(u,v+1)-g(u,v-1))*9,m=1/Math.hypot(dx,dy,1);return[127+127*-dx*m,127+127*-dy*m,127+127*m]}),34,{data:true})}
 X.daun=tex(256,(x,n)=>{for(let i=0;i<260;i++){const r=Math.sqrt(R())*n*.46,t=R()*TAU,k=.55+R()*.6;x.fillStyle=`rgb(${98*k|0},${138*k|0},${60*k|0})`;x.save();x.translate(n/2+Math.cos(t)*r,n/2+Math.sin(t)*r);x.rotate(R()*TAU);x.beginPath();x.ellipse(0,0,10+R()*7,3.6+R()*3,0,0,7);x.fill();x.restore()}},1);
 X.pelepah=tex(256,(x,n)=>{x.strokeStyle='#6f7b3a';x.lineWidth=5;x.beginPath();x.moveTo(0,n/2);x.lineTo(n,n/2);x.stroke();for(let i=6;i<n;i+=5){const l=n*.46*Math.sin(Math.min(1,(i+30)/n*1.1)*PI*.86+.2),k=.7+R()*.5;x.strokeStyle=`rgb(${84*k|0},${122*k|0},${46*k|0})`;x.lineWidth=3;for(const s of[-1,1]){x.beginPath();x.moveTo(i,n/2);x.lineTo(i+22,n/2+s*l);x.stroke()}}},1);
 X.asap=tex(128,(x,n)=>{for(let i=0;i<26;i++){const r=n*(.1+R()*.16),a0=R()*TAU,d=R()*n*.24,cx=n/2+Math.cos(a0)*d,cy=n/2+Math.sin(a0)*d,g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,'rgba(255,255,255,.17)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)}},1);
 X.sinar=tex(128,(x,n)=>{const g=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);g.addColorStop(0,'#fff');g.addColorStop(.12,'rgba(255,255,255,.75)');g.addColorStop(.35,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,n,n)},1);
 X.asap.repeat.set(1,1);X.sinar.repeat.set(1,1);X.daun.repeat.set(1,1);X.pelepah.repeat.set(1,1);
 return X}

/* ---------- geometri: digabung per objek dan per material ---------- */
let G=null;
const grup=(nama)=>G={nama,m:new Map()};
const _m=new T.Matrix4(),_q=new T.Quaternion(),_e=new T.Euler(),_p=new T.Vector3(),_s=new T.Vector3(1,1,1),UP=new T.Vector3(0,1,0);
function put(mat,g,x=0,y=0,z=0,rx=0,ry=0,rz=0,q){_m.compose(_p.set(x,y,z),q||_q.setFromEuler(_e.set(rx,ry,rz)),_s);g.applyMatrix4(_m);
 for(const k of Object.keys(g.attributes))if(!['position','normal','uv'].includes(k))g.deleteAttribute(k);
 if(!g.index)g.setIndex([...Array(g.attributes.position.count).keys()]);
 if(!G.m.has(mat))G.m.set(mat,[]);G.m.get(mat).push(g)}
const uvk=(g,fn)=>{const u=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<u.count;i++){const[a,b]=fn(n.getX(i),n.getY(i),n.getZ(i));u.setXY(i,u.getX(i)*a,u.getY(i)*b)}return g};
/* y = dasar benda */
const box=(m,x,y,z,w,h,d,ry=0)=>put(m,uvk(new T.BoxGeometry(w,h,d),(nx,ny)=>Math.abs(nx)>.5?[d,h]:Math.abs(ny)>.5?[w,d]:[w,h]),x,y+h/2,z,0,ry,0);
const seg=r=>r>4?56:r>2?40:r>.9?24:r>.35?14:8;
const cyl=(m,x,y,z,r,h,r2=r,tutup=true,s)=>put(m,uvk(new T.CylinderGeometry(r2,r,h,s||seg(Math.max(r,r2)),1,!tutup),(nx,ny)=>Math.abs(ny)>.9?[r*2,r*2]:[TAU*r,h]),x,y+h/2,z);
const tidur=(m,x,y,z,r,l,ax='x',s)=>put(m,uvk(new T.CylinderGeometry(r,r,l,s||seg(r)),(nx,ny)=>Math.abs(ny)>.9?[r*2,r*2]:[TAU*r,l]),x,y,z,ax==='z'?PI/2:0,0,ax==='x'?PI/2:0);
const kubah=(m,x,y,z,r,t,turun)=>{const g=new T.SphereGeometry(r,seg(r),10,0,TAU,0,PI/2);g.scale(1,t/r,1);uvk(g,()=>[TAU*r,t]);put(m,g,x,y,z,turun?PI:0)};
const kubahT=(m,x,y,z,r,t,ax,s)=>{const g=new T.SphereGeometry(r,seg(r),10,0,TAU,0,PI/2);g.scale(1,t/r,1);put(m,g,x,y,z,ax==='z'?s*PI/2:0,0,ax==='x'?-s*PI/2:0)};
const bar=(m,a,b,r,s=6)=>{const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=v.length();if(l<.01)return;const q=new T.Quaternion().setFromUnitVectors(UP,v.normalize());put(m,new T.CylinderGeometry(r,r,l,s,1),(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,0,0,0,q)};
const balok=(m,a,b,t)=>{const v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=v.length(),q=new T.Quaternion().setFromUnitVectors(UP,v.normalize());put(m,new T.BoxGeometry(t,l,t),(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,0,0,0,q)};
const cincin=(m,x,y,z,r,t,a0=0,a1=TAU)=>put(m,new T.TorusGeometry(r,t,6,Math.max(10,seg(r)),a1-a0).rotateZ(a0).rotateX(PI/2),x,y,z);
/* pipa bersiku dengan belokan halus dan flensa */
function pipa(m,P,r,fl=true){const V=P.map(p=>new T.Vector3(...p)),bd=Math.max(r*2.4,.5);let a=V[0].clone();
 for(let i=1;i<V.length;i++){const d=V[i].clone().sub(V[i-1]),l=d.length();d.normalize();let e=V[i].clone();
  if(i<V.length-1){const k=Math.min(bd,l*.45,V[i+1].distanceTo(V[i])*.45),d2=V[i+1].clone().sub(V[i]).normalize();e=V[i].clone().addScaledVector(d,-k);const s=V[i].clone().addScaledVector(d2,k);
   put(m,new T.TubeGeometry(new T.QuadraticBezierCurve3(e,V[i].clone(),s),7,r,seg(r)));bar(m,a.toArray(),e.toArray(),r,seg(r));
   if(fl&&l>3)for(const[o,w]of[[e,-1]]){const f=o.clone().addScaledVector(d,w*.1);bar(m,f.clone().addScaledVector(d,-.07).toArray(),f.clone().addScaledVector(d,.07).toArray(),r*1.55,seg(r))}a=s}
  else{bar(m,a.toArray(),e.toArray(),r,seg(r));if(fl){bar(m,e.clone().addScaledVector(d,-.18).toArray(),e.toArray(),r*1.6,seg(r))}}}}

export function buat(canvas,{OBJ,L,ZC}){
 const hp=matchMedia('(max-width:760px)').matches||/Android|iPhone|iPad/i.test(navigator.userAgent);
 const gl=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
 gl.outputColorSpace=T.SRGBColorSpace;gl.toneMapping=T.ACESFilmicToneMapping;gl.shadowMap.enabled=true;gl.shadowMap.type=T.PCFSoftShadowMap;gl.shadowMap.autoUpdate=false;
 ANI=Math.min(8,gl.capabilities.getMaxAnisotropy());
 const X=tekstur(),sc=new T.Scene(),cam=new T.PerspectiveCamera(48.13,1,1,2200);
 const std=(c,ro,me,o={})=>new T.MeshStandardMaterial({color:c,roughness:ro,metalness:me,...o});
 const M={
  alu:std('#e6eaee',.36,.82,{map:X.alu,bumpMap:X.aluB,bumpScale:1.1}),aluK:std('#cdb98c',.42,.7,{map:X.alu,bumpMap:X.aluB,bumpScale:1.1}),
  putih:std('#f3f3ee',.48,.08,{map:X.pelat}),bejana:std('#e2e6e8',.4,.45,{map:X.pelat}),
  galv:std('#a9b2b9',.48,.72),rangka:std('#71818b',.58,.35),rangkaH:std('#5f7f73',.6,.3),kuning:std('#e3ab17',.5,.15),
  tungku:std('#b7a98f',.62,.3,{map:X.panel,bumpMap:X.panelB,bumpScale:2}),tungkuG:std('#8f8a82',.6,.35,{map:X.panel,bumpMap:X.panelB,bumpScale:2}),
  cerobong:std('#9aa0a4',.5,.5,{map:X.alu}),merah:std('#b5312a',.5,.15),putihP:std('#f4f4f0',.5,.05),oranye:std('#e2611d',.5,.1),
  biru:std('#1f5f9d',.4,.25),biruM:std('#3f84bd',.42,.25),hijau:std('#2e7d57',.45,.2),hitam:std('#1e2327',.55,.3),gelap:std('#39424a',.6,.4),
  beton:std('#cfccc4',.9,0,{map:X.beton,bumpMap:X.betonB,bumpScale:.8}),betonP:std('#c7c3b8',.88,0,{map:X.beton}),aspal:std('#b9bcc0',.93,0,{map:X.aspal}),marka:std('#e9e4cf',.8,0),
  dinding:std('#e4e0d4',.6,.15,{map:X.gelom,bumpMap:X.gelomB,bumpScale:2.2}),dindingB:std('#b9cad6',.55,.25,{map:X.gelom,bumpMap:X.gelomB,bumpScale:2.2}),atap:std('#4b6079',.5,.4,{map:X.gelom,bumpMap:X.gelomB,bumpScale:2.2}),
  kisi:std('#b4bcc2',.6,.6,{map:X.kisi}),jalusi:std('#d3dde0',.65,.15,{map:X.jalusi}),kaca:std('#ffffff',.08,.65,{map:X.jendela,emissive:'#ffd9a0',emissiveIntensity:0}),
  lampu:new T.MeshStandardMaterial({color:'#fff8e6',emissive:'#ffe2ac',emissiveIntensity:0}),
  pKuning:std('#d6a01f',.42,.2),pPerak:std('#d3d9de',.3,.85),pHijau:std('#3d8f63',.42,.2),pBiru:std('#3a7fb6',.42,.2),pMerah:std('#b8352c',.45,.15),
  lambung:std('#8e2f28',.55,.2),lambungB:std('#1d2e45',.45,.25),dek:std('#7d4036',.7,.1),karet:std('#15171a',.85,0),
  airK:std('#3c7f8e',.12,.1),airL:std('#567a5c',.18,.1),batu:std('#8b8880',.95,0),kerikil:std('#c9c3b6',.97,0,{map:X.kerikil}),
  kulit:std('#6d5a45',.95,0),daun:std('#ffffff',.85,0,{map:X.daun,alphaTest:.45,side:T.DoubleSide}),pelepah:std('#ffffff',.8,0,{map:X.pelepah,alphaTest:.4,side:T.DoubleSide})};
 for(const m of[M.daun,M.pelepah])m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0','1.0'))};
 const LAMP=[],SOROT=[];
 const lampu=(x,y,z,k=1)=>{put(M.lampu,new T.SphereGeometry(.16,8,6),x,y,z);LAMP.push([x,y,z,k,G.util?1:0])};

 /* ---------- bagian peralatan ---------- */
 const pagarLurus=(a,b,h=1.1)=>{const l=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(l/1.8));for(let i=0;i<=n;i++){const t=i/n,x=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t;bar(M.kuning,[x,a[1],z],[x,a[1]+h,z],.035,5)}for(const k of[h,h*.55])bar(M.kuning,[a[0],a[1]+k,a[2]],[b[0],b[1]+k,b[2]],.04,5)};
 const pagarKotak=(x,y,z,w,d)=>{const q=[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]];q.forEach((p,i)=>pagarLurus(p,q[(i+1)%4]))};
 const anjungan=(x,y,z,r,w=1.35,a0=0,a1=TAU)=>{const g=new T.RingGeometry(r+.04,r+w,Math.max(20,seg(r)),1,a0,a1-a0);g.rotateX(-PI/2);const u=g.attributes.uv,p=g.attributes.position;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i),p.getZ(i));const g2=g.clone();g2.index.array.reverse();g2.attributes.normal.array.forEach((v,i,a)=>a[i]=-v);put(M.kisi,g,x,y,z);put(M.kisi,g2,x,y-.06,z);
  const c=(rr,yy,t,m)=>cincin(m,x,yy,z,rr,t,-a1,-a0);c(r+w,y-.05,.09,M.rangka);c(r+w-.05,y+1.1,.04,M.kuning);c(r+w-.05,y+.58,.032,M.kuning);
  const n=Math.max(8,Math.round((r+w)*(a1-a0)/1.5));for(let i=0;i<=n;i++){const t=a0+(a1-a0)*i/n,cx=Math.cos(t),sz=-Math.sin(t);bar(M.kuning,[x+cx*(r+w-.05),y,z+sz*(r+w-.05)],[x+cx*(r+w-.05),y+1.1,z+sz*(r+w-.05)],.035,5);if(i%2===0)bar(M.rangka,[x+cx*r,y-1,z+sz*r],[x+cx*(r+w-.1),y-.08,z+sz*(r+w-.1)],.055,5)}};
 const tangga=(x,z,r,y0,y1,a)=>{const cx=Math.cos(a),sz=Math.sin(a),px=-sz,pz=cx,b=r+.28,w=.26,P=(s,y,o=0)=>[x+cx*(b+o)+px*s,y,z+sz*(b+o)+pz*s];
  bar(M.kuning,P(-w,y0),P(-w,y1+1),.04,5);bar(M.kuning,P(w,y0),P(w,y1+1),.04,5);for(let y=y0+.3;y<y1;y+=.42)bar(M.kuning,P(-w,y),P(w,y),.022,4);
  for(let y=y0+2.4;y<y1;y+=1.25){const q=[P(-w,y),P(-.42,y,.4),P(-.26,y,.78),P(.26,y,.78),P(.42,y,.4),P(w,y)];for(let i=0;i<5;i++)bar(M.kuning,q[i],q[i+1],.024,4)}
  for(const[s,o]of[[-.42,.4],[-.26,.78],[.26,.78],[.42,.4]])bar(M.kuning,P(s,Math.min(y0+2.4,y1),o),P(s,y1,o),.02,4)};
 const nosel=(x,y,z,dx,dy,dz,r,l,m=M.galv)=>{const a=[x,y,z],b=[x+dx*l,y+dy*l,z+dz*l];bar(m,a,b,r,12);bar(m,[b[0]-dx*.22,b[1]-dy*.22,b[2]-dz*.22],b,r*1.65,14)};
 const kolom=(x,z,h,r,m,pl,o={})=>{cyl(M.beton,x,0,z,r*1.5,.7);cyl(M.gelap,x,.7,z,r*1.1,2.4,r);cyl(m,x,3,z,r,h-3);kubah(m,x,h,z,r,r*.5);kubah(M.galv,x,h+.02,z,r*.35,r*.52);
  let s=0,y0=.4;pl.forEach((y,i)=>{const a=(o.a||0)+i*2.2;anjungan(x,y,z,r,1.35,a,a+(i===pl.length-1?TAU:PI*1.35));const t=-(a+.35);tangga(x,z,r,y0,y,t);y0=y;lampu(x+Math.cos(-a-1.6)*(r+1.2),y+2.1,z+Math.sin(-a-1.6)*(r+1.2),.8);
   for(let k=0;k<2;k++){const b=-(a+1+k*1.4);nosel(x+Math.cos(b)*r*.97,y+.9+k*.4,z+Math.sin(b)*r*.97,Math.cos(b),0,Math.sin(b),.26,.75)}});
  /* pipa overhead turun di sisi kolom */
  if(o.oh){const a=o.oh,cx=Math.cos(a),sz=Math.sin(a),d=r+.75;pipa(M.pPerak,[[x,h+r*.45,z],[x,h+r*.5+1.4,z],[x+cx*d,h+r*.5+1.4,z+sz*d],[x+cx*d,o.oy||1.6,z+sz*d]],Math.max(.28,r*.14));for(let y=5;y<h;y+=6)bar(M.rangka,[x+cx*r,y,z+sz*r],[x+cx*d,y,z+sz*d],.07,5)}};
 const drum=(x,y,z,r,l,ax,m,pedestal=true)=>{tidur(m,x,y,z,r,l,ax);for(const s of[-1,1]){const dx=ax==='x'?s*l/2:0,dz=ax==='z'?s*l/2:0;kubahT(m,x+dx,y,z+dz,r,r*.5,ax,s);cincin(M.galv,0,0,0,.001,.001);
   const px=ax==='x'?x+s*l*.3:x,pz=ax==='z'?z+s*l*.3:z;if(pedestal){box(M.betonP,px,0,pz,ax==='x'?.7:r*1.7,Math.max(.3,y-r-.35),ax==='z'?.7:r*1.7);box(M.gelap,px,Math.max(.3,y-r-.35),pz,ax==='x'?.35:r*1.6,.75,ax==='z'?.35:r*1.6)}}
  nosel(x,y+r*.95,z,0,1,0,r*.2,.6);nosel(x+(ax==='x'?l*.3:0),y+r*.95,z+(ax==='z'?l*.3:0),0,1,0,r*.14,.5)};
 const rangka=(x,z,w,d,H,nx,nz,m=M.rangka,silang=true,t=.34)=>{const X0=i=>x-w/2+w*i/nx,Z0=j=>z-d/2+d*j/nz,top=H[H.length-1];
  for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++){balok(m,[X0(i),0,Z0(j)],[X0(i),top,Z0(j)],t);box(M.betonP,X0(i),0,Z0(j),.8,.35,.8)}
  let y0=0;for(const y of H){for(let j=0;j<=nz;j++)balok(m,[X0(0),y,Z0(j)],[X0(nx),y,Z0(j)],t*.85);for(let i=0;i<=nx;i++)balok(m,[X0(i),y,Z0(0)],[X0(i),y,Z0(nz)],t*.85);
   if(silang){for(const j of[0,nz])balok(m,[X0(0),y0,Z0(j)],[X0(1),y,Z0(j)],.14),balok(m,[X0(1),y0,Z0(j)],[X0(0),y,Z0(j)],.14)}y0=y}};
 const lantai=(x,y,z,w,d,pg=true)=>{box(M.kisi,x,y,z,w,.08,d);if(pg)pagarKotak(x,y+.08,z,w-.1,d-.1)};
 const tanggaMiring=(a,b,w=.9)=>{const dx=b[0]-a[0],dz=b[2]-a[2],l=Math.hypot(dx,dz),nx=-dz/l*w/2,nz=dx/l*w/2,n=Math.round((b[1]-a[1])/.24);for(const s of[-1,1]){balok(M.rangka,[a[0]+nx*s,a[1],a[2]+nz*s],[b[0]+nx*s,b[1],b[2]+nz*s],.14);bar(M.kuning,[a[0]+nx*s,a[1]+1,a[2]+nz*s],[b[0]+nx*s,b[1]+1,b[2]+nz*s],.04,5);for(let i=0;i<=3;i++){const t=i/3,p=[a[0]+dx*t+nx*s,a[1]+(b[1]-a[1])*t,a[2]+dz*t+nz*s];bar(M.kuning,p,[p[0],p[1]+1,p[2]],.035,5)}}
  for(let i=1;i<n;i++){const t=i/n;box(M.kisi,a[0]+dx*t,a[1]+(b[1]-a[1])*t,a[2]+dz*t,Math.abs(dx)>Math.abs(dz)?.3:w,.05,Math.abs(dx)>Math.abs(dz)?w:.3)}};
 const gedung=(x,z,w,h,d,{m=M.dinding,atap='datar',lt=1,pintu=true}={})=>{box(M.beton,x,0,z,w+1,.25,d+1);box(m,x,.25,z,w,h-.25,d);
  if(atap==='pelana'){const s=new T.Shape();s.moveTo(-d/2-.6,0);s.lineTo(0,d*.2);s.lineTo(d/2+.6,0);s.lineTo(d/2+.6,-.22);s.lineTo(0,d*.2-.22);s.lineTo(-d/2-.6,-.22);const g=new T.ExtrudeGeometry(s,{depth:w+1.2,bevelEnabled:false});g.rotateY(PI/2);put(M.atap,g,x-w/2-.6,h+.15,z);const t=new T.Shape();t.moveTo(-d/2,0);t.lineTo(0,d*.2-.2);t.lineTo(d/2,0);for(const q of[-1,1]){const gg=new T.ExtrudeGeometry(t,{depth:.1,bevelEnabled:false});gg.rotateY(PI/2);put(m,gg,x+q*(w/2-.05)-.05,h-.05,z)}}
  else{box(M.gelap,x,h,z,w+.3,.5,d+.3);box(M.betonP,x,h+.35,z,w-.6,.2,d-.6);for(let i=0;i<Math.max(1,w/6|0);i++){const ax=x-w/2+3+i*6;box(M.putihP,ax,h+.55,z-d*.15,1.8,1,1.5);cyl(M.hitam,ax,h+1.55,z-d*.15,.55,.06)}}
  for(let l=0;l<lt;l++){const yy=1.5+l*(h-.6)/lt,hh=Math.min(1.7,(h/lt)*.42),n=Math.max(1,Math.round(w/2.6));for(let i=0;i<n;i++){const xx=x-w/2+(i+.5)*w/n;for(const s of[-1,1])box(M.kaca,xx,yy,z+s*(d/2+.03),1.6,hh,.08)}}
  if(pintu){box(M.gelap,x+w*.33,.25,z-d/2-.05,1.3,2.3,.1);box(M.gelap,x+w*.33,2.75,z-d/2-.7,2.4,.12,1.4);lampu(x+w*.33,3.1,z-d/2-.3,.7)}};
 const tiang=(x,z,h=9,a=0)=>{cyl(M.betonP,x,0,z,.35,.5);cyl(M.galv,x,.5,z,.12,h-.5,.07,true,8);const c=Math.cos(a),s=Math.sin(a);bar(M.galv,[x,h,z],[x+c*1.6,h+.3,z+s*1.6],.05,6);box(M.gelap,x+c*1.7,h+.2,z+s*1.7,.7,.14,.35,-a);lampu(x+c*1.7,h+.12,z+s*1.7,1.3)};
 const mobil=(x,z,c,ry=0,truk)=>{const m=c,K=(mm,dx,y,dz,w,h,d)=>{const cs=Math.cos(ry),sn=Math.sin(ry);box(mm,x+dx*cs+dz*sn,y,z-dx*sn+dz*cs,w,h,d,ry)};
  if(truk){K(M.putihP,3.6,.9,0,2,2.3,2.3);K(M.kaca,4.62,1.9,0,.06,.9,2);K(M.gelap,0,.8,0,9.4,.3,1.6);const g=new T.CylinderGeometry(1.15,1.15,6.6,24);g.rotateZ(PI/2);g.rotateY(ry);put(M.pPerak,g,x-1.2*Math.cos(ry),2.2,z+1.2*Math.sin(ry));for(const dx of[-3.6,-2.4,1.2,3.6])for(const dz of[-1,1]){const q=new T.CylinderGeometry(.5,.5,.35,14);q.rotateX(PI/2);q.rotateY(ry);put(M.karet,q,x+dx*Math.cos(ry)+dz*Math.sin(ry),.5,z-dx*Math.sin(ry)+dz*Math.cos(ry))}}
  else{K(m,0,.45,0,4.3,.75,1.75);K(M.kaca,-.1,1.2,0,2.3,.62,1.55);K(m,-.1,1.8,0,2,.08,1.5);for(const dx of[-1.35,1.35])for(const dz of[-.8,.8]){const q=new T.CylinderGeometry(.36,.36,.25,12);q.rotateX(PI/2);q.rotateY(ry);put(M.karet,q,x+dx*Math.cos(ry)+dz*Math.sin(ry),.36,z-dx*Math.sin(ry)+dz*Math.cos(ry))}}};
 const pompa=(x,z,ry=0,m=M.biru)=>{const z2=ry?1:0;box(M.betonP,x,0,z,ry?1.1:2.6,.45,ry?2.6:1.1);tidur(m,x-(z2?0:.55),.95,z-(z2?.55:0),.38,1.1,z2?'z':'x',14);tidur(M.galv,x+(z2?0:.6),.95,z+(z2?.6:0),.46,.5,z2?'z':'x',14);nosel(x+(z2?0:.6),1.2,z+(z2?.6:0),0,1,0,.15,.8)};

 /* ---------- unit ---------- */
 const U={
  rcv(){box(M.beton,-6,.1,0,13,.35,11);drum(-6,2.4,-2.5,1.15,7,'x',M.bejana);drum(-6.5,1.7,1.2,.7,6,'x',M.bejana);
   for(const z of[3.4,4.6]){pipa(M.pKuning,[[-12,1.2,z],[0,1.2,z]],.3);for(const x of[-9.5,-6.5,-3.5]){bar(M.galv,[x-.4,1.2,z],[x+.4,1.2,z],.52,14);bar(M.gelap,[x,1.2,z],[x,2.2,z],.09,6);cincin(M.merah,x,2.2,z,.34,.05)}for(const x of[-11,-5,-1])box(M.betonP,x,.4,z,.5,.5,.8)}
   pipa(M.pKuning,[[-12,1.2,3.4],[-12,1.2,-2.5],[-10.4,2.4,-2.5]],.3);gedung(-9.6,-.2+8.2-.4,3.4,3,2.6,{});gedung(1.6,7.6,4,3.2,3,{m:M.dindingB});lantai(-6,3.8,-2.5,7,1.6);tanggaMiring([-1,0.4,-2.5],[-2.6,3.8,-2.5],.8);for(const x of[-9,-3])for(const z of[-3.2,-1.8])bar(M.rangka,[x,.4,z],[x,3.8,z],.1,6);pagarKotak(-5.5,.1,1.5,17,15.5);lampu(-6,4.6,-1.6)},
  des(){for(const z of[-3.4,3.4]){cyl(M.beton,8,0,z,3,.6);for(let i=0;i<8;i++){const a=i*TAU/8;box(M.gelap,8+Math.cos(a)*1.9,.6,z+Math.sin(a)*1.9,.35,1.9,.35)}kubah(M.alu,8,2.5,z,2,1,true);cyl(M.alu,8,2.5,z,2,8.6);kubah(M.alu,8,11.1,z,2,1);anjungan(8,6.2,z,2,1.2,.4,4.2);anjungan(8,11,z,2,1.2);tangga(8,z,2,.5,11,z<0?-PI*.9:PI*.9);nosel(8,12,z,0,1,0,.32,.8);lampu(8+2.8,12.6,z)}
   lantai(8,11,0,1.6,3.2,false);pipa(M.pPerak,[[8,12.8,-3.4],[8,13.8,-3.4],[8,13.8,-.6],[11.4,13.8,-.6],[11.4,1.6,-.6],[11.4,1.6,3.4],[10,1.6,3.4]],.3);box(M.biru,3.2,.1,6.6,1.6,1.4,1.2);pompa(3,-7);pompa(6.2,-7)},
  smr(){/* kotak radiasi */
   for(const x of[18,22,26,30])for(const z of[-5.5,5.5])box(M.betonP,x,0,z,1,1.6,1);box(M.gelap,24,1.5,0,14.4,.5,12.4);box(M.tungku,24,2,0,14,12,12);
   for(let i=0;i<=7;i++)for(const z of[-6.12,6.12])balok(M.rangka,[17+i*2,0,z],[17+i*2,14.6,z],.28);for(const y of[2,6,10,14])for(const z of[-6.15,6.15])balok(M.rangka,[17,y,z],[31,y,z],.24);for(const z of[-4,0,4])balok(M.rangka,[16.85,0,z],[16.85,14,z],.28);
   for(const y of[5,9])for(const s of[-1,1]){lantai(24,y,s*7,14.6,1.5,false);pagarLurus([16.8,y+.08,s*7.7],[31.2,y+.08,s*7.7]);for(let i=0;i<7;i++){box(M.hitam,18+i*2,y+1.1,s*6.2,.55,.75,.18);tidur(M.galv,18+i*2,y-.9,s*6.5,.24,.7,'z',10)}pipa(M.pKuning,[[17,y-1.5,s*6.7],[31,y-1.5,s*6.7]],.14,false)}
   tanggaMiring([33.4,.1,7],[31.2,5,7]);tanggaMiring([17,5.08,8.3],[21.5,9,8.3]);tanggaMiring([17,.1,-8.3],[23,5,-8.3]);
   /* penthouse dan pipa masuk katalis */
   for(const z of[-4.2,-1.4,1.4,4.2]){pipa(M.pPerak,[[17.6,15.4,z],[30.4,15.4,z]],.26,false);for(let i=0;i<13;i++){bar(M.alu,[18+i,14,z+.5],[18+i,15.8,z+.5],.1,8);bar(M.galv,[18+i,15.7,z+.5],[18+i,15.4,z],.05,5)}}pipa(M.pPerak,[[17.6,15.4,-4.2],[17.6,15.4,4.2]],.36);
   lantai(24,14,0,14.6,12.6);rangka(24,0,14,12,[19],3,1,M.rangka,false,.26);{const s=new T.Shape();s.moveTo(-6.8,0);s.lineTo(0,1.8);s.lineTo(6.8,0);s.lineTo(6.8,-.2);s.lineTo(0,1.6);s.lineTo(-6.8,-.2);const g=new T.ExtrudeGeometry(s,{depth:15.2,bevelEnabled:false});g.rotateY(PI/2);put(M.atap,g,16.4,19.3,0)}
   /* seksi konveksi, saluran gas buang, kipas, cerobong */
   box(M.tungkuG,32.6,9,0,3.4,4,7);rangka(36.4,0,5.4,9,[5,10,15],1,1,M.rangka,true,.3);box(M.tungku,36.4,5,0,5,13,8.4);for(let y=6.5;y<17;y+=1.6)for(const s of[-1,1]){tidur(M.galv,36.4,y,s*4.4,.2,4.6,'x',8)}lantai(36.4,10,5.2,6.4,1.6);lantai(36.4,10,-5.2,6.4,1.6);
   {const g=new T.CylinderGeometry(1.7,4.4,3,4);g.rotateY(PI/4);put(M.tungkuG,g,36.4,19.5,0)}pipa(M.cerobong,[[36.4,21,0],[36.4,23,0],[36.4,23,11]],1.15,false);tidur(M.hijau,36.4,2.2,11,1.7,2.2,'x');pipa(M.cerobong,[[36.4,23,11],[36.4,3.5,11]],1.1,false);
   cyl(M.beton,41.4,0,11.6,3.2,1.2);cyl(M.cerobong,41.4,1.2,11.6,2,44,1.35);pipa(M.cerobong,[[38,2.4,11.2],[41.4,2.4,11.2]],1,false);for(const[y,r]of[[18,1.75],[33,1.5],[43.5,1.38]])anjungan(41.4,y,11.6,r,1.2);tangga(41.4,11.6,1.7,1.2,43.5,.4);cyl(M.merah,41.4,39,11.6,1.47,2.2,1.43,false);cyl(M.putihP,41.4,36.8,11.6,1.51,2.2,1.47,false);cyl(M.merah,41.4,34.6,11.6,1.55,2.2,1.51,false);cincin(M.hitam,41.4,45.2,11.6,1.36,.12);
   for(const p of[[17.2,16.5,-5.6],[30.8,16.5,-5.6],[17.2,16.5,5.6],[30.8,16.5,5.6],[24,7,7.6],[24,7,-7.6],[41.4,45,13.2]])lampu(...p)},
  atr(){cyl(M.beton,46,0,0,4.4,.8);for(let i=0;i<8;i++){const a=i*TAU/8;box(M.gelap,46+Math.cos(a)*2.6,.8,Math.sin(a)*2.6,.5,2.2,.5)}kubah(M.bejana,46,4,0,3,1.6,true);cyl(M.bejana,46,4,0,3,11);cyl(M.bejana,46,15,0,3,2.6,1.5);cyl(M.bejana,46,17.6,0,1.5,2.4);kubah(M.bejana,46,20,0,1.5,.7);cyl(M.galv,46,19.6,0,1.9,.4);for(const y of[4.2,8,12,14.9])cincin(M.galv,46,y,0,3.02,.07);
   anjungan(46,9,0,3,1.4);anjungan(46,15,0,3,1.4);anjungan(46,19,0,1.5,1.8);tangga(46,0,3,.8,15,1.9);tangga(46,0,2.2,15,19,1.2);nosel(46,20.5,0,0,1,0,.45,.9);lampu(50.2,11.2,0);lampu(46,21.2,3);lampu(42,17,0)},
  whb(){rangka(55.4,0,11,6,[4.2],3,1);lantai(55.4,4.25,0,12,7);drum(55.6,6.9,0,1.75,10.5,'x',M.alu,false);for(const x of[51.5,55.6,59.5])box(M.gelap,x,4.3,0,.5,1.4,2.6);for(const x of[50.4,60.8])bar(M.galv,[x-.12,6.9,0],[x+.12,6.9,0],2.05,40);
   rangka(55.6,0,6,4.4,[11],1,1,M.rangka,false,.3);drum(55.6,12.6,0,1.15,7,'x',M.alu,false);for(const x of[53.6,57.6])box(M.gelap,x,11,0,.4,.8,1.8);lantai(55.6,11.05,0,9.4,4.6);for(const[x,s]of[[53,-1],[55.6,-1],[58.2,-1],[54.3,1],[57,1]])pipa(M.alu,[[x,8.5,s*.6],[x,9.8,s*.6],[x,9.8,s*1.6],[x,12.2,s*1.6],[x,12.2,s*1]],.2,false);tanggaMiring([62.2,.1,3],[61,4.2,3]);tangga(60.1,0,.1,4.3,11,0);pipa(M.alu,[[56.6,13.7,0],[56.6,15,0],[56.6,15,5],[56.6,9.2,5],[56.6,9.2,9]],.3);lampu(51,12.8,2);lampu(60,12.8,-2);lampu(55.6,6.2,3.4)},
  cmp(){box(M.beton,68,0,-1,19,.5,12.5);for(const x of[63.5,67.5,72])box(M.betonP,x,.5,-1,2.2,1.6,4.6);box(M.gelap,68,2.1,-1,13.5,.35,4.4);
   tidur(M.biru,65.2,4,-1,1.7,3.6,'x');kubahT(M.biru,63.4,4,-1,1.7,.5,'x',-1);kubahT(M.biru,67,4,-1,1.7,.5,'x',1);tidur(M.biruM,69.2,3.9,-1,1.25,2.6,'x');box(M.hijau,72.8,2.5,-1,3.2,2.5,2.8);tidur(M.galv,67.8,3.9,-1,.35,10,'x');for(const x of[64.2,66.2])nosel(x,5.5,-1,0,1,0,.5,1);nosel(69.2,5,-1,0,1,0,.4,.8);
   rangka(68,-1,18,11.5,[9.5],4,1,M.rangka,false,.36);balok(M.kuning,[59,8.4,-5.6],[77,8.4,-5.6],.4);balok(M.kuning,[59,8.4,3.6],[77,8.4,3.6],.4);box(M.kuning,66.5,8.6,-1,1,.7,9.6);box(M.merah,66.5,7.9,-2,1,.7,1);
   for(const s of[-1,1]){box(M.dindingB,68,6.4,-1+s*5.8,18.4,3.1,.12)}for(const x of[58.85,77.15])box(M.dindingB,x,6.4,-1,.12,3.1,11.5);{const s=new T.Shape();s.moveTo(-6.8,0);s.lineTo(0,2.2);s.lineTo(6.8,0);s.lineTo(6.8,-.2);s.lineTo(0,2);s.lineTo(-6.8,-.2);const g=new T.ExtrudeGeometry(s,{depth:20,bevelEnabled:false});g.rotateY(PI/2);put(M.atap,g,58,9.8,-1);box(M.jalusi,68,11.6,-1,12,.9,1.8);box(M.atap,68,12.5,-1,12.6,.12,2.8)}
   cyl(M.alu,61.4,.5,2.6,.95,5);kubah(M.alu,61.4,5.5,2.6,.95,.5);tidur(M.alu,70,1.4,3,.6,5,'x');for(const x of[61,65,71,75])lampu(x,8.8,-1,1.2)},
  rx(){kolom(80,0,24,3.3,M.alu,[7,13,19,24.2],{a:.5});for(const y of[5,11,17,23])cincin(M.galv,80,y,0,3.34,.09);drum(80,2,6.4,.9,4.6,'x',M.alu);nosel(80,25.4,0,0,1,0,.5,1);pipa(M.alu,[[83.2,6,0],[85,6,0],[85,21.5,0],[83.2,21.5,0]],.34)},
  cool(){rangka(80,-13,15,7.4,[4,7.6],3,1,M.rangkaH);box(M.galv,80,7.6,-13,15.2,1.1,7.6);box(M.jalusi,80,7.65,-13,15.3,1,7.65);for(const d of[-5,0,5]){cyl(M.galv,80+d,8.7,-13,2.15,.9,1.95,false);cyl(M.hitam,80+d,8.95,-13,1.9,.04);for(let i=0;i<6;i++)put(M.gelap,new T.BoxGeometry(1.75,.05,.34).translate(.95,0,0).rotateX(.25),80+d,9.25,-13,0,i*TAU/6);cyl(M.biru,80+d,9,-13,.3,.5);for(const a of[0,PI/2])box(M.galv,80+d,9.62,-13,3.9,.07,.09,a)}
   lantai(80,4.05,-13,15,7.4);for(const s of[-1,1])box(M.kisi,80,8.7,-13+s*4.4,15.4,.08,1),pagarLurus([72.3,8.78,-13+s*4.85],[87.7,8.78,-13+s*4.85]);tanggaMiring([89.6,.1,-11],[87.6,4.1,-11]);for(const x of[75,78,82,85])drum(x,5.4,-13,.45,4.6,'z',M.alu,false);for(const x of[73.2,86.8])lampu(x,10,-9)},
  sep(){cyl(M.beton,90,0,0,2.6,.5);for(let i=0;i<4;i++){const a=PI/4+i*PI/2;box(M.gelap,90+Math.cos(a)*1.6,.5,Math.sin(a)*1.6,.35,1.8,.35)}kubah(M.bejana,90,2.3,0,1.75,.9,true);cyl(M.bejana,90,2.3,0,1.75,7.2);kubah(M.bejana,90,9.5,0,1.75,.9);anjungan(90,6.4,0,1.75,1.2,.2,4.4);anjungan(90,9.6,0,1.75,1.1);tangga(90,0,1.75,.5,9.6,-2.6);nosel(90,10.3,0,0,1,0,.35,.8);tidur(M.galv,91.95,5,0,.12,.6,'x',8);cyl(M.galv,92.2,3.6,0,.12,2.8);lampu(92.6,11.4,0);pompa(93.8,-4);pompa(93.8,-6.2);pompa(93.8,4.4)},
  top(){kolom(101,0,34,2,M.alu,[7,14,21,28,34.2],{a:1.2,oh:PI*.5,oy:3});drum(101,2.2,-5.6,1.15,4.6,'z',M.alu);pipa(M.alu,[[102.9,5,0],[104,5,0],[104,5,-4.5],[101,5,-4.5],[101,3.4,-4.5]],.26)},
  ref(){kolom(112,0,44,2.8,M.alu,[7,14,21,28,36,44.2],{a:2.6,oh:PI*.45,oy:14});rangka(110.5,-9,9,5,[5,10,15],2,1,M.rangkaH);for(const y of[5.05,10.05,15.05])lantai(110.5,y,-9,9.6,5.6);drum(110.5,6.8,-9,1.2,6,'x',M.alu,false);drum(109,11.5,-9,.85,5.4,'x',M.alu,false);drum(112.8,11.5,-9,.85,3,'x',M.alu,false);drum(110.5,16.8,-9,1.1,5.6,'x',M.alu,false);tanggaMiring([116.6,.1,-10.4],[115.2,5,-10.4]);tangga(115.2,-7,.1,5,15,0);pipa(M.alu,[[112,14,3.6],[112,14,5.4],[116.5,14,5.4],[116.5,16.4,5.4],[116.5,16.4,-9],[113.6,16.4,-9]],.34);for(const y of[7,12,17.4]){lampu(106.4,y,-6.6);lampu(114.6,y,-11.4)}pompa(107,-13.6);pompa(110.5,-13.6);pompa(114,-13.6)},
  tank(){const w=[[141,-23.6,43,.4],[141,21.6,43,.4]];w.forEach(([x,z,l])=>box(M.betonP,x,.05,z,l,1.5,.35));for(const x of[119.7,162.3])box(M.betonP,x,.05,-1,.35,1.5,45);box(M.betonP,141,.05,-1,42,1,.3);box(M.kerikil,141,.06,-1,42.4,.08,44.8);
   [[132,-12.4],[150,-12.4],[132,10.4],[150,10.4]].forEach(([x,z],i)=>{cyl(M.betonP,x,.1,z,8,.5);cyl(M.putih,x,.6,z,7.4,12);const g=new T.ConeGeometry(7.5,1.5,56,1,true);put(M.putih,g,x,13.35,z);cincin(M.galv,x,12.6,z,7.45,.1);cincin(M.galv,x,4.6,z,7.43,.05);cincin(M.galv,x,8.6,z,7.43,.05);cyl(M.galv,x,14,z,.5,.5);cyl(M.galv,x+3,13.3,z,.25,1.1);
    for(const[y,t]of[[12.6,.032],[13.7,.04],[13.2,.032]])cincin(M.kuning,x,y,z,7.35,t);for(let k=0;k<30;k++){const a=k*TAU/30;bar(M.kuning,[x+Math.cos(a)*7.35,12.6,z+Math.sin(a)*7.35],[x+Math.cos(a)*7.35,13.7,z+Math.sin(a)*7.35],.034,4)}
    /* tangga spiral */
    const s0=z<0?.3:-2.6,n=46;for(let k=0;k<n;k++){const a=s0+k*.0385,y=.8+k*.257;put(M.kisi,new T.BoxGeometry(.95,.05,.36),x+Math.cos(a)*7.95,y,z+Math.sin(a)*7.95,0,-a);if(k%4===0)bar(M.kuning,[x+Math.cos(a)*8.4,y,z+Math.sin(a)*8.4],[x+Math.cos(a)*8.4,y+1.05,z+Math.sin(a)*8.4],.03,4);if(k<n-1){const b=a+.0385;bar(M.kuning,[x+Math.cos(a)*8.4,y+1.05,z+Math.sin(a)*8.4],[x+Math.cos(b)*8.4,y+1.307,z+Math.sin(b)*8.4],.035,4);bar(M.rangka,[x+Math.cos(a)*8.4,y-.06,z+Math.sin(a)*8.4],[x+Math.cos(b)*8.4,y+.2,z+Math.sin(b)*8.4],.07,4)}}
    const d=z<0?1:-1;pipa(M.pHijau,[[x,1.3,z+d*7.3],[x,1.3,z+d*10]],.3);pipa(M.pMerah,[[x+1.5,.9,z+d*10.4],[x+1.5,.9,z+d*8],[x+1.5,12.2,z+d*7.6]],.11,false);lampu(x-6,14.6,z+d*4)});
   for(const x of[126,141,156]){pompa(x,-3.4,0,M.biru);pompa(x,2,0,M.biru)}for(const z of[-2.4,1])pipa(M.pPerak,[[121,1.5,z],[161,1.5,z]],.26);box(M.beton,141,.1,-.8,10,.25,7);rangka(141,-.8,9,6,[4.6],2,1,M.rangka,false,.24);box(M.atap,141,4.7,-.8,10.4,.14,7.4);lampu(141,4.4,-.8)},
  jetty(){/* trestel dan kepala dermaga */
   box(M.beton,183.5,1,-1,35,.8,4.6);box(M.beton,202,1,-3.4,30,1.1,9.4);for(let x=169;x<=186;x+=5.6)for(const z of[-2.6,.6])cyl(M.betonP,x,-6,z,.5,7.1);for(let x=188.5;x<=216;x+=5.4)for(const z of[-7,-3.4,.4])cyl(M.betonP,x,-6,z,.6,7.1);
   pagarLurus([166.5,1.8,1.2],[187,1.8,1.2]);pagarLurus([187,2.1,1.2],[216.8,2.1,1.2]);for(const x of[190,196,208,214]){box(M.karet,x,-.6,-8.35,1.6,2.6,.7);cyl(M.gelap,x,2.1,-7.3,.3,.7,.38)}
   for(const[z,m,r]of[[.1,M.pHijau,.3],[-.7,M.pPerak,.24],[.8,M.pMerah,.16]]){pipa(m,[[164,2.5,z],[200,2.5,z]],r);}for(let x=168;x<200;x+=4)box(M.rangka,x,1.8,0,.25,.5,2.6);
   /* lengan muat */
   for(const x of[201.4,204,206.6]){cyl(M.putihP,x,2.1,-5.6,.42,8.4);box(M.gelap,x,2.1,-5.6,1.4,.4,1.4);tidur(M.galv,x,10.5,-5.6,.5,1,'x',14);bar(M.putihP,[x,10.5,-5.6],[x,15.4,-9.6],.24,12);bar(M.putihP,[x,15.4,-9.6],[x,5.4,-12.8],.2,12);bar(M.kuning,[x+.35,10.5,-5.6],[x+.35,7.8,-3.2],.16,8);box(M.kuning,x,6.9,-3,1.3,1.2,1.1);nosel(x,5.4,-12.8,0,-1,0,.3,.7)}
   rangka(197.4,-4.6,3,3,[4,7,10],1,1,M.rangka);for(const y of[7.1,10])lantai(197.4,y,-4.6,3.4,3.4);gedung(212,-2,5,3.4,4,{m:M.dindingB});for(const[x,z]of[[189,1],[203,1],[216,1],[176,1]])tiang(x,z,9.4,-PI/2);for(const x of[168,235]){cyl(M.betonP,x+1,-6,-14,1.6,8)}lampu(197.4,11.6,-4.6,1.4)},
  ship(){const bentuk=(L0,L1,w,lc)=>{const s=new T.Shape();s.moveTo(L0,-w*.42);s.quadraticCurveTo(L0-1.2,0,L0,w*.42);s.quadraticCurveTo(L0+2,w/2,L0+6,w/2);s.lineTo(L1-lc,w/2);s.quadraticCurveTo(L1-lc*.3,w*.42,L1,0);s.quadraticCurveTo(L1-lc*.3,-w*.42,L1-lc,-w/2);s.lineTo(L0+6,-w/2);s.quadraticCurveTo(L0+2,-w/2,L0,-w*.42);return s};
   const lam=(m,L0,L1,w,lc,y,h,ke)=>{const g=new T.ExtrudeGeometry(bentuk(L0,L1,w,lc),{depth:h,bevelEnabled:false,curveSegments:18});g.rotateX(-PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/h,k=1-(1-t)*ke;p.setZ(i,p.getZ(i)*k);if(p.getX(i)>20)p.setX(i,20+(p.getX(i)-20)*(1-(1-t)*ke*1.4))}g.computeVertexNormals();put(m,g,200,y,-19.6)};
   lam(M.lambung,-29,31,13,17,-2,2.6,.12);lam(M.lambungB,-29,32.4,13,17,.6,3.6,.04);lam(M.dek,-28.4,31.6,12.5,17,4.2,.12,0);lam(M.lambungB,18,32.6,9.5,12,4.2,1.6,.02);
   box(M.putihP,179.5,4.3,-19.6,11,3,11.4);box(M.putihP,179.2,7.3,-19.6,9,2.8,10.4);box(M.putihP,179,10.1,-19.6,8,2.7,9.6);box(M.putihP,179.6,12.8,-19.6,6,2.5,12.6);for(const[y,w]of[[5.3,11.06],[8.2,9.06],[11,8.06]])for(let i=0;i<6;i++)for(const s of[-1,1])box(M.kaca,175.4+i*1.5,y,-19.6+s*(y<6?5.72:y<9?5.22:4.82),.8,.8,.06);box(M.kaca,182.62,13.6,-19.6,.06,1.1,12);for(const s of[-1,1])box(M.kaca,179.6,13.6,-19.6+s*6.32,5.4,1.1,.06);for(let i=0;i<5;i++)box(M.kaca,185.03-(0),5.4,-23.6+i*2,.06,.9,1);
   for(const[y,w,d]of[[7.3,11.4,11.8],[10.1,9.4,10.8],[12.8,8.4,10]])pagarKotak(179.3,y,-19.6,w,d);box(M.biru,174.6,10,-19.6,3,6,3.4);box(M.hitam,174.6,16,-19.6,3.1,.9,3.5);cyl(M.hitam,174.6,16.9,-19.6,.4,1);cyl(M.putihP,179.6,15.3,-19.6,.2,5);box(M.putihP,179.6,18.6,-19.6,.3,.2,3.2);for(const s of[-1,1]){const g=new T.CapsuleGeometry(.75,3,4,10);g.rotateZ(PI/2);put(M.oranye,g,177,8.6,-19.6+s*6.2)}
   for(let i=0;i<5;i++){const x=189+i*6;for(const s of[-1,1]){box(M.hijau,x,4.3,-19.6+s*3,4.6,.5,3.6);cyl(M.galv,x,4.8,-19.6+s*3,.55,.5);cyl(M.putihP,x+1.6,4.8,-19.6+s*3,.12,2.2)}}for(const z of[-.6,0,.6])pipa(M.pPerak,[[186,5.6,-19.6+z],[217,5.6,-19.6+z]],.17,false);for(let i=0;i<9;i++)box(M.rangka,187+i*3.6,4.3,-19.6,.2,1.2,2);
   for(const x of[201.4,204,206.6]){pipa(M.galv,[[x,5.6,-19.6],[x,5.6,-13.6],[x,5.3,-13.2]],.2)}box(M.kisi,204,4.4,-14.2,9,.4,1.4);cyl(M.kuning,200,4.3,-19.6,.5,6);bar(M.kuning,[200,10,-19.6],[209,12.6,-17],.22,8);for(const s of[-1,1])pagarLurus([186,4.3,-19.6+s*6],[214,4.3,-19.6+s*6]);cyl(M.putihP,226,5.8,-19.6,.2,6);lampu(179.6,20.4,-19.6);lampu(226,11.8,-19.6);lampu(186,12.6,-16);lampu(200,10.6,-19)},
  asu(){box(M.beton,44,.05,36,30,.2,17);box(M.bejana,47,.2,36,7,30,7.4);for(let y=5;y<30;y+=5)cincin(M.galv,0,-50,0,.1,.01);for(const[x,z]of[[43.4,32.2],[50.6,32.2],[43.4,39.8],[50.6,39.8]])balok(M.rangka,[x,0,z],[x,30.4,z],.3);for(const y of[6,12,18,24,30.2]){for(const z of[32.2,39.8])balok(M.rangka,[43.4,y,z],[50.6,y,z],.24);lantai(51.8,y,36,2.2,7.8)}for(let i=0;i<5;i++)tanggaMiring([51.4,i?i*6+.1:.2,i%2?38.6:33.4],[51.4,i===4?30.2:(i+1)*6,i%2?33.6:38.4],.8);pagarKotak(47,30.2,36,7,7.4);lampu(47,32.4,32.4);lampu(52.8,20,36);lampu(52.8,8,36);
   gedung(34.6,36,9,7.4,13,{atap:'pelana',m:M.dindingB});for(const z of[31.4,35,38.6]){cyl(M.alu,41.2,.2,z,1.15,9);kubah(M.alu,41.2,9.2,z,1.15,.6)}cyl(M.putih,55.6,1.2,40,2,9.4);kubah(M.putih,55.6,10.6,40,2,1);for(let i=0;i<4;i++){const a=PI/4+i*PI/2;box(M.gelap,55.6+Math.cos(a)*1.5,0,40+Math.sin(a)*1.5,.35,1.3,.35)}drum(34.6,10.5,36,.9,7,'z',M.alu,false);pipa(M.pBiru,[[41.2,10,31.4],[41.2,11.2,31.4],[41.2,11.2,38.6],[43.6,11.2,38.6]],.28)},
  ctw(){box(M.betonP,74,.1,38,29,1.6,12.4);box(M.airK,74,1.55,38,28.2,.2,11.6);for(let i=0;i<=4;i++)for(const z of[32.6,43.4])box(M.betonP,60.4+i*6.8,1.6,z,.6,9.4,.5);box(M.dindingB,74,5,38,27.6,6,10.4);for(const z of[32.72,43.28])box(M.jalusi,74,1.9,z,27,3,.3);box(M.betonP,74,11,38,28.6,.3,11.4);
   for(let i=0;i<4;i++){const x=63.8+i*6.8;const p=[[2.75,0],[2.55,.7],[2.5,1.4],[2.62,2.3],[2.85,3]].map(q=>new T.Vector2(...q));put(M.biruM,new T.LatheGeometry(p,36),x,11.3,38);put(M.gelap,new T.LatheGeometry(p.slice().reverse().map(v=>new T.Vector2(v.x-.1,v.y)),36),x,11.3,38);for(let k=0;k<8;k++)put(M.putihP,new T.BoxGeometry(2.2,.07,.5).translate(1.2,0,0).rotateX(.3),x,12.6,38,0,k*TAU/8);cyl(M.gelap,x,12.3,38,.4,.6);cincin(M.galv,x,14.3,38,2.86,.06)}
   pagarKotak(74,11.3,38,28.4,11.2);tanggaMiring([90.6,.1,41],[90.6,6,36]);lantai(90.6,6,34.9,1.4,2.2,false);tanggaMiring([90.6,6,34.4],[88.4,11.3,34.4]);pipa(M.pHijau,[[60,2.6,30.6],[90,2.6,30.6]],.65);for(let i=0;i<4;i++)pipa(M.pHijau,[[63.8+i*6.8,2.6,30.6],[63.8+i*6.8,8.6,30.6],[63.8+i*6.8,8.6,32.8]],.36);for(const x of[66,71,76,81]){pompa(x,46.6,1,M.hijau)}for(const x of[60.6,74,87.4])lampu(x,13,32.9)},
  pwr(){gedung(98,38,12,7.4,9,{atap:'pelana'});cyl(M.beton,107.4,0,40,1.8,.6);cyl(M.cerobong,107.4,.6,40,1,19,.85);anjungan(107.4,13,40,.9,1);tangga(107.4,40,.95,.6,13,-.6);tidur(M.alu,104.6,4,42.6,1.5,4.4,'x');box(M.gelap,104.6,.1,42.6,4,2.4,2.4);pipa(M.cerobong,[[104.6,5.4,42.6],[104.6,6.6,42.6],[107.4,6.6,42.6],[107.4,6.6,40.6]],.5,false);
   box(M.kerikil,97.5,.1,47.6,15,.1,7);for(const x of[93,98,103]){box(M.gelap,x,.2,47,2.8,2.5,2);for(const s of[-1,1])for(let i=0;i<5;i++)box(M.rangka,x-1.1+i*.55,.5,47+s*1.25,.1,1.9,.5);for(const d of[-.8,0,.8]){cyl(M.putihP,x+d,2.7,47,.12,1.1);for(let k=0;k<4;k++)cyl(M.dek,x+d,2.8+k*.25,47,.2,.06)}tidur(M.rangka,x,3.1,46,.35,1.8,'x')}for(const x of[90.8,105.2]){balok(M.galv,[x,0,50],[x,8,50],.3)}balok(M.galv,[90.8,8,50],[105.2,8,50],.3);for(const d of[93,98,103])bar(M.hitam,[d,3.8,47],[d,8,50],.03,4);pagarKotak(98,.15,47.6,16.4,7.8);lampu(90.8,8.4,50);lampu(105.2,8.4,50)},
  wtp(){for(const[x,m]of[[120,M.airK],[132,M.airL]]){cyl(M.betonP,x,.05,38,5.4,3.2,5.4,false);cyl(M.betonP,x,.05,38,5.1,3.2,5.1,false,56);cyl(m,x,2.5,38,5.1,.1);cincin(M.betonP,x,3.25,38,5.25,.18);cincin(M.kuning,x,4.3,38,5.4,.04);for(let i=0;i<22;i++){const a=i*TAU/22;bar(M.kuning,[x+Math.cos(a)*5.4,3.2,38+Math.sin(a)*5.4],[x+Math.cos(a)*5.4,4.3,38+Math.sin(a)*5.4],.03,4)}box(M.kisi,x,3.6,38,11,.1,1);pagarLurus([x-5.4,3.7,37.5],[x+5.4,3.7,37.5]);cyl(M.gelap,x,2,38,.6,2.2);lampu(x+5.4,5.4,38)}gedung(126,47,10,4.2,5,{});for(const x of[117,119.6]){cyl(M.biruM,x,.2,47,1.05,5);kubah(M.biruM,x,5.2,47,1.05,.5)}box(M.betonP,135.6,.1,47,6,1.4,4);box(M.airK,135.6,1.3,47,5.6,.15,3.6)},
  flr(){cyl(M.beton,4,0,44,2.2,.6);const h=46,t=y=>2.6*(1-y/h*.55);for(let k=0;k<3;k++){const a=k*TAU/3,P=y=>[4+Math.cos(a)*t(y),y,44+Math.sin(a)*t(y)],b=(k+1)*TAU/3,Q=y=>[4+Math.cos(b)*t(y),y,44+Math.sin(b)*t(y)];bar(M.galv,P(0),P(h-4),.16,8);for(let y=0;y<h-5;y+=3.5){bar(M.galv,P(y),Q(y+3.5),.06,5);bar(M.galv,Q(y),P(y+3.5),.06,5);bar(M.galv,P(y+3.5),Q(y+3.5),.06,5)}}
   cyl(M.galv,4,.6,44,.48,h-2);cyl(M.gelap,4,h-1.4,44,.62,2.2,.7);cincin(M.hitam,4,h+.8,44,.75,.08);anjungan(4,h-5,44,.5,1.8);for(const[y,m]of[[36,M.merah],[38.2,M.putihP],[33.8,M.putihP]])cyl(m,4,y,44,.5,2.2,.5,false);drum(11,2,44,1.1,5,'x',M.bejana);pipa(M.pPerak,[[13.6,2,44],[16,2,44],[16,5.2,44],[16,5.2,15]],.4);pipa(M.pPerak,[[8,2,44],[4.5,2,44]],.4);lampu(4,h-3,45.6)},
  ctl(){gedung(30,-34,20,6.4,10,{lt:1});gedung(52,-34,14,9.6,9.4,{lt:2,m:M.dindingB});gedung(70,-34,13,6,9,{atap:'pelana'});box(M.aspal,40,.12,-43.4,46,.06,6.4);for(let i=0;i<15;i++)box(M.marka,18.5+i*3.1,.19,-43.4,.12,.02,5);const w=[M.putihP,M.gelap,M.merah,M.putihP,M.biru,M.hitam,M.putihP];[0,1,3,4,6,8,9,11,13].forEach((i,k)=>mobil(20+i*3.1,-43.4,w[k%7],PI/2));cyl(M.galv,52,10,-34,.08,7);box(M.kisi,61.5,.15,-30.6,4,.06,10);lampu(52,17,-34,.5)},
  rack(){const z=[7.6,13];for(let x=2;x<=118;x+=7.25){for(const q of z){balok(M.rangka,[x,0,q],[x,11.4,q],.4);box(M.betonP,x,0,q,.95,.5,.95)}for(const y of[4.6,7.8,11])balok(M.rangka,[x,y,7.6],[x,y,13],.36)}for(const q of z)for(const y of[6.2,9.4])balok(M.rangka,[2,y,q],[118,y,q],.26);for(let x=2;x<110;x+=29)for(const q of z){balok(M.rangka,[x,0,q],[x+7.25,6.2,q],.16);balok(M.rangka,[x+7.25,0,q],[x,6.2,q],.16)}
   const b=[[4.95,[[8.2,.2,'pPerak'],[8.8,.26,'pHijau'],[9.6,.36,'pBiru'],[10.5,.26,'pPerak'],[11.2,.18,'pKuning'],[11.8,.26,'alu'],[12.4,.16,'pMerah']]],[8.15,[[8.2,.3,'alu'],[9,.22,'pKuning'],[9.8,.42,'alu'],[10.8,.26,'pPerak'],[11.5,.2,'pHijau'],[12.2,.34,'pPerak']]],[11.35,[[8.3,.36,'alu'],[9.4,.5,'alu'],[10.6,.3,'pPerak']]]];
   for(const[y,r]of b)for(const[q,s,m]of r){pipa(M[m],[[1,y+s,q],[119,y+s,q]],s,false);for(let x=9;x<118;x+=14.5)bar(M[m],[x-.08,y+s,q],[x+.08,y+s,q],s*1.5,12)}
   box(M.gelap,60,11.2,12.2,117,.14,.9);for(let i=0;i<3;i++)bar(M.hitam,[1.5,11.42,11.95+i*.22],[118.5,11.42,11.95+i*.22],.07,5);
   for(const[x,y,q,m]of[[20,8.5,7,M.pKuning],[43,5.2,7,M.pPerak],[60,8.5,7,M.alu],[74,5.2,7,M.pBiru],[88,8.5,7,M.pPerak],[99,5.2,7,M.alu],[108,8.5,7,M.pHijau]])pipa(m,[[x,y,9],[x,y,6.4],[x,1.4,6.4],[x,1.4,4.4]],.2);for(const[x,m]of[[36,M.pBiru],[66,M.pHijau],[78,M.pHijau],[98,M.alu],[120,M.pHijau]])pipa(m,[[Math.min(x,118),8.6,11],[Math.min(x,118),8.6,15],[x,8.6,20],[x,8.6,29],[x,3,29]],.26);for(let x=12;x<118;x+=21)lampu(x,10.4,7.2)}
 };
 /* rute aliran mengikuti pipa (bersiku) */
 const RT={gas:[[[-60,1.4,0],[-14,1.4,0],[-14,1.4,-2.5],[-10.6,2.4,-2.5]],[[-1.9,2.4,-2.5],[1.4,2.4,-2.5],[1.4,13.6,-2.5],[8,13.6,-2.5],[8,13,-3.4]],[[10.1,8,3.4],[14.2,8,3.4],[14.2,8,0],[14.2,15.4,0],[17.6,15.4,0]]],
  syn:[[[39,8,0],[43,8,0]],[[49,6.9,0],[50.3,6.9,0]],[[61,6.9,0],[62.6,6.9,0],[62.6,7.6,0],[65.2,7.6,0],[65.2,7.6,-1],[65.2,5.7,-1]],[[69.2,5.8,-1],[69.2,7.2,-1],[75.4,7.2,-1],[75.4,27.2,-1],[80,27.2,-1],[80,27.2,0],[80,26.2,0]]],
  o2:[[[47,24,32.2],[47,24,20],[47,24,4],[47,24,0],[46,24,0],[46,21.2,0]]],
  mtc:[[[80,3,-3.2],[80,3,-6.2],[73.5,3,-6.2],[73.5,8.1,-6.2],[73.5,8.1,-9.4]],[[86.5,8.1,-9.4],[86.5,8.1,-5],[90,8.1,-5],[90,8.1,-1.7]]],
  rec:[[[90,11,0],[90,13.4,0],[90,13.4,5.6],[61.4,13.4,5.6],[61.4,6.6,5.6],[61.4,6.6,2.6],[61.4,6,2.6]]],
  mtp:[[[91.7,3.4,0],[99,3.4,0]],[[103,3,0],[105.6,3,0],[105.6,9,0],[109.2,9,0]],[[114.8,12,0],[118.2,12,0],[118.2,2.3,0],[118.2,2.3,-.8],[141,2.3,-.8],[163.4,2.3,-.8],[163.4,2.6,-.4],[204,2.6,-.4],[204,2.6,-5.2]],[[204,10.5,-5.6],[204,15.4,-9.6],[204,5.4,-12.8]]],
  prg:[[[101,35.6,0],[101,37.4,0],[101,37.4,4],[101,12.4,4],[101,12.4,9.4],[33,12.4,9.4],[33,12.4,6],[33,10.6,6],[33,10.6,3.5]]],
  co2:[[[57.4,1.2,-30],[57.4,1.2,-14],[57.4,5,-14],[57.4,5,2.6],[60.4,5,2.6]]]};
 const akar=new T.Group();sc.add(akar);const OG={};
 const rakit=g=>{const o=new T.Group();for(const[m,l]of g.m){const x=new T.Mesh(mergeGeometries(l,false),m);l.forEach(q=>q.dispose());x.castShadow=m!==M.lampu&&m!==M.kaca;x.receiveShadow=true;x.matrixAutoUpdate=false;o.add(x)}akar.add(o);return o};
 for(const o of OBJ){if(!U[o.id])continue;grup(o.id).util=o.zona==='Z-7';U[o.id]();OG[o.id]=rakit(G)}
 const AL={};
 for(const l of L){const pl=RT[l.k];if(!pl)continue;grup('pipa-'+l.k).util=l.k==='o2';for(const p of pl)if(!(l.k==='mtp'&&p===pl[3]))pipa({gas:M.pKuning,prg:M.pPerak,co2:M.pPerak,o2:M.pBiru,mtp:M.pHijau}[l.k]||M.alu,p,l.k==='syn'?.46:.32);const o=rakit(G);
  const c=document.createElement('canvas');c.width=64;c.height=4;const q=c.getContext('2d'),gr=q.createLinearGradient(0,0,64,0);gr.addColorStop(0,'rgba(255,255,255,0)');gr.addColorStop(l.d?.28:.12,'rgba(255,255,255,1)');gr.addColorStop(.6,'rgba(255,255,255,1)');gr.addColorStop(.72,'rgba(255,255,255,0)');q.fillStyle=gr;q.fillRect(0,0,64,4);const t=new T.CanvasTexture(c);t.wrapS=T.RepeatWrapping;
  const mk=(op,dt)=>new T.MeshBasicMaterial({color:l.c,map:t,transparent:true,opacity:op,depthWrite:false,depthTest:dt,toneMapped:false,fog:false}),gs=[];
  for(const p of pl)for(let i=1;i<p.length;i++){const v=new T.Vector3().fromArray(p[i]).sub(new T.Vector3().fromArray(p[i-1])),len=v.length(),g=new T.CylinderGeometry(l.k==='syn'?.6:.46,l.k==='syn'?.6:.46,len,8,1,true),u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getY(k)*len/3.2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(UP,v.normalize()));g.translate(...p[i].map((a,k)=>(a+p[i-1][k])/2));gs.push(g)}
  const g=mergeGeometries(gs),f=new T.Group();const a=new T.Mesh(g,mk(.95,true)),b=new T.Mesh(g,mk(.2,false));a.renderOrder=5;b.renderOrder=6;f.add(a,b);sc.add(f);AL[l.k]={o,f,t}}

 /* ---------- lingkungan ---------- */
 const PADS=[[-15,-10,15,12],[16,-10,61,14],[58,-20,95,6],[95,-16,119,6],[-2,30,14,52],[28,28,139,52],[18,-40,80,-27],[0,6,120,14.6]],ROADS=[[-34,15,166,20.5],[-34,-24.6,119,-20],[-34,22.5,145,27.5],[14.6,-46,18,28],[-30,-47,120,-46],[163,-26,166,27]];
 const tanahU=[];
 grup('dasar');PADS.forEach(([a,b,c,d],i)=>{const u=i===4||i===5;if(u)return;box(M.beton,(a+c)/2,-.3,(b+d)/2,c-a,.36+i*.006,d-b)});ROADS.forEach(([a,b,c,d],i)=>{box(M.aspal,(a+c)/2,-.3,(b+d)/2,c-a,.345+i*.005,d-b);const h=c-a>d-b;if(Math.min(c-a,d-b)>3){for(let t=(h?a:b)+2;t<(h?c:d)-3;t+=6)box(M.marka,h?t+1.5:(a+c)/2,.075,h?(b+d)/2:t+1.5,h?3:.16,.01,h?.16:3);}});
 for(let x=-34;x<164;x+=3.2)for(const z of[-50,56])bar(M.galv,[x,0,z],[x,2.6,z],.05,5);for(const z of[-50,56]){for(const y of[.4,1.4,2.5])bar(M.galv,[-34,y,z],[164,y,z],.03,4);box(M.betonP,65,0,z,198,.4,.25)}for(let z=-50;z<56;z+=3.2)if(Math.abs(z-18)>4)bar(M.galv,[-34,0,z],[-34,2.6,z],.05,5);for(const y of[.4,1.4,2.5]){bar(M.galv,[-34,y,-50],[-34,y,14],.03,4);bar(M.galv,[-34,y,22],[-34,y,56],.03,4)}gedung(-31,25.2,4,3,3,{});
 for(let x=-24;x<160;x+=23)tiang(x,21.5,9,-PI/2);for(let x=-24;x<116;x+=23)tiang(x,-25.6,9,PI/2);for(const[x,z]of[[16,-44],[16,24]])tiang(x,z,9,0);for(const x of[2,34,58,92,118])tiang(x,-18.8,8,PI/2);
 mobil(70,16.6,M.putihP,0,true);mobil(-12,18.9,M.merah,PI);mobil(118,-23.4,M.putihP,0,true);mobil(44,-21.2,M.gelap,PI);for(let x=10;x<160;x+=30){cyl(M.merah,x,0,14.9,.16,.9);box(M.merah,x,.6,14.9,.5,.18,.2)}
 for(let i=0;i<5;i++)box([M.biru,M.oranye,M.hijau,M.merah,M.biru][i],-26+i%3*6.6,.1+(i>2?2.6:0),-34,6.1,2.55,2.45);rakit(G);
 grup('dasarU').util=true;[4,5].forEach(i=>{const[a,b,c,d]=PADS[i];box(M.beton,(a+c)/2,-.3,(b+d)/2,c-a,.36,d-b)});for(const x of[24,56.5,91,112,139])tiang(x,29,8,PI/2);const DU=rakit(G);
 /* tanah, bukit, pantai, laut */
 {const g=new T.PlaneGeometry(900,1300,180,200);g.rotateX(-PI/2);g.translate(-282,0,0);const p=g.attributes.position,n=fbm(256,5,91,5),c=new Float32Array(p.count*3),s=(x,z)=>n[((z/5|0)+25600)%256*256+((x/5|0)+25600)%256];
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),dx=Math.max(0,-60-x),dz=Math.max(0,Math.abs(z)-95),d=Math.hypot(dx,dz),q=s(x,z);let y=-.04;if(d>0)y+=Math.max(0,Math.min(1,d/90))*(q-.3)*7+Math.pow(Math.max(0,(-x-250)/380),1.6)*120*(.35+q);if(x>120&&y>0)y*=Math.max(0,(166-x)/46);if(x>163)y=-.5;p.setY(i,y);const k=.72+q*.6;c[i*3]=k*(1.02+q*.12);c[i*3+1]=k;c[i*3+2]=k*.94}
  g.computeVertexNormals();g.setAttribute('color',new T.BufferAttribute(c,3));const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i),p.getZ(i));const m=new T.Mesh(g,std('#ffffff',.96,0,{map:X.rumput,vertexColors:true}));m.receiveShadow=true;sc.add(m)}
 const matAir=std('#0d4a5e',.14,.05,{normalMap:X.air,normalScale:new T.Vector2(.55,.55),envMapIntensity:1.15});{const g=new T.PlaneGeometry(3000,5200);g.rotateX(-PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*3000,u.getY(i)*5200);const m=new T.Mesh(g,matAir);m.position.set(1666,-1.1,0);m.receiveShadow=true;sc.add(m)}
 {const g=new T.PlaneGeometry(2600,5200);g.rotateX(-PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*2600,u.getY(i)*5200);const m=new T.Mesh(g,std('#e6e6e0',.96,0,{map:X.rumput}));m.position.set(-1134,-.9,0);sc.add(m)}
 const tm=new T.Object3D(),inst=(g,m,n,fn,bay=true)=>{const i=new T.InstancedMesh(g,m,n);let k=0;for(let q=0;q<n;q++){if(fn(tm,q)===false)continue;tm.updateMatrix();i.setMatrixAt(k++,tm.matrix)}i.count=k;i.castShadow=bay;i.receiveShadow=true;sc.add(i);return i};
 inst(new T.DodecahedronGeometry(1,0),M.batu,hp?420:900,o=>{const z=(R()-.5)*420;o.position.set(166.5+R()*5,-1.5+R()*1.4-(0),z);if(Math.abs(z+1)<3.4)o.position.y-=1;o.rotation.set(R()*6,R()*6,R()*6);const s=.5+R()*.9;o.scale.set(s,s*.75,s)});
 /* pohon: kartu daun dengan normal membulat */
 const tajuk=(n,rx,ry)=>{const l=[];for(let i=0;i<n;i++){const t=R()*TAU,f=Math.acos(1-1.75*R()),r=.62+.38*R(),v=new T.Vector3(Math.sin(f)*Math.cos(t)*rx*r,Math.cos(f)*ry*r,Math.sin(f)*Math.sin(t)*rx*r),g=new T.PlaneGeometry(2.5,2.5);g.applyMatrix4(new T.Matrix4().compose(v,new T.Quaternion().setFromEuler(new T.Euler(R()*6,R()*6,R()*6)),new T.Vector3(1,1,1)));const a=g.attributes.normal,q=v.clone().normalize();q.y+=.5;q.normalize();for(let k=0;k<4;k++)a.setXYZ(k,q.x,q.y,q.z);l.push(g)}return mergeGeometries(l)};
 const tp=[],dalam=(x,z)=>x>-40&&x<170&&z>-54&&z<60,nT=hp?170:430;for(let i=0;tp.length<nT&&i<9000;i++){const x=-230+R()*388,z=(R()-.5)*420;if(dalam(x,z)||x>158)continue;if(Math.hypot(Math.max(0,-40-x),Math.max(0,Math.abs(z)-58))>150&&R()>.5)continue;tp.push([x,z,.75+R()*.95,R()*6])}for(const[x,z]of[[16,-29],[86,-29],[84,-42],[90,-36],[22,-48],[62,-48],[-8,-30],[-20,-28],[100,-34],[112,-40],[-24,30],[-24,44]])tp.push([x,z,.7+R()*.25,R()*6]);
 const gT=tajuk(hp?46:80,3.3,2.5);inst(gT,M.daun,tp.length,(o,i)=>{const[x,z,s,r]=tp[i];o.position.set(x,5.1*s,z);o.rotation.set(0,r,0);o.scale.setScalar(s)});inst(new T.CylinderGeometry(.16,.32,5,7).translate(0,2.5,0),M.kulit,tp.length,(o,i)=>{const[x,z,s]=tp[i];o.position.set(x,-.3,z);o.scale.setScalar(s)});
 {const l=[];for(let i=0;i<13;i++){const g=new T.PlaneGeometry(4.6,1.5,6,1);g.translate(2.3,0,0);g.rotateX(-PI/2);const p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k);p.setY(k,x*.32-x*x*.15-Math.abs(p.getZ(k))*.35)}g.rotateZ((i%3)*.16);g.rotateY(i*TAU/13+R()*.2);g.computeVertexNormals();l.push(g)}const gp=mergeGeometries(l),pk=[];for(let i=0;i<(hp?26:58);i++){const z=(R()-.5)*330;if(Math.abs(z)<32)continue;pk.push([154+R()*9,z,7+R()*4,R()*6])}for(const x of[24,36,46,58,76])pk.push([x,-28.2,6,R()*6]);
  inst(gp,M.pelepah,pk.length,(o,i)=>{const[x,z,h,r]=pk[i];o.position.set(x,h,z);o.rotation.set(0,r,0);o.scale.setScalar(1)});inst(new T.CylinderGeometry(.15,.26,1,8).translate(0,.5,0),M.kulit,pk.length,(o,i)=>{const[x,z,h]=pk[i];o.position.set(x,-.2,z);o.rotation.set(0,0,0);o.scale.set(1,h+.3,1)})}
 /* langit */
 const uS={atas:{value:new T.Color()},cak:{value:new T.Color()},bawah:{value:new T.Color()},mat:{value:new T.Vector3(0,1,0)},wm:{value:new T.Color()},kab:{value:new T.Color()},aw:{value:new T.Color()},aw2:{value:new T.Color()},bt:{value:0},ga:{value:1}};
 const langit=new T.Mesh(new T.SphereGeometry(1900,40,24),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:uS,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 v;uniform vec3 atas,cak,bawah,mat,wm,aw,aw2,kab;uniform float bt,ga;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<6;i++){s+=a*n(p);p=p*2.07+vec2(3.1,1.7);a*=.5;}return s;}
  void main(){vec3 d=normalize(v);float y=max(d.y,0.);vec3 c=mix(cak,atas,pow(smoothstep(0.,.75,y),.62));c=mix(kab,c,smoothstep(-.005,.13,d.y));float m=max(dot(d,normalize(mat)),0.);c+=wm*(pow(m,3000.)*12.+pow(m,400.)*.5+pow(m,40.)*.28+pow(m,6.)*.14)*ga;
  if(d.y>.0){vec2 q=d.xz/(d.y+.13)*1.15;float f=fb(q*vec2(1.,1.5)+4.2),k=smoothstep(.5,.78,f)*smoothstep(.015,.2,d.y);vec3 w=mix(aw2,aw,smoothstep(.45,.85,fb(q*1.5+9.)+.12*m));c=mix(c,w+wm*pow(m,8.)*.35*ga,k*.85);
  vec2 s=d.xz/(d.y+.3)*210.;float st=step(.9965,h(floor(s)))*smoothstep(.5,.0,length(fract(s)-.5));c+=st*bt*(1.-k)*smoothstep(.05,.3,d.y);}
  gl_FragColor=vec4(c,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}`}));langit.renderOrder=-1;sc.add(langit);
 const pm=new T.PMREMGenerator(gl),scE=new T.Scene();
 /* cahaya */
 const sun=new T.DirectionalLight('#fff',3);sun.castShadow=true;sun.shadow.mapSize.set(hp?2048:4096,hp?2048:4096);Object.assign(sun.shadow.camera,{left:-150,right:150,top:95,bottom:-95,near:40,far:560});sun.shadow.bias=-.0004;sun.shadow.normalBias=.12;sun.shadow.radius=2.4;sc.add(sun,sun.target);sun.target.position.set(92,0,0);
 const hem=new T.HemisphereLight('#cfe4ff','#6d6a5a',.3);sc.add(hem);sc.fog=new T.FogExp2('#bcd',.0013);
 const PL=(hp?[[24,12,-9],[55,14,9],[68,7,-2],[101,18,8],[141,12,-1],[204,13,-4]]:[[-6,8,2],[24,12,-10],[24,17,0],[38,14,9],[55,14,7],[68,7.6,-1],[80,16,-6],[90,14,7],[101,22,7],[112,30,7],[111,12,-15],[141,15,-1],[204,14,-5],[180,18,-12],[74,17,30],[47,18,28],[40,10,-26]]).map(p=>{const l=new T.PointLight('#ffd59a',0,62,1.7);l.position.set(...p);l.visible=false;sc.add(l);return l});
 const api2=new T.PointLight('#ff8a34',0,120,1.6);api2.position.set(4,50,44);api2.visible=false;sc.add(api2);
 /* lampu berpendar */
 const gLp=new T.BufferGeometry();{const p=[],k=[];LAMP.forEach(l=>{p.push(l[0],l[1],l[2]);k.push(l[3])});gLp.setAttribute('position',new T.Float32BufferAttribute(p,3));gLp.setAttribute('k',new T.Float32BufferAttribute(k,1))}
 const uL={t:{value:X.sinar},a:{value:0},px:{value:900}};const pL=new T.Points(gLp,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:uL,vertexShader:'attribute float k;uniform float px;varying float q;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_Position.z-=.0008*gl_Position.w;gl_PointSize=clamp(px*3.4*k/-m.z,5.,110.);q=k;}',fragmentShader:'uniform sampler2D t;uniform float a;varying float q;void main(){float s=texture2D(t,gl_PointCoord).a;gl_FragColor=vec4(vec3(1.,.8,.5)*s*a*(.55+pow(s,4.)*2.),s*a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));pL.frustumCulled=false;pL.renderOrder=8;sc.add(pL);
 /* uap dan nyala: partikel dihitung di GPU */
 const partikel=(src,n,o)=>{const p=[],a=[];src.forEach(s=>{for(let i=0;i<n;i++){const t=R()*TAU,r=Math.sqrt(R())*s[3];p.push(s[0]+Math.cos(t)*r,s[1],s[2]+Math.sin(t)*r);a.push(R(),R(),R(),s[4]||1)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('a',new T.Float32BufferAttribute(a,4));
  const u={t:{value:X.asap},w:{value:0},px:{value:900},c:{value:new T.Color('#fff')},op:{value:o.op},nk:{value:o.naik},gs:{value:o.geser},uk:{value:new T.Vector2(...o.uk)},v:{value:o.v},ap:{value:o.api?1:0}};
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,blending:o.api?T.AdditiveBlending:T.NormalBlending,uniforms:u,vertexShader:'attribute vec4 a;uniform float w,px,nk,gs,v;uniform vec2 uk;varying float l;varying float r;void main(){l=fract(a.x+w*v*(.75+.5*a.y));vec3 p=position;p.y+=nk*pow(l,.8)*(.7+.6*a.z)*a.w;p.x+=gs*l*l*(.7+.6*a.y)+sin(l*7.+a.z*6.)*.5*l;p.z+=gs*.35*l*l+cos(l*6.+a.y*6.)*.5*l;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=min(px*mix(uk.x,uk.y,l)*a.w/-m.z,420.);r=a.y*6.28;}',
   fragmentShader:'uniform sampler2D t;uniform vec3 c;uniform float op,ap;varying float l;varying float r;void main(){vec2 q=gl_PointCoord-.5;q=mat2(cos(r),-sin(r),sin(r),cos(r))*q+.5;float s=texture2D(t,q).a*smoothstep(0.,.1,l)*(1.-l)*op;if(s<.003)discard;gl_FragColor=ap>.5?vec4(mix(vec3(1.,.85,.45),vec3(1.,.28,.05),l)*s*2.4,s):vec4(c,s);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'}));m.frustumCulled=false;m.renderOrder=9;sc.add(m);return{m,u}};
 const uap=partikel([[63.8,14.2,38,2],[70.6,14.2,38,2],[77.4,14.2,38,2],[84.2,14.2,38,2]],hp?22:46,{naik:15,geser:17,uk:[3.6,12],v:.07,op:.5}),asapC=partikel([[41.4,45.4,11.6,.9,.8],[107.4,19.8,40,.5,.55]],hp?14:30,{naik:13,geser:20,uk:[2,9],v:.06,op:.2}),nyala=partikel([[4,46.6,44,.45]],hp?26:44,{naik:6,geser:3.4,uk:[2.4,1.5],v:.75,op:1,api:true});
 /* sorotan pilihan dan zona */
 const mSel=new T.MeshBasicMaterial({color:'#ffc93a',transparent:true,opacity:.3,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,fog:false,toneMapped:false}),mHov=mSel.clone();mHov.color.set('#ffffff');mHov.opacity=.16;const gSel=new T.Group(),gHov=new T.Group();sc.add(gSel,gHov);
 const tandai=(g,id,m)=>{if(g.userData.id===id)return;g.userData.id=id;g.clear();const o=id&&OG[id];if(o)o.children.forEach(c=>{const x=new T.Mesh(c.geometry,m);x.renderOrder=4;g.add(x)})};
 const gZ=new T.Group();sc.add(gZ);[['Z-1',-15,-10,15,12],['Z-2',16,-10,57,6],['Z-3',58,-20,95,6],['Z-4',95,-16,119,6],['Z-5',119.5,-24,162.5,22],['Z-6',166,-27,232,3],['Z-7',-2,30,139,52],['Z-8',18,-47,80,-27]].forEach(([k,a,b,c,d])=>{const g=new T.PlaneGeometry(c-a,d-b);g.rotateX(-PI/2);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:ZC[k],transparent:true,opacity:.3,depthWrite:false,fog:false,toneMapped:false}));m.position.set((a+c)/2,k==='Z-6'?2.3:.35,(b+d)/2);m.renderOrder=3;m.userData.k=k;const e=new T.LineSegments(new T.EdgesGeometry(g),new T.LineBasicMaterial({color:ZC[k],fog:false}));m.add(e);gZ.add(m)});

 /* ketukan: objek digambar dengan warna nomor pada target kecil di sekitar kursor */
 const scP=new T.Scene(),GP={},rtP=new T.WebGLRenderTarget(7,7),bufP=new Uint8Array(196);OBJ.forEach((o,i)=>{if(!OG[o.id])return;const m=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`void main(){gl_FragColor=vec4(${((i+1)/255).toFixed(6)},0.,0.,1.);}`}),q=new T.Group();OG[o.id].children.forEach(c=>q.add(new T.Mesh(c.geometry,m)));GP[o.id]=q;scP.add(q)});
 const bidik=(x,y,util)=>{for(const o of OBJ)if(GP[o.id])GP[o.id].visible=util||o.zona!=='Z-7';cam.setViewOffset(W,H,x-3.5,y-3.5,7,7);const c=gl.getClearColor(new T.Color()).getHex(),a=gl.getClearAlpha();gl.setRenderTarget(rtP);gl.setClearColor(0,0);gl.clear();gl.render(scP,cam);gl.readRenderTargetPixels(rtP,0,0,7,7,bufP);gl.setRenderTarget(null);gl.setClearColor(c,a);cam.clearViewOffset();
  let b=null,d=99;for(let i=0;i<49;i++){const v=bufP[i*4],r=Math.hypot(i%7-3,(i/7|0)-3);if(v&&r<d){d=r;b=OBJ[v-1]}}return b};
 const WK={siang:{m:[-.5,.74,-.45],s:'#fff1dc',si:4.1,h:.5,at:'#1f62b4',ck:'#8fbce0',bw:'#8f9a8c',wm:'#fff2d8',a:'#ffffff',a2:'#b3bfcc',bt:0,ga:.8,f:'#bdd2e0',fd:.0009,ex:1.02,en:1,l:0,u:'#ffffff',uo:.5},
  senja:{m:[-.86,.17,-.42],s:'#ffb679',si:3,h:.35,at:'#2a3f7d',ck:'#f0a06a',bw:'#4c4650',wm:'#ff9a4c',a:'#ffc79a',a2:'#6d5f8c',bt:.12,ga:1,f:'#d79a76',fd:.0012,ex:.95,en:.8,l:.6,u:'#ffd9bd',uo:.5},
  malam:{m:[.45,.6,-.55],s:'#9ab8ff',si:.75,h:.3,at:'#050b1e',ck:'#1b2a4a',bw:'#0b1220',wm:'#5f7cc0',a:'#2b3654',a2:'#141c34',bt:1,ga:.25,f:'#17233f',fd:.0016,ex:1.15,en:.8,l:1,u:'#b9b4b8',uo:.4}};
 let wk='',env=null,ub=1;
 function waktu(k){if(k===wk)return;wk=k;const w=WK[k];uS.atas.value.set(w.at);uS.cak.value.set(w.ck);uS.bawah.value.set(w.bw);uS.mat.value.set(...w.m).normalize();uS.wm.value.set(w.wm);uS.kab.value.set(w.f);uS.aw.value.set(w.a);uS.aw2.value.set(w.a2);uS.bt.value=w.bt;uS.ga.value=0;
  scE.add(langit);const e=pm.fromScene(scE,.015,1,4000);sc.add(langit);if(env)env.dispose();env=e;sc.environment=e.texture;sc.environmentIntensity=w.en;uS.ga.value=w.ga;
  sun.color.set(w.s);sun.intensity=w.si;sun.position.copy(sun.target.position).addScaledVector(uS.mat.value,300);hem.intensity=w.h;sc.fog.color.set(w.f);sc.fog.density=w.fd;gl.toneMappingExposure=w.ex;
  const on=w.l>0;PL.forEach(l=>{l.visible=on;l.intensity=w.l*w.l*(hp?330:150)});api2.visible=on;api2.intensity=500*w.l;M.lampu.emissiveIntensity=w.l*7;M.kaca.emissiveIntensity=w.l*w.l*.8;uL.a.value=w.l*.85;pL.visible=on;uap.u.c.value.set(w.u);uap.u.op.value=w.uo;asapC.u.c.value.set(w.u);if(bl)bl.strength=on?.3:.05;ub=1}
 /* pascaproses */
 let cp=null,ao=null,bl=null,hemat=hp;
 const siapPasca=()=>{const rt=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:4});cp=new EffectComposer(gl,rt);cp.addPass(new RenderPass(sc,cam));ao=new GTAOPass(sc,cam,4,4);ao.updateGtaoMaterial({radius:2.6,distanceExponent:1.3,thickness:1.6,scale:1.15,samples:12,distanceFallOff:1,screenSpaceRadius:false});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:12});ao.blendIntensity=.9;const lama=ao.overrideVisibility.bind(ao),pulih=ao.restoreVisibility.bind(ao),sembunyi=[];ao.overrideVisibility=()=>{lama();sc.traverse(o=>{if(o.isMesh&&o.visible&&(o.material.transparent||o.material.alphaTest>0||o===langit)){o.visible=false;sembunyi.push(o)}})};ao.restoreVisibility=()=>{pulih();for(const o of sembunyi)o.visible=true;sembunyi.length=0};cp.addPass(ao);bl=new UnrealBloomPass(new T.Vector2(4,4),.05,.5,.92);cp.addPass(bl);cp.addPass(new OutputPass())};
 if(!hemat)try{siapPasca()}catch(e){cp=null;hemat=true}
 let ringan=false,W=0,H=0,dp=1,lam=0,nl=0,t0=0;
 const ukuran=(w,h,d)=>{W=w;H=h;dp=Math.min(d,hp?1.5:2)*(hemat&&!hp?.75:1)*(ringan?.6:1);gl.setPixelRatio(dp);gl.setSize(w,h,false);cam.aspect=w/h;if(cp){cp.setPixelRatio(dp);cp.setSize(w,h)}const p=h*dp/(2*Math.tan(.42));uL.px.value=uap.u.px.value=asapC.u.px.value=nyala.u.px.value=p};
 waktu('siang');
 return{waktu,ukuran,bidik,get info(){return{tri:gl.info.render.triangles,seg3:Object.values(OG).reduce((s,o)=>s+o.children.reduce((a,c)=>a+c.geometry.index.count/3,0),0),dp,hemat,wk}},
  render(B,c,o){const s=performance.now();cam.position.set(...B.e);cam.up.set(0,1,0);cam.lookAt(...c.t);cam.fov=48.128;cam.near=Math.max(.4,c.r*.02);cam.far=2300;cam.updateProjectionMatrix();langit.position.copy(cam.position);
   const tt=s/1000;X.air.offset.set(tt*.006,tt*.004);matAir.normalScale.setScalar(.5+.12*Math.sin(tt*.6));uap.u.w.value=asapC.u.w.value=nyala.u.w.value=tt;if(api2.visible)api2.intensity=500*WK[wk].l*(.85+.15*Math.sin(tt*11)*Math.sin(tt*7.3));
   const ut=!!o.util;if(DU.visible!==ut){DU.visible=ut;ub=1}for(const q of OBJ)if(q.zona==='Z-7'&&OG[q.id])OG[q.id].visible=ut;uap.m.visible=asapC.m.visible=nyala.m.visible=ut;
   for(const k in AL){const a=AL[k],v=!!(k!=='o2'||ut);a.o.visible=v;a.f.visible=v&&!!o.flow;a.t.offset.x=-(tt*.55)%1}
   gZ.visible=!!o.zona;gZ.children.forEach(m=>m.visible=m.userData.k!=='Z-7'||ut);tandai(gSel,o.sel,mSel);tandai(gHov,o.hov!==o.sel?o.hov:null,mHov);
   if(ub){gl.shadowMap.needsUpdate=true;ub=0}
   if(cp&&!hemat)cp.render();else gl.render(sc,cam);
   /* turunkan mutu otomatis bila perangkat berat */
   if(t0&&s-t0<400){lam+=s-t0;if(++nl===24){if(lam/24>62&&!ringan&&!window.__bimPenuh){if(hemat)ringan=true;else hemat=true;ukuran(W,H,window.devicePixelRatio||1)}lam=nl=0}}t0=s}}
}
