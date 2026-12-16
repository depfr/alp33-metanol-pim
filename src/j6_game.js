/* ============ MODUL C: GAME MANAJEMEN PABRIK METANOL (pixel-art isometrik) ============ */
(()=>{
 const L=DATA.lokasi,gw=$('#gw'),cv=$('#gc'),ctx=cv.getContext('2d');
 const SITE={PIM:{src:'Blok South Andaman · Lapangan Tangkulo',fpso:'FPSO Tangkulo (Mubadala Energy)',pipe:'Pipa bawah laut ±80 km ke ORF KEK Arun',orf:'ORF KEK Arun',port:'Pelabuhan Krueng Geukueh',town:'Gampong sekitar Lhokseumawe',old:'PIM eksisting (urea)',lng:'Eks-kilang LNG Arun'},
  BTG:{src:'Cekungan Kutai · North Hub / Geliga-Gula',fpso:'Fasilitas produksi North Hub (Eni–Petronas)',pipe:'Pipa gas ke Bontang (rute belum ditetapkan)',orf:'Stasiun penerima gas KIE',port:'Dermaga Pupuk Kaltim',town:'Permukiman Bontang',old:'Pupuk Kaltim eksisting',lng:'Kilang LNG Badak (tetangga)'}};
 // label unit (dipakai juga oleh pengisi detail agar jalur unit tetap lapang)
 const ST=[{id:'G-1',n:'Sumur & FPSO',x:19,y:9,sea:1},{id:'G-2',n:'Pendaratan pipa',x:37,y:26},{id:'G-3',n:'ORF & metering',x:41,y:31},{id:'Z-1',n:'Penerimaan gas',x:47,y:35},{id:'Z-2',n:'Reformer',x:54,y:35},{id:'Z-3',n:'Sintesis',x:61,y:35},{id:'Z-4',n:'Distilasi',x:68,y:35},{id:'Z-7',n:'Utilitas & ASU',x:52,y:47},{id:'Z-8',n:'Control room',x:62,y:53.6},{id:'Z-5',n:'Tangki produk',x:72.5,y:50.6},{id:'Z-6',n:'Dermaga',x:79,y:25}];
 /* =================== DUNIA PIXEL =================== */
 const GX=112,GY=86,TW=16,TH=8,M=40;
 const WW=(GX+GY)*TW+2*M,WH=(GX+GY)*TH+2*M+160;
 const OX=GY*TW+M,OY=M+150;
 const P=(x,y,z=0)=>[(x-y)*TW+OX,(x+y)*TH+OY-z];
 let world=null,wc=null;
 const hash=(a,b)=>{let h=(a*374761393+b*668265263)^0x5bd1e995;h=(h^(h>>>13))*1274126177;return((h^(h>>>16))>>>0)/4294967295};
 let SID='PIM';const shoreY=x=>SID==='BTG'?21+Math.round(Math.sin(x/11)*2.4+Math.sin(x/4.3)*.7):23+Math.round(Math.sin(x/8)*1.4+Math.sin(x/3.7)*.6);
 const isSea=(x,y)=>y<shoreY(x);
 // peta tipe tanah
 const T=[];// 0 rumput,1 laut,2 pantai,3 aspal,4 beton,5 tanah,6 laut dalam,7 kebun sawit
 const walk=[];
 const RL=[];function road(x0,y0,x1,y1,w=2){RL.push([x0,y0,x1,y1,w]);for(let x=Math.min(x0,x1);x<=Math.max(x0,x1)+w-1;x++)for(let y=Math.min(y0,y1);y<=Math.max(y0,y1)+w-1;y++)if(T[x]&&T[x][y]!==undefined&&!isSea(x,y))T[x][y]=3}
 function rect(x0,y0,x1,y1,t){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)if(T[x]&&T[x][y]!==undefined)T[x][y]=t}
 function buildMap(){
  RL.length=0;for(let x=0;x<GX;x++){T[x]=[];walk[x]=[];for(let y=0;y<GY;y++){const s=shoreY(x);T[x][y]=y<s-9?6:y<s?1:y===s?2:0;walk[x][y]=y>s}}
  rect(43,29,84,53,4);// tapak pabrik
  rect(38,26,46,33,4);// ORF
  rect(86,30,110,52,4);// PIM eksisting
  rect(4,28,32,48,4);// KEK Arun / LNG
  if(SID==='PIM'){rect(4,60,40,84,7);rect(76,60,111,84,7)}else{rect(0,73,111,85,11);rect(88,58,111,85,11);rect(0,58,30,72,11);for(let x=0;x<GX;x++){const s=shoreY(x);if(x<34||x>88)for(let y=s+1;y<=s+2;y++)if(T[x][y]===0)T[x][y]=10}}// kebun / hutan & mangrove
  road(0,55,111,55);road(41,24,41,85);road(84,24,84,85);road(43,40,84,40,1);road(57,42,57,54,1);road(33,30,33,55);road(60,57,60,85);road(0,70,111,70,1);
  road(77,24,84,24,1);
  rect(1,59,29,67,4);// kawasan logistik & daur ulang
  for(let x=0;x<GX;x++)for(let y=0;y<GY;y++){if(T[x][y]===3)continue;if(T[x][y]===1||T[x][y]===6||T[x][y]===2)continue;const nb=[[1,0],[-1,0],[0,1],[0,-1]].some(([a,c])=>T[x+a]&&T[x+a][y+c]===3);if(nb&&T[x][y]!==4)T[x][y]=9}
  // dermaga (di laut) bisa dijalani
  for(let y=12;y<=25;y++)for(let x=78;x<=80;x++){T[x][y]=8;walk[x][y]=true}
  for(let x=74;x<=84;x++)for(let y=12;y<=13;y++){T[x][y]=8;walk[x][y]=true}
  for(let y=19;y<=24;y++)for(let x=34;x<=35;x++){T[x][y]=8;walk[x][y]=true}// dermaga crew boat
  if(SID==='BTG'){for(let x=8;x<=28;x++){T[x][14]=8;walk[x][14]=true}for(const xx of [10,16,22,28])for(let y=14;y<=shoreY(xx)+1;y++){T[xx][y]=8;walk[xx][y]=true}}// Bontang Kuala: jalan papan desa panggung
 }
 const onRd=(x,y,w,d)=>{for(let i=Math.floor(x);i<Math.ceil(x+w);i++)for(let j=Math.floor(y);j<Math.ceil(y+d);j++)if(T[i]&&T[i][j]===3)return true;return false};
 const SOL=[];function solid(x,y,w,d){for(let i=Math.floor(x);i<Math.ceil(x+w);i++)for(let j=Math.floor(y);j<Math.ceil(y+d);j++)if(walk[i]&&walk[i][j]===true)walk[i][j]=CS}
 /* ---------- primitif pixel ---------- */
 let b;// konteks cache
 const sh=(hex,k)=>{const n=parseInt(hex.slice(1),16);return `rgb(${Math.min(255,(n>>16&255)*k)|0},${Math.min(255,(n>>8&255)*k)|0},${Math.min(255,(n&255)*k)|0})`};
 const RH=v=>Math.round(v*2)/2;
 function poly(c,pts,col){c.fillStyle=col;c.beginPath();c.moveTo(RH(pts[0][0]),RH(pts[0][1]));for(let i=1;i<pts.length;i++)c.lineTo(RH(pts[i][0]),RH(pts[i][1]));c.closePath();c.fill()}
 function hp(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(RH(x),RH(y),w,h)}
 // garis 1 pixel HD di sepanjang dinding isometrik (u: 0..1 dari a ke b)
 function wl(c,a,b,col,w=.5){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(RH(a[0]),RH(a[1]));c.lineTo(RH(b[0]),RH(b[1]));c.stroke()}
 function px(c,x,y,w,h,col){c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),w,h)}
 // tekstur material pada satu sisi dinding: A-B alas, tinggi z
 function tex(c,A,B,z,mat,col,seed){const L=(u,zz)=>[A[0]+(B[0]-A[0])*u,A[1]+(B[1]-A[1])*u-zz];const len=Math.hypot(B[0]-A[0],B[1]-A[1]);
  if(mat==='brick'){for(let zz=1.5,r=0;zz<z-.5;zz+=1.5,r++){wl(c,L(0,zz),L(1,zz),'rgba(60,30,20,.28)');for(let u=(r%2?.5:0)*3/len;u<1;u+=3/len)wl(c,L(u,zz),L(u,Math.min(z,zz+1.5)),'rgba(60,30,20,.22)')}}
  else if(mat==='metal'){for(let u=1.5/len;u<1;u+=1.5/len)wl(c,L(u,0),L(u,z),'rgba(255,255,255,.16)');for(let u=2.5/len;u<1;u+=3/len)wl(c,L(u,0),L(u,z),'rgba(0,0,0,.12)')}
  else if(mat==='glass'){const gr=c.createLinearGradient(A[0],A[1]-z,B[0],B[1]);gr.addColorStop(0,'rgba(255,255,255,.22)');gr.addColorStop(.5,'rgba(255,255,255,0)');gr.addColorStop(1,'rgba(0,30,60,.18)');poly(c,[A,B,[B[0],B[1]-z],[A[0],A[1]-z]],gr);for(let zz=4;zz<z;zz+=4)wl(c,L(0,zz),L(1,zz),'rgba(20,40,60,.35)');for(let u=4/len;u<1;u+=4/len)wl(c,L(u,0),L(u,z),'rgba(20,40,60,.25)')}
  else{for(let u=6/len;u<1;u+=6/len)wl(c,L(u,0),L(u,z),'rgba(0,0,0,.08)');if(z>10)for(let zz=6;zz<z;zz+=6)wl(c,L(0,zz),L(1,zz),'rgba(0,0,0,.06)')}
  // oklusi ambien di kaki dinding & sorot cahaya di tepi atas
  poly(c,[A,B,[B[0],B[1]-1.5],[A[0],A[1]-1.5]],'rgba(0,0,0,.18)');wl(c,L(0,z-.25),L(1,z-.25),'rgba(255,255,255,.35)')}
 const Q=[];// antrean gambar statis (painter)
 let CS=0,BS=4;function add(k,fn){Q.push({k,fn,s:CS})}
 function box(x,y,w,d,h,col,o={}){add(x+w+y+d-(o.flat?50:0),c=>{
   const A=P(x,y+d),B=P(x+w,y+d),C=P(x+w,y),D=P(x,y),z=h;
   if(!o.walk&&z>3){const s=Math.min(3,z/14);poly(c,[B,C,P(x+w+s,y-s*.2),P(x+w+s,y+d-s*.2)],'rgba(0,0,0,.16)')}
   poly(c,[A,B,[B[0],B[1]-z],[A[0],A[1]-z]],sh(col,.82));poly(c,[B,C,[C[0],C[1]-z],[B[0],B[1]-z]],sh(col,.64));
   const mat=o.mat||(o.dense?'glass':z<=9&&!o.win?'metal':'concrete');if(z>3){tex(c,A,B,z,mat,col);tex(c,B,C,z,mat,col)}
   poly(c,[[A[0],A[1]-z],[B[0],B[1]-z],[C[0],C[1]-z],[D[0],D[1]-z]],o.roof||sh(col,1.1));
   if(z>5&&!o.flat){const k=.18,rc=o.roof||sh(col,1.1);poly(c,[P(x+k,y+d-k,z),P(x+w-k,y+d-k,z),P(x+w-k,y+k,z),P(x+k,y+k,z)],sh(rc.startsWith('#')?rc:'#9aa3ad',.93));if(w>2.5&&d>1.6&&!o.dense)for(let u=1;u<w-.5;u+=1.2)wl(c,P(x+u,y+k,z),P(x+u,y+d-k,z),'rgba(0,0,0,.07)')}
   if(o.doors){for(let i=0;i<o.doors;i++){const u0=(i+.5)*w/o.doors-.32,u1=u0+.64;const a=P(x+u0,y+d,0),bq=P(x+u1,y+d,0),dh=Math.min(5,z-1);poly(c,[a,bq,[bq[0],bq[1]-dh],[a[0],a[1]-dh]],'#5d6670');for(let zz=1;zz<dh;zz+=1)wl(c,[a[0],a[1]-zz],[bq[0],bq[1]-zz],'rgba(255,255,255,.18)');wl(c,[a[0],a[1]-dh-.5],[bq[0],bq[1]-dh-.5],'#f59e0b',1);hp(c,a[0]-.5,a[1]-1.5,1,1.5,'#f59e0b');hp(c,bq[0],bq[1]-1.5,1,1.5,'#f59e0b')}}
   // jendela rapat
   if(o.win){const wc2=o.win,fl=o.fl||5,stp=o.dense?.3:.42,wh=o.dense?3:2;for(let zz=4;zz<z-2;zz+=fl){for(let u=.2;u<w-.1;u+=stp){const p=P(x+u,y+d,zz),lit=hash(u*11|0,zz)>.22;hp(c,p[0]-1,p[1]-3,2,wh,lit?wc2:sh(col,.55));if(lit){hp(c,p[0]-1,p[1]-3,1,.5,'rgba(255,255,255,.7)');hp(c,p[0]-1,p[1]-3+wh,2,.5,'rgba(0,0,0,.25)')}}for(let u=.2;u<d-.1;u+=stp){const p=P(x+w,y+u,zz);hp(c,p[0],p[1]-3,2,wh,(hash(zz,u*13|0)>.3)?sh(wc2,.72):sh(col,.45))}}}
   // garis tepi & parapet
   c.strokeStyle='rgba(15,20,30,.6)';c.lineWidth=.5;c.beginPath();c.moveTo(A[0],A[1]);c.lineTo(B[0],B[1]);c.lineTo(C[0],C[1]);c.lineTo(C[0],C[1]-z);c.lineTo(D[0],D[1]-z);c.lineTo(A[0],A[1]-z);c.closePath();c.stroke();
   c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.5;c.beginPath();c.moveTo(A[0],A[1]-z);c.lineTo(B[0],B[1]-z);c.lineTo(C[0],C[1]-z);c.moveTo(B[0],B[1]);c.lineTo(B[0],B[1]-z);c.stroke();
   if(o.stripe){const p1=P(x,y+d,z*.75),p2=P(x+w,y+d,z*.75),p3=P(x+w,y,z*.75);c.strokeStyle=o.stripe;c.lineWidth=1;c.beginPath();c.moveTo(p1[0],p1[1]);c.lineTo(p2[0],p2[1]);c.lineTo(p3[0],p3[1]);c.stroke()}
   if(o.rooftop){for(let i=0;i<o.rooftop;i++){const rx=x+.3+hash(i,x|0)*(w-.8),ry=y+.3+hash(y|0,i)*(d-.8);const q=P(rx,ry,z);hp(c,q[0]-2,q[1]-3,4,3,'#9aa3ad');hp(c,q[0]-2,q[1]-3,4,1,'#d5dbe2');hp(c,q[0]+.5,q[1]-2,1.5,1.5,'#5b6573');hp(c,q[0]-2,q[1],4.5,.5,'rgba(0,0,0,.3)')}}
   if(o.sign){const q=P(x+w*.5,y+d,z*.55);px(c,q[0]-6,q[1]-4,12,5,o.sign);px(c,q[0]-5,q[1]-3,10,1,'#fff')}
  });if(!o.walk)solid(x,y,w,d)}
 function cyl(x,y,r,h,col,o={}){add(x+y+r*1.6,c=>{
   const p=P(x,y),rx=Math.round(r*TW*1.12),ry=Math.round(r*TH*1.12);
   for(let i=-rx;i<=rx;i++){const t=i/rx,k=.62+.5*(1-(t+.35)*(t+.35));const yy=ry*Math.sqrt(Math.max(0,1-t*t));c.fillStyle=sh(col,Math.max(.5,Math.min(1.2,k)));c.fillRect(p[0]+i,Math.round(p[1]-h-yy),1,Math.round(h+2*yy))}
   c.fillStyle=sh(col,o.dome?1.05:1.18);c.beginPath();if(o.dome)c.ellipse(p[0],p[1]-h,rx,ry*1.7,0,Math.PI,0);else c.ellipse(p[0],p[1]-h,rx,ry,0,0,7);c.fill();
   c.lineWidth=.5;c.strokeStyle='rgba(255,255,255,.7)';c.beginPath();c.ellipse(p[0],p[1]-h,rx-.5,ry-.25,0,Math.PI*.95,Math.PI*1.9);c.stroke();c.strokeStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(p[0],p[1]-h,rx,ry,0,0,Math.PI);c.stroke();
   c.fillStyle='rgba(255,255,255,.35)';c.fillRect(p[0]-Math.round(rx*.45),p[1]-h+ry*.6,.5,h);c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(p[0],p[1],rx,ry,0,0,Math.PI);c.lineTo(p[0]-rx,p[1]-1.5);c.ellipse(p[0],p[1]-1.5,rx,ry,0,Math.PI,0,true);c.fill();
   if(o.ring)for(let k=1;k<o.ring;k++){c.strokeStyle='rgba(0,0,0,.2)';c.lineWidth=.5;c.beginPath();c.ellipse(p[0],p[1]-h*k/o.ring,rx,ry,0,0,Math.PI);c.stroke();c.strokeStyle='rgba(255,255,255,.25)';c.beginPath();c.ellipse(p[0],p[1]-h*k/o.ring-.5,rx,ry,0,.2,Math.PI-.2);c.stroke()}
   if(o.ladder){c.fillStyle='#e0a800';c.fillRect(p[0]+Math.round(rx*.45),p[1]-h,1,h);for(let zz=4;zz<h;zz+=4)c.fillRect(p[0]+Math.round(rx*.45)-1,p[1]-zz,3,1)}
   if(o.plat)for(let zz=o.plat;zz<h;zz+=o.plat){c.fillStyle='#f59e0b';c.fillRect(p[0]-rx-2,p[1]-zz,2*rx+4,1)}
   if(o.logo){c.fillStyle=o.logo;c.fillRect(p[0]-rx+2,p[1]-h*.55,2*rx-4,3)}
  });if(!o.walk)solid(x-r,y-r,2*r,2*r)}
 function tree(x,y,s=1,pal=0){add(x+y,c=>{const p=P(x,y);const g=['#2f7d32','#3f8f3a','#4a9a3d'][pal%3];px(c,p[0],p[1]-5*s,1,5*s,'#6b4a2b');c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(p[0]+2,p[1],5*s,2*s,0,0,7);c.fill();
  c.fillStyle=sh(g,.72);c.beginPath();c.arc(p[0]+.5,p[1]-7.5*s,5*s,0,7);c.fill();c.fillStyle=sh(g,.9);c.beginPath();c.arc(p[0]+1.5*s,p[1]-8*s,3.4*s,0,7);c.fill();c.fillStyle=g;c.beginPath();c.arc(p[0]-1,p[1]-9*s,4*s,0,7);c.fill();c.beginPath();c.arc(p[0]+1*s,p[1]-11*s,2.6*s,0,7);c.fill();c.fillStyle=sh(g,1.28);c.beginPath();c.arc(p[0]-2*s,p[1]-11*s,1.6*s,0,7);c.fill();for(let k=0;k<5;k++){const hk=hash(k,x*7+y|0);hp(c,p[0]-4*s+hk*7*s,p[1]-12*s+hash(y|0,k)*6*s,.5,.5,k%2?sh(g,1.45):sh(g,.6))}});walk[x|0]&&(walk[x|0][y|0]=walk[x|0][y|0]&&true)}
 function palm(x,y){add(x+y,c=>{const p0=P(x,y);c.fillStyle='rgba(0,0,0,.15)';c.beginPath();c.ellipse(p0[0]+3,p0[1],6,2,0,0,7);c.fill();px(c,p0[0],p0[1]-16,1,4,'#7a5a35');c.fillStyle='#2f7d32';for(let a=0;a<7;a++){const an=a/7*Math.PI*2;for(let r=1;r<9;r++)c.fillRect(Math.round(p0[0]+Math.cos(an)*r),Math.round(p0[1]-17+Math.sin(an)*r*.5+r*r*.05),2,1)}c.fillStyle='#4caf50';for(let a=0;a<7;a++){const an=a/7*Math.PI*2+.3;for(let r=1;r<6;r++)c.fillRect(Math.round(p0[0]+Math.cos(an)*r),Math.round(p0[1]-18+Math.sin(an)*r*.5),1,1)}});return;add(x+y,c=>{const p=P(x,y);px(c,p[0],p[1]-12,1,12,'#7a5a35');c.fillStyle='#3f8f3a';for(let a=0;a<6;a++){const an=a/6*Math.PI*2;c.fillRect(Math.round(p[0]+Math.cos(an)*4)-1,Math.round(p[1]-12+Math.sin(an)*2),3,1);c.fillRect(Math.round(p[0]+Math.cos(an)*6),Math.round(p[1]-11+Math.sin(an)*3),2,1)}px(c,p[0]-1,p[1]-13,3,2,'#5aa64a')})}
 function house(x,y,col,roof){if(onRd(x,y,1.6,1.4))return;add(x+y+2,c=>{const w=1.6,d=1.4,h=6;const A=P(x,y+d),B=P(x+w,y+d),C=P(x+w,y),D=P(x,y);
  poly(c,[A,B,[B[0],B[1]-h],[A[0],A[1]-h]],sh(col,.9));poly(c,[B,C,[C[0],C[1]-h],[B[0],B[1]-h]],sh(col,.7));
  const r1=P(x,y+d/2,h+5),r2=P(x+w,y+d/2,h+5);poly(c,[[A[0],A[1]-h],[B[0],B[1]-h],r2,r1],sh(roof,1));poly(c,[[B[0],B[1]-h],[C[0],C[1]-h],r2],sh(roof,.75));poly(c,[[D[0],D[1]-h],[C[0],C[1]-h],r2,r1],sh(roof,.85));
  for(let k=1;k<5;k++){const t2=k/5;wl(c,[A[0]+(r1[0]-A[0])*t2,A[1]-h+(r1[1]-A[1]+h)*t2],[B[0]+(r2[0]-B[0])*t2,B[1]-h+(r2[1]-B[1]+h)*t2],'rgba(0,0,0,.16)')}wl(c,r1,r2,'rgba(255,255,255,.45)');poly(c,[A,B,[B[0],B[1]-1],[A[0],A[1]-1]],'rgba(0,0,0,.15)');
  const dq=P(x+w*.5,y+d,0);px(c,dq[0]-1,dq[1]-4,2,4,'#5a3b22');hp(c,dq[0]+.5,dq[1]-2.5,.5,.5,'#f59e0b');for(const u of [.2,.75]){const wq=P(x+w*u,y+d,3);hp(c,wq[0]-.5,wq[1]-2.5,3,3,'#f6f4ef');hp(c,wq[0],wq[1]-2,2,2,'#7fc0ea');hp(c,wq[0],wq[1]-2,1,.5,'#e6f6ff')}const sq=P(x+w,y+d*.5,3);hp(c,sq[0]+.5,sq[1]-2.5,1.5,2,'#6aa9d4')});solid(x,y,1.6,1.4)}
 function ruko(x,y,n,fl,face){for(let i=0;i<n;i++){const cx=face?x:x+i*1.2,cy=face?y+i*1.2:y;if(onRd(cx,cy,1.15,1.15))continue;const col=['#f3efe4','#e8dcc6','#f6e7c1','#dfe6ee','#f2d7c9'][(i+(x|0))%5];box(cx,cy,1.15,1.15,fl*5+3,col,{win:'#a8d4f0',fl:5,roof:sh(col,.95),rooftop:1});
   add(cx+cy+2.4,c=>{const sg=['#f87171','#2ba3e0','#f59e0b','#3dbe8b','#9b59b6','#e87722'][(i*7+(y|0))%6];const a=face?P(cx+1.15,cy+.1,7):P(cx+.1,cy+1.15,7),bq=face?P(cx+1.15,cy+1.05,7):P(cx+1.05,cy+1.15,7);poly(c,[a,bq,[bq[0],bq[1]-4],[a[0],a[1]-4]],sg);c.fillStyle='rgba(255,255,255,.85)';const m=[(a[0]+bq[0])/2,(a[1]+bq[1])/2-2];c.fillRect(m[0]-3,m[1],6,1);const aw=face?[P(cx+1.15,cy+.05,4),P(cx+1.15,cy+1.1,4),P(cx+1.55,cy+1.1,3),P(cx+1.55,cy+.05,3)]:[P(cx+.05,cy+1.15,4),P(cx+1.1,cy+1.15,4),P(cx+1.1,cy+1.55,3),P(cx+.05,cy+1.55,3)];poly(c,aw,sh(sg,.8))})}}
 function tower(x,y,w,d,fl,col,glass){box(x,y,w,d,fl*6+4,col,{win:glass||'#7fc4ee',fl:4,rooftop:3,roof:sh(col,.9),dense:1});add(x+y+w+d+.1,c=>{const q=P(x+w*.5,y+d*.5,fl*6+4);px(c,q[0],q[1]-8,1,8,'#8c96a3');px(c,q[0]-1,q[1]-9,3,1,'#f87171')})}
 function fpu(x,y){add(x+y+6,c=>{for(const [a,bb] of [[0,0],[4,0],[0,4],[4,4]]){const p=P(x+a,y+bb,-6);c.fillStyle='#c8662a';c.fillRect(p[0]-3,p[1]-14,6,20);c.fillStyle='#e87722';c.fillRect(p[0]-3,p[1]-14,2,20)}
   poly(c,[P(x-.5,y-.5,14),P(x+5.5,y-.5,14),P(x+5.5,y+5.5,14),P(x-.5,y+5.5,14)],'#9aa7b8');poly(c,[P(x-.5,y+5.5,10),P(x+5.5,y+5.5,10),P(x+5.5,y+5.5,14),P(x-.5,y+5.5,14)],'#6f7a86');poly(c,[P(x+5.5,y-.5,10),P(x+5.5,y+5.5,10),P(x+5.5,y+5.5,14),P(x+5.5,y-.5,14)],'#5b6573');
   for(let k=0;k<5;k++){const bx=x+.3+(k%3)*1.8,by=y+.4+(k/3|0)*2.4,hh=8+k%3*4;const q1=P(bx,by+1.4,14),q2=P(bx+1.4,by+1.4,14);poly(c,[q1,q2,[q2[0],q2[1]-hh],[q1[0],q1[1]-hh]],['#eef2f6','#e2b04a','#c8d0d9'][k%3]);poly(c,[[q1[0],q1[1]-hh],[q2[0],q2[1]-hh],P(bx+1.4,by,14+hh),P(bx,by,14+hh)],'#ffffff')}
   const t2=P(x+5,y,14);px(c,t2[0]-1,t2[1]-34,2,34,'#8c96a3');const hq=P(x+.6,y+5.2,15);c.fillStyle='#3a4552';c.beginPath();c.ellipse(hq[0],hq[1],8,4,0,0,7);c.fill();c.fillStyle='#f59e0b';c.font='bold 7px monospace';c.fillText('H',hq[0]-2,hq[1]+3)})}
 function stilt(x,y,col,roof){add(x+y+2,c=>{for(const [a,bb] of [[0,0],[1.4,0],[0,1.2],[1.4,1.2]]){const p=P(x+a,y+bb,-3);px(c,p[0],p[1]-6,1,9,'#5a3b22')}});house2(x,y,col,roof,5)}
 function house2(x,y,col,roof,z0){if(onRd(x,y,1.5,1.3))return;add(x+y+2.1,c=>{const w=1.5,d=1.3,h=5;const A=P(x,y+d,z0),B=P(x+w,y+d,z0),C=P(x+w,y,z0),D=P(x,y,z0);poly(c,[A,B,[B[0],B[1]-h],[A[0],A[1]-h]],sh(col,.9));poly(c,[B,C,[C[0],C[1]-h],[B[0],B[1]-h]],sh(col,.7));const r1=P(x,y+d/2,z0+h+4),r2=P(x+w,y+d/2,z0+h+4);poly(c,[[A[0],A[1]-h],[B[0],B[1]-h],r2,r1],roof);poly(c,[[B[0],B[1]-h],[C[0],C[1]-h],r2],sh(roof,.75));poly(c,[[D[0],D[1]-h],[C[0],C[1]-h],r2,r1],sh(roof,.85))})}
 function sph(x,y,r,col){add(x+y+r,c=>{const q=P(x,y,r*9);for(const dx of [-.7,.7]){const a=P(x+dx*r,y,0);px(c,a[0],a[1]-r*9,1,r*9,'#7d8794')}const g2=c.createRadialGradient(q[0]-r*4,q[1]-r*4,1,q[0],q[1],r*14);g2.addColorStop(0,'#ffffff');g2.addColorStop(1,col);c.fillStyle=g2;c.beginPath();c.arc(q[0],q[1],r*12,0,7);c.fill();c.strokeStyle='rgba(15,20,30,.4)';c.stroke()});solid(x-r,y-r,2*r,2*r)}
 function mosque2(x,y){add(x+y+3,c=>{for(const [a,bb] of [[0,0],[2.4,0],[0,2.4],[2.4,2.4]]){const p=P(x+a,y+bb,-3);px(c,p[0],p[1]-6,1,9,'#5a3b22')}})
  ;box(x,y,2.4,2.4,7,'#f3efe4',{walk:1});add(x+y+5,c=>{const p=P(x+1.2,y+1.2,7);c.fillStyle='#f59e0b';c.beginPath();c.ellipse(p[0],p[1],8,5,0,Math.PI,0);c.fill()})}
 function pool(x,y,w,d){add(x+y-0.5,c=>{const A=P(x,y),B=P(x+w,y),C=P(x+w,y+d),D=P(x,y+d);poly(c,[A,B,C,D],'#e9eef2');const i=.15;poly(c,[P(x+i,y+i),P(x+w-i,y+i),P(x+w-i,y+d-i),P(x+i,y+d-i)],'#3fb6e6');const m=P(x+w*.5,y+d*.4);px(c,m[0]-4,m[1],8,1,'rgba(255,255,255,.6)')})}
 function villa(x,y){if(onRd(x,y,1.8,1.6))return;const wl=['#f6f4ef','#efe6d6','#e9eef3'][(x+y|0)%3];box(x,y,1.8,1.6,7,wl,{win:'#5fb0e0',fl:4,roof:'#d9dde2',rooftop:1});box(x+.3,y+.2,1.2,1.1,11,wl,{win:'#5fb0e0',fl:4,roof:(x|0)%2?'#c0392b':'#7f8c8d'});pool(x+2,y+.2,1,1.4);add(x+y+2,c=>{const q=P(x+1.8,y+1.6,7);px(c,q[0]-10,q[1]-1,10,1,'#ffffff')})}
 function parking(x,y,w,d){add(x+y-1,c=>{poly(c,[P(x,y),P(x+w,y),P(x+w,y+d),P(x,y+d)],'#6a6f77');c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=1;for(let u=.5;u<w;u+=.7){const a=P(x+u,y+.1),bq=P(x+u,y+d*.42);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(bq[0],bq[1]);c.stroke();const a2=P(x+u,y+d*.58),b2=P(x+u,y+d-.1);c.beginPath();c.moveTo(a2[0],a2[1]);c.lineTo(b2[0],b2[1]);c.stroke()}});for(let u=.6;u<w-.4;u+=.7){if(hash(x+u*3|0,y|0)>.35)car(x+u,y+.15,['#f87171','#2ba3e0','#f2f4f7','#3dbe8b','#f59e0b','#5b6573'][(u*7|0)%6],0);if(hash(y|0,x+u*5|0)>.45)car(x+u,y+d-1.15,['#f2f4f7','#5b6573','#f87171','#2b6cb0'][(u*5|0)%4],0)}}
 function flower(x,y){add(x+y,c=>{const p=P(x,y);px(c,p[0]-5,p[1]-1,10,3,'#5a3b22');for(let i=0;i<6;i++)px(c,p[0]-4+i*1.6,p[1]-2-(i%2),1,1,['#ff4d6d','#ffd23f','#ffffff','#c77dff'][i%4])})}

 /* ---------- landmark kota ---------- */
 function latDome(c,X,Y,R,hR){// kubah biru-putih bermotif kisi
  const g=c.createLinearGradient(X-R,Y-hR,X+R,Y);g.addColorStop(0,'#eaf6ff');g.addColorStop(.45,'#7cc4ec');g.addColorStop(1,'#1d4f9c');
  c.fillStyle=g;c.beginPath();c.ellipse(X,Y,R,hR,0,Math.PI,0);c.fill();
  c.save();c.beginPath();c.ellipse(X,Y,R,hR,0,Math.PI,0);c.clip();c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=.5;
  for(let k=-6;k<=6;k++){c.beginPath();c.moveTo(X+k*R/3,Y);c.lineTo(X+k*R/3+hR*1.2,Y-hR*1.3);c.stroke();c.beginPath();c.moveTo(X+k*R/3,Y);c.lineTo(X+k*R/3-hR*1.2,Y-hR*1.3);c.stroke()}
  c.fillStyle='#173f86';c.fillRect(X-R,Y-hR*.28,R*2,hR*.28);c.fillStyle='rgba(255,255,255,.8)';for(let u=-R+2;u<R-1;u+=3)c.fillRect(X+u,Y-hR*.22,1,hR*.14);c.restore();
  c.strokeStyle='rgba(10,20,40,.45)';c.lineWidth=.6;c.beginPath();c.ellipse(X,Y,R,hR,0,Math.PI,0);c.stroke();
  c.fillStyle='#d6b25a';c.fillRect(X-.5,Y-hR-5,1,5);c.beginPath();c.arc(X,Y-hR-5.5,1.2,0,7);c.fill()}
 function drum(c,X,Y,R,H,col){c.fillStyle=sh(col,.8);c.fillRect(X-R,Y-H,R*2,H);c.fillStyle=sh(col,.62);c.fillRect(X,Y-H,R,H);
  c.fillStyle='rgba(40,30,15,.55)';for(let u=-R+1.5;u<R-1;u+=3){c.fillRect(X+u,Y-H+2,1.4,H-4)}c.fillStyle=sh(col,1.08);c.beginPath();c.ellipse(X,Y-H,R,R*.35,0,0,7);c.fill()}
 function islamicCenter(x,y){// Masjid Islamic Center Lhokseumawe (bergaya, bukan replika)
  const tan='#d8c096';box(x,y,7,6,12,tan,{win:'#5e4a2b',fl:6,roof:'#cdb78f'});
  for(const [a,bb] of [[-.5,-.5],[6.4,-.5],[-.5,5.4],[6.4,5.4]])box(x+a,y+bb,1.1,1.1,22,'#cfb487',{win:'#5e4a2b',fl:7,roof:'#c4a979'});
  box(x+2.3,y+6,2.4,1.2,16,'#cfb487',{win:'#5e4a2b',fl:8});
  add(x+y+14.5,c=>{const z=12;
   for(const [a,bb] of [[-.5,-.5],[6.4,-.5],[-.5,5.4],[6.4,5.4]]){const q=P(x+a+.55,y+bb+.55,22);latDome(c,q[0],q[1],8,10)}
   const q2=P(x+3.5,y+6.6,16);latDome(c,q2[0],q2[1],10,12);
   for(const [a,bb] of [[1.6,1.6],[5.4,1.6],[1.6,4.4],[5.4,4.4]]){const q=P(x+a,y+bb,z);drum(c,q[0],q[1],10,6,tan);latDome(c,q[0],q[1]-6,11,15)}
   const q=P(x+3.5,y+3,z);drum(c,q[0],q[1],17,12,tan);latDome(c,q[0],q[1]-12,19,26);});
  solid(x-.5,y-.5,8,8)}
 function nameSign(x,y,txt,face,edge,plinth){// huruf nama kota 3D di atas alas
  const n=txt.length,w=n*.78+.6;box(x,y,w,.9,3,plinth,{flat:0,roof:sh(plinth,1.2)});
  add(x+w+y+1.2,c=>{const o=P(x+.4,y+.55,3);c.save();c.translate(o[0],o[1]);c.transform(1,.5,0,1,0,0);c.font='900 13px Fira Sans,Arial,sans-serif';c.textBaseline='alphabetic';
   for(let k=0;k<n;k++){const xx=k*.78*TW;for(let d=3;d>0;d--){c.fillStyle=edge;c.fillText(txt[k],xx-d*.5,-d*.2)}c.fillStyle=face;c.fillText(txt[k],xx,0)}c.restore()});solid(x,y,w,.9)}
 function tuguBontang(x0,x1,y){// tugu lengkung kembar (bergaya)
  box(x0-1.2,y-.4,1,.8,6,'#2b2f36',{roof:'#3a3f47'});
  add(x1+y+3,c=>{const a=P(x0-.7,y,6),b=P(x1,y,0),b2=P(x1-.8,y-.9,0);const top=Math.min(a[1],b[1])-78;
   const arc=(p0,p1,h,col,w)=>{c.strokeStyle='rgba(60,50,10,.55)';c.lineWidth=w+1.6;c.beginPath();c.moveTo(p0[0],p0[1]);c.quadraticCurveTo((p0[0]+p1[0])/2,h,p1[0],p1[1]);c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=.8;c.beginPath();c.moveTo(p0[0],p0[1]-w*.3);c.quadraticCurveTo((p0[0]+p1[0])/2,h-w*.3,p1[0],p1[1]-w*.3);c.stroke()};
   arc([a[0]-2,a[1]+2],b2,top-6,'#f3d23b',4.2);arc([a[0]+3,a[1]+3],b,top,'#f7dc4a',5);
   c.fillStyle='#efd24a';c.beginPath();c.moveTo(a[0]-3,a[1]+4);c.lineTo(a[0]-1,a[1]-34);c.lineTo(a[0]+2,a[1]-32);c.lineTo(a[0]+2.5,a[1]+5);c.fill();c.strokeStyle='rgba(60,50,10,.5)';c.lineWidth=.6;c.stroke()});
  solid(x0-1.2,y-.4,1,.8)}
 function mosque(x,y){box(x,y,3,3,9,'#f3efe4',{win:'#4fa3d1',fl:5});add(x+y+7,c=>{const p=P(x+1.5,y+1.5,9);c.fillStyle='#2f9e6e';c.beginPath();c.ellipse(p[0],p[1],10,7,0,Math.PI,0);c.fill();px(c,p[0],p[1]-11,1,4,'#f59e0b');const m=P(x+3.4,y+3.4,0);px(c,m[0]-1,m[1]-26,3,26,'#e9e3d3');px(c,m[0]-2,m[1]-28,5,2,'#2f9e6e')})}
 function pipe(pts,z,col,w=2){add(-1e3+Math.min(...pts.map(p=>p[0]+p[1])),c=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],z);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke();c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],z+1);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()})}
 function rack(x0,x1,y,z){for(let x=x0;x<=x1;x+=2){add(x+y+.5,c=>{const a=P(x,y,0),bq=P(x,y+1,0);px(c,a[0],a[1]-z,1,z,'#5b6573');px(c,bq[0],bq[1]-z,1,z,'#4a525e');c.strokeStyle='#6b7684';c.lineWidth=1;c.beginPath();const t1=P(x,y,z),t2=P(x,y+1,z);c.moveTo(t1[0],t1[1]);c.lineTo(t2[0],t2[1]);c.stroke()})}}
 function lamp(x,y){add(x+y,c=>{const p=P(x,y);hp(c,p[0]+.5,p[1]-.5,2,.5,'rgba(0,0,0,.25)');hp(c,p[0],p[1]-12,1,12,'#55606d');hp(c,p[0]+.5,p[1]-12,.5,12,'#7d8896');hp(c,p[0],p[1]-13,3.5,1,'#55606d');hp(c,p[0]+2,p[1]-12,1.5,1,'#fff6c9');hp(c,p[0]-.5,p[1]-1,2,1,'#3d4550')})}
 // halte, rambu, lampu lalu lintas, bangku, tempat sampah
 function halte(x,y){add(x+y+1,c=>{const a=P(x,y+.6),bq=P(x+1.6,y+.6);for(const q of [a,bq,P(x,y),P(x+1.6,y)])hp(c,q[0],q[1]-7,.5,7,'#7d8896');poly(c,[P(x-.1,y+.7,7),P(x+1.7,y+.7,7),P(x+1.7,y-.1,7.5),P(x-.1,y-.1,7.5)],'#2b6cb0');wl(c,P(x-.1,y+.7,7),P(x+1.7,y+.7,7),'#9fd3f5',.5);poly(c,[P(x,y,1),P(x+1.6,y,1),P(x+1.6,y,6),P(x,y,6)],'rgba(170,215,240,.55)');poly(c,[P(x+.2,y+.35,2),P(x+1.4,y+.35,2),P(x+1.4,y+.15,2),P(x+.2,y+.15,2)],'#c0392b');const s=P(x+1.9,y+.5);hp(c,s[0],s[1]-9,.5,9,'#55606d');hp(c,s[0]-1.5,s[1]-11,3.5,3,'#2ba3e0');hp(c,s[0]-.5,s[1]-10.5,1.5,2,'#fff')});}
 function sign(x,y,col='#f87171'){add(x+y,c=>{const p=P(x,y);hp(c,p[0],p[1]-8,.5,8,'#7d8896');c.fillStyle=col;c.beginPath();c.arc(p[0]+.25,p[1]-9,1.6,0,7);c.fill();hp(c,p[0]-.75,p[1]-9.25,2,.5,'#fff')})}
 function tlight(x,y){add(x+y,c=>{const p=P(x,y);hp(c,p[0],p[1]-11,.5,11,'#3d4550');hp(c,p[0]-1,p[1]-15,2.5,5,'#1d232b');hp(c,p[0]-.5,p[1]-14.5,1.5,1,'#f87171');hp(c,p[0]-.5,p[1]-13,1.5,1,'#5b3e00');hp(c,p[0]-.5,p[1]-11.5,1.5,1,'#1e5c28')})}
 function bench(x,y){add(x+y,c=>{const a=P(x,y),bq=P(x+.8,y);hp(c,a[0],a[1]-2,.5,2,'#55606d');hp(c,bq[0],bq[1]-2,.5,2,'#55606d');poly(c,[P(x,y,2),P(x+.8,y,2),P(x+.8,y+.25,2),P(x,y+.25,2)],'#a0703f')})}
 function bin(x,y,col){add(x+y,c=>{const p=P(x,y);hp(c,p[0]-1.5,p[1]-3,3,3,col);hp(c,p[0]-1.5,p[1]-3,3,.5,sh(col,1.3));hp(c,p[0]+.5,p[1]-3,1,3,sh(col,.75))})}
 function car(x,y,col,dir){add(x+y,c=>drawCar(c,x,y,col,dir))}
 function drawCar(c,x,y,col,dir){const w=dir?1:.55,d=dir?.55:1,h=3;const A=P(x,y+d),B=P(x+w,y+d),C=P(x+w,y),D=P(x,y);poly(c,[A,B,[B[0],B[1]-h],[A[0],A[1]-h]],sh(col,.8));poly(c,[B,C,[C[0],C[1]-h],[B[0],B[1]-h]],sh(col,.6));poly(c,[[A[0],A[1]-h],[B[0],B[1]-h],[C[0],C[1]-h],[D[0],D[1]-h]],sh(col,1.1));const m=P(x+w/2,y+d/2,h);px(c,m[0]-2,m[1]-2,4,2,'#9fd3f5')}
 /* ---------- objek khusus ---------- */
 function fpso(x,y){add(x+y+10,c=>{
  const hull=[[0,0],[3,0],[3,13],[1.5,15],[0,13]].map(([a,bb])=>[x+a,y+bb]);
  poly(c,hull.map(p=>P(p[0],p[1],-2)),'#5a2420');poly(c,hull.map(p=>P(p[0],p[1],5)),'#9e3b33');
  const s1=[P(x+3,y,-2),P(x+3,y+13,-2),P(x+3,y+13,5),P(x+3,y,5)];poly(c,s1,'#7d2c26');
  poly(c,[P(x+.2,y+.2,5),P(x+2.8,y+.2,5),P(x+2.8,y+12.8,5),P(x+.2,y+12.8,5)],'#6f7a86');
  for(let k=0;k<6;k++){const bx=x+.5,by=y+1.5+k*1.8;const q1=P(bx,by+1.2,5),q2=P(bx+2,by+1.2,5);const hh=5+((k*7)%4);poly(c,[q1,q2,[q2[0],q2[1]-hh],[q1[0],q1[1]-hh]],['#c8d0d9','#e2b04a','#9aa7b8','#d9dee4'][k%4]);poly(c,[[q1[0],q1[1]-hh],[q2[0],q2[1]-hh],P(bx+2,by,5+hh),P(bx,by,5+hh)],'#eef2f6')}
  const hq=P(x+1.5,y+13.6,7);c.fillStyle='#3a4552';c.beginPath();c.ellipse(hq[0],hq[1],9,5,0,0,7);c.fill();c.fillStyle='#f59e0b';c.font='bold 7px monospace';c.fillText('H',hq[0]-2,hq[1]+3);
  const t=P(x+1.5,y-.5,5);px(c,t[0]-1,t[1]-30,2,30,'#8c96a3');const bm=P(x+1.5,y-2.4,30);c.strokeStyle='#8c96a3';c.lineWidth=2;c.beginPath();c.moveTo(t[0],t[1]-30);c.lineTo(bm[0],bm[1]);c.stroke();
 })}
 function wellhead(x,y){add(x+y+3,c=>{for(const [a,bb] of [[0,0],[2,0],[0,2],[2,2]]){const p=P(x+a,y+bb,-4);px(c,p[0],p[1]-14,1,18,'#e3b23c')}poly(c,[P(x-.3,y-.3,14),P(x+2.3,y-.3,14),P(x+2.3,y+2.3,14),P(x-.3,y+2.3,14)],'#c9d0d8');const q=P(x+1,y+1,14);px(c,q[0]-3,q[1]-8,6,8,'#e87722');px(c,q[0]-1,q[1]-14,2,6,'#8c96a3')})}
 function lngTank(x,y){cyl(x,y,2.6,18,'#eef1f4',{dome:1,ring:3,logo:'#2b6cb0'})}
 function prill(x,y){box(x,y,2.4,2.4,58,'#d9dde2',{win:'#8fb7d6',fl:9,stripe:'#2b6cb0'});box(x+.4,y+.4,1.6,1.6,64,'#c4cad1',{walk:1})}
 function cooling(x,y,n){for(let i=0;i<n;i++)box(x+i*2.2,y,2,2,9,'#aeb8c2',{roof:'#5b6573'});}
 function tanker(x,y,len=14){return c=>{const hull=[[0,0],[2.6,0],[2.6,len],[1.3,len+1.6],[0,len]].map(([a,bb])=>[x+a,y+bb]);poly(c,hull.map(p=>P(p[0],p[1],-2)),'#4a1f1c');poly(c,hull.map(p=>P(p[0],p[1],4)),'#b23a3a');poly(c,[P(x+2.6,y,-2),P(x+2.6,y+len,-2),P(x+2.6,y+len,4),P(x+2.6,y,4)],'#8a2b2b');
  poly(c,[P(x+.25,y+.3,4),P(x+2.35,y+.3,4),P(x+2.35,y+len-.3,4),P(x+.25,y+len-.3,4)],'#3f6e4d');for(let k=2;k<len-2;k+=2){const q=P(x+1.3,y+k,4);px(c,q[0]-6,q[1],12,1,'#d7dde3')}
  const br=[P(x+.3,y+.6,4),P(x+2.3,y+.6,4)];poly(c,[br[0],br[1],[br[1][0],br[1][1]-9],[br[0][0],br[0][1]-9]],'#eef2f6');poly(c,[[br[0][0],br[0][1]-9],[br[1][0],br[1][1]-9],P(x+2.3,y+2,13),P(x+.3,y+2,13)],'#ffffff');const f=P(x+1.3,y+1.6,13);px(c,f[0]-1,f[1]-6,3,6,'#e87722');
  c.fillStyle='#fff';c.font='bold 6px monospace';const tq=P(x+2.6,y+len*.55,2);c.fillText('METHANOL',tq[0]-14,tq[1])}}
 /* ---------- fasilitas industri & kota tambahan (HD) ---------- */
 function lattice(x,y,h){add(x+y+.6,c=>{const a=P(x,y),bq=P(x+.6,y+.6);for(const q of [a,bq])hp(c,q[0],q[1]-h,.5,h,'#7d8896');for(let zz=0;zz<h;zz+=3){wl(c,[a[0],a[1]-zz],[bq[0],bq[1]-zz-3],'#9aa3ad');wl(c,[bq[0],bq[1]-zz],[a[0],a[1]-zz-3],'#9aa3ad')}wl(c,[a[0]-3,a[1]-h],[bq[0]+3,bq[1]-h],'#5b6573',1)})}
 function powerPlant(x,y){// pembangkit listrik tenaga gas: hall turbin, HRSG, dua cerobong, switchyard
  box(x,y,4.6,2.6,13,'#b9c4cf',{mat:'metal',stripe:'#e87722',roof:'#7d8896',rooftop:3});box(x+.2,y+2.9,2,1.6,9,'#d0d6dc',{mat:'metal',stripe:'#2b6cb0',doors:1});box(x+2.5,y+2.9,1.8,1.6,11,'#a7b2bd',{mat:'metal'});
  cyl(x+3.4,y-.7,.5,62,'#d9dee4',{ring:8,plat:20});cyl(x+4.6,y-.4,.5,62,'#d9dee4',{ring:8,plat:20});
  add(x+y+4.2,c=>{for(const [a,bb] of [[3.4,-.7],[4.6,-.4]]){for(const zz of [62,56]){const q=P(x+a,y+bb,zz);hp(c,q[0]-4.5,q[1]-1.5,9,3,'#c0392b');hp(c,q[0]-4.5,q[1]-1.5,9,.5,'#e86a5c')}const t=P(x+a,y+bb,62);hp(c,t[0]-.5,t[1]-2,1,1,'#ff3b3b')}});
  for(let i=0;i<3;i++){box(x+5.2+i*1.1,y+3.2,.8,.8,3,'#5b6573',{mat:'metal'});lattice(x+5.3+i*1.1,y+1.6,9)}
  add(x+y+7,c=>{const t1=P(x+5.6,y+1.9,9),t2=P(x+7.8,y+1.9,9);wl(c,t1,t2,'#3d4550');wl(c,[t1[0],t1[1]+2],[t2[0],t2[1]+2],'#3d4550')})}
 function distCenter(x,y,w,d){// pusat distribusi: gudang panjang, pintu bongkar muat, truk sandar
  box(x,y,w,d,10,'#dfe3e8',{mat:'metal',roof:'#aab4bf',doors:Math.floor(w/1.3),stripe:'#2b6cb0',sign:'#2b6cb0',rooftop:4});
  for(let i=0;i<Math.floor(w/1.3);i+=2)add(x+y+d+3,c=>{const u=(i+.5)*w/Math.floor(w/1.3);const tx=x+u-.35,ty=y+d+.25;const A=P(tx,ty+1.7),B=P(tx+.7,ty+1.7),C=P(tx+.7,ty),D=P(tx,ty);const h=4.5;poly(c,[A,B,[B[0],B[1]-h],[A[0],A[1]-h]],'#e9edf2');poly(c,[B,C,[C[0],C[1]-h],[B[0],B[1]-h]],'#bcc5cf');poly(c,[[A[0],A[1]-h],[B[0],B[1]-h],[C[0],C[1]-h],[D[0],D[1]-h]],'#ffffff');wl(c,[A[0],A[1]-2],[B[0],B[1]-2],'#e87722',1);const cab=[P(tx,ty+2.4),P(tx+.7,ty+2.4),P(tx+.7,ty+1.75),P(tx,ty+1.75)];poly(c,[cab[0],cab[1],[cab[1][0],cab[1][1]-4],[cab[0][0],cab[0][1]-4]],'#2b6cb0');poly(c,[[cab[0][0],cab[0][1]-4],[cab[1][0],cab[1][1]-4],[cab[2][0],cab[2][1]-4],[cab[3][0],cab[3][1]-4]],'#3d7fc4');hp(c,cab[0][0]+1,cab[0][1]-3.5,3,1.5,'#9fd3f5')});
  add(x+y-1,c=>{for(let i=0;i<6;i++){const a=P(x+w+.4,y+.3+i*.6),bq=P(x+w+1.4,y+.3+i*.6);wl(c,a,bq,'rgba(255,255,255,.8)')}})}
 function recycling(x,y){// fasilitas daur ulang: gedung pemilah, ban berjalan, tumpukan bal, bak sampah
  box(x,y,4,2.6,9,'#3f8f5a',{mat:'metal',roof:'#2f6e45',doors:2,stripe:'#f59e0b'});
  add(x+y+4.5,c=>{const a=P(x+4,y+1.3,6),bq=P(x+6.6,y+1.3,1.5),a2=P(x+4,y+1.8,6),b2=P(x+6.6,y+1.8,1.5);poly(c,[a,bq,b2,a2],'#3d4550');for(let k=0;k<8;k++){const u=k/8;wl(c,[a[0]+(bq[0]-a[0])*u,a[1]+(bq[1]-a[1])*u],[a2[0]+(b2[0]-a2[0])*u,a2[1]+(b2[1]-a2[1])*u],'#7d8896')}for(const u of [.1,.5,.9]){const q=[a2[0]+(b2[0]-a2[0])*u,a2[1]+(b2[1]-a2[1])*u];hp(c,q[0],q[1],.5,6-4.5*u,'#5b6573')}});
  const bc=['#2ba3e0','#f87171','#f59e0b','#9aa3ad','#3dbe8b'];for(let i=0;i<10;i++)box(x+5+(i%5)*.75,y+3+(i/5|0)*.75,.65,.65,2+(i%3)*.8,bc[i%5],{mat:'brick',walk:1});
  for(let i=0;i<3;i++)box(x+.3+i*1.3,y+3.1,1.1,.8,2,['#3dbe8b','#2b6cb0','#f59e0b'][i],{mat:'metal'});solid(x+5,y+3,3.8,1.6);
  add(x+y+7.5,c=>{const p=P(x+7.4,y+1.4);c.fillStyle='#8a6b4a';c.beginPath();c.moveTo(p[0]-8,p[1]);c.lineTo(p[0],p[1]-6);c.lineTo(p[0]+8,p[1]);c.closePath();c.fill();for(let k=0;k<14;k++)hp(c,p[0]-6+hash(k,2)*12,p[1]-1-hash(3,k)*4,1,.5,bc[k%5])})}
 function park(x,y,w,d){// taman kota: jalan setapak, air mancur, bangku, pohon
  add(x+y-1.2,c=>{poly(c,[P(x,y),P(x+w,y),P(x+w,y+d),P(x,y+d)],'#63b53a');for(let k=0;k<40;k++){const q=P(x+hash(k,5)*w,y+hash(6,k)*d);hp(c,q[0],q[1],.5,.5,k%3?'#7cc44a':'#ff7aa2')}const m1=P(x,y+d/2),m2=P(x+w,y+d/2),n1=P(x+w/2,y),n2=P(x+w/2,y+d);c.strokeStyle='#e7dcc0';c.lineWidth=3;c.beginPath();c.moveTo(m1[0],m1[1]);c.lineTo(m2[0],m2[1]);c.moveTo(n1[0],n1[1]);c.lineTo(n2[0],n2[1]);c.stroke();
   const f=P(x+w/2,y+d/2);c.fillStyle='#d8d2c2';c.beginPath();c.ellipse(f[0],f[1],12,6,0,0,7);c.fill();c.fillStyle='#3fb6e6';c.beginPath();c.ellipse(f[0],f[1],10,5,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.ellipse(f[0]-2,f[1]-1,4,1.5,0,0,7);c.fill();hp(c,f[0]-.5,f[1]-6,1.5,6,'#e9eef2')});
  for(const [a,bb] of [[.6,.6],[w-.6,.6],[.6,d-.6],[w-.6,d-.6],[w*.25,d*.25],[w*.75,d*.75]])tree(x+a,y+bb,1.15,(a*3|0)+1);bench(x+w/2-1.6,y+d/2-.6);bench(x+w/2+.9,y+d/2+.5);bin(x+w/2+1.2,y+d/2-1,'#3dbe8b')}
 function buildWorld(site){
  SID=site;Q.length=0;CS=0;buildMap();
  // laut: FPSO, sumur, pipa bawah laut (digambar di tanah)
  if(SID==='PIM'){fpso(18,0);wellhead(8,4);wellhead(28,2)}else{fpu(16,3);wellhead(6,5);wellhead(28,1);const rc=['#c0392b','#2f6f9f','#d35400','#2f9e6e'];for(const xx of [9,13,19,25])stilt(xx,12.4,['#f3efe4','#e8dcc6','#f6f1e9'][xx%3],rc[xx%4]);for(const xx of [11,17,23])stilt(xx,15.6,'#f6e7c1',rc[(xx+1)%4]);mosque2(20,9)}
  // KEK Arun (eks-LNG)
  if(SID==='PIM'){  for(const [x,y] of [[8,31],[15,31],[22,31],[8,38],[15,38]])lngTank(x,y);powerPlant(24.6,39.6);box(6,44,8,3,6,'#d6d0c2',{win:'#7fa9c9',mat:'brick'});cooling(18,45.2,4);}else{for(const [x,y] of [[7,31],[13,31],[19,31],[25,31],[7,37],[13,37]])lngTank(x,y);for(let k=0;k<4;k++){box(18+k*3.2,36,2.4,4,12,'#9aa7b8',{stripe:'#e87722'});cyl(19+k*3.2,41.5,.5,30,'#eef2f7',{ring:5,ladder:1})}cooling(6,43,6);powerPlant(20,44.6);for(const [x,y] of [[29,44],[30,47]])add(x+y,c=>{const p=P(x,y);px(c,p[0]-1,p[1]-70,2,70,'#8c96a3');for(let zz=10;zz<70;zz+=10)px(c,p[0]-3,p[1]-zz,6,1,'#c83a2b')})}
  CS=1;  // ORF & landing
  box(37.8,27,3,2,6,'#9aa7b8',{stripe:'#f59e0b',sign:'#2ba3e0'});cyl(43.8,28,.7,8,'#e7ecf2',{ring:3});cyl(45.4,28,.7,8,'#e7ecf2',{ring:3});cyl(39,31.5,1.1,5,'#d6dde6',{dome:1});
  CS=2;  // Z-1
  box(44,32,3.2,2,7,'#8d99a8',{stripe:'#f59e0b'});cyl(48.4,32.6,.55,14,'#eef2f7',{ring:4,ladder:1});cyl(49.8,32.6,.55,14,'#eef2f7',{ring:4,ladder:1});cyl(45,30.6,1,4,'#cfd6de',{dome:1});
  CS=3;  // Z-2 reformer
  box(51,30.5,5,3.5,16,'#c8662a',{stripe:'#5a2c10',win:'#ffd27a',fl:7});for(let i=0;i<3;i++)cyl(51.6+i*1.6,30.2,.32,34+i*3,'#6b7a8c',{ring:5});box(56.4,31,1.6,2.2,22,'#8e99a6',{stripe:'#f59e0b'});cyl(52,34.8,.7,10,'#e2e8ef',{ring:3});
  // Z-3
  cyl(59.5,31.6,1.2,30,'#dfe6ee',{ring:6,ladder:1,plat:8});box(61.5,30.6,3,2.4,9,'#2b6cb0',{stripe:'#f59e0b'});cyl(64.8,33.2,.7,12,'#cfd6de',{dome:1});
  // Z-4 kolom
  cyl(67,31.4,.9,56,'#eef2f7',{ring:9,ladder:1,plat:10});cyl(69.2,32,.8,44,'#eef2f7',{ring:7,ladder:1,plat:10});cyl(71,32.6,.55,30,'#e2e8ef',{ring:5});box(66,33.6,4,1.4,4,'#9aa3ad',{walk:1});
  CS=3;  // flare
  add(84+28.5,c=>{const p=P(83,28.5);px(c,p[0]-1,p[1]-80,2,80,'#8c96a3');for(let zz=10;zz<80;zz+=10)px(c,p[0]-3,p[1]-zz,6,1,'#c83a2b')});solid(82.6,28.2,.8,.8);
  CS=1;  // pipe rack utama + pipa gas
  rack(42,84,36.5,12);pipe([[37,22],[37,26],[40,27]],2,'#2ba3e0',3);pipe([[42,29],[42,37],[84,37]],12,'#2ba3e0',2);pipe([[42,37.4],[84,37.4]],12,'#e87722',2);pipe([[42,37.8],[84,37.8],[84,26]],12,'#8c96a3',2);pipe([[84,26],[80,26],[80,14]],6,'#3dbe8b',2);
  CS=2;  // Z-7 utilitas
  cooling(46,45,4);box(54,44.5,3,3,12,'#5c7a99',{stripe:'#f59e0b',win:'#cfe6ff'});cyl(48,50.4,1.6,7,'#cbd3dc',{ring:2});cyl(51.6,50.4,1.6,7,'#cbd3dc',{ring:2});box(53.8,49,3,2,5,'#3a6d4f',{rooftop:2});
  CS=1;  // Z-8 kantor
  box(59,47,6,4,18,'#f3efe4',{win:'#7fb6e6',fl:6,sign:'#0b2a5b',rooftop:2});box(65.5,48,3,2.5,8,'#d9d2c3',{win:'#7fb6e6'});for(let i=0;i<6;i++)car(59+i*1.1,52.2,['#f87171','#2ba3e0','#f2f4f7','#3dbe8b','#f59e0b','#5b6573'][i],0);
  CS=2;  // Z-5 tank farm
  add(-900,c=>{const a=P(69,41),bq=P(78,41),cc=P(78,50),d=P(69,50);c.strokeStyle='#8a8070';c.lineWidth=2;c.beginPath();[a,bq,cc,d,a].forEach((q,i)=>i?c.lineTo(q[0],q[1]-2):c.moveTo(q[0],q[1]-2));c.stroke()});
  for(const [x,y] of [[71,43],[75,43],[71,47.5],[75,47.5]])cyl(x,y,1.6,13,'#f2f4f7',{ring:3,logo:'#e87722'});
  CS=2;  // gudang, bengkel
  box(73,52,5,2.5,9,'#b8c3cf',{mat:'metal',doors:3,rooftop:2,stripe:'#2b6cb0'});box(45,51.5,4,2.5,7,'#c9c2b0',{mat:'brick',doors:2});
  CS=1;  // dermaga produk
  add(78+12,c=>{});box(77.6,12,3.4,1,1,'#7a6f63',{walk:1,flat:1});
  // crew boat dock
  CS=0;  // PIM eksisting / Pupuk Kaltim
  if(SID==='PIM'){prill(92,33);box(96,33,8,5,20,'#c8ced6',{win:'#8fb7d6',fl:7,stripe:'#2b6cb0',rooftop:3});box(96,40,10,6,9,'#e0e4e9',{roof:'#9aa3ad'});cyl(89,44,2,16,'#eef1f4',{ring:3,logo:'#3dbe8b'});cyl(94,48,1.4,22,'#dfe6ee',{ring:4});box(100,47,6,4,7,'#b8c3cf',{win:'#2b4f78'});cyl(108,34,.4,36,'#8c96a3',{});}else{for(const xx of [89,95,101])prill(xx,32);for(const xx of [90,98])sph(xx,41,1.6,'#e6ebf0');box(102,38,7,5,14,'#c8ced6',{win:'#8fb7d6',stripe:'#2b6cb0',rooftop:3});box(92,45,9,5,9,'#e0e4e9',{roof:'#9aa3ad'});cyl(106,47,1.5,18,'#dfe6ee',{ring:4,logo:'#3dbe8b'});cooling(88,48,3)}
  if(SID==='PIM'){
  // kota: pusat ruko & gedung di sepanjang jalan utama, gampong di luar
  const roofs=['#c0392b','#d35400','#8e5a3c','#2f6f9f','#7f8c8d'],walls=['#f3efe4','#e8dcc6','#f6f1e9','#dfe6ee'];
  for(let x=2;x<39;x+=8)ruko(x,57.6,6,1+(x%3),0);for(let x=44;x<58;x+=8)ruko(x,57.6,6,2,0);for(let x=63;x<82;x+=8)ruko(x,57.6,6,1+((x/8|0)%3),0);for(let x=88;x<108;x+=8)ruko(x,57.6,6,2,0);
  for(let y=60;y<69;y+=8)ruko(43.6,y,6,2,1);for(let y=60;y<69;y+=8)ruko(62.6,y,6,1,1);
  tower(46,61,3,3,7,'#dfe6ee');tower(51,62,3,2.5,5,'#c9d6e3','#7fc0ea');tower(66,61,3.5,3,9,'#e6e0d4','#a8d4f0');tower(72,62,3,3,6,'#d0d8e0');box(66,66,6,2.5,8,'#f6f1e9',{win:'#4fa3d1',sign:'#f87171',rooftop:2});
  for(let x=2;x<108;x+=3)for(let y=62;y<84;y+=3){if((x>=44&&x<=60&&y>=70&&y<=83)||(x<30&&y<68)||(x>=28&&x<=38&&y>=71&&y<=80)||(x>=40&&x<=48)||(x>=83&&x<=86)||(x>=59&&x<=75&&y<70)||(y>=69&&y<=71)||(x>=44&&x<=58&&y<70))continue;const r=hash(x,y);if(r<.14)villa(x,y);else if(r<.18)flower(x+1,y+1);else if(r<.5)house(x+r*.6,y+.3,walls[(x+y)%4],roofs[(x*3+y)%5]);else if(r<.85)tree(x+.6+r,y+.6,1+r*.3,x+y);else palm(x+.8,y+.8)}
  islamicCenter(49.5,72.5);nameSign(46.8,81.2,'LHOKSEUMAWE','#ffffff','#1d6b3a','#3a3f47');for(const [fx,fy] of [[47.6,71.6],[58.2,71.6],[47.6,80.4],[58.4,80.4]])palm(fx,fy);box(22,72,7,4,8,'#f6f1e9',{win:'#4fa3d1',sign:'#e87722'});
  }else{
  // Bontang: kota kecil, perumahan karyawan, hutan & bukit
  {const roofs=['#c0392b','#2f6f9f','#d35400','#7f8c8d'],walls=['#f3efe4','#e8dcc6','#f6f1e9','#dfe6ee'];
  for(let x=44;x<82;x+=8)ruko(x,57.6,6,1+((x/8|0)%2),0);tower(64,60,3,3,6,'#e6e0d4','#a8d4f0');box(70,60,6,3,8,'#f6f1e9',{win:'#4fa3d1',sign:'#2ba3e0',rooftop:2});mosque(52,64);tuguBontang(39.6,44.6,61.2);nameSign(32.6,62.6,'BONTANG','#ffd84a','#8a5a00','#2b2f36');flower(31.6,61);flower(38.4,61);
  for(let x=32;x<88;x+=2.6)for(let y=62;y<73;y+=2.6){if((x>=31&&x<=40&&y>=60&&y<=65.5)||(x>=77&&x<=85&&y>=63&&y<=69)||(x>=40&&x<=44)||(x>=59&&x<=62)||(y>=69&&y<=71)||(x>=50&&x<=56&&y<68)||(x>=63&&x<=77&&y<64))continue;(hash(x*9|0,y*7|0)<.15?villa(x,y):house(x,y,walls[(x*2+y|0)%4],roofs[(x+y|0)%4]))}
  for(let x=0;x<GX;x++)for(let y=56;y<GY;y++)if(T[x][y]===11&&hash(x*7,y*3)>.25)tree(x+.5,y+.5,1.1+hash(x,y)*.5,x+y+1);}
  }
  // ---- detail pengisi ala kota padat ----
  CS=3;const nearSt=(x,y)=>ST.some(s=>Math.hypot(s.x-x,s.y-y)<2.6)||Math.hypot(34.5-x,23.6-y)<2.5;
  for(let x=44;x<84;x++)for(let y=30;y<53;y++){if(T[x][y]!==4||!walk[x][y]||nearSt(x+.5,y+.5)||(y>=36&&y<=41)||x===57)continue;const r=hash(x*7,y*13);
   if(r>.9)cyl(x+.5,y+.5,.32,5+r*8,['#e7ecf2','#cfd6de','#f2f4f7'][x%3],{ring:2,walk:1});else if(r>.83)box(x+.15,y+.15,.7,.7,3+(r*20|0)%3,['#3a6d4f','#5c7a99','#9aa7b8','#c8662a'][y%4],{stripe:'#f59e0b',walk:1});else if(r>.8)add(x+y,c=>{const p=P(x+.5,y+.5);px(c,p[0]-3,p[1]-2,6,2,'#e87722');px(c,p[0]-2,p[1]-4,4,2,'#2b6cb0')})}
  CS=0;
  // pagar keliling tapak
  add(-800,c=>{const pts=[[43,29],[85,29],[85,54],[43,54],[43,29]];for(let i=0;i<4;i++){const [a,bq]=[pts[i],pts[i+1]];const n=Math.hypot(bq[0]-a[0],bq[1]-a[1])*2;for(let k=0;k<=n;k++){const u=k/n,q=P(a[0]+(bq[0]-a[0])*u,a[1]+(bq[1]-a[1])*u);px(c,q[0],q[1]-5,1,5,'#7d8794')}const q1=P(...a,4),q2=P(...bq,4);c.strokeStyle='rgba(125,135,148,.8)';c.lineWidth=1;c.beginPath();c.moveTo(q1[0],q1[1]);c.lineTo(q2[0],q2[1]);c.stroke()}});
  // pipa antarunit
  CS=3;  pipe([[47,34],[51,34]],6,'#8c96a3');pipe([[56,33.5],[59,33.5]],9,'#e87722');pipe([[64,33],[66,33]],7,'#bfe8ff');pipe([[69.5,34.5],[72,41]],5,'#3dbe8b');pipe([[52,44],[52,38]],10,'#8c96a3');pipe([[60,46],[60,38.5]],8,'#2ba3e0');
  CS=0;
  // kontainer & truk di KEK dan PIM
  for(let i=0;i<10;i++)box(6+(i%5)*1.3,49+(i/5|0)*1.6,1.1,1.4,4+(i%3)*3,['#c0392b','#2b6cb0','#3dbe8b','#f59e0b','#e87722'][i%5],{stripe:'rgba(0,0,0,.25)'});
  for(let i=0;i<8;i++)box(88+(i%4)*1.4,50+(i/4|0)*1.5,1.1,1.2,4,['#2b6cb0','#f87171','#5b6573','#f59e0b'][i%4]);
  // zebra cross
  // pohon tepi & kebun
  for(let x=0;x<GX;x++)for(let y=0;y<GY;y++){if(T[x][y]===0&&hash(x*3,y*5)>.5&&walk[x][y]&&!(x>=36&&x<=86&&y>=24&&y<=54))tree(x+.5,y+.5,.9+hash(x,y)*.4,x)}
  if(SID==='PIM'){parking(55,65.5,3,2.4);parking(69,66.5,3.2,2.4);for(const [x,y] of [[47,65],[59,58.3],[75,69],[50,69]])flower(x,y)}else{parking(70,63.6,4,2.4);parking(56,66,3,2.4)}
  // kawasan industri pendukung: pusat distribusi & daur ulang
  CS=0;distCenter(3,59.6,10,3);recycling(16,59.8);bin(14.5,63.5,'#3dbe8b');bin(15.2,63.5,'#2b6cb0');
  if(SID==='PIM')park(30,72.6,7,6);else park(78,63.6,6,4.6);
  for(const x of [20,66,100])halte(x,53.6);for(const x of [24,72])halte(x,57.05);
  tlight(40.6,54.6);tlight(43.4,57.3);tlight(83.6,54.6);tlight(86.4,57.3);sign(39.4,57.3,'#2b6cb0');sign(88,54.4);sign(44,26,'#f59e0b');sign(82,26,'#f59e0b');
  for(const x of [9,33,52,90,104])bench(x,54.3);for(const x of [11,35,95])bin(x,54.4,'#2f9e6e');
  for(let x=1;x<GX;x+=6)lamp(x,57.4);for(let x=4;x<GX;x+=6)lamp(x,54.4);for(let y=26;y<84;y+=5){lamp(43.4,y);lamp(86.4,y)}
  // tumpukan pipa di darat
  // urutkan & render ke cache
  renderCache(site);
 }
 const RES=2,CH=[];let miniCv=null;
 function renderCache(site){
  CH.length=0;const nx=2,ny=2,cw=Math.ceil(WW/nx),chh=Math.ceil(WH/ny);
  const items=Q.filter(o=>o.s<=BS).sort((a,bb)=>a.k-bb.k);
  const lab=(x,y,t,col='#0b2a5b',bg='rgba(255,255,255,.9)')=>{const p=P(x,y,0);b.font='bold 10px Fira Sans,sans-serif';const w=b.measureText(t).width+8;b.fillStyle=bg;b.fillRect(Math.round(p[0]-w/2),p[1]-6,w,12);b.fillStyle=col;b.textAlign='center';b.fillText(t,p[0],p[1]+3.5)};
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const cv2=document.createElement('canvas');cv2.width=cw*RES;cv2.height=chh*RES;b=cv2.getContext('2d');b.imageSmoothingEnabled=false;b.setTransform(RES,0,0,RES,-i*cw*RES,-j*chh*RES);
   b.fillStyle='#0d4a86';b.fillRect(i*cw,j*chh,cw,chh);b.save();b.beginPath();b.rect(i*cw,j*chh,cw,chh);b.clip();drawGround(b);items.forEach(o=>o.fn(b));
   lab(14,13,SITE[site].fpso,'#fff','rgba(6,24,54,.85)');lab(16,50,SITE[site].lng);lab(98,54,SITE[site].old);lab(site==='PIM'?72:56,79,SITE[site].town);if(site==='PIM')lab(53,70.6,'Masjid Islamic Center Lhokseumawe','#fff','rgba(29,107,58,.9)');else lab(42.4,59.4,'Tugu Kota Bontang','#0f1b2d','rgba(247,220,74,.95)');lab(26,18,SITE[site].pipe,'#fff','rgba(43,163,224,.9)');lab(79,9,SITE[site].port,'#fff','rgba(6,24,54,.85)');lab(10,66.6,'Pusat distribusi & daur ulang');
   b.restore();CH.push({cv:cv2,x0:i*cw,y0:j*chh,w:cw,h:chh})}
  miniCv=document.createElement('canvas');miniCv.width=264;miniCv.height=200;const m=miniCv.getContext('2d');m.imageSmoothingEnabled=true;m.imageSmoothingQuality='high';CH.forEach(ch=>m.drawImage(ch.cv,ch.x0/WW*264,ch.y0/WH*200,ch.w/WW*264,ch.h/WH*200));
  world=CH;wc=b;
 }
 // salin potongan dunia (koordinat 1x) ke kanvas viewport ber-resolusi RES
 function blit(c,sx,sy,vw,vh){CH.forEach(ch=>{const x0=Math.max(sx,ch.x0),y0=Math.max(sy,ch.y0),x1=Math.min(sx+vw,ch.x0+ch.w),y1=Math.min(sy+vh,ch.y0+ch.h);if(x1<=x0||y1<=y0)return;c.drawImage(ch.cv,(x0-ch.x0)*RES,(y0-ch.y0)*RES,(x1-x0)*RES,(y1-y0)*RES,(x0-sx)*RES,(y0-sy)*RES,(x1-x0)*RES,(y1-y0)*RES)})}
 function drawGround(c){
  const base={6:'#1b5f9e',1:'#3a8fd0',2:'#e9dcae',3:'#585d65',4:'#cdc8bc',7:'#5e9440',8:'#8a7a66',9:'#d3cfc6',10:'#4f7f45',11:'#3f7a3a',0:'#5aa832'};
  const col=(t,x,y)=>{const n=(hash(x,y)-.5)*.05;return sh(base[t]||base[0],1+n)};
  const tq=(x,y,u,v)=>P(x+u,y+v);
  for(let s=0;s<GX+GY;s++)for(let x=0;x<GX;x++){const y=s-x;if(y<0||y>=GY)continue;const t=T[x][y];const a=P(x,y),bq=P(x+1,y),cc=P(x+1,y+1),d=P(x,y+1);const cl=col(t,x,y);poly(c,[a,bq,cc,d],cl);c.strokeStyle=cl;c.lineWidth=.5;c.stroke();
   const h=(k)=>hash(x*13+k,y*7+k*3);
   if(t===0){// rumput: rumpun 3 warna, sesekali bunga liar
    for(let k=0;k<7;k++){const q=tq(x,y,h(k),h(k+9));const r=h(k+20);hp(c,q[0],q[1],r>.5?1:.5,.5,r>.8?'#86cf52':r>.45?'#4c9a2a':'#3f8a22');if(r>.7)hp(c,q[0]+.5,q[1]-.5,.5,.5,'#9be064')}
    if(h(40)>.93){const q=tq(x,y,.5,.5);hp(c,q[0],q[1],.5,.5,['#ffd23f','#ffffff','#ff7aa2'][x%3])}}
   else if(t===1||t===6){// air: riak terang & gelap
    if(h(1)>.6){const q=tq(x,y,h(2),h(3));hp(c,q[0]-2,q[1],4,.5,'rgba(255,255,255,.28)');hp(c,q[0]-1,q[1]+.5,2.5,.5,'rgba(0,30,70,.18)')}}
   else if(t===2){for(let k=0;k<4;k++){const q=tq(x,y,h(k),h(k+5));hp(c,q[0],q[1],.5,.5,k%2?'#d6c690':'#f7eccb')}}
   else if(t===3){// aspal: butiran halus
    for(let k=0;k<5;k++){const q=tq(x,y,h(k),h(k+4));hp(c,q[0],q[1],.5,.5,k%2?'#6a7078':'#4b5058')}}
   else if(t===4){// beton: sambungan panel tiap 2 petak, noda oli
    if(x%2===0)wl(c,a,d,'rgba(0,0,0,.09)');if(y%2===0)wl(c,a,bq,'rgba(0,0,0,.09)');if(h(7)>.96){const q=tq(x,y,.5,.5);c.fillStyle='rgba(40,40,40,.18)';c.beginPath();c.ellipse(q[0],q[1],3,1.4,0,0,7);c.fill()}}
   else if(t===9){// trotoar: paving
    wl(c,tq(x,y,.5,0),tq(x,y,.5,1),'rgba(0,0,0,.1)');wl(c,tq(x,y,0,.5),tq(x,y,1,.5),'rgba(0,0,0,.1)');hp(c,a[0]-.5,a[1]+.5,1,.5,'rgba(255,255,255,.35)')}
   else if(t===7&&(x+y)%2===0){const m=P(x+.5,y+.5);c.fillStyle='#2e6b2a';c.fillRect(m[0]-2,m[1]-5,5,4);c.fillStyle='#4a8f3a';c.fillRect(m[0]-1,m[1]-6,3,2);hp(c,m[0]-1,m[1]-6,1,.5,'#7cc44a');hp(c,m[0],m[1]-1,.5,1.5,'#6b4a2b')}
   else if(t===8){wl(c,tq(x,y,0,.5),tq(x,y,1,.5),'rgba(0,0,0,.25)');wl(c,tq(x,y,.5,0),tq(x,y,.5,1),'rgba(0,0,0,.12)')}
   else if(t===10){const m=P(x+.5,y+.5);for(let k=0;k<3;k++){const ox=(hash(x+k,y)-.5)*12;c.fillStyle='#2f5f2c';c.fillRect(m[0]+ox-3,m[1]-4,6,3);c.fillStyle='#3f7d38';c.fillRect(m[0]+ox-2,m[1]-5,4,2);c.fillStyle='#6b4a2b';c.fillRect(m[0]+ox-2,m[1]-1,1,2);c.fillRect(m[0]+ox+1,m[1]-1,1,2)}}
   // kerb: tepi aspal bertemu non-aspal → garis terang + saluran air gelap
   if(t===3){const nb=(dx,dy)=>{const r=T[x+dx];const v=r&&r[y+dy];return v!==undefined&&v!==3&&v!==1&&v!==6};
    if(nb(0,-1)){wl(c,a,bq,'#eeeae2',1);wl(c,tq(x,y,0,.12),tq(x,y,1,.12),'rgba(40,60,80,.45)')}if(nb(0,1)){wl(c,d,cc,'#eeeae2',1);wl(c,tq(x,y,0,.88),tq(x,y,1,.88),'rgba(40,60,80,.45)')}
    if(nb(-1,0)){wl(c,a,d,'#eeeae2',1);wl(c,tq(x,y,.12,0),tq(x,y,.12,1),'rgba(40,60,80,.45)')}if(nb(1,0)){wl(c,bq,cc,'#eeeae2',1);wl(c,tq(x,y,.88,0),tq(x,y,.88,1),'rgba(40,60,80,.45)')}}
  }
  // marka jalan: garis tengah putus-putus tajam, garis tepi
  c.setLineDash([4,4]);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=.75;RL.forEach(([x0,y0,x1,y1,w])=>{if(w<2)return;const a=P(x0+w/2,y0+w/2),bq=P(x1+w/2,y1+w/2);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(bq[0],bq[1]);c.stroke()});c.setLineDash([]);
  c.strokeStyle='rgba(245,183,0,.55)';c.lineWidth=.5;RL.forEach(([x0,y0,x1,y1,w])=>{if(w<2)return;const hz=y0===y1;for(const o of [.15,w-.15]){const a=hz?P(x0,y0+o):P(x0+o,y0),bq=hz?P(x1+1,y1+o):P(x1+o,y1+1);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(bq[0],bq[1]);c.stroke()}});
  // zebra cross di setiap persimpangan jalan utama
  const XS=[];RL.forEach(r=>{if(r[4]<2||r[1]!==r[3])return;RL.forEach(v=>{if(v[4]<2||v[0]!==v[2])return;if(v[0]>=r[0]&&v[0]<=r[2]&&r[1]>=v[1]&&r[1]<=v[3])XS.push([v[0],r[1]])})});
  XS.forEach(([x,y])=>{for(const [u0,v0,du,dv] of [[-1,0,0,1],[2.2,0,0,1],[0,-1,1,0],[0,2.2,1,0]])for(let k=0;k<6;k++){const s0=.15+k*.3;const a=du?P(x+s0,y+v0):P(x+u0,y+s0),bq=du?P(x+s0,y+v0+.75):P(x+u0+.75,y+s0);c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=.6;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(bq[0],bq[1]);c.stroke()}});
  // pipa bawah laut (garis putus di dasar laut)
  c.setLineDash([4,3]);c.strokeStyle='rgba(180,230,255,.75)';c.lineWidth=1.5;c.beginPath();const pts=[[21,15],[24,18],[30,21],[36,22]];pts.forEach((p,i)=>{const q=P(...p);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke();c.setLineDash([]);
  // garis pantai: busa berlapis
  for(let x=0;x<GX;x++){const y=shoreY(x)-1;const a=P(x,y+1),bq=P(x+1,y+1);wl(c,a,bq,'rgba(255,255,255,.75)',.75);const a2=P(x,y+.75),b2=P(x+1,y+.75);if(hash(x,3)>.3)wl(c,a2,b2,'rgba(255,255,255,.35)')}
 }
 /* =================== RUNTIME & KAMERA =================== */
 const low=document.createElement('canvas'),lc=low.getContext('2d');
 let W=0,H=0,dpr=1,Z=1,raf=null,last=0,t=0;
 const cam={x:0,y:0,tx:0,ty:0};
 const traffic=[];for(let i=0;i<16;i++)traffic.push({u:hash(i,9),lane:i%4,sp:.012+hash(i,3)*.01,col:['#f87171','#2ba3e0','#f2f4f7','#f59e0b','#3dbe8b','#9b59b6'][i%6]});
 const lanes=[[[0,55.3],[111,55.3]],[[111,56.3],[0,56.3]],[[41.3,85],[41.3,24]],[[85.3,24],[85.3,85]]];
 const steam=[];
 const pl={x:58,y:74,vx:0,vy:0,step:0},keysG={},joy={x:0,y:0};let near=false;
 const free=(i,j)=>{const w=walk[i]&&walk[i][j];return w===true||(typeof w==='number'&&w>BS)};
 function collide(x,y){return !free(Math.floor(x),Math.floor(y))}
 function spot(x,y){if(free(Math.floor(x),Math.floor(y)))return [x,y];for(let r=1;r<9;r++)for(let a=0;a<16;a++){const xx=Math.floor(x+Math.cos(a/16*6.283)*r)+.5,yy=Math.floor(y+Math.sin(a/16*6.283)*r)+.5;if(free(Math.floor(xx),Math.floor(yy)))return [xx,yy]}return [x,y]}
 function size(){const r=cv.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);low.width=Math.ceil(W/Z*RES)+4;low.height=Math.ceil(H/Z*RES)+4;lc.imageSmoothingEnabled=false}
 function setZoom(z){Z=Math.max(1,Math.min(3,z));size()}
 function look(){}
 function person(c,x,y,col,stp,mv){const p=P(x,y);const sw=mv?Math.round(Math.sin(stp)*1.5):0;c.fillStyle='rgba(0,0,0,.25)';c.fillRect(p[0]-3,p[1]-1,7,2);c.fillStyle='#1d2a3a';c.fillRect(p[0]-2+sw,p[1]-4,2,4);c.fillRect(p[0]+1-sw,p[1]-4,2,4);c.fillStyle=col;c.fillRect(p[0]-3,p[1]-10,7,6);c.fillStyle='rgba(255,255,255,.9)';c.fillRect(p[0]-3,p[1]-7,7,1);c.fillStyle='#f0c9a0';c.fillRect(p[0]-2,p[1]-13,5,3);c.fillStyle='#f59e0b';c.fillRect(p[0]-3,p[1]-15,7,2)}
 function crane(c,x,y,h,ang){const p=P(x,y);c.fillStyle='rgba(0,0,0,.15)';c.fillRect(p[0]-4,p[1]-1,9,2);for(let z=0;z<h;z+=3){c.fillStyle=z%6?'#f59e0b':'#d49a00';c.fillRect(p[0]-1,p[1]-z-3,3,3)}const tx=p[0]+Math.cos(ang)*34,ty=p[1]-h+Math.sin(ang)*9;c.strokeStyle='#f59e0b';c.lineWidth=2;c.beginPath();c.moveTo(p[0]-Math.cos(ang)*10,p[1]-h-Math.sin(ang)*3);c.lineTo(tx,ty);c.stroke();c.fillStyle='#5b6573';c.fillRect(p[0]-Math.cos(ang)*10-3,p[1]-h-Math.sin(ang)*3-2,6,4);c.strokeStyle='#333';c.lineWidth=1;c.beginPath();c.moveTo(tx-4,ty);c.lineTo(tx-4,ty+18);c.stroke();c.fillStyle='#9aa3ad';c.fillRect(tx-7,ty+18,6,3)}
 function truck(c,x,y,dir,col){const w=dir?1.6:.6,d=dir?.6:1.6,h=4;const A=P(x,y+d),B=P(x+w,y+d),C=P(x+w,y),D=P(x,y);poly(c,[A,B,[B[0],B[1]-h],[A[0],A[1]-h]],sh(col,.8));poly(c,[B,C,[C[0],C[1]-h],[B[0],B[1]-h]],sh(col,.6));poly(c,[[A[0],A[1]-h],[B[0],B[1]-h],[C[0],C[1]-h],[D[0],D[1]-h]],sh(col,1.1));const m=P(x+w/2,y+d/2,h);px(c,m[0]-4,m[1]-1,8,1,'#e87722')}
 function update(dt){
  let ix=(keysG.d||keysG.arrowright?1:0)-(keysG.a||keysG.arrowleft?1:0)+joy.x,iy=(keysG.s||keysG.arrowdown?1:0)-(keysG.w||keysG.arrowup?1:0)+joy.y;if(PAN.classList.contains('on')&&!PAN.classList.contains('min')){ix=0;iy=0}
  const m=Math.hypot(ix,iy);if(m>1){ix/=m;iy/=m}const wx=(ix+iy*2)/2,wy=(iy*2-ix)/2,wm=Math.hypot(wx,wy)||1,sp=7*(keysG.shift?1.7:1);
  const tvx=m>.05?wx/wm*sp*Math.min(1,m):0,tvy=m>.05?wy/wm*sp*Math.min(1,m):0,a=1-Math.exp(-dt*10);pl.vx+=(tvx-pl.vx)*a;pl.vy+=(tvy-pl.vy)*a;
  const nx=pl.x+pl.vx*dt,ny=pl.y+pl.vy*dt;if(!collide(nx,pl.y))pl.x=nx;else pl.vx=0;if(!collide(pl.x,ny))pl.y=ny;else pl.vy=0;pl.step+=Math.hypot(pl.vx,pl.vy)*dt*2.4;
  if(!drag){const tp=P(pl.x,pl.y,10);cam.tx=tp[0];cam.ty=tp[1]}
  const c=1-Math.exp(-dt*5);cam.x+=(cam.tx-cam.x)*c;cam.y+=(cam.ty-cam.y)*c;
  const Qn=G.quest;near=!!Qn&&Math.hypot(pl.x-Qn.x,pl.y-Qn.y)<2.2;const pr=$('#gprompt');if(near&&!PAN.classList.contains('on')){pr.style.display='block';pr.textContent=(matchMedia('(pointer:coarse)').matches?'Ketuk Aksi: ':'Tekan E: ')+Qn.n}else pr.style.display='none';
  traffic.forEach(v=>v.u=(v.u+v.sp*dt*(v.lane>1?1.6:1))%1);
  const op=G.phase==='ops'||G.phase==='end';
  if(op&&Math.random()<dt*10*G.util)for(const [x,y] of [[46,45],[48.2,45],[50.4,45],[52.6,45]])steam.push({x:x+1,y:y+1,z:10,a:1,r:2});
  if(Math.random()<dt*6)steam.push({x:98,y:42,z:9,a:1,r:2});
  steam.forEach(s=>{s.z+=dt*9;s.x+=dt*.5;s.r+=dt*2.2;s.a-=dt*.35});while(steam.length&&steam[0].a<=0)steam.shift();
  G.shipU=(G.shipU+dt/14)%1;
 }
 function render(){
  if(!world)return;const vw=low.width/RES,vh=low.height/RES,sx=Math.round((cam.x-vw/2)*RES)/RES,sy=Math.round((cam.y-vh/2)*RES)/RES;
  lc.setTransform(1,0,0,1,0,0);lc.fillStyle='#0d4a86';lc.fillRect(0,0,low.width,low.height);blit(lc,sx,sy,vw,vh);
  lc.save();lc.setTransform(RES,0,0,RES,-sx*RES,-sy*RES);
  for(let i=0;i<70;i++){const gx=hash(i,1)*GX,gy=hash(1,i)*22;if(!isSea(gx|0,gy|0))continue;const p=P(gx,gy);const k=(Math.sin(t*2+i)+1)/2;if(k>.7){lc.fillStyle=`rgba(255,255,255,${(k-.7)*2})`;lc.fillRect(p[0],p[1],4,1)}}
  const op=G.phase==='ops'||G.phase==='end';
  // kapal: bersandar saat memuat ekspor, lalu berangkat
  const bob=Math.round(Math.sin(t*1.1));if(op&&G.lastExp>0){const u=G.shipU,dep=u<.55?0:(u-.55)/.45,e=dep*dep;lc.save();lc.translate(0,bob);tanker(81.2+e*8,-1.6-e*26,13)(lc);lc.restore()}else if(G.phase!=='ops'){lc.save();lc.translate(0,bob);tanker(92,-14,13)(lc);lc.restore()}
  {const p=P(33.6,22.4);lc.fillStyle='#f2f4f7';lc.fillRect(p[0]-7,p[1]-4,14,4);lc.fillStyle='#e87722';lc.fillRect(p[0]-7,p[1]-1,14,2);lc.fillStyle='#2b6cb0';lc.fillRect(p[0]-3,p[1]-8,6,4)}
  const fl=(x,y,z,s)=>{const p=P(x,y,z);const f=1+Math.sin(t*19)*.2+Math.sin(t*7)*.15;lc.fillStyle='rgba(255,120,20,.55)';lc.beginPath();lc.ellipse(p[0],p[1]-6*s*f,4*s,8*s*f,0,0,7);lc.fill();lc.fillStyle='rgba(255,230,150,.95)';lc.beginPath();lc.ellipse(p[0],p[1]-4*s*f,2*s,4*s*f,0,0,7);lc.fill()};
  if(BS>=3&&op)fl(83,28.5,80,1.1);
  {const bm=SID==='PIM'?P(19.5,-2.4,30):P(21,3,48);const f=1+Math.sin(t*15)*.2;lc.fillStyle='rgba(255,120,20,.6)';lc.beginPath();lc.ellipse(bm[0],bm[1]-6*f,4,8*f,0,0,7);lc.fill()}
  if(Math.sin(t*3)>0){for(const [x,y,z] of [[67,31.4,56],[59.5,31.6,30],[94,48,22]]){if(BS<3&&x<80)continue;const p=P(x,y,z);lc.fillStyle='#ff3b3b';lc.fillRect(p[0],p[1]-2,2,2)}}
  traffic.forEach(v=>{const ln=lanes[v.lane];const x=ln[0][0]+(ln[1][0]-ln[0][0])*v.u,y=ln[0][1]+(ln[1][1]-ln[0][1])*v.u;drawCar(lc,x,y,v.col,v.lane<2?1:0)});
  // truk tangki domestik (jumlah mengikuti volume dalam negeri)
  if(op){const n=Math.round((G.lastDom||0)/120);for(let i=0;i<n;i++){const u=(t*.03+i/n)%1;const x=84.5-u*84;truck(lc,x,55.25,1,'#e9edf2')}}
  // konstruksi: crane & pekerja
  if(G.phase==='build'||(G.phase==='fid'&&BS>0)){const cr=[[52,33],[60,32],[68,33],[48,46],[73,46]];cr.forEach(([x,y],i)=>{if(i<BS+2)crane(lc,x,y,60,t*.3+i)});for(let i=0;i<14;i++){const x=45+(i*2.7)%36,y=37+((i*5)%14),wob=Math.sin(t*2+i)*.3;person(lc,x+wob,y,['#f59e0b','#e87722','#2ba3e0'][i%3],t*6,true)}}
  if(op){for(let i=0;i<8;i++){const x=46+i*4,y=39+Math.sin(t*.5+i)*.8;person(lc,x,y,['#e87722','#2ba3e0','#3dbe8b'][i%3],t*6,true)}
   for(let i=0;i<30;i++){const u=(t*.06*(.4+G.util)+i/30)%1;const q=P(42+u*42,37,12);lc.fillStyle=u<.5?'#bfe8ff':'#b6ffc2';lc.fillRect(q[0],q[1]-1,2,2)}}
  // label unit (setelah dibangun)
  if(BS>=1)ST.forEach(s=>{if(s.sea)return;const p=P(s.x,s.y);lc.font='bold 10px Fira Sans,sans-serif';const tx=`${s.id} ${s.n}`;const w=lc.measureText(tx).width+8;lc.fillStyle='rgba(6,24,54,.82)';lc.fillRect(p[0]-w/2,p[1]+6,w,12);lc.fillStyle='#fff';lc.textAlign='center';lc.fillText(tx,p[0],p[1]+15)});
  if(BS===0){const p=P(64,46);lc.font='bold 12px Fira Sans,sans-serif';const tx=G.site?'Lahan tapak pabrik (belum dibangun)':'';if(tx){const w=lc.measureText(tx).width+12;lc.fillStyle='rgba(245,183,0,.95)';lc.fillRect(p[0]-w/2,p[1]-10,w,18);lc.fillStyle='#2a1b00';lc.textAlign='center';lc.fillText(tx,p[0],p[1]+3)}}
  steam.forEach(s=>{const p=P(s.x,s.y,s.z);lc.fillStyle=`rgba(255,255,255,${Math.max(0,s.a)*.55})`;lc.beginPath();lc.arc(p[0],p[1],s.r,0,7);lc.fill()});
  const Qn=G.quest;if(Qn){const p=P(Qn.x,Qn.y);const k=Math.sin(t*4)*.5+.5;const gr=lc.createLinearGradient(0,p[1]-90,0,p[1]);gr.addColorStop(0,'rgba(245,183,0,0)');gr.addColorStop(1,'rgba(245,183,0,.55)');lc.fillStyle=gr;lc.fillRect(p[0]-5,p[1]-90,10,90);lc.strokeStyle='#f59e0b';lc.lineWidth=2;lc.beginPath();lc.ellipse(p[0],p[1],14+k*3,7+k*1.5,0,0,7);lc.stroke();
   const by=p[1]-100+Math.sin(t*3)*3;lc.font='bold 11px Fira Sans,sans-serif';const tx=`QUEST ${Qn.no} · ${Qn.n}`;const w=lc.measureText(tx).width+12;lc.fillStyle='#f59e0b';lc.fillRect(p[0]-w/2,by-9,w,17);lc.beginPath();lc.moveTo(p[0]-5,by+8);lc.lineTo(p[0]+5,by+8);lc.lineTo(p[0],by+13);lc.fill();lc.fillStyle='#2a1b00';lc.textAlign='center';lc.fillText(tx,p[0],by+3)}
  {const pp=P(pl.x,pl.y);lc.strokeStyle='rgba(255,255,255,.9)';lc.lineWidth=1;lc.beginPath();lc.ellipse(pp[0],pp[1],7+Math.sin(t*5),3.5,0,0,7);lc.stroke();const mv=Math.hypot(pl.vx,pl.vy)>.4;person(lc,pl.x,pl.y,'#e87722',pl.step*3,mv);lc.fillStyle='#fff';lc.fillRect(pp[0]-3,pp[1]-15,7,2);lc.fillStyle='#f59e0b';lc.fillRect(pp[0]-1,pp[1]-22+Math.round(Math.sin(t*5)),3,4)}
  if(Qn){const a=P(pl.x,pl.y),bq=P(Qn.x,Qn.y);const d=Math.hypot(bq[0]-a[0],bq[1]-a[1]);if(d>70){const ang=Math.atan2(bq[1]-a[1],bq[0]-a[0]);const q=[a[0]+Math.cos(ang)*36,a[1]-8+Math.sin(ang)*22];lc.save();lc.translate(q[0],q[1]);lc.rotate(ang);lc.fillStyle='#f59e0b';lc.strokeStyle='#2a1b00';lc.lineWidth=1;lc.beginPath();lc.moveTo(9,0);lc.lineTo(-5,-6);lc.lineTo(-2,0);lc.lineTo(-5,6);lc.closePath();lc.fill();lc.stroke();lc.restore()}}
  lc.restore();
  ctx.setTransform(1,0,0,1,0,0);const sc=Z*dpr/RES;ctx.imageSmoothingEnabled=sc<1||sc%1!==0;ctx.imageSmoothingQuality='high';ctx.drawImage(low,0,0,low.width,low.height,0,0,low.width*sc,low.height*sc);
  const m=$('#mini').getContext('2d');m.setTransform(1,0,0,1,0,0);m.drawImage(miniCv,0,0);m.strokeStyle='#f59e0b';m.lineWidth=2;m.strokeRect((cam.x-vw/2)/WW*264,(cam.y-vh/2)/WH*200,vw/WW*264,vh/WH*200);const mp=(x,y,col,r)=>{const q=P(x,y);m.fillStyle=col;m.strokeStyle='#fff';m.lineWidth=2;m.beginPath();m.arc(q[0]/WW*264,q[1]/WH*200,r,0,7);m.fill();m.stroke()};if(G.quest&&Math.sin(t*6)>-.3)mp(G.quest.x,G.quest.y,'#f59e0b',7);mp(pl.x,pl.y,'#e87722',5);
 }
 function frame(ts){if(!$('#v-eksplorasi').classList.contains('act')){raf=null;return}raf=requestAnimationFrame(frame);const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;t+=dt;update(dt);render()}
 new ResizeObserver(()=>size()).observe(cv);
 addEventListener('keydown',e=>{if(!$('#v-eksplorasi').classList.contains('act')||e.target.matches('input'))return;const k=e.key.toLowerCase();keysG[k]=true;if((k==='e'||k===' ')&&near&&!PAN.classList.contains('on'))act();if(k==='escape')PAN.classList.add('min');if(k==='+'||k==='=')setZoom(Z+1);if(k==='-')setZoom(Z-1);if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault()});
 addEventListener('keyup',e=>keysG[e.key.toLowerCase()]=false);
 let drag=null,dragMoved=0;cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};dragMoved=0;cv.setPointerCapture(e.pointerId)});cv.addEventListener('pointermove',e=>{if(!drag)return;dragMoved+=Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y);if(dragMoved<8)return;cam.tx-=(e.clientX-drag.x)/Z;cam.ty-=(e.clientY-drag.y)/Z;cam.x=cam.tx;cam.y=cam.ty;drag={x:e.clientX,y:e.clientY}});const dend=()=>{if(drag&&dragMoved<8&&near)act();drag=null};cv.addEventListener('pointerup',dend);cv.addEventListener('pointercancel',()=>drag=null);
 const jb=$('#joy'),jk=jb.querySelector('i');let jid=null;
 jb.addEventListener('pointerdown',e=>{jid=e.pointerId;jb.setPointerCapture(jid);jmv(e)});jb.addEventListener('pointermove',e=>{if(e.pointerId===jid)jmv(e)});
 const jend=()=>{jid=null;joy.x=joy.y=0;jk.style.transform=''};jb.addEventListener('pointerup',jend);jb.addEventListener('pointercancel',jend);
 function jmv(e){const r=jb.getBoundingClientRect();let dx=e.clientX-r.left-r.width/2,dy=e.clientY-r.top-r.height/2;const m=Math.hypot(dx,dy),R=r.width*.37;if(m>R){dx*=R/m;dy*=R/m}jk.style.transform=`translate(${dx}px,${dy}px)`;joy.x=dx/R;joy.y=dy/R}
 $('#abtn').onclick=()=>{if(near)act();else if(G.quest)toast('Ikuti panah kuning ke area quest','#f59e0b')};
 function act(){const Qn=G.quest;if(!Qn)return;G.quest=null;$('#gprompt').style.display='none';Qn.fn()}
 // quest: tujuan berikutnya; panel ditutup, pemain harus berjalan ke sana
 function quest(n,x,y,fn,hint){const s=spot(x,y);G.qNo=(G.qNo||0)+1;G.quest={no:G.qNo,n,x:s[0],y:s[1],fn};PAN.classList.remove('on');hud();toast(`Quest ${G.qNo}: ${n}`,'#f59e0b');G.quest.hint=hint||''}
 $('#gzoom').onclick=e=>{const b=e.target.closest('[data-z]');if(b)setZoom(Z+ +b.dataset.z)};

 /* =================== MODEL BISNIS =================== */
 const G={site:null,phase:'intro',util:1,shipU:0,lastExp:0,lastDom:0};
 let _rg=null,_rs=null;const rnd=()=>_rg?_rg():Math.random(),rndS=()=>_rs?_rs():rnd();
 const mulb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 // dua kondisi pasar sesuai kutub sumbu pasar Tabel 12.7–12.9 (Bab 12 V55): ketat US$480/t, kelebihan pasokan US$380/t
 const SCEN={Ketat:{pD0:490,pDl:470,a0:900,aL:750,lab:'Pasar ketat (±US$480/t)'},Sesak:{pD0:390,pDl:370,a0:600,aL:360,lab:'Kelebihan pasokan (±US$380/t)'}};
 function setup(){const cap=G.cap,pim=G.site==='PIM';
  G.capexPlan=cap===1?(G.epc==='lstk'&&pim?1000:1100):726;if(G.epc==='cp')G.capexPlan=Math.round(G.capexPlan*.95);
  G.fixed=cap===1?30:19.8;G.mk=cap===1?1:.66;
  G.maxOut=cap===1?((G.site==='BTG'&&G.gas!=='spot')?850:900):450;
  G.gasTop=G.gas!=='spot';G.vC=Math.round(G.top*G.maxOut);
 }
 function gasPrice(pD){return G.gas==='p65'?6.5:G.gas==='p7'?7:G.gas==='idx'?Math.max(5,Math.min(8.5,6.5*pD/450)):9}
 function market(i){const s=SCEN[G.scen],k=Math.min(1,i/5);const bt=G.site==='BTG';let pD=s.pD0+(s.pDl-s.pD0)*k+G.adjP+(bt?8:0),acc=(s.a0+(s.aL-s.a0)*k+G.adjA)*(bt?1.1:1);return{pD:Math.round(pD+G.noiseD[i%30]),acc:Math.max(150,Math.round(acc)),pE:Math.round(300+G.noiseE[i%30])}}
 // satu tahun operasi
 function yearCF(i,d,mk,ev){const ramp=i===0?700/900:i===1?850/900:1;let cap=G.maxOut*ramp*(ev.cut?1-ev.cut:1);const v=Math.round(Math.min(cap,G.maxOut*d.util*ramp));
  const pD=mk.pD+(ev.dP||0),pE=mk.pE+(ev.dE||0),gp=gasPrice(pD)+(ev.dG||0);
  const vC=Math.min(G.vC,v),short=Math.max(0,G.vC-v),rest=v-vC,dom=Math.min(d.dom,rest,mk.acc+(ev.dA||0)),exp=rest-dom;
  const rev=(vC*450+dom*pD+exp*pE)/1000;
  const gasMin=G.gasTop?.8*G.maxOut*ramp:0,gasPen=Math.max(0,gasMin-v)*30*gp/1000;
  const penOff=short*450*.2/1000;
  const opex=v*(gp*30+35)/1000+G.fixed+gasPen+penOff;
  const ebitda=rev-opex,yr=i+1,dep=yr<=20?G.capex/20:0;let tax=Math.max(0,(ebitda-dep)*.22);if(G.kekOn)tax*=(yr<=10?G.kekRate:1);
  const maint=d.maint*G.mk;const wc=.08*rev;
  return{yr,v,vC,dom,exp,pD,pE,gp,rev,opex,ebitda,tax,maint,wc,gasPen,penOff,cashCost:(v?(opex)/v*1000:0)}}
 function npvOf(cf){return cf.reduce((s,c,t2)=>s+c/Math.pow(1.1,t2),0)}
 function flows(){// gabungkan konstruksi + operasi → arus kas & NPV
  const cf=[...G.buildCF];let wp=0;G.hist.forEach((h,k)=>{const f=h.ebitda-h.tax-h.maint-(h.wc-wp);wp=h.wc;cf.push(f+(h.yr===25?h.wc:0))});return cf}
 /* =================== UI KEPUTUSAN =================== */
 const PAN=$('#gpanel');
 function panel(h){PAN.classList.remove('min');PAN.innerHTML='<button class="gmin" aria-label="Kecilkan panel">▾ Lihat pabrik</button>'+h;PAN.querySelector('.gmin').onclick=()=>{PAN.classList.toggle('min');PAN.querySelector('.gmin').textContent=PAN.classList.contains('min')?'▴ Buka panel keputusan':'▾ Lihat pabrik'};PAN.classList.add('on');PAN.scrollTop=0;PAN.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>PAN.classList.remove('on'))}
 function toast(msg,col='#3dbe8b'){let el=$('#gtoast');if(!el){el=document.createElement('div');el.id='gtoast';el.style.cssText='position:absolute;left:50%;top:12px;transform:translateX(-50%);z-index:7;color:#06210c;font:700 14px Fira Sans,sans-serif;padding:8px 14px;border-radius:99px;box-shadow:0 6px 20px rgba(0,0,0,.35);transition:opacity .4s;pointer-events:none;white-space:nowrap;max-width:92%;overflow:hidden;text-overflow:ellipsis';gw.appendChild(el)}el.style.background=col;el.textContent=msg;el.style.opacity=1;clearTimeout(el._t);el._t=setTimeout(()=>el.style.opacity=0,2600)}
 function hud(){const cf=G.buildCF?flows():[];let cum=0;cf.forEach(c=>cum+=c);const ph={intro:'Mulai',lokasi:'1 · Lokasi',kap:'2 · Kapasitas',gas:'3 · Kontrak gas',pasar:'4 · Strategi pasar',epc:'5 · EPC & pajak',fid:'6 · Keputusan FID',build:'Konstruksi',ops:'Operasi',end:'Selesai'}[G.phase];
  $('#hudQ').textContent=G.quest?`▶ Quest ${G.quest.no}: ${G.quest.n}`:'';$('#hudSite').innerHTML=`${G.site?L.find(l=>l.id===G.site).pendek:'Pabrik metanol'} · <span style="color:#f59e0b">${ph}</span>`;
  const rows=[['Tahun',G.year||'2027'],['Kapasitas',G.cap?(G.cap===1?'1 Mtpa':'0,5 Mtpa'):'–'],['Gas',G.gas?{p65:'PJBG US$6,5',p7:'PJBG US$7',idx:'Terindeks',spot:'Spot US$9'}[G.gas]:'–'],['Offtake ToP',G.top!==undefined?Math.round(G.top*100)+'%':'–'],['Kas kumulatif',G.buildCF?usd(cum):'–'],['NPV berjalan',G.buildCF&&G.phase!=='fid'?usd(npvOf(cf)):'–']];
  $('#hudMs').innerHTML=rows.map(r=>`<li style="list-style:none;display:flex;justify-content:space-between;gap:10px"><span class="mute">${r[0]}</span><b>${r[1]}</b></li>`).join('')}
 const card=(k,title,desc,tags='')=>`<button class="btn opt" data-k="${k}" style="text-align:left;display:block;width:100%;padding:12px;margin:6px 0"><b style="font-family:var(--hf);font-size:15px">${title}</b><span style="display:block;font-weight:400;font-size:13.5px;color:#c6d3e8;margin-top:3px">${desc}</span>${tags?`<span style="display:block;margin-top:6px;font-size:12px;color:#f59e0b">${tags}</span>`:''}</button>`;
 function onPick(fn){PAN.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>fn(b.dataset.k))}
 function stepIntro(){G.phase='intro';hud();panel(`<span class="tag">Simulasi keputusan · MBA</span><h3 style="margin-top:8px">Anda adalah Direktur Proyek Metanol</h3><p>Pupuk Indonesia mempertimbangkan pabrik metanol berbasis gas. Anda akan mengambil enam keputusan sebelum FID, membangun pabrik (2028–2030), lalu mengoperasikannya 25 tahun sesuai umur ekonomi pabrik (2031–2055): menentukan produksi, menjual ke pasar dalam negeri atau ekspor, dan mengelola biaya.</p>
  <ul style="font-size:14px;padding-left:1.1em"><li>Ekonomi memakai model arus kas Bab 11 (diskonto 10%, pajak 22%, gas 30 MMBtu/t, biaya variabel US$35/t, biaya tetap US$30 jt/th).</li><li>Pasar selama 25 tahun operasi (2031–2055) punya skenario tersembunyi sesuai sumbu pasar Bab 12 (pasar ketat ±US$480/t atau kelebihan pasokan ±US$380/t) dan kejadian acak. <b>Angka pasar tahunan adalah ASUMSI simulasi</b> dalam rentang laporan.</li><li>Target: NPV ≥ 0 dengan keputusan yang bisa Anda pertanggungjawabkan.</li></ul>
  <button class="btn pri" id="go1" style="width:100%">Mulai: pilih lokasi →</button>`);$('#go1').onclick=()=>quest('Rapat direksi: pilih lokasi',60.5,72.5,stepLokasi,'Berjalan ke kantor proyek di permukiman')}
 function stepLokasi(){G.phase='lokasi';hud();const l1=L[0],l2=L[1];
  panel(`<span class="tag">Keputusan 1 dari 6</span><h3 style="margin-top:8px">Di mana pabrik dibangun?</h3><p class="mute" style="font-size:13.5px">Ketuk "Lihat peta" untuk menengok lokasi, lalu pilih. Fakfak dan Yamdena sudah gugur: gasnya dikontrak untuk amonia-urea.</p>
  ${card('PIM','Lhokseumawe (PIM, KEK Arun)','MoU penjajakan gas dengan Mubadala (belum mengikat). Fasilitas PPh KEK tersedia. Bisa berbagi fasilitas PIM (CAPEX US$1.000 jt). 49% kapasitas biodiesel dalam 1.500 km.','Skor lokasi 3,49 · gas: MoU ada · KEK: ya')}
  ${card('BTG','Bontang (Pupuk Kaltim, KIE)','Belum ada dokumen gas; indikasi ±80 MMSCFD (cukup ±0,85 Mtpa), harga gas direncanakan terindeks harga produk. Lebih dekat ke pasar (66% kapasitas FAME dalam 1.500 km, netback ±US$8/t lebih baik). Tanpa KEK.','Skor lokasi 3,65 · gas: belum ada dokumen · KEK: tidak')}
  <div class="row"><button class="btn" id="pv1">Lihat peta Lhokseumawe</button><button class="btn" id="pv2">Lihat peta Bontang</button></div>`);
  $('#pv1').onclick=()=>{showWorld('PIM',0);look(40,30)};$('#pv2').onclick=()=>{showWorld('BTG',0);look(40,30)};
  onPick(k=>{G.site=k;showWorld(k,0);toast(`Lokasi dipilih: ${k==='PIM'?'Lhokseumawe':'Bontang'}`);quest('Survei tapak: tentukan kapasitas',63,40,stepKap,'Berjalan ke tengah lahan tapak pabrik')})}
 function stepKap(){G.phase='kap';hud();look(63,40);
  panel(`<span class="tag">Keputusan 2 dari 6</span><h3 style="margin-top:8px">Berapa kapasitas pabrik?</h3>
  ${card('1','1 Mtpa (satu train)','CAPEX US$1.000–1.100 jt (AACE Kelas 5; acuan V55 US$1.000 jt dengan fasilitas bersama PIM). Produksi stabil 900 ribu t/th. Skala ekonomi terbaik di laporan.'+(G.site==='BTG'?' Di Bontang, gas ±80 MMSCFD membatasi produksi ±850 ribu t.':''),'Gas ±90 BBTUD · alternatif A1/A2 di Tabel 13.1')}
  ${card('0.5','0,5 Mtpa (bertahap)','Kebutuhan gas separuh, risiko pasokan lebih kecil. CAPEX ±US$726 jt dan biaya tetap ±US$20 jt/th (ASUMSI: faktor skala 0,6).','Laporan: skala kecil memperburuk keekonomian (A3 skor finansial 1)')}`);
  onPick(k=>{G.cap=+k;quest('ORF: negosiasi kontrak gas',37.5,30.5,stepGas,'Berjalan ke titik pendaratan pipa gas & ORF')})}
 function stepGas(){G.phase='gas';hud();look(36,26);const pim=G.site==='PIM';
  panel(`<span class="tag">Keputusan 3 dari 6</span><h3 style="margin-top:8px">Kontrak gas seperti apa?</h3><p class="mute" style="font-size:13.5px">Setiap US$1/MMBtu ≈ US$30 per ton metanol. Kontrak PJBG dan terindeks memakai take-or-pay 80%: bila produksi di bawah 80% kapasitas, kekurangannya tetap dibayar (ASUMSI).</p>
  ${pim?card('p65','PJBG 20 th · US$6,5/MMBtu (setara HGBT)','Paling murah, tetapi harus memperoleh alokasi & penetapan HGBT untuk metanol. Take-or-pay 80%.','Syarat FID #1'):''}
  ${card('p7','PJBG 20 th · US$7,0/MMBtu','Harga kasus dasar laporan. Take-or-pay 80%.')}
  ${card('idx','Formula terindeks harga metanol','Harga gas = US$6,5 × (harga metanol domestik ÷ US$450), batas US$5,0–8,5. Risiko harga dibagi dengan penjual. Take-or-pay 80%.',pim?'':'Sejalan rencana harga gas North Hub')}
  ${card('spot','Spot / LNG via '+(pim?'Arun':'terminal')+' · US$9/MMBtu','Tanpa take-or-pay, fleksibel, tetapi mahal dan pasokan bisa terganggu (25% per tahun).','Harga yang diberitakan untuk sisa gas Andaman')}`);
  onPick(k=>{G.gas=k;quest('Dermaga: rapat pemasaran',78.5,24,stepPasar,'Berjalan ke dermaga ekspor')})}
 function stepPasar(){G.phase='pasar';hud();look(79,22);
  panel(`<span class="tag">Keputusan 4 dari 6</span><h3 style="margin-top:8px">Strategi pasar: seberapa banyak dikunci kontrak?</h3><p class="mute" style="font-size:13.5px">Kontrak take-or-pay dengan konsorsium produsen biodiesel di netback US$450/t. Sisanya dijual tiap tahun ke pasar domestik (sesuai permintaan) atau diekspor (netback ±US$300/t). Kekurangan pasokan kontrak didenda 20% (ASUMSI).</p>
  ${card('0','0% kontrak · semua pasar terbuka','Fleksibel, ikut harga pasar tahunan. Berisiko bila pasar surplus setelah 2030.')}
  ${card('0.3','30% kontrak take-or-pay','Sebagian pendapatan terkunci di US$450/t.')}
  ${card('0.6','60% kontrak take-or-pay (≥10 tahun)','Sesuai syarat FID #2 laporan. Pendapatan lebih pasti, fleksibilitas lebih kecil.','Syarat FID #2')}`);
  onPick(k=>{G.top=+k;quest('Kantor kontraktor EPC',47,54.5,stepEpc,'Berjalan ke kantor kontraktor di dekat jalan utama')})}
 function stepEpc(){G.phase='epc';hud();look(60,48);const pim=G.site==='PIM',c1=G.cap===1;
  panel(`<span class="tag">Keputusan 5 dari 6</span><h3 style="margin-top:8px">Kontrak EPC dan perlakuan pajak</h3>
  ${pim&&c1?card('lstk','EPC lump-sum turnkey + fasilitas bersama PIM','CAPEX US$1.000 jt (EPCC US$750 jt), harga tetap: risiko biaya & jadwal pindah ke kontraktor.','Syarat FID #3'):''}
  ${card('acuan',`EPC lump-sum turnkey${pim&&c1?' tanpa sinergi':''}`,`CAPEX US$${c1?'1.100':'726'} jt, harga tetap.`)}
  ${card('cp','Cost-plus (mulai lebih cepat)','Perkiraan CAPEX 5% lebih murah, tetapi 40% peluang overrun +15% dan 30% peluang COD mundur 1 tahun (ASUMSI).')}
  ${pim?`<label style="display:flex;gap:10px;align-items:flex-start;margin-top:10px;font-size:14px"><input type="checkbox" id="kek" checked style="width:22px;height:22px;accent-color:#3dbe8b"><span><b>Ajukan fasilitas PPh KEK Arun</b> (persil di dalam delineasi). PPh dibebaskan 10 tahun pertama operasi (Bab 11 V55: +US$122,90 jt NPV). Ada risiko pajak minimum global 15% bila struktur JV melibatkan mitra asing (peluang 30%, ASUMSI).</span></label>`:'<p class="note">Bontang tidak berada di KEK: pajak normal 22%.</p>'}`);
  onPick(k=>{G.epc=k;G.kek=pim&&$('#kek')&&$('#kek').checked;quest('Rapat dewan: keputusan FID',60.5,72.5,stepFid,'Kembali ke kantor proyek untuk rapat FID')})}
 function forecast(){// proyeksi dengan pasar dasar laporan (netback domestik US$450, ekspor US$300) tanpa kejadian
  setup();const save={hist:G.hist,buildCF:G.buildCF,capex:G.capex,kekOn:G.kekOn,kekRate:G.kekRate};G.capex=G.capexPlan;G.kekOn=G.kek;G.kekRate=0;G.buildCF=[-G.capex*.2,-G.capex*.45,-G.capex*.35];G.hist=[];
  for(let i=0;i<25;i++){const r=yearCF(i,{util:1,dom:9999,maint:11},{pD:450+(G.site==="BTG"?8:0),acc:9999,pE:300},{});G.hist.push(r)}const cf=flows(),n=npvOf(cf),ir=irr(cf);Object.assign(G,save);return{n,ir}}
 function stepFid(){G.phase='fid';hud();look(62,40);setup();const f=forecast();
  const conds=[[G.gas==='p65'||G.gas==='idx','Gas terikat ≤US$6,5 atau terindeks'],[G.top>=.6,'Offtake take-or-pay ≥60%'],[G.epc!=='cp','Biaya tervalidasi (EPC lump-sum)'],[G.site==='PIM'?G.kek:false,'Tapak & insentif pasti (KEK)'],[f.n>=0,'NPV proyeksi ≥ 0']];
  panel(`<span class="tag">Keputusan 6 dari 6</span><h3 style="margin-top:8px">Ambil FID sekarang?</h3><div class="kpi" style="margin:8px 0"><small>NPV proyeksi (pasar dasar laporan: netback domestik US$450, tanpa kejadian)</small><b style="color:${f.n>=0?'#4ade80':'#f87171'}">${usd(f.n)}</b><small>IRR ${pct(f.ir)} · CAPEX US$${fmt(G.capexPlan)} jt · produksi maks ${G.maxOut} ribu t</small></div>
  <ul class="ms" style="font-size:14px">${conds.map(c=>`<li class="${c[0]?'d':''}">${c[1]}</li>`).join('')}</ul>
  <p class="mute" style="font-size:13.5px">Laporan merekomendasikan FID hanya bila lima syarat terpenuhi. Anda boleh tetap mengambil FID dan melihat akibatnya, atau kembali merevisi keputusan.</p>
  <div class="row"><button class="btn pri" id="fidGo">Ambil FID & mulai konstruksi</button><button class="btn" id="fidBack">Revisi keputusan</button></div>`);
  $('#fidBack').onclick=()=>quest('Survei ulang tapak',63,40,stepKap,'Revisi dimulai dari kapasitas');$('#fidGo').onclick=()=>{startBuild();}}
 function startBuild(){setup();G.capex=G.capexPlan;G.over=G.epc==='cp'&&rnd()<.4;if(G.over)G.capex=Math.round(G.capex*1.15);G.delay=G.epc==='cp'&&rnd()<.3?1:0;
  G.kekOn=G.kek;G.kekRate=G.kek&&rnd()<.3?.15/.22:0;
  G.buildCF=[];G.hist=[];G.year=2028;G.bi=0;G.scen=rnd()<.5?'Ketat':'Sesak';G.adjP=0;G.adjA=0;G.noiseD=Array.from({length:30},()=>(rnd()-.5)*30);G.noiseE=Array.from({length:30},()=>(rnd()-.5)*50);G.b60=false;G.nComp=0;G.log=[];
  G.phase='build';quest('Groundbreaking di tapak',63,40,stepBuild,'Berjalan ke tapak untuk memulai konstruksi 2028')}
 function stepBuild(){const split=[.2,.45,.35];const i=G.bi;G.phase='build';
  if(i<3){G.buildCF.push(-G.capex*split[i]);showWorld(G.site,i+1);look(60,40);hud();
   const ev=i===1&&G.over?`<p class="note" style="border-color:#f87171">Overrun biaya: kontrak cost-plus membengkak 15% menjadi US$${fmt(G.capex)} jt.</p>`:'';
   panel(`<span class="tag">Konstruksi · ${G.year}</span><h3 style="margin-top:8px">${['Pekerjaan tanah, fondasi, ORF dan pipe rack','Reformer, utilitas dan tank farm berdiri','Kolom distilasi, reaktor dan flare selesai'][i]}</h3><p>Belanja modal tahun ini: <b>US$${fmt(G.capex*split[i])} jt</b> (${split[i]*100}% CAPEX).</p>${ev}<div class="prog" style="margin:10px 0;height:10px"><i style="width:${(i+1)/3*100}%"></i></div><button class="btn pri" id="bNext" style="width:100%">Lanjut ke tahun berikutnya →</button>`);
   $('#bNext').onclick=()=>{G.bi++;G.year++;const pts=[[57,44],[66,46],[72,40]];const pp=pts[G.bi%3];if(G.bi<3||(G.delay&&G.bi===3))quest(`Inspeksi konstruksi ${G.year}`,pp[0],pp[1],stepBuild,'Inspeksi lapangan sebelum belanja modal tahun berikutnya');else quest('Commissioning & COD',62,52,stepBuild,'Berjalan ke control room untuk COD')}}
  else if(G.delay&&G.bi===3){G.buildCF.push(0);showWorld(G.site,3);hud();panel(`<span class="tag">Konstruksi · ${G.year}</span><h3 style="margin-top:8px">COD mundur satu tahun</h3><p>Kontrak cost-plus tidak memindahkan risiko jadwal ke kontraktor: commissioning terlambat. Satu tahun tanpa pendapatan (sekitar −US$50 jt NPV).</p><button class="btn pri" id="bNext" style="width:100%">Lanjut →</button>`);$('#bNext').onclick=()=>{G.bi++;G.year++;quest('Commissioning & COD',62,52,stepBuild,'Berjalan ke control room untuk COD')}}
  else{showWorld(G.site,4);G.phase='ops';G.oi=0;G.d={util:1,dom:9999,maint:11};G.domPref=9999;toast('COD! Pabrik mulai beroperasi','#f59e0b');setTimeout(()=>quest(`Control room: rencana ${2031+G.delay}`,62,52,stepYear,'Setiap tahun: ke control room untuk menetapkan produksi & penjualan'),900)}}
 function eventFor(i){const ev={txt:'Tahun relatif tenang.'};const r=rnd();
  if(G.gas==='spot'&&rndS()<.25){ev.cut=.2;ev.txt='Pasokan gas spot terganggu: produksi maksimum turun 20%.';return ev}
  if(G.outage){ev.cut=.15;ev.txt='Gangguan pabrik tak terencana: produksi maksimum turun 15% (peluangnya 30% bila pemeliharaan hemat, 10% normal, 3% ekstra).';G.outage=false;return ev}
  if(!G.b60&&i>=2&&r<.15){G.b60=true;G.adjA+=150;G.adjP+=15;ev.txt='Pemerintah mengumumkan B60: permintaan domestik naik ±150 ribu t.';return ev}
  if(r<.32&&r>=.15&&(G.nComp||0)<2){G.nComp=(G.nComp||0)+1;G.adjA-=120;G.adjP-=15;ev.txt='Pabrik metanol pesaing mulai beroperasi: pasar domestik yang bisa Anda raih turun ±120 ribu t.';return ev}
  if(r<.45&&r>=.32){ev.dE=40;ev.dP=25;ev.txt='Harga metanol dunia naik: netback ekspor +US$40/t, domestik +US$25/t tahun ini.';return ev}
  if(r<.55&&r>=.45){ev.dE=-30;ev.txt='Tarif kapal kimia naik: netback ekspor −US$30/t tahun ini.';return ev}
  return ev}
 function mile(i){const y=2031+G.delay+i,m={0:'Tahun pertama operasi: ramp-up 700 ribu t.',4:'Turnaround besar pertama: inspeksi reformer dan penggantian katalis.',9:G.kekOn?'Tahun terakhir pembebasan PPh: mulai tahun depan pajak 22% berlaku penuh.':'Tahun ke-10: kontrak offtake tahap pertama (≥10 tahun) habis dan diperpanjang pada syarat yang sama (ASUMSI).',14:'Turnaround besar: penggantian tabung reformer (biaya dalam pemeliharaan).',19:'Tahun terakhir penyusutan: mulai tahun depan beban pajak naik karena tidak ada penyusutan lagi.',20:'PJBG 20 tahun berakhir dan diperpanjang pada formula yang sama (ASUMSI).',24:'Tahun ke-25: akhir umur ekonomi; modal kerja dipulihkan.'}[i];if(m)G.log.push(`${y}: ${m}`);return m||''}
 function stepYear(){G.phase='ops';const i=G.oi;G.year=2031+G.delay+i;const mk=market(i);const ev=eventFor(i);if(ev.txt!=='Tahun relatif tenang.')G.log.push(`${2031+G.delay+i}: ${ev.txt}`);const ms=mile(i);G.cur={mk,ev};hud();look(66,40);
  const maxDom=()=>Math.max(0,Math.min(mk.acc+(ev.dA||0),Math.round(G.maxOut*(i===0?700/900:i===1?850/900:1))-Math.min(G.vC,G.maxOut)));
  G.d.dom=Math.min(G.domPref,maxDom());
  const render2=()=>{const r=yearCF(i,G.d,mk,ev);const cc=r.v?Math.round((r.v*(r.gp*30+35)/1000)/r.v*1000):0;
   $('#yRes').innerHTML=`<table style="width:100%;font-size:13.5px;border-collapse:collapse">${[['Produksi',fmt(r.v)+' ribu t'],['Kontrak / domestik / ekspor',`${fmt(r.vC)} / ${fmt(r.dom)} / ${fmt(r.exp)} ribu t`],['Pendapatan','US$'+fmt(r.rev,1)+' jt'],['Biaya gas ('+fmt(r.gp,2)+'/MMBtu)','US$'+fmt(r.v*r.gp*30/1000,1)+' jt'],['Biaya variabel + tetap','US$'+fmt(r.v*35/1000+G.fixed,1)+' jt'],...(r.gasPen>0?[['Denda take-or-pay gas','US$'+fmt(r.gasPen,1)+' jt']]:[]),...(r.penOff>0?[['Denda kekurangan kontrak','US$'+fmt(r.penOff,1)+' jt']]:[]),['Pemeliharaan','US$'+fmt(r.maint,1)+' jt'],['EBITDA','US$'+fmt(r.ebitda,1)+' jt'],['Pajak','US$'+fmt(r.tax,1)+' jt']].map(x=>`<tr><td style="padding:3px 0;color:#a9b8d3">${x[0]}</td><td style="text-align:right;font-weight:600">${x[1]}</td></tr>`).join('')}</table>
    <p style="font-size:13px;margin:6px 0 0">Biaya tunai variabel ±US$${fmt(cc)}/t · margin kontribusi ekspor <b style="color:${mk.pE+(ev.dE||0)-cc>=0?'#4ade80':'#f87171'}">US$${fmt(mk.pE+(ev.dE||0)-cc)}/t</b> · domestik <b style="color:${mk.pD+(ev.dP||0)-cc>=0?'#4ade80':'#f87171'}">US$${fmt(mk.pD+(ev.dP||0)-cc)}/t</b></p>`};
  const md=maxDom();
  panel(`<span class="tag">Operasi tahun ke-${i+1} dari 25 · ${G.year}</span><h3 style="margin-top:8px">${ev.txt}</h3>${ms?`<p class="note" style="margin:4px 0 8px">${ms}</p>`:''}<div style="height:5px;background:rgba(255,255,255,.1);border-radius:3px;margin-bottom:8px"><i style="display:block;height:100%;width:${(i+1)/25*100}%;background:var(--y);border-radius:3px"></i></div>
  <div class="kp" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:8px 0">${[['Domestik','US$'+(mk.pD+(ev.dP||0))+'/t'],['Ekspor (netback)','US$'+(mk.pE+(ev.dE||0))+'/t'],['Permintaan terjangkau',fmt(mk.acc+(ev.dA||0))+' rb t']].map(k=>`<div class="kpi" style="padding:8px"><small>${k[0]}</small><b style="font-size:17px">${k[1]}</b></div>`).join('')}</div>
  <label style="font-weight:600;font-size:14px">Tingkat produksi</label><div class="seg" id="yU">${[.7,.8,.9,1].map(u=>`<button class="btn${G.d.util===u?' on':''}" data-u="${u}">${u*100}%</button>`).join('')}</div>
  <label style="font-weight:600;font-size:14px;display:block;margin-top:10px">Jual ke pasar domestik: <output id="yDo"></output> ribu t <span class="mute" style="font-weight:400">(sisanya diekspor)</span></label><input type="range" id="yD" min="0" max="${md}" step="10" value="${Math.min(G.d.dom,md)}">
  <label style="font-weight:600;font-size:14px">Anggaran pemeliharaan</label><div class="seg" id="yM">${[[8,'Hemat'],[11,'Normal'],[15,'Ekstra']].map(([m,t2])=>`<button class="btn${G.d.maint===m?' on':''}" data-m="${m}">${t2}</button>`).join('')}</div>
  <div class="card" style="margin-top:10px;padding:10px" id="yRes"></div>
  <div class="row" style="margin-top:10px"><button class="btn pri" id="yGo" style="flex:1">Jalankan tahun ${G.year} →</button></div>${i>=1?`<div class="row" style="margin-top:6px"><button class="btn" id="yF5" style="flex:1">Otomatis 5 tahun</button><button class="btn" id="yFast" style="flex:1">Otomatis sampai ${2030+G.delay+25}</button></div>`:''}<p class="mute" style="font-size:12.5px;margin:6px 0 0">Tahun operasi ${i+1} dari 25 (umur ekonomi pabrik).</p>`);
  const sync=()=>{$('#yDo').textContent=fmt(+$('#yD').value);render2()};$('#yD').oninput=()=>{G.d.dom=G.domPref=+$('#yD').value;if(G.d.dom>=+$('#yD').max)G.domPref=9999;sync()};sync();
  $('#yU').onclick=e=>{const b=e.target.closest('[data-u]');if(!b)return;G.d.util=+b.dataset.u;$$('#yU .btn').forEach(x=>x.classList.toggle('on',x===b));render2()};
  $('#yM').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;G.d.maint=+b.dataset.m;$$('#yM .btn').forEach(x=>x.classList.toggle('on',x===b));render2()};
  $('#yGo').onclick=()=>runYear(0);const f=$('#yFast');if(f)f.onclick=()=>runYear(99);const f5=$('#yF5');if(f5)f5.onclick=()=>runYear(5)}
 function runYear(fast){const i=G.oi,{mk,ev}=G.cur;const r=yearCF(i,G.d,mk,ev);G.hist.push(r);G.lastExp=r.exp;G.lastDom=r.dom;G.util=G.d.util;
  const pOut={8:.3,11:.1,15:.03}[G.d.maint];G.outage=rnd()<pOut;
  const f=r.ebitda-r.tax-r.maint;toast(`${G.year}: EBITDA US$${fmt(r.ebitda)} jt · arus kas ±US$${fmt(f)} jt`,f>=0?'#3dbe8b':'#f87171');
  G.oi++;
  if(G.oi>=25){finish();return}
  if(fast){const stop=Math.min(25,G.oi+fast-1);while(G.oi<stop){const mk2=market(G.oi),ev2=eventFor(G.oi);if(ev2.txt!=='Tahun relatif tenang.')G.log.push(`${2031+G.delay+G.oi}: ${ev2.txt}`);mile(G.oi);G.cur={mk:mk2,ev:ev2};G.year=2031+G.delay+G.oi;G.d.dom=Math.min(G.domPref,mk2.acc);const r2=yearCF(G.oi,G.d,mk2,ev2);G.hist.push(r2);G.outage=rnd()<{8:.3,11:.1,15:.03}[G.d.maint];G.oi++}if(G.oi>=25){finish();return}}
  quest(`Control room: rencana ${2031+G.delay+G.oi}`,62,52,stepYear,'Setiap tahun: ke control room untuk menetapkan produksi & penjualan');setTimeout(()=>toast(`${G.year}: EBITDA US$${fmt(r.ebitda)} jt · arus kas ±US$${fmt(f)} jt`,f>=0?'#3dbe8b':'#f87171'),1600)}

 function kuadran(){// posisi pemain pada matriks skenario Bab 12 (Tabel 12.9)
  const pk=G.scen==='Ketat',gT=G.gas==='p65'||G.gas==='idx',gM=G.gas==='spot'||G.gas==='p7',kek=!!G.kekOn;
  if(!gT&&!gM){const d=DATA.dasar;return `<div class="gq" style="--c:#8fa3c2"><small>Posisi pada matriks Bab 12</small><b>Kasus dasar (gas US$7)</b><span>Gas PJBG US$7 berada di antara sumbu gas terjamin (US$6,0–6,5) dan gas mahal (US$9) Tabel 12.9. Acuan laporan pada netback US$400/t: NPV ${kek?d.npvK.replace(/^−/,'−US$')+' jt, IRR '+d.irrK+' (dengan PPh 10 th)':d.npv.replace(/^−/,'−US$')+' jt, IRR '+d.irr} · ${pk?'pasar ketat':'kelebihan pasokan'}.</span></div>`}
  const nm=gT?(pk?'Jalan Mulus':'Pasar Sesak'):(pk?'Terganjal Gas':'Terdampar'),s=DATA.skenario.find(x=>x.nama===nm);
  const v=kek?s.npvK:s.npv,ir=kek?(s.irrK||s.noteK||''):s.irr;
  return `<div class="gq" style="--c:${s.c}"><small>Posisi pada matriks Bab 12 · ${gT?'gas terjamin':'gas mahal'} × ${pk?'pasar ketat':'kelebihan pasokan'}</small><b style="color:${s.c}">${nm}</b>
   <span>Tabel 12.9 ${kek?'dengan pembebasan PPh 10 th':'tanpa insentif'}: NPV <b>${v}</b>${ir?' · '+(/%|^negatif/.test(ir)?'IRR '+ir:ir):''} · respons laporan: <b>${s.aksi}</b>.${G.gas==='idx'?' (Gas terindeks dihitung sebagai gas terjamin karena basisnya US$6,5.)':''}${G.gas==='p65'?' Gas US$6,5 = kasus dasar laporan (netback US$450): NPV +US$26,64 jt, IRR 10,33%; kutub gas terjamin Tabel 12.9 memakai US$5.':''} NPV permainan Anda bisa berbeda karena offtake, kejadian acak, dan keputusan tahunan.</span></div>`}
 function finish(){// seluruh 25 tahun operasi sudah dijalankan pemain
  G.phase='end';hud();const cf=flows(),n=npvOf(cf),ir=irr(cf);let cum=0;const cc=cf.map(c=>cum+=c);
  const tot=k=>G.hist.reduce((s,h)=>s+h[k],0);
  const lessons=[];const h10=G.hist;
  if(h10.some(h=>h.exp>0&&h.pE<h.gp*30+35))lessons.push('Anda mengekspor saat netback ekspor di bawah biaya tunai variabel: setiap ton menambah kerugian. Bandingkan harga dengan biaya marjinal, bukan biaya penuh.');
  else if(h10.some(h=>h.exp>0))lessons.push('Ekspor di netback ±US$300/t masih menutup biaya variabel (margin kontribusi positif), tetapi tidak menutup biaya modal. Ekspor adalah penyangga volume, bukan dasar investasi.');
  if(h10.some(h=>h.gasPen>0))lessons.push('Produksi di bawah 80% memicu denda take-or-pay gas: memotong produksi tidak selalu menghemat biaya.');
  if(h10.some(h=>h.penOff>0))lessons.push('Produksi tidak cukup untuk memenuhi kontrak offtake: kontrak take-or-pay mengikat dua arah.');
  if(G.top>=.6)lessons.push('Kontrak take-or-pay 60% di US$450/t menstabilkan pendapatan saat pasar domestik melemah: inilah syarat FID #2 laporan.');
  if(G.gas==='spot')lessons.push('Gas spot US$9 membuat netback impas US$520/t (±US$501/t dengan PPh 10 tahun; Tabel 11.8): hampir tidak mungkin bernilai tanpa harga puncak.');
  if(G.gas==='idx')lessons.push('Formula gas terindeks menurunkan harga gas saat harga metanol turun: risiko pasar dibagi dengan penjual gas.');
  if(G.over||G.delay)lessons.push(`Kontrak cost-plus ${G.over?'membengkak 15%':''}${G.over&&G.delay?' dan ':''}${G.delay?'membuat COD mundur 1 tahun':''}: risiko yang tidak dipindahkan lewat kontrak tetap ditanggung pemilik.`);
  if(G.cap!==1)lessons.push('Kapasitas 0,5 Mtpa mengurangi kebutuhan gas, tetapi biaya tetap per ton lebih tinggi: skala ekonomi hilang.');
  if(G.kekOn&&G.kekRate>0)lessons.push('Fasilitas KEK tergerus pajak minimum global 15% karena struktur JV: insentif pajak tidak sepenuhnya pasti.');
  const best=n>=0;
  panel(`<span class="tag">Hasil 25 tahun · skenario pasar: ${SCEN[G.scen].lab}</span><h3 style="margin-top:8px">${best?'Proyek menciptakan nilai':'Proyek belum menutup biaya modal'}</h3>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:8px 0"><div class="kpi" style="padding:10px"><small>NPV @10%</small><b style="color:${best?'#4ade80':'#f87171'}">${usd(n)}</b></div><div class="kpi" style="padding:10px"><small>IRR proyek</small><b>${pct(ir)}</b></div><div class="kpi" style="padding:10px"><small>Pendapatan 25 th</small><b>US$${fmt(tot('rev'))} jt</b></div><div class="kpi" style="padding:10px"><small>Ekspor / domestik 25 th</small><b>${fmt(tot('exp'))} / ${fmt(tot('dom')+tot('vC'))} rb t</b></div></div>
  <svg viewBox="0 0 400 140" style="width:100%;background:rgba(255,255,255,.04);border-radius:10px">${(()=>{const mn=Math.min(...cc,-1200),mx=Math.max(...cc,300),X=k=>10+k/(cc.length-1)*380,Y=v=>10+(mx-v)/(mx-mn)*115;return `<line x1="10" x2="390" y1="${Y(0)}" y2="${Y(0)}" stroke="rgba(255,255,255,.4)"/><path d="${cc.map((v,k)=>(k?'L':'M')+X(k)+' '+Y(v)).join('')}" fill="none" stroke="${cc.at(-1)>=0?'#4ade80':'#f87171'}" stroke-width="2.5"/><text x="12" y="${Y(0)-4}" fill="#a9b8d3" font-size="10">kas kumulatif 2028→${2027+cc.length}</text><text x="388" y="${Y(cc.at(-1))-6}" text-anchor="end" fill="#fff" font-size="11" font-weight="700">${fmt(cc.at(-1))}</text>`})()}</svg>
  ${kuadran()}
  <p class="mute" style="font-size:13px">Pembanding laporan V55: kasus dasar NPV +US$26,64 jt (CAPEX US$1.000 jt, gas US$6,5, netback US$450); −US$55,46 jt pada CAPEX US$1.100 jt. Seluruh 25 tahun operasi dijalankan dengan keputusan Anda; nilai sisa dan biaya pembongkaran tidak dimodelkan.</p>
  ${G.log.length?`<b>Kejadian selama operasi</b><ul style="font-size:13px;padding-left:1.1em;color:#c6d3e8;max-height:220px;overflow:auto">${G.log.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<b>Pelajaran keputusan</b><ul style="font-size:13.5px;padding-left:1.1em">${lessons.map(x=>`<li>${x}</li>`).join('')}</ul>
  <div class="row"><button class="btn pri" id="again">Main lagi</button><button class="btn" id="toSim">Bandingkan di Simulator</button></div>`);
  $('#again').onclick=()=>{reset();stepIntro()};$('#toSim').onclick=()=>go('simulator',{gas:G.gas==='p65'?6.5:G.gas==='p7'?7:G.gas==='spot'?9:6.5,nb:Math.round(h10.reduce((s,h)=>s+h.rev*1000/Math.max(1,h.v),0)/h10.length),capex:G.capex>=1075?1100:1050,kek:!!G.kekOn,delay:G.delay,stabil:Math.min(900,Math.max(800,G.maxOut))})}
 function reset(){Object.assign(pl,{x:58,y:74,vx:0,vy:0});Object.assign(G,{quest:null,qNo:0,site:null,cap:undefined,gas:undefined,top:undefined,epc:undefined,kek:false,buildCF:null,hist:[],year:null,util:1,lastExp:0,lastDom:0,delay:0});showWorld('PIM',0);look(52,40)}
 let curW='';function showWorld(site,stage){const key=site+stage;if(curW===key)return;const rebuild=!curW||curW[0]+curW.slice(1,3)!==site;BS=stage;if(!curW.startsWith(site)){buildWorld(site)}else renderCache(site);curW=key;if(collide(pl.x,pl.y)){const s=spot(pl.x,pl.y);pl.x=s[0];pl.y=s[1];pl.vx=pl.vy=0}}

 /* ===== Mode Demo Penguji: dua direktur, model arus kas Bab 11 & skenario Bab 12 ===== */
 (()=>{const box=document.getElementById('gDemo');if(!box)return;const q=s=>box.querySelector(s);
  const DIR={A:{nama:'Direktur A · FID tanpa kontrak',c:'#f87171',p:{gas:7,nb:380,capex:1000,kek:false,delay:0,stabil:900,int:30,r:.1,life:25,ekspor:0},
     ket:['Gas di atas HGBT, US$7/MMBtu (dilaporkan ±US$9), tanpa PJBG (R02, R03)','Jual di harga pasar sesak US$380/t, tanpa offtake (R04, R06)','EPC cost-plus, tanpa jaminan biaya & jadwal (R09, R10)','Tanpa fasilitas PPh KEK (R19)','FID Desember 2027 tanpa menunggu syarat'],
     risk:['R02','R03','R04','R06','R09','R10'],sk:'Terdampar',var:[['CAPEX US$1.100 jt (R10)',{capex:1100}],['+ COD mundur 1 th (R09)',{capex:1100,delay:1}],['Gas spot US$9',{gas:9}]]},
   B:{nama:'Direktur B · Opsi D, kontrak terkunci',c:'#3dbe8b',p:{gas:6.5,nb:450,capex:1000,kek:true,delay:0,stabil:900,int:30,r:.1,life:25,ekspor:0},
     ket:['PJBG 20 th US$6,5/MMBtu setara HGBT (syarat #1)','Offtake take-or-pay, netback ≥US$450/t (syarat #2)','EPCC LSTK US$750 jt + fasilitas bersama PIM, CAPEX US$1.000 jt (syarat #3)','PPh dibebaskan 10 tahun di KEK Arun (syarat #4)','FID hanya setelah gerbang 1–3 lolos'],
     risk:[],sk:'Dasar + PPh KEK',var:[['Tanpa PPh KEK (kasus dasar)',{kek:false}],['Jalan Mulus: gas US$5, netback US$480',{gas:5,nb:480,kek:false}],['Offtake hanya di impas US$445/t',{nb:445}]]}};
  const RN={R02:'pasokan gas',R03:'harga gas',R04:'harga metanol',R06:'offtake',R09:'jadwal EPC',R10:'overrun CAPEX'};
  const res={};
  q('#gdDirs').innerHTML=['A','B'].map(k=>{const D=DIR[k];return `<div class="gdd" style="--c:${D.c}"><b>${D.nama}</b><ul>${D.ket.map(x=>`<li>${x}</li>`).join('')}</ul><button class="btn ${k==='B'?'pri':''}" data-run="${k}">▶ Jalankan ${k==='A'?'Direktur A':'Direktur B'}</button><div class="gdr" id="gdr${k}"></div></div>`}).join('');
  function calc(k){const D=DIR[k],m=model(D.p),ir=irr(m.cf);let cum=0;const cc=m.cf.map((c,t)=>cum+=c/Math.pow(1.1,t));return{k,n:m.npv,ir,cc,vars:D.var.map(v=>[v[0],model({...D.p,...v[1]}).npv])}}
  function chart(){const lines=Object.values(res);const W=box.clientWidth<600?380:640,H=box.clientWidth<600?220:230,L=52,B=26,T=12,R=12;const all=lines.flatMap(r=>r.cc);const mn=Math.min(-1100,...all),mx=Math.max(200,...all)+120;const n=28;
   const X=i=>L+i/(n-1)*(W-L-R),Y=v=>T+(mx-v)/(mx-mn)*(H-T-B);let o=`<line x1="${L}" x2="${W-R}" y1="${Y(0)}" y2="${Y(0)}" stroke="rgba(255,255,255,.45)"/>`;
   [-1000,-500,0].forEach(t=>{if(t>=mn&&t<=mx)o+=`<text x="${L-6}" y="${Y(t)+4}" font-size="11" fill="#8fa3c2" text-anchor="end">${fmt(t)}</text>`});
   [[0,'2028'],[3,'2031'],[13,'2041'],[23,'2051'],[27,'2055']].forEach(([i,t])=>o+=`<text x="${X(i)}" y="${H-6}" font-size="11" fill="#8fa3c2" text-anchor="middle">${t}</text>`);
   lines.forEach(r=>{const c=DIR[r.k].c,d=r.cc.map((v,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)).join('');o+=`<path d="${d}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" class="gdln"/><text x="${X(27)-4}" y="${Y(r.cc.at(-1))-8}" font-size="12" font-weight="700" fill="${c}" text-anchor="end">${r.k}: ${usd(r.cc.at(-1))}</text>`});
   q('#gdChart').innerHTML=`<p style="margin:0 0 4px;font:700 13px var(--hf);color:#c4d3ea">Nilai kini kumulatif @10% (US$ jt): titik akhir = NPV</p><svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto">${o}</svg>`}
  function card(r){const D=DIR[r.k],ok=r.n>=0;
   return `<div class="gdk"><div><small>NPV @10%</small><b style="color:${ok?'#4ade80':'#f87171'}">${usd(r.n)}</b></div><div><small>IRR proyek</small><b>${isFinite(r.ir)&&r.ir>=0?pct(r.ir):'negatif'}</b></div><div><small>Gas · netback</small><b>US$${fmt(D.p.gas,1)} · ${D.p.nb}</b></div><div><small>Skenario Bab 12</small><b>${D.sk}</b></div></div>
   <ul class="gdc">${D.risk.length?D.risk.map(x=>`<li class="n">✗ ${x} ${RN[x]}</li>`).join(''):['Gas terikat','Offtake terikat','Biaya tervalidasi','Tapak & insentif'].map(x=>`<li class="y">✓ ${x}</li>`).join('')}</ul>
   <table class="gdv">${r.vars.map(v=>`<tr><td>${v[0]}</td><td style="color:${v[1]>=0?'#4ade80':'#f87171'}">${usd(v[1])}</td></tr>`).join('')}</table>
   <button class="btn" data-sim="${r.k}" style="margin-top:8px;font-size:13px">Buka di Simulator →</button>`}
  function run(k){const r=calc(k);res[k]=r;const el=q('#gdr'+k);el.innerHTML=card(r);el.classList.remove('in');void el.offsetWidth;el.classList.add('in');chart();
   q('#gdScen').textContent='Dihitung dengan model arus kas Bab 11 (CAPEX US$1.000 jt, diskonto 10%, 25 tahun); hasil selalu sama dengan Simulator dan Tabel 11.8/12.9.';
   if(res.A&&res.B){const d=res.B.n-res.A.n;q('#gdMsg').innerHTML=`<b>Selisih keputusan: ${usd(d)}.</b> Tanpa kontrak, Direktur A jatuh ke kuadran <b>Terdampar</b> (Tabel 12.9: −US$405 jt; −US$553 jt bila COD mundur 2 th) dengan enam risiko Tinggi/Ekstrem terbuka. Dengan kontrak, Direktur B mengunci kasus dasar + PPh KEK (+US$149,54 jt, IRR 11,90%); bila gas terkunci US$5 dan pasar ketat, proyek masuk <b>Jalan Mulus</b> (+US$409 jt; +US$605 jt dengan PPh). Pesan Bab 13: <b>kunci kontrak dulu, baru modal masuk</b>.`;q('#gdMsg').style.display=''}}
  box.addEventListener('click',e=>{const b=e.target.closest('[data-run]');if(b)run(b.dataset.run);const s=e.target.closest('[data-sim]');if(s)go('simulator',DIR[s.dataset.sim].p)});
  q('#gdBoth').onclick=()=>{run('A');setTimeout(()=>run('B'),650)};
  q('#gdMany').onclick=()=>{const sk=DATA.skenario,pos={'Jalan Mulus':'B','Terdampar':'A','Terganjal Gas':'A*'};
   q('#gdManyOut').innerHTML=`<div class="gdq">${sk.map(s=>{const who=pos[s.nama];return `<div style="--c:${s.c}"><b style="color:${s.c}">${s.nama}</b><span class="mute" style="font-size:12px">${s.kode}</span><span style="font-size:11.5px" class="mute">Tanpa insentif</span><strong>${s.npv}</strong><span style="font-size:12px">IRR ${s.irr}</span><span style="font-size:11.5px" class="mute">Dengan PPh 10 th</span><strong>${s.npvK}</strong><span style="font-size:12px">${s.irrK?'IRR '+s.irrK:(s.noteK||'')}</span>${who?`<em style="background:${who.startsWith('A')?'#f87171':'#3dbe8b'}">${who==='A'?'Direktur A':who==='A*'?'Direktur A bila pasar ketat':'Direktur B'}</em>`:''}</div>`}).join('')}</div>
   <p style="font-size:14px;margin:8px 0 0">Tanpa kontrak gas, Direktur A selalu berada di baris <b>gas mahal</b>: hasil terbaiknya (pasar ketat, Terganjal Gas) +US$102 jt hanya bila tepat waktu, dan −US$180 jt bila COD mundur 2 tahun dengan utilisasi 80%. Kontrak gas ≤US$6,5 dan offtake ≥US$450/t mengunci Direktur B di baris gas terjamin dengan harga kontrak. Sumbu pasar tidak bisa dikendalikan PI; sumbu gas dan harga jual bisa dikunci lewat kontrak.</p>`};
  q('#gdPlay').onclick=()=>{document.getElementById('gw').scrollIntoView({behavior:'smooth',block:'center'})};
 })();
 window.gameTest={kuadran:()=>kuadran(),T,walk,world:(s,st=4)=>showWorld(s,st),look:(x,y)=>look(x,y),G,pl,act:()=>act(),tp:(x,y)=>{pl.x=x;pl.y=y},quest:()=>G.quest,free,start:()=>{reset();stepIntro()},pick:k=>{const b=PAN.querySelector(`[data-k="${k}"]`);b&&b.click()},yearCF,flows,npvOf,setup,forecast,market};
 onShow.eksplorasi=()=>{$('#pick').style.display='none';$('#hud').style.display='flex';$('#gzoom').style.display='flex';gw.classList.add('play');size();if(!world){reset();stepIntro();const p=P(52,40,10);cam.x=cam.tx=p[0];cam.y=cam.ty=p[1]}if(!raf){last=0;raf=requestAnimationFrame(frame)}};
 $('#hudExit').style.display='none';$('#hudDec').textContent='Panel keputusan';$('#hudDec').onclick=()=>PAN.classList.add('on');$('#hudSite').onclick=()=>$('#hud').classList.toggle('open');
})();
