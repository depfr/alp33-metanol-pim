/* ============ DATA (Laporan FS V55) ============ */
const DATA={
 proyek:{kapasitas_mtpa:1,produksi_stabil_kt:900,capex_acuan:1000,capex_pembanding:1100,capex_pim:1000,gas_mmbtu_per_t:30,fid:"Des 2027",cod:"Mei 2031",umur_tahun:25,wacc_ambang:.10,pasar_rata_siklus:360,netback_acuan:450,gas_acuan:6.5},
 pasar:{neraca:[{th:2025,kap:.66,lo:1.9,hi:1.9},{th:2027,kap:.66,lo:2.5,hi:2.9},{th:2029,kap:1.66,lo:2.5,hi:2.9},{th:2030,kap:3.66,lo:2.5,hi:2.9},{th:2031,kap:5.66,lo:2.6,hi:3.0}],fame_share:{Sumatra:45,Kalimantan:27,Jawa:26}},
 lokasi:[
  {id:"PIM",nama:"Lhokseumawe (PIM, KEK Arun)",pendek:"Lhokseumawe",lat:5.23,lon:97.05,tipe:"Brownfield",gas:"Blok South Andaman (Tangkulo ±300 MMSCFD; Mubadala Energy)",status_gas:"MoU penjajakan PI–Mubadala (21 Mei 2025), tidak mengikat volume, harga, maupun tanggal. PLN 160 MMSCFD sudah PJBG; sisa 140 MMSCFD diarahkan ke pembeli petrokimia lain @US$9 (Okt 2026).",skor:3.49,jarak_fame_km:1519,fame_1500km:49,g1:"Lolos bersyarat (didahulukan)",ok:true},
  {id:"BTG",nama:"Bontang (Pupuk Kaltim, KIE)",pendek:"Bontang",lat:.17,lon:117.48,tipe:"Brownfield",gas:"Cekungan Kutai: North Hub ENI, Geliga/Gula",status_gas:"Target ±80 MMSCFD (SKK Migas, Mei 2026), di bawah kebutuhan; belum ada dokumen dengan penjual.",skor:3.65,jarak_fame_km:1199,fame_1500km:66,g1:"Lolos bersyarat (alternatif)",ok:true},
  {id:"FFK",nama:"Fakfak (KI Pupuk Fakfak)",pendek:"Fakfak",lat:-2.92,lon:132.3,tipe:"Greenfield",gas:"Blok Kasuri",status_gas:"102 BBTUD sudah dikontrakkan untuk pabrik amonia-urea.",skor:1.82,jarak_fame_km:2774,fame_1500km:2,g1:"Gugur G1",ok:false},
  {id:"YMD",nama:"Pulau Yamdena (Tanimbar)",pendek:"Yamdena",lat:-7.98,lon:131.3,tipe:"Greenfield",gas:"Blok Masela, Lapangan Abadi",status_gas:"150 MMSCFD untuk amonia-urea (perjanjian jual beli gas 28 Okt 2026).",skor:1.45,jarak_fame_km:2652,fame_1500km:2,g1:"Gugur G1",ok:false}],
 skor_subkriteria:{"A1 Kepastian gas (20)":[3,2,1,1],"A2 Harga gas/HGBT (5)":[2,2,3,3],"A3 Jadwal gas vs COD (5)":[4,3,2,1],"B1 Jarak ke FAME (12)":[4,5,1,2],"B2 Posisi kompetitif (8)":[4,2,2,2],"C1 Status lahan (8)":[4,4,2,1],"C2 Tata ruang (8)":[5,5,3,1],"C3 Hutan dan ulayat (4)":[4,4,2,1],"D1 Dermaga (6)":[4,5,2,1],"D2 Air dan listrik (4)":[3,4,1,1],"D3 Sinergi kompleks (5)":[4,5,2,2],"E1 Gempa/tsunami (5)":[3,5,3,2],"E2 Banjir/geoteknik (5)":[2,4,2,2],"E3 Sosial/ESG (5)":[2,4,2,1]},
 skenario:[
  {nama:"Jalan Mulus",kode:"Gas terjamin · pasar ketat",gas:5,nb:480,gasR:"5,0",nbR:"480",npv:"+409",irr:"14,7%",npvK:"+605",irrK:"17,1%",be:"399",beK:"380",aksi:"Lanjut ke FID",respons:"Lanjutkan ke FID; kaji perluasan di PIM sebagai keputusan terpisah.",c:"#14804a"},
  {nama:"Pasar Sesak",kode:"Gas terjamin · pasar kelebihan pasokan",gas:5,nb:380,gasR:"5,0",nbR:"380",npv:"−98",irr:"8,7%",npvK:"+1",irrK:"10,0%",be:"399",beK:"380",aksi:"Lanjut hanya dengan offtake panjang",respons:"Lanjutkan hanya dengan offtake jangka panjang dan biaya sampai pembeli terendah; rencanakan saluran ekspor sebelum FID.",c:"#a35f00"},
  {nama:"Terganjal Gas",kode:"Gas langka/mahal · pasar ketat",gas:7,nb:480,gasR:"7,0",nbR:"480",npv:"+102",irr:"11,2%",npvK:"+239",irrK:"13,0%",be:"460",beK:"440",extra:"bila COD mundur 2 th & utilisasi 80%: −180 / 8,0%",extraK:"bila COD mundur 2 th & utilisasi 80%: −87 / 9,0%",aksi:"Tahan FID sampai PJBG ≤HGBT",respons:"Tahan FID sampai perjanjian gas yang pasti pada atau di bawah harga HGBT ditandatangani; jembatani dengan LNG melalui Arun hanya bila keekonomiannya tetap terpenuhi.",c:"#a35f00"},
  {nama:"Terdampar",kode:"Gas langka/mahal · pasar kelebihan pasokan",gas:7,nb:380,gasR:"7,0",nbR:"380",npv:"−405",irr:"4,1%",npvK:"−365",irrK:"4,7%",be:"460",beK:"440",extra:"bila COD mundur 2 th & utilisasi 80%: −553 / 2,4%",extraK:"bila COD mundur 2 th & utilisasi 80%: −531 / 2,7%",aksi:"Tunda atau batalkan",respons:"Tunda atau batalkan; pertahankan tapak PIM dan opsi gas dengan biaya rendah sampai kondisi berubah.",c:"#c2362f"}],
 uji:[{n:"Uji 1",t:"NPV > 0 pada skenario gas terjamin",s:"Belum lolos tanpa insentif",c:"#c2362f",d:"Pasar Sesak −US$98 juta (IRR 8,7%) karena netback US$380/t di bawah impas US$399/t; dengan PPh 10 tahun hanya impas (+US$1 juta)."},{n:"Uji 2",t:"Kerugian Terdampar dapat dihindari",s:"Lewat syarat pra-FID",c:"#a35f00",d:"Terdampar negatif dengan maupun tanpa insentif (hingga −US$553 juta); syarat pra-FID harus menjauhkan modal."},{n:"Uji 3",t:"Modal tidak masuk saat Terganjal Gas",s:"Syarat gas sebelum FID",c:"#14804a",d:"Positif bila tepat waktu (+US$102 juta), negatif bila COD mundur 2 tahun (−US$180 juta)."}],
 dasar:{nama:"Kasus dasar Bab 11 (acuan)",gasR:"6,5",nbR:"450",npv:"+27",irr:"10,3%",npvK:"+150",irrK:"11,9%",be:"445",beK:"425"},
 syarat_fid:["<b>Gas terikat.</b> PJBG ≥20 tahun untuk 85–100 MMSCFD pada ≤US$6,5/MMBtu atau terindeks harga metanol, dengan pengaman gas bagi pabrik pupuk.","<b>Offtake terikat.</b> Take-or-pay ≥10 tahun untuk ≥60% volume (split take-or-pay BUMN 540 ribu t) dengan lantai harga ≥US$444,75/t dan target netback US$450/t.","<b>Biaya tervalidasi.</b> CAPEX Kelas 3 ≤US$1.000 juta dan penawaran EPCC LSTK ≤US$750 juta, termasuk efisiensi −US$50 juta dan penghematan fasilitas bersama.","<b>Tapak dan insentif pasti.</b> Persil di dalam delineasi KEK Arun, fasilitas PPh disetujui, dan alas hak lahan dapat dijaminkan.","<b>Pendanaan sehat.</b> Akta SPV JV 55/35/10 dan kredit sindikasi 70% berkomitmen; DSCR ≥1,3×; NPV ≥0 pada WACC yang disetujui."],
 gerbang:[{nama:"Gerbang 1",waktu:"Mar 2027",syarat:"HoA gas ≥85 MMSCFD; persil di dalam delineasi KEK Arun (tax allowance sebagai cadangan); MoU mitra JV 55/35/10; permohonan HGBT diajukan",gagal:"Jalankan pekerjaan setara di Bontang"},{nama:"Gerbang 2",waktu:"Jun 2027",syarat:"Term sheet PJBG (≤US$6,5 atau terindeks; tenor ≥20 th); HoA offtake ≥60% (split take-or-pay 540 ribu t); licensor terpilih; SPV dibentuk; opini pajak KEK",gagal:"Alihkan ke Bontang atau beralih ke opsi C"},{nama:"Gerbang 3 (FID)",waktu:"Des 2027",syarat:"PJBG dan take-or-pay ditandatangani; CAPEX ≤US$1.000 juta (EPCC ≤US$750 juta); NPV ≥0 dan IRR ≥10%; kredit 70% dengan DSCR ≥1,3×; AMDAL",gagal:"Tunda FID; hentikan bila skenario Terdampar terjadi"},{nama:"COD",waktu:"Mei 2031",syarat:"EPCC Jan 2028–Mei 2031 (±40 bulan); uji performa 72 jam; operasi 25 tahun (2031–2056)"}],

 impas:{"7,00":{c1100:476,c1000:459.89,kek:440},"6,50":{c1100:461,c1000:444.75,kek:425},"6,00":{c1000:429.61},"5,00":{c1000:399.33,kek:380},"9,00":{c1100:537,c1000:520.45}}
};

