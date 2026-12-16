/* ============ GEO: garis pantai Natural Earth 1:10m (dilacak dari peta laporan) ============ */
const COAST=__COAST__;
const FAME=[{n:'Sumatra',lon:101.4,lat:.5,v:45},{n:'Kalimantan',lon:114.4,lat:-1.8,v:27},{n:'Jawa',lon:110.4,lat:-7.1,v:26}];
const GASSRC=[{n:'South Andaman (Tangkulo)',lon:97.5,lat:5.95,to:'PIM'},{n:'North/West Ganal (ENI)',lon:118.4,lat:-.6,to:'BTG'},{n:'Blok Kasuri',lon:133.3,lat:-2.2,to:'FFK'},{n:'Blok Masela (Abadi)',lon:130.4,lat:-9.15,to:'YMD'}];

/* ============ MODUL D: PETA 3D (canvas, proyeksi perspektif sendiri) ============ */
(()=>{
 const ACTS=[
  {id:'imp',h:'Babak 1 · Masalah nasional',p:'Satu-satunya produsen metanol domestik adalah KMI di Bontang (±0,66 Mtpa). 68% kebutuhan 2025 diimpor. Bab 4 memproyeksikan kebutuhan 2,29 juta t pada 2031 (Dasar) dan 3,01 juta t pada 2056.',cam:{lon:114,lat:-1.5,d:62,yaw:0,pitch:.95}},
  {id:'kap',h:'Babak 2 · Jendela yang menutup',p:'Geser tahun. Pabrik baru muncul satu per satu; panah oranye = impor, panah hijau = kelebihan pasokan yang harus diekspor. Bila semua proyek terbangun, kapasitas nasional bisa 5,66 juta t, jauh di atas kebutuhan Dasar 2,29 juta t (2031). Kebutuhan antara 2025–2031 diinterpolasi.',cam:{lon:110.5,lat:-1.2,d:56,yaw:-.08,pitch:.88}},
  {id:'fame',h:'Babak 3 · Pasar biodiesel',p:'Kapasitas biodiesel (FAME) terkumpul di Sumatra 45%, Kalimantan 27%, Jawa 26%. Lingkaran = radius 1.500 km dari tiap kandidat; label = porsi kapasitas FAME yang tercakup (Tabel 7.5).',cam:{lon:110,lat:-2,d:54,yaw:-.15,pitch:.85}},
  {id:'rute',h:'Babak 4 · Rute kapal & netback',p:'Tanker kimia 3–10 ribu t mengantar metanol ke klaster biodiesel. Bontang lebih dekat ke pembeli Jawa–Kalimantan (selisih jarak ±320 km ≈ US$6–10/t biaya angkut, jauh lebih kecil dari dampak gas US$30/t per US$1/MMBtu); Lhokseumawe satu-satunya produsen di Sumatera dan jalurnya tidak melewati Hormuz. Jalur di peta ilustratif.',cam:{lon:107,lat:-1.2,d:52,yaw:.1,pitch:.82}},
  {id:'gas',h:'Babak 5 · Sumber gas',p:'Andaman → KEK Arun (pipa bawah laut ±80 km), North Hub ENI → Bontang, Kasuri → Fakfak, Masela → Yamdena. Hanya Lhokseumawe yang memiliki dokumen dengan penjual gas (MoU penjajakan Mei 2025).',cam:{lon:115,lat:-1.5,d:58,yaw:.12,pitch:.8}},
  {id:'alir',h:'Babak 6 · Ke mana gas Andaman mengalir?',p:'',cam:{lon:97.35,lat:5.45,d:7.5,yaw:.25,pitch:.82}},
  {id:'skor',h:'Babak 7 · Penyaringan & skor',p:'Fakfak dan Yamdena gugur G1: gasnya sudah dikontrak untuk amonia-urea. Skor tertimbang: Bontang 3,65 · Lhokseumawe 3,49 · Fakfak 1,82 · Yamdena 1,45. Klik batang untuk rincian 14 subkriteria.',cam:{lon:115,lat:-1,d:56,yaw:-.25,pitch:.7}},
  {id:'bobot',h:'Babak 8 · Uji bobot kriteria',p:'',cam:{lon:119,lat:-.5,d:80,yaw:0,pitch:.74}},
  {id:'haz',h:'Babak 9 · Bahaya alam & efek domino',p:'Lhokseumawe: banjir Nov 2025 (>2 m) menghentikan PIM ±10 hari; tinggi tsunami desain ±5 m. Bontang: seismisitas terendah, tetapi berada di klaster amonia, KMI, dan LNG sehingga risiko efek domino tinggi. Garis merah = zona subduksi (perkiraan).',cam:{lon:106,lat:-1.5,d:56,yaw:.15,pitch:.8}},
  {id:'gate',h:'Babak 10 · Gerbang 2027: tiga jalan',p:'',cam:{lon:107.5,lat:2.2,d:52,yaw:0,pitch:.8}},
  {id:'putus',h:'Babak 11 · Keputusan',p:'Lhokseumawe didahulukan: satu-satunya dengan dokumen penjual gas, fasilitas KEK Arun, dan dekat klaster biodiesel Sumatra. Bontang disiapkan sebagai alternatif di Gerbang 2 (Jun 2027).',cam:{lon:97.2,lat:5.1,d:11,yaw:.35,pitch:.75},btn:true}];
 const AID=()=>ACTS[act].id;
 const cv=$('#mapc'),ctx=cv.getContext('2d');
 let W=0,H=0,dpr=1,act=0,play=null,raf=null,last=0,t=0,hover=null;
 const cam={lon:114,lat:-1.5,d:120,yaw:0,pitch:1.2},tgt={...ACTS[0].cam},user={yaw:0,pitch:0,zoom:1};
 const vis={imp:0,fame:0,ring:0,gas:0,bars:0,dead:0,pipe:0,kap:0,rute:0,alir:0,haz:0,gate:0};
 $('#mapSteps').innerHTML=ACTS.map((a,i)=>`<button class="btn" data-a="${i}">${i+1}. ${a.h.split('· ')[1]}</button>`).join('');

 /* ===== status interaktif babak baru ===== */
 const YRS=[2025,2027,2029,2031,2032],NEED=[1.9,2.02,2.15,2.29,2.34];
 const PLANTS=[{n:'KMI (Sojitz) · 0,66',lon:117.48,lat:.13,cap:.66,y:2025,pi:0},{n:'Butonas · 1,0',lon:111.88,lat:-7.15,cap:1,y:2029,pi:0},{n:'Bumi Etam (BEC) · 2,0',lon:117.75,lat:.95,cap:2,y:2031,pi:0},{n:'PI Lhokseumawe · 1,0',lon:97.15,lat:5.2,cap:1,y:2031,pi:1},{n:'PI Bontang · 1,0',lon:117.25,lat:-.25,cap:1,y:2032,pi:1}];
 let YR=0,yrPlay=null,HOA=false,GST=0,GSC=0;const GW={A:30,B:20,C:20,D:15,E:15},GW0={...GW};let WS={};let GSEL={PIM:1};
 const SUBK=Object.entries(DATA.skor_subkriteria).map(([k,v])=>({g:k[0],w:+k.match(/\((\d+)\)/)[1],v:[...v]}));
 const GMOD=[{},{A1:4},{A1:4,A2:3},{A1:1}],GLBL=['MoU penjajakan (dasar)','MoU naik menjadi HoA','HoA dengan harga ≤US$6,50','140 MMSCFD jatuh ke pihak lain'];
 function calcWS(){const mod=GMOD[GST];const out={};L.forEach((l,i)=>{let tot=0,tw=0;for(const g of 'ABCDE'){const sk=SUBK.filter(x=>x.g===g);let sw=0,ss=0;sk.forEach((x,j)=>{let v=x.v[i];const key=Object.keys(DATA.skor_subkriteria)[SUBK.indexOf(x)].slice(0,2);if(l.id==='PIM'&&mod[key]!==undefined)v=mod[key];sw+=x.w;ss+=x.w*v});tot+=GW[g]*ss/sw;tw+=GW[g]}out[l.id]=tw?tot/tw:0});WS=out}
 const fmt1=v=>String(v.toFixed(2)).replace('.',',');
 function kapTxt(){const k=PLANTS.filter(p=>p.y<=YRS[YR]).reduce((a,p)=>a+p.cap,0),n=NEED[YR],g=k-n;return `<div style="display:flex;gap:10px;align-items:baseline;margin:6px 0"><b style="font:800 28px var(--hf);color:#f59e0b">${YRS[YR]}</b><span>Kapasitas <b>${fmt1(k)}</b> · kebutuhan <b>${fmt1(n)}</b> juta t</span></div><div style="height:10px;border-radius:5px;background:rgba(255,255,255,.12);position:relative;overflow:hidden"><i style="position:absolute;left:0;top:0;bottom:0;width:${Math.min(100,k/6*100)}%;background:#2ba3e0"></i><i style="position:absolute;left:${n/6*100}%;top:-2px;bottom:-2px;width:3px;background:#e87722"></i></div><p style="margin:6px 0 0;font-weight:700;color:${g<0?'#ffb36b':'#4ade80'}">${g<0?`Defisit ${fmt1(-g)} juta t: diisi impor`:`Surplus ${fmt1(g)} juta t: harga bergeser ke netback ekspor ±US$300/t`}${YRS[YR]===2031?' · Bab 4: kapasitas 5,66 juta t bila semua terbangun, ±2,5× kebutuhan Dasar 2,29 juta t; serapan domestik PIM P50 turun ke 0,63–0,75 juta t setelah 2035':''}</p>`}
 function ctl(id){const c=$('#mapCard');
  if(id==='kap'){c.insertAdjacentHTML('beforeend',`<div class="row" style="gap:6px;margin-top:6px">${YRS.map((y,i)=>`<button class="btn${i===YR?' on':''}" data-yr="${i}" style="min-height:36px;padding:4px 10px">${y}</button>`).join('')}<button class="btn" id="yrPlay" style="min-height:36px;padding:4px 10px">▶ Putar</button></div><div id="kapOut">${kapTxt()}</div>`);
   const upd=()=>{$$('#mapCard [data-yr]').forEach(b=>b.classList.toggle('on',+b.dataset.yr===YR));$('#kapOut').innerHTML=kapTxt()};
   c.querySelectorAll('[data-yr]').forEach(b=>b.onclick=()=>{clearInterval(yrPlay);YR=+b.dataset.yr;upd()});
   $('#yrPlay').onclick=()=>{clearInterval(yrPlay);YR=0;upd();yrPlay=setInterval(()=>{if(YR>=4||AID()!=='kap')return clearInterval(yrPlay);YR++;upd()},1600)}}
  if(id==='alir'){c.insertAdjacentHTML('beforeend',`<p>Lapangan Tangkulo direncanakan ±300 MMSCFD. <b style="color:#58c4ff">160</b> sudah diikat PLN (PJBG 6 Jul 2026), <b style="color:#ffb36b">140</b> diarahkan ke pembeli petrokimia lain di ±US$9. Proyek butuh <b>81,74 BBTUD</b> (85–100 MMSCFD), tetapi baru MoU tanpa volume. Cadangan ±1 TCF habis ±9 tahun; proyek butuh 25 tahun.</p><button class="btn${HOA?' on':''}" id="hoaT">${HOA?'Kembali ke status MoU':'Simulasikan: MoU → HoA (ilustrasi)'}</button>`);
   $('#hoaT').onclick=()=>{HOA=!HOA;setAct(act)}}
  if(id==='bobot'){const G=[['A','Gas'],['B','Pasar'],['C','Lahan & tata ruang'],['D','Infrastruktur'],['E','Bahaya & ESG']];
   c.insertAdjacentHTML('beforeend',`<p style="font-size:13.5px">Geser bobot lima kelompok kriteria (dasar 30/20/20/15/15) dan ubah status gas Lhokseumawe. Batang di peta ikut berubah.</p><div style="display:grid;grid-template-columns:auto 1fr 2.2em;gap:2px 8px;align-items:center;font-size:13px">${G.map(([g,n])=>`<span>${g} · ${n}</span><input type="range" min="0" max="50" step="5" value="${GW[g]}" data-gw="${g}" aria-label="Bobot ${n}"><b id="gw${g}">${GW[g]}</b>`).join('')}</div><label style="display:flex;gap:8px;align-items:center;margin-top:6px;font-size:13px">Status gas PIM <select id="gst" style="flex:1;min-height:36px;background:#0f2f63;border:1px solid var(--line);border-radius:8px;padding:4px">${GLBL.map((x,i)=>`<option value="${i}"${i===GST?' selected':''}>${x}</option>`).join('')}</select></label><div id="wsOut" style="margin-top:6px"></div><button class="btn" id="gwR" style="min-height:34px;padding:2px 10px;margin-top:4px">Kembalikan bobot dasar</button>`);
   const out=()=>{calcWS();const r=[...L].sort((a,b)=>WS[b.id]-WS[a.id]);const lead=r[0];$('#wsOut').innerHTML=`<div style="font-size:13.5px">${r.map((l,i)=>`<div style="display:flex;justify-content:space-between;${i===0?'color:#f59e0b;font-weight:700':''}"><span>${i+1}. ${l.pendek}${l.ok?'':' (gugur G1)'}</span><span>${fmt1(WS[l.id])}</span></div>`).join('')}</div><p style="margin:4px 0 0;font-size:13px">${lead.ok?`<b>${lead.pendek}</b> unggul ${fmt1(WS[lead.id]-WS[r.find(x=>x!==lead&&x.ok).id])} poin.`:'Kandidat teratas gugur G1 karena gas.'} ${GST===1||GST===2?'Begitu MoU naik menjadi HoA, Lhokseumawe menyalip Bontang.':''}</p>`};
   c.querySelectorAll('[data-gw]').forEach(i=>i.oninput=()=>{GW[i.dataset.gw]=+i.value;$('#gw'+i.dataset.gw).textContent=i.value;out()});
   $('#gst').onchange=e=>{GST=+e.target.value;out()};$('#gwR').onclick=()=>{Object.assign(GW,GW0);GST=0;setAct(act)};out()}
  if(id==='gate'){const S=[['Gerbang 2 lolos di Aceh','HoA gas ≥85 MMSCFD ≤US$6,50 di Lhokseumawe (Jun 2027); syarat perlu, belum cukup karena margin hanya US$5,25/t.','FID Des 2027 → COD Mei 2031','#3dbe8b',{PIM:1},{lon:97.6,lat:4.9,d:16,yaw:.3,pitch:.78}],['Aceh gagal, Bontang dapat HoA','Gas Andaman tidak terkunci; MoU Searah (Eni–Petronas) naik menjadi HoA.','FID 2028 → COD 2032+','#f59e0b',{BTG:1},{lon:117.3,lat:-.1,d:16,yaw:-.3,pitch:.78}],['Keduanya gagal','Tidak ada kontrak gas di kedua lokasi.','Tunda FID +12–18 bulan; jaga opsi tapak & gas','#f87171',{},{lon:107.5,lat:2.2,d:58,yaw:0,pitch:.8}]];
   c.insertAdjacentHTML('beforeend',`<p style="font-size:13.5px">Urutan lokasi ditentukan status kontrak gas di Gerbang 2 (Jun 2027), bukan selisih skor. Pilih satu jalan:</p><div style="display:grid;gap:6px">${S.map((x,i)=>`<button class="btn${i===GSC?' on':''}" data-gs="${i}" style="text-align:left;border-left:4px solid ${x[3]}"><b>${x[0]}</b><span style="display:block;font-weight:400;font-size:12.5px">${x[1]}</span><span style="display:block;font-size:12.5px;color:${i===GSC?'#04203a':x[3]};font-weight:700">${x[2]}</span></button>`).join('')}</div><div style="display:flex;gap:4px;margin-top:8px;font-size:11.5px">${['G1 · Mar 2027','G2 · Jun 2027','FID · Des 2027','COD · Mei 2031'].map((g,i)=>`<span style="flex:1;text-align:center;padding:4px;border-radius:6px;background:${GSC===2&&i>1?'rgba(248,113,113,.25)':GSC===1&&i>1?'rgba(245,183,0,.25)':'rgba(61,170,74,.25)'}">${g}</span>`).join('')}</div>`);
   c.querySelectorAll('[data-gs]').forEach(b=>b.onclick=()=>{GSC=+b.dataset.gs;GSEL=S[GSC][4];Object.assign(tgt,S[GSC][5]);const keep=GSC;setAct(act);GSC=keep;GSEL=S[GSC][4];Object.assign(tgt,S[GSC][5]);c.querySelectorAll('[data-gs]').forEach(x=>x.classList.toggle('on',+x.dataset.gs===GSC))})}
 }
 function setAct(i){act=Math.max(0,Math.min(ACTS.length-1,i));const a=ACTS[act];Object.assign(tgt,a.cam);user.yaw=0;user.pitch=0;user.zoom=1;
  $('#mapCard').innerHTML=`<h3>${a.h}</h3><p>${a.p}</p>${a.btn?'<button class="btn pri" data-go="eksplorasi" style="margin-top:6px">Masuk ke pabrik →</button>':''}`;
  $$('#mapSteps .btn').forEach((b,j)=>b.classList.toggle('on',j===act));ctl(a.id);$('#mapw').classList.toggle('cardR',a.id==='bobot');if(a.id==='gate'&&GSC){}$('#subk').classList.remove('on')}
 $('#mapSteps').onclick=e=>{const b=e.target.closest('[data-a]');if(b){stop();setAct(+b.dataset.a)}};
 $('#mPrev').onclick=()=>{stop();setAct(act-1)};$('#mNext').onclick=()=>{stop();setAct(act+1)};
 function stop(){if(play){clearInterval(play);play=null;$('#mPlay').textContent='Putar otomatis'}}
 $('#mPlay').onclick=()=>{if(play)return stop();$('#mPlay').textContent='Jeda';setAct(0);play=setInterval(()=>{if(act>=ACTS.length-1)return stop();setAct(act+1)},8000)};
 function subk(id){const i=DATA.lokasi.findIndex(l=>l.id===id),l=DATA.lokasi[i];
  $('#subk').innerHTML=`<div class="row" style="justify-content:space-between"><b>${l.nama}</b><button class="btn" id="subkX" style="min-height:34px;padding:2px 10px">×</button></div><p class="mute" style="margin:4px 0">${l.g1} · skor ${fmt(l.skor,2)}</p><p style="margin:4px 0;font-size:12.5px">${l.status_gas}</p><table><tr><th>Subkriteria (bobot)</th><th>Skor</th></tr>${Object.entries(DATA.skor_subkriteria).map(([k,v])=>`<tr><td>${k}</td><td>${v[i]}</td></tr>`).join('')}</table><p class="src">Tabel 7.4 · skala 1–5</p>`;$('#subk').classList.add('on');$('#subkX').onclick=()=>$('#subk').classList.remove('on')}
 /* proyeksi */
 let C={};
 function setupCam(){const yaw=cam.yaw+user.yaw,p=Math.max(.35,Math.min(1.35,cam.pitch+user.pitch)),d=cam.d*user.zoom;
  C={cy:Math.cos(yaw),sy:Math.sin(yaw),sp:Math.sin(p),cp:Math.cos(p),d,F:Math.min(W,H*1.45)*1.15,ox:cam.lon,oz:cam.lat}}
 function pr(lon,lat,h=0){const x=lon-C.ox,z=-(lat-C.oz);const vx=x*C.cy-z*C.sy,vz=x*C.sy+z*C.cy;
  const rx=vx,ry=h-C.d*C.sp,rz=vz-C.d*C.cp;const depth=-(ry*C.sp)-(rz*C.cp)*-1*-1;// f=(0,-sp,-cp)
  const dep=ry*-C.sp+rz*-C.cp,up=ry*C.cp+rz*-C.sp;if(dep<.5)return null;return[W/2+rx*C.F/dep,H/2-up*C.F/dep,dep]}
 function path(pts,h){ctx.beginPath();let ok=false;for(const [lo,la] of pts){const q=pr(lo,la,h);if(!q)continue;ok?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);ok=true}ctx.closePath();return ok}
 function circleGeo(lon,lat,rDeg,h,n=96){const a=[];for(let i=0;i<=n;i++){const t=i/n*Math.PI*2;a.push([lon+rDeg*Math.cos(t)/Math.cos(lat*Math.PI/180),lat+rDeg*Math.sin(t)])}return a}
 function label(txt,x,y,o={}){ctx.font=`${o.w||600} ${o.s||13}px Fira Sans, sans-serif`;const w=ctx.measureText(txt).width+14,h=(o.s||13)+10;ctx.globalAlpha=o.a??1;ctx.fillStyle=o.bg||'rgba(6,24,54,.88)';ctx.strokeStyle=o.bd||'rgba(255,255,255,.18)';ctx.beginPath();ctx.roundRect(x-w/2,y-h-8,w,h,7);ctx.fill();ctx.stroke();ctx.fillStyle=o.c||'#eef3fb';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txt,x,y-8-h/2+1);ctx.globalAlpha=1}
 function prism(lon,lat,r,h,top,side,sides=6){const base=[],tp=[];for(let i=0;i<sides;i++){const a=i/sides*Math.PI*2+Math.PI/sides;const lo=lon+r*Math.cos(a),la=lat+r*Math.sin(a);base.push(pr(lo,la,0));tp.push(pr(lo,la,h))}if(base.some(v=>!v)||tp.some(v=>!v))return null;
  // sisi
  const faces=[];for(let i=0;i<sides;i++){const j=(i+1)%sides;faces.push([base[i],base[j],tp[j],tp[i],(base[i][2]+base[j][2])/2,i])}faces.sort((a,b)=>b[4]-a[4]);
  faces.forEach(f=>{ctx.beginPath();ctx.moveTo(f[0][0],f[0][1]);ctx.lineTo(f[1][0],f[1][1]);ctx.lineTo(f[2][0],f[2][1]);ctx.lineTo(f[3][0],f[3][1]);ctx.closePath();ctx.fillStyle=shade(side,.65+.35*Math.abs(Math.sin(f[5]/sides*Math.PI*2+C.cy)));ctx.fill()});
  ctx.beginPath();tp.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fillStyle=top;ctx.fill();return tp.reduce((a,p)=>[a[0]+p[0]/sides,Math.min(a[1],p[1])],[0,1e9])}
 function shade(hex,k){const n=parseInt(hex.slice(1),16);return `rgb(${(n>>16&255)*k|0},${(n>>8&255)*k|0},${(n&255)*k|0})`}
 const L=DATA.lokasi,lerp=(a,b,k)=>a+(b-a)*k;
 const sitesScr={};
 function draw(dt){
  const k=1-Math.exp(-dt*2.6);for(const key of ['lon','lat','d','yaw','pitch'])cam[key]=lerp(cam[key],tgt[key],k);
  const kv=1-Math.exp(-dt*3);const id=AID();const T={imp:id==='imp',fame:['fame','gas','rute'].includes(id),ring:id==='fame',gas:['gas','skor','putus','gate'].includes(id),bars:['skor','bobot'].includes(id),dead:['skor','bobot','haz','gate','putus'].includes(id),pipe:id==='putus',kap:id==='kap',rute:id==='rute',alir:id==='alir',haz:id==='haz',gate:id==='gate'};for(const key in vis)vis[key]=lerp(vis[key],T[key]?1:0,kv);
  setupCam();ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
  // laut: gradien + graticule
  const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#06244f');g.addColorStop(1,'#0b3a78');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle='rgba(140,190,255,.10)';ctx.lineWidth=1;
  for(let lo=90;lo<=145;lo+=5){ctx.beginPath();let s=false;for(let la=-14;la<=10;la+=1){const q=pr(lo,la);if(!q)continue;s?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);s=true}ctx.stroke()}
  for(let la=-15;la<=10;la+=5){ctx.beginPath();let s=false;for(let lo=88;lo<=146;lo+=1){const q=pr(lo,la);if(!q)continue;s?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);s=true}ctx.stroke();const q=pr(89,la);if(q&&vis.dead<.5){ctx.fillStyle='rgba(170,200,240,.45)';ctx.font='11px Fira Sans';ctx.textAlign='left';ctx.fillText(la===0?'0°':la>0?la+'°LU':(-la)+'°LS',q[0]+4,q[1]-3)}}
  // daratan: dasar gelap (dinding) lalu atas terang
  const hL=.32;
  ctx.fillStyle='#0d3a2a';for(const p of COAST){if(path(p,0))ctx.fill()}
  ctx.fillStyle='rgba(0,0,0,.25)';for(const p of COAST){if(path(p,hL*.5))ctx.fill()}
  const lg=ctx.createLinearGradient(0,H*.2,0,H);lg.addColorStop(0,'#5aa86a');lg.addColorStop(1,'#3c8a55');
  ctx.fillStyle=lg;ctx.strokeStyle='rgba(220,255,225,.35)';ctx.lineWidth=1;for(const p of COAST){if(path(p,hL)){ctx.fill();ctx.stroke()}}
  // panah impor
  if(vis.imp>.02){ctx.globalAlpha=vis.imp;[[92,8,101.5,1],[96,10,106.5,-6],[104,9,110,-6.8],[108,8,114,-1.5]].forEach(([a,b,c,d2],i)=>{for(let j=0;j<6;j++){const u=((t*.18+j/6+i*.13)%1);const lo=lerp(a,c,u),la=lerp(b,d2,u),h=Math.sin(u*Math.PI)*3+.4;const q=pr(lo,la,h);if(!q)continue;ctx.fillStyle='#e87722';ctx.beginPath();ctx.arc(q[0],q[1],3.4*(.6+u*.6),0,7);ctx.fill()}});const q=pr(100,8.2,1);if(q)label('Impor 68% (1,3 jt t, 2025)',q[0],q[1],{bg:'#e87722',c:'#2a1300',bd:'#e87722'});ctx.globalAlpha=1}
  // cincin 1.500 km
  if(vis.ring>.02){ctx.globalAlpha=vis.ring;L.forEach(l=>{ctx.setLineDash([6,6]);ctx.strokeStyle=l.ok?'#f59e0b':'#93a3bf';ctx.lineWidth=2;if(path(circleGeo(l.lon,l.lat,13.5,hL+.05),hL))ctx.stroke();ctx.setLineDash([]);const q=pr(l.lon,l.lat+13.5,hL);if(q)label(`${l.pendek}: ${l.fame_1500km}% FAME ≤1.500 km`,q[0],q[1]+6,{s:12})});ctx.globalAlpha=1}
  // pilar FAME
  if(vis.fame>.02){FAME.forEach(f=>{ctx.globalAlpha=Math.min(1,vis.fame*1.5);const tp=prism(f.lon,f.lat,.9,hL+f.v/6*vis.fame,'#ffb062','#e87722');if(tp&&vis.fame>.5)label(`Biodiesel ${f.n} ${f.v}%`,tp[0],tp[1],{bg:'rgba(232,119,34,.92)',c:'#2a1300',bd:'#e87722',s:12})});ctx.globalAlpha=1}
  // gas
  if(vis.gas>.02){GASSRC.forEach(gs=>{const s=L.find(l=>l.id===gs.to);const dim=(AID()==='putus'&&s.id!=='PIM')||(AID()==='gate'&&!GSEL[s.id])?.15:1;ctx.globalAlpha=vis.gas*dim;
   const pts=[];for(let i=0;i<=40;i++){const u=i/40;pts.push(pr(lerp(gs.lon,s.lon,u),lerp(gs.lat,s.lat,u),hL+Math.sin(u*Math.PI)*(AID()==='putus'?.25:1.2)))}
   ctx.strokeStyle=s.ok?'#58c4ff':'#8b9bb8';ctx.lineWidth=AID()==='putus'?5:3;ctx.beginPath();pts.forEach((q,i)=>q&&(i?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1])));ctx.stroke();
   for(let j=0;j<5;j++){const q=pts[Math.floor(((t*.3+j/5)%1)*40)];if(q){ctx.fillStyle='#dff4ff';ctx.beginPath();ctx.arc(q[0],q[1],AID()==='putus'?4:2.6,0,7);ctx.fill()}}
   const q=pr(gs.lon,gs.lat,hL+.2);if(q){ctx.save();ctx.translate(q[0],q[1]);ctx.rotate(Math.PI/4);ctx.fillStyle='#2ba3e0';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.fillRect(-6,-6,12,12);ctx.strokeRect(-6,-6,12,12);ctx.restore();if(AID()==='gas'||AID()==='putus'&&s.id==='PIM')label(gs.n+(AID()==='putus'?' · pipa ±80 km':''),q[0],q[1]-6,{s:12,bg:'rgba(43,163,224,.92)',c:'#02203a',bd:'#2ba3e0'})}
   ctx.globalAlpha=1})}
  // lokasi + batang skor
  const order=[...L].sort((a,b)=>(pr(b.lon,b.lat)||[0,0,0])[2]-(pr(a.lon,a.lat)||[0,0,0])[2]);
  order.forEach(l=>{const dead=!l.ok&&vis.dead>.5,a=(AID()==='putus'&&l.id!=='PIM')||(AID()==='gate'&&!GSEL[l.id])?.25:1;ctx.globalAlpha=a*(dead?.55:1);
   const col=l.ok?(l.id==='BTG'?'#f59e0b':'#2ba3e0'):'#f87171',mk=l.ok?'#f59e0b':'#f87171';
   let topY;const sk=AID()==='bobot'?WS[l.id]:l.skor;const hb=vis.bars*sk*1.25;
   if(vis.bars>.02){const tp=prism(l.lon,l.lat,.75,hL+hb,shade(col,1.15).replace('rgb','rgb'),col,4);topY=tp}
   const q=pr(l.lon,l.lat,hL);if(!q){ctx.globalAlpha=1;return}
   const pulse=(l.id==='BTG'&&AID()==='imp')||(l.id==='PIM'&&AID()==='putus')?1+Math.sin(t*4)*.35:1;
   ctx.fillStyle=mk;ctx.strokeStyle='#fff';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(q[0],q[1],7*pulse,0,7);ctx.fill();ctx.stroke();
   if(l.id==='BTG'&&AID()==='imp'){ctx.strokeStyle='rgba(245,183,0,.6)';ctx.beginPath();ctx.arc(q[0],q[1],12+((t*20)%26),0,7);ctx.stroke()}
   sitesScr[l.id]=[q[0],q[1]];
   const ly=topY?topY[1]:q[1]-6,lx=topY?topY[0]:q[0];
   const txt=vis.bars>.5?`${l.pendek} · ${fmt(sk,2)}${l.ok?'':' · Gugur G1'}`:AID()==='imp'&&l.id==='BTG'?'Bontang · KMI 0,66 Mtpa (satu-satunya produsen)':l.pendek;
   if(!(AID()==='putus'&&l.id!=='PIM'))label(txt,lx,ly,{s:AID()==='putus'?15:13,bd:l.ok?'#f59e0b':'#f87171',w:700});
   if(AID()==='putus'&&l.id==='PIM'&&vis.pipe>.5){label('KEK Arun · lahan 40–60 ha (brownfield PIM)',q[0],q[1]+52,{s:13,bg:'rgba(245,183,0,.95)',c:'#2a1b00',bd:'#f59e0b'})}
   ctx.globalAlpha=1});

  /* ===== lapisan babak baru ===== */
  const dens=(pts,n=60)=>{const out=[];for(let i=0;i<pts.length-1;i++){const [a,b]=pts[i],[c,d]=pts[i+1];for(let k=0;k<n/(pts.length-1);k++){const u=k/(n/(pts.length-1));out.push([lerp(a,c,u),lerp(b,d,u)])}}out.push(pts[pts.length-1]);return out};
  function flow(pts,col,w,spd,nd,h=hL+.06,arc=0,dot='#fff',al=1){const P=dens(pts).map((p,i,arr)=>pr(p[0],p[1],h+Math.sin(i/(arr.length-1)*Math.PI)*arc));ctx.globalAlpha=al;ctx.strokeStyle=col;ctx.lineWidth=w;ctx.lineCap='round';ctx.beginPath();let st=false;P.forEach(q=>{if(!q)return;st?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);st=true});ctx.stroke();
   for(let j=0;j<nd;j++){const q=P[Math.floor(((t*spd+j/nd)%1)*(P.length-1))];if(q){ctx.fillStyle=dot;ctx.beginPath();ctx.arc(q[0],q[1],Math.max(2,w*.55),0,7);ctx.fill()}}ctx.globalAlpha=1;return P}
  function ship(P,u,col){const i=Math.floor(u*(P.length-2)),a=P[i],b=P[i+1];if(!a||!b)return;const ang=Math.atan2(b[1]-a[1],b[0]-a[0]);ctx.save();ctx.translate(a[0],a[1]);ctx.rotate(ang);ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(1,3,11,4,0,0,7);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(12,0);ctx.lineTo(6,-4);ctx.lineTo(-10,-4);ctx.lineTo(-10,4);ctx.lineTo(6,4);ctx.closePath();ctx.fill();ctx.fillStyle='#fff';ctx.fillRect(-9,-2.5,5,5);ctx.fillStyle='#e87722';for(let k=0;k<3;k++){ctx.beginPath();ctx.arc(-1+k*4,0,1.6,0,7);ctx.fill()}ctx.restore()}
  // Babak 2: linimasa kapasitas
  if(vis.kap>.02){const yr=YRS[YR],kap=PLANTS.filter(p=>p.y<=yr).reduce((a,p)=>a+p.cap,0),gap=NEED[YR]-kap;ctx.globalAlpha=vis.kap;
   const routes=[[92,8,101.5,1],[96,10,106.5,-6],[104,9,110,-6.8],[108,8,114,-1.5]];const n=Math.round(Math.abs(gap)*3);
   routes.forEach(([a,b,c,d2],i)=>{for(let j=0;j<n;j++){let u=((t*.18+j/Math.max(1,n)+i*.13)%1);if(gap<0)u=1-u;const lo=lerp(a,c,u),la=lerp(b,d2,u),h=Math.sin(u*Math.PI)*3+.4;const q=pr(lo,la,h);if(!q)continue;ctx.fillStyle=gap>0?'#e87722':'#3dbe8b';ctx.beginPath();ctx.arc(q[0],q[1],3.6,0,7);ctx.fill()}});
   PLANTS.forEach(p=>{if(p.y>yr)return;if(p._t===undefined||p._y!==yr&&p._seen!==true){p._t=t;p._seen=true}const g=Math.min(1,(t-(p._t||0))*1.4);const tp=prism(p.lon,p.lat,.55,hL+p.cap*2.4*g,p.pi?'#ffb062':'#eef3fb',p.pi?'#e87722':'#9fb3cc',6);if(tp)label(p.n,tp[0],tp[1],{s:11.5,bg:p.pi?'rgba(232,119,34,.92)':'rgba(6,24,54,.88)',c:p.pi?'#2a1300':'#eef3fb'})});
   PLANTS.forEach(p=>{if(p.y>yr)p._seen=false});
   ctx.font='800 64px Poppins';ctx.textAlign='center';ctx.fillStyle='rgba(255,255,255,.10)';ctx.fillText(yr,W/2,90);
   const bx=W/2-140,by=108;ctx.fillStyle='rgba(6,24,54,.8)';ctx.beginPath();ctx.roundRect(bx-10,by-8,300,44,10);ctx.fill();ctx.fillStyle='#2ba3e0';ctx.fillRect(bx,by+4,280*Math.min(1,kap/6),10);ctx.fillStyle='#e87722';ctx.fillRect(bx+280*NEED[YR]/6-1.5,by-2,3,22);ctx.font='600 11px Fira Sans';ctx.fillStyle='#cfe1ff';ctx.textAlign='left';ctx.fillText(`kapasitas ${fmt1(kap)} · kebutuhan ${fmt1(NEED[YR])} juta t`,bx,by+30);ctx.globalAlpha=1}
  // Babak 4: rute kapal
  if(vis.rute>.02){const R=[{n:'Lhokseumawe → Riau (Dumai)',c:'#e87722',p:[[97.3,5.4],[98.6,4.6],[100.2,3.2],[101.45,2.0]]},{n:'Lhokseumawe → Lampung–Jawa',c:'#e87722',p:[[97.3,5.4],[98.6,4.6],[100.8,2.6],[103.7,1.15],[105,-1],[106.3,-3.4],[106.4,-5.8]]},{n:'Bontang → Kalimantan Selatan',c:'#f59e0b',p:[[117.6,.1],[118.1,-1],[117.2,-2.7],[116.1,-3.9],[114.7,-3.8]]},{n:'Bontang → Jawa Timur',c:'#f59e0b',p:[[117.6,.1],[118.1,-1],[117.4,-3.6],[114.6,-5.4],[112.8,-6.9]]}];
   const I=[{n:'Impor Malaysia',p:[[113.1,3.4],[110,1.6],[108.4,-1.6],[106.9,-5.7]]},{n:'Impor Timur Tengah via Hormuz',p:[[88.5,6.2],[93,6.1],[95.6,5.9],[98.2,4.4],[100.7,2.7],[103.9,1.1],[105.4,-2],[106.5,-5.7]]}];
   I.forEach((r,i)=>{const P=flow(r.p,'rgba(248,113,113,.55)',2,.05,0,hL+.05,0,'#fff',vis.rute*.9);ctx.setLineDash([]);ship(P,(t*.035+i*.4)%1,'#a83a3e');const q=P[Math.floor(P.length*.25)];if(q)label(r.n,q[0],q[1]-4,{s:11,bg:'rgba(248,113,113,.9)',c:'#fff',a:vis.rute})});
   R.forEach((r,i)=>{const P=flow(r.p,r.c,3,.08,4,hL+.05,0,'#fff',vis.rute);ship(P,(t*.05+i*.27)%1,r.c==='#e87722'?'#2b6cb0':'#1d5f8c');if(i===0||i===2){const q=P[P.length-1];if(q)label(r.n.split(' → ')[1],q[0],q[1]+28,{s:11,a:vis.rute})}});
   const q=pr(104.6,8.6,1);if(q)label('Hormuz → Selat Malaka: jalur impor melewati Lhokseumawe',q[0],q[1],{s:11.5,bg:'rgba(6,24,54,.9)',a:vis.rute})}
  // Babak 6: aliran gas Andaman (skematik)
  if(vis.alir>.02){const src=[97.55,6.25],land=[97.25,5.45],pim=[L.find(l=>l.id==='PIM').lon,L.find(l=>l.id==='PIM').lat];const pln=[96.75,5.55],pet=[97.9,5.0];const a=vis.alir;
   flow([src,land],'#58c4ff',16,.35,7,hL+.05,0,'#dff4ff',a);
   flow([land,pln],'#58c4ff',160/300*14,.4,5,hL+.05,0,'#dff4ff',a);
   const petV=HOA?49:140;flow([land,pet],'#ffb36b',petV/300*14,.4,HOA?2:5,hL+.05,0,'#fff3e0',a);
   if(HOA){flow([land,pim],'#3dbe8b',91/300*14+1,.5,5,hL+.05,0,'#eaffea',a)}else{ctx.setLineDash([5,5]);flow([land,pim],'rgba(255,255,255,.6)',2.5,0,0,hL+.05,0,'#fff',a);ctx.setLineDash([])}
   const L1=(p,txt,o)=>{const q=pr(p[0],p[1],hL+.1);if(q)label(txt,q[0],q[1]-6,{...o,a})};
   L1(src,'Tangkulo · ±300 MMSCFD',{s:13,bg:'rgba(43,163,224,.95)',c:'#02203a'});L1(pln,'PLN · 160 (PJBG 6 Jul 2026)',{s:12.5,bg:'rgba(88,196,255,.95)',c:'#02203a'});L1(pet,`Petrokimia lain ±US$9 · ${HOA?'sisa 49 (ilustrasi)':'140'}`,{s:12.5,bg:'rgba(255,179,107,.95)',c:'#2a1300'});
   const qp=pr(pim[0],pim[1],hL+.1);if(qp){label(HOA?'Proyek metanol · 91 BBTUD terikat (HoA, ilustrasi)':'Proyek metanol · butuh ±91 · belum terikat',qp[0],qp[1]+46,{s:12.5,bg:HOA?'rgba(61,170,74,.95)':'rgba(248,113,113,.92)',c:HOA?'#06210c':'#fff',a})}
   const g=pr(src[0]+.35,src[1]+.15,hL);if(g){ctx.globalAlpha=a;const yrs=9,frac=1-((t*.08)%1);ctx.fillStyle='rgba(6,24,54,.9)';ctx.beginPath();ctx.roundRect(g[0]+12,g[1]-70,150,58,8);ctx.fill();ctx.fillStyle='#cfe1ff';ctx.font='600 11px Fira Sans';ctx.textAlign='left';ctx.fillText('Cadangan ±1 TCF',g[0]+20,g[1]-54);ctx.fillStyle='rgba(255,255,255,.15)';ctx.fillRect(g[0]+20,g[1]-46,134,10);ctx.fillStyle='#58c4ff';ctx.fillRect(g[0]+20,g[1]-46,134*frac,10);ctx.fillStyle='#ffb36b';ctx.fillText('habis ±9 th · proyek butuh 25 th',g[0]+20,g[1]-22);ctx.globalAlpha=1}}
  // Babak 9: bahaya alam
  if(vis.haz>.02){const a=vis.haz;const tr=[[94.2,6.5],[95.6,2.6],[97.6,-.5],[99.8,-3.2],[102.2,-5.6],[105,-7.6],[108.5,-9.4],[112,-10.2],[116,-10.6],[120,-11]];ctx.setLineDash([10,6]);flow(tr,'rgba(248,113,113,.85)',3,.06,6,hL,0,'#ffd0d0',a);ctx.setLineDash([]);
   const q0=pr(101,-5.2,hL);if(q0)label('Zona subduksi Sunda (perkiraan)',q0[0],q0[1]+40,{s:11.5,bg:'rgba(248,113,113,.9)',c:'#fff',a});
   const p=L.find(l=>l.id==='PIM'),b=L.find(l=>l.id==='BTG');ctx.globalAlpha=a;
   for(let k=0;k<3;k++){const r=((t*.5+k/3)%1);ctx.strokeStyle=`rgba(88,196,255,${(1-r)*.9})`;ctx.lineWidth=3;if(path(circleGeo(p.lon,p.lat,.4+r*2.2,hL+.04,64),hL+.04))ctx.stroke()}
   const qp=pr(p.lon,p.lat,hL);if(qp)label('Banjir Nov 2025 >2 m · tsunami desain ±5 m',qp[0],qp[1]+52,{s:12,bg:'rgba(43,163,224,.95)',c:'#02203a',a});
   const cl=[[117.42,.2,'Amonia PKT'],[117.5,.05,'KMI'],[117.46,.32,'Badak LNG']];cl.forEach(([lo,la,n],i)=>{const q=pr(lo,la,hL);if(!q)return;ctx.fillStyle=['#2ba3e0','#e87722','#cfd6de'][i];ctx.beginPath();ctx.arc(q[0],q[1],6,0,7);ctx.fill()});
   const pul=(Math.sin(t*3)+1)/2;ctx.strokeStyle=`rgba(232,119,34,${.4+pul*.5})`;ctx.lineWidth=3;if(path(circleGeo(b.lon,b.lat,.9+pul*.3,hL+.04,64),hL+.04))ctx.stroke();
   const qb=pr(b.lon,b.lat,hL);if(qb)label('Seismisitas terendah · efek domino klaster (amonia, KMI, LNG)',qb[0],qb[1]+52,{s:12,bg:'rgba(232,119,34,.95)',c:'#2a1300',a});ctx.globalAlpha=1}
  // Babak 10: gerbang
  if(vis.gate>.02){const a=vis.gate;Object.keys(GSEL).forEach(idx=>{const l=L.find(x=>x.id===idx);const q=pr(l.lon,l.lat,hL),q2=pr(l.lon,l.lat,hL+3.5);if(!q||!q2)return;const gr=ctx.createLinearGradient(0,q2[1],0,q[1]);gr.addColorStop(0,'rgba(61,170,74,0)');gr.addColorStop(1,'rgba(61,170,74,.7)');ctx.globalAlpha=a;ctx.fillStyle=gr;ctx.fillRect(q[0]-9,q2[1],18,q[1]-q2[1]);ctx.globalAlpha=1;label(idx==='PIM'?'FID Des 2027 · COD Mei 2031':'FID 2028 · COD 2032+',q2[0],q2[1]-4,{s:13,bg:'rgba(61,170,74,.95)',c:'#06210c',a,w:700})});
   if(!Object.keys(GSEL).length){ctx.globalAlpha=a;ctx.font='800 34px Poppins';ctx.textAlign='center';ctx.fillStyle='rgba(248,113,113,.9)';ctx.fillText('⌛ Tunda FID +12–18 bulan',W/2,H*.32);ctx.font='600 14px Fira Sans';ctx.fillStyle='#ffd0d0';ctx.fillText('Jangan paksakan lokasi tanpa kontrak gas',W/2,H*.32+26);ctx.globalAlpha=1}}
  // kompas & skala
  ctx.fillStyle='rgba(255,255,255,.7)';ctx.font='600 12px Poppins';ctx.textAlign='center';const nq=pr(cam.lon,cam.lat+3,0),nq0=pr(cam.lon,cam.lat,0);if(nq&&nq0){const ang=Math.atan2(nq[0]-nq0[0],-(nq[1]-nq0[1]));ctx.save();ctx.translate(W-34,H-150);ctx.rotate(ang);ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(6,6);ctx.lineTo(0,2);ctx.lineTo(-6,6);ctx.closePath();ctx.fill();ctx.fillText('U',0,-18);ctx.restore()}
 }
 function frame(ts){if(!$('#v-peta').classList.contains('act')){raf=null;return}raf=requestAnimationFrame(frame);const dt=Math.min(.05,(ts-(last||ts))/1000);last=ts;t+=dt;draw(dt)}
 function size(){const r=cv.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr}
 new ResizeObserver(size).observe(cv);
 // interaksi: seret, zoom, cubit, klik
 const ptrs=new Map();let pd0=0,z0=1,moved=false;
 cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,[e.clientX,e.clientY]);moved=false;if(ptrs.size===2){const [a,b]=[...ptrs.values()];pd0=Math.hypot(a[0]-b[0],a[1]-b[1]);z0=user.zoom}cv.style.cursor='grabbing'});
 cv.addEventListener('pointermove',e=>{if(!ptrs.has(e.pointerId))return;const p=ptrs.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];ptrs.set(e.pointerId,[e.clientX,e.clientY]);if(Math.abs(dx)+Math.abs(dy)>2)moved=true;
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);user.zoom=Math.max(.35,Math.min(2.2,z0*pd0/d))}else{user.yaw+=dx*.005;user.pitch=Math.max(-.5,Math.min(.4,user.pitch-dy*.004))}});
 const up=e=>{ptrs.delete(e.pointerId);cv.style.cursor='grab';if(!moved){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;for(const [id,s] of Object.entries(sitesScr)){if(Math.hypot(s[0]-x,s[1]-y)<26){subk(id);return}}}};
 cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>ptrs.delete(e.pointerId));
 cv.addEventListener('wheel',e=>{e.preventDefault();user.zoom=Math.max(.35,Math.min(2.2,user.zoom*(1+e.deltaY*.0012)))},{passive:false});
 onShow.peta=()=>requestAnimationFrame(()=>{size();setAct(act);if(!raf){last=0;raf=requestAnimationFrame(frame)}});
 calcWS();setAct(0);
})();
