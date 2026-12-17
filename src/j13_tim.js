/* ===== Profil tim: Di Balik Feasibility Study (sumber: slide Profil Tim Kelompok 33) ===== */
(()=>{
 // [nama lengkap + gelar, nama singkat di depan kartu, bidang[], instansi, jurusan, universitas, warna]
 const T=[
  ['Imam Arief Rahman, S.E.','Imam Arief',['Accounting'],'PT Danantara Asset Management','Akuntansi','Universitas Gadjah Mada','#24a3dd'],
  ['Diva Eka Putra, S.Kel','Diva Eka Putra',['OSCM','AI','GIS'],'PT PELNI (Persero)','Ilmu Kelautan','Universitas Brawijaya','#5b8cff'],
  ['Raya Aldrin Vieralaksana Azhari, S.T','Raya Aldrin',['Risk Management','Business Development'],'PT Aneka Tambang','Teknik Mesin','Universitas Indonesia','#3dbb5c'],
  ['Akhil Oktanto, S.Tr.T','Akhil Oktanto',['OSCM','UAV'],'PT Barata Indonesia','Teknik Elektronika','Universitas Negeri Yogyakarta','#f7a531'],
  ['Muhammad Averilljo Deanfajr Bachtiar, S.I.Kom.','M. Averilljo',['Marketing Communication'],'PT Jasa Marga (Persero) Tbk','Ilmu Komunikasi','Universitas Brawijaya','#ff6b6b'],
  ['Amelia Rizky Avrilia Putri Wiyono, S.Aktr','Amelia Rizky',['Data Analytics'],'PT Reasuransi Indonesia Utama','Sains Aktuaria','Institut Teknologi Sepuluh Nopember','#a48bff'],
  ['Soma Ilhamsyah, S.Stat','Soma Ilhamsyah',['Data Analytics'],'PT Taspen (Persero)','Statistika','Universitas Brawijaya','#24a3dd'],
  ['apt. Siti Rahmadhani Puteri Herjan, S.Farm.','Siti Rahmadhani',['QA & GMP'],'PT Bank Negara Indonesia','Farmasi','Universitas Indonesia','#5b8cff'],
  ['Dhio Novansyah, S.M.','Dhio Novansyah',['Project Financing','Commodity Trading'],'PT Bank Mandiri (Persero) Tbk','International ICT Business Management','Telkom University','#3dbb5c'],
  ['Ella Fitria Amanda, S.Ds','Ella Fitria',['Product Development'],'Perum Peruri','Desain Produk','Institut Teknologi Sepuluh Nopember (ITS)','#f7a531']
 ];
 // simbol unsur: dua huruf dari nama panggilan ('M. Averilljo' -> 'Av')
 const sim=t=>t[1].replace(/^M\. /,'').slice(0,2),no2=i=>String(i+1).padStart(2,'0');
 const gab=a=>a.length<3?a.join(' & '):a.slice(0,-1).join(', ')+', & '+a[a.length-1];
 const tr=$('#timTr'),vp=$('#timVp');if(!tr)return;
 const kartu=([nama,singkat,bid,inst,jur,univ,c],i,klon)=>`<button class="tk" data-i="${i}" style="--c:${c}" aria-haspopup="dialog"${klon?' tabindex="-1" aria-hidden="true"':''} aria-label="${nama}. ${gab(bid)}. ${inst}. Ketuk untuk memperbesar profil.">
  <div class="tk-ph"><div class="tk-in">
   <div class="tk-f"><img src="img/tim/${String(i+1).padStart(2,'0')}.webp" alt="" width="420" height="840" draggable="false"></div>
   <div class="tk-b" aria-hidden="true"><dl><div><dt>Bidang keahlian</dt><dd class="bid">${gab(bid)}</dd></div><div><dt>Instansi</dt><dd>${inst}</dd></div><div><dt>Pendidikan</dt><dd>${jur}<br><span class="mute">${univ}</span></dd></div></dl></div>
  </div></div>
  <div class="tk-cap"><b>${nama}</b><span class="bd">${gab(bid)}</span><span class="in">${inst}</span></div></button>`;
 // tiga salinan: tengah asli, kiri-kanan klon, supaya putaran tidak pernah habis
 tr.innerHTML=[1,0,1].map(k=>T.map((t,i)=>kartu(t,i,k)).join('')).join('');
 const diam=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let x=0,set=0,lebar=0,jalan=!diam,hover=false,drag=null,tween=null,lastT=0,terlihat=true,tahan=0,rodaT=null,rodaAwal=0;
 const ukur=()=>{const k=tr.children[0];lebar=k.getBoundingClientRect().width;set=lebar*T.length;if(!x)x=-set};
 const rapi=()=>{if(!set)return 0;const x0=x;while(x<=-2*set)x+=set;while(x>-set)x-=set;const d=x-x0;if(d)rodaAwal+=d;if(d&&tween){tween.a+=d;tween.b+=d}if(d&&drag)drag.x0+=d;return d};
 const keKartu=(p,arah)=>arah<-12?Math.floor(p/lebar)*lebar:arah>12?Math.ceil(p/lebar)*lebar:Math.round(p/lebar)*lebar;
 const pasang=()=>{tr.style.transform=`translate3d(${x}px,0,0)`};
 const step=t=>{const dt=Math.min(64,t-(lastT||t));lastT=t;
  if(tween){const k=Math.min(1,(t-tween.t0)/(tween.d||420)),e=1-Math.pow(1-k,3);x=tween.a+(tween.b-tween.a)*e;if(k>=1)tween=null}
  else if(jalan&&!hover&&!drag&&!rodaT&&t>tahan&&zm.hidden&&terlihat)x-=dt*.035;
  rapi();pasang();requestAnimationFrame(step)};
 const geser=arah=>{if(!lebar)return;rapi();const a=x;const b=Math.round((tween?tween.b:a)/lebar)*lebar-arah*lebar;tween={a,b,t0:performance.now(),d:380};tahan=performance.now()+2500};
 $('#timPrev').onclick=()=>geser(-1);$('#timNext').onclick=()=>geser(1);
 const play=$('#timPlay');const segarPlay=()=>{play.textContent=jalan?'❚❚':'▶';play.setAttribute('aria-label',jalan?'Jeda putaran otomatis':'Putar otomatis')};
 play.onclick=()=>{jalan=!jalan;segarPlay()};segarPlay();
 // geser dengan jari/mouse; klik dibatalkan bila tadi menggeser
 let batalKlik=false;
 vp.addEventListener('pointerdown',e=>{if(e.button)return;drag={sx:e.clientX,sy:e.clientY,x0:x,id:e.pointerId,aktif:false,vx:0,lx:e.clientX,lt:performance.now()};tween=null;batalKlik=false});
 vp.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.sx;
  {const n=performance.now(),dtp=Math.max(1,n-drag.lt);drag.vx=drag.vx*.6+((e.clientX-drag.lx)/dtp)*.4;drag.lx=e.clientX;drag.lt=n}
  if(!drag.aktif){if(Math.abs(dx)<3)return;if(Math.abs(e.clientY-drag.sy)>Math.abs(dx)){drag=null;return}drag.aktif=true;vp.classList.add('drag');try{vp.setPointerCapture(e.pointerId)}catch(_){}}
  x=drag.x0+dx});
 const lepas=e=>{if(!drag)return;if(drag.aktif){batalKlik=true;vp.classList.remove('drag');
  // lemparan: kecepatan terakhir menentukan berapa kartu yang dilewati (maks. 3)
  // peka: geser >12 px sudah pindah kartu searah geseran; lemparan cepat melewati sampai 4 kartu
  const v=performance.now()-drag.lt>90?0:drag.vx,lempar=Math.max(-4*lebar,Math.min(4*lebar,v*260)),p=x+lempar;
  tween={a:x,b:keKartu(p,p-drag.x0),t0:performance.now(),d:Math.min(650,300+Math.abs(lempar)*.35)};tahan=performance.now()+2500}drag=null};
 // touchpad dua jari / Shift+roda: langsung bergeser tanpa klik
 vp.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:(e.shiftKey?e.deltaY:0);if(!d)return;e.preventDefault();
  if(!rodaT)rodaAwal=x;tween=null;const g=d*(e.deltaMode===1?32:1)*1.6;x-=g;rodaAwal-=0;rapi();
  clearTimeout(rodaT);rodaT=setTimeout(()=>{rodaT=null;rapi();tween={a:x,b:keKartu(x,x-rodaAwal),t0:performance.now(),d:260};tahan=performance.now()+2500},90)},{passive:false});
 vp.addEventListener('pointerup',lepas);vp.addEventListener('pointercancel',lepas);
 vp.addEventListener('click',e=>{if(batalKlik){e.preventDefault();e.stopPropagation();batalKlik=false;return}
  const k=e.target.closest('.tk');if(!k)return;buka(+k.dataset.i,k)},true);

 /* ---------- kartu membesar saat disentuh ---------- */
 const zm=document.createElement('div');zm.className='tz-ov';zm.hidden=true;zm.setAttribute('role','dialog');zm.setAttribute('aria-modal','true');zm.setAttribute('aria-label','Profil anggota');
 zm.innerHTML=`<div class="tz-bg" data-x></div><article class="tz-card"><button class="tz-x" data-x aria-label="Tutup">✕</button>
  <div class="tz-ph"><img alt=""><div class="tz-nv"><button data-z="-1" aria-label="Anggota sebelumnya">‹</button><button data-z="1" aria-label="Anggota berikutnya">›</button></div></div>
  <div class="tz-tx"><h3></h3><div class="tz-mol"><span class="un" aria-hidden="true"></span><svg aria-hidden="true"></svg><ul aria-label="Bidang keahlian"></ul></div>
  <dl><div><dt>Instansi</dt><dd class="tz-in"></dd></div><div><dt>Pendidikan</dt><dd class="tz-ed"></dd></div></dl>
  <div class="tz-tb" role="group" aria-label="Pilih anggota">${T.map((t,i)=>`<button data-i="${i}" style="--c:${t[6]}" aria-label="${t[0]}"><small>${i+1}</small>${sim(t)}</button>`).join('')}</div></div></article>`;
 document.body.appendChild(zm);
 const zc=zm.querySelector('.tz-card');let zi=0,asal=null;
 const isi=i=>{zi=(i+T.length)%T.length;const[nama,,bid,inst,jur,univ,c]=T[zi];zc.style.setProperty('--c',c);
  zm.querySelector('img').src=`img/tim/${no2(zi)}.webp`;zm.querySelector('img').alt='Foto '+nama;
  zm.querySelector('h3').textContent=nama;
  zm.querySelector('.tz-mol .un').innerHTML=`<small>${zi+1}</small>${sim(T[zi])}`;
  // ikatan molekul: satu garis dari simbol ke tiap bidang keahlian
  const R=52,h=Math.max(104,bid.length*R),y0=(h-bid.length*R)/2,g=zm.querySelector('.tz-mol svg');g.setAttribute('viewBox',`0 0 56 ${h}`);g.style.height=h+'px';
  g.innerHTML=bid.map((b,k)=>{const y=y0+(k+.5)*R;return `<path pathLength="1" d="M0 ${h/2}L46 ${y}"/><circle cx="46" cy="${y}" r="8"/>`}).join('');
  zm.querySelector('.tz-mol ul').innerHTML=bid.map(b=>`<li>${b}</li>`).join('');
  zm.querySelector('.tz-in').textContent=inst;zm.querySelector('.tz-ed').innerHTML=`${jur}<span>${univ}</span>`;
  zm.querySelectorAll('.tz-tb button').forEach((b,k)=>k===zi?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))};
 function buka(i,k){isi(i);asal=k;zm.hidden=false;document.body.style.overflow='hidden';
  // animasi: kartu tumbuh dari posisi foto yang disentuh
  if(k&&!diam&&zc.animate){const a=k.getBoundingClientRect(),b=zc.getBoundingClientRect();
   zc.animate([{transform:`translate(${a.left+a.width/2-(b.left+b.width/2)}px,${a.top+a.height/2-(b.top+b.height/2)}px) scale(${Math.max(.2,a.width/b.width)})`,opacity:.4},{transform:'none',opacity:1}],{duration:420,easing:'cubic-bezier(.2,.8,.2,1)'})}
  zm.querySelector('.tz-bg').animate&&zm.querySelector('.tz-bg').animate([{opacity:0},{opacity:1}],{duration:300});
  zm.querySelector('.tz-x').focus()}
 const tutup=()=>{if(zm.hidden)return;zm.hidden=true;document.body.style.overflow='';if(asal)asal.focus({preventScroll:true})};
 zm.addEventListener('click',e=>{if(e.target.closest('[data-x]'))return tutup();const u=e.target.closest('[data-i]');if(u)return isi(+u.dataset.i);const z=e.target.closest('[data-z]');if(z){isi(zi+ +z.dataset.z);zc.animate&&!diam&&zc.animate([{opacity:.3,transform:`translateX(${z.dataset.z*24}px)`},{opacity:1,transform:'none'}],{duration:260})}});
 document.addEventListener('keydown',e=>{if(zm.hidden)return;if(e.key==='Escape')tutup();if(e.key==='ArrowRight')isi(zi+1);if(e.key==='ArrowLeft')isi(zi-1)});
 let zx=null;zc.addEventListener('touchstart',e=>{zx=e.touches[0].clientX},{passive:true});zc.addEventListener('touchend',e=>{if(zx==null)return;const d=e.changedTouches[0].clientX-zx;zx=null;if(Math.abs(d)>50)isi(zi+(d<0?1:-1))});
 if(matchMedia('(pointer:fine)').matches){vp.addEventListener('pointerenter',()=>hover=true);vp.addEventListener('pointerleave',()=>hover=false)}
 vp.addEventListener('focusin',()=>hover=true);vp.addEventListener('focusout',()=>hover=false);
 // kartu yang difokus lewat keyboard digeser ke tengah
 vp.addEventListener('focusin',e=>{const k=e.target.closest('.tk');if(!k)return;vp.scrollLeft=0;rapi();const r=k.getBoundingClientRect(),v=vp.getBoundingClientRect();tween={a:x,b:x+(v.left+v.width/2)-(r.left+r.width/2),t0:performance.now()}});
 if('IntersectionObserver'in window)new IntersectionObserver(([en])=>terlihat=en.isIntersecting).observe(vp);
 addEventListener('resize',()=>{const r=set?x/set:0;ukur();x=r*set||-set});
 const mulai=()=>{ukur();rapi();pasang();requestAnimationFrame(step)};
 if(document.readyState==='complete')mulai();else addEventListener('load',mulai);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-scroll]');if(!b)return;e.preventDefault();const el=document.getElementById(b.dataset.scroll);if(el)el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
})();

