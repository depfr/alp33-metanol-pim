/* ===== Presentasi · Graphic and Data Based (19 slide) ===== */
(()=>{
 const sec=document.getElementById('v-presentasi');if(!sec||!document.getElementById('gdSt'))return;
 const N=19,src=n=>`img/gd/${String(n).padStart(2,'0')}.webp`;
 const T=['Pembuka · Feasibility Study','Jawaban singkat: layak bersyarat','Bab 1 · Impor tinggi hari ini, pasar jenuh setelah 2030','Bab 2 · Metanol membawa PI keluar dari koridor subsidi','Bab 3 · Satu train 1 Mtpa, dijual ke produsen biodiesel','Bab 4 · Celah impor hanya sementara','Bab 4 · Harga pasar di bawah titik impas','Bab 5 · Gas tersedia di Andaman, tetapi belum untuk metanol','Bab 6 · Teknologinya matang; jaminan licensor yang menentukan','Bab 7 · Bontang unggul skor, Lhokseumawe unggul dokumen gas','Bab 8 · Regulasi tidak menggugurkan; urutan izin yang menentukan','Bab 9 · Tapak layak LST; AMDAL tersendiri jadi jalur kritis','Bab 10 · SPV JV 55/25/20 siap dieksekusi menuju COD Mei 2031','Bab 11 · Margin operasi positif, nilai proyek negatif','Bab 12 · Mitigasi menghapus risiko Ekstrem; gas tetap Tinggi','Bab 12 · Hanya Jalan Mulus yang bisa bernilai positif','Bab 13 · Gas menentukan skenario; hanya Opsi D yang tidak gagal','Bab 13 · Opsi D: go bersyarat untuk pengembangan, belum FID','Penutup · Kunci dua kontrak sebelum modal masuk'];
 const GO={3:['kerangka','Kerangka Pikir'],6:['peta','Peta 3D'],7:['simulator','Simulator'],8:['peta','Peta 3D'],10:['peta','Peta 3D'],11:['risiko','Risiko'],12:['risiko','Risiko'],13:['strategi','Strategic Thinking'],14:['keu','Perhitungan Keuangan'],15:['risiko','Risiko'],16:['risiko','Risiko'],17:['strategi','Strategic Thinking'],18:['strategi','Strategic Thinking'],19:['laporan','Laporan']};
 let NT=[];try{NT=JSON.parse(document.getElementById('gdNotesData').textContent)}catch(e){}
 let cur=1,t0=null,tm=null;
 $('#gdTh').innerHTML=T.map((t,i)=>`<button data-i="${i+1}" title="${i+1}. ${t}" aria-label="Slide ${i+1}"><img src="img/gdt/${String(i+1).padStart(2,'0')}.webp" alt="" loading="lazy"></button>`).join('');
 function show(n){cur=Math.max(1,Math.min(N,n));const im=$('#gdImg');im.classList.add('in');const nx=new Image();nx.onload=()=>{im.src=nx.src;requestAnimationFrame(()=>im.classList.remove('in'))};nx.src=src(cur);
  $('#gdT').textContent=`${cur}. ${T[cur-1]}`;$('#gdNum').textContent=`${cur}/${N}`;$('#gdPr').style.width=(cur/N*100)+'%';
  const g=GO[cur];const b=$('#gdGo');if(g){b.style.display='';b.textContent=`Jelajahi di ${g[1]} →`;b.dataset.t=g[0]}else b.style.display='none';
  $('#gdNotes').textContent=NT[cur-1]||'Tidak ada catatan pembicara untuk slide ini. Pesan kunci: '+T[cur-1].replace(/^[^·]*· /,'')+'.';
  $('#gdNextT').textContent=cur<N?(cur+1)+'. '+T[cur]:'Selesai · tanya jawab';$('#gdN').textContent=cur<N?'Berikutnya →':'Selesai';
  $$('#gdTh button').forEach(x=>x.classList.toggle('on',+x.dataset.i===cur));const th=$(`#gdTh [data-i="${cur}"]`);if(th&&sec.dataset.mode==='itb')th.scrollIntoView({inline:'center',block:'nearest'});
  [cur+1,cur-1].forEach(k=>{if(k>=1&&k<=N){const i=new Image();i.src=src(k)}})}
 $('#gdN').onclick=$('#gdR').onclick=()=>show(cur+1);$('#gdP').onclick=$('#gdL').onclick=()=>show(cur-1);
 $('#gdTh').onclick=e=>{const b=e.target.closest('[data-i]');if(b)show(+b.dataset.i)};
 $('#gdGo').onclick=()=>{const t=$('#gdGo').dataset.t;if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(t==='keu'){const b=document.querySelector('#pMode [data-m="keu"]');if(b)b.click()}else if(t==='simulator')go('simulator',{gas:7,nb:400,capex:1050,kek:false,delay:0,stabil:900,int:30,r:.1,life:25,ekspor:0});else go(t)};
 $('#gdPres').onclick=()=>{$('#gdPresP').classList.toggle('on');$('#gdPres').classList.toggle('on');if(!tm){t0=Date.now();tm=setInterval(()=>{const s=(Date.now()-t0)/1000|0;$('#gdTime').textContent=String(s/60|0).padStart(2,'0')+':'+String(s%60).padStart(2,'0')},1000)}};
 $('#gdReset').onclick=()=>{t0=Date.now()};
 $('#gdFull').onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await $('#gdwrap').requestFullscreen()}catch(e){$('#gdFull').textContent='Tidak didukung'}};
 let sx=null;$('#gdSt').addEventListener('touchstart',e=>{if(e.touches.length===1)sx=e.touches[0].clientX},{passive:true});$('#gdSt').addEventListener('touchend',e=>{if(sx==null)return;const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60)show(cur+(d<0?1:-1));sx=null});
 document.addEventListener('keydown',e=>{if(!sec.classList.contains('act')||sec.dataset.mode!=='itb'||e.target.matches('input,textarea,select'))return;
  if(e.key==='ArrowRight'||e.key==='PageDown'||e.key===' '){e.preventDefault();show(cur+1)}else if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();show(cur-1)}else if(e.key==='Home')show(1);else if(e.key==='End')show(N);else if(e.key==='p'||e.key==='P')$('#gdPres').click();else if(e.key==='f'||e.key==='F')$('#gdFull').click()});
 show(1);
 /* teaser kartu 02 */
 const im=[...document.querySelectorAll('#pTz2 img')],ix=[2,3,7,14,16,18];if(im.length&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let k=0;setTimeout(()=>setInterval(()=>{if(sec.dataset.mode!=='home'||!sec.classList.contains('act'))return;const a=im[k];k=(k+1)%im.length;a.classList.remove('on');a.classList.add('out');const b=im[k];b.classList.remove('out');b.classList.add('on');setTimeout(()=>a.classList.remove('out'),900);$('#pTzC2').textContent=`Slide ${ix[k]} · ${T[ix[k]-1].replace(/^Jawaban singkat: /,'')}`},2600),1300)}
})();
