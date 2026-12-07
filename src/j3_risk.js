/* ============ MODUL E: RISIKO ============ */
const RISKS=[
 {id:"R02",nama:"Pasokan & penyaluran gas jangka panjang belum terjamin sebelum FID",kat:"Komersial",pre:[5,5],post:[3,4],rpn:[25,12],perlakuan:"Reduce",pemilik:"Pengadaan gas / Direktur proyek",kri:"Status PJBG & surat alokasi ESDM; FID & gas pertama South Andaman; jalur penyaluran ke darat",syarat:"PJBG jangka panjang + surat alokasi ESDM; jalur gas ke darat disepakati dengan operator hulu dan Pemerintah Aceh",efek:null,catatan:"Tanpa gas terkontrak, tidak ada proyek: dampaknya biner, bukan sekadar penurunan NPV."},
 {id:"R03",nama:"Harga gas sampai pabrik di atas US$6,5/MMBtu",kat:"Komersial",pre:[4,5],post:[3,4],rpn:[20,12],perlakuan:"Reduce",pemilik:"Pengadaan gas / Keuangan",kri:"Harga gas kontrak indikatif vs US$6,5 & titik impas; keputusan HGBT untuk metanol",syarat:"Harga gas ≤US$6,5/MMBtu: HGBT untuk metanol atau formula terindeks harga metanol dengan batas bawah/atas",efek:{gas:9},label:"Gas US$9"},
 {id:"R09",nama:"Keterlambatan jadwal EPC memundurkan COD",kat:"Manajemen",pre:[4,4],post:[3,4],rpn:[16,12],perlakuan:"Transfer",pemilik:"Direktur proyek",kri:"Deviasi kurva S; tanggal kirim peralatan long-lead",syarat:"EPC lump-sum turnkey dengan kontraktor layak kredit; tonggak EPC dikaitkan dengan gas pertama",efek:{delay:2},label:"COD mundur 2 th"},
 {id:"R10",nama:"Overrun estimasi CAPEX",kat:"Manajemen",pre:[4,4],post:[3,3],rpn:[16,9],perlakuan:"Reduce",pemilik:"Direktur proyek / Keuangan",kri:"Selisih estimasi Kelas 5 → Kelas 3; penawaran EPC",syarat:"Survei tapak PIM selesai; biaya peningkatan masuk estimasi CAPEX",efek:null,catatan:"Kontinjensi US$170 jt sudah ada di CAPEX acuan (Tabel 11.4)."},
 {id:"R04",nama:"Harga metanol di bawah titik impas / kalah dari impor",kat:"Eksternal",pre:[3,5],post:[3,4],rpn:[15,12],perlakuan:"Reduce",pemilik:"Komersial / Keuangan",kri:"Harga metanol CFR Asia Tenggara vs titik impas",syarat:"HoA offtake dengan price deck lintas siklus, bukan harga puncak 2026",efek:{nb:360},label:"Netback US$360"},
 {id:"R05",nama:"Permintaan domestik di bawah proyeksi",kat:"Eksternal",pre:[3,4],post:[3,3],rpn:[12,9],perlakuan:"Reduce",pemilik:"Komersial",kri:"Volume pencampuran B50; kapasitas pesaing yang mencapai FID",syarat:"Offtake take-or-pay sebelum pesaing mencapai FID",efek:{stabil:800},label:"Produksi 800 rb t"},
 {id:"R17",nama:"Protes pemangku kepentingan setempat",kat:"Eksternal",pre:[3,4],post:[3,3],rpn:[12,9],perlakuan:"Reduce",pemilik:"Hubungan pemangku kepentingan / HSSE",kri:"Isu dari gampong, nelayan dan organisasi masyarakat sipil",syarat:"Rencana keterlibatan pemangku kepentingan dengan Pemerintah Aceh berjalan sebelum pekerjaan tapak",efek:null},
 {id:"R01",nama:"Alokasi gas metanol kalah oleh pabrik PIM lain (urea, PIM-3, amonia biru)",kat:"Skenario Bisnis",pre:[3,4],post:[2,4],rpn:[12,8],perlakuan:"Reduce",pemilik:"Perencanaan korporat",kri:"Neraca gas PIM; keputusan PIM-3 dan amonia biru",syarat:"Kontrak gas menyebut pabrik metanol sebagai pengguna akhir; gas urea diamankan lewat kontraknya sendiri",efek:null},
 {id:"R06",nama:"Tidak ada offtake yang bankable",kat:"Komersial",pre:[3,4],post:[2,4],rpn:[12,8],perlakuan:"Transfer",pemilik:"Komersial",kri:"Jumlah MoU/HoA offtake dan kelayakan kredit pembeli",syarat:"HoA offtake mencakup porsi target kapasitas",efek:{nb:360},label:"Jual di pasar spot"},
 {id:"R08",nama:"Persetujuan investasi atau keputusan mitra tertunda",kat:"Manajemen",pre:[3,4],post:[2,4],rpn:[12,8],perlakuan:"Reduce",pemilik:"Sekretariat korporat / Direktur proyek",kri:"Status term sheet mitra JV; persetujuan holding dan Danantara",syarat:"Term sheet mitra ditandatangani di Gerbang 2",efek:{delay:1},label:"COD mundur 1 th"}
];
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
  Object.values(cell).forEach(arr=>arr.forEach((r,n)=>{const [k,d]=r[R.mode],el=$(`.dot[data-r=${r.id}]`);
   const lay=arr.length===1?[[0,0]]:arr.length===2?[[-22,0],[22,0]]:arr.length<=4?[[-20,-13],[20,-13],[-20,13],[20,13]]:[[-38,-13],[0,-13],[38,-13],[-19,13],[19,13],[0,0]];const off=lay[n]||[0,0];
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
  <dt>Perlakuan</dt><dd>${r.perlakuan}</dd><dt>Pemilik (usulan)</dt><dd>${r.pemilik}</dd><dt>KRI</dt><dd>${r.kri}</dd><dt>Syarat pra-FID</dt><dd>${r.syarat}</dd>
  <dt>Dampak NPV</dt><dd>${imp!==null?`<b style="color:#ff8a8d">${usd(imp)}</b> bila "${r.label}" (vs kasus dasar)`:(r.catatan||'Tidak dimodelkan langsung di arus kas.')}</dd></dl>
  ${r.efek?`<button class="btn" id="rcSim">Uji di Simulator</button>`:''}`;
  const b=$('#rcSim');if(b)b.onclick=()=>go('simulator',{...{gas:7,nb:400,delay:0,stabil:900,capex:1100,kek:false},...r.efek});
 }
 $('#dots').onclick=e=>{const d=e.target.closest('.dot');if(!d)return;R.sel=d.dataset.r;place();card()};
 $('#rkMode').onclick=e=>{const b=e.target.closest('.btn');if(!b)return;R.mode=b.dataset.v;$$('#rkMode .btn').forEach(x=>x.classList.toggle('on',x===b));place()};
 $('#rkFil').onclick=e=>{const b=e.target.closest('.btn');if(!b)return;R.fil=b.dataset.c;$$('#rkFil .btn').forEach(x=>x.classList.toggle('on',x===b));place()};
 /* toggles & waterfall */
 const TOG=RISKS.filter(r=>r.efek);
 $('#rkTog').innerHTML=TOG.map(r=>`<button class="btn" data-t="${r.id}"><b>${r.id}</b>${r.label}</button>`).join('')+`<button class="btn" data-t="KEK" style="border-color:var(--g)"><b>R19 tertangani</b>Fasilitas PPh KEK</button>`;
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
 $('#rkToSim').onclick=()=>go('simulator',{gas:7,nb:400,delay:0,stabil:900,capex:1100,kek:false,...R.combo});
 /* matriks 2x2 */
 const sk=DATA.skenario,q=i=>`<button class="q" data-q="${i}" style="border-top:5px solid ${sk[i].c}"><h4>${sk[i].nama}</h4><p class="mute">${sk[i].kode}</p><p>NPV <b>${sk[i].npv}</b> jt · IRR ${sk[i].irr}</p><p>${sk[i].respons}</p></button>`;
 $('#mx').innerHTML=`<div class="yl"><span>Gas mahal/langka</span><span>Gas terjamin</span></div>${q(0)}${q(1)}<div class="yl" style="display:none"></div>${q(2)}${q(3)}<div></div><div class="xl"><span>Pasar ketat</span><span>Pasar surplus →</span></div>`;
 $('#mx .yl').style.gridRow='1/3';
 $('#mx').onclick=e=>{const b=e.target.closest('[data-q]');if(!b)return;const s=sk[+b.dataset.q];go('simulator',{gas:s.gas,nb:s.nb,delay:0,stabil:900,capex:1100,kek:false})};
 /* KRI */
 const K=[['PJBG & surat alokasi ESDM','Pengadaan gas'],['Harga gas kontrak vs US$6,5','Pengadaan gas / Keuangan'],['Harga metanol CFR ASEAN vs impas','Komersial / Keuangan'],['Deviasi kurva S EPC','Direktur proyek']];
 const KS=[1,2,1,0],COL=['#3daa4a','#f5b700','#e5484d'],TX=['Aman','Waspada','Kritis'];
 function kri(){
  $('#kri').innerHTML=K.map((k,i)=>`<button class="btn" data-k="${i}"><span class="lamp" style="background:${COL[KS[i]]};color:${COL[KS[i]]}"></span><b>${k[0]}</b><span class="mute">${TX[KS[i]]} · ${k[1]}</span></button>`).join('');
  const gasBad=KS[0]===2||KS[1]===2,mktBad=KS[2]===2,warn=KS.some(v=>v===1);
  const s=gasBad&&mktBad?3:gasBad?2:mktBad?1:0;
  $('#kriOut').innerHTML=`Proyek sedang bergerak ke skenario: <b style="color:${sk[s].c}">${sk[s].nama}</b>${warn&&s===0?' (ada rambu kuning, pantau ketat)':''}. Respons: ${sk[s].respons}${KS[3]===2?' Jadwal EPC kritis: setiap tahun keterlambatan memangkas NPV ±US$50 jt.':''}`;
 }
 $('#kri').onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;KS[+b.dataset.k]=(KS[+b.dataset.k]+1)%3;kri()};
 /* Monte Carlo */
 const tri=(a,m,b)=>{const u=Math.random(),f=(m-a)/(b-a);return u<f?a+Math.sqrt(u*(b-a)*(m-a)):b-Math.sqrt((1-u)*(b-a)*(b-m))};
 function mc(){
  const N=2000,v=[];for(let i=0;i<N;i++)v.push(model({gas:tri(6,7,9.5),nb:tri(300,380,480)}).npv);
  v.sort((a,b)=>a-b);const pPos=v.filter(x=>x>0).length/N,med=v[N/2|0],p10=v[N*.1|0],p90=v[N*.9|0];
  const lo=-1500,hi=500,bins=40,bw=(hi-lo)/bins,cnt=Array(bins).fill(0);v.forEach(x=>{const k=Math.max(0,Math.min(bins-1,Math.floor((x-lo)/bw)));cnt[k]++});
  const s=$('#mcSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;const L=10,B=24,mx=Math.max(...cnt),cw=(W-2*L)/bins;
  s.innerHTML=cnt.map((c,i)=>`<rect x="${L+i*cw+1}" y="${H-B-(c/mx)*(H-B-10)}" width="${cw-2}" height="${(c/mx)*(H-B-10)}" fill="${lo+i*bw>=0?'#3daa4a':'#2ba3e0'}" rx="2"/>`).join('')+
   [-1500,-1000,-500,0,500].map(t=>`<text x="${L+(t-lo)/bw*cw}" y="${H-6}" font-size="11" fill="#a9b8d3" text-anchor="middle">${fmt(t)}</text>`).join('')+
   `<line x1="${L+(0-lo)/bw*cw}" x2="${L+(0-lo)/bw*cw}" y1="6" y2="${H-B}" stroke="#fff" stroke-dasharray="4 4"/>`;
  $('#mcOut').innerHTML=`Peluang NPV > 0: <b style="color:${pPos>.2?'#7fe08b':'#ff8a8d'}">${fmt(pPos*100,1)}%</b> · median ${usd(med)} · P10 ${usd(p10)} · P90 ${usd(p90)}. Dengan ketidakpastian harga saja, peluang proyek bernilai positif kecil; kontrak gas dan offtake mempersempit sebaran ini.`;
 }
 $('#mcRun').onclick=mc;
 onShow.risiko=()=>requestAnimationFrame(()=>{place();card();wf();kri();mc()});
 new ResizeObserver(()=>{if($('#v-risiko').classList.contains('act')){wf();mc()}}).observe($('#wfFig'));
})();
