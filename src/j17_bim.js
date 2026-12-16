/* ===== Bab 6 · Model 3D konseptual pabrik (gaya BIM) =====
   Penggambar canvas 2D sendiri (tanpa pustaka): proyeksi perspektif, urutan kedalaman per bidang, pemilihan objek.
   Tata letak mengikuti urutan Gambar 6.1 dan delapan zona Tabel 6.19. Ukuran ilustratif, bukan dimensi desain. */
(()=>{
 const host=document.getElementById('bimHost');if(!host)return;
 const sb=(l,p)=>`<button class="sbr" data-hal="${p}" title="Buka halaman ini di laporan">${l}, hlm. ${p-1}</button>`;
 /* ---------- warna ---------- */
 const C={steel:'#c9d6e3',vessel:'#dbe8f3',furn:'#e2843a',stack:'#9aa6b4',blue:'#3f6fa8',green:'#58b368',tank:'#e9eef4',conc:'#9aa3ad',bldg:'#d9dee5',roof:'#7d8a99',ship:'#2f4d78',hull:'#b8473f',rack:'#6c7a8a',ct:'#a7c4d8',flare:'#7b8794'};
 const ZC={'Z-1':'#f7b52a','Z-2':'#f37021','Z-3':'#24a3dd','Z-4':'#8bd66a','Z-5':'#2fa84f','Z-6':'#18b6c9','Z-7':'#a78bfa','Z-8':'#e5e7eb'};
 /* ---------- primitif: daftar bidang {p:[[x,y,z]...], c} dengan normal keluar ---------- */
 let F=[];const OBJ=[];
 const add=(pts,col,ctr,o)=>{const a=pts[0],b=pts[1],c=pts[2];let n=[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])];
  const m=Math.hypot(...n)||1;n=n.map(v=>v/m);const cen=pts.reduce((s,p)=>[s[0]+p[0],s[1]+p[1],s[2]+p[2]],[0,0,0]).map(v=>v/pts.length);
  if(ctr&&(n[0]*(cen[0]-ctr[0])+n[1]*(cen[1]-ctr[1])+n[2]*(cen[2]-ctr[2]))<0){pts=pts.slice().reverse();n=n.map(v=>-v)}
  F.push({p:pts,n,cen,c:col,o})};
 const box=(o,x,y,z,w,h,d,col,top)=>{const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2],ct=[x,y+h/2,z],v=(i,j,k)=>[X[i],Y[j],Z[k]];
  [[v(0,0,0),v(1,0,0),v(1,1,0),v(0,1,0)],[v(0,0,1),v(0,1,1),v(1,1,1),v(1,0,1)],[v(0,0,0),v(0,1,0),v(0,1,1),v(0,0,1)],[v(1,0,0),v(1,0,1),v(1,1,1),v(1,1,0)],[v(0,1,0),v(1,1,0),v(1,1,1),v(0,1,1)],[v(0,0,0),v(0,0,1),v(1,0,1),v(1,0,0)]]
   .forEach((q,i)=>add(q,i===4&&top?top:col,ct,o))};
 const SEG=18;
 const frus=(o,x,z,y,h,r0,r1,col,cap=true)=>{const ct=[x,y+h/2,z],ring=(yy,r)=>Array.from({length:SEG},(_,i)=>{const t=i/SEG*Math.PI*2;return[x+Math.cos(t)*r,yy,z+Math.sin(t)*r]});
  const A=ring(y,r0),B=ring(y+h,r1);for(let i=0;i<SEG;i++){const j=(i+1)%SEG;add([A[i],A[j],B[j],B[i]],col,ct,o)}
  if(cap){if(r1>0.05)add(B.slice(),col,ct,o);add(A.slice(),col,ct,o)}};
 const cyl=(o,x,z,y,h,r,col)=>frus(o,x,z,y,h,r,r,col);
 const vessel=(o,x,z,y,h,r,col)=>{cyl(o,x,z,y,h,r,col);frus(o,x,z,y+h,r*.55,r,r*.45,col);};
 const hcyl=(o,x,y,z,len,r,col,ax='x')=>{const n=SEG,ct=[x,y,z],pt=(s,t)=>{const a=t/n*Math.PI*2,c=Math.cos(a)*r,sn=Math.sin(a)*r;return ax==='x'?[x+s,y+c,z+sn]:[x+sn,y+c,z+s]};
  for(let i=0;i<n;i++){const j=(i+1)%n;add([pt(-len/2,i),pt(len/2,i),pt(len/2,j),pt(-len/2,j)],col,ct,o)}
  add(Array.from({length:n},(_,i)=>pt(-len/2,i)),col,ct,o);add(Array.from({length:n},(_,i)=>pt(len/2,i)),col,ct,o)};
 const legs=(o,x,z,w,d,h,col)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>box(o,x+a*w/2,0,z+b*d/2,.6,h,.6,col))};
 /* ---------- objek BIM ---------- */
 const P=(typeof window!=='undefined'&&window.BIM_PFD)||[];
 const obj=(id,tag,nama,zona,tahap,kat,fungsi,build,at)=>{const o={id,tag,nama,zona,tahap,kat,fungsi,at};OBJ.push(o);const s=F.length;build(o);o.f=[s,F.length];return o};
 // Z-1 penerimaan gas & desulfurisasi
 obj('rcv','U-010','Stasiun penerimaan gas','Z-1',0,'Proses','Menerima gas bumi South Andaman (±90 BBTUD), metering fiskal, filter-separator, kontrol tekanan.',o=>{box(o,-6,0,0,10,3,8,C.steel,'#aebccb');box(o,-6,3,-2,3,2,2,C.blue);hcyl(o,-6,4.2,2,7,1.1,C.vessel)},[-6,6,0]);
 obj('des','U-020','Desulfurisasi (ZnO guard bed)','Z-1',1,'Proses','Hydrogenation reactor dan ZnO guard bed menurunkan sulfur agar katalis reformer dan sintesis tidak teracuni.',o=>{vessel(o,8,-3,0,11,2,C.vessel);vessel(o,8,3,0,11,2,C.vessel)},[8,14,0]);
 // Z-2 syngas
 obj('smr','U-030','SMR · reformer primer','Z-2',2,'Proses','Tubular fired reformer: gas + steam pada tabung berkatalis di dalam tungku. Purge gas dan light ends dipakai sebagai bahan bakar.',o=>{box(o,28,0,0,18,14,12,C.furn,'#c9672a');box(o,28,14,0,8,3,6,'#b85e27');cyl(o,28,0,17,26,1.4,C.stack)},[28,44,0]);
 obj('atr','U-031','ATR · reformer sekunder','Z-2',2,'Proses','Reaktor autothermal dengan oksigen dari ASU; menyelesaikan konversi metana dan mengatur rasio syngas.',o=>{vessel(o,44,0,0,20,3,C.vessel)},[44,25,0]);
 obj('whb','U-032','Waste heat boiler','Z-2',2,'Proses','Pemulihan panas syngas menjadi HP steam untuk penggerak dan kebutuhan proses.',o=>{legs(o,55,0,10,3,3,C.rack);hcyl(o,55,5,0,14,2.4,C.vessel)},[55,9,0]);
 // Z-3 sintesis
 obj('cmp','K-401','Kompresor syngas','Z-3',4,'Rotating','Menaikkan tekanan syngas ke tekanan loop sintesis; intercooler dan knockout drum.',o=>{box(o,68,0,-1,12,2.2,7,C.conc);hcyl(o,66,4,-1,6,2,C.blue);box(o,71.5,2.2,-1,4,3,3.4,'#4b7fb8')},[68,8,-1]);
 obj('rx','R-501','Reaktor sintesis metanol','Z-3',5,'Proses','Reaktor katalitik Cu/ZnO dengan recycle loop; reaksi eksotermis, kontrol temperatur dan tekanan.',o=>{vessel(o,80,0,0,24,3.6,C.vessel)},[80,30,0]);
 obj('cool','E-502','Pendingin (air cooler)','Z-3',5,'Proses','Mengembunkan metanol mentah dari gas keluaran reaktor sebelum separator.',o=>{legs(o,80,-12,12,6,7,C.rack);box(o,80,7,-12,12,1.6,6,'#8fa7bf','#5f7b98');[-3.5,0,3.5].forEach(d=>cyl(o,80+d,-12,8.6,.4,1.4,'#41546a'))},[80,11,-12]);
 obj('sep','V-503','Separator','Z-3',5,'Proses','Memisahkan metanol mentah (cair) dari gas; gas kembali sebagai recycle syngas, sebagian dibuang sebagai purge.',o=>{vessel(o,90,0,0,10,2,C.vessel)},[90,14,0]);
 // Z-4 pemurnian
 obj('top','T-601','Kolom topping','Z-4',6,'Proses','Membuang light ends dan gas terlarut; light ends dikirim ke bahan bakar reformer.',o=>{vessel(o,101,0,0,34,2.4,C.vessel);box(o,104,0,0,2,30,.3,C.rack)},[101,38,0]);
 obj('ref','T-602','Kolom refining','Z-4',6,'Proses','Distilasi akhir menghasilkan metanol grade AA (IMPCA); air proses ke pengolahan limbah.',o=>{vessel(o,112,0,0,44,3.2,C.vessel);box(o,115.6,0,0,2,40,.3,C.rack)},[112,49,0]);
 // Z-5 tangki
 const tankF=[[132,-12],[150,-12],[132,10],[150,10]];
 obj('tank','TK-701','Tank farm metanol','Z-5',7,'Penyimpanan','Tangki produk grade AA (IMPCA) di dalam bund; pompa, metering, dan vapor management.',o=>{box(o,141,0,-23.5,42,1.4,.6,C.conc);box(o,141,0,21.5,42,1.4,.6,C.conc);box(o,120.3,0,-1,.6,1.4,45,C.conc);box(o,161.7,0,-1,.6,1.4,45,C.conc);tankF.forEach(([x,z])=>{cyl(o,x,z,0,12,7,C.tank);frus(o,x,z,12,1.6,7,2.5,'#cfd8e2')})},[141,16,-1]);
 // Z-6 dermaga
 obj('jetty','J-801','Dermaga & lengan muat','Z-6',7,'Ekspor','Pengapalan melalui Pelabuhan Krueng Geukueh; loading arm, ESD, ship-shore interface.',o=>{box(o,188,0,-2,44,1.6,5,C.conc,'#b5bdc6');legs(o,192,-2,30,3,.1,C.conc);box(o,204,1.6,-6,2,8,2,'#e0a43a');box(o,204,9.6,-8,1,1,6,'#e0a43a')},[196,10,-2]);
 obj('ship','—','Kapal tanker metanol','Z-6',7,'Ekspor','Kapal pengangkut produk ke pasar domestik (FAME/biodiesel) atau ekspor. Ilustrasi.',o=>{box(o,200,-1,-16,52,4,11,C.hull,'#3b5372');box(o,180,3,-16,8,7,9,'#e8edf2','#9aa7b6');cyl(o,180,-16,10,4,.8,'#30353b');[192,202,212].forEach(x=>box(o,x,3,-16,6,1.2,7,'#5d7898'))},[200,12,-16]);
 // Z-7 utilitas
 obj('asu','U-901','Unit pemisahan udara (ASU)','Z-7',2,'Utilitas','Memisahkan udara untuk oksigen ke ATR. Beban listrik besar; bagian dari CAPEX konfigurasi ATR.',o=>{box(o,42,0,36,10,18,8,'#cfd9e4','#9fb0c2');vessel(o,52,36,0,16,2,C.vessel);box(o,36,0,36,4,6,10,C.conc)},[44,22,36]);
 obj('ctw','U-902','Menara pendingin','Z-7',null,'Utilitas','Air pendingin untuk kondensor dan pendingin proses; kebutuhan air acuan ±600–1.400 m³/jam.',o=>{box(o,74,0,38,24,9,10,C.ct,'#8aa9bf');[-8,0,8].forEach(d=>frus(o,74+d,38,9,2.4,3,3.6,'#6f8ea6',false))},[74,14,38]);
 obj('pwr','U-903','Gardu listrik & boiler','Z-7',null,'Utilitas','Interkoneksi listrik dan steam/BFW. Ketersediaan dari kompleks PIM belum boleh diasumsikan sebelum diverifikasi.',o=>{box(o,100,0,38,14,7,9,C.bldg,C.roof);cyl(o,108,40,0,14,.9,C.stack)},[100,11,38]);
 obj('wtp','U-904','Pengolahan air & limbah','Z-7',null,'Utilitas','Water treatment, demin untuk BFW, serta pengolahan air proses dari kolom refining.',o=>{cyl(o,120,38,0,5,4,'#cfe3ef');cyl(o,130,38,0,5,4,'#cfe3ef');box(o,125,0,46,10,4,5,C.bldg,C.roof)},[125,9,40]);
 obj('flr','U-905','Flare','Z-7',null,'Keselamatan','Pembakaran darurat gas buang; jarak aman ditetapkan melalui facility siting dan QRA.',o=>{cyl(o,4,44,0,34,.7,C.flare);frus(o,4,44,34,4,1.4,0,'#f37021',false)},[4,40,44]);
 // Z-8 administrasi
 obj('ctl','B-001','Control room & laboratorium','Z-8',null,'Bangunan','Ruang kontrol, laboratorium mutu produk, kantor. Lokasi ditetapkan menurut facility siting.',o=>{box(o,30,0,-34,20,6,10,C.bldg,C.roof);box(o,52,0,-34,14,5,9,C.bldg,C.roof);box(o,70,0,-34,12,5,9,'#e6e9ee',C.roof)},[42,9,-34]);
 // rak pipa
 obj('rack','PR-01','Rak pipa utama','Proses',null,'Struktur','Menyalurkan pipa proses dan utilitas antarunit. Rute ilustratif.',o=>{for(let x=2;x<=118;x+=12){box(o,x,0,8,.5,8,.5,C.rack);box(o,x,0,12,.5,8,.5,C.rack);box(o,x,8,10,.5,.5,4.5,C.rack)}box(o,60,8,8,116,.4,.4,C.rack);box(o,60,8,12,116,.4,.4,C.rack)},[60,10,10]);
 /* ---------- jalur aliran (Gambar 6.1) ---------- */
 const L=[
  {k:'gas',n:'Gas bumi',c:'#f7b52a',p:[[-18,1.5,0],[-11,1.5,0],[-11,4,0],[5.5,4,0],[5.5,9,0],[10.5,9,0],[10.5,6,0],[19,6,0]]},
  {k:'syn',n:'Syngas H₂, CO, CO₂',c:'#5cc8ff',p:[[37,7,0],[41,7,0],[47,12,0],[48,5,0],[62,5,0],[62,4,-1],[74,4,-1],[74,6,0],[76.4,6,0]]},
  {k:'o2',n:'Oksigen dari ASU',c:'#7ee0e6',p:[[47,16,36],[47,16,10],[44,16,10],[44,21,4],[44,21,1]]},
  {k:'mtc',n:'Metanol mentah',c:'#8bd66a',p:[[80,2,-3.6],[80,7.5,-9],[86,4,-6],[88,4,-2],[90,3,-2]]},
  {k:'rec',n:'Recycle syngas',c:'#5cc8ff',d:true,p:[[90,12,0],[90,16,4],[72,16,4],[72,7,0]]},
  {k:'mtp',n:'Metanol ke tangki & kapal',c:'#2fa84f',p:[[92,3,0],[98.6,3,0],[103.5,2,0],[109,2,0],[115.2,6,0],[124,6,0],[124,2,-12],[125,2,-12],[157,2,-5],[166,2,-2],[204,2,-2],[204,9,-8],[204,9,-12]]},
  {k:'prg',n:'Purge gas & light ends → bahan bakar reformer',c:'#e5484d',p:[[101,35,0],[101,38,14],[28,38,14],[28,14,6]]},
  {k:'co2',n:'Opsi: CO₂ dari amonia PIM',c:'#6f9cff',d:true,opsi:true,p:[[64,1,-24],[64,9,-24],[64,9,6],[66,6,0]]}];
 /* ---------- kanvas & kamera ---------- */
 host.innerHTML=`<div class="bim"><div class="bim-vp"><canvas id="bimc" aria-label="Model 3D konseptual pabrik metanol. Seret untuk memutar, cubit atau gulir untuk zoom, ketuk peralatan untuk melihat datanya." role="img"></canvas>
  <div class="bim-tb" role="toolbar" aria-label="Kontrol model">
   <div class="bim-g">${[['iso','Isometrik'],['atas','Plot plan'],['proses','Unit proses'],['dermaga','Dermaga']].map(([k,t],i)=>`<button data-cam="${k}"${i?'':' class="on"'}>${t}</button>`).join('')}</div>
   <div class="bim-g">${[['lab','Label',1],['flow','Aliran',1],['zona','Zona',1],['util','Utilitas',1],['rot','Putar otomatis',0]].map(([k,t,v])=>`<button data-tg="${k}" aria-pressed="${!!v}"${v?' class="on"':''}>${t}</button>`).join('')}</div></div>
  <div class="bim-hint">Seret: putar · Shift/dua jari: geser · Gulir/cubit: zoom · Ketuk peralatan</div>
  <div class="bim-tag">KONSEPTUAL · TANPA SKALA</div></div>
  <aside class="bim-pn" id="bimPn" aria-live="polite"></aside></div>
  <div class="bim-lg">${L.map(l=>`<span><i style="background:${l.c};${l.d?'background:repeating-linear-gradient(90deg,'+l.c+' 0 5px,transparent 5px 8px)':''}"></i>${l.n}</span>`).join('')}</div>`;
 const cv=host.querySelector('#bimc'),ctx=cv.getContext('2d'),pn=host.querySelector('#bimPn');
 const T={lab:1,flow:1,zona:1,util:1,rot:0};
 const cam={t:[95,8,2],yaw:-2.45,pit:0.5,r:230};
 const PRE={iso:{t:[95,8,2],yaw:-2.45,pit:0.5,r:230},atas:{t:[95,0,4],yaw:0,pit:1.5,r:250},proses:{t:[62,10,0],yaw:-2.75,pit:0.45,r:125},dermaga:{t:[178,4,-6],yaw:2.25,pit:0.4,r:115}};
 const sk=()=>{const w=cv.clientWidth||800,h=cv.clientHeight||500;return Math.max(1,Math.min(1.45,1.1*h/w))};
 let W=0,H=0,dpr=1,sel=null,hov=null,dirty=true,tm=0,proj=[];
 const LD=(()=>{const v=[.45,.82,.35],m=Math.hypot(...v);return v.map(x=>x/m)})();
 const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
 const RC={};const col=(h,k)=>{const c=RC[h]||(RC[h]=rgb(h));return`rgb(${c[0]*k|0},${c[1]*k|0},${c[2]*k|0})`};
 const isUtil=o=>o&&o.zona==='Z-7';
 function resize(){const r=cv.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr|0;cv.height=H*dpr|0;dirty=true}
 function basis(){const cp=Math.cos(cam.pit),e=[cam.t[0]+cam.r*cp*Math.sin(cam.yaw),cam.t[1]+cam.r*Math.sin(cam.pit),cam.t[2]+cam.r*cp*Math.cos(cam.yaw)];
  let f=[cam.t[0]-e[0],cam.t[1]-e[1],cam.t[2]-e[2]];const fm=Math.hypot(...f);f=f.map(v=>v/fm);
  let r=[f[2],0,-f[0]];const rm=Math.hypot(...r)||1;r=r.map(v=>v/rm);// cross(f,up)
  r=[-r[0],-r[1],-r[2]];const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];return{e,f,r,u}}
 function draw(){
  const B=basis(),FL=H/(2*Math.tan(0.42));
  const tr=p=>{const d0=p[0]-B.e[0],d1=p[1]-B.e[1],d2=p[2]-B.e[2];return[d0*B.r[0]+d1*B.r[1]+d2*B.r[2],d0*B.u[0]+d1*B.u[1]+d2*B.u[2],d0*B.f[0]+d1*B.f[1]+d2*B.f[2]]};
  const pj=c=>[W/2+c[0]*FL/c[2],H/2-c[1]*FL/c[2]];
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0e2a52');g.addColorStop(1,'#081a36');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // tanah, laut, zona
  const quad=(pts,fill,stroke,lw=1,dash)=>{const cs=pts.map(tr);if(cs.some(c=>c[2]<2))return;const s=cs.map(pj);ctx.beginPath();s.forEach((q,i)=>i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]));ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.setLineDash(dash||[]);ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();ctx.setLineDash([])}};
  const rect=(x0,z0,x1,z1,y=0)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]];
  // potong poligon tanah besar menjadi petak agar tak terpotong bidang dekat
  for(let x=-40;x<170;x+=30)for(let z=-60;z<70;z+=30)quad(rect(x,z,Math.min(x+30,170),Math.min(z+30,70)),'#1c3b2e');
  for(let x=170;x<260;x+=30)for(let z=-60;z<70;z+=30)quad(rect(x,z,x+30,Math.min(z+30,70),-.6),'#123d6b');
  ctx.globalAlpha=.25;for(let x=-40;x<=170;x+=10)quad([[x,.02,-60],[x,.02,70],[x+.01,.02,70],[x+.01,.02,-60]],null,'#4d7a62',.5);ctx.globalAlpha=1;
  if(T.zona){const Z=[['Z-1',-16,-10,16,10],['Z-2',18,-10,60,10],['Z-3',62,-20,95,6],['Z-4',96,-8,119,8],['Z-5',120,-24,162,22],['Z-6',166,-24,215,6],['Z-7',-2,28,138,52],['Z-8',18,-42,80,-26]];
   Z.forEach(([k,x0,z0,x1,z1])=>{if(k==='Z-7'&&!T.util)return;const c=rgb(ZC[k]);quad(rect(x0,z0,x1,z1,.05),`rgba(${c},.13)`,ZC[k],1.2,[6,5])})}
  // item terurut: bidang + segmen pipa
  const it=[];
  for(const f of F){if(!T.util&&isUtil(f.o))continue;const v=[B.e[0]-f.cen[0],B.e[1]-f.cen[1],B.e[2]-f.cen[2]];if(v[0]*f.n[0]+v[1]*f.n[1]+v[2]*f.n[2]<=0)continue;
   const cs=f.p.map(tr);if(cs.some(c=>c[2]<2))continue;let z=0;for(const c of cs)z+=c[2];it.push({t:0,f,s:cs.map(pj),z:z/cs.length})}
  if(T.flow)for(const l of L){if(l.k==='o2'&&!T.util)continue;for(let i=0;i<l.p.length-1;i++){const a=tr(l.p[i]),b=tr(l.p[i+1]);if(a[2]<2||b[2]<2)continue;it.push({t:1,l,a:pj(a),b:pj(b),z:(a[2]+b[2])/2-1.2,w:Math.max(1.2,FL*.9/((a[2]+b[2])/2))})}}
  it.sort((a,b)=>b.z-a.z);proj=[];
  ctx.lineJoin='round';
  for(const q of it){
   if(q.t===0){const f=q.f,dl=Math.max(0,f.n[0]*LD[0]+f.n[1]*LD[1]+f.n[2]*LD[2]),k=.52+.55*dl,hl=f.o===sel,hv=f.o===hov&&!hl;
    ctx.beginPath();q.s.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();
    ctx.fillStyle=col(f.c,hl?Math.min(1.25,k+.15):k);ctx.fill();
    ctx.strokeStyle=hl?'#ffd34d':hv?'rgba(255,255,255,.55)':'rgba(10,25,45,.35)';ctx.lineWidth=hl?1.4:.6;ctx.stroke();
    if(hl){ctx.fillStyle='rgba(255,211,77,.18)';ctx.fill()}
    proj.push(q)}
   else{const l=q.l;ctx.strokeStyle=l.c;ctx.lineWidth=q.w;ctx.setLineDash(l.d?[q.w*2.2,q.w*1.6]:[q.w*3,q.w*1.2]);ctx.lineDashOffset=-tm*q.w*.06;ctx.globalAlpha=l.opsi?.85:1;
    ctx.beginPath();ctx.moveTo(q.a[0],q.a[1]);ctx.lineTo(q.b[0],q.b[1]);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}}
  // label
  if(T.lab){ctx.font='600 11.5px system-ui,-apple-system,Segoe UI,sans-serif';ctx.textBaseline='middle';
   const used=[];for(const o of OBJ){if(!o.at||(!T.util&&isUtil(o))||o.id==='rack')continue;const c=tr(o.at);if(c[2]<4)continue;const s=pj(c),t=o.nama.split(' · ')[0].split(' (')[0],w=ctx.measureText(t).width+12;
    const bx=[s[0]-w/2,s[1]-22,w,18];if(bx[0]<2||bx[0]+w>W-2||bx[1]<2||bx[1]>H-20)continue;if(used.some(u=>!(bx[0]+bx[2]<u[0]||u[0]+u[2]<bx[0]||bx[1]+bx[3]<u[1]||u[1]+u[3]<bx[1]))&&o!==sel)continue;used.push(bx);
    ctx.strokeStyle='rgba(255,255,255,.5)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(s[0],s[1]-4);ctx.lineTo(s[0],s[1]);ctx.stroke();
    ctx.fillStyle=o===sel?'#ffd34d':'rgba(8,22,52,.86)';ctx.beginPath();ctx.roundRect?ctx.roundRect(bx[0],bx[1],bx[2],bx[3],9):ctx.rect(...bx);ctx.fill();
    ctx.strokeStyle=ZC[o.zona]||'#8fa3c2';ctx.stroke();ctx.fillStyle=o===sel?'#1b1300':'#fff';ctx.textAlign='center';ctx.fillText(t,s[0],s[1]-13)}}
  // panah utara & skala
  ctx.textAlign='left';ctx.font='600 11px system-ui,sans-serif';ctx.fillStyle='rgba(203,233,255,.8)';
 }
 function loop(){if(!vis){raf=0;return}if(T.rot){cam.yaw+=.0025;dirty=true}if(T.flow){tm++;dirty=true}if(dirty){draw();dirty=false}raf=requestAnimationFrame(loop)}
 /* ---------- panel properti ---------- */
 const ZN=(window.BIM_ZONA||[]).reduce((m,z)=>(m[z[0]]=z,m),{});
 function panel(o){
  if(!o){pn.innerHTML=`<p class="bim-k">Panel properti</p><h4>Pilih peralatan</h4><p>Ketuk objek pada model untuk melihat tag, zona, tahap proses, peralatan utama, dan isu desainnya.</p>
   <div class="bim-z">${Object.keys(ZC).map(k=>`<button data-z="${k}"><i style="background:${ZC[k]}"></i>${k} · ${(ZN[k]||[])[1]||''}</button>`).join('')}</div>
   <p class="bim-note">Model ini konseptual: tata letak mengikuti urutan Gambar 6.1 dan zona Tabel 6.19. Ukuran, jumlah unit, dan jarak bukan hasil desain. ${sb('Tabel 6.19',77)}</p>`;return}
  const t=o.tahap!=null?P[o.tahap]:null,z=ZN[o.zona];
  pn.innerHTML=`<p class="bim-k" style="color:${ZC[o.zona]||'#cbe9ff'}">${o.zona}${z?' · '+z[1]:''} · ${o.kat}</p><h4>${o.nama}</h4>
   <dl><dt>Tag</dt><dd>${o.tag}</dd><dt>Fungsi</dt><dd>${o.fungsi}</dd>${t?`<dt>Tahap proses</dt><dd>${t[0]}</dd><dt>Peralatan utama</dt><dd>${t[1]}</dd><dt>Isu desain</dt><dd>${t[2]}</dd>`:''}${z?`<dt>Prinsip penempatan zona</dt><dd>${z[3]}</dd>`:''}
   <dt>Dimensi & kapasitas</dt><dd class="bim-pend">Belum ditetapkan; menunggu PFD/H&amp;MB licensor dan FEED</dd></dl>
   <p class="bim-src">${t?sb('Tabel 6.2',65)+' ':''}${sb('Gambar 6.1',67)} ${sb('Tabel 6.19',77)}</p><button class="bim-x" data-clr>← Semua peralatan</button>`}
 panel(null);
 /* ---------- interaksi ---------- */
 const pick=(x,y)=>{for(let i=proj.length-1;i>=0;i--){const s=proj[i].s;let c=false;for(let a=0,b=s.length-1;a<s.length;b=a++){if((s[a][1]>y)!==(s[b][1]>y)&&x<(s[b][0]-s[a][0])*(y-s[a][1])/(s[b][1]-s[a][1])+s[a][0])c=!c}if(c)return proj[i].f.o}return null};
 const ptr=new Map();let drag=0,lp=null,pinch=0;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.offsetX,e.offsetY]);drag=0;lp=[e.offsetX,e.offsetY];if(ptr.size===2){const [a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}});
 cv.addEventListener('pointermove',e=>{if(!ptr.size){const o=pick(e.offsetX,e.offsetY);if(o!==hov){hov=o;cv.style.cursor=o?'pointer':'grab';dirty=true}return}
  const prev=ptr.get(e.pointerId);if(!prev)return;ptr.set(e.pointerId,[e.offsetX,e.offsetY]);const dx=e.offsetX-prev[0],dy=e.offsetY-prev[1];
  if(Math.abs(e.offsetX-lp[0])+Math.abs(e.offsetY-lp[1])>4)drag=1;
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch){cam.r=Math.min(420,Math.max(40,cam.r*pinch/d))}pinch=d;pan(dx/2,dy/2)}
  else if(e.shiftKey||e.buttons===2)pan(dx,dy);
  else{cam.yaw-=dx*.008;cam.pit=Math.min(1.52,Math.max(.08,cam.pit+dy*.006))}dirty=true;kick()});
 const up=e=>{if(ptr.size===1&&!drag){const o=pick(e.offsetX,e.offsetY);sel=o&&o.id!=='rack'?o:(o||null);panel(sel);dirty=true;kick()}ptr.delete(e.pointerId);if(ptr.size<2)pinch=0};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);pinch=0});
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('wheel',e=>{e.preventDefault();cam.r=Math.min(420,Math.max(40,cam.r*Math.exp(e.deltaY*.0012)));dirty=true;kick()},{passive:false});
 function pan(dx,dy){const B=basis(),s=cam.r/600;cam.t=[cam.t[0]-(B.r[0]*dx)*s+B.f[0]*0,cam.t[1],cam.t[2]-(B.r[2]*dx)*s];const fx=B.f[0],fz=B.f[2],m=Math.hypot(fx,fz)||1;cam.t[0]+=fx/m*dy*s;cam.t[2]+=fz/m*dy*s}
 cv.tabIndex=0;cv.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft')cam.yaw+=.08;else if(k==='ArrowRight')cam.yaw-=.08;else if(k==='ArrowUp')cam.pit=Math.min(1.52,cam.pit+.06);else if(k==='ArrowDown')cam.pit=Math.max(.08,cam.pit-.06);else if(k==='+'||k==='=')cam.r=Math.max(40,cam.r*.9);else if(k==='-')cam.r=Math.min(420,cam.r*1.1);else return;e.preventDefault();dirty=true;kick()});
 let anim=null;const goCam=k=>{const a={...cam,t:[...cam.t]},b=PRE[k];let s=0;cancelAnimationFrame(anim);const st=()=>{s=Math.min(1,s+.06);const e=s<.5?2*s*s:1-(-2*s+2)**2/2,L2=(x,y)=>x+(y-x)*e;let dy=b.yaw-a.yaw;dy=((dy+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
  cam.t=a.t.map((v,i)=>L2(v,b.t[i]));cam.yaw=a.yaw+dy*e;cam.pit=L2(a.pit,b.pit);cam.r=L2(a.r,b.r*sk());dirty=true;kick();if(s<1)anim=requestAnimationFrame(st)};
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){Object.assign(cam,{...b,t:[...b.t],r:b.r*sk()});dirty=true;kick()}else st()};
 host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.cam){host.querySelectorAll('[data-cam]').forEach(x=>x.classList.toggle('on',x===b));goCam(b.dataset.cam)}
  else if(b.dataset.tg){const k=b.dataset.tg;T[k]=T[k]?0:1;b.classList.toggle('on',!!T[k]);b.setAttribute('aria-pressed',!!T[k]);if(k==='util'&&!T.util&&isUtil(sel)){sel=null;panel(null)}dirty=true;kick()}
  else if(b.dataset.z){const z=b.dataset.z;const o=OBJ.find(x=>x.zona===z);if(o){if(isUtil(o)&&!T.util){T.util=1;const u=host.querySelector('[data-tg=util]');u.classList.add('on');u.setAttribute('aria-pressed','true')}sel=o;panel(o);cam.t=[o.at[0],Math.min(12,o.at[1]),o.at[2]];cam.r=Math.max(70,Math.min(cam.r,130));dirty=true;kick()}}
  else if(b.hasAttribute('data-clr')){sel=null;panel(null);dirty=true;kick()}});
 /* ---------- hidup hanya saat terlihat ---------- */
 let vis=false,raf=0;const kick=()=>{if(vis&&!raf)raf=requestAnimationFrame(loop)};
 if(matchMedia('(prefers-reduced-motion: reduce)').matches){T.flow=1}
 new ResizeObserver(()=>{resize();kick()}).observe(cv);
 let first=1;new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){resize();if(first){first=0;cam.r=PRE.iso.r*sk()}kick()}}).observe(cv);
 window.bimTest={cam,T,OBJ,draw:()=>{resize();draw()},sel:id=>{sel=OBJ.find(o=>o.id===id)||null;panel(sel);dirty=true;kick()},faces:()=>F.length};
})();
