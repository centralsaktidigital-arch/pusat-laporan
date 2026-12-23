/* Penulis Excel kecil untuk Pusat Laporan. Susunan XML mengikuti urutan baku Excel, jadi file dibuka tanpa pesan perbaikan.
   Pakai: writeXlsxFile(data,{columns,sheet,stickyRowsCount}).toFile(nama). Sel: {value,type,fontWeight,backgroundColor,color,wrap}. */
(()=>{
const X='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n',M='http://schemas.openxmlformats.org/spreadsheetml/2006/main',O='http://schemas.openxmlformats.org/officeDocument/2006/relationships',P='http://schemas.openxmlformats.org/package/2006/';
const esc=s=>String(s).replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu,'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').slice(0,32000);
const kol=n=>{let s='';for(n++;n>0;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s};
const rgb=c=>'FF'+String(c).replace('#','').toUpperCase();
const T=(()=>{const t=new Uint32Array(256);for(let i=0;i<256;i++){let c=i;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[i]=c>>>0}return t})();
const crc=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=T[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zip(F){const te=new TextEncoder(),out=[],cd=[];let pos=0;const d=new Date(),jam=d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1,tg=(d.getFullYear()-1980)<<9|(d.getMonth()+1)<<5|d.getDate();
 for(const[n,t]of F){const nm=te.encode(n),b=te.encode(t),c=crc(b),umum=v=>{const a=new DataView(new ArrayBuffer(26));[[0,20,2],[2,0,2],[4,0,2],[6,jam,2],[8,tg,2],[10,c,4],[14,b.length,4],[18,b.length,4],[22,nm.length,2],[24,0,2]].forEach(([o,x,k])=>k===2?a.setUint16(o,x,true):a.setUint32(o,x,true));return new Uint8Array(a.buffer)};
  out.push(new Uint8Array([80,75,3,4]),umum(),nm,b);
  const ek=new DataView(new ArrayBuffer(14));ek.setUint32(10,pos,true);cd.push(new Uint8Array([80,75,1,2,20,0]),umum(),new Uint8Array(ek.buffer),nm);pos+=30+nm.length+b.length}
 const sz=cd.reduce((s,x)=>s+x.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,F.length,true);e.setUint16(10,F.length,true);e.setUint32(12,sz,true);e.setUint32(16,pos,true);
 return new Blob([...out,...cd,new Uint8Array(e.buffer)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
function buat(data,o={}){
 const ss=new Map(),font=['<font><sz val="11"/><name val="Calibri"/><family val="2"/></font>'],fill=['<fill><patternFill patternType="none"/></fill>','<fill><patternFill patternType="gray125"/></fill>'],xf=['<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'];
 let ns=0;const idx=(L,x)=>{let i=L.indexOf(x);if(i<0)i=L.push(x)-1;return i},memo={};
 const gaya=c=>{const bold=c.fontWeight==='bold',w=c.color||c.textColor,bg=c.backgroundColor,k=[bold,w,bg,c.wrap].join();if(k in memo)return memo[k];
  if(!bold&&!w&&!bg&&!c.wrap)return memo[k]=0;
  const f=idx(font,`<font>${bold?'<b/>':''}<sz val="11"/>${w?`<color rgb="${rgb(w)}"/>`:''}<name val="Calibri"/><family val="2"/></font>`),b=bg?idx(fill,`<fill><patternFill patternType="solid"><fgColor rgb="${rgb(bg)}"/><bgColor indexed="64"/></patternFill></fill>`):0;
  return memo[k]=idx(xf,`<xf numFmtId="0" fontId="${f}" fillId="${b}" borderId="0" xfId="0"${f?' applyFont="1"':''}${b?' applyFill="1"':''}${c.wrap?' applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf>':'/>'}`)};
 let lebar=1;const rows=data.map((r,i)=>{let s='';lebar=Math.max(lebar,r.length);r.forEach((c,j)=>{if(!c)return;const v=c.value,g=gaya(c),a=`r="${kol(j)}${i+1}"${g?` s="${g}"`:''}`;
   if(v==null||v===''){if(g)s+=`<c ${a}/>`;return}
   if(typeof v==='number'&&c.type!==String){if(isFinite(v))s+=`<c ${a}><v>${v}</v></c>`;return}
   const t=esc(v);if(!ss.has(t))ss.set(t,ss.size);ns++;s+=`<c ${a} t="s"><v>${ss.get(t)}</v></c>`});return`<row r="${i+1}">${s}</row>`}).join('');
 const n=o.stickyRowsCount||0,nm=esc(String(o.sheet||'Sheet1').replace(/[\\/?*[\]:]/g,' ').slice(0,31)),cols=(o.columns||[]).map((c,i)=>`<col min="${i+1}" max="${i+1}" width="${c.width||12}" customWidth="1"/>`).join('');
 const sheet=`${X}<worksheet xmlns="${M}"><dimension ref="A1:${kol(lebar-1)}${Math.max(1,data.length)}"/><sheetViews><sheetView tabSelected="1" workbookViewId="0">${n?`<pane ySplit="${n}" topLeftCell="A${n+1}" activePane="bottomLeft" state="frozen"/><selection pane="bottomLeft" activeCell="A${n+1}" sqref="A${n+1}"/>`:''}</sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/>${cols?`<cols>${cols}</cols>`:''}<sheetData>${rows}</sheetData></worksheet>`;
 const styles=`${X}<styleSheet xmlns="${M}"><fonts count="${font.length}">${font.join('')}</fonts><fills count="${fill.length}">${fill.join('')}</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${xf.length}">${xf.join('')}</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`;
 const ct=(p,t)=>`<Override PartName="${p}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${t}+xml"/>`,rel=(i,t,g)=>`<Relationship Id="rId${i}" Type="${O}/${t}" Target="${g}"/>`,rs=x=>`${X}<Relationships xmlns="${P}relationships">${x}</Relationships>`;
 return zip([['[Content_Types].xml',`${X}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${ct('/xl/workbook.xml','sheet.main')}${ct('/xl/worksheets/sheet1.xml','worksheet')}${ct('/xl/styles.xml','styles')}${ct('/xl/sharedStrings.xml','sharedStrings')}</Types>`],
  ['_rels/.rels',rs(rel(1,'officeDocument','xl/workbook.xml'))],
  ['xl/workbook.xml',`${X}<workbook xmlns="${M}" xmlns:r="${O}"><bookViews><workbookView/></bookViews><sheets><sheet name="${nm}" sheetId="1" r:id="rId1"/></sheets></workbook>`],
  ['xl/_rels/workbook.xml.rels',rs(rel(1,'worksheet','worksheets/sheet1.xml')+rel(2,'styles','styles.xml')+rel(3,'sharedStrings','sharedStrings.xml'))],
  ['xl/worksheets/sheet1.xml',sheet],['xl/styles.xml',styles],
  ['xl/sharedStrings.xml',`${X}<sst xmlns="${M}" count="${ns}" uniqueCount="${ss.size}">${[...ss.keys()].map(t=>`<si><t xml:space="preserve">${t}</t></si>`).join('')}</sst>`]])}
window.writeXlsxFile=(data,o)=>({toFile:async nama=>{const u=URL.createObjectURL(buat(data,o)),a=document.createElement('a');a.href=u;a.download=nama;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),30000)}});
})();
