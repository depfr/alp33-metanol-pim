/* ============ DATA (Laporan FS V42) ============ */
const DATA={
 proyek:{kapasitas_mtpa:1,produksi_stabil_kt:900,capex_acuan:1050,capex_pembanding:1100,capex_pim:1050,gas_mmbtu_per_t:30,fid:"Des 2027",cod:"Mei 2031",umur_tahun:25,wacc_ambang:.10,pasar_rata_siklus:360,netback_acuan:400,gas_acuan:7},
 pasar:{neraca:[{th:2025,kap:.66,lo:1.9,hi:1.9},{th:2027,kap:.66,lo:2.5,hi:2.9},{th:2029,kap:1.66,lo:2.5,hi:2.9},{th:2030,kap:3.66,lo:2.5,hi:2.9},{th:2031,kap:5.66,lo:2.6,hi:3.0}],fame_share:{Sumatra:45,Kalimantan:27,Jawa:26}},
 lokasi:[
  {id:"PIM",nama:"Lhokseumawe (PIM, KEK Arun)",pendek:"Lhokseumawe",lat:5.23,lon:97.05,tipe:"Brownfield",gas:"Blok South Andaman (Tangkulo ±300 MMSCFD; Mubadala Energy)",status_gas:"MoU penjajakan PI–Mubadala (21 Mei 2025), tidak mengikat volume, harga, maupun tanggal. PLN 160 MMSCFD sudah PJBG; sisa 140 MMSCFD diarahkan ke pembeli petrokimia lain @US$9 (Okt 2026).",skor:3.49,jarak_fame_km:1519,fame_1500km:49,g1:"Lolos bersyarat (didahulukan)",ok:true},
  {id:"BTG",nama:"Bontang (Pupuk Kaltim, KIE)",pendek:"Bontang",lat:.17,lon:117.48,tipe:"Brownfield",gas:"Cekungan Kutai: North Hub ENI, Geliga/Gula",status_gas:"Target ±80 MMSCFD (SKK Migas, Mei 2026), di bawah kebutuhan; belum ada dokumen dengan penjual.",skor:3.65,jarak_fame_km:1199,fame_1500km:66,g1:"Lolos bersyarat (alternatif)",ok:true},
  {id:"FFK",nama:"Fakfak (KI Pupuk Fakfak)",pendek:"Fakfak",lat:-2.92,lon:132.3,tipe:"Greenfield",gas:"Blok Kasuri",status_gas:"102 BBTUD sudah dikontrakkan untuk pabrik amonia-urea.",skor:1.82,jarak_fame_km:2774,fame_1500km:2,g1:"Gugur G1",ok:false},
  {id:"YMD",nama:"Pulau Yamdena (Tanimbar)",pendek:"Yamdena",lat:-7.98,lon:131.3,tipe:"Greenfield",gas:"Blok Masela, Lapangan Abadi",status_gas:"150 MMSCFD untuk amonia-urea (perjanjian jual beli gas 28 Okt 2026).",skor:1.45,jarak_fame_km:2652,fame_1500km:2,g1:"Gugur G1",ok:false}],
 skor_subkriteria:{"A1 Kepastian gas (20)":[3,2,1,1],"A2 Harga gas/HGBT (5)":[2,2,3,3],"A3 Jadwal gas vs COD (5)":[4,3,2,1],"B1 Jarak ke FAME (12)":[4,5,1,2],"B2 Posisi kompetitif (8)":[4,2,2,2],"C1 Status lahan (8)":[4,4,2,1],"C2 Tata ruang (8)":[5,5,3,1],"C3 Hutan dan ulayat (4)":[4,4,2,1],"D1 Dermaga (6)":[4,5,2,1],"D2 Air dan listrik (4)":[3,4,1,1],"D3 Sinergi kompleks (5)":[4,5,2,2],"E1 Gempa/tsunami (5)":[3,5,3,2],"E2 Banjir/geoteknik (5)":[2,4,2,2],"E3 Sosial/ESG (5)":[2,4,2,1]},
 skenario:[
  {nama:"Jalan Mulus",kode:"Gas terjamin · pasar ketat",gas:6.5,nb:450,gasR:"6,0–6,5",nbR:"450–480",npv:"−14 s.d. +215",irr:"9,8–12,4%",npvK:"+106 s.d. +378",irrK:"11,3–14,4%",be:"438–453",beK:"417–432",aksi:"Lanjut ke FID",respons:"Lanjutkan ke FID; kaji perluasan di PIM sebagai keputusan terpisah.",c:"#3daa4a"},
  {nama:"Pasar Sesak",kode:"Gas terjamin · pasar kelebihan pasokan",gas:6.5,nb:360,gasR:"6,0–6,5",nbR:"300–360",npv:"−809 s.d. −394",irr:"negatif s.d. 4,6%",npvK:"−809 s.d. −347",irrK:"negatif s.d. 5,2%",be:"438–453",beK:"417–432",aksi:"Lanjut hanya dengan offtake panjang",respons:"Lanjutkan hanya dengan offtake jangka panjang dan biaya sampai pembeli terendah; rencanakan saluran ekspor sebelum FID.",c:"#f5b700"},
  {nama:"Terganjal Gas",kode:"Gas langka/mahal · pasar ketat",gas:9,nb:450,gasR:"9,0",nbR:"450–480",npv:"−399 s.d. −246",irr:"4,6–6,8%",npvK:"−351 s.d. −170",irrK:"5,2–7,8%",be:"529",beK:"508",extra:"bila COD mundur 2 th & utilisasi 80%: −559 s.d. −448 / 2,8–4,6%",extraK:"bila COD mundur 2 th & utilisasi 80%: −533 s.d. −400 / 3,1–5,2%",aksi:"Tahan FID sampai PJBG ≤HGBT",respons:"Tahan FID sampai perjanjian gas pada atau di bawah HGBT ditandatangani; LNG via Arun hanya bila keekonomiannya tetap terpenuhi.",c:"#e87722"},
  {nama:"Terdampar",kode:"Gas langka/mahal · pasar kelebihan pasokan",gas:9,nb:360,gasR:"9,0",nbR:"300–360",npv:"−1.298 s.d. −909",irr:"negatif",npvK:"Tidak berubah",irrK:"",noteK:"tidak ada laba kena pajak selama masa pembebasan",be:"529",beK:"508",extra:"bila COD mundur 2 th & utilisasi 80%: −1.232 s.d. −946 / negatif",aksi:"Tunda atau batalkan",respons:"Tunda atau batalkan; pertahankan tapak PIM dan opsi gas dengan biaya rendah sampai kondisi berubah.",c:"#e5484d"}],
 uji:[{n:"Uji 1",t:"NPV > 0 pada skenario gas terjamin",s:"Belum lolos",c:"#ef7a64",d:"Pasar Sesak negatif pada setiap harga gas dalam kisi, bahkan dengan floor US$400/t dan PPh 10 tahun."},{n:"Uji 2",t:"Kerugian Terdampar dapat dihindari",s:"Lewat syarat pra-FID",c:"#f2b75a",d:"Syarat pra-FID Subbab 12.3 harus menjauhkan modal dari kondisi Terdampar."},{n:"Uji 3",t:"Modal tidak masuk saat Terganjal Gas",s:"Syarat gas sebelum FID",c:"#8bd66a",d:"Syarat gas Subbab 12.3 dipenuhi sebelum FID."}],
 dasar:{nama:"Kasus dasar Bab 11 (acuan)",gasR:"7,0",nbR:"400",npv:"−345",irr:"5,4%",npvK:"−288",irrK:"6,1%",be:"468",beK:"448"},
 syarat_fid:["<b>Gas terikat.</b> PJBG ≥20 tahun, 85–100 MMSCFD, ≤US$6,5/MMBtu atau terindeks harga metanol, dengan gas guardrail untuk pupuk.","<b>Offtake terikat.</b> Take-or-pay ≥10 tahun untuk ≥60% volume, netback ≥US$453–468/t.","<b>Biaya tervalidasi.</b> Estimasi CAPEX Kelas 3 dan penawaran EPCC lump-sum turnkey ≤US$1.050 juta, termasuk bukti penghematan fasilitas bersama PIM.","<b>Tapak dan insentif pasti.</b> Persil di dalam delineasi KEK Arun, fasilitas PPh KEK disetujui (lolos uji Tax Opinion GMT sebelum Gerbang 2, Bab 10), dan alas hak lahan dapat dijaminkan dengan tenor ≥30 tahun.","<b>Pendanaan sehat.</b> Mitra JV dan pemberi pinjaman berkomitmen; DSCR proyeksi ≥1,3× dengan masa tenggang atau dukungan sponsor; NPV ≥0 pada WACC yang disetujui."],
 gerbang:[{nama:"Gerbang 1",waktu:"Mar 2027",syarat:"HoA gas ≥85 MMSCFD; persil di dalam delineasi KEK Arun; MoU mitra JV; permohonan HGBT diajukan",gagal:"Jalankan pekerjaan setara di Bontang"},{nama:"Gerbang 2",waktu:"Jun 2027",syarat:"Term sheet PJBG (≤US$6,5 atau terindeks; tenor ≥20 th); HoA offtake ≥60%; licensor terpilih; SPV dibentuk",gagal:"Alihkan ke Bontang atau beralih ke opsi C"},{nama:"Gerbang 3 (FID)",waktu:"Des 2027",syarat:"PJBG dan take-or-pay ditandatangani; EPCC ≤US$1.050 juta; NPV ≥0 dan IRR ≥10%; DSCR ≥1,3×; AMDAL",gagal:"Tunda FID; hentikan bila skenario Terdampar terjadi"},{nama:"COD",waktu:"Mei 2031",syarat:"Konstruksi ±40 bulan; umur ekonomi 25 tahun"}],

 impas:{"7,00":{c1100:476,c1050:468,kek:448},"6,50":{c1100:461,c1050:453,kek:432},"6,00":{c1100:446,c1050:438},"9,00":{c1100:537,c1050:529}}
};

