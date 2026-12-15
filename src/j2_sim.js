/* ============ MODUL A: SIMULATOR (Bab 11 V42) ============ */
(()=>{
 const BASE={gas:7,nb:400,capex:1050,kek:false,delay:0,stabil:900,int:30,r:.10,life:25,ekspor:0};
 const segs={sKek:'kek',sDel:'delay',sLife:'life'};
 const P=()=>({gas:S.gas,nb:S.nb,capex:S.capex,kek:S.kek,delay:S.delay,stabil:S.stabil,int:S.int,r:S.r,life:S.life,ekspor:S.ekspor});
 const col=v=>{const a=Math.min(1,Math.abs(v)/700);return v>=0?`rgba(61,170,74,${.25+.75*a})`:`rgba(229,72,77,${.15+.8*a})`};
 $('#simScen').innerHTML=DATA.skenario.map((s,i)=>`<button class="btn" data-s="${i}" style="border-left:5px solid ${s.c}">${s.nama}<small>${s.kode}</small><small style="color:#fff">NPV ${s.npv} jt</small></button>`).join('');
 $('#fidChk').innerHTML=DATA.syarat_fid.map((t,i)=>`<label><input type="checkbox" data-f="${i}"><span>${t}</span></label>`).join('');
 $('#simRes').innerHTML=['NPV','IRR proyek','Netback impas','Payback sederhana'].map((t,i)=>`<div class="kpi"><small id="srl${i}">${t}</small><b id="sr${i}">–</b></div>`).join('');

 function sync(){
  $('#iGas').value=S.gas;$('#iNb').value=S.nb;$('#iSt').value=S.stabil;$('#iCap').value=S.capex;$('#iEx').value=Math.round(S.ekspor*100);
  for(const [id,k] of Object.entries(segs))$$('#'+id+' .btn').forEach(b=>b.classList.toggle('on',String(k==='kek'?+S.kek:S[k])===b.dataset.v));
  $$('#fidChk input').forEach((c,i)=>c.checked=S.fid[i]);
  render();
 }
 window.simSync=sync;
 const inp=(id,k,f=v=>v)=>$(id).oninput=e=>{S[k]=f(+e.target.value);$$('.plan').forEach(x=>x.classList.remove('on'));render()};
 inp('#iGas','gas');inp('#iNb','nb');inp('#iSt','stabil');inp('#iCap','capex');inp('#iEx','ekspor',v=>v/100);
 for(const [id,k] of Object.entries(segs))$('#'+id).onclick=e=>{const b=e.target.closest('.btn');if(!b)return;S[k]=k==='kek'?(b.dataset.v==='2'?2:b.dataset.v==='1'):+b.dataset.v;$$('.plan').forEach(x=>x.classList.remove('on'));sync()};
 $('#simScen').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=DATA.skenario[+b.dataset.s];Object.assign(S,{...BASE,gas:s.gas,nb:s.nb});$('#scenTxt').innerHTML=`<b style="color:${s.c}">${s.nama}</b>: laporan NPV ${s.npv} jt, IRR ${s.irr}, impas US$${s.be}/t${s.extra?` (${s.extra})`:''}; dengan pembebasan PPh 10 tahun NPV ${s.npvK}${s.irrK?`, IRR ${s.irrK}`:''}, impas US$${s.beK}/t (Tabel 12.9). Simulator menampilkan satu titik di rentang itu. → ${s.respons}`;sync()};
 $('#fidChk').onchange=e=>{S.fid[+e.target.dataset.f]=e.target.checked;render()};
 $('#simReset').onclick=()=>{Object.assign(S,BASE);$('#scenTxt').textContent='';$$('.plan').forEach(x=>x.classList.remove('on'));$('#planOut').textContent='Pilih satu rencana untuk melihat hasil laporan dan hasil model Bab 11 dengan pengaturan serupa.';sync()};

 /* ---------- Checklist kriteria → Tabel 12.9 (V42), keempat skenario ---------- */
 const num=t=>(t||'').replace(/\./g,'').replace(/−/g,'-').match(/[+-]?\d+(?:,\d+)?/g)?.map(x=>+x.replace(',','.'))||[];
 const sgn=v=>(v>=0?'+':'−')+fmt(Math.abs(v)),neg=x=>isNaN(x)||x<0;
 const SK4=[['Jalan Mulus',1,1],['Pasar Sesak',1,0],['Terganjal Gas',0,1],['Terdampar',0,0]];
 function hitung(gt,pk,kek,del){const G=gt?[6,6.5]:[9,9],N=pk?[450,480]:[300,360],base={...BASE,kek,delay:del?2:0,stabil:del?800:900};
  const pts=[];for(const g of G)for(const n of N){const m=model({...base,gas:g,nb:n});pts.push({g,n,npv:m.npv,ir:irr(m.cf)})}
  pts.sort((x,y)=>x.npv-y.npv);const lo=pts[0],hi=pts[pts.length-1];
  const be=[...new Set(G.map(g=>fmt(impas({...base,gas:g}))))].join('–');
  const s=DATA.skenario.find(x=>x.nama===(gt?(pk?'Jalan Mulus':'Pasar Sesak'):(pk?'Terganjal Gas':'Terdampar')));
  const same=kek&&s.nama==='Terdampar';
  const ref=same?'Tidak berubah: tidak ada laba kena pajak selama masa pembebasan':del?(kek?s.extraK:s.extra):(kek?s.npvK+(s.irrK?' / '+s.irrK:''):s.npv+' / '+s.irr);
  const refN=same?(del?s.extra:s.npv):ref,rn=num((refN||'').replace(/^bila COD mundur 2 th & utilisasi 80%: /,'').split(' / ')[0]);
  const r0=Math.round(lo.npv),r1=Math.round(hi.npv),cocok=rn.length>=2&&Math.abs(rn[0]-r0)<=1&&Math.abs(rn[1]-r1)<=1;
  const irrTxt=neg(lo.ir)&&neg(hi.ir)?'negatif':neg(lo.ir)?`negatif s.d. ${fmt(hi.ir*100,1)}%`:`${fmt(lo.ir*100,1)}–${fmt(hi.ir*100,1)}%`;
  return {s,G,N,base,lo,hi,be,ref:ref?ref.replace(/^bila COD mundur 2 th & utilisasi 80%: /,''):'',cocok,irrTxt,npvTxt:r0===r1?sgn(lo.npv):sgn(lo.npv)+' s.d. '+sgn(hi.npv),col:hi.npv>=0?(lo.npv>=0?'#8bd66a':'#f2b75a'):'#ef7a64'}}

 function q8(gt,pk,kek,del){const cell=(n,g,p,k)=>{const r=hitung(!!g,!!p,k,del),sk=r.s,same=k&&sk.nama==='Terdampar',on=g===+gt&&p===+pk&&k===kek;
   return `<div class="q2n${k?' k':''}${on?' on':''}" data-pick="${g}${p}${k?1:0}" role="button" tabindex="0"><small>NPV 10% · ${k?'bebas PPh 10 th':'tanpa insentif'}</small><b style="color:${same?'#c9d3e6':r.col}">${same?'Tidak berubah':r.npvTxt}</b><span>${same?'tak ada laba kena pajak':'IRR '+r.irrTxt}</span><em class="q8m">${r.ref?(r.cocok||same?'✓ Tabel 12.9':'≠ Tabel 12.9'):'model Bab 11'}</em></div>`};
  const card=(n,g,p)=>{const sk=DATA.skenario.find(x=>x.nama===n);return `<article class="q2c${g===+gt&&p===+pk?' q8on':''}" style="--c:${sk.c}"><h4>${n}</h4><p class="q2k">${sk.kode}</p><p class="q2s"><b>Syarat:</b> Gas US$${g?'6,0–6,5':'9,0'} · netback US$${p?'450–480':'300–360'}/t</p><div class="q2v">${cell(n,g,p,false)}${cell(n,g,p,true)}</div><p class="q2a">→ ${sk.aksi}</p></article>`};
  return `<div class="q2w q8"><div class="q2"><div class="q2m"><div class="q2g"><div class="q2y"><span>Gas terjamin</span></div>${card('Pasar Sesak',1,0)}${card('Jalan Mulus',1,1)}<div class="q2y"><span>Gas mahal</span></div>${card('Terdampar',0,0)}${card('Terganjal Gas',0,1)}</div><div class="q2x"><span>← kelebihan pasokan</span><b>Pasar metanol</b><span>ketat →</span></div></div>
   <aside class="q2t"><h5>Tiga uji investasi</h5>${DATA.uji.map(u=>`<div class="q2u"><p><b style="color:${u.c}">${u.n}</b> · ${u.t}</p><span class="q2p" style="background:${u.c}">${u.s}</span></div>`).join('')}</aside></div></div>`}
 function ck(apply){const gt=document.querySelector('input[name=ckGas]:checked').value==='t',pk=document.querySelector('input[name=ckPas]:checked').value==='k',kek=$('#ckKek').checked,del=$('#ckDel').checked;
  const R=hitung(gt,pk,kek,del),s=R.s,kond=`${kek?'bebas PPh 10 th':'tanpa insentif'}${del?' · COD mundur 2 th, utilisasi 80%':''}`;
  const all=SK4.map(([n,g,p])=>({n,g,p,r:hitung(!!g,!!p,kek,del)}));
  $('#ckOut').innerHTML=`<div class="ckr" style="--c:${s.c}"><span class="k">${s.kode} · ${kond}</span><h4>${s.nama}</h4>
   <div class="ckn"><div><small>NPV 10% (juta US$)</small><b style="color:${R.col}">${R.npvTxt}</b><span>terendah: gas ${fmt(R.lo.g,1)}, netback ${R.lo.n} · tertinggi: gas ${fmt(R.hi.g,1)}, netback ${R.hi.n}</span></div>
    <div><small>IRR proyek</small><b>${R.irrTxt}</b><span>ambang FID 10% nominal USD</span></div>
    <div><small>Netback impas (US$/t)</small><b>${R.be}</b><span>pada gas ${R.G[0]===R.G[1]?fmt(R.G[0],1):fmt(R.G[0],1)+'–'+fmt(R.G[1],1)}</span></div></div>
   <p class="ckm">${R.ref?`Tabel 12.9: <b>${R.ref}</b> ${R.cocok?'<span class="ok">✓ sama dengan model</span>':'<span class="nt">berbeda dari model</span>'}`:`<span class="nt">Kombinasi ini tidak tercantum di Tabel 12.9</span>; angka di atas adalah perhitungan model Bab 11 dengan cara yang sama.`} · Respons: ${s.respons}</p>
   <div class="ckb"><button class="btn" data-ap="lo">Terapkan titik terendah ke simulator</button><button class="btn pri" data-ap="hi">Terapkan titik tertinggi</button></div></div>
   <h4 class="ck4h">8 kriteria: empat skenario × dua perlakuan pajak <span>(Tabel 12.9${del?' · COD mundur 2 th, utilisasi 80%':''}; ketuk sel untuk menerapkan)</span></h4>
   ${q8(gt,pk,kek,del)}`;
  if(apply){Object.assign(S,{...R.base,gas:R.lo.g,nb:R.lo.n});sync();
   const m=model(P());$('#ckNote').className='cknote on';$('#ckNote').innerHTML=`Diterapkan ke simulator: <b>${s.nama}</b> · gas US$${fmt(R.lo.g,1)}, netback US$${R.lo.n}/t${kek?', PPh 10 th':''}${del?', COD mundur 2 th, produksi 800 ribu t':''} → NPV <b style="color:${m.npv>=0?'#7fe08b':'#ff8a8d'}">${usd(m.npv)}</b>, IRR ${pct(irr(m.cf))}. <a href="#" id="ckGo">Lihat hasil simulator ↓</a>`;
   ['#simLight','#simRes'].forEach(q=>{const el=$(q);el.classList.remove('flash');void el.offsetWidth;el.classList.add('flash')})}
  $('#ckOut').onclick=e=>{const pk2=e.target.closest('[data-pick]');if(pk2){const [g,p,k]=pk2.dataset.pick.split('');$('#ckKek').checked=k==='1';document.querySelector(`input[name=ckGas][value=${g==='1'?'t':'m'}]`).checked=true;document.querySelector(`input[name=ckPas][value=${p==='1'?'k':'l'}]`).checked=true;ck(true);return}
   const b=e.target.closest('[data-ap]');if(!b)return;const q=b.dataset.ap==='lo'?R.lo:R.hi;Object.assign(S,{...R.base,gas:q.g,nb:q.n});sync();document.getElementById('simLight').scrollIntoView({behavior:'smooth',block:'center'})};
 }
 $('#ckCard').addEventListener('change',e=>{if(e.target.closest('.ckf'))ck(true)});ck(false);
 $('#ckCard').addEventListener('click',e=>{if(e.target.id==='ckGo'){e.preventDefault();$('#simLight').scrollIntoView({behavior:'smooth',block:'center'})}});

 /* ---------- Bab 10 V42: gerbang pajak GMT ---------- */
 const GM=[['PPh KEK · gas 7 · netback 400',{kek:true},'−287,6 · impas 447,6'],['KEK tergerus GMT · gas 7 · netback 400',{kek:2},'−326,7'],['PPh KEK · gas 7 · netback 450',{kek:true,nb:450},'+14,4 · IRR 10,18%'],['KEK tergerus GMT · gas 7 · netback 450',{kek:2,nb:450},'−57,6'],['PPh KEK · gas 6,5 · netback 450',{kek:true,nb:450,gas:6.5},'+105,7 · IRR 11,29%'],['Tanpa insentif · gas 6,5 · impas',{gas:6.5},'impas 452,84']];
 $('#gmtTab tbody').innerHTML=GM.map((g,i)=>{const q={...BASE,...g[1]},m=model(q),imp=g[0].includes('impas');const v=imp?'impas '+fmt(impas(q),2):((m.npv>=0?'+':'−')+'US$'+fmt(Math.abs(m.npv),1)+' jt')+(g[2].includes('IRR')?' · IRR '+pct(irr(m.cf)):'')+(g[2].includes('impas')?' · impas '+fmt(impas(q),1):'');
  return `<tr><td><button class="btn lvb" data-g="${i}"><span>${g[0]}</span></button></td><td data-k="Laporan"><b>${g[2]}</b></td><td data-k="Model"><b style="color:${imp?'#cfe1ff':m.npv>=0?'#7fe08b':'#ff8a8d'}">${v}</b></td></tr>`}).join('');
 $('#gmtTab').onclick=e=>{const b=e.target.closest('[data-g]');if(!b)return;Object.assign(S,{...BASE,...GM[+b.dataset.g][1]});$('#scenTxt').textContent='';$$('.plan').forEach(x=>x.classList.remove('on'));sync()};
 /* ---------- Pengungkit ---------- */
 const LV=[
  {n:'Harga jual (netback)',d:'US$400 → US$450/t',on:p=>p.nb>=450,set:v=>S.nb=v?450:400,eff:{nb:450},who:'Offtake take-or-pay berformula dengan floor',fid:2},
  {n:'Harga gas sampai pabrik',d:'US$7,0 → US$6,5/MMBtu (setara HGBT)',on:p=>p.gas<=6.5,set:v=>S.gas=v?6.5:7,eff:{gas:6.5},who:'Negosiasi PJBG, HGBT untuk metanol',fid:1},
  {n:'Pembebasan PPh 10 tahun',d:'PPh 0% tahun operasi 1–10, lalu 22%',on:p=>p.kek===true,set:v=>S.kek=v,eff:{kek:true},who:'Persil di dalam delineasi KEK Arun; lolos Tax Opinion GMT sebelum Gerbang 2',fid:4},
  {n:'CAPEX −10%',d:'US$1.050 → US$945 juta',on:p=>p.capex<=945,set:v=>S.capex=v?945:1050,eff:{capex:945},who:'Fasilitas bersama, EPCC lump-sum turnkey',fid:3},
  {n:'Jadwal COD (risiko)',d:'Mundur 1 tahun',on:p=>p.delay>=1,set:v=>S.delay=v?1:0,eff:{delay:1},who:'Sinkron dengan gas pertama South Andaman',neg:1}];
 const B0=model(BASE),BI=irr(B0.cf),BE=impas(BASE);
 const own=LV.map(l=>{const q={...BASE,...l.eff},m=model(q);return{dn:m.npv-B0.npv,ir:irr(m.cf),be:impas(q)}});
 $('#lvTab tbody').innerHTML=LV.map((l,i)=>`<tr><td>${i+1}</td><td><button class="btn lvb${l.neg?' neg':''}" data-l="${i}"><span class="sw"></span><span>${l.n}<small>${l.d}</small></span></button></td><td><b style="color:${own[i].dn>=0?'#7fe08b':'#ff8a8d'}">${usd(own[i].dn)}</b><small class="mute" style="display:block">NPV ${usd(B0.npv+own[i].dn)} · IRR ${fmt(BI*100,2)}% → ${fmt(own[i].ir*100,2)}% · impas US$${fmt(own[i].be)}/t</small></td><td>${l.who}${l.fid?`<small class="mute" style="display:block">Terkait syarat FID #${l.fid}</small>`:''}</td></tr>`).join('');
 $('#lvTab').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const l=LV[+b.dataset.l];l.set(!l.on(S));$('#scenTxt').textContent='';sync()};
 $('#lvAll').onclick=()=>{Object.assign(S,{nb:Math.max(S.nb,450),gas:Math.min(S.gas,6.5),kek:true,int:30,capex:Math.min(S.capex,945),delay:0});sync()};
 $('#lvNone').onclick=()=>$('#simReset').click();
 $('#lvCombo').onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;const k=+c.dataset.c;Object.assign(S,{nb:k&1?450:400,gas:k&2?6.5:7,kek:!!(k&4),int:30,capex:k&16?945:1050,delay:0});sync()};
 function lever(p){
  $$('#lvTab [data-l]').forEach(b=>b.classList.toggle('on',LV[+b.dataset.l].on(p)));
  let q={...BASE},prev=B0.npv;const steps=[['Kasus acuan',prev,'b']];
  LV.forEach((l,i)=>{if(!l.on(p))return;q={...q,...l.eff};const v=model(q).npv;steps.push([`${i+1}. ${l.n.split(' (')[0]}`,v-prev,'d']);prev=v});
  const fin=model(p).npv;if(Math.abs(fin-prev)>.5)steps.push(['Penyesuaian lain',fin-prev,'d']);steps.push(['Hasil',fin,'e']);
  const s=$('#lvSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;const Lp=W<520?40:52,Bt=W<520?44:30,T=40;
  let run=0;const lv=[0];steps.forEach(st=>{run=st[2]==='d'?run+st[1]:st[1];lv.push(run)});
  const mn=Math.min(...lv,-420)*1.08,mx=Math.max(...lv,120)*1.15,Y=v=>T+(mx-v)/(mx-mn)*(H-T-Bt),bw=(W-Lp-8)/steps.length;
  let o=[-1000,-750,-500,-250,0,250,500].filter(v=>v>mn&&v<mx).map(v=>`<line x1="${Lp}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v?'rgba(255,255,255,.07)':'#f5b700'}" ${v?'':'stroke-width="2" stroke-dasharray="6 4"'}/><text x="${Lp-6}" y="${Y(v)+4}" font-size="11" fill="#a9b8d3" text-anchor="end">${fmt(v)}</text>`).join('');
  o+=`<line x1="${W-150}" x2="${W-126}" y1="9" y2="9" stroke="#f5b700" stroke-width="2" stroke-dasharray="6 4"/><text x="${W-120}" y="13" font-size="11.5" fill="#f5b700" font-weight="700">Ambang FID: NPV 0</text>`;
  run=0;steps.forEach((st,i)=>{let a,b,c;if(st[2]!=='d'){a=0;b=st[1];c=st[1]>=0?'#3daa4a':'#2b6cb0';run=st[1]}else{a=run;b=run+st[1];run=b;c=st[1]<0?'#e5484d':'#3daa4a'}
   const x=Lp+i*bw+bw*.14,y=Y(Math.max(a,b)),h=Math.max(2,Math.abs(Y(a)-Y(b))),w=bw*.72;
   o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><text x="${x+w/2}" y="${y-5}" font-size="11.5" fill="#fff" text-anchor="middle" font-weight="700">${st[2]==='d'?(st[1]<0?'−':'+')+fmt(Math.abs(st[1])):fmt(st[1])}</text>`;
   const words=W<720?st[0].replace(/^\d+\. /,'').split(' ').slice(0,2):[st[0]];words.forEach((wd,k)=>o+=`<text x="${x+w/2}" y="${H-Bt+16+k*13}" font-size="11" fill="#a9b8d3" text-anchor="middle">${wd}</text>`);
   if(i<steps.length-1&&st[2]!=='e')o+=`<line x1="${x+w}" x2="${x+bw}" y1="${Y(run)}" y2="${Y(run)}" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 3"/>`});
  s.innerHTML=o;
  $('#lvOut').innerHTML=fin>=0?`<b style="color:#7fe08b">Celah FID tertutup:</b> NPV ${usd(fin)}, IRR ${pct(irr(model(p).cf))}. Kombinasi ini masih harus dibuktikan dengan dokumen (PJBG, offtake, penawaran EPC, persetujuan fasilitas PPh) sebelum FID.`:`<b style="color:#ff8a8d">Masih kurang ${usd(-fin).replace('+','')}</b> untuk mencapai NPV = 0 (IRR ${pct(irr(model(p).cf))} vs ambang 10%). Netback impas pada posisi ini: US$${fmt(impas(p))}/t.`;
  const res=[];for(let k=1;k<32;k++){if(k&8)continue;const q2={...p,nb:k&1?450:400,gas:k&2?6.5:7,kek:!!(k&4),int:30,capex:k&16?945:1050};const v=model(q2).npv;if(v>=0)res.push([k,v,[1,2,4,8,16].filter(x=>k&x).length])}
  res.sort((a,b)=>a[2]-b[2]||b[1]-a[1]);const nm=k=>['Netback 450','Gas 6,5','PPh 10 th','','CAPEX 945'].filter((_,i)=>k&(1<<i)).join(' + ');
  const mins=res.filter(r=>r[2]===(res[0]||[])[2]);
  $('#lvCombo').innerHTML=`<b style="font-size:14px">Kombinasi paling sedikit yang membuat NPV ≥ 0${p.delay||p.stabil<900||p.life<25||p.r>.1||p.ekspor?' (pada COD/produksi/umur/diskonto/ekspor saat ini)':''}:</b><br>`+(mins.length?mins.slice(0,6).map(r=>`<button class="chip" data-c="${r[0]}">${nm(r[0])} <b>${usd(r[1])}</b></button>`).join(''):'<span class="mute">Tidak ada kombinasi lima pengungkit yang cukup pada posisi ini.</span>')+`<div class="src" style="margin-top:6px">${res.length} dari 31 kombinasi menghasilkan NPV ≥ 0. Tanpa netback ≥US$450/t, hanya kombinasi gas + PPh + CO₂ + CAPEX yang hampir cukup: harga jual adalah pengungkit terbesar (Tabel 11.9).</div>`;
 }

 /* ---------- Tabel 11.8 live ---------- */
 function grid9(p){const GS=[6,6.5,7,9],NS=[400,440,450,480];
  $('#g9').innerHTML=`<table class="grid9"><tr><th>Gas \\ Netback</th><th>Impas</th>${NS.map(n=>`<th>US$${n}</th>`).join('')}</tr>${GS.map(g=>`<tr><th>US$${fmt(g,g%1?1:0)}</th><td class="be">${fmt(impas({...p,gas:g}),0)}</td>${NS.map(n=>{const v=model({...p,gas:g,nb:n}).npv;return `<td data-g="${g}" data-n="${n}" class="${Math.abs(S.gas-g)<.01&&S.nb===n?'cur':''}" style="background:${col(v)}">${fmt(v)}</td>`}).join('')}</tr>`).join('')}</table>`}
 $('#g9').onclick=e=>{const c=e.target.closest('[data-g]');if(!c)return;S.gas=+c.dataset.g;S.nb=+c.dataset.n;sync()};

 /* ---------- FCF Tabel 11.7 ---------- */
 function fcfTab(p,m){const d=p.delay,rows=m.rows,r=p.r,c0=p.capex;let cum=0;const out=[];const pv=(v,t)=>v/Math.pow(1+r,t);
  [.2,.45,.35].forEach((f,t)=>{const v=-c0*f;cum+=pv(v,t);out.push([`t${t}`,'–','–','–',fmt(c0*f,1),fmt(v,1),fmt(pv(v,t),1),fmt(cum,1)])});
  for(let i=0;i<d;i++){const t=3+i;out.push([`t${t} · tunda`,'0','0','0','0','0','0',fmt(cum,1)])}
  const grp=[];rows.forEach((w,i)=>{const t=3+d+i,f=w.fcf;cum+=pv(f,t);grp.push({t,w,f,pv:pv(f,t),cum})});
  const show=[0,1,2];const L=grp.length-1;const mid=[];for(let i=3;i<L;i++)mid.push(i);
  show.forEach(i=>{const g=grp[i];out.push([`t${g.t} · operasi ${i+1}`,fmt(g.w.ebitda,2),fmt(g.w.tax,2),fmt(g.w.dwc,2),'11,00',fmt(g.f,2),fmt(g.pv,2),fmt(g.cum,2)])});
  if(mid.length){const a=grp[mid[0]],z=grp[mid.at(-1)];const pvs=mid.reduce((s,i)=>s+grp[i].pv,0);out.push([`t${a.t}–t${z.t} · per tahun*`,fmt(a.w.ebitda,2),`${fmt(a.w.tax,2)}${a.w.tax!==z.w.tax?'→'+fmt(z.w.tax,2):''}`,'0,00','11,00',`${fmt(a.f,2)}${a.f!==z.f?'→'+fmt(z.f,2):''}`,fmt(pvs,2)+' Σ',fmt(z.cum,2)])}
  const g=grp[L];out.push([`t${g.t} · operasi ${L+1}`,fmt(g.w.ebitda,2),fmt(g.w.tax,2),fmt(g.w.dwc,2),'11,00',fmt(g.f,2),fmt(g.pv,2),fmt(g.cum,2)]);
  $('#ftTab').innerHTML=`<tr><th>Periode</th><th>EBITDA</th><th>Pajak</th><th>Δ modal kerja</th><th>CAPEX / pemeliharaan</th><th>FCF</th><th>PV FCF</th><th>NPV kumulatif</th></tr>`+out.map(r=>`<tr>${r.map((c,i)=>`<td${i===7&&c.startsWith('−')?' style="color:#ff8a8d"':''}>${c}</td>`).join('')}</tr>`).join('');
  $('#ftNote').textContent=`US$ juta · diskonto ${fmt(r*100,1)}% · *pajak naik setelah depresiasi 20 tahun berakhir · NPV = ${fmt(cum,2)}`}

 /* ---------- Tornado Tabel 11.9 ---------- */
 function drawTor(p,base){
  const D=[['Netback ±10%',{nb:p.nb*1.1},{nb:p.nb*.9}],['Gas ±10%',{gas:p.gas*.9},{gas:p.gas*1.1}],['CAPEX ±10%',{capex:p.capex*.9},{capex:p.capex*1.1}],['PPh 10 th: ya ↔ tidak',{kek:true},{kek:false}],['COD: tepat ↔ mundur 1 th',{delay:0},{delay:p.delay+1}],['Umur: 25 ↔ 20 th',{life:25},{life:20}]];
  const rows=D.map(([n,a,b])=>[n,model({...p,...a}).npv-base,model({...p,...b}).npv-base]).sort((u,v)=>Math.abs(v[2]-v[1])-Math.abs(u[2]-u[1]));
  const mx=Math.max(...rows.flatMap(r=>[Math.abs(r[1]),Math.abs(r[2])]),1),pos=v=>50+v/mx*48;
  $('#tor').innerHTML=rows.map(([n,a,b])=>{const seg=(v,c)=>`<i style="left:${Math.min(50,pos(v))}%;width:${Math.abs(pos(v)-50)}%;background:${c}"></i>`;
   return `<div class="r"><span>${n}</span><div class="t">${seg(a,'#3daa4a')}${seg(b,'#e5484d')}<i style="left:50%;width:1px;background:#fff"></i></div><b style="font-size:11.5px;min-width:6.5em;text-align:right;color:#cfe1ff">${a>=0?'+':'−'}${fmt(Math.abs(a))} / ${b>=0?'+':'−'}${fmt(Math.abs(b))}</b></div>`}).join('')+
   `<div class="src" style="display:flex;justify-content:space-between"><span><b style="color:#e5484d">■</b> merugikan</span><span>Laporan (dari acuan): netback +203, gas +108, CAPEX +86, PPh +57</span><span><b style="color:#3daa4a">■</b> menguntungkan</span></div>`}

 /* ---------- OPEX, CAPEX, ekspor, indikator ---------- */
 function opex(p){const g=p.gas*p.int,parts=[['Gas '+p.int+' MMBtu × US$'+fmt(p.gas,1),g,'#24a3dd'],['Listrik, katalis, bahan kimia',35,'#2fa84f'],['Biaya tetap (US$30 jt ÷ produksi)',30000/p.stabil,'#f7b52a']],tot=parts.reduce((s,x)=>s+x[1],0),nbE=p.nb*(1-p.ekspor)+350*p.ekspor;
  $('#opex').innerHTML=`<div class="stk">${parts.map(x=>`<i style="width:${x[1]/Math.max(tot,nbE)*100}%;background:${x[2]}" title="${x[0]}"></i>`).join('')}</div><div class="stk" style="height:10px;margin-top:-2px"><i style="width:${nbE/Math.max(tot,nbE)*100}%;background:rgba(255,255,255,.35)"></i></div>
  <div class="lg">${parts.map(x=>`<span style="--c:${x[2]}">${x[0]}: <b style="color:#fff">US$${fmt(x[1],2)}/t</b></span>`).join('')}<span style="--c:rgba(255,255,255,.5)">Netback efektif: <b style="color:#fff">US$${fmt(nbE,0)}/t</b></span></div>
  <p style="margin:8px 0 0;font-size:14px">Biaya tunai <b>US$${fmt(tot,2)}/t</b> (acuan Tabel 11.5: US$278,33/t). Gas = <b>${fmt(g/tot*100,0)}%</b> biaya tunai. Pemeliharaan US$11 jt/th (±US$12,22/t) dicatat setelah EBITDA. Margin tunai: <b style="color:${nbE-tot>=0?'#7fe08b':'#ff8a8d'}">US$${fmt(nbE-tot,0)}/t</b>.</p>`}
 $('#capx').innerHTML=(()=>{const C=[['Unit proses utama',650,650,'#24a3dd'],['Utilitas, tangki, sambungan, dermaga',130,180,'#2fa84f'],['Rekayasa dan biaya pemilik',100,100,'#f7b52a'],['Kontinjensi',170,170,'#f37021']];const bar=k=>`<div class="stk">${C.map(c=>`<i style="width:${c[k]/1100*100}%;background:${c[3]}" title="${c[0]}: ${c[k]}"></i>`).join('')}</div>`;
  const B=[['Geismar 3, AS (1,80 Mtpa)',708,'694–722'],['Butonas, Bojonegoro (1,0)',1000,'1.000'],['PIM simulasi (1,0)',1050,'1.050'],['Bumi Etam, Bengalon (2,0)',1150,'≈1.150']];
  return `<div style="font-size:13px">PIM · US$1.050 jt</div>${bar(1)}<div style="font-size:13px">Bontang / pembanding · US$1.100 jt</div>${bar(2)}<div class="lg">${C.map(c=>`<span style="--c:${c[3]}">${c[0]} ${c[1]}${c[1]!==c[2]?'/'+c[2]:''}</span>`).join('')}</div>
  <p style="margin:10px 0 4px;font-size:13px;color:var(--mute)">Intensitas investasi, US$ per ton kapasitas tahunan</p>${B.map(b=>`<div class="hbar"><span style="width:13em">${b[0]}</span><i style="width:${b[1]/1200*45}%;background:${b[0].startsWith('PIM')?'#f37021':'#24a3dd'}"></i><b>${b[2]}</b></div>`).join('')}
  <p class="src">Kassø (e-metanol, ≈US$3.976/t) tidak digambar. Setiap tambahan CAPEX US$50 jt menurunkan NPV ±US$41 jt (Tabel 11.4). Jadwal PIM t0/t1/t2: 210 / 472,5 / 367,5.</p>`})();
 function expo(p){const v=900,x=p.ekspor,rev=(v*(1-x)*p.nb+v*x*350)/1000,rev0=v*p.nb/1000,m=model(p),m0=model({...p,ekspor:0});
  const D=[['Filipina',35571,273],['Vietnam',18443,254],['Jepang',10300,240],['Thailand',2200,255]];
  $('#exp').innerHTML=`<p style="margin:0 0 8px;font-size:14px">Geser <b>porsi ekspor</b> di panel kiri. Pada porsi ${fmt(x*100)}% (${fmt(v*x)} ribu t dari 900 ribu t) dengan netback ekspor US$350/t, pendapatan stabil <b>US$${fmt(rev,1)} jt</b> vs US$${fmt(rev0,1)} jt bila semua domestik (selisih <b style="color:${rev<rev0?'#ff8a8d':'#7fe08b'}">${fmt(rev-rev0,1)}</b>). NPV berubah ${usd(m.npv-m0.npv)}.</p>
  <p style="margin:0 0 4px;font-size:13px;color:var(--mute)">Tujuan ekspor metanol Indonesia 2025 (Tabel 11.10) · total 66.533 t · rata-rata US$263/t</p>${D.map(d=>`<div class="hbar"><span style="width:6em">${d[0]}</span><i style="width:${d[1]/35571*55}%;background:#2fa84f"></i><b>${fmt(d[1])} t · US$${d[2]}/t</b></div>`).join('')}
  <p class="src">Contoh laporan: 100 ribu t dialihkan ke ekspor US$350/t → pendapatan US$360 → US$355 jt/th. Indonesia tetap mengimpor 574.136 t dari Malaysia (2025): surplus nasional harus dibuktikan dengan data produksi dan konsumsi tahun yang sama.</p>`}
 function ind(p,m,ir,be){const dscr=p.capex<=1075?'±0,55×':'0,53×';const rows=[['NPV pada diskonto '+fmt(p.r*100,1)+'%',usd(m.npv),'> 0',m.npv>0],['IRR proyek',pct(ir),'≥ 10%',ir>=.10],['Netback impas',`US$${fmt(be)}/t`,`≤ harga kontrak (US$${p.nb})`,be<=p.nb],['Netback impas, gas US$6,5',`US$${fmt(impas({...p,gas:6.5}))}/t`,'≤ harga kontrak',impas({...p,gas:6.5})<=p.nb],['Netback impas, gas US$9,0',`US$${fmt(impas({...p,gas:9}))}/t`,'≤ harga kontrak',impas({...p,gas:9})<=p.nb],['DSCR tahun pertama (utang 60%)',dscr+' (laporan)','≥ 1,3×',false]];
  $('#indT').innerHTML=`<table class="ind"><tr><th>Indikator</th><th>Posisi Anda</th><th>Ambang</th><th></th></tr>${rows.map(r=>`<tr><td>${r[0]}</td><td><b>${r[1]}</b></td><td>${r[2]}</td><td><span class="okb ${r[3]?'y':'n'}">${r[3]?'Lolos':'Belum'}</span></td></tr>`).join('')}</table><p class="src">Laporan, kasus dasar CAPEX US$1.050 jt: NPV −US$345 jt; IRR 5,41%; impas US$468 / 453 / 529 (gas 7 / 6,5 / 9); PPh 10 th: −US$288 jt (IRR 6,14%); DSCR ±0,55×. DSCR tidak dihitung ulang karena struktur utang ada di Bab 10.</p>`}

 function render(){
  const p=P(),m=model(p),ir=irr(m.cf),be=impas(p),pb=payback(m.cf),fidAll=S.fid.every(Boolean);
  $('#oGas').textContent='US$'+fmt(S.gas,1)+'/MMBtu';$('#oNb').textContent='US$'+S.nb+'/t';$('#oSt').textContent=S.stabil+' ribu t';$('#oCap').textContent='US$'+fmt(S.capex)+' jt';$('#oEx').textContent=fmt(S.ekspor*100)+'%';
  $('#srl0').textContent='NPV @'+fmt(S.r*100,1)+'%';
  $('#sr0').textContent=usd(m.npv);$('#sr0').style.color=m.npv>=0?'#7fe08b':'#ff8a8d';
  $('#sr1').textContent=pct(ir);$('#sr1').style.color=ir>=.10?'#7fe08b':'#ff8a8d';
  $('#sr2').textContent='US$'+fmt(be)+'/t';$('#sr3').textContent=isNaN(pb)?'tidak tercapai':fmt(pb,1)+' th';
  let cls='r',t='NO-GO',s='NPV negatif: proyek belum menutup biaya modal. Jangan ambil FID.';
  if(m.npv>=0&&fidAll){cls='h';t='GO';s='NPV positif dan kelima syarat FID terpenuhi.'}
  else if(m.npv>=0){cls='k';t='BERSYARAT';s=`NPV positif secara model, tetapi ${5-S.fid.filter(Boolean).length} syarat FID belum terbukti dengan dokumen.`}
  $('#simLight').innerHTML=`<div class="light ${cls}"><span>${t}</span><small>${s}</small></div>`;
  $('#simIns').innerHTML=`${S.kek===2?`<b style="color:#f5b700">GMT 15% aktif:</b> fasilitas PPh KEK tergerus, sehingga tahun 1–10 tetap dipajaki minimum 15% (Bab 10). Lolos Tax Opinion GMT sebelum Gerbang 2 adalah bagian syarat FID #4. `:''}Setiap US$1/MMBtu gas = ±US$${fmt(S.int)}/t biaya produksi (biaya gas kini US$${fmt(S.gas*S.int)}/t). Pada gas US$${fmt(S.gas,1)}, proyek butuh netback ≥<b>US$${fmt(be)}/t</b>, ${be>360?`<b>US$${fmt(be-360)}/t di atas</b> harga pasar rata-rata siklus (US$360/t).`:'di bawah harga pasar rata-rata siklus.'}`;
  drawHM();drawCF(m.cf);drawTor(p,m.npv);lever(p);grid9(p);fcfTab(p,m);opex(p);expo(p);ind(p,m,ir,be);
 }
 /* heat map */
 const G=[],NB=[];for(let g=5.5;g<=10.001;g+=.25)G.push(+g.toFixed(2));for(let n=300;n<=520;n+=10)NB.push(n);
 function drawHM(){
  const c=$('#hm'),f=$('#hmFig'),W=f.clientWidth,H=f.clientHeight;if(W<80)return;const dpr=devicePixelRatio||1;c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);x.clearRect(0,0,W,H);
  const L=W<520?40:56,B=34,T=8,R=10,cw=(W-L-R)/NB.length,ch=(H-T-B)/G.length,span=NB.at(-1)-NB[0]+10;
  const p={...P()};const V=G.map(g=>NB.map(n=>model({...p,gas:g,nb:n}).npv));
  G.forEach((g,i)=>NB.forEach((n,j)=>{x.fillStyle=col(V[i][j]);x.fillRect(L+j*cw,T+(G.length-1-i)*ch,cw-1,ch-1)}));
  const X=nb=>L+(nb-NB[0]+5)/span*(W-L-R);
  x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();let st=false;
  G.forEach((g,i)=>{const be=impas({...p,gas:g});const yy=T+(G.length-1-i+.5)*ch;if(be>=NB[0]&&be<=NB.at(-1)+10){st?x.lineTo(X(be),yy):x.moveTo(X(be),yy);st=true}});x.stroke();
  x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.5;x.beginPath();x.moveTo(X(360),T);x.lineTo(X(360),H-B);x.stroke();x.setLineDash([]);
  x.fillStyle='#a9b8d3';x.font='12px Fira Sans';x.textAlign='center';
  NB.forEach((n,j)=>{if(n%(W<520?100:50)===0)x.fillText(n,L+(j+.5)*cw,H-B+16)});x.fillText('Netback US$/t',L+(W-L-R)/2,H-4);
  x.textAlign='right';G.forEach((g,i)=>{if(g%1===0)x.fillText(g.toFixed(0),L-6,T+(G.length-1-i+.5)*ch+4)});
  x.save();x.translate(12,T+(H-T-B)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.fillText('Gas US$/MMBtu',0,0);x.restore();
  const uy=T+(G.at(-1)-S.gas)/(G.at(-1)-G[0]+.25)*(H-T-B)+ch/2;
  x.beginPath();x.arc(X(S.nb),uy,9,0,7);x.fillStyle='#f5b700';x.fill();x.lineWidth=3;x.strokeStyle='#071a3a';x.stroke();
 }
 function drawCF(cf){
  const s=$('#cfSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;let c=0;const cum=cf.map(v=>c+=v);
  const mn=Math.min(...cum,-1200),mx=Math.max(...cum,400),L=44,B=22,T=10,R=8;
  const X=i=>L+i/(cum.length-1)*(W-L-R),Y=v=>T+(mx-v)/(mx-mn)*(H-T-B);
  const ticks=[-1000,-500,0,500,1000,1500].filter(v=>v>=mn&&v<=mx);
  s.innerHTML=ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v?'rgba(255,255,255,.08)':'rgba(255,255,255,.5)'}"/><text x="${L-6}" y="${Y(v)+4}" fill="#a9b8d3" font-size="11" text-anchor="end">${fmt(v)}</text>`).join('')+
  `<path d="${cum.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join('')}" fill="none" stroke="${cum.at(-1)>=0?'#7fe08b':'#ff8a8d'}" stroke-width="3"/>`+
  [0,10,20,cum.length-1].map(i=>`<text x="${X(i)}" y="${H-6}" fill="#a9b8d3" font-size="11" text-anchor="middle">t${i}</text>`).join('')+
  `<text x="${X(cum.length-1)-4}" y="${Y(cum.at(-1))-8}" fill="#fff" font-size="12" text-anchor="end" font-weight="600">${fmt(cum.at(-1))} (nominal)</text>`;
 }
 new ResizeObserver(()=>{if($('#v-simulator').classList.contains('act'))lever(P())}).observe($('#lvFig'));
 const ro=new ResizeObserver(()=>{if($('#v-simulator').classList.contains('act'))render()});ro.observe($('#hmFig'));ro.observe($('#cfFig'));
 onShow.simulator=()=>requestAnimationFrame(sync);
})();
