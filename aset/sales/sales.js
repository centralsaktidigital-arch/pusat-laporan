/* Pop-up Detail Kinerja Sales (desain Benz lewat ChatGPT, 23 Des 2026). Dipakai lewat openSalesPopup(data).
   data: {name, role, branch, note, year, now:[12], prev:[12]|null, gcNow, gcPrev, cash, credit, sampai:'23 Des'|null, setara:n bulan penuh yang dibandingkan} */
(()=>{
 const wadah=document.createElement('div');wadah.innerHTML=`<dialog id="cs-sales-dialog" aria-labelledby="cs-sales-name"><div class="cs-content"><div class="cs-top"><span class="cs-eyebrow">Detail Kinerja Sales</span><button type="button" class="cs-x" aria-label="Tutup detail sales">×</button></div><p class="cs-load" id="cs-load" role="status">Memuat data…</p><div class="cs-body"><div class="cs-identity"><div class="cs-identity-row"><div class="cs-avatar" aria-hidden="true" id="cs-avatar"></div><div class="cs-identity-main"><h1 id="cs-sales-name"></h1><p id="cs-sales-meta"></p><span class="cs-new-badge" id="cs-new" hidden></span></div></div><p class="cs-note" id="cs-note"><strong>Catatan:</strong> <span id="cs-note-value"></span></p></div><section class="cs-section"><h2 class="cs-section-title">Total unit terjual</h2><div class="cs-compare"><div class="cs-total cs-total--current"><div class="cs-total-year"><i class="cs-dot"></i><span data-th="0"></span></div><div class="cs-metric"><b id="cs-total-current"></b><span>unit</span></div><div class="cs-gc" id="cs-now-sub"></div></div><div class="cs-total cs-total--previous"><div class="cs-total-year"><i class="cs-dot cs-blue"></i><span data-th="1"></span></div><div class="cs-metric"><b id="cs-total-previous"></b><span id="cs-prev-unit">unit</span></div><div class="cs-gc" id="cs-prev-sub"></div></div></div><div class="cs-growth" id="cs-growth"></div></section><section class="cs-section"><div class="cs-chart-heading"><h2 class="cs-section-title">Penjualan bulanan</h2><div class="cs-legend"><span><i class="cs-dot"></i><span data-th="0"></span></span><span><i class="cs-dot cs-blue"></i><span data-th="1"></span></span></div></div><div class="cs-chart" aria-label="Grafik penjualan Januari hingga Desember"><div class="cs-y-axis" id="cs-axis"></div><div class="cs-chart-plot" id="cs-chart"></div></div><div class="cs-chart-detail" id="cs-month-tip" aria-live="polite">Ketuk bulan untuk melihat jumlah unit.</div></section><section class="cs-section"><h2 class="cs-section-title">Komposisi <span data-th="0"></span></h2><div class="cs-composition"><div class="cs-pay"><div class="cs-pay-label"><span>Cash</span><b id="cs-cash-pct"></b></div><b class="cs-pay-number" id="cs-cash"></b><span class="cs-pay-unit">unit</span></div><div class="cs-pay"><div class="cs-pay-label"><span>Kredit</span><b id="cs-credit-pct"></b></div><b class="cs-pay-number" id="cs-credit"></b><span class="cs-pay-unit">unit</span></div></div><div class="cs-split" role="img" id="cs-split"><span class="cs-split-cash"></span><span class="cs-split-credit"></span></div></section></div><button type="button" class="cs-close">TUTUP</button></div></dialog>`;
 const dialog=wadah.firstElementChild;document.body.append(dialog);
 const $=id=>document.getElementById(id),months=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
 const fmt=new Intl.NumberFormat('id-ID',{maximumFractionDigits:1}),total=v=>v?v.reduce((a,n)=>a+(n??0),0):null;
 const add=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
 const kepala=d=>{$('cs-sales-name').textContent=d.name;$('cs-sales-meta').textContent=[d.role,d.branch].filter(Boolean).join(' · ')};
 function isi(d){
  const y=d.year,a=total(d.now),b=total(d.prev),baru=b===null;kepala(d);
  dialog.querySelectorAll('[data-th]').forEach(x=>x.textContent=y-(+x.dataset.th));
  $('cs-avatar').textContent=d.name.split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();
  $('cs-new').hidden=!baru;$('cs-new').textContent='Baru '+y;$('cs-note').hidden=!d.note;$('cs-note-value').textContent=d.note||'';
  $('cs-total-current').textContent=fmt.format(a);$('cs-now-sub').textContent=[d.sampai?'sampai '+d.sampai:'',d.gcNow?'termasuk GC':''].filter(Boolean).join(', ');
  $('cs-total-previous').textContent=baru?'—':fmt.format(b);$('cs-prev-unit').hidden=baru;$('cs-prev-sub').textContent=baru?'Belum ada data':d.sampai?'setahun penuh'+(d.gcPrev?', termasuk GC':''):d.gcPrev?'termasuk GC':'';
  // Bulan berjalan belum penuh, jadi naik/turun dihitung dari bulan yang sudah penuh saja di kedua tahun.
  const n=d.setara,p=v=>total(v.slice(0,n)),g=$('cs-growth');g.replaceChildren();g.className='cs-growth cs-none';
  if(baru)g.textContent='Perbandingan belum tersedia';else if(!n||!p(d.prev))g.textContent='Persentase belum bisa dihitung';
  else{const x=p(d.now),z=p(d.prev),pct=(x-z)/z*100;g.className='cs-growth '+(pct<0?'cs-down':pct===0?'cs-flat':'');const s=add('span',null,pct>0?'↗ Naik vs '+(y-1):pct<0?'↘ Turun vs '+(y-1):'Sama dengan '+(y-1));if(n<12)s.append(add('small',null,(n>1?'Jan–':'')+months[n-1]+': '+fmt.format(x)+' vs '+fmt.format(z)+' unit'));g.append(s,add('b',null,(pct>0?'+':pct<0?'−':'')+fmt.format(Math.abs(pct))+'%'))}
  const max=Math.max(4,...d.now.map(v=>v??0),...(d.prev||[]).map(v=>v??0)),step=Math.ceil(max/4),cap=step*4;
  $('cs-axis').replaceChildren(...Array.from({length:5},(_,i)=>add('span',null,String(cap-i*step))));
  const chart=$('cs-chart'),lines=add('div','cs-lines');lines.setAttribute('aria-hidden','true');for(let i=0;i<5;i++)lines.append(add('i'));chart.replaceChildren(lines);
  $('cs-month-tip').textContent=baru?(y-1)+' belum ada data · Ketuk bulan untuk detail.':'Ketuk bulan untuk melihat jumlah unit.';
  months.forEach((m,i)=>{const c=d.now[i],q=d.prev?d.prev[i]:null,btn=add('button','cs-month'),bars=add('div','cs-bars');btn.type='button';
   for(const[v,w]of[[c,''],[q,'cs-blue']]){const bar=add('i','cs-bar '+w+(v==null?' cs-empty':''));bar.style.height=(v??0)/cap*100+'%';bars.append(bar)}
   btn.append(bars,add('span','cs-month-label',m));const label=m+' · '+y+': '+(c==null?'—':c+' unit')+' · '+(y-1)+': '+(q==null?'—':q+' unit');btn.setAttribute('aria-label',label);
   btn.addEventListener('click',()=>{$('cs-month-tip').textContent=label;chart.querySelectorAll('.cs-month').forEach(x=>x.classList.toggle('cs-on',x===btn))});chart.append(btn)});
  const t=d.cash+d.credit,cp=t?Math.round(d.cash/t*100):0,kp=t?100-cp:0;
  $('cs-cash').textContent=fmt.format(d.cash);$('cs-credit').textContent=fmt.format(d.credit);$('cs-cash-pct').textContent=cp+'%';$('cs-credit-pct').textContent=kp+'%';
  dialog.querySelector('.cs-split-cash').style.width=cp+'%';dialog.querySelector('.cs-split-credit').style.width=kp+'%';$('cs-split').setAttribute('aria-label','Cash '+cp+' persen, kredit '+kp+' persen');
 }
 // ambil: fungsi yang mengembalikan data. Pop-up langsung terbuka, isinya menyusul.
 let urut=0;
 window.openSalesPopup=async ambil=>{const n=++urut;dialog.dataset.st='muat';$('cs-load').textContent='Memuat data…';if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
  try{const d=typeof ambil==='function'?await ambil():ambil;if(n!==urut)return;isi(d);dialog.dataset.st='isi'}catch(e){if(n===urut)$('cs-load').textContent='Data belum bisa dibuka. '+(e&&e.message||'Coba lagi.')}};
 dialog.querySelectorAll('.cs-x,.cs-close').forEach(b=>b.addEventListener('click',()=>dialog.close()));
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()});
 dialog.addEventListener('close',()=>{urut++});
})();