/* ============ TABEL 12.9 V55: satu tampilan skenario untuk semua modul ============ */
function tabel129(o={}){const sk=DATA.skenario,d=DATA.dasar;
 const nv=(n,r)=>`<b>${n}</b>${r?` <span class="t9i">/ ${r}</span>`:''}`;
 const row=(s,i)=>`<tr${o.klik&&i!=null?` data-t9="${i}" class="t9c"`:''}><td><b style="color:${s.c||'#192d44'}">${s.nama}</b>${s.kode?`<br><span class="mute" style="font-size:12px">${s.kode}</span>`:''}</td><td>${s.gasR}</td><td>${s.nbR}</td><td class="t9f">${nv(s.npv,s.irr)}${s.extra?`<div class="t9x">${s.extra}</div>`:''}</td><td class="t9f k">${nv(s.npvK,s.irrK)}${s.noteK?`<div class="t9x">${s.noteK}</div>`:''}${s.extraK?`<div class="t9x">${s.extraK}</div>`:''}</td>${o.impas===false?'':`<td>${s.be} / ${s.beK}</td>`}${o.respons?`<td style="text-align:left;min-width:220px">${s.respons||'—'}</td>`:''}</tr>`;
 return `<div class="t9w"><table class="t9"><thead><tr><th>Skenario</th><th>Gas (US$/MMBtu)</th><th>Netback (US$/t)</th><th class="t9f">NPV 10% (juta US$) / IRR:<br>tanpa insentif</th><th class="t9f k">NPV 10% (juta US$) / IRR:<br>dengan pembebasan PPh 10 tahun</th>${o.impas===false?'':'<th>Netback impas (US$/t)¹</th>'}${o.respons?'<th>Respons strategis (Tabel 12.11)</th>':''}</tr></thead><tbody>${sk.map((s,i)=>row(s,i)).join('')}${row({...d,c:'#192d44'},null)}</tbody></table></div><p class="src">Tabel 12.9 Laporan FS V55: dihitung dengan model keuangan Bab 11 (Subbab 11.6 dan perhitungan tambahan). ¹ Ditulis tanpa / dengan pembebasan PPh. Pembebasan PPh hanya berlaku bila tapak di dalam delineasi KEK Arun (R19) dan proyek punya laba kena pajak.${o.klik?' Ketuk sel NPV untuk menerapkannya ke simulator.':''}</p>`}