/* ============ TABEL 12.9 V42: satu tampilan skenario untuk semua modul ============ */
function tabel129(o={}){const sk=DATA.skenario,d=DATA.dasar;
 const nv=(n,r)=>`<b>${n}</b>${r?` <span class="t9i">/ ${r}</span>`:''}`;
 const row=(s,i)=>`<tr${o.klik&&i!=null?` data-t9="${i}" class="t9c"`:''}><td><b style="color:${s.c||'#cfe1ff'}">${s.nama}</b>${s.kode?`<br><span class="mute" style="font-size:12px">${s.kode}</span>`:''}</td><td>${s.gasR}</td><td>${s.nbR}</td><td class="t9f">${nv(s.npv,s.irr)}${s.extra?`<div class="t9x">${s.extra}</div>`:''}</td><td class="t9f k">${nv(s.npvK,s.irrK)}${s.noteK?`<div class="t9x">${s.noteK}</div>`:''}${s.extraK?`<div class="t9x">${s.extraK}</div>`:''}</td>${o.impas===false?'':`<td>${s.be} / ${s.beK}</td>`}${o.respons?`<td style="text-align:left;min-width:220px">${s.respons||'—'}</td>`:''}</tr>`;
 return `<div class="t9w"><table class="t9"><thead><tr><th>Skenario</th><th>Gas (US$/MMBtu)</th><th>Netback (US$/t)</th><th class="t9f">NPV 10% (juta US$) / IRR:<br>tanpa insentif</th><th class="t9f k">NPV 10% (juta US$) / IRR:<br>dengan pembebasan PPh 10 tahun</th>${o.impas===false?'':'<th>Netback impas (US$/t)¹</th>'}${o.respons?'<th>Respons strategis (Tabel 12.11)</th>':''}</tr></thead><tbody>${sk.map((s,i)=>row(s,i)).join('')}${row({...d,c:'#cfe1ff'},null)}</tbody></table></div><p class="src">Tabel 12.9 Laporan FS V42: dihitung dengan model keuangan Bab 11 (Subbab 11.6 dan perhitungan tambahan). ¹ Ditulis tanpa / dengan pembebasan PPh. Pembebasan PPh hanya berlaku bila tapak di dalam delineasi KEK Arun (R19) dan proyek punya laba kena pajak.${o.klik?' Ketuk sel NPV untuk menerapkannya ke simulator.':''}</p>`}

