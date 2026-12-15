/* ===== Modul interaktif di dalam halaman bab: Peta 3D (Bab 7), Risiko (Bab 11), Strategic Thinking (Bab 13) =====
   Bagian modul dipindah utuh ke halaman bab, jadi semua ID dan logika modul tetap sama. */
(()=>{
 const EMB=[[7,'peta','Peta 3D interaktif','Jelajahi koridor gas, rute kapal, dan tapak PIM dalam tiga dimensi.'],
  [11,'risiko','Simulator risiko','20 risiko, heat map sebelum dan sesudah mitigasi, skenario, dan Monte Carlo atas model arus kas Bab 11.'],
  [13,'strategi','Strategic Thinking','Tujuh I, lingkar R1/B1, bobot multikriteria opsi A–D, dan peta jalan menuju gerbang 2027.']];
 for(const[n,m,judul,lead]of EMB){
  const bab=document.getElementById('v-bab-'+n),mod=document.getElementById('v-'+m);if(!bab||!mod)continue;
  const band=bab.querySelector(':scope>.band'),nav=band&&band.querySelector('.bnav');if(!band)continue;
  const h=mod.querySelector('header.pb'),eye=h&&h.querySelector('.eye'),h2=h&&h.querySelector('h2'),p=h&&h.querySelector('p');
  const w=document.createElement('section');w.className='bsec embw';w.id='emb-'+m;
  w.innerHTML=`<div class="emb-hd"><span class="emb-tag">Modul interaktif</span><h3>${judul}</h3><p class="ld">${h2?`<b>${h2.textContent}</b> `:''}${p?p.textContent:lead}</p></div>`;
  mod.classList.remove('view');mod.classList.add('emb');w.appendChild(mod);
  band.insertBefore(w,nav||null);
  const toc=band.querySelector('.btoc');
  if(toc)toc.insertAdjacentHTML('afterbegin',`<button class="emb-go" data-scroll="emb-${m}">★ ${judul}</button>`);
 }
 // Bab 12 membahas risiko: arahkan ke simulator risiko yang kini ada di Bab 11
 const b12=document.querySelector('#v-bab-12 .btoc');
 if(b12)b12.insertAdjacentHTML('afterbegin',`<button class="emb-go" data-go="risiko">★ Simulator risiko (di Bab 11) →</button>`);
 // terapkan ulang tampilan aktif sekarang modul sudah pindah
 show(location.hash.slice(1)||'beranda');
})();
