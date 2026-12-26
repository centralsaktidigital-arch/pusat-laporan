/* Penjualan asli untuk Portal Marketing (?lihat=asli). Hanya dibaca. Hak akses dijaga di database: hanya akun Owner. */
window.CSASLI=async()=>{
const URL_='https://uoyzpnxaomrvhorykvsb.supabase.co',KEY='sb_publishable_ppDoXLzjpZ_rMXkCgrGd1g_AXq5m5nR';
if(!window.supabase)await new Promise((y,n)=>{const s=document.createElement('script');s.src='../supabase.js?v=2.120.1';s.onload=y;s.onerror=n;document.head.append(s)});
const sb=window.supabase.createClient(URL_,KEY,{auth:{storageKey:'cs-pusat-laporan-auth',persistSession:true,autoRefreshToken:true}});
if(!(await sb.auth.getSession()).data.session||!(await sb.rpc('lap_is_dir')).data)return null;
const semua=async q=>{let o=[];for(let i=0;;i+=1000){const{data,error}=await q().range(i,i+999);if(error)throw new Error(error.message);o=o.concat(data);if(data.length<1000)return o}};
/* tanggal WIB */
const w=new Date(Date.now()+7*36e5),bln=g=>new Date(Date.UTC(w.getUTCFullYear(),w.getUTCMonth()+g,1)).toISOString().slice(0,10),b0=bln(0);
const[J,R,M,T,C,U,P,F,K]=await Promise.all([
 semua(()=>sb.from('lap_sales').select('id,tanggal,cabang,tipe,bayar,finco,salesman,gc,qty').gte('tanggal',b0).order('id')),
 semua(()=>sb.from('lap_sales_bulan').select('id,bulan,cabang,bayar,salesman,gc,qty').gte('bulan',bln(-5)).lt('bulan',b0).order('id')),
 semua(()=>sb.from('lap_sdm').select('id,cabang,nama_sales,nama,jabatan,aktif').order('id')),
 semua(()=>sb.from('lap_target').select('bulan,cabang,target_retail').eq('bulan',b0).order('cabang')),
 semua(()=>sb.from('lap_cabang').select('id,nama').order('urut')),
 semua(()=>sb.from('lap_users').select('email,nama,peran,cabang').in('peran',['pic','kapos']).eq('aktif',true).order('nama')),
 semua(()=>sb.from('lap_laporan').select('id,email,minggu,dikirim_at').gte('minggu',bln(-1)).order('minggu',{ascending:false})),
 semua(()=>sb.from('lap_reward').select('*').eq('batal',false).order('id',{ascending:false})),
 semua(()=>sb.from('lap_stok_aks').select('nama,cabang,kategori,het,stok').gt('stok',0).neq('kategori','PACC').order('nama').order('cabang'))]);
const rapi=s=>String(s||'').trim().toLowerCase().replace(/(^|[\s.(])([a-z])/g,(m,a,b)=>a+b.toUpperCase()),kn=(c,n)=>c+'|'+String(n||'').trim().toUpperCase();
const tipe=t=>rapi(String(t||'').replace(/ (SPION PLUS|SPION HOOK PLUS|STEP FLOOR AND HOOK PLUS|STEP FLOOR KC PLUS|HOOK PLUS|HELM PLUS)$/i,'').replace(/^ALL NEW /i,'')).replace(/\b(Cbs|Abs|Iss|Adv|Pcx|Crf|Cb)\b/g,x=>x.toUpperCase()).replace(/\bBeat\b/,'BeAT');
const cab=Object.fromEntries(C.map(c=>[c.id,c.nama.replace(/^Pos (Servis )?/,'')])),JB={SL:'Marketing',TL:'Marketing',SC:'Sales counter'},sdm={},A={};
M.forEach(m=>{const k=kn(m.cabang,m.nama_sales);if(!sdm[k]||(m.aktif&&!sdm[k].aktif))sdm[k]=m});
let id=0;const akun=(k,c,n)=>{const m=sdm[k]||{},j=JB[m.jabatan];return A[k]??={id:++id,k,kc:c,jab:j||'Lain',nama:rapi(String(m.nama||'').length>=String(n).length?m.nama:n),cabang:cab[c]||c,cakra:n,target:j==='Marketing'?7:0,aktif:!!m.aktif,hp:'',pin:null,ow:String(n).trim().toUpperCase()==='BENNY'}};
Object.entries(sdm).forEach(([k,m])=>{if(m.aktif&&JB[m.jabatan])akun(k,m.cabang,m.nama_sales)});
const jual=[],riwayat={};let ij=0;
J.forEach(x=>{if(!x.salesman)return;const a=akun(kn(x.cabang,x.salesman),x.cabang,x.salesman);for(let i=0;i<(x.qty||0);i++)jual.push({id:++ij,akun:a.id,at:x.tanggal+'T09:00:00',tipe:tipe(x.tipe),bayar:x.bayar==='kredit'?'kredit':'cash',leasing:x.finco||'',gc:!!x.gc,cdb:false,baru:false})});
/* lima bulan sebelumnya: kredit, cash, dan unit tanpa GC untuk hitungan poin */
Object.values(A).forEach(a=>{riwayat[a.id]=[-5,-4,-3,-2,-1].map(g=>{const L=R.filter(r=>r.bulan===bln(g)&&kn(r.cabang,r.salesman)===a.k),s=(kr,f)=>L.filter(r=>(r.bayar==='kredit')===kr).reduce((n,r)=>n+f(r),0);return[s(true,r=>r.qty||0),s(false,r=>r.qty||0),s(true,r=>(r.qty||0)-(r.gc||0)),s(false,r=>(r.qty||0)-(r.gc||0))]})});
const pic=U.map(u=>{const c=(u.cabang||[]).filter(x=>T.some(t=>t.cabang===x&&t.target_retail));return{nama:u.nama.replace(/\s*\(.*\)/,''),r:u.peran==='kapos'?'Kapos':'PIC',c,lap:(l=>P.length?{minggu:P[0].minggu,kirim:!!(l&&l.dikirim_at)}:null)(P.find(x=>x.minggu===P[0].minggu&&x.email===u.email)),cabang:c.map(x=>cab[x]).join(', '),target:T.filter(t=>c.includes(t.cabang)).reduce((n,t)=>n+t.target_retail,0),unit:J.filter(x=>!x.gc&&c.includes(x.cabang)).reduce((n,x)=>n+(x.qty||0),0)}}).filter(p=>p.target);
/* hadiah aparel: hanya yang stoknya ada di Cakra. Rencana nilainya 1 poin = Rp1.000 dari harga jual, dibulatkan ke 5 poin */
const AP=/JACKET|JAKET|BLOUSON|HOODIE|SHIRT|POLO|KAOS|HELM|GLOVE|\bBAG\b|BUFF|\b(HAT|CAP|TOPI)\b|RAIN|HUJAN|TUMBLER/i,B={};
K.filter(x=>AP.test(x.nama)&&x.het>0).forEach(x=>{const b=B[x.nama]??={nama:rapi(x.nama).replace(/\b(Xl|Xxl)\b/g,y=>y.toUpperCase()).replace(/\bBeat\b/,'BeAT'),poin:Math.ceil(x.het/5000)*5,asal:'cakra',per:{}},j=/JACKET|JAKET|BLOUSON|HOODIE/i.test(x.nama),h=/HELM/i.test(x.nama);b.g=j?'jaket':h?'helm':/SHIRT|POLO|KAOS/i.test(x.nama)?'kaos':/HAT|CAP|TOPI/i.test(x.nama)?'topi':/RAIN|HUJAN/i.test(x.nama)?'jas':/TUMBLER/i.test(x.nama)?'tumbler':'kotak';if(j||h)b.img=j?'jaket':'helm';const c=cab[x.cabang]||x.cabang;b.per[c]=(b.per[c]||0)+ +x.stok});
const aparel=Object.values(B).map((b,i)=>({...b,id:101+i}));
/* flash sale yang sedang berjalan dari Direktur Utama */
const hr=w.toISOString().slice(0,10),r=F.find(x=>x.mulai<=hr&&x.sampai>=hr),flash=r?{tipe:r.judul||tipe(r.tipe),sub:r.rinci||'',syarat:r.finco?'kredit lewat '+r.finco:'kredit',hadiah:r.hadiah||'',pMarketing:r.poin_marketing||0,pCounter:r.poin_counter||0,bPic:r.bonus_pic||0,uPic:r.syarat_unit||0,pesan:r.pesan||'',sampai:r.sampai+'T23:59:00',baca:[]}:null;
return{akun:Object.values(A),jual,riwayat,pic,flash,aparel,akhir:J.reduce((a,x)=>x.tanggal>a?x.tanggal:a,'')}};