/* ============ Kuadran skenario 2×2 (Bab 12, Tabel 12.9 V42) ============ */
function skenario2x2(o={}){const sk=DATA.skenario,by=n=>sk.findIndex(s=>s.nama===n),d=DATA.dasar;
 const col=v=>/^\+|^Tidak/.test(v)?(v[0]==='+'?'#8bd66a':'#c9d3e6'):(/\+/.test(v)?'#f2b75a':'#ef7a64');
 const nb=(i,k)=>{const s=sk[i],v=k?s.npvK:s.npv,r=k?s.irrK:s.irr,lab=k?'NPV 10% · bebas PPh 10 th':'NPV 10% · tanpa insentif';
  return `<div class="q2n${k?' k':''}"${o.klik?` data-q2="${i}" data-k="${k?1:0}" role="button" tabindex="0"`:''}><small>${lab}</small><b style="color:${col(v)}">${v}</b><span>${r?'IRR '+r:(s.noteK||'')}</span>${(k?s.extraK:s.extra)?`<em>${(k?s.extraK:s.extra).replace('bila COD mundur 2 th & utilisasi 80%','COD mundur 2 th, utilisasi 80%')}</em>`:''}</div>`};
 const card=n=>{const i=by(n),s=sk[i];return `<article class="q2c" style="--c:${s.c}"><h4>${s.nama}</h4><p class="q2k">${s.kode}</p><p class="q2s"><b>Syarat:</b> Gas US$${s.gasR} · netback US$${s.nbR}/t</p><div class="q2v">${nb(i,0)}${nb(i,1)}</div><p class="q2a">→ ${s.aksi}</p></article>`};
 return `<div class="q2w"><div class="q2"><div class="q2m"><div class="q2g"><div class="q2y"><span>Gas terjamin</span></div>${card('Pasar Sesak')}${card('Jalan Mulus')}<div class="q2y"><span>Gas mahal</span></div>${card('Terdampar')}${card('Terganjal Gas')}</div><div class="q2x"><span>← kelebihan pasokan</span><b>Pasar metanol</b><span>ketat →</span></div></div>
 <aside class="q2t"><h5>Tiga uji investasi</h5>${DATA.uji.map(u=>`<div class="q2u"><p><b style="color:${u.c}">${u.n}</b> · ${u.t}</p><span class="q2p" style="background:${u.c}">${u.s}</span><small>${u.d}</small></div>`).join('')}</aside></div></div>
 <p class="src">NPV dalam US$ juta, diskonto 10%. Bebas PPh = pembebasan PPh badan 10 tahun bila tapak di KEK Arun. Acuan kasus dasar (gas 7, netback 400): ${d.npv} / ${d.irr} → ${d.npvK} / ${d.irrK}. Sumber: Bab 12, Tabel 12.9 dan Gate Review Subbab 12.2.5.${o.klik?' Ketuk angka NPV untuk menerapkannya ke simulator.':''}</p>`}

