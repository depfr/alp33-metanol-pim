/* ============ MODUL E: RISIKO ============ */
const RISKS=[
 {id:"R02",nama:"Pasokan dan penyaluran gas jangka panjang belum terjamin sebelum FID",kat:"Komersial",pre:[5,5],post:[3,4],perlakuan:"Reduce",pemilik:"Pengadaan gas / Direktur proyek",kri:"Status PJBG dan surat alokasi ESDM; FID dan gas pertama South Andaman; jalur penyaluran ke darat",rtm:"RTM-06, RTM-04",syarat:"PJBG jangka panjang dan surat alokasi ESDM ditandatangani; jalur gas ke darat disepakati dengan operator hulu dan Pemerintah Aceh",efek:null,catatan:"Tangkulo ±300 MMSCFD: 160 ke PLN (Jul 2026), ±140 diarahkan ke petrokimia di ±US$9 (Okt 2026). Cadangan ±1 TCF hanya ±9 tahun; pabrik butuh 0,6–0,7 TCF untuk kontrak 20 tahun. Tanpa gas terkontrak, tidak ada proyek."},
 {id:"R03",nama:"Harga gas sampai pabrik di atas US$6,5/MMBtu (tingkat HGBT)",kat:"Komersial",pre:[4,5],post:[3,4],perlakuan:"Reduce",pemilik:"Pengadaan gas / Keuangan",kri:"Harga gas kontrak indikatif vs US$6,5 dan titik impas Subbab 11.6; keputusan HGBT untuk metanol",rtm:"RTM-06, RTM-02",syarat:"Harga gas ≤US$6,5/MMBtu: HGBT dikonfirmasi untuk metanol atau formula terindeks harga metanol dengan batas bawah dan atas",efek:{gas:9},label:"Gas US$9",catatan:"HGBT membatasi harga tanpa menjamin volume: industri hanya menerima 60–70% alokasi pada 2025 dan 47,5% pada Jan–Mei 2026."},
 {id:"R09",nama:"Keterlambatan jadwal EPC memundurkan COD",kat:"Manajemen",pre:[4,4],post:[3,4],perlakuan:"Transfer",pemilik:"Direktur proyek",kri:"Deviasi progres terhadap kurva S; tanggal pengiriman peralatan long-lead",rtm:"RTM-04, RTM-01",syarat:"EPC lump-sum turnkey dengan kontraktor layak kredit, tim pemilik, kontinjensi dari analisis risiko",efek:{delay:2},label:"COD mundur 2 th"},
 {id:"R10",nama:"Overrun estimasi CAPEX",kat:"Manajemen",pre:[4,4],post:[3,3],perlakuan:"Reduce",pemilik:"Direktur proyek / Keuangan",kri:"Selisih estimasi Kelas 5 → Kelas 3; penawaran EPC",rtm:"RTM-04",syarat:"Survei tapak PIM selesai; biaya peningkatan utilitas, dermaga, tangki masuk estimasi CAPEX",efek:{capex:1200},label:"CAPEX +US$150 jt",catatan:"Delapan pabrik baru/revitalisasi (±Rp54 triliun) bersaing atas kontraktor; setiap US$50 jt CAPEX = −US$41 jt NPV (Tabel 11.4)."},
 {id:"R04",nama:"Harga metanol di bawah titik impas atau tidak bersaing dengan impor",kat:"Eksternal",pre:[3,5],post:[3,4],perlakuan:"Reduce",pemilik:"Komersial / Keuangan",kri:"Harga metanol CFR Asia Tenggara vs titik impas; harga impor sampai pelabuhan dikurangi biaya tunai PI",rtm:"RTM-07",syarat:"HoA offtake dengan price deck lintas siklus, bukan harga puncak 2026",efek:{nb:360},label:"Netback US$360",catatan:"Metanol Asia Tenggara US$315–325/t (Agu 2025–Feb 2026) sebelum rekor pasca-gangguan Hormuz."},
 {id:"R05",nama:"Permintaan domestik di bawah proyeksi",kat:"Eksternal",pre:[3,4],post:[3,3],perlakuan:"Reduce",pemilik:"Komersial",kri:"Volume pencampuran B50; kapasitas pesaing yang mencapai FID",rtm:"RTM-07",syarat:"Offtake take-or-pay sebelum pesaing mencapai FID",efek:{stabil:800},label:"Produksi 800 rb t"},
 {id:"R17",nama:"Pemangku kepentingan setempat (ormas) memprotes proyek",kat:"Eksternal",pre:[4,3],post:[3,3],perlakuan:"Reduce",pemilik:"Hubungan pemangku kepentingan / HSSE",kri:"Isu dari ormas, gampong, nelayan; tuntutan Pemerintah Aceh atas gas South Andaman",rtm:"—",syarat:"Rencana keterlibatan pemangku kepentingan bersama Pemerintah Aceh dan ormas berjalan sebelum pekerjaan tapak",efek:null},
 {id:"R01",nama:"Alokasi gas metanol dikurangi atau ditunda demi pabrik PIM lain (urea, PIM-3, amonia biru)",kat:"Skenario Bisnis",pre:[3,4],post:[2,4],perlakuan:"Reduce",pemilik:"Perencanaan korporat",kri:"Neraca gas PIM; keputusan PIM-3 dan amonia biru; defisit Sumatra bagian utara mulai 2028",rtm:"RTM-06",syarat:"Kontrak gas menyebut pabrik metanol sebagai pengguna akhir; gas urea PIM diamankan melalui kontraknya sendiri",efek:null,catatan:"Pupuk bersubsidi tetap didahulukan: mandat subsidi terlindungi sejak desain, risiko kekurangan gas ditanggung pabrik metanol."},
 {id:"R06",nama:"Tidak ada offtake yang bankable atau kemampuan pemasaran metanol",kat:"Komersial",pre:[3,4],post:[2,4],perlakuan:"Transfer",pemilik:"Komersial",kri:"Jumlah MoU/HoA offtake dan kelayakan kredit pembeli",rtm:"RTM-07",syarat:"HoA offtake mencakup porsi target kapasitas",efek:null,catatan:"PI belum punya basis pelanggan metanol, tim pemasaran, maupun offtake yang ditandatangani."},
 {id:"R08",nama:"Persetujuan investasi atau keputusan mitra tertunda",kat:"Manajemen",pre:[3,4],post:[2,4],perlakuan:"Reduce",pemilik:"Sekretariat korporat / Direktur proyek",kri:"Status term sheet mitra JV; persetujuan PI dan Danantara",rtm:"RTM-04",syarat:"Term sheet mitra dan SPV di Gerbang 2",efek:{delay:1},label:"COD mundur 1 th"},
 {id:"R12",nama:"Lingkup brownfield PIM bertambah (utilitas, ruang tapak, dermaga, tangki, tie-in)",kat:"Eksternal",pre:[3,4],post:[2,4],perlakuan:"Reduce",pemilik:"Tim proyek / PIM",kri:"Hasil survei tapak; jendela shutdown kompleks",rtm:"RTM-04",syarat:"Survei tapak PIM selesai; biaya peningkatan dimasukkan ke CAPEX",efek:null},
 {id:"R18",nama:"Pembiayaan proyek tidak tersedia atau mahal",kat:"Manajemen",pre:[3,4],post:[2,4],perlakuan:"Reduce",pemilik:"Keuangan PI",kri:"Minat pemberi pinjaman; DSCR model vs 1,3×",rtm:"RTM-02",syarat:"SPV, mitra JV, dan pemberi pinjaman berkomitmen; DSCR ≥1,3×",efek:null,catatan:"DSCR tahun pertama ±0,55× (Tabel 13.10) jauh di bawah 1,3×."},
 {id:"R19",nama:"Insentif pajak hilang atau gagal diperoleh",kat:"Eksternal",pre:[3,4],post:[2,4],perlakuan:"Reduce",pemilik:"Keuangan / Pajak",kri:"Delineasi KEK Arun atas persil; status pajak minimum global 15% struktur JV",rtm:"—",syarat:"Persil di dalam delineasi KEK Arun dikonfirmasi sebelum Gerbang 1; tax allowance sebagai cadangan; uji pajak minimum global",efek:null,catatan:"Pembebasan PPh 10 tahun: NPV −345 → −288 jt; impas US$468 → 448/t; pada netback US$450 NPV −91 → +14 jt. Permohonan skema pionir ditutup 31 Des 2025."},
 {id:"R07",nama:"Perizinan terlambat (AMDAL, KKPR Laut, tersus)",kat:"Eksternal",pre:[3,3],post:[2,3],perlakuan:"Reduce",pemilik:"Tim LST / Perizinan",kri:"Status KA-ANDAL, KKPR Laut, Persetujuan Lingkungan",rtm:"RTM-04",syarat:"Persetujuan Lingkungan dan KKPR Laut sebelum FID",efek:null},
 {id:"R11",nama:"Kinerja pabrik dan masa peningkatan produksi",kat:"Teknis",pre:[3,3],post:[2,3],perlakuan:"Reduce",pemilik:"Operasi",kri:"Garansi kinerja licensor; kurva ramp-up",rtm:"—",syarat:"Jaminan kinerja licensor dan TSA tahun 1–3",efek:null},
 {id:"R13",nama:"Logistik produk (tangki, kapal, dermaga)",kat:"Komersial",pre:[3,3],post:[2,3],perlakuan:"Reduce",pemilik:"Logistik / Komersial",kri:"Ketersediaan tanker kimia; kapasitas tangki",rtm:"RTM-07",syarat:"Rencana tangki dan kontrak angkut",efek:null},
 {id:"R14",nama:"Bahaya alam (banjir, tsunami, gempa)",kat:"HSSE",pre:[3,4],post:[2,3],perlakuan:"Reduce",pemilik:"HSSE / Rekayasa",kri:"Studi banjir desain; elevasi tapak",rtm:"—",syarat:"QRA dan kajian bahaya alam sebelum FID",efek:null},
 {id:"R15",nama:"Biaya karbon dan syarat iklim pemberi pinjaman",kat:"HSSE",pre:[3,3],post:[3,2],perlakuan:"Reduce",pemilik:"HSSE / Keuangan",kri:"Harga karbon domestik; CBAM; syarat lender",rtm:"—",syarat:"MRV emisi dan rencana dekarbonisasi",efek:null},
 {id:"R16",nama:"Insiden K3L (metanol mudah terbakar dan beracun)",kat:"HSSE",pre:[2,5],post:[1,5],perlakuan:"Reduce",pemilik:"HSSE",kri:"Leading indicator keselamatan proses",rtm:"—",syarat:"Sistem manajemen keselamatan proses sejak desain",efek:null},
 {id:"R20",nama:"Perubahan rezim regulasi (revisi UUPA atau RUU Migas)",kat:"Eksternal",pre:[3,3],post:[2,3],perlakuan:"Reduce",pemilik:"Hukum / Hubungan pemerintah",kri:"Status revisi UUPA dan RUU Migas",rtm:"—",syarat:"Klausul keberlanjutan dan pengalihan dalam kontrak gas",efek:null}
];
RISKS.forEach(r=>r.rpn=[r.pre[0]*r.pre[1],r.post[0]*r.post[1]]);

