/* Network Intelligence V9: perilaku tampilan saja (hero, ikon, filter gelap, perbesar, ringkasan geser).
   Tidak mengubah data, rumus, login, atau hak akses. Semua pilihan filter tetap lewat <select> asli + event change. */
(function(){
var ON=/(^|[?&])v9=1/.test(location.search)?true:/(^|[?&])v9=0/.test(location.search)?false:!!window.V9_DEFAULT;
if(!ON)return;
document.body.classList.add('v9','v10');
var P={report:'<path d="M7 3h7l5 5v13H5V3z"/><path d="M14 3v5h5M8 11h5M8 17v-3M12 17v-5M16 17v-7"/>',
sales:'<path d="M3 20h18"/><rect x="4" y="13" width="4" height="5" rx=".6"/><rect x="10" y="8" width="4" height="10" rx=".6"/><rect x="16" y="3" width="4" height="15" rx=".6"/>',
service:'<path d="M14.4 6.5a5 5 0 0 0-6.6-3.2l3.1 3.1-2.5 2.5L5.3 5.8A5 5 0 0 0 11.9 12l7.1 7.1a1.6 1.6 0 0 0 2.3-2.3L14.4 10"/><path d="m14.6 4.7 4.3-3 3.4 3.4-3 4.2-2.1.4-2.8 2.8M9.4 14.5l-5 5a1.8 1.8 0 0 0 2.5 2.5l5-5"/>',
checklist:'<rect x="5" y="5" width="14" height="16" rx="1.7"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m8 11 1.2 1.3 2-2.6M13 11h3M8 16h3M13 16h3"/>',
database:'<ellipse cx="12" cy="5.5" rx="8" ry="3.5"/><path d="M4 5.5v12c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5v-12M4 11.5c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5M16.2 10.3h.8M16.2 16.3h.8"/>',
ticket:'<path d="M3 5h18v4a3 3 0 0 0 0 6v4H3v-4a3 3 0 0 0 0-6z"/><path d="M9 5v2M9 10v2M9 15v4m4-7 2 2 3-4"/>',
users:'<rect x="2.5" y="4.5" width="19" height="15" rx="2"/><circle cx="9" cy="10" r="2.2"/><circle cx="16" cy="10.7" r="1.8"/><path d="M5 17c0-2.4 1.8-4 4-4s4 1.6 4 4m.8-3.1c2.7-1.3 5.2.2 5.2 3.1"/>',
monitor:'<rect x="2.5" y="3.5" width="19" height="14.5" rx="2"/><path d="M4.8 11h3.4l2.5-4.2 3 7 2-3h3.4M9 21h6m-3-3v3"/>',
motor:'<circle cx="5.5" cy="18" r="3.1"/><circle cx="18.5" cy="18" r="3.1"/><path d="M3 14.8c1.1-2.2 3.5-3 6-1.6l2.6 3h3.5l2.1-6 1.3-1.5L16 4.3h-2.6M15.8 4.3l2.9 5.2 2.1 5.3M3.8 10h6c1.2 0 2 1.1 1.5 2.1H6c-1.4 0-2.2-.8-2.2-2.1zM12.4 16.1H9.5"/>',
detail:'<path d="M5 3h9l5 5v4M14 3v5h5M5 3v18h9M8 11h6M8 15h3"/><circle cx="17" cy="17" r="3.4"/><path d="m19.5 19.5 2 2"/>',
pie:'<path d="M11 3a9 9 0 1 0 9 9h-9zM14 2.5V9h6.5A8 8 0 0 0 14 2.5z"/>',
calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M8 13h2m4 0h2M8 17h2m4 0h2"/>',
pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13 7 4 4"/>',flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>'};
var MP={branch:'<circle cx="12" cy="5" r="2.2"/><circle cx="5" cy="19" r="2.2"/><circle cx="19" cy="19" r="2.2"/><path d="M12 7.2v4.3M12 11.5 5.8 17M12 11.5l6.2 5.5"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',service:'<path d="M14.4 6.5a5 5 0 0 0-6.6-3.2l3.1 3.1-2.5 2.5L5.3 5.8A5 5 0 0 0 11.9 12l7.1 7.1a1.6 1.6 0 0 0 2.3-2.3L14.4 10"/>',filter:'<path d="M3 5h18l-7 8v6l-4 2v-8z"/>'};
var W10={report:'rapor',sales:'penjualan',service:'ahass',checklist:'periksa',database:'data',ticket:'tiket',users:'pengguna',monitor:'penjualan',motor:'stok',detail:'jaringan',pie:'digital',calendar:'kalender',pen:'target',flag:'lapangan',branch:'jaringan',tag:'penjualan',layers:'data',filter:'data'};
function wimg(n,c){return'<img class="'+c+'" src="aset/v10/ikon/'+n+'.webp?v=1" alt="" aria-hidden="true" width="128" height="128" decoding="async" loading="lazy">'}
function mini(n){return wimg(W10[n]||'data','v9mi v10i')}
/* ikon garis perak dari Benz (Central_Sakti_Icon_Monitoring, 22 Des) untuk tab Penjualan dan filter */
var PK={mon:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 18v-4h3v4M10.5 18v-7h3v7M16 18V8h3v10M3.5 10.5l5-3.5 4 1.7L20 3.5M15.7 3.5H20v4.3"/></g></svg>',stok:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="19" cy="17.5" r="3.5"/><path d="m5.5 17.5 4.7-6.3 4.1 6.3M14.3 17.5h-4.1M19 17.5 15.2 6.2h-3M8.4 9.5h4.4l2 2.4h2.4M3 11.5h4.4l1.8-1.9M16.2 7.5h3.1l1.5 2.5"/></g></svg>',det:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.7" r="2.4"/><circle cx="4.7" cy="19" r="2.4"/><circle cx="19.3" cy="19" r="2.4"/><path d="M12 7.2v5.2M12 12.4l-5.6 4.8M12 12.4l5.6 4.8"/></g></svg>',ana:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 3.5a8.5 8.5 0 1 0 9.5 9.5H11z"/><path d="M14 2.5V10h7.5A7.5 7.5 0 0 0 14 2.5z"/></g></svg>',tolak:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19"/><path d="M14 13l3.5 3.5M17.5 13L14 16.5"/></g></svg>',kw:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M7.5 2.5v4m9-4v4M3 9.5h18M7 17.5v-3m3.3 3v-5m3.4 5V14m3.3 3.5v-6"/></g></svg>'};
var FL={branch:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2.3"/><circle cx="4.8" cy="19" r="2.3"/><circle cx="19.2" cy="19" r="2.3"/><path d="M12 6.8v6.1m0 0-5.5 4.5m5.5-4.5 5.5 4.5"/></g></svg>',tag:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="13" width="3.3" height="8" rx=".4"/><rect x="10.35" y="8" width="3.3" height="13" rx=".4"/><rect x="16.7" y="3" width="3.3" height="18" rx=".4"/></g></svg>',layers:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3M4 16c0 1.66 3.58 3 8 3s8-1.34 8-3"/></g></svg>',calendar:'<svg class="#C#" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><g fill="none" stroke="#AEBBCD" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16.5" rx="2"/><path d="M7.5 2.5v4m9-4v4M3 9.5h18M7.5 13.5h2m5 0h2m-9 4h2"/></g></svg>'};
var PKON=true;
function pk(id){return PKON&&PK[id]?PK[id].replace('#C#','cs-icon v10pk'):null}
function fl(n){return PKON&&FL[n]?FL[n].replace('#C#','v9mi v10fl'):null}
function ic(n){return wimg(W10[n]||'rapor','cs-icon v10i')}
var TI={crm:'users',tel:'users',cp:'report',mp:'report',af:'report',rapor:'report',jual:'sales',ahass:'service',cek:'checklist',data:'database',tiket:'ticket',user:'users',form:'pen',log:'flag'};
var JI={tolak:'detail',mon:'monitor',stok:'motor',det:'detail',ana:'pie',kw:'calendar'};
var BLN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches,mob=function(){return matchMedia('(max-width:760px)').matches};

function brand(){var b=$('.top .brand');if(b&&!$('.v9b',b))b.insertAdjacentHTML('beforeend','<span class="v9b"><b>CENTRAL SAKTI</b><small>PUSAT LAPORAN</small></span>')}
/* V10: ikon garis menu (contoh dari Benz 22 Des) */
var NAV={
rapor:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><rect x="8.3" y="14" width="2.6" height="4" rx=".6"/><rect x="12.6" y="10.6" width="2.6" height="7.4" rx=".6"/>',
jual:'<path d="M3 20.5h18"/><rect x="5" y="15.5" width="3" height="5" rx=".6"/><rect x="10.5" y="12.5" width="3" height="8" rx=".6"/><rect x="16" y="9.5" width="3" height="11" rx=".6"/><path d="M4 11.5c5-1 9.5-3.6 13.5-8"/><path d="M14.3 3.2h3.4v3.4"/>',
ahass:'<g transform="matrix(-1 0 0 1 24 0)"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></g><path d="M13.6 10.4L18.8 5.2"/><path d="M18.8 5.2l.9-1.8 1 1-1.9.8"/><path d="M11.3 11.2l1.5 1.5"/><path d="M12 12l-6.6 6.6a1.5 1.5 0 0 0 2.1 2.1l6.6-6.6"/>',
cek:'<rect x="5" y="4.5" width="14" height="16.5" rx="2"/><path d="M9 3h6v3H9z"/><path d="M8 11l1.5 1.5L12 10"/><path d="M8 16l1.5 1.5L12 15"/><path d="M14.5 11.3h2.5"/><path d="M14.5 16.3h2.5"/>',
data:'<ellipse cx="12" cy="5.5" rx="7" ry="2.8"/><path d="M5 5.5v13c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-13"/><path d="M5 10c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/><path d="M5 14.3c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
tiket:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h15A1.5 1.5 0 0 1 21 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 16.5V14a2 2 0 0 0 0-4z"/><path d="M12 6.5v1.6M12 11.2v1.6M12 15.9v1.6"/>',
user:'<circle cx="9.5" cy="8" r="3.6"/><path d="M3 20.3a6.5 6.5 0 0 1 13 0z"/><circle cx="17.3" cy="9.6" r="2.5"/><path d="M17 14.4a4.6 4.6 0 0 1 5 4.6h-4.4"/>',
log:'<path d="M12 21s6-5.6 6-11a6 6 0 0 0-12 0c0 5.4 6 11 6 11z"/><circle cx="12" cy="10" r="2.3"/>',
form:'<path d="M12 21H6V3h8l4 4v4"/><path d="M14 3v4h4"/><path d="M9 11.5h5M9 15h3"/><path d="M14.5 21l.6-2.6 4.2-4.2 2 2-4.2 4.2z"/>',
tel:'<path d="M21 16.4v2.8a1.9 1.9 0 0 1-2.1 1.9 18.7 18.7 0 0 1-8.1-2.9 18.4 18.4 0 0 1-5.7-5.7A18.7 18.7 0 0 1 2.2 4.4 1.9 1.9 0 0 1 4.1 2.3h2.8a1.9 1.9 0 0 1 1.9 1.6c.1.9.4 1.7.7 2.5a1.9 1.9 0 0 1-.4 2l-1.2 1.2a15 15 0 0 0 5.7 5.7l1.2-1.2a1.9 1.9 0 0 1 2-.4c.8.3 1.6.6 2.5.7a1.9 1.9 0 0 1 1.6 1.9z"/>',
af:'<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4"/><path d="M9 12h7M9 16h4"/>',
mp:'<path d="M4 4h16v10H4z"/><path d="M8 14v6M16 14v6M6 20h4M14 20h4"/><path d="M8 9h8"/>',
crm:'<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c0-3.6 2.4-5.6 6-5.6s6 2 6 5.6"/><path d="M15.6 5.2a3.2 3.2 0 0 1 0 5.9M17.6 14.4c2.2.7 3.4 2.4 3.4 5.1"/>',
cp:'<path d="M4 10v4h3l8 4.5v-13L7 10z"/><path d="M8 14.3l1.3 5.2h2.4L10.6 15.6"/><path d="M18 9.2a4 4 0 0 1 0 5.6"/><path d="M20.3 6.8a7.4 7.4 0 0 1 0 10.4"/>'};
function nic(id){return'<svg class="cs-icon v10nav" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+NAV[id]+'</svg>'}
function icons(){
 $$('#tabsTop .tab[data-id],#tabsBot .tab[data-id],.msheet .tab[data-id]').forEach(function(t){var n=TI[t.dataset.id];if(!n||t.dataset.v9i)return;var h=document.body.classList.contains('v10')&&NAV[t.dataset.id]?nic(t.dataset.id):ic(n);var s=t.querySelector('svg,img.mi');if(s)s.outerHTML=h;else t.insertAdjacentHTML('afterbegin',h);t.dataset.v9i=1});
 $$('.jtab .pill[data-id]').forEach(function(t){var n=JI[t.dataset.id];if(!n||t.dataset.v9i)return;t.insertAdjacentHTML('afterbegin',(document.body.classList.contains('v10')&&pk(t.dataset.id))||ic(n));t.dataset.v9i=1});
}
/* menu bawah: semua menu utama tampil (maks 8), tanpa "Lainnya" */
function bottom(){var top=$$('#tabsTop .tab[data-id]'),bot=$('#tabsBot');if(!bot||!top.length||top.length>8)return;
 if(bot.children.length===top.length&&bot.dataset.v9n===String(top.length)+'|'+top.map(function(t){return t.dataset.id+(t.classList.contains('on')?'*':'')}).join())return;
 bot.innerHTML=top.map(function(t){return t.outerHTML}).join('');bot.dataset.v9n=String(top.length)+'|'+top.map(function(t){return t.dataset.id+(t.classList.contains('on')?'*':'')}).join();var ms=$('.msheet');if(ms)ms.remove()}
var PING=[[71.36,49.45,0,'#ff3155'],[12.38,53.04,.35],[22.84,48.1,.75],[35.36,44.6,1.15],[45.26,51.1,1.55],[54.24,53.87,1.95],[58.33,37.43,2.35],[82.68,37.7,2.75],[88.58,43.5,3.15],[95.76,50.8,3.55]];
function hero(){
 var app=$('#app');if(!app||!document.body.classList.contains('in'))return;
 var c=window.v9Ctx?window.v9Ctx():{};if(!c.tab)return;
 var ex=app.firstElementChild;if(ex&&ex.classList.contains('v9hero')&&ex.dataset.k===c.tab+'|'+c.jp)return;
 if(ex&&ex.classList.contains('v9hero'))ex.remove();
 var r=c.ref?new Date(c.ref):new Date(),m=r.getMonth(),y=r.getFullYear(),d=r.getDate(),M3=BLN[m].slice(0,3);
 var who=c.me&&c.me.peran==='dir'?'Owner':(c.me&&c.me.nama||'').split(' ')[0];
 var JT={tolak:['Kredit Ditolak','Kredit Ditolak','Dicatat PIC dan Kapos per konsumen'],mon:['Monitoring Daily','Daily Sales Monitoring Report','Performa penjualan jaringan Central Sakti · Solo–Wonogiri'],stok:['Stok','Stok Unit','Stok semua cabang dan laku 30 hari'],det:['Detail Sales','Detail Sales','Penjualan per wilayah, leasing dan tipe'],ana:['Analisa Sales','Analisa Sales','Perbandingan per cabang dan per tahun'],kw:['Trend per Kuartal','Trend per Kuartal','K1–K4 per cabang']};
 var H={crm:['CRM','Laporan CRM','Prospek, nomor HP, MotorkuX, dan CDB'],af:['AFA & LPJ','AFA dan LPJ','Pengajuan biaya promosi dan laporannya'],mp:['Matprom','Matprom','Permintaan, pengiriman, dan bukti pasang'],cp:['Cek Promo','Cek Promo','Member, Google Review, dan promo AHASS'],rapor:['Rapor','Rapor '+who,'Ringkasan mingguan jaringan Central Sakti'],ahass:['AHASS','AHASS Service Report','Unit entry, pendapatan dan kinerja bengkel'],cek:['Periksa','Periksa Laporan','Laporan PIC dan Kapos yang perlu dicek'],data:['Data','Input Data','Angka dari tiap fungsi HO'],tiket:['Tiket','Tiket','Permintaan antar cabang dan HO'],user:['Pengguna','Pengguna','Akun, peran dan cabang'],form:['Laporan','Laporan Mingguan','Isi laporan minggu ini'],tel:['Cek Telepon','Telepon Cek','Calon pembeli dari kegiatan lapangan'],log:['Kegiatan','Kegiatan Lapangan','Catatan kegiatan minggu ini']}[c.tab];
 if(c.tab==='jual'){var j=JT[c.jp]||JT.mon;H=['Penjualan / '+j[0],j[1],j[2]]}
 if(!H)return;
 var el=document.createElement('section');el.className='v9hero';el.dataset.k=c.tab+'|'+c.jp;
 el.innerHTML='<div class="v9art" aria-hidden="true"></div><div class="v9ping" aria-hidden="true">'+PING.map(function(p){return'<i style="--x:'+p[0]+'%;--y:'+p[1]+'%;--d:'+p[2]+'s'+(p[3]?';--p:'+p[3]:'')+'"></i>'}).join('')+'</div><div class="v9txt"><p class="v9cr">'+esc(H[0])+'</p><h1>'+esc(H[1])+'</h1><p class="v9sub">'+esc(H[2])+'</p></div><div class="v9per"><b>'+BLN[m]+' '+y+'</b><small>1–'+d+' '+M3+' '+y+'</small></div>';
 app.insertBefore(el,app.firstChild);
}
/* filter: tombol gelap + dialog dengan pencarian, memakai <select> asli */
function selects(){
 $$('#app label.jfs>select,#app .jfr select,#app .jf select,#app #asSel').forEach(function(s){
  if(s.dataset.v9s)return;s.dataset.v9s=1;
  var lab=(s.closest('label')&&s.closest('label').querySelector('span'))?s.closest('label').querySelector('span').textContent:(s.getAttribute('aria-label')||'Pilih');
  var b=document.createElement('button');b.type='button';b.className='v9sel';b.setAttribute('aria-haspopup','listbox');
  var LI={pilih:'users',cabang:'branch',bengkel:'service',tipe:'tag',leasing:'layers',periode:'calendar',bulan:'calendar',tahun:'calendar',minggu:'calendar'},li=LI[(lab||'').trim().toLowerCase().split(' ')[0]]||'filter';
  var upd=function(){var o=s.options[s.selectedIndex];b.innerHTML='<span><small>'+((document.body.classList.contains('v10')&&fl(li))||mini(li))+esc(lab)+'</small><b>'+esc(o?o.textContent:'')+'</b></span>';b.setAttribute('aria-label',lab+': '+(o?o.textContent:''))};
  upd();s.classList.add('v9hide');s.setAttribute('tabindex','-1');s.after(b);s.addEventListener('change',upd);
  b.addEventListener('click',function(){dialog(s,lab,b,upd)});
 })}
function dialog(s,lab,btn,upd){
 var opts=[].slice.call(s.options),many=opts.length>7;
 var d=document.createElement('div');var ak=s.id==='asSel';if(ak)many=true;
 var SRI='<svg class="csi" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
 d.className='v9dlg'+(ak?' cs-account-picker':'');d.innerHTML='<div class="bk"></div><div class="bx" role="dialog" aria-modal="true" aria-label="'+(ak?'Pilih akun':esc(lab))+'"><header>'+(ak?'<div><h2 class="cs-account-title">Pilih akun</h2><p class="cs-account-subtitle">Sesuai namamu</p></div>':'<div><small>Filter</small><b>'+esc(lab)+'</b></div>')+'<button class="v9x" aria-label="Tutup">×</button></header>'+(many?'<div class="sr">'+(ak?SRI:'')+'<input type="search" placeholder="'+(ak?'Cari nama atau jabatan...':'Cari pilihan…')+'" aria-label="Cari '+(ak?'nama atau jabatan':esc(lab))+'"></div>':'')+'<ul role="listbox"></ul></div>';
 var ul=d.querySelector('ul'),q=d.querySelector('input');
 var draw=function(f){f=(f||'').toLowerCase();var L=opts.filter(function(o){return!f||o.textContent.toLowerCase().indexOf(f)>=0});
  ul.innerHTML=L.length?L.map(function(o){return'<li><button type="button" role="option" data-v="'+esc(o.value)+'" aria-selected="'+(o.value===s.value)+'">'+esc(o.textContent)+'</button></li>'}).join(''):'<li class="no">Tidak ada yang cocok.</li>'};
 draw('');document.body.appendChild(d);document.body.classList.add('v9lock');
 requestAnimationFrame(function(){d.classList.add('on')});
 var close=function(){document.removeEventListener('keydown',k);d.classList.remove('on');d.classList.add('out');document.body.classList.remove('v9lock');setTimeout(function(){d.remove()},RM?0:210);btn.focus({preventScroll:true})};
 var k=function(e){if(e.key==='Escape')close()};document.addEventListener('keydown',k);
 d.querySelector('.bk').onclick=close;d.querySelector('.v9x').onclick=close;
 if(q){q.addEventListener('input',function(){draw(q.value)});setTimeout(function(){q.focus()},60)}else setTimeout(function(){var a=ul.querySelector('[aria-selected="true"]')||ul.querySelector('button');if(a)a.focus()},60);
 ul.addEventListener('click',function(e){var o=e.target.closest('button[data-v]');if(!o)return;var v=o.dataset.v;close();if(s.value!==v){s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}))}upd()});
}
/* perbesar: kartu yang berisi tabel (selain kartu Monitoring yang sudah punya popup) */
function perbesar(){
 $$('#app .card,#app .tpc').forEach(function(c){
  if(c.dataset.v9p||c.closest('.v9m')||c.classList.contains('hc'))return;var t=c.querySelector('table');if(!t||t.closest('.card,.tpc')!==c)return;
  if(t.querySelectorAll('tbody tr').length<3)return;c.dataset.v9p=1;
  var h=c.querySelector('h2,h3'),title=h?h.textContent.trim():'Tabel';
  var b=document.createElement('button');b.type='button';b.className='v9pb';b.textContent='Perbesar';b.setAttribute('aria-label','Perbesar '+title);
  if(h&&h.parentNode&&(h.parentNode.classList.contains('tph')||h.parentNode.classList.contains('sh'))){h.parentNode.style.display='flex';h.parentNode.style.alignItems='center';h.parentNode.style.gap='10px';h.parentNode.appendChild(b)}
  else{var w=document.createElement('div');w.className='v9pbw';w.appendChild(b);(h&&h.parentNode===c?h:c.firstChild).after?((h&&h.parentNode===c)?h.after(w):c.insertBefore(w,c.firstChild)):c.insertBefore(w,c.firstChild)}
  b.addEventListener('click',function(e){e.stopPropagation();modal(title,c,b)});
 })}
function modal(title,card,btn){
 var c=window.v9Ctx?window.v9Ctx():{},r=c.ref?new Date(c.ref):new Date();
 var t=card.querySelector('table').cloneNode(true);t.querySelectorAll('[id]').forEach(function(x){x.removeAttribute('id')});
 var rc=card.getBoundingClientRect(),dx=(rc.left+rc.width/2)-innerWidth/2,dy=(rc.top+rc.height/2)-innerHeight/2;
 var m=document.createElement('div');m.className='v9m';m.innerHTML='<div class="bk"></div><div class="bx" role="dialog" aria-modal="true" aria-label="'+esc(title)+'" style="--from:translate('+Math.round(dx*.35)+'px,'+Math.round(dy*.35)+'px)"><header><div><b>'+esc(title)+'</b><small>1–'+r.getDate()+' '+BLN[r.getMonth()].slice(0,3)+' '+r.getFullYear()+'</small></div><button class="v9x" aria-label="Tutup">×</button></header><div class="sc"></div></div>';
 m.querySelector('.sc').appendChild(t);document.body.appendChild(m);document.body.classList.add('v9lock');
 requestAnimationFrame(function(){m.classList.add('on')});var x=m.querySelector('.v9x');setTimeout(function(){x.focus()},40);
 var close=function(){document.removeEventListener('keydown',k);m.classList.remove('on');m.classList.add('out');document.body.classList.remove('v9lock');setTimeout(function(){m.remove()},RM?0:210);btn.focus({preventScroll:true})};
 var k=function(e){if(e.key==='Escape')close()};document.addEventListener('keydown',k);m.querySelector('.bk').onclick=close;x.onclick=close;
}
/* HP: hanya ringkasan yang digeser (Rapor 2, Monitoring 2, AHASS 3) */
function carousel(){
 if(!mob())return;var c=window.v9Ctx?window.v9Ctx():{},app=$('#app');if(!app||$('.v9car',app))return;var items=[],anchor;
 if(c.tab==='rapor'){var g=$('.gsw',app)||$('.jdash',app);if(g){items=[].slice.call(g.children).filter(function(x){return!x.classList.contains('gsd')}).slice(0,2);anchor=g}}
 else if(c.tab==='jual'&&c.jp==='mon'){var pg=$$('.hcv>.hpg',app);if(pg.length>1){items=[pg[0].firstElementChild,pg[1].firstElementChild].filter(Boolean);anchor=pg[0]}}
 else if(c.tab==='ahass'){var cols=$$('.tpcol',app);if(cols.length>1){items=[].slice.call(cols[0].children).slice(0,2).concat([cols[1].firstElementChild]).filter(Boolean);anchor=$('.tpw',app)}}
 if(items.length<2||!anchor)return;
 var w=document.createElement('div');w.className='v9car';w.setAttribute('aria-roledescription','carousel');
 w.innerHTML='<div class="v9trk"></div><div class="v9nav"><button class="ar" type="button" aria-label="Kartu sebelumnya">‹</button><div class="v9dt">'+items.map(function(_,i){return'<button type="button" aria-label="Kartu '+(i+1)+' dari '+items.length+'"></button>'}).join('')+'</div><button class="ar" type="button" aria-label="Kartu berikutnya">›</button><span class="ct">1 / '+items.length+'</span></div>';
 anchor.parentNode.insertBefore(w,anchor);var trk=w.querySelector('.v9trk');items.forEach(function(it){trk.appendChild(it)});
 var dots=$$('.v9dt button',w),ar=$$('.ar',w),ct=$('.ct',w),cur=-1;
 var set=function(i){if(i===cur)return;cur=i;dots.forEach(function(d,j){d.classList.toggle('on',j===i);d.setAttribute('aria-current',j===i?'true':'false')});ar[0].disabled=i===0;ar[1].disabled=i===items.length-1;ct.textContent=(i+1)+' / '+items.length};
 var go=function(i){i=Math.max(0,Math.min(items.length-1,i));trk.scrollTo({left:items[i].offsetLeft-trk.offsetLeft-16,behavior:RM?'auto':'smooth'});set(i)};
 trk.addEventListener('scroll',function(){requestAnimationFrame(function(){set(Math.round(trk.scrollLeft/(items[0].offsetWidth+12)))})},{passive:true});
 dots.forEach(function(d,j){d.onclick=function(){go(j)}});ar[0].onclick=function(){go(cur-1)};ar[1].onclick=function(){go(cur+1)};set(0);
}
function login(){var s=$('.login .shot');if(s&&!$('.v9rad',s))s.insertAdjacentHTML('beforeend','<div class="v9rad" aria-hidden="true"><i></i><i></i><i></i><i></i><b></b><u></u></div>')}
/* ganti tanda bintang teks dengan ikon */
function stars(){var w=document.createTreeWalker(document.getElementById('app')||document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.nodeValue.indexOf('\u2605')>=0&&!(n.parentNode.closest&&n.parentNode.closest('option,select,textarea,input'))?1:3}}),L=[],n;while(n=w.nextNode())L.push(n);
 L.forEach(function(t){var f=document.createDocumentFragment();t.nodeValue.split('\u2605').forEach(function(x,i){if(i){var s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('class','v9star');s.setAttribute('aria-label','bintang');s.innerHTML='<path fill="currentColor" d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/>';f.appendChild(s)}if(x)f.appendChild(document.createTextNode(x))});t.parentNode.replaceChild(f,t)})}
function dwbar(){var p=$('#dw .dwp'),x=p&&$('.x',p);if(!x||x.parentElement.classList.contains('v10bar'))return;var b=document.createElement('div');b.className='v10bar';var h=document.querySelector('#dwb [data-dt]');b.innerHTML='<span class="v10bt">'+(h?h.getAttribute('data-dt'):'Detail')+'</span>';p.insertBefore(b,p.firstChild);b.appendChild(x);x.setAttribute('aria-label','Tutup')}
function apply(){try{dwbar();stars();brand();icons();bottom();hero();selects();perbesar();carousel();login()}catch(e){console.warn('v9',e)}}
window.v9Apply=apply;
var T=0;new MutationObserver(function(){cancelAnimationFrame(T);T=requestAnimationFrame(apply)}).observe(document.body,{childList:true,subtree:true});
addEventListener('resize',function(){cancelAnimationFrame(T);T=requestAnimationFrame(apply)});
apply();
})();
