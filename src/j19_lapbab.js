/* ===== Laporan per bab (V55): strip halaman di setiap dashboard bab, membuka pembaca laporan ===== */
(()=>{
 const L=window.BAB_FS;if(!L||!window.bukaLaporan)return;
 const st=document.createElement('style');
 st.textContent=`.lpbab{margin:22px 0 14px}.lpbab .cd{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px}
.lpbab-h{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}
.lpbab-h h3{margin:0;font-size:18px}.lpbab-h small{display:block;color:var(--mute);font-size:13px;margin-top:2px}
.lpbab-s{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 10px;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch}
.lpbab-s button{flex:0 0 auto;width:112px;padding:0;border:1px solid var(--line);border-radius:8px;background:#ffffff;cursor:pointer;scroll-snap-align:start;position:relative;overflow:hidden;transition:transform .2s,border-color .2s}
.lpbab-s button:hover{transform:translateY(-2px);border-color:var(--g)}
.lpbab-s i{display:block;width:112px;height:158px;background-color:#e9eef4;background-repeat:no-repeat}
.lpbab-s span{position:absolute;left:4px;bottom:4px;font:700 11px var(--hf);background:rgba(253,253,253,.85);color:#10243b;padding:2px 6px;border-radius:6px}`;
 document.head.appendChild(st);
 const bab=L.filter(r=>/^Bab \d+$/.test(r[0]));
 bab.forEach((r,i)=>{
  const n=+r[0].split(' ')[1],sec=document.getElementById('v-bab-'+n);if(!sec)return;
  const a=r[2],next=L[L.indexOf(r)+1],b=(next?next[2]:197)-1;
  const nav=sec.querySelector('.bnav');
  const w=document.createElement('div');w.className='lpbab';
  const pages=[];for(let p=a;p<=b;p++)pages.push(p);
  w.innerHTML=`<div class="cd"><div class="lpbab-h"><div><h3>Laporan ${r[0]} · ${r[1]}</h3><small>Laporan FS V55 · hlm. ${a-1}–${b-1} (PDF ${a}–${b}), ${pages.length} halaman · ketuk halaman untuk membaca</small></div><button class="btn pri" data-lp="${a}">📖 Baca ${r[0]}</button></div>
  <div class="lpbab-s">${pages.map(p=>`<button data-lp="${p}" aria-label="Buka halaman PDF ${p}"><i style="background-image:url(laporan/sp/bab${String(n).padStart(2,'0')}.webp);background-position:${-(p-a)*112}px 0;background-size:${pages.length*112}px 158px"></i><span>${p-1}</span></button>`).join('')}</div></div>`;
  w.addEventListener('click',e=>{const t=e.target.closest('[data-lp]');if(t)window.bukaLaporan(+t.dataset.lp)});
  if(nav)nav.before(w);else sec.appendChild(w);
 });
})();