/* ===== Daftar Bab 1–13 di Beranda (data bab & halaman dari modul Laporan) ===== */
(()=>{
 const g=$('#babGrid');if(!g||!window.BAB_FS)return;
 const NM={kerangka:'Kerangka Pikir',beranda:'Beranda',peta:'Peta 3D',eksplorasi:'Eksplorasi',risiko:'Simulator Risiko',strategi:'Strategic Thinking',simulator:'Simulator',keu:'Perhitungan Keuangan'};
 const B=window.BAB_FS.filter(r=>/^Bab /.test(r[0]));
 g.innerHTML=B.map(([kode,judul,hal,mod])=>{const n=kode.replace('Bab ','');return `<article class="bb"><span class="no" aria-hidden="true">${n.padStart(2,'0')}</span><small>${kode}</small><h3>${judul}</h3>
  <div class="act"><button data-hal="${hal}" aria-label="Baca ${kode} ${judul} mulai halaman ${hal}">Baca · hlm. ${hal}</button>${mod&&mod!=='beranda'?`<button class="m" data-go="${mod}">${NM[mod]} →</button>`:''}</div></article>`}).join('');
 g.addEventListener('click',e=>{const b=e.target.closest('[data-hal]');if(b&&window.bukaLaporan)window.bukaLaporan(+b.dataset.hal)});
 // video latar hero: jeda/putar, dan hormati preferensi kurangi gerak / hemat data
 const v=$('#heroVid'),vb=$('#heroVidBtn');if(!v)return;
 const hemat=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData);
 const seg=()=>{vb.textContent=v.paused?'▶':'❚❚';vb.setAttribute('aria-label',v.paused?'Putar video latar':'Jeda video latar')};
 if(hemat){v.removeAttribute('autoplay');v.pause()}
 vb.onclick=()=>{v.paused?v.play().catch(()=>{}):v.pause();seg()};v.addEventListener('play',seg);v.addEventListener('pause',seg);seg();
 // hemat baterai: video berhenti saat hero tidak terlihat atau Beranda ditinggalkan
 let lihat=true;if('IntersectionObserver'in window)new IntersectionObserver(([en])=>{lihat=en.isIntersecting;if(!lihat)v.pause();else if(!hemat&&v.dataset.user!=='jeda')v.play().catch(()=>{})}).observe(v);
 vb.addEventListener('click',()=>{v.dataset.user=v.paused?'jeda':''});
})();