/* ============ Kuadran skenario 2×2 (Bab 12, Tabel 12.9 V55) ============ */
function skenario2x2(o={}){const sk=DATA.skenario,by=n=>sk.findIndex(s=>s.nama===n),d=DATA.dasar;
 const col=v=>/^\+|^Tidak/.test(v)?(v[0]==='+'?'#14804a':'#31455b'):(/\+/.test(v)?'#a35f00':'#c2362f');
 const nb=(i,k)=>{const s=sk[i],v=k?s.npvK:s.npv,r=k?s.irrK:s.irr,lab=k?'NPV 10% · bebas PPh 10 th':'NPV 10% · tanpa insentif';
  return `<div class="q2n${k?' k':''}"${o.klik?` data-q2="${i}" data-k="${k?1:0}" role="button" tabindex="0"`:''}><small>${lab}</small><b style="color:${col(v)}">${v}</b><span>${r?'IRR '+r:(s.noteK||'')}</span>${(k?s.extraK:s.extra)?`<em>${(k?s.extraK:s.extra).replace('bila COD mundur 2 th & utilisasi 80%','COD mundur 2 th, utilisasi 80%')}</em>`:''}</div>`};
 const card=n=>{const i=by(n),s=sk[i];return `<article class="q2c" style="--c:${s.c}"><h4>${s.nama}</h4><p class="q2k">${s.kode}</p><p class="q2s"><b>Syarat:</b> Gas US$${s.gasR} · netback US$${s.nbR}/t</p><div class="q2v">${nb(i,0)}${nb(i,1)}</div><p class="q2a">→ ${s.aksi}</p></article>`};
 return `<div class="q2w"><div class="q2"><div class="q2m"><div class="q2g"><div class="q2y"><span>Gas terjamin</span></div>${card('Pasar Sesak')}${card('Jalan Mulus')}<div class="q2y"><span>Gas mahal</span></div>${card('Terdampar')}${card('Terganjal Gas')}</div><div class="q2x"><span>← kelebihan pasokan</span><b>Pasar metanol</b><span>ketat →</span></div></div>
 <aside class="q2t"><h5>Tiga uji investasi</h5>${DATA.uji.map(u=>`<div class="q2u"><p><b style="color:${u.c}">${u.n}</b> · ${u.t}</p><span class="q2p" style="background:${u.c}">${u.s}</span><small>${u.d}</small></div>`).join('')}</aside></div></div>
 <p class="src">NPV dalam US$ juta, diskonto 10%. Bebas PPh = pembebasan PPh badan 10 tahun bila tapak di KEK Arun. Acuan kasus dasar (gas 6,5, netback 450): ${d.npv} / ${d.irr} → ${d.npvK} / ${d.irrK}. Sumber: Bab 12, Tabel 12.9 dan Gate Review Subbab 12.2.5.${o.klik?' Ketuk angka NPV untuk menerapkannya ke simulator.':''}</p>`}

