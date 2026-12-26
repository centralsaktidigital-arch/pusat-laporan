/* Portal Marketing dengan penjualan asli dari Pusat Laporan. Hanya dibaca, tidak menyimpan apa pun.
   Hak akses dijaga di database: hanya akun Owner. Aturan poin masih rencana (Benz 26 Des). */
(()=>{
'use strict';
const URL_='https://uoyzpnxaomrvhorykvsb.supabase.co',KEY='sb_publishable_ppDoXLzjpZ_rMXkCgrGd1g_AXq5m5nR';
const $=(s,e=document)=>e.querySelector(s),app=$('#app'),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),num=n=>Number(n||0).toLocaleString('id-ID'),rp=n=>'Rp'+num(n);
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const S=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const I={kartu:S('<path d="M3 6h18v12H3zM3 10h18"/>'),orang:S('<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c0-5 3-6.800 7.500-6.800s7.500 1.800 7.500 6.800"/>'),toko:S('<path d="M4 10v10h16V10M3 10l2-6h14l2 6zM9 20v-6h6v6"/>'),kanan:S('<path d="M9 5l7 7-7 7"/>'),pin:S('<path d="M12 21.500c5-5.500 7-8.700 7-12a7 7 0 0 0-14 0c0 3.300 2 6.500 7 12z"/><circle cx="12" cy="9.500" r="2.500"/>')};
const LOGO='<div class="lg"><svg viewBox="0 0 42 18" fill="#17181A" aria-hidden="true"><path d="M10.500 0H20L9.500 18H0zM21.500 0H31L20.500 18H11zM32.500 0H42L31.500 18H22z"/></svg>CENTRAL SAKTI</div>';
const POIN={SL:{kredit:15,cash:10},SC:{kredit:5,cash:3}},JB={SL:'Marketing',TL:'Team leader',SC:'Sales counter'},TARGET=7,BONUS=[[100,1e6],[110,2e6]];
const HADIAH=[[25,'Voucher Rp25.000'],[40,'Topi'],[50,'Voucher Rp50.000'],[60,'Tumbler'],[75,'Kaos'],[80,'Oli MPX2'],[100,'Voucher Rp100.000'],[150,'Jas hujan'],[200,'Powerbank'],[250,'Helm'],[350,'Jaket'],[500,'Smartwatch'],[1500,'HP Android']];
/* tanggal WIB */
const wib=new Date(Date.now()+7*36e5),iso=d=>d.toISOString().slice(0,10),bln=(g=0)=>iso(new Date(Date.UTC(wib.getUTCFullYear(),wib.getUTCMonth()+g,1))),nmB=b=>BL[+b.slice(5,7)-1],tg=t=>+t.slice(8)+' '+nmB(t).slice(0,3);
const rapi=s=>String(s||'').toLowerCase().replace(/(^|[\s.(])([a-z])/g,(m,a,b)=>a+b.toUpperCase()),ini=n=>{const k=String(n).replace(/[^A-Za-z ]/g,'').trim().split(/\s+/);return((k[0]||'?')[0]+(k[1]?k[1][0]:(k[0]||'')[1]||'')).toUpperCase()};
const tipe=t=>rapi(String(t||'').replace(/ (SPION PLUS|SPION HOOK PLUS|STEP FLOOR AND HOOK PLUS|STEP FLOOR KC PLUS|HOOK PLUS|HELM PLUS)$/i,'').replace(/^ALL NEW /i,'')).replace(/\b(Cbs|Abs|Iss|Adv|Pcx|Crf|Cb)\b/g,x=>x.toUpperCase()).replace(/\bBeat\b/,'BeAT');
const kn=(c,n)=>c+'|'+String(n||'').trim().toUpperCase(),jml=(L,f=()=>1)=>L.reduce((a,x)=>a+(f(x)?x.qty||0:0),0),retail=x=>!x.gc,kredit=x=>x.bayar==='kredit';
let sb,D=null,tab='pic',bulan=bln(),buka=null,balik=[];
async function semua(q){let o=[];for(let i=0;;i+=1000){const{data,error}=await q().range(i,i+999);if(error)throw new Error(error.message);o=o.concat(data);if(data.length<1000)return o}}
async function muat(){
 const[J,R,M,T,C,U]=await Promise.all([
  semua(()=>sb.from('lap_sales').select('id,tanggal,cabang,tipe,bayar,finco,salesman,gc,qty').gte('tanggal',bln(-1)).order('id')),
  semua(()=>sb.from('lap_sales_bulan').select('id,bulan,cabang,bayar,salesman,gc,qty').gte('bulan',bln(-5)).lt('bulan',bln()).order('id')),
  semua(()=>sb.from('lap_sdm').select('id,cabang,nama_sales,nama,jabatan,aktif').order('id')),
  semua(()=>sb.from('lap_target').select('bulan,cabang,target_retail').gte('bulan',bln(-1)).order('cabang')),
  semua(()=>sb.from('lap_cabang').select('id,nama,urut').order('urut')),
  semua(()=>sb.from('lap_users').select('nama,peran,cabang').in('peran',['pic','kapos']).eq('aktif',true).order('nama'))]);
 const cab=Object.fromEntries(C.map(c=>[c.id,c.nama.replace(/^Pos (Servis )?/,'')])),sdm={};
 M.forEach(m=>{const k=kn(m.cabang,m.nama_sales),y=sdm[k];if(!y||(m.aktif&&!y.aktif))sdm[k]=m});
 D={J,R,sdm,T,cab,U,akhir:J.reduce((a,x)=>x.tanggal>a?x.tanggal:a,'')}}
/* daftar orang di bulan terpilih; penjual selain marketing dan counter (PIC, Owner, kantor) dipisah */
function orang(){const P={},pakai=(k,c,n)=>{const m=D.sdm[k]||{},j=m.jabatan;return P[k]??={k,cab:c,n:rapi(m.nama&&m.nama.length>=String(n).length?m.nama:n),raw:String(n).trim().toUpperCase(),j:JB[j]?j:/^K[CP]$/.test(j)?'PIC':'LAIN',aktif:!!m.aktif,L:[]}};
 Object.entries(D.sdm).forEach(([k,m])=>{if(m.aktif&&JB[m.jabatan])pakai(k,m.cabang,m.nama_sales)});
 D.J.forEach(x=>{if(x.tanggal.slice(0,7)===bulan.slice(0,7)&&x.salesman)pakai(kn(x.cabang,x.salesman),x.cabang,x.salesman).L.push(x)});
 return Object.values(P).map(p=>{const t=POIN[p.j==='SC'?'SC':'SL'],po=x=>x.gc||!JB[p.j]?0:t[kredit(x)?'kredit':'cash']*(x.qty||0);return{...p,po,u:jml(p.L),kr:jml(p.L,kredit),ca:jml(p.L,x=>!kredit(x)),gc:jml(p.L,x=>x.gc),p:p.L.reduce((a,x)=>a+po(x),0)}})}
const pics=()=>D.U.map(u=>{const c=(u.cabang||[]).filter(x=>D.cab[x]),L=D.J.filter(x=>x.tanggal.slice(0,7)===bulan.slice(0,7)&&retail(x)&&c.includes(x.cabang)),t=D.T.filter(x=>x.bulan===bulan&&c.includes(x.cabang)).reduce((a,x)=>a+(x.target_retail||0),0),n=jml(L);return{n:u.nama.replace(/\s*\(.*\)/,''),r:u.peran==='kapos'?'Kapos':'PIC',c,cb:c.filter(x=>D.T.some(y=>y.bulan===bulan&&y.cabang===x&&y.target_retail)).map(x=>D.cab[x]).join(', '),u:n,t,pr:t?Math.floor(n/t*100):0,kr:jml(L,kredit),ca:jml(L,x=>!kredit(x))}}).sort((a,b)=>b.pr-a.pr);
/* ---------- tampilan ---------- */
const kp=()=>`<header class="kp"><div class="w"><div class="in">${LOGO}<span class="dsk" aria-label="Owner">OW</span></div><div class="gr"></div></div></header>`;
const jd=(a,b,x)=>`<div class="jd"><h1>${a} <b>${b}</b></h1>${x?`<p class="n">${x}</p>`:''}</div>`,jk=(a,b,x)=>`<div class="jd bk"><button class="ib" data-a="kembali" aria-label="Kembali"><span class="blk">${I.kanan}</span></button><h1 tabindex="-1">${a} <b>${b}</b></h1></div>${x?`<p class="n tmp">${x}</p>`:''}`;
const pilB=t=>`<div class="pt"><b>${t}</b><select id="bl" aria-label="Pilih bulan">${[0,-1].map(g=>`<option value="${bln(g)}"${bln(g)===bulan?' selected':''}>${nmB(bln(g))}</option>`).join('')}</select></div>`;
const pan=(a,b,c,k='')=>`<section class="pan${c?'':' sj'}"><div class="kar">${a}${b}</div>${c?`<div class="lem ${k}">${c}</div>`:''}</section>`;
const sampai=()=>D.akhir&&bulan===bln()?`Data sampai ${tg(D.akhir)}`:`Data ${nmB(bulan)} lengkap`;
const barisO=(x,i)=>`<li><button class="brs" data-a="orang" data-k="${esc(x.k)}">${i?`<span class="a no2">${i}</span>`:`<span class="dsk" aria-hidden="true">${esc(ini(x.n))}</span>`}<span class="g"><b>${esc(x.n)}</b><small>${esc(D.cab[x.cab]||x.cab)}, ${i?num(x.u)+' unit':num(x.p)+' poin'}</small></span><span class="a pn2${x.u?' ht':''}">${num(i?x.p:x.u)}</span>${I.kanan}</button></li>`;
function picV(){const L=pics(),n=jml(D.J.filter(x=>x.tanggal.slice(0,7)===bulan.slice(0,7)&&retail(x))),A=D.J.filter(x=>x.tanggal.slice(0,7)===bulan.slice(0,7)&&retail(x)),t=D.T.filter(x=>x.bulan===bulan).reduce((a,x)=>a+(x.target_retail||0),0);
 return jd('Halo,','Owner',`${sampai()}, tanpa GC`)+pan(pilB('Semua cabang'),`<div class="sd pc"><div><small>Pencapaian</small><span class="a">${t?Math.floor(n/t*100):0}%</span></div><div class="ka"><small>Terjual dari target</small><b class="bn">${num(n)} dari ${num(t)}</b></div></div>`,`<div class="q"><span class="a">${num(n)}</span>Unit</div><div class="q"><span class="a">${num(jml(A,kredit))}</span>Kredit</div><div class="q"><span class="a">${num(jml(A,x=>!kredit(x)))}</span>Cash</div>`,'pcl')
 +`<section class="sk"><div class="sh"><h2>PIC dan Kapos</h2></div><ul class="d rp">${L.map(x=>`<li><button class="brs" data-a="pic" data-k="${esc(x.n)}"><span class="dsk" aria-hidden="true">${esc(ini(x.n))}</span><span class="g"><b>${esc(x.n)}</b><small>${esc(x.cb)}<br>${num(x.u)} dari ${num(x.t)} unit</small></span><span class="a pn2${x.pr>=100?' ht':''}">${x.pr}%</span>${I.kanan}</button></li>`).join('')}</ul></section><p class="n ket">Tekan nama untuk melihat yang dilihat PIC atau Kapos.</p>`}
function picD(n){const x=pics().find(y=>y.n===n);if(!x)return'';const O=orang().filter(o=>x.c.includes(o.cab)),T=O.filter(o=>JB[o.j]).sort((a,b)=>b.u-a.u||(a.n>b.n?1:-1)),X=O.filter(o=>!JB[o.j]&&o.u),bagi=(j,l)=>{const L=T.filter(o=>j.includes(o.j));return L.length?`<section class="sk"><div class="sh"><h2>${l}</h2><span class="n">${num(L.filter(o=>o.u).length)} dari ${num(L.length)} jualan</span></div><ul class="d rp">${L.map(o=>barisO(o)).join('')}</ul></section>`:''};
 return jk(x.r,esc(x.n.split(' ')[0]),I.pin+esc(x.cb))+pan(pilB('Pencapaian'),`<div class="sd pc"><div><small>${sampai()}</small><span class="a">${x.pr}%</span></div><div class="ka"><small>Terjual dari target</small><b class="bn">${num(x.u)} dari ${num(x.t)}</b></div></div>`,`<div class="q"><span class="a">${num(x.u)}</span>Unit</div><div class="q"><span class="a">${num(x.kr)}</span>Kredit</div><div class="q"><span class="a">${num(x.ca)}</span>Cash</div>`,'pcl')
 +`<section class="sk"><div class="sh"><h2>Bonus target</h2><span class="n">Masih rencana</span></div><ul class="d rp">${BONUS.map(([p,b])=>{const u=Math.ceil(x.t*p/100-1e-9);return`<li><div class="g"><b>Target ${p}%</b><small>${num(u)} unit, ${x.u>=u?'tercapai':'kurang '+num(u-x.u)}</small></div><b class="bn">${rp(b)}</b></li>`}).join('')}</ul></section>`+bagi(['SL','TL'],'Marketing')+bagi(['SC'],'Sales counter')
 +(X.length?`<section class="sk"><div class="sh"><h2>Penjual lain</h2></div><ul class="d rp">${X.map(o=>`<li><span class="dsk" aria-hidden="true">${esc(ini(o.n))}</span><div class="g"><b>${esc(o.n)}</b><small>${o.raw==='BENNY'?'Owner':o.j==='PIC'?x.r:'Kantor'}${o.gc?`, GC ${num(o.gc)} unit`:''}</small></div><span class="a pn2 ht">${num(o.u)}</span></li>`).join('')}</ul></section>`:'')+'<p class="n ket">Angka merah berarti belum ada unit bulan ini. Penjual lain tidak mendapat poin.</p>'}
function lombaV(sc){const L=orang().filter(o=>sc?o.j==='SC':o.j==='SL'||o.j==='TL').sort((a,b)=>b.p-a.p||b.u-a.u||(a.n>b.n?1:-1)),ada=L.filter(o=>o.u),no=o=>1+ada.filter(y=>y.p>o.p).length;
 return jd('Peringkat',sc?'counter':'marketing',sampai())+pan(pilB(sc?'Sales counter':'Marketing lapangan'),ada.length?`<div class="sd pc"><div><small>Poin tertinggi</small><span class="a">${num(ada[0].p)}</span></div><div class="ka"><small>${esc(D.cab[ada[0].cab]||'')}</small><b class="bn">${esc(ada[0].n.split(' ').slice(0,2).join(' '))}</b></div></div>`:'',`<div class="q"><span class="a">${num(L.length)}</span>Orang</div><div class="q"><span class="a">${num(ada.length)}</span>Jualan</div><div class="q"><span class="a">${num(L.reduce((a,o)=>a+o.u,0))}</span>Unit</div>`,'pcl')
 +`<section class="sk"><div class="sh"><h2>Poin dari jualan</h2></div>${ada.length?`<ul class="d rp">${ada.map(o=>barisO(o,no(o))).join('')}</ul>`:'<p class="kos">Belum ada penjualan bulan ini.</p>'}</section>${L.length>ada.length?`<p class="n ket">${num(L.length-ada.length)} orang belum ada unit bulan ini. Namanya ada di halaman PIC masing-masing.</p>`:''}`}
function orangD(k){const x=orang().find(o=>o.k===k);if(!x)return'<p class="kos">Tidak ada penjualan di bulan ini.</p>';const sc=x.j==='SC',kr=Math.max(0,TARGET-x.u),h=HADIAH.find(y=>y[0]>x.p),B=[-5,-4,-3,-2,-1,0].map(g=>{const b=bln(g);return[b,g?D.R.filter(r=>r.bulan===b&&kn(r.cabang,r.salesman)===k).reduce((a,r)=>a+(r.qty||0),0):jml(D.J.filter(r=>r.tanggal>=b&&kn(r.cabang,r.salesman)===k))]}),mx=Math.max(1,...B.map(y=>y[1])),W=340,H=190,yy=v=>H-27-v/mx*(H-52),J=x.L.slice().sort((a,b)=>a.tanggal<b.tanggal?1:-1);
 return jk('Halo,',esc(x.n.split(' ')[0]),`${I.pin}${esc(D.cab[x.cab]||x.cab)}, ${JB[x.j]}`)+pan(pilB('Penjualan'),`<div class="bs"><span class="a${x.u>9?' dua':''}">${num(x.u)}</span><span class="k"><span>unit terjual</span>${sc?'':`<div class="rs" aria-hidden="true">${Array.from({length:TARGET},(_,i)=>`<i class="${i<x.u?'on':''}"></i>`).join('')}</div><small>${kr?`${kr} lagi ke target ${TARGET}`:'Target tercapai'}</small>`}</span></div>`,`<div class="q"><span class="a">${num(x.kr)}</span>Kredit</div><div class="q"><span class="a">${num(x.ca)}</span>Cash</div><div class="q"><span class="a r">${num(x.p)}</span>Poin</div>`)
 +(h?`<section class="sk"><div class="sh"><h2>${num(h[0]-x.p)} poin lagi</h2><span class="n">${esc(h[1])}</span></div><div class="bt" aria-hidden="true"><i style="width:${Math.min(100,x.p/h[0]*100)}%"></i></div></section>`:'')
 +`<section class="sk"><div class="sh"><h2>6 bulan terakhir</h2></div><div class="gf"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${B.map(y=>nmB(y[0])+' '+y[1]+' unit').join(', ')}"><path d="M0 ${H-26}H${W}" stroke="#5B5956"/>${B.map(([b,v],i)=>{const cx=i*(W/6)+W/12,y=yy(v),l=H-27-y<32;return`<rect x="${cx-17}" y="${y}" width="34" height="${H-27-y}" rx="3" fill="${b===bulan?'#C0000F':'#2A2B2D'}"/><text class="v${l?' l':''}" x="${cx}" y="${l?y-6:y+25}" text-anchor="middle">${num(v)}</text><text x="${cx}" y="${H-6}" text-anchor="middle">${nmB(b).slice(0,3)}</text>`}).join('')}</svg></div></section>`
 +`<section class="sk"><div class="sh"><h2>${num(x.u)} unit di ${nmB(bulan)}</h2></div>${J.length?`<table class="tb"><thead><tr><th scope="col">Tanggal</th><th scope="col">Motor</th><th scope="col">Bayar</th><th scope="col">Poin</th></tr></thead><tbody>${J.map(y=>`<tr><td>${tg(y.tanggal)}</td><td><b>${esc(tipe(y.tipe))}</b>${y.qty>1?` ${num(y.qty)} unit`:''}</td><td>${kredit(y)?'Kredit '+esc(y.finco||''):'Cash'}${y.gc?' (GC)':''}</td><td>${num(x.po(y))}</td></tr>`).join('')}</tbody></table>`:'<p class="kos">Belum ada unit bulan ini.</p>'}</section><p class="n ket">Poin baru dihitung dari jualan. Absen, calon pembeli, dan CDB belum ada datanya. GC tidak mendapat poin.</p>`}
const NAV=[['pic','PIC dan Kapos',I.toko],['mkt','Marketing',I.orang],['sc','Counter',I.kartu]];
function gambar(atas){const m=$('main'),y=m&&!atas?m.scrollTop:0,isi=buka?(buka.j==='pic'?picD(buka.k):orangD(buka.k)):tab==='pic'?picV():lombaV(tab==='sc');
 app.innerHTML=kp()+`<main><div class="w">${isi}</div></main><nav class="nav" aria-label="Menu"><div class="tg">${NAV.map(([k,l,i])=>`<button data-a="tab" data-t="${k}" class="${k===tab?'on':''}"${k===tab?' aria-current="page"':''}>${i}${l}</button>`).join('')}</div></nav>`;$('main').scrollTop=y;const s=$('#bl');if(s)s.onchange=()=>{bulan=s.value;gambar()}}
function pesan(j,t,b=''){app.innerHTML=kp()+`<main><div class="w">${j?`<div class="jd"><h1><b>${j}</b></h1></div>`:''}<p class="muat">${t}</p>${b}</div></main>`}
const maju=b=>{balik.push([buka,$('main').scrollTop]);buka=b;history.pushState({n:balik.length},'');gambar(true)};
const mundur=()=>{if(!balik.length)return;const[b,y]=balik.pop();buka=b;gambar(true);$('main').scrollTop=y};
addEventListener('popstate',mundur);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;switch(b.dataset.a){
 case'tab':tab=b.dataset.t;buka=null;balik=[];gambar(true);break;
 case'pic':maju({j:'pic',k:b.dataset.k});break;case'orang':maju({j:'org',k:b.dataset.k});break;
 case'kembali':history.back();break;case'ulang':location.reload();break}});
