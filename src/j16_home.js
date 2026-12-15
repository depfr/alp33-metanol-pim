/* ===== Beranda: kartu bab bergambar, penanda modul interaktif, dan animasi muncul saat digulir ===== */
(()=>{
 const g=$('#babGrid');if(!g||!window.BAB_FS)return;
 const B=window.BAB_FS.filter(r=>/^Bab /.test(r[0]));
 // gambar sama dengan sampul tiap halaman bab
 const IMG={1:['pabrik-senja','center 60%'],2:['kolom','center 40%'],3:['landing-poster','center 45%'],4:['kapal','center 55%'],5:['pabrik-malam','center 50%'],6:['proses','center 50%'],7:['dermaga','center 60%'],8:['control-room','center 45%'],9:['pabrik-malam','center 55%'],10:['pekerja','center 40%'],11:['kolom','center 35%'],12:['kapal','center 50%'],13:['pabrik-senja','center 60%']};
 const MODB={7:['peta','Peta 3D'],11:['risiko','Simulator risiko'],12:['risiko','Simulator risiko di Bab 11'],13:['strategi','Strategic Thinking']};
 g.classList.add('bab-grid2');
 g.innerHTML=B.map(([kode,judul,hal],i)=>{const n=i+1,[im,pos]=IMG[n]||['kolom','center'],ada=!!document.getElementById('v-bab-'+n),mb=MODB[n];
  return `<article class="bb2${n===13?' last':''}" style="--img:url(img/${im}.webp);--pos:${pos};--d:${(i%4)*70}ms">
  ${ada?`<button class="bb2-hit" data-go="bab-${n}" aria-label="Buka dashboard ${kode}: ${judul}"></button>`:''}
  <span class="no" aria-hidden="true">${String(n).padStart(2,'0')}</span><small>${kode}</small><h3>${judul}</h3>
  ${mb?`<button class="mb" data-go="${mb[0]}">★ ${mb[1]}</button>`:''}
  <div class="act">${ada?`<button class="go" data-go="bab-${n}">Buka dashboard →</button>`:''}<button data-hal="${hal}" aria-label="Baca ${kode} mulai halaman ${hal}">Baca · hlm. ${hal}</button></div></article>`}).join('');
 // animasi muncul saat digulir (dihormati bila pengguna memilih kurangi gerak)
 const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const els=[...document.querySelectorAll('#v-beranda .rv, #babGrid .bb2, #homeMods .mod, .jalur .jl')];
 if(diam||!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('rv-in'));return}
 els.forEach(e=>e.classList.add('rv-0'));
 const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const t=en.target;t.classList.add('rv-in');io.unobserve(t);setTimeout(()=>t.classList.remove('rv-0','rv-in'),1200)}}),{rootMargin:'0px 0px -8% 0px'});
 els.forEach(e=>io.observe(e));
})();
