/* ===== Presentasi · Cerita Bab 1–13 (Laporan FS V37) ===== */
(()=>{
 const sec=document.getElementById('v-presentasi');if(!sec||!document.getElementById('bScene'))return;
 const ST={k:['Konteks','#6fd0ff'],ok:['Layak','#7fe08b'],bs:['Layak bersyarat','#f9c74f'],np:['Belum terpenuhi','#ff8a8d'],no:['Belum layak','#ff8a8d'],dec:['Keputusan','#f5b700']};
 const FID=['Gas terikat','Offtake terikat','Biaya tervalidasi','Tapak & insentif','Pendanaan sehat'];
 /* mini visual helpers (SVG) */
 const T=(x,y,s,o='')=>`<text x="${x}" y="${y}" ${o}>${s}</text>`;
 function bars(items,max,unit,opt={}){const W=360,rowH=34,H=items.length*rowH+8,L=opt.L||118;let o='';items.forEach((it,i)=>{const y=6+i*rowH,w=Math.max(2,(W-L-60)*it[1]/max);o+=T(0,y+17,it[0],'font-size="12" fill="#c4d3ea"')+`<rect x="${L}" y="${y+4}" width="${w}" height="18" rx="5" fill="${it[2]||'#2ba3e0'}"><animate attributeName="width" from="0" to="${w}" dur=".8s" fill="freeze"/></rect>`+T(L+w+6,y+18,it[3]||it[1]+(unit||''),'font-size="12.5" font-weight="700" fill="#fff"')});
  if(opt.line!=null){const x=L+(W-L-60)*opt.line/max;o+=`<line x1="${x}" x2="${x}" y1="0" y2="${H}" stroke="#f5b700" stroke-dasharray="4 3"/>`+T(x+3,H-2,opt.lineT,'font-size="11" fill="#f5b700"')}
  return `<svg viewBox="0 0 ${W} ${H}">${o}</svg>`}
 function timeline(pts){const W=360,H=96;let o=`<line x1="14" x2="${W-14}" y1="44" y2="44" stroke="rgba(255,255,255,.3)" stroke-width="3"/>`;pts.forEach((p,i)=>{const x=14+i*(W-28)/(pts.length-1);o+=`<circle cx="${x}" cy="44" r="8" fill="${p[2]||'#2ba3e0'}" stroke="#fff" stroke-width="2"><animate attributeName="r" from="0" to="8" dur=".4s" begin="${i*.15}s" fill="freeze"/></circle>`+T(x,26,p[0],'font-size="12" font-weight="700" fill="#fff" text-anchor="middle"')+p[1].split('|').map((s,k)=>T(x,68+k*13,s,'font-size="10.5" fill="#c4d3ea" text-anchor="middle"')).join('')});return `<svg viewBox="0 0 ${W} ${H}">${o}</svg>`}
 function gauge(v,max,lbl,sub){const r=62,c=Math.PI*r,f=v/max;return `<svg viewBox="0 0 360 150"><path d="M118 118 A62 62 0 0 1 242 118" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="16" stroke-linecap="round"/><path d="M118 118 A62 62 0 0 1 242 118" fill="none" stroke="#e5484d" stroke-width="16" stroke-linecap="round" stroke-dasharray="${c*f} ${c}"/>${T(180,108,lbl,'font-size="30" font-weight="800" fill="#ff8a8d" text-anchor="middle"')}${T(180,140,sub,'font-size="12" fill="#c4d3ea" text-anchor="middle"')}</svg>`}
 function donut(parts){let a=-Math.PI/2,o='';const R=54,cx=90,cy=72;parts.forEach(p=>{const b=a+p[0]/100*2*Math.PI,x1=cx+R*Math.cos(a),y1=cy+R*Math.sin(a),x2=cx+R*Math.cos(b),y2=cy+R*Math.sin(b);o+=`<path d="M${x1} ${y1} A${R} ${R} 0 ${p[0]>50?1:0} 1 ${x2} ${y2}" fill="none" stroke="${p[2]}" stroke-width="24"/>`;a=b});
  return `<svg viewBox="0 0 360 150">${o}${T(cx,cy+5,'SPV','font-size="14" font-weight="800" fill="#fff" text-anchor="middle"')}${parts.map((p,i)=>`<rect x="176" y="${30+i*30}" width="12" height="12" rx="3" fill="${p[2]}"/>`+T(194,41+i*30,`${p[0]}% ${p[1]}`,'font-size="12.5" fill="#fff"')).join('')}</svg>`}
 function flow(steps){const W=360,n=steps.length,w=(W-(n-1)*8)/n;return `<svg viewBox="0 0 ${W} 86">${steps.map((s,i)=>{const x=i*(w+8);return `<rect x="${x}" y="14" width="${w}" height="46" rx="8" fill="${s[1]}" opacity=".9"><animate attributeName="opacity" from="0" to=".9" dur=".4s" begin="${i*.12}s" fill="freeze"/></rect>`+s[0].split('|').map((t,k,arr)=>T(x+w/2,40+(k-(arr.length-1)/2)*12,t,'font-size="10.5" font-weight="700" fill="#0b1f44" text-anchor="middle"')).join('')+(i<n-1?T(x+w+4,41,'›','font-size="14" fill="#fff" text-anchor="middle"'):'')}).join('')}${T(W/2,80,'gas bumi → metanol grade AA','font-size="10.5" fill="#c4d3ea" text-anchor="middle"')}</svg>`}
 function quad(){const sk=DATA.skenario;return `<svg viewBox="0 0 360 170">${sk.map((s,i)=>{const x=(i%2)*180,y=(i/2|0)*80;return `<rect x="${x+2}" y="${y+2}" width="176" height="76" rx="10" fill="${s.c}" fill-opacity=".18" stroke="${s.c}"/>`+T(x+12,y+24,s.nama,`font-size="13" font-weight="800" fill="${s.c}"`)+T(x+12,y+46,'NPV '+s.npv,'font-size="12" fill="#fff"')+T(x+12,y+64,'US$ jt','font-size="10.5" fill="#c4d3ea"')}).join('')}</svg>`}
 /* scenes */
 const S=[
  {n:0,act:'Pembuka',t:'Bisakah PI membuat metanol dari gas baru tanpa mengurangi gas pupuk, dan dengan syarat apa?',q:'Studi kelayakan pabrik metanol berbasis gas bumi 1 Mtpa di PIM, KEK Arun Lhokseumawe · Kelompok 33.',st:'k',open:1,
   n2:'Selamat pagi. Kami akan menjawab satu pertanyaan dalam 13 bab. Kami bagi menjadi empat babak: mengapa proyek ini penting, apa yang dibangun, di mana dan bagaimana menjalankannya, lalu apakah layak. Di bagian bawah layar ada lima syarat FID; perhatikan bagaimana setiap bab menemukan satu atau dua syarat.'},
  {n:1,act:'Mengapa',t:'Gas untuk pupuk kian langka, sementara B50 menaikkan impor metanol',q:'Pendahuluan: masalah, pertanyaan studi, dan batasannya.',st:'k',bg:'img/kolom.webp',
   nums:[['±68%','kebutuhan metanol 2025 dipenuhi impor (±1,3 juta t)','#ff8a8d'],['177→534','MMSCFD defisit gas Jabar–Sumatra 2025→2034 (PGN)','#f9c74f'],['178,3','dari 842 BBTUD kebutuhan gas pupuk 2026 yang mendapat HGBT','#6fd0ff']],
   pts:['Permen ESDM 6/2016: industri pupuk prioritas ke-3 alokasi gas, metanol ke-4. Metanol satu antrean di belakang pupuk.','Satu-satunya produsen, KMI Bontang (±660 ribu t), produksi aktual ±0,3–0,4 juta t; impor ±US$400 juta per tahun.','Studi meja berbasis data sekunder (batas 2 Desember 2026) dengan CAPEX AACE Kelas 5, sehingga rekomendasinya berupa conditional go menuju FS bankable.'],
   viz:['Defisit gas koridor barat (MMSCFD)',()=>bars([['2025',177,'#f9c74f'],['2034',534,'#e5484d']],560,'')],
   so:'Setiap usulan memakai gas untuk produk selain pupuk wajib menjawab: gas dari mana, dan apakah gas itu dibutuhkan pupuk?',fid:[0],go:'kerangka',
   n2:'Dua tekanan bertemu. Gas di koridor barat menurun dan pupuk didahulukan, sementara B50 membuat impor metanol membesar. Karena data kami sekunder dan biaya masih Kelas 5, hasil akhirnya bukan go penuh, melainkan go bersyarat menuju studi bankable.'},
  {n:2,act:'Mengapa',t:'Metanol memakai kompetensi inti PI: mengolah gas lewat reforming',q:'Kesesuaian strategis dengan bisnis dan rencana jangka panjang Pupuk Indonesia.',st:'ok',bg:'img/proses.webp',
   nums:[['US$406 jt','nilai impor metanol 2025 (WITS)','#ff8a8d'],['2,5 juta t','perkiraan kebutuhan era B50 (Menteri ESDM, Jul 2026)','#6fd0ff'],['±0,4 juta t','produksi metanol domestik','#f9c74f']],
   pts:['Amonia dan metanol sama-sama berawal dari reforming gas: pengalaman operator dan rekayasa grup bisa dipakai.','CO₂ dari pabrik amonia yang tersisa setelah kebutuhan urea dapat menjadi karbon tambahan, asal hidrogen tersedia.','Metanol masuk peta jalan grup 2026–2029; FS bersama PETRONAS Chemicals (Jul 2025); rencana dua pabrik Lhokseumawe dan Bontang (Apr 2026).'],
   viz:['Pasokan domestik vs kebutuhan B50 (juta t)',()=>bars([['Produksi domestik',.4,'#f9c74f','0,4'],['Kebutuhan B50',2.5,'#2ba3e0','2,5']],2.8,'')],
   so:'Diversifikasi ke metanol mengurangi ketergantungan pada pupuk bersubsidi, dengan satu pagar: gas pupuk dipenuhi lebih dulu.',fid:[],go:'kerangka',
   n2:'Secara strategis proyek ini masuk akal. Teknologinya serumpun dengan amonia, dan ada celah impor yang nyata. Tetapi kami memasang pagar sejak awal: gas untuk pupuk tidak boleh dikorbankan.'},
  {n:3,act:'Apa',t:'Satu train 1 Mtpa di tapak brownfield PIM, beroperasi Mei 2031',q:'Gambaran proyek: kapasitas, produk, pasar sasaran, dan linimasa.',st:'ok',bg:'img/pabrik-senja.webp',
   nums:[['900 rb t','produksi stabil per tahun (ramp-up 700 → 850)','#7fe08b'],['US$1,05 M','investasi indikatif (faktor kapasitas)','#6fd0ff'],['±30%','margin EBITDA kondisi stabil (±US$109,5 jt/th)','#f9c74f']],
   pts:['Pembeli utama produsen biodiesel 60–70% lewat take-or-pay ≥10 tahun dengan floor ±US$400/t; formalin dan kimia 15–20%; captive 3–5%; ekspor 10–15%.','Asumsi dasar: gas 30 MMBtu/t pada US$7/MMBtu, di antara HGBT US$6,5 dan gas Andaman ±US$9.','Meski EBITDA positif, proyek baru impas pada netback ±US$468/t.'],
   viz:['Linimasa proyek',()=>timeline([['Des 2027','FID','#f5b700'],['2028–2031','EPCC|±40 bulan','#2ba3e0'],['Mei 2031','COD','#3daa4a'],['2056','akhir umur|25 tahun','#8a97ad']])],
   so:'Harga gas dan harga jual dalam kontrak menjadi penentu kelayakan, bukan kapasitas.',fid:[1],go:'simulator',
   n2:'Yang kami kaji adalah satu train 1 juta ton di tapak PIM yang sudah ada. EBITDA-nya positif, sekitar 30 persen. Tetapi titik impasnya US$468 per ton. Simpan angka itu, karena akan muncul lagi di Bab 4 dan Bab 11.'},
  {n:4,act:'Apa',t:'Celah impor nyata, tetapi bisa tertutup: kapasitas 2031 hingga 5,66 juta t',q:'Kajian pasar dan pemasaran.',st:'bs',bg:'img/kapal.webp',
   nums:[['2,5–2,9 juta t','kebutuhan era B50 (dari 1,8–1,9 juta t pada 2025)','#6fd0ff'],['5,66 juta t','kapasitas yang diumumkan untuk 2031','#ff8a8d'],['US$360/t','harga pasar dasar, di bawah impas US$468/t','#f9c74f']],
   pts:['Membangun Lhokseumawe saja tetap menyisakan surplus nasional 1,66–2,06 juta t.','Sumatra belum punya produsen metanol, tetapi biodiesel Riau dan Lampung hanya menyerap 0,46–0,51 juta t: kurang dari separuh keluaran pabrik.','Netback US$400/t adalah target floor kontrak, bukan proyeksi pasar.'],
   viz:['Harga pasar vs titik impas (US$/t)',()=>bars([['Pasar dasar',360,'#8a97ad'],['Floor kontrak',400,'#2ba3e0'],['Impas gas 6,5',453,'#f9c74f'],['Impas gas 7',468,'#e5484d']],520,'',{line:468,lineT:'impas'})],
   so:'Waktu masuk dan kontrak offtake lebih menentukan daripada volume pasar.',fid:[1],go:'peta',
   n2:'Pasar ada, tetapi celahnya sementara. Bila semua rencana pabrik jadi, Indonesia surplus. Harga pasar rata-rata US$360, jauh di bawah impas 468. Jadi syarat kedua muncul: offtake take-or-pay dengan harga di atas impas.'},
  {n:5,act:'Apa',t:'Gas untuk metanol yang sudah terkontrak: nol',q:'Kajian bahan baku gas.',st:'np',bg:'img/dermaga.webp',
   nums:[['±91 BBTUD','kebutuhan gas 1 Mtpa (85–100 MMSCFD)','#6fd0ff'],['0 MMSCFD','gas metanol terkontrak saat ini','#ff8a8d'],['US$6,5 / 7 / 9','target / kasus dasar / skenario tekanan per MMBtu','#f9c74f']],
   pts:['Sumber utama Tangkulo, South Andaman: MoU PI–Mubadala bersifat penjajakan, tanpa volume, harga, atau tanggal.','Sisa ±140 MMSCFD Tangkulo tidak diasumsikan tersedia bagi PI.','CO₂ co-feed 150–200 ribu t/th hanya opsi FS/FEED, bukan kasus dasar. Gas guardrail: pasokan pupuk didahulukan.'],
   viz:['Gas terkontrak vs kebutuhan',()=>gauge(0,91,'0 / 91','BBTUD terkontrak untuk metanol')],
   so:'GSA/HoA dengan volume pasti wajib ada sebelum FID. Tanpa gas terkontrak, tidak ada proyek.',fid:[0],go:'peta',
   n2:'Ini temuan paling keras. Gas yang benar-benar terkontrak untuk metanol: nol. Yang ada baru MoU tanpa volume dan harga. Karena itu syarat pertama FID adalah gas terikat, paling mahal US$6,5.'},
  {n:6,act:'Apa',t:'Teknologinya matang; yang belum terkunci adalah basis desain',q:'Aspek teknis: proses, kebutuhan utilitas, lahan, dan terminal.',st:'ok',bg:'img/control-room.webp',
   nums:[['30 MMBtu/t','konsumsi gas HHV (26,8 LHV), angka screening','#6fd0ff'],['40–60 ha','lahan indikatif satu train','#7fe08b'],['≥30.000 DWT','tanker kimia, draft acuan ≥10 m','#f9c74f']],
   pts:['SMR, ATR, dan Combined Reforming tetap kandidat sampai data komposisi gas tersedia; 300 dan 500 KTA hanya pembanding skala.','Prioritas bukan memilih licensor, melainkan mengunci basis desain: kapasitas, gas assay, harga gas, hari operasi, spesifikasi produk, battery limits.','Setelah basis desain disepakati, proposal licensor dapat dibandingkan secara setara.'],
   viz:['Alur proses',()=>flow([['Gas|bumi','#6fd0ff'],['Reforming|SMR/ATR','#f9c74f'],['Sintesis|metanol','#7fe08b'],['Distilasi','#fbac40'],['Grade|AA','#ffffff']])],
   so:'Risiko teknis rendah; biaya baru tervalidasi setelah basis desain dan estimasi CAPEX Kelas 3.',fid:[2],go:'game',
   n2:'Dari sisi teknologi kami tidak khawatir: rute gas ke metanol sudah matang di dunia. Yang perlu dilakukan adalah mengunci basis desain, supaya penawaran licensor dan biaya bisa divalidasi. Itu syarat ketiga: biaya tervalidasi.'},
  {n:7,act:'Di mana & bagaimana',t:'PIM didahulukan bersyarat; Bontang alternatif yang unggul skor tetapi belum punya gas',q:'Kajian lokasi pabrik.',st:'bs',bg:'img/dermaga.webp',
   nums:[['3,65 vs 3,49','skor tertimbang Bontang vs PIM','#f9c74f'],['152,6 ha','lahan HGB PIM di dalam KEK Arun','#7fe08b'],['US$6,77','harga gas PIM yang menyamai NPV Bontang (gas US$6,5)','#6fd0ff']],
   pts:['Hanya Lhokseumawe yang punya dokumen dengan penjual gas (MoU Mubadala), plus dermaga, ORF, dan dekat klaster biodiesel Sumatra.','Pindah ke Bontang sebelum Gerbang 2 bila: sisa 140 MMSCFD terikat pihak lain, MoU tidak naik menjadi HoA ≥85–100 MMSCFD, atau harga gas melebihi US$7.','Fakfak dan Pulau Yamdena tidak dilanjutkan: tanpa alokasi gas metanol dan jauh dari pasar biodiesel.'],
   viz:['Skor multikriteria lokasi',()=>bars([['Bontang (KIE)',3.65,'#2ba3e0','3,65'],['Lhokseumawe (PIM)',3.49,'#3daa4a','3,49']],4.2,'')],
   so:'Lokasi bukan pilihan permanen: pemicu peninjauan ditulis eksplisit. Bila kedua lokasi gagal, FID ditunda, bukan dipaksakan.',fid:[0,3],go:'peta',
   n2:'Menariknya, Bontang menang tipis di skor. Kami tetap mendahulukan PIM karena hanya PIM yang punya dokumen gas, lahan di KEK, dan dekat pembeli Sumatra. Tetapi kami tulis pemicunya: bila gas Andaman tidak didapat, kami pindah ke Bontang.'},
  {n:8,act:'Di mana & bagaimana',t:'Tidak ada larangan, tetapi Aceh menambah tiga lapis aturan',q:'Aspek regulasi, kebijakan, dan perizinan.',st:'bs',bg:'img/kolom.webp',
   nums:[['3 lapis','UU sektoral · UUPA 11/2006 · qanun Aceh dan kabupaten/kota','#6fd0ff'],['453 → 432','impas US$/t dengan fasilitas PPh KEK (gas US$6,5)','#7fe08b'],['15%','pajak minimum global bisa menggerus insentif','#ff8a8d']],
   pts:['Tapak terbelah: kompleks PIM di Aceh Utara, Kawasan Kilang Arun di Kota Lhokseumawe; ini menentukan penerbit izin, qanun, dan pajak daerah.','HGBT belum dijamin untuk pabrik metanol baru; perusahaan proyek perlu diusulkan sebagai pengguna HGBT.','Jalur kritis: Persetujuan Lingkungan, KKPR Laut, alokasi dan harga gas. Setiap bulan terlambat menggeser COD Mei 2031.'],
   viz:['Efek insentif pada impas (US$/t, gas 6,5)',()=>bars([['Tanpa insentif',453,'#f9c74f'],['Dengan PPh KEK',432,'#3daa4a']],520,'')],
   so:'Persil harus dipastikan di dalam delineasi KEK Arun dan struktur JV diuji terhadap pajak minimum global sebelum Gerbang 2.',fid:[3],go:'risiko',
   n2:'Regulasi tidak melarang, tetapi kompleks karena otonomi khusus Aceh. Insentif KEK membantu menurunkan impas sekitar 20 dolar, namun bisa tergerus pajak minimum global bila ada mitra asing di ekuitas. Itu syarat keempat: tapak dan insentif pasti.'},
  {n:9,act:'Di mana & bagaimana',t:'Metanol tergolong potensi bahaya besar; masyarakat harus dilibatkan sebelum FID',q:'Aspek lingkungan, sosial, dan K3.',st:'bs',bg:'img/pekerja.webp',
   nums:[['±0,40 t CO₂','per ton metanol, lingkup 1 (batas atas, tanpa co-feed)','#f9c74f'],['AMDAL','Persetujuan Lingkungan via Amdalnet; KKPRL dan SLO di jalur kritis','#6fd0ff'],['2056','lahan atau HGB harus berlaku sampai akhir operasi','#7fe08b']],
   pts:['Reformer baru boleh menyala setelah Pertek dan SLO terbit.','QRA wajib mencakup efek domino dengan tetangga industri: amonia PIM, Perta Arun Gas, PEMA.','Konsultasi gampong ring 1–3 dan nelayan, keterbukaan informasi risiko, dan mekanisme pengaduan sebelum konstruksi; belajar dari proyek GAIA.'],
   viz:['Urutan perizinan lingkungan',()=>timeline([['KKPR','darat|dan laut','#6fd0ff'],['Penapisan','AMDAL','#2ba3e0'],['KA–Andal','konsultasi|publik','#f9c74f'],['PL + Pertek','prasyarat|izin','#7fe08b'],['SLO','reformer|menyala','#fbac40']])],
   so:'Keterlibatan yang terlambat mengubah isu teknis menjadi isu kepercayaan. AMDAL, QRA, dan kajian bahaya alam harus selesai sebelum FID.',fid:[3],go:'risiko',
   n2:'Metanol mudah terbakar dan beracun, jadi pabrik ini masuk kategori bahaya besar. Pelajaran dari proyek lain: libatkan masyarakat sejak FS, bukan setelah FID. Kalau terlambat, isu teknis berubah menjadi isu kepercayaan.'},
  {n:10,act:'Di mana & bagaimana',t:'SPV dikendalikan grup PI, EPCC lump-sum turnkey, tetapi kas tahun pertama defisit',q:'Aspek organisasi, SDM, kontrak, dan jadwal.',st:'ok',bg:'img/pekerja.webp',
   nums:[['55/25/20','grup PI / mitra operator-trader / konsorsium offtaker','#7fe08b'],['US$630 + 420 jt','utang 60% + ekuitas 40%','#6fd0ff'],['±0,55×','DSCR tahun pertama, di bawah syarat 1,3×','#ff8a8d']],
   pts:['Lisensi teknologi (PDP) dipisahkan dari EPCC LSTK konsorsium internasional bersama PT Rekayasa Industri.','Puncak konstruksi 1.950 personel; operasi 195 tetap dan ±85 alih daya, dengan preferensi tenaga kerja lokal (Qanun Aceh 7/2014).','Recusal offtaker 20% dan opini pajak GMT sebelum Gerbang 2; NTP EPCC ditahan sampai gas terikat.'],
   viz:['Struktur kepemilikan SPV',()=>donut([[55,'grup PI (PI 35 + PIM 20)','#3daa4a'],[25,'mitra operator/trader','#2ba3e0'],[20,'konsorsium offtaker','#f9c74f']])],
   so:'Organisasi siap dijalankan, tetapi pendanaan butuh masa tenggang atau dukungan sponsor untuk menutup defisit kas tahun pertama.',fid:[4],go:'strategi',
   n2:'Struktur organisasinya bisa dijalankan: SPV dengan grup PI sebagai pengendali, dan EPC harga tetap yang memindahkan risiko biaya ke kontraktor. Masalahnya di pendanaan: DSCR tahun pertama hanya 0,55, padahal bank biasanya minta 1,3. Itu syarat kelima: pendanaan sehat.'},
  {n:11,act:'Layak?',t:'Belum layak secara finansial: impas US$468/t, pasar US$360/t',q:'Aspek keuangan: arus kas 25 tahun, CAPEX US$1.050 jt, diskonto 10%.',st:'no',bg:'img/control-room.webp',
   nums:[['−US$345 jt','NPV kasus dasar','#ff8a8d'],['5,41%','IRR proyek, di bawah ambang 10%','#ff8a8d'],['US$468/t','netback impas pada gas US$7','#f9c74f']],
   pts:['Setiap US$50 jt tambahan CAPEX memangkas NPV ±US$41 jt; pembebasan PPh 10 tahun memperbaiki NPV menjadi −US$288 jt.','NPV positif baru muncul pada kombinasi: gas US$6 dan netback US$480 (+US$215 jt), atau netback US$450 dengan PPh 10 tahun (+US$14 jt).','Paket ALP terbaik (harga tinggi + CO₂ + insentif) memberi IRR proyek 15,2%, tetapi bergantung pada kontrak yang belum ada.'],
   viz:['Netback yang dibutuhkan vs yang tersedia (US$/t)',()=>bars([['Pasar rata-rata siklus',360,'#8a97ad'],['Floor kontrak',400,'#2ba3e0'],['Impas, gas 6,5',453,'#f9c74f'],['Impas, gas 7',468,'#e5484d'],['Impas, gas 9',529,'#b3261e']],560,'',{line:468,lineT:'kasus dasar'})],
   so:'Kelayakan ditentukan dua kontrak: gas ≤US$6,5/MMBtu dan offtake dengan netback ≥US$453–468/t.',fid:[1,2,4],go:'simulator',
   n2:'Angka intinya: NPV minus 345 juta dolar, IRR 5,4 persen. Proyek ini tidak rugi di tingkat operasi, tetapi belum menutup biaya modal. Silakan uji sendiri di simulator: geser gas dan netback, dan lihat kombinasi kontrak apa yang membuat NPV positif.'},
  {n:12,act:'Layak?',t:'Risiko terpusat pada gas dan kontrak; hanya Jalan Mulus yang bernilai positif',q:'Analisis risiko dan skenario 2031.',st:'no',bg:'img/pekerja.webp',
   nums:[['20 risiko','76 penyebab, 76 perlakuan (66 reduce, 7 transfer, 3 avoid)','#6fd0ff'],['4 → 0','risiko Ekstrem sebelum → sesudah mitigasi','#7fe08b'],['4 Tinggi','tersisa: pasokan gas, harga gas, harga metanol, jadwal EPC','#ff8a8d']],
   pts:['Dua sumbu skenario: gas (terjamin vs langka/mahal) dan pasar (ketat vs kelebihan pasokan).','Bukti hingga Desember 2026 condong ke sisi gas mahal: Andaman dilaporkan ±US$9, Tangkulo sudah diarahkan ke pembeli lain.','Gate review: Uji 1 belum lolos, sehingga syarat pra-FID harus menjauhkan modal dari kondisi Terganjal Gas dan Terdampar.'],
   viz:['NPV per skenario (US$ jt)',quad],
   so:'Keputusan investasi ditentukan oleh syarat pra-FID, terutama kontrak gas pada harga terjangkau, bukan oleh satu prakiraan.',fid:[0,1],go:'risiko',
   n2:'Setelah mitigasi tidak ada lagi risiko ekstrem, tetapi empat tetap tinggi, dan tiga di antaranya soal kontrak. Dari empat skenario, hanya Jalan Mulus yang bisa positif. Karena itu kami tidak bertumpu pada satu ramalan, tetapi pada syarat yang harus dipenuhi sebelum FID.'},
  {n:13,act:'Layak?',t:'Go bersyarat untuk pengembangan; No-Go untuk FID saat ini',q:'Kesimpulan dan rekomendasi (Systemic Foresight 7I).',st:'dec',bg:'img/pabrik-malam.webp',
   nums:[['Opsi D','go bersyarat berbasis kontrak: skor 3,50, tidak gagal di skenario mana pun','#7fe08b'],['5 syarat','gas, offtake, biaya, tapak dan insentif, pendanaan','#f9c74f'],['3 gerbang','Mar · Jun · Des 2027 (FID)','#6fd0ff']],
   pts:['Opsi A (jalan terus) dan B (pindah ke Bontang) menanam modal sebelum kontrak terkunci; C (tunda dan lepas) aman tetapi kehilangan nilai strategis.','Gerbang 1 (Mar 2027): HoA gas ≥85 MMSCFD, persil di KEK. Gerbang 2 (Jun 2027): term sheet PJBG, HoA offtake ≥60%. Gerbang 3 (Des 2027): FID bila NPV ≥0, IRR ≥10%, DSCR ≥1,3×.','Bila gerbang gagal: alihkan ke Bontang atau tunda, sehingga kerugian terbatas pada biaya pengembangan.'],
   viz:['Skor multikriteria opsi (Tabel 13.3)',()=>bars([['A · Jalan terus',2.60,'#8a97ad','2,60'],['B · Bontang',2.55,'#2ba3e0','2,55'],['C · Tunda & lepas',3.35,'#f9c74f','3,35'],['D · Go bersyarat',3.50,'#3daa4a','3,50']],4.2,'')],
   so:'Waktunya sekarang: gas Andaman sedang dialokasikan, pesaing menuju FID, dan pembeli biodiesel mencari pasokan untuk B50.',fid:[0,1,2,3,4],go:'strategi',
   n2:'Rekomendasi kami: lanjutkan pengembangan, tetapi jangan ambil FID hari ini. Kami kunci kontrak dulu lewat tiga gerbang di 2027. Kalau gagal, pindah ke Bontang atau tunda, dan kerugiannya hanya biaya pengembangan. Terima kasih, kami siap berdiskusi.'}
 ];
 const ACTS=['Pembuka','Mengapa','Apa','Di mana & bagaimana','Layak?'];
 let cur=0,step=0,build=true,t0=null,tm=null;const seen=new Set([0]);
 const GOL={kerangka:'Kerangka Pikir',simulator:'Simulator',peta:'Peta 3D',risiko:'Risiko',strategi:'Strategic Thinking',game:'Game Keputusan'};
 function rail(){let h='',la='';S.forEach((s,i)=>{if(s.act!==la){h+=`<div class="act-h">${s.act}</div>`;la=s.act}const c=ST[s.st][1];h+=`<button data-i="${i}" class="${i===cur?'on':''}${seen.has(i)?' seen':''}" style="--sc:${c}" title="${s.t.replace(/"/g,'')}"><i>${i||'★'}</i><span>${i?'Bab '+i:'Pembuka'}</span><em></em></button>`});$('#bRail').innerHTML=h;const b=$('#bRail .on');if(b&&innerWidth<860)b.scrollIntoView({inline:'center',block:'nearest'})}
 function lit(){const l=new Set();S.slice(0,cur+1).forEach(s=>(s.fid||[]).forEach(f=>l.add(f)));return l}
 function scene(anim=true){const s=S[cur],c=ST[s.st],L=lit(),now=new Set(s.fid||[]),max=s.pts?s.pts.length:0;
  const el=$('#bScene');el.dataset.n=cur?String(cur).padStart(2,'0'):'';el.style.setProperty('--bg',s.bg?`url(${s.bg})`:'none');el.style.setProperty('--sc',c[1]);
  let h;
  if(s.open){h=`<div class="bhead anim"><span class="bst">${c[0]}</span><span class="tag">ALP Kelompok 33 · Laporan FS V37</span></div><h3 class="bttl anim" style="max-width:24ch;font-size:clamp(26px,3.6vw,42px)">${s.t}</h3><p class="bq anim">${s.q}</p>
   <div class="bacts">${[['Mengapa','Bab 1–2','gas menurun, impor metanol naik','#6fd0ff',1],['Apa','Bab 3–6','pabrik, pasar, gas, teknologi','#7fe08b',3],['Di mana & bagaimana','Bab 7–10','lokasi, regulasi, LST, organisasi','#f9c74f',7],['Layak?','Bab 11–13','keuangan, risiko, keputusan','#ff8a8d',11]].map(a=>`<button data-j="${a[4]}" style="--c:${a[3]}"><b>${a[0]}</b><span>${a[1]} · ${a[2]}</span></button>`).join('')}</div>
   <div class="bso" style="margin-top:16px">Jawaban singkat di akhir: <b>layak bersyarat</b>. Lima syarat FID akan muncul satu per satu sepanjang paparan.</div>`}
  else{h=`<div class="bhead anim"><span class="bst">${c[0]}</span><span class="tag">Bab ${s.n} · ${s.act}</span><span class="mute" style="font-size:13px">${s.q}</span></div>
   <h3 class="bttl anim">${s.t}</h3>
   <div class="bnums anim">${s.nums.map(n=>`<div style="--c:${n[2]}"><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div>
   <div class="bbody"><ul class="bpts">${s.pts.map((p,k)=>`<li data-k="${k+1}" class="${build&&k>=step?'hid':k===step-1&&anim?'show':''}">${p}</li>`).join('')}</ul>
   <div class="bviz"><h5>${s.viz[0]}</h5>${s.viz[1]()}</div></div>
   <div class="bso ${build&&step<max?'hid':''}"><b>So what?</b> ${s.so}</div>`}
  h+=`<div class="bfoot"><div class="bthread"><span style="border:0;color:#c4d3ea;padding-left:0">Syarat FID:</span>${FID.map((f,k)=>`<span class="${L.has(k)?'lit':''}${now.has(k)&&!s.open?' now':''}">${k+1}. ${f}</span>`).join('')}</div>${s.go?`<button class="btn" id="bGo">Jelajahi di ${GOL[s.go]} →</button>`:''}</div>`;
  el.innerHTML=h;if(anim){el.classList.remove('in');void el.offsetWidth;el.classList.add('in')}
  const g=$('#bGo');if(g)g.onclick=()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(s.go==='game')go('eksplorasi');else if(s.go==='simulator')go('simulator',{gas:7,nb:400,capex:1050,kek:false,delay:0,stabil:900,int:30,r:.1,life:25,ekspor:0});else go(s.go)};
  $$('#bScene [data-j]').forEach(b=>b.onclick=()=>to(+b.dataset.j));
  $('#bNum').textContent=`${cur?'Bab '+cur:'Pembuka'} · ${cur+1}/${S.length}`;$('#bProg').style.width=((cur+1)/S.length*100)+'%';
  $('#bNotes').textContent=s.n2;$('#bNextT').textContent=S[cur+1]?(S[cur+1].n?'Bab '+S[cur+1].n+': ':'')+S[cur+1].t:'Selesai · tanya jawab';
  const more=build&&!s.open&&step<max;$('#bNext').textContent=more?`Poin ${step+1}/${max} →`:cur<S.length-1?'Bab berikutnya →':'Selesai';
  rail()}
 function to(i){cur=Math.max(0,Math.min(S.length-1,i));step=build?0:9;seen.add(cur);scene()}
 function next(){const s=S[cur],max=s.pts?s.pts.length:0;if(build&&!s.open&&step<max){step++;scene(false)}else if(cur<S.length-1)to(cur+1)}
 function prev(){const s=S[cur];if(build&&step>0&&!s.open){step--;scene(false)}else if(cur>0){to(cur-1);if(build){step=(S[cur].pts||[]).length;scene(false)}}}
 $('#bNext').onclick=next;$('#bPrev').onclick=prev;
 $('#bRail').onclick=e=>{const b=e.target.closest('[data-i]');if(b)to(+b.dataset.i)};
 $('#bBuild').onclick=()=>{build=!build;$('#bBuild').classList.toggle('on',build);$('#bBuild').setAttribute('aria-pressed',build);step=build?0:9;scene(false)};
 $('#bPresB').onclick=()=>{$('#bPres').classList.toggle('on');$('#bPresB').classList.toggle('on');if(!tm){t0=Date.now();tm=setInterval(()=>{const s=(Date.now()-t0)/1000|0;$('#bTime').textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)}};
 $('#bReset').onclick=()=>{t0=Date.now()};
 $('#bFull').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await $('#babwrap').requestFullscreen()}catch(e){$('#bFull').textContent='Tidak didukung'}};
 let sx=null;$('#bScene').addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});$('#bScene').addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)(d<0?next:prev)();sx=null});
 document.addEventListener('keydown',e=>{if(!sec.classList.contains('act')||sec.dataset.mode!=='bab'||e.target.matches('input,textarea'))return;
  if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();next()}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();prev()}else if(e.key==='p'||e.key==='P')$('#bPresB').click();else if(e.key==='f'||e.key==='F')$('#bFull').click()});
 $('#pMode').onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;sec.dataset.mode=b.dataset.m;$$('#pMode .btn').forEach(x=>x.classList.toggle('on',x===b));if(b.dataset.m==='ppt'){const d=$('#deck');if(d)d.dispatchEvent(new Event('scroll'));if(onShow.presentasiDeck)onShow.presentasiDeck()}};
 to(0);
})();
