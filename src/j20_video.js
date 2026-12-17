/* ===== Beranda: video profil dua menit ===== */
(()=>{
 const v=$('#vpVid'),p=$('#vpPlay'),h=$('#heroVid');if(!v||!p)return;
 const mulai=()=>{p.hidden=true;v.controls=true;const r=v.play();if(r)r.catch(()=>{if(v.error){p.hidden=false;v.controls=false}})};
 p.onclick=()=>{mulai();v.focus()};
 $('#vidHero').onclick=()=>{document.getElementById('video').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});mulai()};
 // video latar sampul ikut berhenti supaya tidak berebut kerja dengan video ini
 if(h){v.addEventListener('play',()=>h.pause());h.addEventListener('play',()=>{if(!v.paused)h.pause()})}
 // pindah menu: suara tidak boleh tertinggal
 addEventListener('hashchange',()=>{if(location.hash!=='#beranda'&&location.hash!=='')v.pause()});
})();
