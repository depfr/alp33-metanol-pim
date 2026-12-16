/* ===== Bab 6 · Model 3D konseptual pabrik (gaya BIM) =====
   Tampilan utama memakai WebGL (lib/pabrik3d.js, sumber src/3d/pabrik3d.js), dimuat saat model terlihat.
   Cadangan bila WebGL tidak tersedia: penggambar canvas 2D sendiri (tanpa pustaka): proyeksi perspektif dengan pemotongan bidang dekat,
   pencahayaan matahari + langit, bayangan di tanah, kabut jarak, detail bertingkat (LOD) yang muncul saat zoom.
   Tata letak mengikuti urutan Gambar 6.1 dan delapan zona Tabel 6.19. Ukuran ilustratif, bukan dimensi desain. */
(()=>{
 const host=document.getElementById('bimHost');if(!host)return;
 const sb=(l,p)=>`<button class="sbr" data-hal="${p}" title="Buka halaman ini di laporan">${l}, hlm. ${p-1}</button>`;
 /* ---------- material ---------- */
 const C={steel:'#c3ccd6',vessel:'#e4e9ee',ins:'#d7dde3',furn:'#c8692e',refr:'#8c4a26',stack:'#8b949e',blue:'#2f6da8',green:'#4f9e5d',tank:'#eef1f4',conc:'#a9aeb4',bldg:'#dfe3e8',roof:'#6f7a86',glass:'#3c5a78',hull:'#a63d34',rack:'#5c6b7b',ct:'#b8c9d6',flare:'#7b8794',yel:'#e8b931',rail:'#e0b23a',dark:'#3a434d',pipeG:'#d9b43c',pipeB:'#5b9fd1',pipeW:'#cfd6dd'};
 const ZC={'Z-1':'#f59e0b','Z-2':'#f37021','Z-3':'#24a3dd','Z-4':'#8bd66a','Z-5':'#3dbe8b','Z-6':'#18b6c9','Z-7':'#a78bfa','Z-8':'#e5e7eb'};
 /* ---------- geometri: bidang {p,n,cen,c,o,d} (d=1: detail, hanya saat dekat) ---------- */
 const F=[],OBJ=[];let DL=0,SM=0;
 const add=(pts,col,ctr,o)=>{const a=pts[0],b=pts[1],c=pts[2];let n=[(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]),(b[2]-a[2])*(c[0]-a[0])-(b[0]-a[0])*(c[2]-a[2]),(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])];
  const m=Math.hypot(...n)||1;n=n.map(v=>v/m);const cen=pts.reduce((s,p)=>[s[0]+p[0],s[1]+p[1],s[2]+p[2]],[0,0,0]).map(v=>v/pts.length);
  if(ctr&&(n[0]*(cen[0]-ctr[0])+n[1]*(cen[1]-ctr[1])+n[2]*(cen[2]-ctr[2]))<0){pts=pts.slice().reverse();n=n.map(v=>-v)}
  F.push({p:pts,n,cen,c:col,o,d:DL,sm:SM})};
 const box=(o,x,y,z,w,h,d,col,top)=>{const X=[x-w/2,x+w/2],Y=[y,y+h],Z=[z-d/2,z+d/2],ct=[x,y+h/2,z],v=(i,j,k)=>[X[i],Y[j],Z[k]];
  [[v(0,0,0),v(1,0,0),v(1,1,0),v(0,1,0)],[v(0,0,1),v(0,1,1),v(1,1,1),v(1,0,1)],[v(0,0,0),v(0,1,0),v(0,1,1),v(0,0,1)],[v(1,0,0),v(1,0,1),v(1,1,1),v(1,1,0)],[v(0,1,0),v(1,1,0),v(1,1,1),v(0,1,1)],[v(0,0,0),v(0,0,1),v(1,0,1),v(1,0,0)]]
   .forEach((q,i)=>{if(i===5&&y<=0.01)return;add(q,i===4&&top?top:col,ct,o)})};
 const frus=(o,x,z,y,h,r0,r1,col,cap=true,seg)=>{const S=seg||(r0>4||r1>4?28:r0>1.5?20:12),ct=[x,y+h/2,z],ring=(yy,r)=>Array.from({length:S},(_,i)=>{const t=i/S*Math.PI*2;return[x+Math.cos(t)*r,yy,z+Math.sin(t)*r]});
  const A=ring(y,r0),B=ring(y+h,r1);SM=1;for(let i=0;i<S;i++){const j=(i+1)%S;add([A[i],A[j],B[j],B[i]],col,ct,o)}SM=0;
  if(cap){if(r1>0.05)add(B.slice(),col,ct,o);if(y>0.01)add(A.slice(),col,ct,o)}};
 const cyl=(o,x,z,y,h,r,col,seg)=>frus(o,x,z,y,h,r,r,col,true,seg);
 const hcyl=(o,x,y,z,len,r,col,ax='x',seg)=>{const n=seg||(r>1.5?18:10),ct=[x,y,z],pt=(s,t)=>{const a=t/n*Math.PI*2,c=Math.cos(a)*r,sn=Math.sin(a)*r;return ax==='x'?[x+s,y+c,z+sn]:[x+sn,y+c,z+s]};
  SM=1;for(let i=0;i<n;i++){const j=(i+1)%n;add([pt(-len/2,i),pt(len/2,i),pt(len/2,j),pt(-len/2,j)],col,ct,o)}SM=0;
  add(Array.from({length:n},(_,i)=>pt(-len/2,i)),col,ct,o);add(Array.from({length:n},(_,i)=>pt(len/2,i)),col,ct,o)};
 const det=f=>{DL=1;f();DL=0};
 /* elemen detail khas BIM */
 const platform=(o,x,z,y,r)=>det(()=>{frus(o,x,z,y,.3,r+1.3,r+1.3,'#8d97a2',true,16);frus(o,x,z,y+1,.14,r+1.3,r+1.3,C.rail,false,16)});
 const ladder=(o,x,z,y0,y1,r,ang=0)=>det(()=>{const lx=x+Math.cos(ang)*(r+.5),lz=z+Math.sin(ang)*(r+.5);box(o,lx,y0,lz,.7,y1-y0,.7,C.rail)});
 const nozzle=(o,x,y,z,r,len,ax)=>det(()=>hcyl(o,x,y,z,len,r,C.steel,ax,8));
 const column=(o,x,z,h,r,col)=>{frus(o,x,z,0,1.2,r*1.25,r,C.conc,false);cyl(o,x,z,1.2,h-1.2,r,col);frus(o,x,z,h,r*.5,r,r*.35,col);
  for(let y=8;y<h-2;y+=8)platform(o,x,z,y,r);ladder(o,x,z,1.2,h,r,-Math.PI/2);nozzle(o,x+r+.6,h*.7,z,.45,1.4,'x');nozzle(o,x,h*.35,z-r-.6,.5,1.4,'z')};
 const vessel=(o,x,z,y,h,r,col)=>{cyl(o,x,z,y,h,r,col);frus(o,x,z,y+h,r*.55,r,r*.45,col);if(y<0.1)frus(o,x,z,0,.6,r*1.15,r*1.15,C.conc)};
 const legs=(o,x,z,w,d,h,col)=>{[[-1,-1],[1,-1],[1,1],[-1,1]].forEach(([a,b])=>box(o,x+a*w/2,0,z+b*d/2,.5,h,.5,col))};
 const frame=(o,x,z,w,d,h,lv,col)=>{legs(o,x,z,w,d,h,col);for(let i=1;i<=lv;i++){const y=h*i/lv;box(o,x,y-.3,z-d/2,w,.3,.3,col);box(o,x,y-.3,z+d/2,w,.3,.3,col);box(o,x-w/2,y-.3,z,.3,.3,d,col);box(o,x+w/2,y-.3,z,.3,.3,d,col)}};
 const windows=(o,x,y,z,w,h,d,rows)=>det(()=>{for(let r=0;r<rows;r++){const yy=y+1.2+r*(h-1.6)/rows;box(o,x,yy,z-d/2-.06,w*.86,.9,.12,C.glass);box(o,x,yy,z+d/2+.06,w*.86,.9,.12,C.glass)}});
 const tree=(o,x,z,s=1)=>{cyl(o,x,z,0,1.6*s,.3*s,'#6b4f35',6);frus(o,x,z,1.4*s,4.2*s,2.2*s,0,'#3f7d3a',false,8);frus(o,x,z,3*s,3.2*s,1.6*s,0,'#4c9145',false,8)};
 /* ---------- objek ---------- */
 const P=window.BIM_PFD||[];
 const obj=(id,tag,nama,zona,tahap,kat,fungsi,build,at,fit)=>{const o={id,tag,nama,zona,tahap,kat,fungsi,at,fit:fit||22};OBJ.push(o);const s=F.length;build(o);o.f=[s,F.length];return o};
 obj('rcv','U-010','Stasiun penerimaan gas','Z-1',0,'Proses','Menerima gas bumi South Andaman (±90 BBTUD), metering fiskal, filter-separator, kontrol tekanan.',o=>{box(o,-6,0,0,12,.5,10,C.conc);hcyl(o,-6,2.2,-2.5,8,1.2,C.vessel);legs(o,-6,-2.5,6,1.6,1.2,C.rack);box(o,-9,.5,2.5,3,2.4,2.4,C.blue,'#28598a');box(o,-4,.5,2.5,4,2.8,3,C.bldg,C.roof);det(()=>{hcyl(o,-6,1.2,4.6,10,.35,C.pipeG);for(let i=0;i<4;i++)cyl(o,-9.5+i*2,4.6,.5,1.6,.3,'#c0392b',8)})},[-6,6,0],18);
 obj('des','U-020','Desulfurisasi (ZnO guard bed)','Z-1',1,'Proses','Hydrogenation reactor dan ZnO guard bed menurunkan sulfur agar katalis reformer dan sintesis tidak teracuni.',o=>{vessel(o,8,-3,0,11,2,C.vessel);vessel(o,8,3,0,11,2,C.vessel);platform(o,8,-3,8,2);platform(o,8,3,8,2);det(()=>{hcyl(o,8,12.5,0,1,.4,C.steel,'z',8);box(o,8,12.2,0,.4,.6,6,C.steel)})},[8,14,0],20);
 obj('smr','U-030','SMR · reformer primer','Z-2',2,'Proses','Tubular fired reformer: gas + steam pada tabung berkatalis di dalam tungku. Purge gas dan light ends dipakai sebagai bahan bakar.',o=>{
  box(o,24,0,0,14,15,12,C.furn,'#9e5426');box(o,35,0,0,8,22,9,'#b8602b','#7a4220');box(o,30,15,0,4,2.2,7,C.refr);cyl(o,38,0,22,24,1.5,C.stack);frus(o,38,0,46,1,1.5,1.8,C.dark,false);
  det(()=>{for(let i=0;i<5;i++){box(o,19.5+i*2.2,2,-6.15,1.2,1.2,.4,'#3b3f45');box(o,19.5+i*2.2,2,6.15,1.2,1.2,.4,'#3b3f45')}for(let y=4;y<15;y+=5){box(o,24,y,-6.2,14,.25,.6,C.rail);box(o,24,y,6.2,14,.25,.6,C.rail)}for(let i=0;i<6;i++)cyl(o,19+i*2,0,15,2.2,.25,'#c9ced4',6)})},[25,23,0],34);
 obj('atr','U-031','ATR · reformer sekunder','Z-2',2,'Proses','Reaktor autothermal dengan oksigen dari ASU; menyelesaikan konversi metana dan mengatur rasio syngas.',o=>{vessel(o,46,0,0,20,3,'#d9dde2');platform(o,46,0,10,3);platform(o,46,0,18,3);ladder(o,46,0,0,20,3,Math.PI/2);nozzle(o,46,21,0,.5,3,'x')},[46,25,0],22);
 obj('whb','U-032','Waste heat boiler','Z-2',2,'Proses','Pemulihan panas syngas menjadi HP steam untuk penggerak dan kebutuhan proses.',o=>{frame(o,55,0,12,4,3.2,1,C.rack);hcyl(o,55,5.6,0,14,2.4,C.vessel);hcyl(o,55,10,0,8,1.2,C.vessel);legs(o,55,0,4,.1,8.8,C.rack);det(()=>{cyl(o,52,0,7.8,1.2,.5,C.steel,8);cyl(o,58,0,7.8,1.2,.5,C.steel,8)})},[55,12,0],20);
 obj('cmp','K-401','Kompresor syngas','Z-3',4,'Rotating','Menaikkan tekanan syngas ke tekanan loop sintesis; intercooler dan knockout drum.',o=>{box(o,68,0,-1,16,1.2,9,C.conc);hcyl(o,65.5,3.4,-1,6,2.1,C.blue);hcyl(o,71.5,3,-1,4.5,1.6,'#3d82c4');box(o,74.5,1.2,-1,2.4,2.6,2.6,'#2a2f35');
  frame(o,68,-1,18,11,11,1,C.rack);box(o,68,11,-1,18.6,.4,11.6,'#8c99a6','#7d8a97');det(()=>{vessel(o,62,4,0,5,1,C.vessel);box(o,68,1.2,3,14,.2,.2,C.rail)})},[68,13,-1],24);
 obj('rx','R-501','Reaktor sintesis metanol','Z-3',5,'Proses','Reaktor katalitik Cu/ZnO dengan recycle loop; reaksi eksotermis, kontrol temperatur dan tekanan.',o=>{column(o,80,0,26,3.6,C.vessel);det(()=>{hcyl(o,80,4,4.4,3,1,C.steel,'z')})},[80,28,0],26);
 obj('cool','E-502','Pendingin (air cooler)','Z-3',5,'Proses','Mengembunkan metanol mentah dari gas keluaran reaktor sebelum separator.',o=>{frame(o,80,-12,14,7,7,2,C.rack);box(o,80,7,-12,14,1.4,7,'#9fb3c6','#6b859e');[-4.5,0,4.5].forEach(d=>{frus(o,80+d,-12,8.4,.8,1.7,1.7,'#3e5065',false,14);det(()=>cyl(o,80+d,-12,8.6,.15,1.5,'#22303e',14))})},[80,11,-12],20);
 obj('sep','V-503','Separator','Z-3',5,'Proses','Memisahkan metanol mentah (cair) dari gas; gas kembali sebagai recycle syngas, sebagian dibuang sebagai purge.',o=>{vessel(o,90,0,0,10,2,C.vessel);platform(o,90,0,7,2);ladder(o,90,0,0,10,2,0)},[90,14,0],16);
 obj('top','T-601','Kolom topping','Z-4',6,'Proses','Membuang light ends dan gas terlarut; light ends dikirim ke bahan bakar reformer.',o=>{column(o,101,0,36,2.4,C.ins);hcyl(o,101,2.5,4.8,5,1.3,C.vessel,'z');det(()=>{box(o,104.2,0,0,1.6,34,.3,C.rack);hcyl(o,104.5,30,0,.6,.6,C.pipeW,'x',8)})},[101,38,0],28);
 obj('ref','T-602','Kolom refining','Z-4',6,'Proses','Distilasi akhir menghasilkan metanol grade AA (IMPCA); air proses ke pengolahan limbah.',o=>{column(o,112,0,46,3.2,C.ins);hcyl(o,112,3,5.8,6,1.5,C.vessel,'z');frame(o,112,-7,6,4,16,3,C.rack);hcyl(o,112,17,-7,5,1.2,C.vessel)},[112,47.5,0],32);
 const tankF=[[132,-12],[150,-12],[132,10],[150,10]];
 obj('tank','TK-701','Tank farm metanol','Z-5',7,'Penyimpanan','Tangki produk grade AA (IMPCA) di dalam bund; pompa, metering, dan vapor management.',o=>{box(o,141,0,-23.5,42,1.4,.6,C.conc);box(o,141,0,21.5,42,1.4,.6,C.conc);box(o,120.3,0,-1,.6,1.4,45,C.conc);box(o,161.7,0,-1,.6,1.4,45,C.conc);
  tankF.forEach(([x,z])=>{frus(o,x,z,0,.5,7.4,7.4,C.conc,false);cyl(o,x,z,.5,12,7,C.tank);frus(o,x,z,12.5,1.6,7,2.5,'#cfd6de');det(()=>{for(let k=0;k<6;k++){const a=-Math.PI/2+k*.26;box(o,x+Math.cos(a)*7.6,k*2.1,z+Math.sin(a)*7.6,1.1,.25,1.1,C.rail)}hcyl(o,x,1.2,z+7.7,2,.35,C.steel,'z',8)})});
  det(()=>{box(o,141,0,-1,6,1.6,3,C.blue,'#28598a');hcyl(o,141,1,-5,30,.35,C.pipeG,'x',8)})},[141,16,-1],40);
 obj('jetty','J-801','Dermaga & lengan muat','Z-6',7,'Ekspor','Pengapalan melalui Pelabuhan Krueng Geukueh; loading arm, ESD, ship-shore interface.',o=>{box(o,188,0,-2,44,1.8,5,C.conc,'#b8bec5');for(let x=168;x<=208;x+=8){cyl(o,x,-4,-2,2,.5,C.dark,8);cyl(o,x,0,-2,2,.5,C.dark,8)}box(o,204,1.8,-5.5,4,1,4,C.conc);box(o,204,2.8,-5.5,1.2,8,1.2,C.yel);box(o,204,10.4,-8,1,1,6,C.yel);box(o,204,7,-10.5,.8,4,.8,C.yel);det(()=>{box(o,196,1.8,-.3,24,1.1,.2,C.rail);hcyl(o,186,2.6,1,40,.35,C.pipeG,'x',8)})},[196,11,-2],30);
 obj('ship','—','Kapal tanker metanol','Z-6',7,'Ekspor','Kapal pengangkut produk ke pasar domestik (FAME/biodiesel) atau ekspor. Ilustrasi.',o=>{box(o,200,-1.2,-17,54,2.6,12,C.hull);box(o,200,1.4,-17,54,2.6,12,'#22344d','#4a6380');
  box(o,180,4,-17,9,8,10,'#eef1f4','#9aa7b6');box(o,180,12,-17,6,2.4,8,'#e3e7ec','#9aa7b6');cyl(o,177,-17,12,5,.9,'#30353b',10);det(()=>{box(o,180,6,-22.1,8,.8,.1,C.glass);box(o,180,9,-22.1,8,.8,.1,C.glass);box(o,180,12.8,-21.1,5,.7,.1,C.glass)});
  [190,199,208,217].forEach(x=>box(o,x,4,-17,6,1.1,7,'#5d7898','#4a6380'));det(()=>{box(o,203,4,-11.3,30,.15,.2,'#ffffff')})},[214,9,-19],36);
 obj('asu','U-901','Unit pemisahan udara (ASU)','Z-7',2,'Utilitas','Memisahkan udara untuk oksigen ke ATR. Beban listrik besar; bagian dari CAPEX konfigurasi ATR.',o=>{box(o,42,0,36,10,22,8,'#d4dde6','#9fb0c2');column(o,52,36,24,2,C.ins);box(o,34,0,36,5,7,12,C.bldg,C.roof);hcyl(o,34,9,36,8,2,C.blue,'z');windows(o,34,0,36,5,7,12,1)},[47,32,36],28);
 obj('ctw','U-902','Menara pendingin','Z-7',null,'Utilitas','Air pendingin untuk kondensor dan pendingin proses; kebutuhan air acuan ±600–1.400 m³/jam.',o=>{box(o,74,0,38,26,1.5,12,C.conc);box(o,74,1.5,38,24,8.5,10,C.ct,'#8aa9bf');det(()=>{for(let i=0;i<6;i++)box(o,63+i*4.4,2,32.9,3.6,5.5,.2,'#7e98ac')});[-8,0,8].forEach(d=>frus(o,74+d,38,10,2.6,3.2,3.8,'#5f7e96',false,18))},[74,14,38],30);
 obj('pwr','U-903','Gardu listrik & boiler','Z-7',null,'Utilitas','Interkoneksi listrik dan steam/BFW. Ketersediaan dari kompleks PIM belum boleh diasumsikan sebelum diverifikasi.',o=>{box(o,98,0,38,12,7,9,C.bldg,C.roof);windows(o,98,0,38,12,7,9,1);cyl(o,107,40,0,16,.9,C.stack,10);det(()=>{for(let i=0;i<3;i++){box(o,93+i*5,0,46,2.4,3,2,'#7d8a97');cyl(o,93+i*5,46,3,1.4,.15,'#c9ced4',6)}})},[100,12,38],24);
 obj('wtp','U-904','Pengolahan air & limbah','Z-7',null,'Utilitas','Water treatment, demin untuk BFW, serta pengolahan air proses dari kolom refining.',o=>{frus(o,120,38,0,4,5,5,'#9fb6c4',false);cyl(o,120,38,0,.2,4.8,'#3f7fa8');frus(o,131,38,0,4,5,5,'#9fb6c4',false);cyl(o,131,38,0,.2,4.8,'#4f8f86');box(o,125.5,0,47,10,4,5,C.bldg,C.roof);windows(o,125.5,0,47,10,4,5,1)},[125,9,40],24);
 obj('flr','U-905','Flare','Z-7',null,'Keselamatan','Pembakaran darurat gas buang; jarak aman ditetapkan melalui facility siting dan QRA.',o=>{frus(o,4,44,0,34,1.2,.6,C.flare,true,12);det(()=>{for(let y=6;y<34;y+=6)box(o,4,y,44,3,.2,3,C.rail)});frus(o,4,44,34,1.5,.8,.8,C.dark,false,10);frus(o,4,44,35.5,4.5,1.4,0,'#f37021',false,10)},[4,51,44],30);
 obj('ctl','B-001','Control room & laboratorium','Z-8',null,'Bangunan','Ruang kontrol, laboratorium mutu produk, kantor. Lokasi ditetapkan menurut facility siting.',o=>{box(o,30,0,-34,20,6,10,C.bldg,C.roof);windows(o,30,0,-34,20,6,10,1);box(o,52,0,-34,14,9,9,C.bldg,C.roof);windows(o,52,0,-34,14,9,9,2);box(o,70,0,-34,12,5,9,'#e6e9ee',C.roof);windows(o,70,0,-34,12,5,9,1);
  det(()=>{for(let i=0;i<7;i++)box(o,22+i*7,0,-42,4.5,1.4,2.4,['#c0392b','#2c3e50','#ecf0f1','#2980b9'][i%4])});[[16,-28],[16,-40],[84,-28],[84,-40],[40,-44],[62,-44]].forEach(([x,z])=>tree(o,x,z))},[48,11,-34],34);
 obj('rack','PR-01','Rak pipa utama','Proses',null,'Struktur','Menyalurkan pipa proses dan utilitas antarunit. Rute ilustratif.',o=>{for(let x=2;x<=118;x+=8){box(o,x,0,8,.45,8.2,.45,C.rack);box(o,x,0,12.5,.45,8.2,.45,C.rack);box(o,x,4,10.25,.4,.4,4.9,C.rack);box(o,x,8,10.25,.4,.4,4.9,C.rack)}
  [[8.8,.5,C.pipeG],[9.7,.4,C.pipeW],[10.6,.6,C.pipeB],[11.6,.35,C.green]].forEach(([z,r,c])=>hcyl(o,60,8.4+r,z,116,r,c,'x',8));det(()=>[[9,.35,C.pipeW],[10.3,.45,C.pipeG],[11.5,.3,C.blue]].forEach(([z,r,c])=>hcyl(o,60,4.4+r,z,116,r,c,'x',8)))},[60,10,10],60);
 /* ---------- jalur aliran (Gambar 6.1) ---------- */
 const L=[
  {k:'gas',n:'Gas bumi',c:'#f59e0b',p:[[-24,1.5,0],[-11,1.5,0],[-11,4,0],[5.5,4,0],[5.5,9,0],[10.5,9,0],[10.5,6,0],[17,6,0]]},
  {k:'syn',n:'Syngas H₂, CO, CO₂',c:'#5cc8ff',p:[[39,8,0],[43,8,0],[49,12,0],[49,6,0],[62,6,0],[62,4,-1],[74,4,-1],[74,6,0],[76.4,6,0]]},
  {k:'o2',n:'Oksigen dari ASU',c:'#7ee0e6',p:[[47,16,32],[47,16,10],[46,16,10],[46,21,3.2]]},
  {k:'mtc',n:'Metanol mentah',c:'#8bd66a',p:[[80,2,-3.6],[80,7.5,-9],[86,4,-6],[88,4,-2],[90,3,-2]]},
  {k:'rec',n:'Recycle syngas',c:'#5cc8ff',d:true,p:[[90,12,0],[90,16,4],[72,16,4],[72,7,0]]},
  {k:'mtp',n:'Metanol ke tangki & kapal',c:'#3dbe8b',p:[[92,3,0],[98.6,3,0],[103.5,2,0],[109,2,0],[115.2,6,0],[124,6,0],[124,2,-12],[125,2,-12],[157,2,-5],[166,2,-2],[204,2,-2],[204,10,-8],[204,10,-12]]},
  {k:'prg',n:'Purge gas & light ends → bahan bakar reformer',c:'#f87171',p:[[101,37,0],[101,40,14],[24,40,14],[24,15,6]]},
  {k:'co2',n:'Opsi: CO₂ dari amonia PIM',c:'#6f9cff',d:true,opsi:true,p:[[64,1,-24],[64,9,-24],[64,9,6],[66,6,0]]}];
 /* ---------- bayangan: kulit cembung per kelompok bidang diproyeksikan ke tanah searah cahaya ---------- */
 const LD=(()=>{const v=[-.42,.78,-.46],m=Math.hypot(...v);return v.map(x=>x/m)})();
 const hull=pts=>{pts=pts.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const p of pts){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],p)<=0)lo.pop();lo.push(p)}for(let i=pts.length-1;i>=0;i--){const p=pts[i];while(up.length>1&&cr(up[up.length-2],up[up.length-1],p)<=0)up.pop();up.push(p)}up.pop();lo.pop();return lo.concat(up)};
 const SH=[];
 OBJ.forEach(o=>{if(o.id==='ship')return;const groups=new Map();for(let i=o.f[0];i<o.f[1];i++){const f=F[i];if(f.d)continue;const key=Math.round(f.cen[0]/6)+':'+Math.round(f.cen[2]/6);if(!groups.has(key))groups.set(key,[]);const g=groups.get(key);for(const p of f.p){const t=Math.max(0,p[1])/LD[1];g.push([p[0]-LD[0]*t,p[2]-LD[2]*t]);g.push([p[0],p[2]])}}
  for(const g of groups.values())if(g.length>2)SH.push({o,h:hull(g)})});
 /* ---------- kanvas & kamera ---------- */
 host.innerHTML=`<div class="bim"><div class="bim-vp"><canvas id="bimg" aria-hidden="true"></canvas><canvas id="bimc" aria-label="Model 3D konseptual pabrik metanol. Seret untuk memutar, cubit atau gulir untuk zoom, ketuk peralatan untuk melihat datanya, ketuk dua kali untuk mendekat." role="img"></canvas>
  <div class="bim-tb" role="toolbar" aria-label="Kontrol model">
   <div class="bim-g">${[['iso','Isometrik'],['atas','Plot plan'],['proses','Unit proses'],['dermaga','Dermaga']].map(([k,t],i)=>`<button data-cam="${k}"${i?'':' class="on"'}>${t}</button>`).join('')}</div>
   <div class="bim-g">${[['lab','Label',1],['flow','Aliran',1],['zona','Zona',0],['util','Utilitas',1],['rot','Putar otomatis',0]].map(([k,t,v])=>`<button data-tg="${k}" aria-pressed="${!!v}"${v?' class="on"':''}>${t}</button>`).join('')}</div>
   <div class="bim-g bim-wk" hidden>${[['siang','Siang'],['senja','Senja'],['malam','Malam']].map(([k,t],i)=>`<button data-wk="${k}"${i?'':' class="on"'}>${t}</button>`).join('')}</div></div>
  <div class="bim-zm" role="group" aria-label="Zoom"><button data-zm="in" aria-label="Perbesar">+</button><button data-zm="out" aria-label="Perkecil">−</button><button data-zm="fit" aria-label="Tampilkan seluruh pabrik" title="Seluruh pabrik"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 7V3h4M13 3h4v4M17 13v4h-4M7 17H3v-4" fill="none" stroke="currentColor" stroke-width="2"/></svg></button></div>
  <div class="bim-hint">Seret: putar · Shift/dua jari: geser · Gulir/cubit: zoom ke kursor · Ketuk dua kali: dekati peralatan</div>
  <div class="bim-tag"><span id="bimSc"></span>KONSEPTUAL · TANPA SKALA</div></div>
  <aside class="bim-pn" id="bimPn" aria-live="polite"></aside></div>
  <div class="bim-lg">${L.map(l=>`<span><i style="background:${l.c};${l.d?'background:repeating-linear-gradient(90deg,'+l.c+' 0 5px,transparent 5px 8px)':''}"></i>${l.n}</span>`).join('')}</div>`;
 const cv=host.querySelector('#bimc'),ctx=cv.getContext('2d'),pn=host.querySelector('#bimPn'),scEl=host.querySelector('#bimSc');
 const T={lab:1,flow:1,zona:0,util:1,rot:0};
 const PRE={iso:{t:[88,9,2],yaw:-2.55,pit:0.36,r:165},atas:{t:[95,0,4],yaw:0,pit:1.5,r:250},proses:{t:[62,10,0],yaw:-2.75,pit:0.38,r:110},dermaga:{t:[178,4,-6],yaw:2.25,pit:0.32,r:105}};
 const cam={t:[88,9,2],yaw:-2.55,pit:0.36,r:165};const RMIN=8,RMAX=520;
 const sk=()=>{const w=cv.clientWidth||800,h=cv.clientHeight||500;return Math.max(1,Math.min(1.45,1.1*h/w))};
 let W=0,H=0,dpr=1,G3=null,wkt='siang',sel=null,hov=null,dirty=true,tm=0,proj=[],B=null,FL=1;
 const rgb=h=>{h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255]};
 const RC={};const SKY=[183,205,224];
 const shade=(h,k,f)=>{const c=RC[h]||(RC[h]=rgb(h));return`rgb(${Math.min(255,c[0]*k*(1-f)+SKY[0]*f)|0},${Math.min(255,c[1]*k*(1-f)+SKY[1]*f)|0},${Math.min(255,c[2]*k*(1-f)+SKY[2]*f)|0})`};
 const isUtil=o=>o&&o.zona==='Z-7';
 function resize(){const r=cv.getBoundingClientRect();dpr=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*dpr|0;cv.height=H*dpr|0;if(G3&&W)G3.ukuran(W,H,window.devicePixelRatio||1);dirty=true}
 function basis(){const cp=Math.cos(cam.pit),e=[cam.t[0]+cam.r*cp*Math.sin(cam.yaw),cam.t[1]+cam.r*Math.sin(cam.pit),cam.t[2]+cam.r*cp*Math.cos(cam.yaw)];
  let f=[cam.t[0]-e[0],cam.t[1]-e[1],cam.t[2]-e[2]];const fm=Math.hypot(...f);f=f.map(v=>v/fm);
  let r=[-f[2],0,f[0]];const rm=Math.hypot(...r)||1;r=r.map(v=>v/rm);const u=[r[1]*f[2]-r[2]*f[1],r[2]*f[0]-r[0]*f[2],r[0]*f[1]-r[1]*f[0]];return{e,f,r,u}}
 const NEAR=.6;
 const tr=p=>{const d0=p[0]-B.e[0],d1=p[1]-B.e[1],d2=p[2]-B.e[2];return[d0*B.r[0]+d1*B.r[1]+d2*B.r[2],d0*B.u[0]+d1*B.u[1]+d2*B.u[2],d0*B.f[0]+d1*B.f[1]+d2*B.f[2]]};
 const pj=c=>[W/2+c[0]*FL/c[2],H/2-c[1]*FL/c[2]];
 const clip=cs=>{if(cs.every(c=>c[2]>=NEAR))return cs;const o=[];for(let i=0;i<cs.length;i++){const a=cs[i],b=cs[(i+1)%cs.length],ai=a[2]>=NEAR,bi=b[2]>=NEAR;if(ai)o.push(a);if(ai!==bi){const t=(NEAR-a[2])/(b[2]-a[2]);o.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,NEAR])}}return o.length>2?o:null};
 const poly=s=>{ctx.beginPath();for(let i=0;i<s.length;i++)i?ctx.lineTo(s[i][0],s[i][1]):ctx.moveTo(s[i][0],s[i][1]);ctx.closePath()};
 const ground=(pts,fill)=>{const cs=clip(pts.map(tr));if(!cs)return;poly(cs.map(pj));ctx.fillStyle=fill;ctx.fill()};
 const rect=(x0,z0,x1,z1,y=0)=>[[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]];
 const ROADS=[[-30,15,166,20],[-30,-24,166,-19],[-30,24,145,28],[14,-46,18,28],[116,-46,120,28],[160,-26,165,24]];
 const PADS=[[-16,-10,16,10],[18,-10,61,10],[62,-20,95,6],[96,-10,119,9],[120,-24,162,22],[-2,30,138,52],[18,-42,80,-26],[0,7,120,14]];
 function draw(){
  B=basis();FL=H/(2*Math.tan(0.42));
  ctx.setTransform(dpr,0,0,dpr,0,0);
  if(G3){ctx.clearRect(0,0,W,H);G3.render(B,cam,{...T,sel:sel&&sel.id,hov:hov&&hov.id});label();return}
  // langit
  const fy=B.f[1],hz=H/2+(fy/Math.sqrt(Math.max(1e-6,1-fy*fy)))*FL;const g=ctx.createLinearGradient(0,Math.min(hz-H*.9,0),0,Math.max(hz,1));g.addColorStop(0,'#3d6c9c');g.addColorStop(.7,'#9cbddb');g.addColorStop(1,'#d3dee7');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // tanah: rumput, laut, pantai, beton, jalan
  const tile=(x0,z0,x1,z1,y,c,st=40)=>{for(let x=x0;x<x1;x+=st)for(let z=z0;z<z1;z+=st)ground(rect(x,z,Math.min(x+st,x1),Math.min(z+st,z1),y),c)};
  tile(-200,-200,166,200,0,'#6f8f57');tile(172,-200,420,200,-.8,'#2e6f99');tile(166,-200,172,200,-.3,'#c8c0a4',20);
  for(const [x0,z0,x1,z1] of PADS){if(!T.util&&z0>=28)continue;tile(x0,z0,x1,z1,.03,'#b5b9bd',20)}
  for(const [x0,z0,x1,z1] of ROADS)tile(x0,z0,x1,z1,.05,'#565c63',20);
  if(cam.r<90)for(const [x0,z0,x1,z1] of ROADS){if(x1-x0>z1-z0){const zc=(z0+z1)/2;for(let x=x0;x<x1;x+=6)ground(rect(x,zc-.12,x+3,zc+.12,.07),'#e9e3c8')}else{const xc=(x0+x1)/2;for(let z=z0;z<z1;z+=6)ground(rect(xc-.12,z,xc+.12,z+3,.07),'#e9e3c8')}}
  // bayangan
  ctx.fillStyle='rgba(20,30,25,.28)';for(const s of SH){if(!T.util&&isUtil(s.o))continue;const cs=clip(s.h.map(([x,z])=>tr([x,.08,z])));if(!cs)continue;poly(cs.map(pj));ctx.fill()}
  if(T.zona){const Z=[['Z-1',-16,-10,16,10],['Z-2',18,-10,61,10],['Z-3',62,-20,95,6],['Z-4',96,-10,119,9],['Z-5',120,-24,162,22],['Z-6',166,-24,215,6],['Z-7',-2,30,138,52],['Z-8',18,-42,80,-26]];
   for(const [k,x0,z0,x1,z1] of Z){if(k==='Z-7'&&!T.util)continue;const cs=clip(rect(x0,z0,x1,z1,.12).map(tr));if(!cs)continue;const c=rgb(ZC[k]);poly(cs.map(pj));ctx.fillStyle=`rgba(${c},.16)`;ctx.fill();ctx.setLineDash([7,5]);ctx.strokeStyle=ZC[k];ctx.lineWidth=1.4;ctx.stroke();ctx.setLineDash([])}}
  // bidang dan pipa, terurut kedalaman
  const it=[],near=cam.r<150,far=Math.max(260,cam.r*2.2);
  for(const f of F){if(!T.util&&isUtil(f.o))continue;const v0=B.e[0]-f.cen[0],v1=B.e[1]-f.cen[1],v2=B.e[2]-f.cen[2];
   if(v0*f.n[0]+v1*f.n[1]+v2*f.n[2]<=0)continue;if(f.d&&(!near||v0*v0+v1*v1+v2*v2>140*140))continue;
   const cs=clip(f.p.map(tr));if(!cs)continue;let z=0;for(const c of cs)z+=c[2];it.push({t:0,f,s:cs.map(pj),z:z/cs.length})}
  if(T.flow)for(const l of L){if(l.k==='o2'&&!T.util)continue;for(let i=0;i<l.p.length-1;i++){let a=tr(l.p[i]),b=tr(l.p[i+1]);if(a[2]<NEAR&&b[2]<NEAR)continue;if(a[2]<NEAR||b[2]<NEAR){const t=(NEAR-a[2])/(b[2]-a[2]),m=[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,NEAR];if(a[2]<NEAR)a=m;else b=m}
   const zm=(a[2]+b[2])/2;it.push({t:1,l,a:pj(a),b:pj(b),z:zm-1.5,w:Math.min(14,Math.max(1.3,FL*.75/zm))})}}
  it.sort((a,b)=>b.z-a.z);proj=[];ctx.lineJoin='round';
  const edge=cam.r<120?'rgba(20,30,40,.28)':'rgba(20,30,40,.16)';
  for(const q of it){
   if(q.t===0){const f=q.f,n=f.n,dl=Math.max(0,n[0]*LD[0]+n[1]*LD[1]+n[2]*LD[2]),sky=.5+.5*n[1],k=.34+.62*dl+.16*sky,hl=f.o===sel,hv=f.o===hov&&!hl,fog=Math.min(.55,Math.max(0,(q.z-far*.35)/(far*1.6)));
    poly(q.s);const fc=shade(f.c,Math.min(1.18,k*(hl?1.06:1)),fog);ctx.fillStyle=fc;ctx.fill();
    if(f.sm){ctx.strokeStyle=fc;ctx.lineWidth=.8;ctx.stroke()}else{ctx.strokeStyle=hv?'rgba(255,255,255,.7)':edge;ctx.lineWidth=.55;ctx.stroke()}
    if(hl){ctx.fillStyle='rgba(255,200,40,.28)';ctx.fill()}else if(hv){ctx.fillStyle='rgba(255,255,255,.1)';ctx.fill()}proj.push(q)}
   else{const l=q.l;ctx.strokeStyle=l.c;ctx.lineWidth=q.w;ctx.setLineDash(l.d?[q.w*2.2,q.w*1.6]:[q.w*3,q.w*1.2]);ctx.lineDashOffset=-tm*q.w*.06;ctx.globalAlpha=l.opsi?.85:.95;
    ctx.beginPath();ctx.moveTo(q.a[0],q.a[1]);ctx.lineTo(q.b[0],q.b[1]);ctx.stroke();ctx.setLineDash([]);ctx.globalAlpha=1}}
  // nyala flare
  if(T.util){const c=tr([4,41.5,44]);if(c[2]>NEAR){const s=pj(c),r=Math.max(4,FL*3.2/c[2]),gr=ctx.createRadialGradient(s[0],s[1],0,s[0],s[1],r*2.4);gr.addColorStop(0,'rgba(255,210,120,.9)');gr.addColorStop(.4,'rgba(255,140,40,.45)');gr.addColorStop(1,'rgba(255,120,30,0)');ctx.fillStyle=gr;ctx.beginPath();ctx.arc(s[0],s[1],r*2.4,0,7);ctx.fill()}}
  label();
 }
 function label(){
  if(T.lab){ctx.font='600 11.5px system-ui,-apple-system,Segoe UI,sans-serif';ctx.textBaseline='middle';ctx.textAlign='center';
   const used=[];for(const o of OBJ){if(!o.at||(!T.util&&isUtil(o))||o.id==='rack')continue;const c=tr(o.at);if(c[2]<4)continue;const s=pj(c),t=o.nama.split(' · ')[0].split(' (')[0],w=ctx.measureText(t).width+14;
    const bx=[s[0]-w/2,s[1]-24,w,19];if(bx[0]<2||bx[0]+w>W-2||bx[1]<(W<600?98:54)||bx[1]>H-22)continue;if(o!==sel&&used.some(u=>!(bx[0]+bx[2]<u[0]||u[0]+u[2]<bx[0]||bx[1]+bx[3]<u[1]||u[1]+u[3]<bx[1])))continue;used.push(bx);
    ctx.strokeStyle='rgba(255,255,255,.8)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(s[0],s[1]-5);ctx.lineTo(s[0],s[1]);ctx.stroke();
    ctx.fillStyle=o===sel?'#ffcf33':'rgba(10,24,48,.88)';ctx.beginPath();ctx.roundRect?ctx.roundRect(bx[0],bx[1],bx[2],bx[3],9):ctx.rect(...bx);ctx.fill();
    ctx.strokeStyle=ZC[o.zona]||'#8fa3c2';ctx.stroke();ctx.fillStyle=o===sel?'#1b1300':'#fff';ctx.fillText(t,s[0],s[1]-14)}}
  scEl.textContent=`Zoom ${Math.round(PRE.iso.r/cam.r*100)}% · `;
 }
 function loop(){if(!vis){raf=0;return}if(T.rot){cam.yaw+=.0022;dirty=true}if(T.flow||G3&&!diam){tm++;dirty=true}if(dirty){draw();dirty=false}raf=requestAnimationFrame(loop)}
 /* ---------- panel properti ---------- */
 const ZN=(window.BIM_ZONA||[]).reduce((m,z)=>(m[z[0]]=z,m),{});
 function panel(o){
  if(!o){pn.innerHTML=`<p class="bim-k">Panel properti</p><h4>Pilih peralatan</h4><p>Ketuk objek pada model untuk melihat tag, zona, tahap proses, peralatan utama, dan isu desainnya. Ketuk dua kali untuk mendekat; pilih Siang, Senja, atau Malam untuk mengganti suasana.</p>
   <div class="bim-z">${Object.keys(ZC).map(k=>`<button data-z="${k}"><i style="background:${ZC[k]}"></i>${k} · ${(ZN[k]||[])[1]||''}</button>`).join('')}</div>
   <p class="bim-note">Model ini konseptual: tata letak mengikuti urutan Gambar 6.1 dan zona Tabel 6.19. Ukuran, bentuk, jumlah unit, jarak, dan lingkungan sekitar adalah ilustrasi, bukan hasil desain. ${sb('Tabel 6.19',77)}</p>`;return}
  const t=o.tahap!=null?P[o.tahap]:null,z=ZN[o.zona];
  pn.innerHTML=`<p class="bim-k" style="color:${ZC[o.zona]||'#cbe9ff'}">${o.zona}${z?' · '+z[1]:''} · ${o.kat}</p><h4>${o.nama}</h4>
   <dl><dt>Tag</dt><dd>${o.tag}</dd><dt>Fungsi</dt><dd>${o.fungsi}</dd>${t?`<dt>Tahap proses</dt><dd>${t[0]}</dd><dt>Peralatan utama</dt><dd>${t[1]}</dd><dt>Isu desain</dt><dd>${t[2]}</dd>`:''}${z?`<dt>Prinsip penempatan zona</dt><dd>${z[3]}</dd>`:''}
   <dt>Dimensi & kapasitas</dt><dd class="bim-pend">Belum ditetapkan; menunggu PFD/H&amp;MB licensor dan FEED</dd></dl>
   <p class="bim-src">${t?sb('Tabel 6.2',65)+' ':''}${sb('Gambar 6.1',67)} ${sb('Tabel 6.19',77)}</p><div class="bim-act"><button class="bim-x" data-focus="${o.id}">Dekati peralatan</button><button class="bim-x" data-clr>← Semua peralatan</button></div>`}
 panel(null);
 /* ---------- interaksi ---------- */
 const pick=(x,y)=>{if(G3)return G3.bidik(x,y,T.util);for(let i=proj.length-1;i>=0;i--){const s=proj[i].s;let c=false;for(let a=0,b=s.length-1;a<s.length;b=a++){if((s[a][1]>y)!==(s[b][1]>y)&&x<(s[b][0]-s[a][0])*(y-s[a][1])/(s[b][1]-s[a][1])+s[a][0])c=!c}if(c)return proj[i].f.o}return null};
 const groundAt=(x,y)=>{if(!B)return null;const dx=(x-W/2)/FL,dy=-(y-H/2)/FL;const d=[B.f[0]+B.r[0]*dx+B.u[0]*dy,B.f[1]+B.r[1]*dx+B.u[1]*dy,B.f[2]+B.r[2]*dx+B.u[2]*dy];if(d[1]>-1e-3)return null;const t=-B.e[1]/d[1];if(t>RMAX*3)return null;return[B.e[0]+d[0]*t,0,B.e[2]+d[2]*t]};
 const zoomAt=(fac,x,y)=>{const nr=Math.min(RMAX,Math.max(RMIN,cam.r*fac)),k=1-nr/cam.r;const g=x!=null?groundAt(x,y):null;if(g){cam.t=[cam.t[0]+(g[0]-cam.t[0])*k,cam.t[1]*(1-k*.6),cam.t[2]+(g[2]-cam.t[2])*k]}cam.r=nr;dirty=true;kick()};
 const ptr=new Map();let tHov=0,drag=0,lp=null,pinch=0,lastTap=0;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.offsetX,e.offsetY]);drag=0;lp=[e.offsetX,e.offsetY];if(ptr.size===2){const [a,b]=[...ptr.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}stopAnim()});
 cv.addEventListener('pointermove',e=>{if(!ptr.size){const kini=performance.now();if(G3&&kini-tHov<45)return;tHov=kini;const o=pick(e.offsetX,e.offsetY);if(o!==hov){hov=o;cv.style.cursor=o?'pointer':'grab';dirty=true;kick()}return}
  const prev=ptr.get(e.pointerId);if(!prev)return;ptr.set(e.pointerId,[e.offsetX,e.offsetY]);const dx=e.offsetX-prev[0],dy=e.offsetY-prev[1];
  if(Math.abs(e.offsetX-lp[0])+Math.abs(e.offsetY-lp[1])>4)drag=1;
  if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&d)zoomAt(pinch/d,(a[0]+b[0])/2,(a[1]+b[1])/2);pinch=d;pan(dx/2,dy/2)}
  else if(e.shiftKey||e.buttons===2)pan(dx,dy);
  else{cam.yaw-=dx*.008;cam.pit=Math.min(1.52,Math.max(.06,cam.pit+dy*.006))}dirty=true;kick()});
 const focus=o=>{if(!o)return;sel=o;panel(o);flyTo({t:[o.at[0],Math.min(o.at[1]*.45,14),o.at[2]],yaw:cam.yaw,pit:Math.max(.25,Math.min(.6,cam.pit)),r:o.fit*1.6})};
 const up=e=>{if(ptr.size===1&&!drag){const o=pick(e.offsetX,e.offsetY),now=performance.now();if(o&&now-lastTap<320&&o===sel){focus(o)}else{sel=o&&o.id!=='rack'?o:(o||null);panel(sel)}lastTap=now;dirty=true;kick()}ptr.delete(e.pointerId);if(ptr.size<2)pinch=0};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);pinch=0});
 cv.addEventListener('contextmenu',e=>e.preventDefault());
 cv.addEventListener('wheel',e=>{e.preventDefault();stopAnim();zoomAt(Math.exp(e.deltaY*(e.ctrlKey?.01:.0015)),e.offsetX,e.offsetY)},{passive:false});
 function pan(dx,dy){if(!B)return;const s=cam.r/650,fx=B.f[0],fz=B.f[2],m=Math.hypot(fx,fz)||1;cam.t=[cam.t[0]-B.r[0]*dx*s+fx/m*dy*s,cam.t[1],cam.t[2]-B.r[2]*dx*s+fz/m*dy*s]}
 cv.tabIndex=0;cv.addEventListener('keydown',e=>{const k=e.key;if(k==='ArrowLeft')cam.yaw+=.08;else if(k==='ArrowRight')cam.yaw-=.08;else if(k==='ArrowUp')cam.pit=Math.min(1.52,cam.pit+.06);else if(k==='ArrowDown')cam.pit=Math.max(.06,cam.pit-.06);else if(k==='+'||k==='=')zoomAt(.85);else if(k==='-')zoomAt(1.18);else if(k==='Enter'&&sel)focus(sel);else return;e.preventDefault();dirty=true;kick()});
 let anim=0;const stopAnim=()=>{if(anim){cancelAnimationFrame(anim);anim=0}};
 const flyTo=b=>{stopAnim();const a={...cam,t:[...cam.t]};let s=0;if(matchMedia('(prefers-reduced-motion: reduce)').matches){Object.assign(cam,{...b,t:[...b.t]});dirty=true;kick();return}
  const st=()=>{s=Math.min(1,s+.045);const e=s<.5?4*s*s*s:1-(-2*s+2)**3/2,M=(x,y)=>x+(y-x)*e;let dy=b.yaw-a.yaw;dy=((dy+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
   cam.t=a.t.map((v,i)=>M(v,b.t[i]));cam.yaw=a.yaw+dy*e;cam.pit=M(a.pit,b.pit);cam.r=Math.exp(M(Math.log(a.r),Math.log(b.r)));dirty=true;kick();anim=s<1?requestAnimationFrame(st):0};st()};
 const goCam=k=>{const b=PRE[k];flyTo({...b,t:[...b.t],r:b.r*sk()})};
 host.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.cam){host.querySelectorAll('[data-cam]').forEach(x=>x.classList.toggle('on',x===b));goCam(b.dataset.cam)}
  else if(b.dataset.zm){const z=b.dataset.zm;if(z==='fit')goCam('iso');else zoomAt(z==='in'?.7:1.42,W/2,H/2)}
  else if(b.dataset.tg){const k=b.dataset.tg;T[k]=T[k]?0:1;b.classList.toggle('on',!!T[k]);b.setAttribute('aria-pressed',!!T[k]);if(k==='util'&&!T.util&&isUtil(sel)){sel=null;panel(null)}dirty=true;kick()}
  else if(b.dataset.wk){wkt=b.dataset.wk;host.querySelectorAll('[data-wk]').forEach(x=>x.classList.toggle('on',x===b));if(G3)G3.waktu(wkt);dirty=true;kick()}
  else if(b.dataset.focus){focus(OBJ.find(o=>o.id===b.dataset.focus))}
  else if(b.dataset.z){const o=OBJ.find(x=>x.zona===b.dataset.z);if(o){if(isUtil(o)&&!T.util){T.util=1;const u=host.querySelector('[data-tg=util]');u.classList.add('on');u.setAttribute('aria-pressed','true')}focus(o)}}
  else if(b.hasAttribute('data-clr')){sel=null;panel(null);dirty=true;kick()}});
 /* ---------- hidup hanya saat terlihat ---------- */
 let vis=false,raf=0;const diam=matchMedia('(prefers-reduced-motion: reduce)').matches;const kick=()=>{if(vis&&!raf)raf=requestAnimationFrame(loop)};
 new ResizeObserver(()=>{resize();kick()}).observe(cv);
 let first=1;new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis){resize();if(first){first=0;cam.r=PRE.iso.r*sk();muat3d()}kick()}}).observe(cv);
 /* mesin WebGL dimuat saat model pertama kali terlihat; bila gagal, gambar kanvas 2D tetap dipakai */
 function muat3d(){const s=document.createElement('script');s.src='lib/pabrik3d.js?v=20261216';s.onload=()=>setTimeout(()=>{try{const c=host.querySelector('#bimg');G3=window.Pabrik3D.buat(c,{OBJ,L,ZC});host.querySelector('.bim-vp').classList.add('gl');host.querySelector('.bim-wk').hidden=false;c.addEventListener('webglcontextlost',()=>{G3=null;host.querySelector('.bim-vp').classList.remove('gl');host.querySelector('.bim-wk').hidden=true;dirty=true;kick()});resize();kick()}catch(e){console.warn('Model WebGL tidak tersedia, memakai tampilan sederhana.',e);G3=null}},30);document.head.appendChild(s)}
 window.bimTest={pick,get g3(){return G3&&G3.info},cam,T,OBJ,draw:()=>{resize();draw()},sel:id=>{sel=OBJ.find(o=>o.id===id)||null;panel(sel);dirty=true;kick()},focus:id=>focus(OBJ.find(o=>o.id===id)),zoom:f=>zoomAt(f,W/2,H/2),faces:()=>F.length};
})();
