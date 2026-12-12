/* ===== Laporan V38: sampul & unduhan ===== */
(()=>{
 if(!document.getElementById('v-laporan'))return;
 const PDF='laporan/ALP_33_Laporan_FS_Final_V38.pdf';
 const L=[['—','Ringkasan Eksekutif',2,null],['Bab 1','Pendahuluan',12,'kerangka'],['Bab 2','Kesesuaian Strategis',21,'kerangka'],['Bab 3','Gambaran Proyek',24,'beranda'],['Bab 4','Analisis Pasar',28,'peta'],['Bab 5','Kajian Bahan Baku Gas Bumi',53,'peta'],['Bab 6','Aspek Teknis',71,'eksplorasi'],['Bab 7','Kajian Lokasi dan Lahan',88,'peta'],['Bab 8','Aspek Regulasi, Kebijakan, dan Perizinan',100,'risiko'],['Bab 9','Aspek Lingkungan, Sosial, dan K3',122,'risiko'],['Bab 10','Aspek Organisasi dan Implementasi',132,'strategi'],['Bab 11','Aspek Keuangan',154,'simulator'],['Bab 12','Analisis Risiko dan Skenario',161,'risiko'],['Bab 13','Kesimpulan dan Rekomendasi',176,'strategi'],['—','Daftar Pustaka',185,null],['—','Lampiran 1A–8A',191,null]];
 const NM={kerangka:'Kerangka Pikir',beranda:'Beranda',peta:'Peta 3D',eksplorasi:'Game',risiko:'Risiko',strategi:'Strategic Thinking',simulator:'Simulator'};
 $('#lpToc').innerHTML=L.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="pg">hlm. PDF ${r[2]}</td><td style="text-align:right"><a href="${PDF}#page=${r[2]}" target="_blank" rel="noopener">Hlm. ${r[2]} ↗</a>${r[3]?` <a class="w" href="#${r[3]}" data-go="${r[3]}">${NM[r[3]]} →</a>`:''}${r[0]==='Bab 11'?` <a class="w" href="#presentasi" data-keu="1">Perhitungan →</a>`:''}</td></tr>`).join('');
 $('#lpToc').onclick=e=>{const a=e.target.closest('[data-go],[data-keu]');if(!a)return;e.preventDefault();if(a.dataset.keu){go('presentasi');const b=document.querySelector('#pMode [data-m="keu"]');if(b)b.click()}else go(a.dataset.go)};
 let DL=null;try{if(window.claude&&typeof window.claude.use==='function')window.claude.use('downloads').then(d=>{DL=d}).catch(()=>{})}catch(e){}
 const msg=t=>{$('#lpMsg').textContent=t};
 $('#lpDl').addEventListener('click',async e=>{if(!DL)return;e.preventDefault();msg('Menyiapkan unduhan…');
  try{const r=await fetch(PDF);if(!r.ok)throw{code:'unavailable'};const blob=await r.blob();await DL.save({filename:'ALP_33_Laporan_FS_Final_V38.pdf',data:blob});msg('Laporan tersimpan.')}
  catch(err){const c=err&&err.code;msg(c==='declined'?'Unduhan dibatalkan.':c==='rate_limited'?'Tunggu sebentar, lalu coba lagi.':c==='host_unavailable'?'Aplikasi ini tidak bisa menyimpan file; buka website di peramban atau komputer.':'Unduhan tidak tersedia di tampilan ini; gunakan "Buka di tab baru".')}});
 $('#lpCp').onclick=async()=>{const u=new URL(PDF,location.href).href;try{await navigator.clipboard.writeText(u);$('#lpMsg').textContent='Tautan laporan tersalin: '+u}catch(e){$('#lpMsg').textContent=u}};
})();
