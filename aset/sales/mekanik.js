/* Kartu kerja mekanik (Benz 23 Des 2026). Dipakai lewat openMekanikPopup(data).
   data: {name, branch, rank, lab, plab, now, lcr|null, non|null, tabel:[{k,cls,now,prev|null}], prevMsg, hari, perHari, perHariNon|null, off, days:[{t,u,l|null}], rp:[{k,cls,jasa,part}]|null, per, csm, tipe:[[nama,jumlah]]} */
(()=>{
 const D=document.createElement('dialog');D.id='mk-kartu';D.setAttribute('aria-labelledby','mk-nama');document.body.append(D);
 const E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),F=new Intl.NumberFormat('id-ID',{maximumFractionDigits:1}),f=n=>F.format(n);
 const R=120,P=Math.PI*R,arc='M 30 150 A 120 120 0 0 1 270 150';
 const beda=(a,b)=>{if(b==null)return'—';const d=a-b;return`<span class="${d>0?'up':d<0?'dn':''}">${d>0?'+':d<0?'−':''}${f(Math.abs(d))}</span>`};
 window.openMekanikPopup=d=>{
  const ada=d.lcr!=null,p=ada&&d.now?d.lcr/d.now:0,pc=Math.round(p*100),mx=Math.max(1,...d.days.map(x=>x.u)),tm=Math.max(1,...d.tipe.map(x=>x[1]));
  D.innerHTML=`<header><div><h1 id="mk-nama">${E(d.name)}</h1><p>${E(d.branch)}<br>Peringkat ${E(d.rank)}</p></div><button type="button" class="x" aria-label="Tutup kartu mekanik">×</button></header><div class="is">
  <div class="busur"><svg viewBox="0 0 300 168" role="img" aria-label="${ada?`LCR ${pc} persen, bukan LCR ${100-pc} persen`:`${f(d.now)} motor`}"><path d="${arc}" fill="none" stroke="${ada?'#2CC4B4':'#5A574E'}" stroke-width="26"/>${ada&&p?`<path d="${arc}" fill="none" stroke="#FFB81C" stroke-width="26" stroke-dasharray="${(P*p).toFixed(1)} ${(P*2).toFixed(1)}"/>`:''}</svg><div><b>${f(d.now)}</b><span>motor, ${E(d.lab)}</span></div></div>
  ${ada?`<div class="dua"><div><span>LCR</span><b>${f(d.lcr)}</b><small>${pc}%</small></div><div><span>Bukan LCR</span><b>${f(d.non)}</b><small>${d.now?100-pc:0}%</small></div></div>`:'<p class="ket" style="text-align:center">Pemisahan LCR belum tersedia untuk tanggal ini.</p>'}
  <h2>Dibanding bulan lalu</h2>${d.prevMsg?`<p class="ket">${E(d.prevMsg)}</p>`:`<table><thead><tr><th></th><th>${E(d.plab)}</th><th>${E(d.lab)}</th><th>Selisih</th></tr></thead><tbody>${d.tabel.map(r=>`<tr class="${r.cls}"><td><i></i>${E(r.k)}</td><td>${r.prev==null?'—':f(r.prev)}</td><td><b>${f(r.now)}</b></td><td>${beda(r.now,r.prev)}</td></tr>`).join('')}</tbody></table>`}
  <h2>Kalender kerja</h2><div class="kal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<span>${x}</span>`).join('')}${'<span></span>'.repeat(d.off)}${d.days.map((x,i)=>`<button type="button" data-i="${i}" class="${x.u?'k'+Math.max(1,Math.ceil(x.u/mx*3)):''}" aria-label="${E(x.t)}: ${x.u} motor"><small>${i+1}</small><b>${x.u||'·'}</b></button>`).join('')}</div>
  <p class="ket" id="mk-ket" aria-live="polite">Ada servis di ${f(d.hari)} hari, rata-rata ${f(d.perHari)} motor per hari${d.perHariNon!=null?`, atau ${f(d.perHariNon)} tanpa LCR`:''}.</p>
  ${d.rp?`<h2>Pendapatan servis</h2><table><thead><tr><th></th><th>Jasa</th><th>Part</th></tr></thead><tbody>${d.rp.map(r=>`<tr class="${r.cls}"><td><i></i>${E(r.k)}</td><td>${E(r.jasa)}</td><td>${E(r.part)}</td></tr>`).join('')}</tbody></table><p class="ket">Rata-rata ${E(d.per)} per motor.</p>`:''}
  <h2>Motor yang dipegang</h2><ul class="tp">${d.tipe.map(([a,b])=>`<li><span>${E(a)}</span><b>${f(b)}</b><i style="--w:${(b/tm*100).toFixed(0)}%"></i></li>`).join('')}</ul><p class="ket">Motor CSM ${f(d.csm)} dari ${f(d.now)}.</p></div>`;
  D.querySelector('.x').onclick=()=>D.close();
  D.querySelectorAll('.kal button').forEach(b=>b.onclick=()=>{const x=d.days[+b.dataset.i];D.querySelectorAll('.kal .on').forEach(y=>y.classList.remove('on'));b.classList.add('on');document.getElementById('mk-ket').textContent=x.u?`${x.t}: ${f(x.u)} motor${x.l!=null?`, LCR ${f(x.l)} dan bukan LCR ${f(x.u-x.l)}`:''}.`:`${x.t}: tidak ada servis.`});
  if(!D.open)D.showModal();D.scrollTop=0};
 D.addEventListener('click',e=>{if(e.target!==D)return;const r=D.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)D.close()});
})();