(async()=>{
 /* izin sekali pakai dari Portal Owner: dibaca lalu langsung dihapus dari alamat */
 const iz=(/[#&]masuk=([\w-]{20,200})/.exec(location.hash)||[])[1];if(iz)history.replaceState(null,'',location.pathname);
 pesan('','Membuka data…');
 const KE='<a class="t u p" href="../" style="display:grid;place-items:center;text-decoration:none">Buka Pusat Laporan</a>';
 try{
  if(!window.supabase)throw new Error('pustaka');
  sb=window.supabase.createClient(URL_,KEY,{auth:{storageKey:'cs-pusat-laporan-auth',persistSession:true,autoRefreshToken:true}});
  const ses=async()=>(await sb.auth.getSession()).data.session,dir=async()=>!!(await sb.rpc('lap_is_dir')).data;
  let s=await ses(),ok=s&&await dir();
  if(!ok&&iz){let r=await sb.auth.verifyOtp({token_hash:iz,type:'email'});if(r.error)r=await sb.auth.verifyOtp({token_hash:iz,type:'magiclink'});s=await ses();ok=s&&await dir()}
  if(!ok)return pesan('Belum terbuka','Halaman ini hanya untuk Owner. Masuk dulu di Pusat Laporan, lalu buka tautan ini lagi.',KE);
  await muat();gambar(true);
 }catch(e){pesan('Gagal dibuka','Data belum bisa diambil. Cek sinyal, lalu coba lagi.','<button class="t u p" data-a="ulang">Coba lagi</button>')}
})();
})();
