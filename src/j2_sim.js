/* ============ MODUL A: SIMULATOR ============ */
(()=>{
 const segs={sCap:'capex',sDel:'delay',sKek:'kek'};
 $('#simScen').innerHTML=DATA.skenario.map((s,i)=>`<button class="btn" data-s="${i}" style="border-left:5px solid ${s.c}">${s.nama}<small>${s.kode}</small></button>`).join('');
 $('#fidChk').innerHTML=DATA.syarat_fid.map((t,i)=>`<label><input type="checkbox" data-f="${i}"><span>${t}</span></label>`).join('');
 function p(){return{gas:S.gas,nb:S.nb,capex:S.capex,kek:S.kek,delay:S.delay,stabil:S.stabil}}
 function sync(){
  $('#iGas').value=S.gas;$('#iNb').value=S.nb;$('#iSt').value=S.stabil;
  for(const [id,k] of Object.entries(segs))$$('#'+id+' .btn').forEach(b=>b.classList.toggle('on',String(+S[k])===b.dataset.v));
  $$('#fidChk input').forEach((c,i)=>c.checked=S.fid[i]);
  render();
 }
 window.simSync=sync;
 $('#iGas').oninput=e=>{S.gas=+e.target.value;render()};
 $('#iNb').oninput=e=>{S.nb=+e.target.value;render()};
 $('#iSt').oninput=e=>{S.stabil=+e.target.value;render()};
 for(const [id,k] of Object.entries(segs))$('#'+id).onclick=e=>{const b=e.target.closest('.btn');if(!b)return;S[k]=k==='kek'?b.dataset.v==='1':+b.dataset.v;sync()};
 $('#simScen').onclick=e=>{const b=e.target.closest('[data-s]');if(!b)return;const s=DATA.skenario[+b.dataset.s];Object.assign(S,{gas:s.gas,nb:s.nb});$('#scenTxt').innerHTML=`<b style="color:${s.c}">${s.nama}</b> (laporan: NPV ${s.npv} jt, IRR ${s.irr}) → ${s.respons}`;sync()};
 $('#fidChk').onchange=e=>{S.fid[+e.target.dataset.f]=e.target.checked;render()};
 $('#simReset').onclick=()=>{Object.assign(S,{gas:7,nb:400,capex:1100,kek:false,delay:0,stabil:900});$('#scenTxt').textContent='';sync()};
 $('#simRes').innerHTML=['NPV @10%','IRR proyek','Netback impas','Payback sederhana'].map((t,i)=>`<div class="kpi"><small>${t}</small><b id="sr${i}">–</b></div>`).join('');

 function render(){
  const P=p(),m=model(P),ir=irr(m.cf),be=impas(P),pb=payback(m.cf),fidAll=S.fid.every(Boolean);
  $('#oGas').textContent='US$'+fmt(S.gas,1)+'/MMBtu';$('#oNb').textContent='US$'+S.nb+'/t';$('#oSt').textContent=S.stabil+' ribu t';
  $('#sr0').textContent=usd(m.npv);$('#sr0').style.color=m.npv>=0?'#7fe08b':'#ff8a8d';
  $('#sr1').textContent=pct(ir);$('#sr1').style.color=ir>=.10?'#7fe08b':'#ff8a8d';
  $('#sr2').textContent='US$'+fmt(be)+'/t';
  $('#sr3').textContent=isNaN(pb)?'tidak tercapai':fmt(pb,1)+' th';
  let cls='r',t='NO-GO',s='NPV negatif: proyek belum menutup biaya modal 10%. Jangan ambil FID.';
  if(m.npv>=0&&fidAll){cls='h';t='GO';s='NPV positif dan kelima syarat FID terpenuhi.'}
  else if(m.npv>=0){cls='k';t='BERSYARAT';s=`NPV positif secara model, tetapi ${5-S.fid.filter(Boolean).length} syarat FID belum terbukti dengan dokumen.`}
  $('#simLight').innerHTML=`<div class="light ${cls}"><span>${t}</span><small>${s}</small></div>`;
  const gasCost=S.gas*30;
  $('#simIns').innerHTML=`Setiap US$1/MMBtu gas = ±US$30/t biaya produksi (biaya gas kini US$${fmt(gasCost)}/t). Pada gas US$${fmt(S.gas,1)}, proyek butuh netback ≥<b>US$${fmt(be)}/t</b>, ${be>360?`<b>US$${fmt(be-360)}/t di atas</b> harga pasar rata-rata siklus (US$360/t).`:'di bawah harga pasar rata-rata siklus.'}`;
  drawHM();drawCF(m.cf);drawTor(P,m.npv);drawMC(fidAll);lever(P);
 }
 /* heat map */
 const G=[],NB=[];for(let g=6;g<=10.001;g+=.25)G.push(+g.toFixed(2));for(let n=300;n<=500;n+=10)NB.push(n);
 function col(v){const a=Math.min(1,Math.abs(v)/700);return v>=0?`rgba(61,170,74,${.25+.75*a})`:`rgba(229,72,77,${.15+.8*a})`}
 function drawHM(){
  const c=$('#hm'),f=$('#hmFig'),W=f.clientWidth,H=f.clientHeight;if(W<80)return;const dpr=devicePixelRatio||1;c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);x.clearRect(0,0,W,H);
  const L=W<520?40:56,B=34,T=8,R=10,cw=(W-L-R)/NB.length,ch=(H-T-B)/G.length;
  const P={capex:S.capex,kek:S.kek,delay:S.delay,stabil:S.stabil};
  const V=G.map(g=>NB.map(n=>model({...P,gas:g,nb:n}).npv));
  G.forEach((g,i)=>NB.forEach((n,j)=>{x.fillStyle=col(V[i][j]);x.fillRect(L+j*cw,T+(G.length-1-i)*ch,cw-1,ch-1)}));
  // kontur NPV=0
  x.strokeStyle='#fff';x.lineWidth=2.5;x.beginPath();let st=false;
  G.forEach((g,i)=>{const be=impas({...P,gas:g});const xx=L+(be-295)/210*(W-L-R);const yy=T+(G.length-1-i+.5)*ch;if(be>=300&&be<=510){st?x.lineTo(xx,yy):x.moveTo(xx,yy);st=true}});x.stroke();
  // 360
  const x360=L+(360-300+5)/210*(W-L-R);x.setLineDash([5,5]);x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=1.5;x.beginPath();x.moveTo(x360,T);x.lineTo(x360,H-B);x.stroke();x.setLineDash([]);
  x.fillStyle='#a9b8d3';x.font='12px Fira Sans';x.textAlign='center';
  NB.forEach((n,j)=>{if(n%(W<520?100:50)===0)x.fillText(n,L+(j+.5)*cw,H-B+16)});x.fillText('Netback US$/t',L+(W-L-R)/2,H-4);
  x.textAlign='right';G.forEach((g,i)=>{if(g%1===0)x.fillText(g.toFixed(0),L-6,T+(G.length-1-i+.5)*ch+4)});
  x.save();x.translate(12,T+(H-T-B)/2);x.rotate(-Math.PI/2);x.textAlign='center';x.fillText('Gas US$/MMBtu',0,0);x.restore();
  // titik pengguna
  const ux=L+(S.nb-300+5)/210*(W-L-R),uy=T+(10-S.gas)/4.25*(H-T-B)+ch/2;
  x.beginPath();x.arc(ux,uy,9,0,7);x.fillStyle='#f5b700';x.fill();x.lineWidth=3;x.strokeStyle='#071a3a';x.stroke();
 }
 function drawCF(cf){
  const s=$('#cfSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;let c=0;const cum=cf.map(v=>c+=v);
  const mn=Math.min(...cum,-1200),mx=Math.max(...cum,400),L=44,B=22,T=10,R=8;
  const X=i=>L+i/(cum.length-1)*(W-L-R),Y=v=>T+(mx-v)/(mx-mn)*(H-T-B);
  const ticks=[-1000,-500,0,500,1000].filter(v=>v>=mn&&v<=mx);
  s.innerHTML=ticks.map(v=>`<line x1="${L}" x2="${W-R}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v?'rgba(255,255,255,.08)':'rgba(255,255,255,.5)'}"/><text x="${L-6}" y="${Y(v)+4}" fill="#a9b8d3" font-size="11" text-anchor="end">${fmt(v)}</text>`).join('')+
  `<path d="${cum.map((v,i)=>(i?'L':'M')+X(i)+' '+Y(v)).join('')}" fill="none" stroke="${cum.at(-1)>=0?'#7fe08b':'#ff8a8d'}" stroke-width="3"/>`+
  [0,10,20,cum.length-1].map(i=>`<text x="${X(i)}" y="${H-6}" fill="#a9b8d3" font-size="11" text-anchor="middle">t${i}</text>`).join('')+
  `<text x="${X(cum.length-1)-4}" y="${Y(cum.at(-1))-8}" fill="#fff" font-size="12" text-anchor="end" font-weight="600">${fmt(cum.at(-1))}</text>`;
 }
 function drawTor(P,base){
  const D=[['Gas 6,5 ↔ 9',{gas:6.5},{gas:9}],['Netback 480 ↔ 360',{nb:480},{nb:360}],['CAPEX 1.050 ↔ 1.100',{capex:1050},{capex:1100}],['COD 0 ↔ 2 th',{delay:0},{delay:2}],['KEK ya ↔ tidak',{kek:true},{kek:false}]];
  const rows=D.map(([n,a,b])=>[n,model({...P,...a}).npv-base,model({...P,...b}).npv-base]).sort((u,v)=>Math.abs(v[2]-v[1])-Math.abs(u[2]-u[1]));
  const mx=Math.max(...rows.flatMap(r=>[Math.abs(r[1]),Math.abs(r[2])]),1);
  const pos=v=>50+v/mx*48;
  $('#tor').innerHTML=rows.map(([n,a,b])=>{const seg=(v,c)=>{const l=Math.min(50,pos(v)),w=Math.abs(pos(v)-50);return `<i style="left:${l}%;width:${w}%;background:${c}"></i>`};
   return `<div class="r"><span>${n}</span><div class="t">${seg(a,'#3daa4a')}${seg(b,'#e5484d')}<i style="left:50%;width:1px;background:#fff"></i></div></div>`}).join('')+
   `<div class="src" style="display:flex;justify-content:space-between"><span><b style="color:#e5484d">■</b> sisi buruk</span><span><b style="color:#3daa4a">■</b> sisi baik</span></div>`;
 }
 function drawMC(all){
  const sc=all?DATA.multikriteria.skor_bila_5_syarat:DATA.multikriteria.skor_kini,best=Math.max(...sc);
  $('#mcBars').innerHTML=DATA.multikriteria.alternatif.map((a,i)=>`<div class="hbar"><span>${a}</span><i style="width:${sc[i]/5*60}%;background:${sc[i]===best?'#f5b700':'#2ba3e0'};transition:width .6s"></i><b>${fmt(sc[i],2)}</b></div>`).join('');
  $('#mcNote').textContent=all?'Bila kelima syarat FID terpenuhi, A1 PIM naik ke 3,70 dan menjadi pilihan terbaik.':'Kondisi Des 2026: menunda (A4, 3,30) masih skor tertinggi. Centang kelima syarat untuk melihat perubahan.';
 }

 /* ---------- PENGUNGKIT FID ---------- */
 const LV=[
  {n:'Harga jual (netback)',d:'US$400 → US$450/t',on:p=>p.nb>=450,set:v=>S.nb=v?450:400,eff:{nb:450},who:'Negosiasi offtake take-or-pay, pilihan pasar',fid:2},
  {n:'Harga gas sampai pabrik',d:'US$7,0 → US$6,5/MMBtu (setara HGBT)',on:p=>p.gas<=6.5,set:v=>S.gas=v?6.5:7,eff:{gas:6.5},who:'Negosiasi PJBG dan HGBT untuk metanol',fid:1},
  {n:'Fasilitas PPh KEK',d:'PPh 0% selama 20 th operasi, 50% dua th berikutnya',on:p=>p.kek,set:v=>S.kek=v,eff:{kek:true},who:'Persil di dalam delineasi KEK Arun',fid:4},
  {n:'Jadwal COD',d:'Mundur 1 tahun (risiko)',on:p=>p.delay>=1,set:v=>S.delay=v?1:0,eff:{delay:1},who:'Manajemen proyek, sinkron dengan gas pertama',neg:1},
  {n:'CAPEX (fasilitas bersama PIM)',d:'US$1.100 → US$1.050 juta',on:p=>p.capex<=1050,set:v=>S.capex=v?1050:1100,eff:{capex:1050},who:'Desain, kontrak EPCC LSTK, sinergi tapak',fid:3}];
 const B0=model(),BI=irr(B0.cf),BE=impas({});
 const own=LV.map(l=>{const m=model(l.eff);return{dn:m.npv-B0.npv,ir:irr(m.cf),be:impas(l.eff)}});
 $('#lvTab tbody').innerHTML=LV.map((l,i)=>`<tr><td>${i+1}</td><td><button class="btn lvb${l.neg?' neg':''}" data-l="${i}"><span class="sw"></span><span>${l.n}<small>${l.d}</small></span></button></td><td><b style="color:${own[i].dn>=0?'#7fe08b':'#ff8a8d'}">${usd(own[i].dn)}</b><small class="mute" style="display:block">NPV ${usd(B0.npv+own[i].dn)} · IRR ${fmt(BI*100,2)}% → ${fmt(own[i].ir*100,2)}%${i===1?' · tiap US$1/MMBtu ≈ US$30/t':''}${i===2?` · impas turun ±US$${fmt(BE-own[i].be)}/t`:''}</small></td><td>${l.who}${l.fid?`<small class="mute" style="display:block">Terkait syarat FID #${l.fid}</small>`:''}</td></tr>`).join('');
 $('#lvTab').onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const l=LV[+b.dataset.l];l.set(!l.on(S));$('#scenTxt').textContent='';sync()};
 $('#lvAll').onclick=()=>{Object.assign(S,{nb:Math.max(S.nb,450),gas:Math.min(S.gas,6.5),kek:true,capex:1050,delay:0});sync()};
 $('#lvNone').onclick=()=>$('#simReset').click();
 $('#lvCombo').onclick=e=>{const c=e.target.closest('[data-c]');if(!c)return;const k=+c.dataset.c;Object.assign(S,{nb:k&1?450:400,gas:k&2?6.5:7,kek:!!(k&4),capex:k&8?1050:1100,delay:0});sync()};
 function lever(P){
  $$('#lvTab [data-l]').forEach(b=>b.classList.toggle('on',LV[+b.dataset.l].on(P)));
  // air terjun berurutan
  let p={},prev=B0.npv;const steps=[['Kasus dasar',prev,'b']];
  LV.forEach((l,i)=>{if(!l.on(P))return;p={...p,...l.eff};const v=model(p).npv;steps.push([`${i+1}. ${l.n.split(' (')[0]}`,v-prev,'d']);prev=v});
  const fin=model(P).npv;if(Math.abs(fin-prev)>.5)steps.push(['Penyesuaian slider',fin-prev,'d']);steps.push(['Hasil',fin,'e']);
  const s=$('#lvSvg'),W=s.clientWidth,H=s.clientHeight;if(W<80)return;const Lp=W<520?40:52,Bt=W<520?44:30,T=40;
  let run=0;const lv=[0];steps.forEach(st=>{run=st[2]==='d'?run+st[1]:st[1];lv.push(run)});
  const mn=Math.min(...lv,-450)*1.08,mx=Math.max(...lv,120)*1.15,Y=v=>T+(mx-v)/(mx-mn)*(H-T-Bt),bw=(W-Lp-8)/steps.length;
  let o=[-1000,-750,-500,-250,0,250].filter(v=>v>mn&&v<mx).map(v=>`<line x1="${Lp}" x2="${W}" y1="${Y(v)}" y2="${Y(v)}" stroke="${v?'rgba(255,255,255,.07)':'#f5b700'}" ${v?'':'stroke-width="2" stroke-dasharray="6 4"'}/><text x="${Lp-6}" y="${Y(v)+4}" font-size="11" fill="#a9b8d3" text-anchor="end">${fmt(v)}</text>`).join('');
  o+=`<line x1="${W-150}" x2="${W-126}" y1="9" y2="9" stroke="#f5b700" stroke-width="2" stroke-dasharray="6 4"/><text x="${W-120}" y="13" font-size="11.5" fill="#f5b700" font-weight="700">Ambang FID: NPV 0</text>`;
  run=0;steps.forEach((st,i)=>{let a,b,c;if(st[2]!=='d'){a=0;b=st[1];c=st[1]>=0?'#3daa4a':'#2b6cb0';run=st[1]}else{a=run;b=run+st[1];run=b;c=st[1]<0?'#e5484d':'#3daa4a'}
   const x=Lp+i*bw+bw*.14,y=Y(Math.max(a,b)),h=Math.max(2,Math.abs(Y(a)-Y(b))),w=bw*.72;
   o+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}"/><text x="${x+w/2}" y="${y-5}" font-size="11.5" fill="#fff" text-anchor="middle" font-weight="700">${st[2]==='d'?(st[1]<0?'−':'+')+fmt(Math.abs(st[1])):fmt(st[1])}</text>`;
   const lab=st[0],words=W<620?lab.replace(/^\d+\. /,'').split(' ').slice(0,2):[lab];words.forEach((wd,k)=>o+=`<text x="${x+w/2}" y="${H-Bt+16+k*13}" font-size="11" fill="#a9b8d3" text-anchor="middle">${wd}</text>`);
   if(i<steps.length-1&&st[2]!=='e'){o+=`<line x1="${x+w}" x2="${x+bw}" y1="${Y(run)}" y2="${Y(run)}" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 3"/>`}});
  s.innerHTML=o;
  const gap=fin;$('#lvOut').innerHTML=gap>=0?`<b style="color:#7fe08b">Celah FID tertutup:</b> NPV ${usd(fin)}, IRR ${pct(irr(model(P).cf))}. Kombinasi ini masih harus dibuktikan dengan dokumen (PJBG, offtake, penawaran EPC, persetujuan KEK) sebelum FID.`:`<b style="color:#ff8a8d">Masih kurang ${usd(-gap).replace('+','')}</b> untuk mencapai NPV = 0 (IRR ${pct(irr(model(P).cf))} vs ambang 10%). Netback impas pada posisi ini: US$${fmt(impas(P))}/t.`;
  // kombinasi minimum yang menutup celah
  const res=[];for(let k=1;k<16;k++){const q={...P,nb:k&1?450:400,gas:k&2?6.5:7,kek:!!(k&4),capex:k&8?1050:1100};const v=model(q).npv;if(v>=0)res.push([k,v,[1,2,4,8].filter(x=>k&x).length])}
  res.sort((a,b)=>a[2]-b[2]||b[1]-a[1]);const nm=k=>['Netback 450','Gas 6,5','KEK','CAPEX 1.050'].filter((_,i)=>k&(1<<i)).join(' + ');
  $('#lvCombo').innerHTML=`<b style="font-size:14px">Kombinasi yang membuat NPV ≥ 0${P.delay||P.stabil<900?' (dengan COD/produksi saat ini)':''}:</b><br>`+(res.length?res.map(r=>`<button class="chip" data-c="${r[0]}">${nm(r[0])} <b>${usd(r[1])}</b></button>`).join(''):'<span class="mute">Tidak ada kombinasi empat pengungkit yang cukup pada posisi ini.</span>')+`<div class="src" style="margin-top:6px">Tanpa netback ≥US$450/t, tidak ada kombinasi pengungkit lain yang cukup: harga jual adalah pengungkit terbesar.</div>`;
 }
 new ResizeObserver(()=>{if($('#v-simulator').classList.contains('act'))lever({gas:S.gas,nb:S.nb,capex:S.capex,kek:S.kek,delay:S.delay,stabil:S.stabil})}).observe($('#lvFig'));
 const ro=new ResizeObserver(()=>{if($('#v-simulator').classList.contains('act'))render()});ro.observe($('#hmFig'));ro.observe($('#cfFig'));
 onShow.simulator=()=>requestAnimationFrame(sync);
})();