/* ============ MODEL ARUS KAS BAB 11 (V55, tervalidasi) ============ */
// gas US$/MMBtu · nb netback US$/t · capex US$ jt · kek=pembebasan PPh 10 th (2 = tergerus GMT 15%) · int MMBtu/t · r diskonto · life umur operasi
// ekspor: porsi volume dijual ekspor pada nbEx (Subbab 11.7)
function model({gas=6.5,nb=450,capex=1000,kek=false,delay=0,stabil=900,int=30,r=.10,life=25,ekspor=0,nbEx=350}={}){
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
/* uji wajib: angka Bab 11–12 V55 */
(()=>{const T=[[{},26.64],[{kek:true},149.54],[{capex:900},108.73],[{capex:1050},-14.41],[{capex:1100},-55.46],[{gas:7},-50.20],[{gas:9},-357.54],[{nb:360},-430.12],[{nb:495},255.02],[{gas:5.85},126.52],[{life:20},-27.75],[{gas:5,nb:480},409.40],[{gas:5,nb:380},-98.1],[{gas:7,nb:480},102.06],[{gas:7,nb:380},-405.5],[{gas:7,nb:480,delay:2,stabil:800},-180.0],[{gas:7,nb:380,delay:2,stabil:800},-552.8]];
 T.forEach(([p,e])=>{const v=model(p).npv;console.log((Math.abs(v-e)<=.5?'LULUS':'GAGAL'),JSON.stringify(p),v.toFixed(2),'harapan',e)});
 console.log('IRR kasus dasar',(irr(model().cf)*100).toFixed(2)+'% (harapan 10,33%)')})();

/* ============ util ============ */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fmt=(n,d=0)=>(n<0?'−':'')+Math.abs(n).toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
const usd=n=>(n<0?'−':'+')+'US$'+fmt(Math.abs(n))+' jt';
const pct=x=>isNaN(x)?'negatif':fmt(x*100,2)+'%';
const S={gas:6.5,nb:450,capex:1000,kek:false,delay:0,stabil:900,int:30,r:.10,life:25,ekspor:0,fid:[false,false,false,false,false]};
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
 const K=[[base.npv,v=>'+US$'+fmt(Math.abs(v),2)+' jt','NPV kasus dasar (diskonto 10%, netback US$450/t, gas US$6,50)'],[ir*100,v=>fmt(v,2)+'%','IRR proyek (CAPEX US$1.000 jt), sedikit di atas ambang 10%'],[impas({}),v=>'US$'+fmt(v)+'/t','Netback impas; rata-rata siklus pasar ±US$360/t'],[0,v=>'0 MMSCFD','Gas terkontrak untuk metanol; baru MoU penjajakan']];
 if($('#homeKpi'))$('#homeKpi').innerHTML=K.map((k,i)=>`<div class="kpi"><b id="hk${i}">0</b><small>${k[2]}</small></div>`).join('');
 onShow.beranda=()=>K.forEach((k,i)=>{const el=$('#hk'+i);if(!el)return;el.dataset.v=0;countUp(el,k[0],k[1],1300)});
 const A=[['Strategis','Layak','Masuk peta jalan PI 2026–2029; substitusi impor ±US$400 juta','g'],['Teknis & lokasi','Layak','Teknologi matang (30 MMBtu/t); PIM didahulukan, Bontang alternatif','g'],['Pasar','Bersyarat','Dasar 2,29 juta t (2031); ruang domestik menyempit setelah 2035','w'],['Gas','Belum','MoU tanpa volume; sisa gas Andaman diberitakan ±US$9','b'],['Keuangan','Layak tipis','NPV +US$26,64 jt; IRR 10,33%; impas US$444,75/t (margin US$5,25/t)','w']];
 if($('#homeAspek'))$('#homeAspek').innerHTML=A.map(a=>`<div class="pill ${a[3]==='g'?'':a[3]}"><span class="st">${a[1]}</span><h4>${a[0]}</h4><p>${a[2]}</p></div>`).join('');
 const M=[['kerangka','Kerangka Pikir','Empathize → Define → Ideate → Validate: benang merah A–D ke syarat FID','#a35f00','#a35f00',1,0,'Menu'],['presentasi','Presentasi','Interactive Presentation (ITB) dan Graphic and Data Based, dengan mode presenter','#14804a','#14804a',0,0,'Menu'],['simulator','Simulator FID','Geser harga gas, netback, CAPEX, KEK dan GMT: kapan NPV menjadi positif?','#a35f00','#a35f00',0,0,'Menu'],['eksplorasi','Game Keputusan','Jadi direktur proyek: pilih lokasi, kontrak, pasar, lalu jalankan pabrik 25 tahun','#14804a','#0a63b0',0,0,'Menu'],['qa','Tanya Jawab','Pertanyaan yang mungkin diajukan penguji, dengan jawaban tim','#4f6277','#293d53',0,0,'Menu'],['laporan','Laporan V55','Sampul, unduhan PDF 196 hlm., dan pembaca halaman yang terhubung ke setiap bab','#0a63b0','#a35f00',0,0,'Menu'],['peta','Peta 3D','11 babak: jendela impor, rute kapal, aliran gas Andaman, tapak PIM','#0a63b0','#0a63b0',0,0,'Bab 7'],['keu','Perhitungan Keuangan','Sebelas langkah dari CAPEX dan arus kas sampai NPV, IRR, dan titik impas','#14804a','#14804a',0,0,'Bab 11'],['risiko','Simulator Risiko','20 risiko, heat map sebelum–sesudah mitigasi, skenario, Monte Carlo','#a35f00','#a35f00',0,0,'Bab 12'],['strategi','Strategic Thinking','Tujuh I: lingkar R1/B1, bobot opsi A–D, peta jalan 2045, gerbang 2027','#14804a','#0a63b0',0,0,'Bab 13']];
 $('#homeMods').innerHTML=M.map(m=>`<button class="mod${m[5]?' ring':''}${m[6]?' wide':''}" data-go="${m[0]}" style="--c:${m[3]};--c2:${m[4]}"><i class="sph"></i><em class="mtag${m[7]==='Menu'?'':' in'}">${m[7]}</em><b>${m[1]}</b><span>${m[2]}</span></button>`).join('');
 const R=[['Des 2026','Studi kelayakan','#0a63b0','#0a63b0',1],['Mar 2027','Gerbang 1: HoA gas, persil KEK','#0a63b0','#0a63b0'],['Jun 2027','Gerbang 2: PJBG, offtake, lokasi final','#14804a','#14804a'],['Des 2027','FID: NPV ≥0, DSCR ≥1,3×','#a35f00','#a35f00'],['2028–2030','EPCC LSTK ±40 bulan','#a35f00','#a35f00'],['Mei 2031','COD 1 Mtpa','#a35f00','#a35f00']];
 if($('#homeRoad'))$('#homeRoad').innerHTML=R.map(r=>`<div class="${r[4]?'now':''}" style="--c:${r[2]};--c2:${r[3]}"><i></i><b>${r[0]}</b><span>${r[1]}</span></div>`).join('');
 // molekul navigasi bergaya logo Pupuk Indonesia
 const s=.385,ox=70,oy=15,P=(x,y)=>[ox+x*s,oy+y*s];
 const N=[{k:'ring',c:[640,100],r:98,go:'kerangka',t:'Keputusan',d:'Go bersyarat · 5 syarat FID',lx:1},
  {k:'blue',c:[537,340],r:122,go:'peta',t:'Gas Andaman',d:'±91 BBTUD · belum terikat',lx:1},
  {k:'yel',c:[122,519],r:122,go:'simulator',t:'Pasar B50',d:'Impas US$444,75/t · simulasikan',lx:0},
  {k:'grn',c:[447,692],r:194,go:'presentasi',t:'Metanol 1 Mtpa',d:'PIM · KEK Arun · COD Mei 2031',lx:1},
  {k:'org',c:[617,1013],r:122,go:'risiko',t:'Risiko',d:'4 tetap Tinggi setelah mitigasi',lx:1}];
 const G={blue:['#0a63b0','#0a63b0'],yel:['#a35f00','#a35f00'],grn:['#14804a','#14804a'],org:['#a35f00','#a35f00']};
 const bonds=[[[600,190],[578,240],'#a35f00',22],[[495,455],[470,520],'#0a63b0',24],[[230,560],[290,580],'#a35f00',24],[[520,860],[550,925],'#a35f00',24]];
 // molekul navigasi tidak lagi tampil di hero (diganti video); dirender ke SVG lepas agar kode lain tetap aman
 const svg=$('#mol')||document.createElementNS('http://www.w3.org/2000/svg','svg');
 svg.innerHTML=`<defs>${Object.entries(G).map(([k,v])=>`<radialGradient id="mg${k}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="${v[0]}"/><stop offset="1" stop-color="${v[1]}"/></radialGradient>`).join('')}<radialGradient id="mgl" cx="35%" cy="28%" r="40%"><stop offset="0" stop-color="#10243b" stop-opacity=".55"/><stop offset="1" stop-color="#10243b" stop-opacity="0"/></radialGradient><filter id="mgs" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#f4f6f8" flood-opacity=".35"/></filter></defs>
  <g fill="none" stroke="rgba(16,36,59,.07)"><circle cx="242" cy="281" r="150"/><circle cx="242" cy="281" r="205" stroke-dasharray="2 8"><animateTransform attributeName="transform" type="rotate" from="0 242 281" to="360 242 281" dur="90s" repeatCount="indefinite"/></circle></g>
  <g id="molp">
  ${bonds.map(([a,b,c,w])=>{const p1=P(...a),p2=P(...b);return `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="${c}" stroke-width="${w*s}" stroke-linecap="round"/>`}).join('')}
  ${[[P(537,340),P(447,692)],[P(122,519),P(447,692)],[P(447,692),P(617,1013)],[P(640,100),P(537,340)]].map(([a,b],i)=>`<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="rgba(16,36,59,.55)" stroke-width="2" stroke-dasharray="3 10" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="0" to="${i%2?26:-26}" dur="1.6s" repeatCount="indefinite"/></line>`).join('')}
  ${N.map((n,i)=>{const [x,y]=P(...n.c),r=n.r*s;const lab=n.lx?`<g class="lbl"><text x="${x+r+12}" y="${y-2}" font-family="Poppins" font-weight="700" font-size="17" fill="#10243b">${n.t}</text><text x="${x+r+12}" y="${y+16}" font-family="Fira Sans" font-size="12.5" fill="#32465c">${n.d}</text></g>`:`<g class="lbl"><text x="${x}" y="${y-r-26}" text-anchor="middle" font-family="Poppins" font-weight="700" font-size="17" fill="#10243b">${n.t}</text><text x="${x}" y="${y-r-10}" text-anchor="middle" font-family="Fira Sans" font-size="12.5" fill="#32465c">${n.d}</text></g>`;
   const body=n.k==='ring'?`<circle cx="${x}" cy="${y}" r="${r-4}" fill="rgba(253,253,253,.35)" stroke="#a35f00" stroke-width="${22*s+1}"/>`:`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#mg${n.k})" filter="url(#mgs)"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#mgl)"/>`;
   return `<g class="nd" data-go="${n.go}" tabindex="0" role="button" aria-label="${n.t}: ${n.d}" style="transform-origin:${x}px ${y}px"><g><animateTransform attributeName="transform" type="translate" values="0 0;0 ${i%2?-6:6};0 0" dur="${5+i*.7}s" repeatCount="indefinite"/>${body}${n.k==='grn'?`<text x="${x}" y="${y+9}" text-anchor="middle" font-family="Poppins" font-weight="800" font-size="25" fill="#10243b" opacity=".95">CH₃OH</text>`:''}</g>${lab}</g>`}).join('')}
  ${[0,1,2,3,4,5].map(i=>`<circle r="${3+i%3}" fill="${['#0a63b0','#a35f00','#a35f00','#14804a'][i%4]}" opacity=".85"><animateMotion dur="${9+i*2}s" repeatCount="indefinite" begin="${-i*1.7}s" path="M ${242+150} 281 a 150 150 0 1 1 -300 0 a 150 150 0 1 1 300 0"/></circle>`).join('')}
  </g>`;
 svg.querySelectorAll('.nd').forEach(g=>g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go(g.dataset.go)}}));
 const hero=$('#mol')&&$('.hero');if(hero&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion:reduce)').matches)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5;$('#molp').setAttribute('transform',`translate(${dx*-14} ${dy*-10})`)});
})();
