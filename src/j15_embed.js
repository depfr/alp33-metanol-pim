/* ===== Halaman bab yang isinya langsung modul interaktif =====
   Bab 7 = Peta 3D, Bab 11 = Perhitungan Keuangan, Bab 12 = Simulator Risiko, Bab 13 = Strategic Thinking.
   Dashboard bab diganti; judul bab dan navigasi sebelumnya/berikutnya tetap. Modul dipindah utuh, jadi ID dan logikanya sama. */
(()=>{
 const EMB=[[7,'#v-peta','emb-peta'],[11,'#keuwrap','emb-keu'],[12,'#v-risiko','emb-risiko'],[13,'#v-strategi','emb-strategi']];
 for(const[n,sel,id]of EMB){
  const bab=document.getElementById('v-bab-'+n),mod=document.querySelector(sel);if(!bab||!mod)continue;
  const hero=bab.querySelector(':scope>header.pb'),nav=bab.querySelector('.bnav');
  // judul & ringkasan modul dipakai di sampul bab; label tetap menyebut nomor bab
  const mh=mod.matches('section')?mod.querySelector(':scope>header.pb'):null;
  if(hero&&mh){const eye=hero.querySelector('.eye'),h2=hero.querySelector('h2'),p=hero.querySelector('p'),mh2=mh.querySelector('h2'),mp=mh.querySelector('p');
   if(eye)eye.textContent=eye.textContent.split(' · ').slice(0,2).join(' · ');if(h2&&mh2)h2.textContent=mh2.textContent;if(p&&mp)p.textContent=mp.textContent}
  const w=document.createElement('div');w.id=id;w.className='embp';
  if(mod.matches('section')){mod.classList.remove('view');mod.classList.add('emb');w.appendChild(mod)}
  else{const band=document.createElement('div');band.className='band';band.appendChild(mod);w.appendChild(band)}
  const tail=document.createElement('div');tail.className='band';if(nav)tail.appendChild(nav);
  bab.replaceChildren(...[hero,w,tail].filter(Boolean));
 }
 show(location.hash.slice(1)||'beranda');
})();
