/* ===== Laporan V39: sampul & unduhan ===== */
(()=>{
 if(!document.getElementById('v-laporan'))return;
 const PDF='laporan/ALP_33_Laporan_FS_Final_V39.pdf';
 const L=[['—','Ringkasan Eksekutif',2,null],['Bab 1','Pendahuluan',12,'kerangka'],['Bab 2','Kesesuaian Strategis',21,'kerangka'],['Bab 3','Gambaran Proyek',24,'beranda'],['Bab 4','Analisis Pasar',28,'peta'],['Bab 5','Kajian Bahan Baku Gas Bumi',53,'peta'],['Bab 6','Aspek Teknis',71,'eksplorasi'],['Bab 7','Kajian Lokasi dan Lahan',88,'peta'],['Bab 8','Aspek Regulasi, Kebijakan, dan Perizinan',100,'risiko'],['Bab 9','Aspek Lingkungan, Sosial, dan K3',122,'risiko'],['Bab 10','Aspek Organisasi dan Implementasi',132,'strategi'],['Bab 11','Aspek Keuangan',154,'simulator'],['Bab 12','Analisis Risiko dan Skenario',161,'risiko'],['Bab 13','Kesimpulan dan Rekomendasi',176,'strategi'],['—','Daftar Pustaka',185,null],['—','Lampiran 1A–8A',191,null]];
 const NM={kerangka:'Kerangka Pikir',beranda:'Beranda',peta:'Peta 3D',eksplorasi:'Game',risiko:'Risiko',strategi:'Strategic Thinking',simulator:'Simulator'};
 $('#lpToc').innerHTML=L.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="pg">hlm. PDF ${r[2]}</td><td style="text-align:right"><a href="#laporan" data-pg="${r[2]}">Hlm. ${r[2]} ↗</a>${r[3]?` <a class="w" href="#${r[3]}" data-go="${r[3]}">${NM[r[3]]} →</a>`:''}${r[0]==='Bab 11'?` <a class="w" href="#presentasi" data-keu="1">Perhitungan →</a>`:''}</td></tr>`).join('');
 $('#lpToc').onclick=e=>{const pgl=e.target.closest('[data-pg]');if(pgl){e.preventDefault();openRd(+pgl.dataset.pg);return}const a=e.target.closest('[data-go],[data-keu]');if(!a)return;e.preventDefault();if(a.dataset.keu){go('presentasi');const b=document.querySelector('#pMode [data-m="keu"]');if(b)b.click()}else go(a.dataset.go)};

 /* pembaca halaman (gambar per halaman, tanpa plugin PDF) */
 document.body.appendChild($('#rd'));
 const N=196,src=n=>`laporan/hal/${String(n).padStart(3,'0')}.webp`;let pg=1;
 $('#rdC').innerHTML=L.map(r=>`<option value="${r[2]}">${r[0]==='—'?'':r[0]+' · '}${r[1]}</option>`).join('');
 function show(n){pg=Math.max(1,Math.min(N,n));const im=$('#rdI');im.classList.add('ld');im.onload=()=>im.classList.remove('ld');im.src=src(pg);im.alt='Halaman '+pg+' laporan';$('#rdN').value=pg;
  let c=L[0][2];L.forEach(r=>{if(r[2]<=pg)c=r[2]});$('#rdC').value=c;[pg+1,pg-1,pg+2].forEach(k=>{if(k>=1&&k<=N){const i=new Image();i.src=src(k)}});$('#rdV').scrollTop=0}
 function openRd(n){$('#rd').classList.add('on');document.body.style.overflow='hidden';show(n||1);$('#rdX').focus()}
 window.BAB_FS=L;window.bukaLaporan=n=>openRd(n);
 function closeRd(){$('#rd').classList.remove('on');document.body.style.overflow=''}
 document.querySelectorAll('#v-laporan [data-rd]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();openRd(1)}));
 $('#rdX').onclick=closeRd;$('#rdP').onclick=()=>show(pg-1);$('#rdF').onclick=()=>show(pg+1);
 $('#rdN').onchange=()=>show(parseInt($('#rdN').value)||1);$('#rdC').onchange=()=>show(+$('#rdC').value);
 $('#rdZ').onclick=()=>{const z=$('#rd').classList.toggle('zoom');$('#rdZ').textContent=z?'Pas layar':'Perbesar'};
 $('#rdD').onclick=()=>$('#lpDl').click();
 document.addEventListener('keydown',e=>{if(!$('#rd').classList.contains('on')||e.target.matches('input,select'))return;if(e.key==='Escape')closeRd();else if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();show(pg+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();show(pg-1)}});
 let sx=null;$('#rdV').addEventListener('touchstart',e=>{if(e.touches.length===1)sx=e.touches[0].clientX},{passive:true});$('#rdV').addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>70&&!$('#rd').classList.contains('zoom'))show(pg+(d<0?1:-1));sx=null});
 let DL=null;try{if(window.claude&&typeof window.claude.use==='function')window.claude.use('downloads').then(d=>{DL=d}).catch(()=>{})}catch(e){}
 const msg=t=>{$('#lpMsg').textContent=t};
 $('#lpDl').addEventListener('click',async e=>{if(!DL)return;e.preventDefault();msg('Menyiapkan unduhan…');
  try{const r=await fetch(PDF);if(!r.ok)throw{code:'unavailable'};const blob=await r.blob();await DL.save({filename:'ALP_33_Laporan_FS_Final_V39.pdf',data:blob});msg('Laporan tersimpan.')}
  catch(err){const c=err&&err.code;msg(c==='declined'?'Unduhan dibatalkan.':c==='rate_limited'?'Tunggu sebentar, lalu coba lagi.':c==='host_unavailable'?'Aplikasi ini tidak bisa menyimpan file; buka website di peramban atau komputer.':'Unduhan tidak tersedia di tampilan ini; laporan tetap bisa dibaca lewat "Baca di sini".')}});
 $('#lpCp').onclick=async()=>{const u=new URL(PDF,location.href).href;try{await navigator.clipboard.writeText(u);$('#lpMsg').textContent='Tautan laporan tersalin: '+u}catch(e){$('#lpMsg').textContent=u}};
})();
