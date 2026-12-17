/* ===== Beranda: video profil dua menit dan daftar bagiannya ===== */
(()=>{
 const v=$('#vpVid'),p=$('#vpPlay'),L=[...document.querySelectorAll('#vpList li')],h=$('#heroVid');if(!v||!p)return;
 const T=L.map(l=>+l.querySelector('.vp-m').dataset.t);
 const mulai=()=>{p.hidden=true;v.controls=true;const r=v.play();if(r)r.catch(()=>{if(v.error){p.hidden=false;v.controls=false}})};
 const ke=t=>{if(v.readyState>0)v.currentTime=t;else v.addEventListener('loadedmetadata',()=>{v.currentTime=t},{once:true});mulai()};
 p.onclick=()=>{mulai();v.focus()};
 $('#vidHero').onclick=()=>{document.getElementById('video').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});mulai()};
 L.forEach((l,i)=>{l.querySelector('.vp-m').onclick=()=>ke(T[i]+.05)});
 const tandai=()=>{let n=-1;if(v.currentTime>0)T.forEach((t,i)=>{if(v.currentTime>=t)n=i});L.forEach((l,i)=>{l.classList.toggle('on',i===n);const b=l.querySelector('.vp-m');if(i===n)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})};
 v.addEventListener('timeupdate',tandai);v.addEventListener('seeked',tandai);
 // video latar sampul ikut berhenti supaya tidak berebut kerja dengan video ini
 if(h){v.addEventListener('play',()=>h.pause());h.addEventListener('play',()=>{if(!v.paused)h.pause()})}
 // pindah menu: suara tidak boleh tertinggal
 addEventListener('hashchange',()=>{if(location.hash!=='#beranda'&&location.hash!=='')v.pause()});
})();
