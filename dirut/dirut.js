/* Halaman Direktur Utama: cash dan kredit, target leasing, stok yang harus dihabiskan.
   Data asli dari Pusat Laporan (dibaca saja). Yang disimpan hanya target leasing (lap_target_leasing).
   Hak akses dijaga di database: hanya akun Owner. */
(()=>{
const URL_='https://uoyzpnxaomrvhorykvsb.supabase.co',KEY='sb_publishable_ppDoXLzjpZ_rMXkCgrGd1g_AXq5m5nR';
const $=(s,e=document)=>e.querySelector(s),app=$('#app'),esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])),num=n=>Number(n||0).toLocaleString('id-ID'),rp=n=>'Rp'+num(n);
const BL=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],CB={YOS:'Yos Sudarso',KRA:'Kratonan',PKL:'Pakel',NSK:'Nusukan',MJ9:'Mojosongo',WNG:'Wonogiri',BTR:'Baturetno',PRT:'Purwantoro',PRC:'Pracimantoro',TRT:'Tirtomoyo'};
const ik=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.600" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`,I={ring:ik('<path d="M3 6.500h18v11H3zM14 6.500v11M6.500 10.500h4M6.500 13.500h2.500"/>'),lea:ik('<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>'),stok:ik('<path d="M12 3l8 4.300v9.400L12 21l-8-4.300V7.300zM4 7.300l8 4.400 8-4.400M12 11.700V21"/>'),kanan:ik('<path d="M9 5l7 7-7 7"/>'),kiri:ik('<path d="M15 5l-7 7 7 7"/>'),cek:ik('<path d="M5 12.500l4.500 4.500L19 7.500"/>'),jam:ik('<circle cx="12" cy="12" r="8.500"/><path d="M12 7.500V12l3 2"/>')};
/* tanggal WIB */
const wib=()=>new Date(Date.now()+7*36e5),iso=d=>d.toISOString().slice(0,10),hari=wib(),bln=(g=0)=>iso(new Date(Date.UTC(hari.getUTCFullYear(),hari.getUTCMonth()+g,1))),nmB=b=>BL[+b.slice(5,7)-1],lalu=n=>iso(new Date(hari.getTime()-n*864e5)),sisa=()=>new Date(Date.UTC(hari.getUTCFullYear(),hari.getUTCMonth()+1,0)).getUTCDate()-hari.getUTCDate();
const tipe=t=>t.replace(/\s+/g,' ').replace(/ (SPION PLUS|SPION HOOK PLUS|STEP FLOOR AND HOOK PLUS|STEP FLOOR KC PLUS|HOOK PLUS|HELM PLUS)$/i,'').toLowerCase().replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/\b(Cbs|Abs|Iss|Dlx|Sk|Adv|Pcx|Crf|Cb)\b/g,x=>x.toUpperCase()).replace(/\bBeat\b/,'BeAT').replace(/\bEvo /,'').replace(/^All New /,'').replace(/\bSporty DLX SK\b/,'Sporty Deluxe');
const W={BLACK:'hitam',WHITE:'putih',RED:'merah',BLUE:'biru',BROWN:'cokelat',GREEN:'hijau',GREY:'abu-abu',GRAY:'abu-abu',SILVER:'perak',YELLOW:'kuning',ORANGE:'oranye'},warna=w=>String(w||'tanpa warna').split(' ').map(x=>W[x.toUpperCase()]||x.toLowerCase()).join(' ');
let sb,D=null,tab='ring',hal=0;
const LOGO='<div class="lg"><svg viewBox="0 0 42 18" fill="#17181A" aria-hidden="true"><path d="M10.500 0H20L9.500 18H0zM21.500 0H31L20.500 18H11zM32.500 0H42L31.500 18H22z"/></svg>CENTRAL SAKTI</div>';
function kabar(t){const r=$('#ro');r.textContent=t;r.classList.add('on');clearTimeout(kabar.t);kabar.t=setTimeout(()=>r.classList.remove('on'),3800)}
function dlg(h){const d=document.createElement('dialog');d.className='sdt fs';d.innerHTML=h;document.body.append(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-x]'))d.close()});d.showModal();return d}
async function semua(q){let o=[];for(let i=0;;i+=1000){const{data,error}=await q().range(i,i+999);if(error)throw new Error(error.message);o=o.concat(data);if(data.length<1000)return o}}
async function muat(){
 const[j,s,t]=await Promise.all([semua(()=>sb.from('lap_sales').select('id,tanggal,tipe,bayar,finco,gc,qty').gte('tanggal',lalu(92)).order('id')),semua(()=>sb.from('lap_stok').select('*').order('tipe').order('cabang')),semua(()=>sb.from('lap_target_leasing').select('bulan,finco,target,insentif').gte('bulan',bln()).order('bulan').order('finco'))]);
 const b0=bln(),R=j.filter(x=>!x.gc),B=R.filter(x=>x.tanggal>=b0),jml=a=>a.reduce((n,x)=>n+(x.qty||0),0);
 const fin=[...new Set(R.filter(x=>x.bayar==='kredit'&&x.finco).map(x=>x.finco).concat(t.map(x=>x.finco)))];
 const lea=(b=b0)=>fin.map(f=>{const T=t.find(x=>x.bulan===b&&x.finco===f)||{};return{f,u:jml(B.filter(x=>x.bayar==='kredit'&&x.finco===f)),gc:jml(j.filter(x=>x.gc&&x.tanggal>=b0&&x.bayar==='kredit'&&x.finco===f)),t:T.target||0,n:T.insentif||0}}).sort((a,b)=>b.u-a.u||(a.f>b.f?1:-1));
 const laku={},st={},l30=lalu(30);R.filter(x=>x.tanggal>=l30).forEach(x=>laku[x.tipe]=(laku[x.tipe]||0)+x.qty);const stT={};
 s.forEach(x=>{stT[x.tipe]=(stT[x.tipe]||0)+x.qty;const k=x.tipe+'|'+x.warna,o=st[k]=st[k]||{tipe:x.tipe,warna:x.warna,q:0,h:0,nh:0,cab:{}};o.q+=x.qty;if(x.tgl_masuk){o.h+=x.qty*Math.max(0,Math.round((Date.parse(iso(hari))-Date.parse(x.tgl_masuk))/864e5));o.nh+=x.qty}o.cab[x.cabang]=(o.cab[x.cabang]||0)+x.qty});
 /* harus dihabiskan: minimal 3 unit kembar, dan umurnya lewat 60 hari atau stok tipenya lebih dari 45 hari penjualan */
 const habis=Object.values(st).map(o=>({...o,umur:o.nh?Math.round(o.h/o.nh):0,laku:laku[o.tipe]||0})).filter(o=>o.q>=3&&(o.umur>60||stT[o.tipe]>1.5*o.laku)).sort((a,b)=>b.q*b.umur-a.q*a.umur);
 D={k:jml(B.filter(x=>x.bayar==='kredit')),c:jml(B.filter(x=>x.bayar!=='kredit')),lea,T:t,habis,upd:s.map(x=>x.diperbarui||'').sort().pop(),akhir:B.map(x=>x.tanggal).sort().pop()}}
const kurang=()=>D.lea().filter(x=>x.t&&x.u<x.t).sort((a,b)=>(b.t-b.u)-(a.t-a.u));
const brL=x=>{const ok=x.t&&x.u>=x.t;return`<li><span class="hdk${ok?' on':''}">${ok?I.cek:I.jam}</span><div class="g"><b>${esc(x.f)}</b><small>${!x.t?`${num(x.u)} unit, target belum diisi`:ok?`${num(x.u)} dari ${num(x.t)} unit, tercapai`:`${num(x.u)} dari ${num(x.t)} unit, kurang ${num(x.t-x.u)}`}</small></div>${x.t?`<span class="a pn2${ok?' ht':''}">${Math.floor(x.u/x.t*100)}%</span>`:''}</li>`},
 brS=x=>`<li><span class="hdk">${I.stok}</span><div class="g"><b>${esc(tipe(x.tipe))}</b><small>${num(x.q)} unit ${esc(warna(x.warna))}, ${num(x.umur)} hari</small></div><button class="lk" data-a="cab" data-i="${D.habis.indexOf(x)}">Lihat ${I.kanan}</button></li>`;
const jd=(a,b,x)=>`<div class="jd"><h1>${a} <b>${b}</b></h1><p class="n">${x}</p></div>`,pan=h=>`<section class="pan sj"><div class="kar">${h}</div></section>`;
const tgl=t=>t?+t.slice(8,10)+' '+nmB(t):'';
function ring(){const n=D.k+D.c,p=n?Math.round(D.k/n*100):0,K=kurang();return jd('Halo,','Bu Lia',`Penjualan ${D.akhir?'sampai '+tgl(D.akhir):nmB(bln())}, tanpa GC`)+pan(`<div class="kcr"><div><span class="a">${p}%</span><small>Kredit, ${num(D.k)} unit</small></div><div><span class="a">${n?100-p:0}%</span><small>Cash, ${num(D.c)} unit</small></div><i style="--p:${p}%"></i></div>`)+`<section class="sk"><div class="sh"><h2>Perlu dikejar</h2><span class="n">Sisa ${sisa()} hari</span></div><ul class="d rp">${K.length?K.slice(0,1).map(brL).join(''):D.lea().some(x=>x.t)?`<li><span class="hdk on">${I.cek}</span><div class="g"><b>Target leasing</b><small>Yang sudah diisi tercapai semua</small></div></li>`:`<li><span class="hdk">${I.jam}</span><div class="g"><b>Target leasing</b><small>${nmB(bln())} belum diisi</small></div><button class="lk" data-a="isi">Isi sekarang</button></li>`}${D.habis.filter((x,i,a)=>a.findIndex(y=>y.tipe===x.tipe)===i).slice(0,2).map(brS).join('')}</ul></section>`}
function lea(){const L=D.lea(),a=L.filter(x=>x.t&&x.u>=x.t).reduce((n,x)=>n+x.n,0),b=kurang().reduce((n,x)=>n+x.n,0);return jd('Target','leasing',`${nmB(bln())}, sisa ${sisa()} hari, tanpa GC`)+pan(`<div class="kcr uang"><div><b>${rp(a)}</b><small>Insentif didapat</small></div><div><b>${rp(b)}</b><small>Masih bisa dikejar</small></div></div>`)+`<section class="sk"><div class="sh"><h2>${L.length} leasing</h2><button class="lk" data-a="isi">Isi target ${I.kanan}</button></div><ul class="d rp">${L.map(brL).join('')||'<li><div class="g"><b>Belum ada penjualan kredit</b></div></li>'}</ul></section>`}
function stok(){const m=Math.max(3,Math.min(8,Math.floor((innerHeight-235)/62))),n=Math.max(1,Math.ceil(D.habis.length/m));hal=Math.min(hal,n-1);return jd('Stok','dihabiskan','Tipe dan warna kembar yang lama tidak laku.')+`<section class="sk"><div class="sh"><h2>${num(D.habis.reduce((a,x)=>a+x.q,0))} unit</h2>${n>1?`<div class="pg"><button data-a="hal" data-i="-1" aria-label="Sebelumnya"${hal?'':' disabled'}>${I.kiri}</button><span>${hal+1} dari ${n}</span><button data-a="hal" data-i="1" aria-label="Berikutnya"${hal<n-1?'':' disabled'}>${I.kanan}</button></div>`:''}</div><ul class="d rp">${D.habis.slice(hal*m,hal*m+m).map(brS).join('')||'<li><div class="g"><b>Tidak ada stok lama</b></div></li>'}</ul></section>`}
const kp=()=>`<header class="kp"><div class="w"><div class="in">${LOGO}<span class="dsk" aria-hidden="true">BL</span></div></div></header>`;
function gambar(){app.innerHTML=kp()+`<main><div class="w">${{ring,lea,stok}[tab]()}</div></main><nav class="nav" aria-label="Menu"><div class="tg">${[['ring','Ringkasan'],['lea','Leasing'],['stok','Stok']].map(([k,l])=>`<button data-a="tab" data-t="${k}" class="${k===tab?'on':''}"${k===tab?' aria-current="page"':''}>${I[k]}${l}</button>`).join('')}</div></nav>`}
function pesan(j,t,b=''){app.innerHTML=kp()+`<main><div class="w">${j?`<div class="jd"><h1><b>${j}</b></h1></div>`:''}<p class="muat">${t}</p>${b}</div></main>`}
function isiDlg(b=bln()){const L=D.lea(b),d=dlg(`<div class="fl2"><h1 tabindex="-1">Target <b>leasing</b></h1><p>Isi tiap awal bulan, sesuai target dari leasing.</p></div><div class="di"><label class="f" style="margin-top:0"><span>Bulan</span><select class="i" id="bl">${[bln(),bln(1)].map(x=>`<option value="${x}"${x===b?' selected':''}>${nmB(x)} ${x.slice(0,4)}</option>`).join('')}</select></label><div class="tl" style="margin-top:14px"><span></span><span>Unit</span><span>Insentif (Rp)</span>${L.map((x,i)=>`<b>${esc(x.f)}</b><input inputmode="numeric" data-t="${i}" aria-label="Target unit ${esc(x.f)}" value="${x.t||''}"><input inputmode="numeric" data-n="${i}" aria-label="Insentif ${esc(x.f)}" value="${x.n?num(x.n):''}">`).join('')}</div><p class="e" id="er" role="alert"></p></div><div class="db"><button class="t u p" id="sp">Simpan target</button></div>`);
 const ang=v=>+String(v).replace(/\D/g,'')||0;
 d.addEventListener('input',e=>{if(e.target.dataset.n!=null){const v=ang(e.target.value);e.target.value=v?num(v):''}else if(e.target.dataset.t!=null)e.target.value=e.target.value.replace(/\D/g,'')});
 $('#bl',d).onchange=e=>{const v=e.target.value;d.close();isiDlg(v)};
 $('#sp',d).onclick=async()=>{const s=$('#sp',d),r=L.map((x,i)=>({bulan:b,finco:x.f,target:ang($(`[data-t="${i}"]`,d).value),insentif:ang($(`[data-n="${i}"]`,d).value),diubah_at:new Date().toISOString()})).filter((x,i)=>x.target||x.insentif||L[i].t||L[i].n);
  if(!r.length){$('#er',d).textContent='Isi minimal satu leasing dulu.';return}if(r.some(x=>x.target>10000)){$('#er',d).textContent='Target unit terlalu besar. Cek lagi angkanya.';return}
  s.disabled=true;s.textContent='Menyimpan…';const{error}=await sb.from('lap_target_leasing').upsert(r,{onConflict:'bulan,finco'});
  if(error){s.disabled=false;s.textContent='Simpan target';$('#er',d).textContent='Belum tersimpan. Cek sinyal, lalu coba lagi.';return}
  try{await muat()}catch(_){}d.close();gambar();kabar(`Target ${nmB(b)} tersimpan.`)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;switch(b.dataset.a){
 case'tab':tab=b.dataset.t;hal=0;gambar();break;case'hal':hal+=+b.dataset.i;gambar();break;case'isi':isiDlg();break;case'ulang':location.reload();break;
 case'cab':{const x=D.habis[+b.dataset.i];dlg(`<div class="fl2"><h1 tabindex="-1">${esc(tipe(x.tipe))}</h1><p>${num(x.q)} unit ${esc(warna(x.warna))}, rata-rata ${num(x.umur)} hari. Tipe ini laku ${num(x.laku)} unit dalam 30 hari.</p></div><div class="di"><ul class="d rp">${Object.entries(x.cab).sort((a,b)=>b[1]-a[1]).map(([c,q])=>`<li><div class="g"><b>${esc(CB[c]||c)}</b></div><span class="a pn2 ht">${num(q)}</span></li>`).join('')}</ul></div><div class="db"><button class="t u p" data-x>Tutup</button></div>`)}}});
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>D&&!$('dialog')&&gambar(),150)});
(async()=>{
 /* izin sekali pakai dari Portal Owner: dibaca lalu langsung dihapus dari alamat */
 const iz=(/[#&]masuk=([\w-]{20,200})/.exec(location.hash)||[])[1];if(iz)history.replaceState(null,'',location.pathname+location.search);
 pesan('','Membuka data…');
 const KE='<a class="t u p" href="../" style="display:grid;place-items:center;text-decoration:none">Buka Pusat Laporan</a>';
 try{
  if(!window.supabase)throw new Error('pustaka');
  sb=window.supabase.createClient(URL_,KEY,{auth:{storageKey:'cs-pusat-laporan-auth',persistSession:true,autoRefreshToken:true}});
  const ses=async()=>(await sb.auth.getSession()).data.session,dir=async()=>!!(await sb.rpc('lap_is_dir')).data;
  let s=await ses(),ok=s&&await dir();
  if(!ok&&iz){let r=await sb.auth.verifyOtp({token_hash:iz,type:'email'});if(r.error)r=await sb.auth.verifyOtp({token_hash:iz,type:'magiclink'});s=await ses();ok=s&&await dir()}
  if(!ok)return pesan('Belum terbuka','Buka halaman ini dari tombol di portal Anda.',KE);
  await muat();gambar();
 }catch(e){pesan('Gagal dibuka','Data belum bisa diambil. Cek sinyal, lalu coba lagi.','<button class="t u p" data-a="ulang">Coba lagi</button>')}
})();
})();