/* ============ MODEL ARUS KAS BAB 11 (V42, tervalidasi) ============ */
// gas US$/MMBtu · nb netback US$/t · capex US$ jt · kek=pembebasan PPh 10 th (2 = tergerus GMT 15%, Bab 10 V42) · int MMBtu/t · r diskonto · life umur operasi
// ekspor: porsi volume dijual ekspor pada nbEx (Subbab 11.7)
function model({gas=7,nb=400,capex=1050,kek=false,delay=0,stabil=900,int=30,r=.10,life=25,ekspor=0,nbEx=350}={}){
 const cf=[-capex*.20,-capex*.45,-capex*.35];
 for(let i=0;i<delay;i++)cf.push(0);
 const dep=capex/20;let wcPrev=0;const rows=[];
 const nbEff=nb*(1-ekspor)+nbEx*ekspor;
 for(let y=1;y<=life;y++){
  const v=y===1?700*stabil/900:y===2?850*stabil/900:stabil; // rampa ikut utilisasi (Tabel 12.9: COD mundur & utilisasi 80%)
  const rev=v*nbEff/1000;
  const opex=v*(gas*int+35)/1000+30;
  const ebitda=rev-opex;
  const d=y<=20?dep:0;
  let tax=Math.max(0,(ebitda-d)*.22);
  if(kek&&y<=10)tax=kek===2?Math.max(0,(ebitda-d)*.15):0;
  const wc=.08*rev,dwc=wc-wcPrev;wcPrev=wc;
  let fcf=ebitda-tax-11-dwc;
  if(y===life)fcf+=wc;
  cf.push(fcf);rows.push({y,v,rev,opex,ebitda,tax,dwc:y===life?dwc-wc:dwc,fcf});
 }
 const npv=cf.reduce((s,c,t)=>s+c/Math.pow(1+r,t),0);
 return{cf,npv,rows};
}
const npvAt=(cf,r)=>cf.reduce((s,c,t)=>s+c/Math.pow(1+r,t),0);
function irr(cf){let lo=-.5,hi=.5;if(npvAt(cf,lo)*npvAt(cf,hi)>0)return NaN;for(let i=0;i<80;i++){const m=(lo+hi)/2;npvAt(cf,lo)*npvAt(cf,m)<=0?hi=m:lo=m}return(lo+hi)/2}
function impas(p){let lo=200,hi=900;for(let i=0;i<60;i++){const m=(lo+hi)/2;model({...p,nb:m}).npv<0?lo=m:hi=m}return(lo+hi)/2}
function payback(cf){let c=0;for(let t=0;t<cf.length;t++){const p=c;c+=cf[t];if(c>=0&&t>0)return t-1+(-p)/cf[t]}return NaN}
/* uji wajib: angka Bab 11 V42 */
(()=>{const T=[[{},-345.00],[{kek:true},-287.61],[{capex:1100},-386.05],[{capex:945},-258.80],[{gas:6.3},-237.43],[{nb:440},-142.00],[{life:20},-378.31],[{gas:6,nb:480},214.68],[{gas:9,nb:480},-246.33],[{nb:450,kek:true},14.39],[{kek:2},-326.7],[{nb:450,kek:2},-57.6],[{gas:6.5,nb:450,kek:true},105.7],[{gas:6.5,nb:452.84},0],[{gas:9,nb:450,delay:2,stabil:800},-559],[{gas:9,nb:480,delay:2,stabil:800,kek:true},-400],[{gas:9,nb:360,delay:2,stabil:800},-946],[{nb:467.98},0]];
 T.forEach(([p,e])=>{const v=model(p).npv;console.log((Math.abs(v-e)<=.5?'LULUS':'GAGAL'),JSON.stringify(p),v.toFixed(2),'harapan',e)});
 console.log('IRR kasus dasar',(irr(model().cf)*100).toFixed(2)+'% (harapan 5,41%)')})();

