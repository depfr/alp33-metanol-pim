/* ===== Tanya Jawab · mesin pencari laporan FS V42 =====
   Indeks dibangun di peramban dari laporan/teks.json (teks per halaman PDF) dan kartu tanya jawab.
   Peringkat BM25 sederhana + bonus frasa; teks dari berkas diperlakukan sebagai teks (di-escape). */
(()=>{
 const box=document.getElementById('cariBox');if(!box)return;
 const inp=box.querySelector('#cariQ'),out=box.querySelector('#cariHasil'),st=box.querySelector('#cariStat');
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[₀-₉]/g,c=>String(c.charCodeAt(0)-8320));
 const STOP=new Set('yang dan di ke dari untuk dengan pada dalam ini itu atau adalah sebagai oleh akan juga tidak belum sudah bila jika karena agar dapat bisa ada lebih serta per tersebut para apa apakah bagaimana mengapa berapa kapan siapa mana kenapa saja the of and to in for is on a an kita kami'.split(' '));
 const tok=s=>(norm(s).match(/[a-z0-9]+(?:[.,][0-9]+)*/g)||[]).filter(t=>!STOP.has(t));
 const BAB=window.BAB_FS||[];
 const babOf=p=>{let r=BAB[0];for(const b of BAB)if(b[2]<=p)r=b;return r||['','',1]};
 let docs=null,df=null,avg=0,loading=null;
 const QA=(window.QA_DATA||[]).map((q,i)=>({k:'qa',i,judul:q[0],teks:q[1]+' '+q[2]}));
 function index(pages){
  docs=[...QA,...pages.map((t,i)=>({k:'lap',p:i+1,teks:t}))].filter(d=>d.teks);
  df=new Map();let tot=0;
  for(const d of docs){d.tok=tok((d.judul?d.judul+' ':'')+d.teks);d.n=d.tok.length;tot+=d.n;d.tf=new Map();for(const t of d.tok)d.tf.set(t,(d.tf.get(t)||0)+1);for(const t of d.tf.keys())df.set(t,(df.get(t)||0)+1);d.low=norm(d.teks)}
  avg=tot/docs.length}
 function load(){if(docs)return Promise.resolve();if(loading)return loading;st.textContent='Memuat teks laporan…';
  loading=fetch('laporan/teks.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(a=>{index(a);st.textContent=''}).catch(()=>{index([]);st.textContent='Teks laporan belum bisa dimuat; pencarian hanya mencakup kartu tanya jawab.'});return loading}
 function cari(q){
  const qt=[...new Set(tok(q))];if(!qt.length)return[];const N=docs.length,k1=1.3,b=.72,phrase=norm(q).trim();
  const res=[];
  for(const d of docs){let s=0,hit=0;
   for(const t of qt){let f=d.tf.get(t)||0,dfv=df.get(t)||0;
    if(!f&&t.length>=4){for(const [w,c] of d.tf)if(w.startsWith(t)){f+=c*.7;dfv=Math.max(dfv,df.get(w)||0)}}
    if(!f)continue;hit++;const idf=Math.log(1+(N-dfv+.5)/(dfv+.5));s+=idf*(f*(k1+1))/(f+k1*(1-b+b*d.n/avg))}
   if(!hit)continue;s*=hit/qt.length;if(qt.length>1&&phrase.length>4&&d.low.includes(phrase))s*=1.8;if(d.k==='qa')s*=1.25;
   res.push({d,s})}
  return res.sort((a,b)=>b.s-a.s).slice(0,40)}
 function cuplik(d,q){
  const qt=[...new Set(tok(q))],low=d.low,txt=d.teks;let best=0,bs=-1;
  const pos=[];for(const t of qt){let i=-1,c=0;while((i=low.indexOf(t,i+1))!==-1&&c<40){pos.push([i,t]);c++}}
  pos.sort((a,b)=>a[0]-b[0]);
  for(const [p] of pos){const w=new Set(pos.filter(([x])=>x>=p&&x<p+220).map(x=>x[1])).size;if(w>bs){bs=w;best=p}}
  let a=Math.max(0,best-70),z=Math.min(txt.length,a+260);if(a>0){const sp=txt.indexOf(' ',a);if(sp>0&&sp<best)a=sp+1}
  let s=esc(txt.slice(a,z));
  const rx=new RegExp('(?<![A-Za-z0-9])('+qt.sort((x,y)=>y.length-x.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+(t.length<4?'(?![A-Za-z0-9])':'')).join('|')+')','gi');
  // tanda pada teks yang sudah di-escape: hanya kata kunci alfanumerik, aman
  s=s.replace(rx,'<mark>$1</mark>');return(a>0?'… ':'')+s+(z<txt.length?' …':'')}
 let mode='semua',last='',lim=10;
 function render(){
  const q=inp.value.trim();last=q;
  if(!q){out.innerHTML='';st.textContent='';box.classList.remove('ada');return}
  load().then(()=>{if(q!==inp.value.trim())return;
   let r=cari(q);const nq=r.filter(x=>x.d.k==='qa').length,nl=r.length-nq;
   box.querySelectorAll('[data-m]').forEach(b=>{const m=b.dataset.m;b.querySelector('b').textContent=m==='semua'?r.length:m==='qa'?nq:nl});
   if(mode!=='semua')r=r.filter(x=>x.d.k===mode);
   box.classList.add('ada');
   st.textContent=r.length?`${r.length} hasil untuk “${q}”`:'';
   if(!r.length){out.innerHTML=`<p class="cr-kosong">Tidak ada yang cocok untuk “${esc(q)}”. Coba kata lain, misalnya <b>harga gas</b>, <b>NPV</b>, atau <b>KEK Arun</b>.</p>`;return}
   out.innerHTML=r.slice(0,lim).map(({d})=>{
    if(d.k==='qa')return `<article class="cr cr-qa"><span class="cr-b">Tanya jawab</span><h4>${esc(d.judul)}</h4><p>${cuplik(d,q)}</p><button class="cr-go" data-qa="${d.i}">Buka kartu jawaban</button></article>`;
    const bb=babOf(d.p);
    return `<article class="cr"><span class="cr-b">${esc(bb[0]==='—'?bb[1]:bb[0]+' · '+bb[1])}</span><span class="cr-h">hlm. ${d.p-1}</span><p>${cuplik(d,q)}</p><button class="cr-go" data-hal="${d.p}">Buka halaman ${d.p-1} di laporan</button></article>`}).join('')+(r.length>lim?`<button class="cr-more" data-more>Tampilkan lebih banyak (${r.length-lim} lagi)</button>`:'')})}
 let tmr;inp.addEventListener('input',()=>{clearTimeout(tmr);lim=10;tmr=setTimeout(render,160)});
 inp.addEventListener('focus',load,{once:true});
 box.querySelector('form').addEventListener('submit',e=>{e.preventDefault();render()});
 box.addEventListener('click',e=>{if(e.target.closest('[data-more]')){lim+=10;render();return}const c=e.target.closest('[data-cq]');if(c){lim=10;inp.value=c.dataset.cq;render();inp.focus();return}
  const m=e.target.closest('[data-m]');if(m){mode=m.dataset.m;box.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===m));render();return}
  const x=e.target.closest('[data-clrq]');if(x){inp.value='';render();inp.focus();return}
  const qa=e.target.closest('[data-qa]');if(qa){const k=document.querySelector(`#qaList .qc[data-q="${qa.dataset.qa}"]`);if(k){k.classList.add('open');k.scrollIntoView({behavior:'smooth',block:'center'});k.classList.add('cr-flash');setTimeout(()=>k.classList.remove('cr-flash'),1600)}}});
 window.cariTest={cari:q=>load().then(()=>cari(q).slice(0,5).map(x=>x.d.k==='qa'?'QA:'+x.d.judul:'hlm '+(x.d.p-1)))};
})();