(()=>{
 const R={mode:'pre',fil:'Semua',sel:'R02',on:new Set(['R03']),kek:false};
 const lvl=v=>v>=16?['Ekstrem','#e5484d']:v>=10?['Tinggi','#e87722']:v>=5?['Sedang','#f5b700']:['Rendah','#3daa4a'];
 // grid
 let h='';for(let d=5;d>=1;d--){h+=`<div class="ax">${d}</div>`;for(let k=1;k<=5;k++){const c=lvl(k*d)[1];h+=`<div class="c" style="background:${c}33;border:1px solid ${c}55"></div>`}}
 h+='<div></div>'+[1,2,3,4,5].map(k=>`<div class="ax">${k}</div>`).join('')+'<div class="dots" id="dots"></div>';
 $('#hmap').innerHTML=h;
 $('#dots').innerHTML=RISKS.map(r=>`<button class="dot" data-r="${r.id}" aria-label="${r.id}">${r.id}</button>`).join('');
 const cats=['Semua',...new Set(RISKS.map(r=>r.kat))];
 $('#rkFil').innerHTML=cats.map(c=>`<button class="btn${c==='Semua'?' on':''}" data-c="${c}">${c}</button>`).join('');
 function place(){
  const cell={};RISKS.forEach(r=>{const k=r[R.mode].join('-');(cell[k]=cell[k]||[]).push(r)});
  Object.values(cell).forEach(arr=>arr.forEach((r,n)=>{const [d,k]=r[R.mode],el=$(`.dot[data-r=${r.id}]`);
   const lay=arr.length===1?[[0,0]]:arr.length===2?[[-20,0],[20,0]]:arr.length<=4?[[-19,-13],[19,-13],[-19,13],[19,13]]:arr.length<=6?[[-38,-13],[0,-13],[38,-13],[-38,13],[0,13],[38,13]]:[[-38,-20],[0,-20],[38,-20],[-38,0],[0,0],[38,0],[-19,20],[19,20]];const off=lay[n]||[0,0];
   el.style.left=`calc(${(k-.5)/5*100}% + ${off[0]}px)`;el.style.top=`calc(${(5-d+.5)/5*100}% + ${off[1]}px)`;
   el.classList.toggle('dim',R.fil!=='Semua'&&r.kat!==R.fil);el.classList.toggle('sel',r.id===R.sel);
   el.style.background=lvl(r.rpn[R.mode==='pre'?0:1])[1];el.style.color='#fff';
  }));
  /*end*/
 }
 function card(){
  const r=RISKS.find(x=>x.id===R.sel),[l0,c0]=lvl(r.rpn[0]),[l1,c1]=lvl(r.rpn[1]);
  const imp=r.efek?model({...r.efek}).npv-model().npv:null;
  $('#rcard').innerHTML=`<span class="tag">${r.kat}</span><h3 style="margin-top:8px">${r.id} · ${r.nama}</h3>
  <dl><dt>Skor</dt><dd><b style="color:${c0}">${l0} (${r.rpn[0]})</b> → <b style="color:${c1}">${l1} (${r.rpn[1]})</b></dd>
  <dt>Kemungkinan × dampak</dt><dd>${r.pre[0]}×${r.pre[1]} → ${r.post[0]}×${r.post[1]}</dd><dt>Perlakuan</dt><dd>${r.perlakuan}</dd><dt>Pemilik (usulan)</dt><dd>${r.pemilik}</dd><dt>KRI</dt><dd>${r.kri}</dd><dt>Top risk PI</dt><dd>${r.rtm||'—'}</dd><dt>Syarat pra-FID</dt><dd>${r.syarat}</dd>
  <dt>Dampak NPV</dt><dd>${imp!==null?`<b style="color:#ff8a8d">${usd(imp)}</b> bila "${r.label}" (vs kasus acuan −US$345 jt)`:'Tidak dimodelkan langsung di arus kas.'}</dd>${r.catatan?`<dt>Catatan</dt><dd>${r.catatan}</dd>`:''}</dl>
  ${['R02','R03','R04','R09'].includes(r.id)?'':'<p class="src">Pemilik dan KRI risiko ini ringkasan tim; register lengkap 20 risiko dan 76 penyebab ada di dokumen pendukung kelompok.</p>'}${r.efek?`<button class="btn" id="rcSim">Uji di Simulator</button>`:''}`;
  const b=$('#rcSim');if(b)b.onclick=()=>go('simulator',{...{gas:7,nb:400,delay:0,stabil:900,capex:1050,kek:false,int:30,r:.1,life:25,ekspor:0},...r.efek});
 }
 $('#dots').onclick=e=>{const d=e.target.closest('.dot');if(!d)return;R.sel=d.dataset.r;place();card()};
 $('#rkMode').onclick=e=>{const b=e.target.closest('.btn');if(!b)return;R.mode=b.dataset.v;$$('#rkMode .btn').forEach(x=>x.classList.toggle('on',x===b));place()};
 $('#rkFil').onclick=e=>{const b=e.target.closest('.btn');if(!b)return;R.fil=b.dataset.c;$$('#rkFil .btn').forEach(x=>x.classList.toggle('on',x===b));place()};
 /* toggles & waterfall */
 const TOG=RISKS.filter(r=>r.efek);
 $('#rkTog').innerHTML=TOG.map(r=>`<button class="btn" data-t="${r.id}"><b>${r.id}</b>${r.label}</button>`).join('')+`<button class="btn" data-t="KEK" style="border-color:var(--g)"><b>R19 tertangani</b>PPh dibebaskan 10 th</button>`;
 function combo(){const p={};TOG.forEach(r=>{if(R.on.has(r.id))for(const [k,v] of Object.entries(r.efek))p[k]=k==='delay'?Math.max(p[k]||0,v):k==='nb'?Math.min(p[k]??999,v):k==='stabil'?Math.min(p[k]??999,v):v});if(R.kek)p.kek=true;return p}
 function wf(){
  $$('#rkTog .btn').forEach(b=>b.classList.toggle('on',b.dataset.t==='KEK'?R.kek:R.on.has(b.dataset.t)));
  const steps=[['Kasus dasar',model().npv,'base']];let acc={};
  TOG.forEach(r=>{if(!R.on.has(r.id))return;const before=model(acc).npv;for(const [k,v] of Object.entries(r.efek)){if(k==='delay')acc.delay=Math.max(acc.delay||0,v);else if(k==='nb'||k==='stabil')acc[k]=Math.min(acc[k]??999,v);else acc[k]=v}steps.push([r.id,model(acc).npv-before,'d'])});
  if(R.kek){const b=model(acc).npv;acc.kek=true;steps.push(['KEK',model(acc).npv-b,'d'])}
  const fin=model(acc).npv;steps.push(['Hasil',fin,'end']);
  const s=$('#wf'),W=s.clientWidth,H=s.clientHeight,L=50,B=28,T=18;if(W<80){R.combo=acc;return}let run=0;const lv=[0];
  steps.forEach(st=>{if(st[2]==='base'){run=st[1]}else if(st[2]==='d'){run+=st[1]}lv.push(run)});
  const mn=Math.min(...lv,-200)*1.1,mx=Math.max(...lv,150)*1.1,Y=v=>T+(mx-v)/(mx-mn)*(H-T-B),bw=(W-L-10)/steps.length;
  run=0;let out=`<line x1="${L}" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="rgba(255,255,255,.5)"/>`;
  [-1500,-1000,-500,0,500].filter(v=>v>mn&&v<mx).forEach(v=>out+=`<text x="${L-6}" y="${Y(v)+4}" font-size="11" fill="#a9b8d3" text-anchor="end">${fmt(v)}</text>`);
  steps.forEach((st,i)=>{let a,b,c;if(st[2]==='base'||st[2]==='end'){a=0;b=st[1];c=st[1]>=0?'#3daa4a':'#2ba3e0';run=st[1]}else{a=run;b=run+st[1];run=b;c=st[1]<0?'#e5484d':'#3daa4a'}
   const x=L+i*bw+bw*.15,y=Y(Math.max(a,b)),h=Math.max(2,Math.abs(Y(a)-Y(b)));
   out+=`<rect x="${x}" y="${y}" width="${bw*.7}" height="${h}" rx="3" fill="${c}"/><text x="${x+bw*.35}" y="${H-8}" font-size="11.5" fill="#a9b8d3" text-anchor="middle">${st[0]}</text><text x="${x+bw*.35}" y="${y-5}" font-size="11.5" fill="#fff" text-anchor="middle" font-weight="600">${st[2]==='d'?(st[1]<0?'−':'+')+fmt(Math.abs(st[1])):fmt(st[1])}</text>`});
  s.innerHTML=out;
  $('#wfTxt').textContent=`NPV gabungan: ${usd(fin)} (kasus dasar ${usd(model().npv)}).`;
  R.combo=acc;
 }
 $('#rkTog').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;const t=b.dataset.t;if(t==='KEK')R.kek=!R.kek;else R.on.has(t)?R.on.delete(t):R.on.add(t);wf()};
 $('#rkToSim').onclick=()=>go('simulator',{gas:7,nb:400,delay:0,stabil:900,capex:1050,kek:false,int:30,r:.1,life:25,ekspor:0,...R.combo});
 /* matriks 2x2 */
 const sk=DATA.skenario,q=i=>`<button class="q" data-q="${i}" style="border-top:5px solid ${sk[i].c}"><h4>${sk[i].nama}</h4><p class="mute">${sk[i].kode}</p><p>NPV <b>${sk[i].npv}</b> jt · IRR ${sk[i].irr} · impas US$${sk[i].be}/t</p><p>${sk[i].respons}</p></button>`;
 $('#mx').innerHTML=`<div class="yl"><span>Gas mahal/langka</span><span>Gas terjamin</span></div>${q(0)}${q(1)}<div class="yl" style="display:none"></div>${q(2)}${q(3)}<div></div><div class="xl"><span>Pasar ketat</span><span>Pasar kelebihan pasokan →</span></div>`;
 $('#mx .yl').style.gridRow='1/3';
 $('#mx').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const s=sk[+b.dataset.q];go('simulator',{gas:s.gas,nb:s.nb,delay:0,stabil:900,capex:1050,kek:false,int:30,r:.1,life:25,ekspor:0})};
 /* KRI */
 const K=[['PJBG & surat alokasi ESDM','Pengadaan gas'],['Harga gas kontrak vs US$6,5','Pengadaan gas / Keuangan'],['Harga metanol CFR ASEAN vs impas','Komersial / Keuangan'],['Deviasi kurva S EPC','Direktur proyek']];
 const KS=[1,2,1,0],COL=['#3daa4a','#f5b700','#e5484d'],TX=['Aman','Waspada','Kritis'];
 function kri(){
  $('#kri').innerHTML=K.map((k,i)=>`<button class="btn" data-k="${i}"><span class="lamp" style="background:${COL[KS[i]]};color:${COL[KS[i]]}"></span><b>${k[0]}</b><span class="mute">${TX[KS[i]]} · ${k[1]}</span></button>`).join('');
  const gasBad=KS[0]===2||KS[1]===2,mktBad=KS[2]===2,warn=KS.some(v=>v===1);
  const s=gasBad&&mktBad?3:gasBad?2:mktBad?1:0;
  $('#kriOut').innerHTML=`Proyek sedang bergerak ke skenario: <b style="color:${sk[s].c}">${sk[s].nama}</b>${warn&&s===0?' (ada rambu kuning, pantau ketat)':''}. Respons: ${sk[s].respons}${KS[3]===2?' Jadwal EPC kritis: COD mundur 1 tahun memangkas NPV ±US$54 jt.':''}`;
 }
 $('#kri').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;KS[+b.dataset.k]=(KS[+b.dataset.k]+1)%3;kri()};
 /* Monte Carlo */
 const tri=(a,m,b)=>{const u=Math.random(),f=(m-a)/(b-a);return u<f?a+Math.sqrt(u*(b-a)*(m-a)):b-Math.sqrt((1-u)*(b-a)*(b-m))};
 let MCM=0;
 function mc(){
  const N=2000,v=[];for(let i=0;i<N;i++){const nb=tri(300,380,480);v.push(MCM?model({gas:Math.min(6.5,tri(6,7,9.5)),nb:.6*453+.4*nb}).npv:model({gas:tri(6,7,9.5),nb}).npv)}
  v.sort((a,b)=>a-b);const pPos=v.filter(x=>x>0).length/N,med=v[N/2|0],p10=v[N*.1|0],p90=v[N*.9|0];
  const lo=-1500,hi=500,bins=40,bw=(hi-lo)/bins,cnt=Array(bins).fill(0);v.forEach(x=>{const k=Math.max(0,Math.min(bins-1,Math.floor((x-lo)/bw)));cnt[k]++});
  const s=$('#mcSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;const L=10,B=24,mx=Math.max(...cnt),cw=(W-2*L)/bins;
  s.innerHTML=cnt.map((c,i)=>`<rect x="${L+i*cw+1}" y="${H-B-(c/mx)*(H-B-10)}" width="${cw-2}" height="${(c/mx)*(H-B-10)}" fill="${lo+i*bw>=0?'#3daa4a':'#2ba3e0'}" rx="2"/>`).join('')+
   [-1500,-1000,-500,0,500].map(t=>`<text x="${L+(t-lo)/bw*cw}" y="${H-6}" font-size="11" fill="#a9b8d3" text-anchor="middle">${fmt(t)}</text>`).join('')+
   `<line x1="${L+(0-lo)/bw*cw}" x2="${L+(0-lo)/bw*cw}" y1="6" y2="${H-B}" stroke="#fff" stroke-dasharray="4 4"/>`;
  $('#mcOut').innerHTML=`Peluang NPV > 0: <b style="color:${pPos>.2?'#7fe08b':'#ff8a8d'}">${fmt(pPos*100,1)}%</b> · median ${usd(med)} · P10 ${usd(p10)} · P90 ${usd(p90)}. ${MCM?'Dengan gas dikunci ≤US$6,5 dan 60% volume take-or-pay pada US$453/t, sebaran bergeser ke kanan dan menyempit, tetapi 40% volume masih ikut pasar: netback kontrak harus di atas impas, bukan sekadar sama, agar NPV positif.':'Dengan ketidakpastian harga saja, peluang proyek bernilai positif kecil; kontrak gas dan offtake mempersempit sebaran ini (coba mode "Dengan syarat FID 1–2").'}`;
 }
 $('#mcRun').onclick=mc;
 $('#mcMode').onclick=e=>{const b=e.target.closest('.btn');if(!b)return;MCM=+b.dataset.v;$$('#mcMode .btn').forEach(x=>x.classList.toggle('on',x===b));mc()};
 /* V41: profil kategori, perlakuan, pendorong, gate, pra-FID */
 (()=>{
  const C=[['Eksternal',7,0,5,1],['Manajemen',4,2,2,1],['Komersial',4,2,1,2],['HSSE',3,0,2,0],['Skenario Bisnis',1,0,1,0],['Teknis',1,0,0,0]];
  $('#rkCat').innerHTML=`<div style="overflow-x:auto"><table class="ft"><thead><tr><th>Kategori</th><th>Risiko</th><th>Ekstrem sebelum</th><th>Tinggi sebelum</th><th>Tinggi sesudah</th></tr></thead><tbody>${C.map(c=>`<tr><td>${c[0]}</td><td>${c[1]}</td><td>${c[2]?`<b style="color:#ff8a8d">${c[2]}</b>`:'0'}</td><td>${c[3]}</td><td>${c[4]}</td></tr>`).join('')}<tr><td><b>Total</b></td><td><b>20</b></td><td><b style="color:#ff8a8d">4</b></td><td><b>11</b></td><td><b>4</b></td></tr></tbody></table></div><p class="mute" style="font-size:14px">Sesudah mitigasi: 0 Ekstrem, 4 Tinggi (R02, R03, R04, R09), sisanya Sedang atau Rendah.</p>`;
  const T=[['Reduce',66,'#2ba3e0','Turunkan kemungkinan atau dampak'],['Transfer',7,'#f5b700','Kontrak, asuransi, kemitraan'],['Avoid',3,'#e5484d','Ubah rencana']];
  $('#rkTreat').innerHTML=`<div class="stk" style="display:flex;height:34px;border-radius:8px;overflow:hidden;margin:6px 0 12px">${T.map(t=>`<div style="flex:${t[1]};background:${t[2]};display:grid;place-items:center;color:#fff;font-weight:700;font-size:13px">${t[1]}</div>`).join('')}</div>${T.map(t=>`<p style="margin:6px 0"><span class="lamp" style="background:${t[2]};color:${t[2]}"></span> <b>${t[0]} (${t[1]})</b> <span class="mute">${t[3]}</span></p>`).join('')}<p class="mute" style="font-size:14px">Perlakuan ditetapkan per penyebab: 20 risiko dipecah menjadi 76 penyebab (misalnya T3.1 = R03 perlakuan 1). Biaya perlakuan masih akan diestimasi.</p>`;
  const DF=[
   ['Gas untuk metanol',.90,.89,'crit','Ekonomi, politik · lokal','Pasokan lama menurun, defisit regional mulai 2028; HGBT US$6,5 ditinjau dan tidak dijamin untuk pabrik baru; gas lepas pantai ±US$9; waktu gas pertama South Andaman masih terbuka. Dipilih sebagai sumbu skenario 1.'],
   ['Pasar metanol',.79,.81,'crit','Ekonomi · global dan lokal','Harga ditentukan produsen Tiongkok dan Timur Tengah; permintaan ±1,9 juta t (2025) bisa ±2,5 juta t di era B50, sementara pabrik baru lain direncanakan bersamaan. Dipilih sebagai sumbu skenario 2.'],
   ['Peran pemerintah',.70,.69,'crit','Politik · lokal','Penugasan pemerintah, tuntutan Pemerintah Aceh atas gas South Andaman, kewajiban pasokan atau harga diatur. Beririsan dengan kedua sumbu, jadi dijalin ke dalam narasi skenario.'],
   ['Tekanan karbon',.70,.49,'oth','Lingkungan, politik · global dan lokal','Menambah biaya pabrik gas fosil dan memengaruhi pembiayaan; metanol rendah karbon untuk pelayaran juga bisa membuka permintaan. Diperlakukan sebagai tema narasi.'],
   ['Iklim biaya EPC',.40,.55,'oth','Ekonomi · global dan lokal','Banyak proyek besar memperebutkan kontraktor dan peralatan long-lead. Diuji sebagai sensitivitas CAPEX di Bab 11.'],
   ['Makro dan pembiayaan',.50,.45,'oth','Ekonomi · global dan lokal','Kurs, suku bunga, dan modal grup yang terbagi dengan program revitalisasi. Diuji sebagai sensitivitas tingkat diskonto di Bab 11.'],
   ['Prioritas gas untuk pupuk',.10,.89,'pre','Unsur yang sudah pasti','Di PIM urea dan metanol berbagi tapak; gas pupuk bersubsidi tetap didahulukan bila kekurangan. Masuk ke setiap skenario.'],
   ['Penurunan pasokan gas lama',.20,.69,'pre','Unsur yang sudah pasti','Lapangan lama di Sumatra bagian utara dan Aceh terus menurun, jadi pabrik butuh gas baru. Masuk ke setiap skenario.']];
  let dsel=0;
  function df(){
   const s=$('#dfSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;const L=26,B=26,T=8,Rr=8,X=v=>L+v*(W-L-Rr),Y=v=>T+(1-v)*(H-T-B);
   let o=`<rect x="${X(0)}" y="${Y(1)}" width="${X(.5)-X(0)}" height="${Y(.6)-Y(1)}" fill="rgba(43,163,224,.10)"/><rect x="${X(.62)}" y="${Y(1)}" width="${X(1)-X(.62)}" height="${Y(.6)-Y(1)}" fill="rgba(229,72,77,.14)"/>
   <text x="${X(.01)+4}" y="${Y(1)+14}" font-size="11" fill="#a9b8d3">Unsur yang sudah pasti</text><text x="${X(1)-4}" y="${Y(1)+14}" font-size="11" fill="#ff8a8d" text-anchor="end">Ketidakpastian kritis</text>
   <line x1="${X(0)}" x2="${X(1)}" y1="${Y(0)}" y2="${Y(0)}" stroke="rgba(255,255,255,.35)"/><line x1="${X(0)}" x2="${X(0)}" y1="${Y(0)}" y2="${Y(1)}" stroke="rgba(255,255,255,.35)"/>
   <text x="${(X(0)+X(1))/2}" y="${H-6}" font-size="11.5" fill="#a9b8d3" text-anchor="middle">Ketidakpastian 2026–2031 →</text><text transform="translate(12 ${(Y(0)+Y(1))/2}) rotate(-90)" font-size="11.5" fill="#a9b8d3" text-anchor="middle">Dampak terhadap kelayakan →</text>`;
   DF.forEach((d,i)=>{const c=d[3]==='crit'?'#e5484d':d[3]==='pre'?'#2ba3e0':'#8a97ad',x=X(d[1]),y=Y(d[2]),right=d[1]>.85||d[0].startsWith('Makro');
    o+=`<g data-df="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${i===dsel?10:7}" fill="${c}" stroke="#fff" stroke-width="${i===dsel?2.5:1}"/><text x="${right?x-12:x+12}" y="${y+4}" font-size="11.5" fill="#fff" text-anchor="${right?'end':'start'}" font-weight="${i===dsel?700:400}">${d[0]}</text></g>`});
   s.innerHTML=o;const d=DF[dsel];
   $('#dfTxt').innerHTML=`<b>${d[0]}</b><br><span class="mute">${d[4]}</span><br>${d[5]}<p class="src" style="margin-bottom:0">Posisi titik mengikuti Gambar 12.2 laporan (indikatif). Sumbu terpilih harus saling independen (Schoemaker, 1995).</p>`;
  }
  $('#dfSvg').onclick=e=>{const g=e.target.closest('[data-df]');if(!g)return;dsel=+g.dataset.df;df()};
  df();window.addEventListener('resize',df);
  R.df=df;
  /* scenario detail: Tabel 12.9 + 12.11 */
  const sk=DATA.skenario,resp=['Lanjutkan ke FID; kaji perluasan di PIM sebagai keputusan terpisah.','Lanjutkan hanya dengan offtake jangka panjang dan biaya sampai pembeli terendah; rencanakan saluran ekspor sebelum FID.','Tahan FID sampai perjanjian gas yang pasti pada atau di bawah harga HGBT ditandatangani; jembatani dengan LNG melalui Arun hanya bila keekonomiannya tetap terpenuhi.','Tunda atau batalkan; pertahankan tapak PIM dan opsi gas dengan biaya rendah sampai kondisi berubah.'];
  $('#scDet').innerHTML=`<h3>Kuantifikasi dan respons per skenario (Tabel 12.9 dan 12.11)</h3><div style="overflow-x:auto"><table class="ft wr"><thead><tr><th>Skenario</th><th>NPV (US$ jt)</th><th>Dengan PPh 10 th</th><th>IRR</th><th>Impas</th><th>Respons strategis</th></tr></thead><tbody>${sk.map((s,i)=>`<tr><td><b style="color:${s.c}">${s.nama}</b><br><span class="mute">${s.kode}</span></td><td>${s.npv}${s.extra?`<br><span class="mute" style="font-size:12.5px">${s.extra}</span>`:''}</td><td>${s.npvK}<br><span class="mute" style="font-size:12.5px">IRR ${s.irrK}</span></td><td>${s.irr}</td><td>${s.be?'US$'+s.be+(s.beK?' / '+s.beK:'')+'/t':'—'}</td><td style="text-align:left">${resp[i]}</td></tr>`).join('')}</tbody></table></div><p class="src">Model Bab 11, CAPEX US$1.050 jt, diskonto 10%. Rentang mencerminkan kisi harga gas dan netback tiap kuadran. Syarat pra-FID adalah langkah tanpa penyesalan (no-regret) yang berlaku di setiap skenario.</p>`;
  /* gate review */
  const G=[['Uji 1','NPV positif dan IRR melampaui ambang pada skenario dengan gas terjamin (Jalan Mulus dan Pasar Sesak).',0,'Belum lolos: Pasar Sesak negatif di setiap harga gas dalam kisi, bahkan dengan floor kontrak US$400/t; Jalan Mulus hanya positif bila netback bertahan di atas ±US$438–453/t.'],
   ['Uji 2','Kerugian pada skenario Terdampar dapat ditoleransi grup, atau dapat dihindari melalui syarat pra-FID.',1,'Bergantung pada syarat pra-FID: kontrak gas dan offtake harus menjauhkan modal dari kondisi Terdampar (−US$909 s.d. −1.298 jt).'],
   ['Uji 3','Modal tidak dikomitmenkan dalam kondisi Terganjal Gas: syarat gas harus dipenuhi sebelum FID.',1,'Bergantung pada syarat pra-FID #1–2: PJBG ditandatangani pada ≤US$6,5/MMBtu.']];
  $('#gateRv').innerHTML=G.map(g=>`<div class="ind" style="display:grid;grid-template-columns:auto 1fr;gap:10px;margin-bottom:12px"><span class="lamp" style="margin-top:6px;background:${g[2]?'#f5b700':'#e5484d'};color:${g[2]?'#f5b700':'#e5484d'}"></span><div><b>${g[0]}</b> · ${g[1]}<br><span style="color:${g[2]?'#ffd76a':'#ff8a8d'}">${g[3]}</span></div></div>`).join('')+`<div class="insight">Bukti hingga Desember 2026 condong ke sisi gas mahal (Terganjal Gas dan Terdampar). Pembebasan PPh KEK menurunkan impas ±US$20/t (468 → 448/t pada gas US$7), membantu tetapi tidak menutup selisih pada US$400/t.</div>`;
  /* pra-FID checklist */
  const P=[['PJBG jangka panjang dan surat alokasi ESDM ditandatangani; jalur gas ke darat disepakati; klausul keberlanjutan dan pengalihan',['R02','R20']],
   ['Harga gas sampai pabrik ≤US$6,5/MMBtu (HGBT untuk metanol atau formula terindeks dengan batas bawah dan atas)',['R03']],
   ['Persil di dalam delineasi KEK Arun dikonfirmasi sebelum Gerbang 1; tax allowance cadangan; uji pajak minimum global 15%',['R19']],
   ['Kontrak gas menyebut pabrik metanol sebagai pengguna akhir; gas urea PIM diamankan lewat kontraknya sendiri',['R01']],
   ['FID pabrik dan tonggak EPC dikaitkan dengan FID hulu dan gas pertama; LNG Arun hanya cadangan',['R02','R03']],
   ['HoA offtake mencakup porsi target kapasitas; kasus dasar memakai price deck lintas siklus',['R04','R06']],
   ['EPC lump-sum turnkey, kontraktor layak kredit, tim pemilik, kontinjensi dari analisis risiko',['R09','R10']],
   ['Survei tapak PIM selesai; biaya peningkatan utilitas, dermaga, tangki masuk CAPEX',['R10','R12']],
   ['Rencana keterlibatan pemangku kepentingan bersama Pemerintah Aceh dan ormas berjalan sebelum pekerjaan tapak',['R17']]];
  const ok=new Set();
  function pf(){
   $('#preFid').innerHTML=P.map((p,i)=>`<button class="btn okb${ok.has(i)?' on':''}" data-p="${i}" style="display:grid;grid-template-columns:22px 1fr;gap:8px;text-align:left;width:100%;margin-bottom:6px"><span style="font-size:18px">${ok.has(i)?'☑':'☐'}</span><span>${p[0]} <span class="tag">${p[1].join(', ')}</span></span></button>`).join('');
   const cov=new Set();ok.forEach(i=>P[i][1].forEach(r=>cov.add(r)));
   const top=['R02','R03','R04','R09'],left=top.filter(r=>!cov.has(r));
   $('#preOut').innerHTML=`${ok.size}/9 syarat terpenuhi · ${cov.size} risiko tertangani${cov.size?' ('+[...cov].sort().join(', ')+')':''}.<br>${left.length?`Risiko Tinggi residu yang belum tersentuh: <b>${left.join(', ')}</b>.`:'Keempat risiko Tinggi residu sudah punya syarat pengaman.'} ${ok.has(0)&&ok.has(1)?'Syarat gas (#1–2) terpenuhi: modal tidak masuk ke kondisi Terganjal Gas (Uji 3).':'Tanpa syarat gas #1 dan #2, rekomendasinya tetap tahan FID.'}`;
  }
  $('#preFid').onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const i=+b.dataset.p;ok.has(i)?ok.delete(i):ok.add(i);pf()};
  pf();
 })();

 onShow.risiko=()=>requestAnimationFrame(()=>{place();card();wf();kri();mc();R.df&&R.df()});
 new ResizeObserver(()=>{if($('#v-risiko').classList.contains('act')){wf();mc()}}).observe($('#wfFig'));
})();