/* ============ util ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=(n,d=0)=>(n<0?'−':'')+Math.abs(n).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const usd=n=>(n<0?'−':'+')+'US$'+fmt(Math.abs(n))+' jt';
const pct=x=>isNaN(x)?'negatif':fmt(x*100,2)+'%';
const S={gas:7,nb:400,capex:1050,kek:false,delay:0,stabil:900,int:30,r:.10,life:25,ekspor:0,fid:[false,false,false,false,false]};
const VIEWS=['beranda','kerangka','presentasi','simulator','risiko','strategi','peta','eksplorasi','qa','laporan'];
const onShow={};
// Bab 7 = Peta 3D, Bab 11 = Perhitungan Keuangan, Bab 12 = Simulator Risiko, Bab 13 = Strategic Thinking
const ALIAS={peta:'bab-7',keu:'bab-11',risiko:'bab-12',strategi:'bab-13'},EMBV={'bab-7':'peta','bab-12':'risiko','bab-13':'strategi'};
function show(v){let ank=null;if(ALIAS[v]&&document.getElementById('emb-'+v))v=ALIAS[v];if(!VIEWS.includes(v)&&!(/^bab-\d+$/.test(v)&&document.getElementById('v-'+v)))v='beranda';$$('.view').forEach(e=>e.classList.toggle('act',e.id==='v-'+v));for(const[b,m]of Object.entries(EMBV)){const e=document.getElementById('v-'+m);if(e&&!e.classList.contains('view'))e.classList.toggle('act',b===v)}$$('.nav a').forEach(a=>a.classList.toggle('act',a.dataset.v===v||(/^bab-/.test(v)&&a.dataset.v==='bab')));if(onShow[v])onShow[v]();if(EMBV[v]&&onShow[EMBV[v]]&&document.getElementById('emb-'+EMBV[v]))onShow[EMBV[v]]();const ae=ank&&document.getElementById(ank);if(ae)requestAnimationFrame(()=>ae.scrollIntoView());else window.scrollTo({top:0});const a=$(`.nav a[data-v=${v}]`);if(a)a.scrollIntoView({inline:'center',block:'nearest'});}
function go(v,params){if(params){Object.assign(S,params);if(window.simSync)simSync()}if(location.hash==='#'+v)show(v);else location.hash=v}
window.addEventListener('hashchange',()=>show(location.hash.slice(1)));
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){e.preventDefault();go(b.dataset.go)}});
function countUp(el,to,fn,ms=900){const from=+el.dataset.v||0;el.dataset.v=to;const t0=performance.now();const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;const step=t=>{const k=reduce?1:Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=fn(from+(to-from)*e);if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}

/* ============ BERANDA ============ */
(()=>{
 const base=model(),ir=irr(base.cf);
 const K=[[base.npv,v=>'−US$'+fmt(Math.abs(v))+' jt','NPV kasus dasar (diskonto 10%, netback US$400/t, gas US$7)'],[ir*100,v=>fmt(v,2)+'%','IRR proyek (CAPEX US$1.050 jt), di bawah ambang 10%'],[impas({}),v=>'US$'+fmt(v)+'/t','Netback impas; rata-rata siklus pasar ±US$360/t'],[0,v=>'0 MMSCFD','Gas terkontrak untuk metanol; baru MoU penjajakan']];
 if($('#homeKpi'))$('#homeKpi').innerHTML=K.map((k,i)=>`<div class="kpi"><b id="hk${i}">0</b><small>${k[2]}</small></div>`).join('');
 onShow.beranda=()=>K.forEach((k,i)=>{const el=$('#hk'+i);if(!el)return;el.dataset.v=0;countUp(el,k[0],k[1],1300)});
 const A=[['Strategis','Layak','Masuk peta jalan PI 2026–2029; substitusi impor ±US$400 juta','g'],['Teknis & lokasi','Layak','Teknologi matang (30 MMBtu/t); PIM didahulukan, Bontang alternatif','g'],['Pasar','Bersyarat','Celah impor nyata, tetapi bisa tertutup setelah 2030','w'],['Gas','Belum','MoU tanpa volume; sisa gas Andaman diberitakan ±US$9','b'],['Keuangan','Belum','NPV −US$345 jt; IRR 5,41%; impas US$468/t; DSCR th-1 ±0,55×','b']];
 if($('#homeAspek'))$('#homeAspek').innerHTML=A.map(a=>`<div class="pill ${a[3]==='g'?'':a[3]}"><span class="st">${a[1]}</span><h4>${a[0]}</h4><p>${a[2]}</p></div>`).join('');
 const M=[['kerangka','Kerangka Pikir','Empathize → Define → Ideate → Validate: benang merah A–D ke syarat FID','#f37021','#fbac40',1,0,'Menu'],['presentasi','Presentasi','Interactive Presentation (ITB) dan Graphic and Data Based, dengan mode presenter','#0a9a48','#8bc53f',0,0,'Menu'],['simulator','Simulator FID','Geser harga gas, netback, CAPEX, KEK dan GMT: kapan NPV menjadi positif?','#f7b52a','#f9ec31',0,0,'Menu'],['eksplorasi','Game Keputusan','Jadi direktur proyek: pilih lokasi, kontrak, pasar, lalu jalankan pabrik 25 tahun','#2fa84f','#6fd0ff',0,0,'Menu'],['qa','Tanya Jawab','Pertanyaan yang mungkin diajukan penguji, dengan jawaban tim','#7d8fd6','#c3cdf7',0,0,'Menu'],['laporan','Laporan V42','Sampul, unduhan PDF 188 hlm., dan pembaca halaman yang terhubung ke setiap bab','#1f7fc4','#f5b700',0,0,'Menu'],['peta','Peta 3D','11 babak: jendela impor, rute kapal, aliran gas Andaman, tapak PIM','#1f7fc4','#29a8e0',0,0,'Bab 7'],['keu','Perhitungan Keuangan','Sebelas langkah dari CAPEX dan arus kas sampai NPV, IRR, dan titik impas','#3daa4a','#9be3a6',0,0,'Bab 11'],['risiko','Simulator Risiko','20 risiko, heat map sebelum–sesudah mitigasi, skenario, Monte Carlo','#e85d14','#fbb35a',0,0,'Bab 12'],['strategi','Strategic Thinking','Tujuh I: lingkar R1/B1, bobot opsi A–D, peta jalan 2045, gerbang 2027','#0a9a48','#6fd0ff',0,0,'Bab 13']];
 $('#homeMods').innerHTML=M.map(m=>`<button class="mod${m[5]?' ring':''}${m[6]?' wide':''}" data-go="${m[0]}" style="--c:${m[3]};--c2:${m[4]}"><i class="sph"></i><em class="mtag${m[7]==='Menu'?'':' in'}">${m[7]}</em><b>${m[1]}</b><span>${m[2]}</span></button>`).join('');
 const R=[['Des 2026','Studi kelayakan','#24a3dd','#6fd0ff',1],['Mar 2027','Gerbang 1: HoA gas, persil KEK','#24a3dd','#6fd0ff'],['Jun 2027','Gerbang 2: PJBG, offtake, lokasi final','#2fa84f','#8bc53f'],['Des 2027','FID: NPV ≥0, DSCR ≥1,3×','#f7b52a','#f9ec31'],['2028–2030','EPCC LSTK ±40 bulan','#f37021','#fbac40'],['Mei 2031','COD 1 Mtpa','#f37021','#fbac40']];
 if($('#homeRoad'))$('#homeRoad').innerHTML=R.map(r=>`<div class="${r[4]?'now':''}" style="--c:${r[2]};--c2:${r[3]}"><i></i><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
 // molekul navigasi bergaya logo Pupuk Indonesia
 const s=.385,ox=70,oy=15,P=(x,y)=>[ox+x*s,oy+y*s];
 const N=[{k:'ring',c:[640,100],r:98,go:'kerangka',t:'Keputusan',d:'Go bersyarat · 5 syarat FID',lx:1},
  {k:'blue',c:[537,340],r:122,go:'peta',t:'Gas Andaman',d:'±91 BBTUD · belum terikat',lx:1},
  {k:'yel',c:[122,519],r:122,go:'simulator',t:'Pasar B50',d:'Impas US$468/t · simulasikan',lx:0},
  {k:'grn',c:[447,692],r:194,go:'presentasi',t:'Metanol 1 Mtpa',d:'PIM · KEK Arun · COD Mei 2031',lx:1},
  {k:'org',c:[617,1013],r:122,go:'risiko',t:'Risiko',d:'4 tetap Tinggi setelah mitigasi',lx:1}];
 const G={blue:['#2bb0e6','#1f7fc4'],yel:['#f9ec31','#f7b52a'],grn:['#8bc53f','#0a9a48'],org:['#fbac40','#f26f21']};
 const bonds=[[[600,190],[578,240],'#f07f33',22],[[495,455],[470,520],'#1a7fc0',24],[[230,560],[290,580],'#f9b54a',24],[[520,860],[550,925],'#f26f21',24]];
 // molekul navigasi tidak lagi tampil di hero (diganti video); dirender ke SVG lepas agar kode lain tetap aman
 const svg=$('#mol')||document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.innerHTML=`<defs>${Object.entries(G).map(([k,v])=>`<radialGradient id="mg${k}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${v[0]}"/><stop offset="1" stop-color="${v[1]}"/></radialGradient>`).join('')}<radialGradient id="mgl" cx="35%" cy="28%" r="40%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><filter id="mgs" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#000" flood-opacity=".35"/></filter></defs>
  <g fill="none" stroke="rgba(255,255,255,.07)"><circle cx="242" cy="281" r="150"/><circle cx="242" cy="281" r="205" stroke-dasharray="2 8"><animateTransform attributeName="transform" type="rotate" from="0 242 281" to="360 242 281" dur="90s" repeatCount="indefinite"/></circle></g>
  <g id="molp">
  ${bonds.map(([a,b,c,w])=>{const p1=P(...a),p2=P(...b);return `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${c}" stroke-width="${w*s}" stroke-linecap="round"/>`}).join('')}
  ${[[P(537,340),P(447,692)],[P(122,519),P(447,692)],[P(447,692),P(617,1013)],[P(640,100),P(537,340)]].map(([a,b],i)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-dasharray="3 10" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="0" to="${i%2?26:-26}" dur="1.6s" repeatCount="indefinite"/></line>`).join('')}
  ${N.map((n,i)=>{const [x,y]=P(...n.c),r=n.r*s;const lab=n.lx?`<g class="lbl"><text x="${x+r+12}" y="${y-2}" font-family="Poppins" font-weight="700" font-size="17" fill="#fff">${n.t}</text><text x="${x+r+12}" y="${y+16}" font-family="Fira Sans" font-size="12.5" fill="#c6d3e8">${n.d}</text></g>`:`<g class="lbl"><text x="${x}" y="${y-r-26}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="17" fill="#fff">${n.t}</text><text x="${x}" y="${y-r-10}" text-anchor="middle" font-family="Fira Sans" font-size="12.5" fill="#c6d3e8">${n.d}</text></g>`;
   const body=n.k==='ring'?`<circle cx="${x}" cy="${y}" r="${r-4}" fill="rgba(10,26,60,.35)" stroke="#f07f33" stroke-width="${22*s+1}"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#mg${n.k})" filter="url(#mgs)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#mgl)"/>`;
   return `<g class="nd" data-go="${n.go}" tabindex="0" role="button" aria-label="${n.t}: ${n.d}" style="transform-origin:${x}px ${y}px"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${i%2?-6:6};0 0" dur="${5+i*.7}s" repeatCount="indefinite"/>${body}${n.k==='grn'?`<text x="${x}" y="${y+9}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="25" fill="#fff" opacity=".95">CH₃OH</text>`:''}</g>${lab}</g>`}).join('')}
  ${[0,1,2,3,4,5].map(i=>`<circle r="${3+i%3}" fill="${['#6fd0ff','#f9ec31','#fbac40','#8bc53f'][i%4]}" opacity=".85"><animateMotion dur="${9+i*2}s" repeatCount="indefinite" begin="${-i*1.7}s" path="M ${242+150} 281 a 150 150 0 1 1 -300 0 a 150 150 0 1 1 300 0"/></circle>`).join('')}
  </g>`;
 svg.querySelectorAll('.nd').forEach(g=>g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(g.dataset.go)}}));
 const hero=$('#mol')&&$('.hero');if(hero&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;$('#molp').setAttribute('transform',`translate(${dx*-14} ${dy*-10})`)});
})();
