/* ===== Duitku · app ===== */
const $=s=>document.querySelector(s),rp=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'JPY',maximumFractionDigits:0}).format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=(d=new Date())=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const tgl=s=>new Date(s+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const DEF_CATS=['🍜 Makan','🛵 Transportasi','🌾 Beras','🛍️ Belanja','🚶 Jalan jalan','🧼 Sabun','✨ Lainnya','👶 Anak'];const DEF_INC=['💼 Gaji','🎁 Bonus & THR','🧑‍💻 Freelance','🏪 Usaha','📈 Investasi','🎀 Hadiah','💰 Pemasukan lain'];const CATS=loadList('duitku_cats',DEF_CATS),INC=loadList('duitku_incs',DEF_INC),ACC=['Dompet','Bank','E-wallet'],COL=['#e0715a','#6f9c80','#5b74b5','#d9a441','#9a6fb0','#4aa3a8','#8a92a6','#e86aa6'];
const NM={Dompet:'Cash',Bank:'Tabungan','E-wallet':'E-wallet'};
const ACC_IC={Dompet:'cash',Bank:'bank','E-wallet':'phone'};
const emo=c=>(c||'✨').split(' ')[0],catName=c=>(c||'').split(' ').slice(1).join(' ')||c||'';
const mon=(back=0)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-back);return iso(d).slice(0,7)};

/* Ikon garis (24px, stroke mengikuti warna teks) */
const ICON={
  home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
  wallet:'<path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H18v3"/><rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M15.5 13.5h3"/>',
  receipt:'<path d="M6 3h12v18l-2.5-1.7L13 21l-2.5-1.7L8 21l-2-1.3z"/><path d="M9.5 8.5h5M9.5 12h5"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  chart:'<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  sliders:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  down:'<path d="M12 4v15M6 13l6 6 6-6"/>',
  up:'<path d="M12 20V5M6 11l6-6 6 6"/>',
  transfer:'<path d="M4 8h14l-3-3M20 16H6l3 3"/>',
  download:'<path d="M12 4v11M7 10l5 5 5-5M4 20h16"/>',
  upload:'<path d="M12 16V5M7 9l5-5 5 5M4 20h16"/>',
  repeat:'<path d="M4 12V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 12v3a3 3 0 0 1-3 3H4M7 21l-3-3 3-3"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z"/>',
  camera:'<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  trash:'<path d="M4 7h16M9 7V4.5h6V7M6 7l1 13h10l1-13"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 6.1A9.6 9.6 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3.1 3.8M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7c1.6 0 3-.4 4.3-1"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  x:'<path d="M6 6l12 12M18 6L6 18"/>',
  chevL:'<path d="M15 6l-6 6 6 6"/>',
  chevR:'<path d="M9 6l6 6-6 6"/>',
  cash:'<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6 10v4M18 10v4"/>',
  bank:'<path d="M3 9.5 12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
  phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  lock:'<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};
const I=(n,c='')=>`<svg class="ic${c?' '+c:''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]||''}</svg>`;

function seed(){const tx=[],add=(m,day,type,cat,amount,note,acc='Bank')=>{const date=m+'-'+String(day).padStart(2,'0');if(date<=iso())tx.push({id:uid(),date,type,cat,amount,note,acc,to:''})};
for(let i=5;i>=0;i--){const m=mon(i);add(m,1,'masuk',INC[0],250000,'Gaji bulanan');add(m,1,'keluar',CATS[2],70000,'Sewa apartemen');
[3,8,13,18,23,27].forEach((d,k)=>{add(m,d,'keluar',CATS[0],900+k*250+i*80,'Makan & kopi','E-wallet');add(m,d+1,'keluar',CATS[1],420+k*60,'Ojek online','E-wallet')});
add(m,10,'keluar',CATS[3],14000+i*900,'Belanja bulanan');add(m,15,'keluar',CATS[4],3600,'Nonton','Dompet')}
return{tx,budget:[[0,20000],[1,6000],[3,20000],[4,8000]].map(([c,limit])=>({id:uid(),cat:CATS[c],limit})),
bill:[['Listrik',6500,3],['Internet',4500,7],['Asuransi kesehatan',12000,0]].map(([name,amount,n])=>({id:uid(),name,amount,due:iso(new Date(Date.now()+n*864e5)),paid:'belum',repeat:'bulanan'})),
goal:[{id:uid(),name:'Dana darurat',target:600000,saved:250000,monthly:30000,deadline:mon(-18)+'-01'},{id:uid(),name:'Liburan',target:150000,saved:60000,monthly:15000,deadline:mon(-8)+'-01'}],fav:[],note:'',open:{Dompet:15000,Bank:200000,'E-wallet':10000},theme:'sistem',hide:false}}

let S,page='Ringkasan',q='',ftype='',fm='',selMode=false,calBack=0,calDay=0;
const sel=new Set();
try{S=JSON.parse(localStorage.duitku_jpy)}catch{}
S=S||seed();
if(!S.fav)S.fav=[];if(!S.rec)S.rec=[];if(S.note==null)S.note='';
let timer,code='',status='Belum aktif',busy=false,again=false,online=navigator.onLine;try{code=localStorage.duitku_code||''}catch{}
const K=['tx','budget','bill','goal','fav','rec'];

/* PIN lock (tersimpan lokal di HP ini saja) */
let pin='',pinBg='navy',pinMsg='Duitku',pinPhoto='',unlocked=false,pinBuf='';
try{pin=localStorage.duitku_pin||'';pinBg=localStorage.duitku_pinbg||'navy';pinMsg=localStorage.duitku_pinmsg||'Duitku';pinPhoto=localStorage.duitku_pinphoto||''}catch{}
if(!pin)unlocked=true;
const PIN_BGS={
  navy:'linear-gradient(160deg,#0f1c3a,#1e3a5f 55%,#2a5a4a)',
  purple:'linear-gradient(160deg,#2e1065,#6b21a8 50%,#9d174d)',
  dark:'linear-gradient(160deg,#0a0a0a,#1f1f1f 50%,#333)',
  rose:'linear-gradient(160deg,#4c0519,#9f1239 50%,#be123c)',
  ocean:'linear-gradient(160deg,#042f2e,#0f766e 50%,#155e75)',
  gold:'linear-gradient(160deg,#1c1917,#78350f 45%,#a16207)'
};
function savePin(){try{localStorage.duitku_pin=pin;localStorage.duitku_pinbg=pinBg;localStorage.duitku_pinmsg=pinMsg;if(pinPhoto)localStorage.duitku_pinphoto=pinPhoto;else localStorage.removeItem('duitku_pinphoto')}catch(e){toast('Gagal simpan (foto terlalu besar?)')}}
function lockBgStyle(){return pinPhoto?`center/cover no-repeat url("${pinPhoto}")`:(PIN_BGS[pinBg]||PIN_BGS.navy)}
function compressPhoto(file){return new Promise((resolve,reject)=>{const img=new Image(),url=URL.createObjectURL(file);img.onload=()=>{const max=900;let w=img.width,h=img.height;if(w>max||h>max){const r=Math.min(max/w,max/h);w=Math.round(w*r);h=Math.round(h*r)}const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(img,0,0,w,h);URL.revokeObjectURL(url);resolve(c.toDataURL('image/jpeg',0.72))};img.onerror=()=>{URL.revokeObjectURL(url);reject()};img.src=url})}
function showLock(){
  if(unlocked||!pin)return;
  let ov=document.getElementById('lock');
  if(!ov){ov=document.createElement('div');ov.id='lock';document.body.appendChild(ov)}
  ov.style.background=lockBgStyle();
  const now=new Date();
  const jam=now.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
  const tgl=now.toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'});
  ov.innerHTML=`<div class="lockscrim"></div>
  <div class="lockglow"></div>
  <div class="lockbox">
    <div class="locktop"><div class="locktime">${jam}</div><div class="lockdate">${tgl}</div></div>
    <div class="lockcard">
      <p class="lockmsg">${esc(pinMsg)}</p>
      <div class="lockdots">${[0,1,2,3].map(i=>`<i class="${pinBuf.length>i?'on':''}"></i>`).join('')}</div>
      <div class="lockpad">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(n=>n===''?'<span></span>':`<button type="button" data-pin="${n}"><b>${n}</b></button>`).join('')}</div>
      <small class="lockhint">Masukkan PIN 4 digit</small>${bioId&&bioOK()?'<button type="button" class="biobtn" data-bio="1">Buka dengan sidik jari</button>':''}
    </div>
  </div>`;
  ov.className='show';
  ov.onclick=e=>{
    if(e.target.closest('[data-bio]'))return bioUnlock();const b=e.target.closest('[data-pin]');if(!b)return;
    const v=b.dataset.pin;
    if(v==='⌫'){pinBuf=pinBuf.slice(0,-1)}
    else if(pinBuf.length<4){pinBuf+=v}
    if(pinBuf.length===4){
      if(pinBuf===pin){unlocked=true;pinBuf='';ov.className='';ov.innerHTML='';toast('Selamat datang ✨');render()}
      else{pinBuf='';ov.classList.add('shake');setTimeout(()=>ov.classList.remove('shake'),400);toast('PIN salah')}
    }else showLock();
  };
}

/* Biometrik lokal (WebAuthn): gerbang kunci di HP ini saja */
let bioId='';try{bioId=localStorage.duitku_bio||''}catch{}
const bioOK=()=>!!(window.PublicKeyCredential&&navigator.credentials);
const bioClear=()=>{bioId='';try{localStorage.removeItem('duitku_bio')}catch{}};
const rnd=n=>crypto.getRandomValues(new Uint8Array(n));
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u)));
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function bioOn(){try{const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Duitku'},user:{id:rnd(16),name:'duitku',displayName:'Duitku'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});bioId=b64(c.rawId);try{localStorage.duitku_bio=bioId}catch{}toast('Sidik jari aktif ✓ PIN tetap jadi cadangan');render()}catch(e){toast(e&&e.name==='NotAllowedError'?'Dibatalkan':'Perangkat atau browser ini tidak mendukung sidik jari/Face ID')}}
async function bioUnlock(){try{await navigator.credentials.get({publicKey:{challenge:rnd(32),allowCredentials:[{type:'public-key',id:unb64(bioId)}],userVerification:'required',timeout:60000}});unlocked=true;pinBuf='';const ov=document.getElementById('lock');if(ov){ov.className='';ov.innerHTML=''}render()}catch(e){toast('Verifikasi dibatalkan')}}
const ms=p=>p>=100?'Tercapai 🎉':p>=75?'Hampir sampai':p>=50?'Setengah jalan':p>=25?'Mulai terkumpul':'Baru dimulai';
function tipCard(){const rows=CATS.map(c=>[c,sum('keluar',mon(),c),sum('keluar',mon(1),c)]).filter(x=>x[2]>0).map(x=>[x[0],(x[1]-x[2])/x[2]*100]).sort((a,b)=>b[1]-a[1]);
const top=rows[0],cur=sum('keluar',mon()),prev=sum('keluar',mon(1));
let t=null;
if(top&&top[1]>=20)t=`${catName(top[0])} naik ${Math.round(top[1])}% dibanding bulan lalu. Coba tetapkan batas di Anggaran.`;
else if(prev&&cur<prev*.9)t='Pengeluaran bulan ini turun lebih dari 10% dibanding bulan lalu. Pertahankan!';
return t?`<section class="card tip"><span class="dico">${I('sparkle')}</span><div><b>Tips untukmu</b><p class="lead">${t}</p></div></section>`:''}
/* Angka saldo naik/turun dengan animasi halus */
function countUp(){const el=$('.hero .bal');if(!el||S.hide)return;const to=+el.dataset.v,from=lastTotal??to;lastTotal=to;if(from===to)return;const t0=performance.now(),dur=600;
const step=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=rp(Math.round(from+(to-from)*e));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}

/* ===== Fitur: kategori, pengingat, impor CSV, pencarian, cetak ===== */
function loadList(k,d){try{const v=JSON.parse(localStorage[k]);if(Array.isArray(v)&&v.length)return v}catch{}return[...d]}
function saveLists(){try{localStorage.duitku_cats=JSON.stringify(CATS);localStorage.duitku_incs=JSON.stringify(INC)}catch{}save()}
const lainnya=()=>CATS.find(c=>/Lainnya$/.test(c))||CATS[CATS.length-1];
const pickL=(L,key)=>L.find(c=>catName(c).toLowerCase().includes(String(key).toLowerCase()))||L[L.length-1];
const colorOf=c=>COL[[...c].reduce((a,ch)=>a+ch.charCodeAt(0),0)%COL.length];
const chipsList=(L,kind)=>`<div class="catchips">${L.map(c=>`<span class="catchip">${esc(c)}<button type="button" class="x" data-a="catdel" data-id="${esc(c)}" data-k="${kind}" aria-label="Hapus ${esc(catName(c))}">${I('x')}</button></span>`).join('')}</div>`;

/* Pengingat tagihan (notifikasi lokal, sekali per tagihan per hari) */
function remindOn(){if(!('Notification' in window))return toast('Browser ini tidak mendukung notifikasi');Notification.requestPermission().then(p=>{if(p==='granted'){S.remind=true;save();toast('Pengingat aktif');render()}else toast('Izin notifikasi ditolak')})}
function remindCheck(){if(!S.remind||!('Notification' in window)||Notification.permission!=='granted')return;const today=iso();
S.bill.filter(b=>b.paid!=='lunas').forEach(b=>{const n=Math.round((new Date(b.due)-new Date(today))/864e5);if(n<0||n>3)return;const key='rem-'+b.id+'-'+today;try{if(localStorage.getItem(key))return;localStorage.setItem(key,'1')}catch{}
const title='Tagihan jatuh tempo',body=`${b.name} · ${rp(b.amount)} · ${n===0?'hari ini':'H-'+n}`;
if(navigator.serviceWorker){navigator.serviceWorker.ready.then(r=>r.showNotification(title,{body,tag:b.id})).catch(()=>{})}else new Notification(title,{body,tag:b.id})})}

/* Impor CSV: format ekspor Duitku, atau mutasi bank dengan kolom tanggal + nominal/debit/kredit */
function parseCSV(t){const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===','||ch===';'){r.push(c);c=''}else if(ch==='\n'||ch==='\r'){if(ch==='\r'&&t[i+1]==='\n')i++;r.push(c);rows.push(r);r=[];c=''}else c+=ch}if(c||r.length){r.push(c);rows.push(r)}return rows.filter(x=>x.some(v=>v.trim()))}
function normDate(s){s=String(s||'').trim();let m=s.match(/^(\d{4})-(\d{2})-(\d{2})/);if(m)return m[0];m=s.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})/);if(m)return `${m[3]}-${m[2].padStart(2,'0')}-${m[1].padStart(2,'0')}`;return null}
function num(s){let x=String(s||'').replace(/[^\d,.\-]/g,'');if(!x||!/\d/.test(x))return NaN;const neg=x.includes('-');x=x.replace(/-/g,'').replace(/[.,]\d{1,2}$/,'').replace(/[.,]/g,'');const v=parseInt(x,10);return neg?-v:v}
function importCSV(text){const rows=parseCSV(text.replace(/^\uFEFF/,''));if(rows.length<2)return toast('File kosong atau tidak valid');
const head=rows[0].map(h=>h.trim().toLowerCase());const col=(...n)=>head.findIndex(h=>n.includes(h));
const iD=col('tanggal','date'),iN=col('nominal','amount','jumlah'),iDb=col('debit'),iCr=col('kredit','credit'),iT=col('tipe','type'),iC=col('kategori','category'),iA=col('akun','account'),iNote=col('catatan','note','keterangan','description'),iTo=col('tujuan','to');
if(iD<0)return toast('Kolom tanggal tidak ditemukan');if(iN<0&&iDb<0&&iCr<0)return toast('Kolom nominal tidak ditemukan');
let added=0,dup=0,bad=0;const keys=new Set(S.tx.map(t=>[t.date,t.type,t.amount,t.note].join('|')));
rows.slice(1).forEach(r=>{const date=normDate(r[iD]);if(!date){bad++;return}
  let amt,type;
  if(iN>=0){const v=num(r[iN]);if(isNaN(v)){bad++;return}amt=Math.abs(v);const tp=iT>=0?String(r[iT]||'').toLowerCase():'';type=/transfer/.test(tp)?'transfer':/masuk|in|income|pemasukan/.test(tp)?'masuk':/keluar|out|expense|pengeluaran/.test(tp)?'keluar':(v<0?'keluar':'masuk')}
  else{const d=num(r[iDb]),c=num(r[iCr]);if(c>0){amt=c;type='masuk'}else if(d>0){amt=d;type='keluar'}else{bad++;return}}
  if(!amt){bad++;return}
  const note=iNote>=0?String(r[iNote]||'').trim():'';const k=[date,type,amt,note].join('|');if(keys.has(k)){dup++;return}keys.add(k);
  const acc=ACC.find(a=>iA>=0&&String(r[iA]||'').toLowerCase().includes(a.toLowerCase()))||'Bank';
  const named=(L,v)=>{const t=String(v||'').trim().toLowerCase();return L.find(c=>c.toLowerCase()===t||catName(c).toLowerCase()===t)};
  const cat=type==='masuk'?(named(INC,r[iC])||INC[INC.length-1]):type==='keluar'?(named(CATS,r[iC])||lainnya()):'';
  const to=type==='transfer'?(ACC.find(a=>iTo>=0&&String(r[iTo]||'').toLowerCase().includes(a.toLowerCase()))||'Bank'):'';
  S.tx.push({id:uid(),u:Date.now(),date,type,cat,acc,to,note,amount:amt});added++});
save();render();toast(`${added} diimpor · ${dup} duplikat · ${bad} dilewati`)}

/* Pencarian global */
function gsearchPaint(v){const el=$('#gres');if(!el)return;const t=v.trim().toLowerCase();if(!t){el.innerHTML='<small>Ketik untuk mencari transaksi, tagihan, dan target.</small>';return}
const tx=S.tx.filter(x=>[x.cat,x.note,x.acc,x.date].join(' ').toLowerCase().includes(t)).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,15);
const bl=S.bill.filter(b=>b.name.toLowerCase().includes(t)),gl=S.goal.filter(g=>g.name.toLowerCase().includes(t));
el.innerHTML=(tx.length?`<h3 class="gh">Transaksi</h3>`+tx.map(x=>`<button type="button" class="gitem" data-a="gtx" data-id="${x.id}"><span>${esc(x.note||catName(x.cat)||'Transfer')}<small>${dayName(x.date)} · ${esc(NM[x.acc]||x.acc)}</small></span><b class="${x.type==='masuk'?'in':x.type==='keluar'?'out':''}">${rp(x.amount)}</b></button>`).join(''):'')
+(bl.length?`<h3 class="gh">Tagihan</h3>`+bl.map(b=>`<button type="button" class="gitem" data-a="gpage" data-id="Tagihan"><span>${esc(b.name)}<small>${tgl(b.due)}</small></span><b>${rp(b.amount)}</b></button>`).join(''):'')
+(gl.length?`<h3 class="gh">Target</h3>`+gl.map(g=>`<button type="button" class="gitem" data-a="gpage" data-id="Target"><span>${esc(g.name)}<small>${rp(g.saved)} dari ${rp(g.target)}</small></span><b>${Math.min(100,Math.round(g.saved/g.target*100))}%</b></button>`).join(''):'')
||EMPTY('Tidak ditemukan','Coba kata kunci lain.')}

/* Cetak laporan bulan ini (lewat jendela cetak; pilih Simpan sebagai PDF) */
function printReport(){const m=mon(),t=new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'});
const L=S.tx.filter(x=>x.date.startsWith(m)).sort((a,b)=>a.date.localeCompare(b.date)),i=sum('masuk',m),o=sum('keluar',m),byCat=CATS.map(c=>[c,sum('keluar',m,c)]).filter(x=>x[1]);
let pa=$('#printarea');if(!pa){pa=document.createElement('div');pa.id='printarea';document.body.appendChild(pa)}
pa.innerHTML=`<h1>Laporan keuangan · ${t}</h1><p>Dicetak ${new Date().toLocaleDateString('id-ID')}</p>
<table class="ptab"><tr><th>Ringkasan</th><th class="r">Nilai</th></tr><tr><td>Total pemasukan</td><td class="r">${rp(i)}</td></tr><tr><td>Total pengeluaran</td><td class="r">${rp(o)}</td></tr><tr><td>Selisih</td><td class="r">${rp(i-o)}</td></tr></table>
<h2>Pengeluaran per kategori</h2><table class="ptab"><tr><th>Kategori</th><th class="r">Nominal</th><th class="r">Porsi</th></tr>${byCat.map(([c,n])=>`<tr><td>${esc(c)}</td><td class="r">${rp(n)}</td><td class="r">${(n/(o||1)*100).toFixed(1)}%</td></tr>`).join('')}</table>
<h2>Transaksi</h2><table class="ptab"><tr><th>Tanggal</th><th>Tipe</th><th>Kategori / catatan</th><th>Akun</th><th class="r">Nominal</th></tr>${L.map(x=>`<tr><td>${x.date}</td><td>${x.type}</td><td>${esc(x.type==='transfer'?'Transfer':catName(x.cat))}${x.note?' · '+esc(x.note):''}</td><td>${esc(NM[x.acc]||x.acc)}</td><td class="r">${rp(x.amount)}</td></tr>`).join('')}</table>`;
window.print()}

/* ===== Firebase ===== */
const firebaseConfig = {
  apiKey: "AIzaSyC6XFqDEawJN5KJ2BmvedaYVaRAgCDT5VM",
  authDomain: "dompetweb.firebaseapp.com",
  databaseURL: "https://dompetweb-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "dompetweb",
  storageBucket: "dompetweb.firebasestorage.app",
  messagingSenderId: "921787909834",
  appId: "1:921787909834:web:ae0aa6792cc269879d9633",
  measurementId: "G-X1QWC2QZKG"
};
firebase.initializeApp(firebaseConfig);
const db = firebase.database();

/* Hash kode agar path di database tidak langsung terbaca */
async function hashCode(c){
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(c));
  return [...new Uint8Array(h)].map(n => n.toString(16).padStart(2,'0')).join('');
}

function merge(a,b){const gone={...a.gone};for(const[i,t]of Object.entries(b.gone||{}))gone[i]=Math.max(t,gone[i]||0);const o={gone:Object.fromEntries(Object.entries(gone).sort())};for(const k of K){const m=new Map();for(const x of[...(a[k]||[]),...(b[k]||[])]){const y=m.get(x.id);if(!y||(x.u||0)>(y.u||0))m.set(x.id,x)}o[k]=[...m.values()].filter(x=>!(gone[x.id]>(x.u||0))).sort((p,q)=>p.id.localeCompare(q.id))}const w=(b.openU||0)>(a.openU||0)?b:a;o.open=w.open;o.openU=w.openU||0;o.note=(b.noteU||0)>(a.noteU||0)?(b.note||''):(a.note||'');o.noteU=Math.max(a.noteU||0,b.noteU||0);return o}
const shared=x=>JSON.stringify(merge(x,x));

/* Sinkron via Firebase Realtime Database */
async function api(c, body){
  if(!c || c.length < 20) throw Error('Kode tidak valid');
  const key = await hashCode(c);
  const ref = db.ref('duitku/' + key);
  if(body){
    await ref.set(JSON.parse(body));
    return null;
  } else {
    const snap = await ref.once('value');
    return snap.val();
  }
}

async function sync(){
  if(!code) return;
  if(busy){ again = true; return; }
  busy = true;
  const c = code;
  try{
    const remote = await api(c);
    if(c !== code) return;
    const before = shared(S);
    const m = remote ? merge(S, remote) : merge(S, S);
    const out = JSON.stringify(m);
    Object.assign(S, m);
    try{ localStorage.duitku_jpy = JSON.stringify(S); }catch{}
    if(!remote || shared(remote) !== out) await api(c, out);
    status = 'Tersinkron ' + new Date().toLocaleTimeString('id-ID');
    if(before !== out && !$('#dlg').open && page !== 'Setelan') render();
  }catch(e){
    status = 'Gagal: ' + e.message;
    console.error(e);
  }finally{
    busy = false;
    if(again){ again = false; timer = setTimeout(sync, 2000); }
    const el = $('#st');
    if(el) el.textContent = status;
  }
}

const setCode = c => { code = c; try{ localStorage.duitku_code = c; }catch{} };
/* Tombol konfirmasi: ketuk sekali → minta ketuk lagi dalam 3 detik */
const sure = b => {
  if(b._sure){clearTimeout(b._sure);b._sure=0;return true}
  b._h=b.innerHTML;b.textContent='Ketuk lagi untuk yakin';
  b._sure=setTimeout(()=>{b._sure=0;b.innerHTML=b._h},3000);
  return false;
};
const save = () => {
  try{ localStorage.duitku_jpy = JSON.stringify(S); }catch{ toast('Penyimpanan penuh atau diblokir'); }
  clearTimeout(timer);
  timer = setTimeout(sync, 2000);
};
function toast(m){try{navigator.vibrate&&navigator.vibrate(8)}catch{}const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(t._t);t._t=setTimeout(()=>t.className='',2200)}

const mq=matchMedia('(prefers-color-scheme: dark)');
const theme=()=>{const h=document.documentElement;h.dataset.t=S.theme==='gelap'||S.theme==='sistem'&&mq.matches?'dark':'light';h.dataset.compact=S.compact?1:0;$('#main').style.zoom=S.size||1};
mq.onchange=theme;

/* ===== Data & komponen ===== */
const sum=(type,m,cat)=>S.tx.filter(t=>t.type===type&&t.date.startsWith(m)&&(!cat||t.cat===cat)).reduce((a,t)=>a+t.amount,0);
const bal=a=>S.tx.reduce((s,t)=>s+(t.acc===a?(t.type==='masuk'?1:-1)*t.amount:0)+(t.type==='transfer'&&t.to===a?t.amount:0),S.open[a]);
const money=n=>rp(n);
const EMPTY=(t,s)=>`<div class="empty"><span class="eico">${I('sparkle')}</span><p>${t}</p><small>${s}</small></div>`;
const card=(h,b,c='')=>`<section class="card ${c}"><h2>${h}</h2>${b||EMPTY('Belum ada data','Yuk mulai catat agar bagian ini terisi.')}</section>`;
const btn=(a,l,id='',k='',c='')=>`<button type="button"${c?` class="${c}"`:''} data-a="${a}" data-id="${id}" data-k="${k}">${l}</button>`;
const addBtn=(l,k)=>`<div class="addrow"><button type="button" class="p" data-a="add" data-k="${k}">${I('plus')}${l}</button></div>`;
const lb=t=>`<span class="bl">${t}</span>`;
const acts=(k,id)=>(k==='tx'?btn('dup',I('plus')+lb('Duplikat'),id)+btn('addfav',I('star')+lb('Favorit'),id)+btn('addrec',I('repeat')+lb('Rutin'),id)+btn('struk',I('camera')+lb('Struk'),id):'')+btn('edit',I('pencil')+lb('Ubah'),id,k)+btn('del',I('trash')+lb('Hapus'),id,k,'danger');
const pill=(on,l)=>`<span class="pill ${on?'ok':'off'}">${l}</span>`;

function flow(){const M=[5,4,3,2,1,0].map(mon),v=['masuk','keluar'].map(t=>M.map(m=>sum(t,m))),max=Math.max(1,...v.flat()),x=i=>20+i*72,y=n=>130-n/max*115;
return`<svg viewBox="0 0 400 155" role="img" aria-label="Arus kas 6 bulan">${v.map((a,j)=>{const c=j?'var(--coral)':'var(--sage)',p=a.map((n,i)=>x(i)+','+y(n)).join(' ');return`<polygon points="20,130 ${p} 380,130" fill="${c}" opacity=".12"/><polyline points="${p}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`+a.map((n,i)=>`<circle cx="${x(i)}" cy="${y(n)}" r="4.5" fill="var(--card)" stroke="${c}" stroke-width="2.5"><title>${rp(n)}</title></circle>`).join('')}).join('')}${M.map((m,i)=>`<text x="${x(i)}" y="150" text-anchor="middle">${new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'short'})}</text>`).join('')}</svg><div class="legend"><small class="in">● Pemasukan</small><small class="out">● Pengeluaran</small></div>`}

function donut(p=mon()){const d=CATS.map(c=>[c,sum('keluar',p,c),colorOf(c)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),tot=d.reduce((a,x)=>a+x[1],0);if(!tot)return'';let at=0;
const arcs=d.map(([c,n,col])=>{const q=n/tot*100,len=d.length>1?Math.max(.6,q-.8):100,o=25-at;at+=q;return`<circle cx="21" cy="21" r="15.915" fill="none" stroke="${col}" stroke-width="5.5" stroke-dasharray="${len} ${100-len}" stroke-dashoffset="${o}"><title>${c}: ${rp(n)} (${q.toFixed(0)}%)</title></circle>`}).join('');
return`<svg class="donut" viewBox="0 0 42 42" role="img" aria-label="Grafik donat pengeluaran, total ${rp(tot)}">${arcs}<text x="21" y="19.6" text-anchor="middle" class="dl">Keluar</text><text x="21" y="24" text-anchor="middle" class="dv">${rp(tot)}</text></svg><div class="legs">`+d.map(([c,n,col])=>`<div class="leg"><i style="background:${col}"></i><span>${c}</span><b>${rp(n)}</b><small>${(n/tot*100).toFixed(0)}%</small></div>`).join('')+'</div>'}

const budgetList=()=>[...new Map([...S.budget].sort((a,b)=>(a.u||0)-(b.u||0)).map(b=>[b.cat,b])).values()];
const budgets=()=>budgetList().map(b=>{const u=sum('keluar',mon(),b.cat),p=u/b.limit*100;return`<div class="row"><span>${esc(b.cat)} ${p>=100?'⛔':p>=80?'⚠️':''}</span><small>${rp(u)} / ${rp(b.limit)} · sisa ${rp(b.limit-u)}</small></div><div class="bar"><i class="${p>=100?'o':p>=80?'w':''}" style="width:${Math.min(p,100)}%"></i></div>`}).join('');

/* Status tagihan: [kelas, label] */
const billState=b=>{const n=Math.round((new Date(b.due)-new Date(iso()))/864e5);return b.paid==='lunas'?['ok','Lunas']:n<0?['o',`Telat ${-n} hari`]:n===0?['o','Hari ini']:n<=3?['w',`H-${n}`]:['',`${n} hari lagi`]};
const bills=()=>[...S.bill].sort((a,b)=>a.due.localeCompare(b.due)).map(b=>{const[c,l]=billState(b);return`<div class="row"><span>${esc(b.name)}<br><small>${tgl(b.due)} · ${b.repeat}</small></span><span class="rowend"><b>${rp(b.amount)}</b><em class="${c}">${l}</em>${b.paid==='lunas'?'':btn('pay','Bayar',b.id,'','ghost')}</span></div>`}).join('');
const goals=()=>S.goal.map(g=>{const p=Math.min(100,Math.round(g.saved/g.target*100)),n=Math.ceil(Math.max(0,g.target-g.saved)/g.monthly);return`<div class="row"><span class="gring" role="img" aria-label="Terkumpul ${p} persen"><svg viewBox="0 0 44 44" aria-hidden="true"><circle class="gt" cx="22" cy="22" r="18"/><circle class="gf" cx="22" cy="22" r="18" pathLength="100" stroke-dasharray="${p} 100"/></svg><b data-tick="${p}" data-suf="%">${p}%</b></span><span class="grow">${esc(g.name)}<br><small>${rp(g.saved)} dari ${rp(g.target)}<br>${n?'± '+n+' bulan lagi':'Tercapai 🎉'} · tenggat ${tgl(g.deadline)}</small></span>${btn('save',I('plus')+'Setor',g.id,'','ghost')}</div>`}).join('');
const dayName=d=>d===iso()?'Hari ini':d===iso(new Date(Date.now()-864e5))?'Kemarin':tgl(d);

/* Daftar transaksi: mode biasa (ketuk untuk buka aksi) atau mode pilih banyak */
const TXHEAD='<div class="txhead" aria-hidden="true"><span></span><span>Kategori</span><span>Akun · catatan</span><span class="r">Nominal</span></div>';
const txRows=(list,none)=>(list.length?TXHEAD:'')+list.map((t,i)=>{
  const head=i&&list[i-1].date===t.date?'':`<h3 class="txday">${dayName(t.date)}</h3>`;
  const icon=t.type==='transfer'?I('transfer'):emo(t.cat);
  const title=t.type==='transfer'?'Transfer':esc(catName(t.cat));
  const sub=[NM[t.acc]||t.acc,t.type==='transfer'?'→ '+(NM[t.to]||t.to):'',t.note].filter(Boolean).join(' · ');
  const on=sel.has(t.id);
  return head+`<div class="txrow${selMode?' selrow':' swipe'}${on?' sel':''}" tabindex="0" role="button" ${selMode?`aria-pressed="${on}"`:'aria-expanded="false"'} data-id="${t.id}">
    ${selMode?`<span class="chk${on?' on':''}" aria-hidden="true"></span>`:''}
    <div class="txico ${t.type}">${icon}</div>
    <div class="txinfo"><b>${title}</b><small>${esc(sub)}</small></div>
    <div class="txamt"><b class="${t.type==='masuk'?'in':t.type==='keluar'?'out':''}">${t.type==='keluar'?'−':t.type==='masuk'?'+':''}${rp(t.amount)}</b></div>
    ${selMode?'':`<div class="txacts">${acts('tx',t.id)}</div>`}
  </div>`}).join('')||(none??EMPTY('Belum ada transaksi','Ketuk tombol Catat untuk mulai mencatat.'));
const miniRows=list=>list.map(t=>`<div class="mrow"><span class="txico ${t.type}">${t.type==='transfer'?I('transfer'):emo(t.cat)}</span><div class="txinfo"><b>${t.type==='transfer'?'Transfer':esc(catName(t.cat))}</b><small>${esc([dayName(t.date),t.note].filter(Boolean).join(' · '))}</small></div><b class="${t.type==='masuk'?'in':t.type==='keluar'?'out':''}">${t.type==='keluar'?'−':t.type==='masuk'?'+':''}${rp(t.amount)}</b></div>`).join('')||EMPTY('Belum ada transaksi','Ketuk tombol Catat untuk mulai mencatat.');
const found=()=>S.tx.filter(t=>(!ftype||t.type===ftype)&&t.date.startsWith(fm)&&[t.cat,t.note,t.acc,NM[t.acc],t.date].join(' ').toLowerCase().includes(q.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date)).slice(0,100);
const statsHtml=L=>{const i=L.filter(t=>t.type==='masuk').reduce((a,t)=>a+t.amount,0),o=L.filter(t=>t.type==='keluar').reduce((a,t)=>a+t.amount,0);return`<span>Ditampilkan <b>${L.length}</b></span><span>Masuk <b class="in">${money(i)}</b></span><span>Keluar <b class="out">${money(o)}</b></span><span>Selisih <b>${money(i-o)}</b></span>`};
const noMatch=()=>EMPTY('Tidak ada yang cocok','Coba ubah kata kunci atau filter.');
function paintList(){
  $('#list').innerHTML=txRows(found(),(q||ftype||fm)?noMatch():undefined);
  const sb=$('#selbar');if(sb)sb.innerHTML=selMode?selBar():'';
  const ts=$('#tstats');if(ts)ts.innerHTML=statsHtml(found());
}
const selBar=()=>{const L=found(),all=L.length&&L.every(t=>sel.has(t.id));return`<span><b>${sel.size}</b> dipilih</span><div>${btn('selall',all?'Kosongkan':'Pilih semua','','','ghost')}${btn('seldel',I('trash')+'Hapus','','','danger')}</div>`};
function rowTap(r){if(selMode){const id=r.dataset.id;sel.has(id)?sel.delete(id):sel.add(id);paintList()}else openRow(r)}
const openRow=r=>r.setAttribute('aria-expanded',r.classList.toggle('open'));

function insight(){const d=n=>iso(new Date(Date.now()-n*864e5)),w=(a,b)=>S.tx.filter(t=>t.type==='keluar'&&t.cat===CATS[0]&&t.date>d(a)&&t.date<=d(b)).reduce((s,t)=>s+t.amount,0),now=w(7,0),old=w(14,7);
return(old?`Pengeluaran makan 7 hari terakhir ${now>old?'naik':'turun'} ${Math.abs(Math.round((now-old)/old*100))}%.`:'Catat beberapa minggu untuk melihat tren.')+` Rata-rata harian bulan ini ${rp(sum('keluar',mon())/new Date().getDate())}.`}
function gauge(){const i=sum('masuk',mon()),o=sum('keluar',mon()),p=i?Math.max(0,Math.round((i-o)/i*100)):0;
return i?`<svg viewBox="0 0 200 112" role="img" aria-label="Rasio tabungan ${p}%"><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="var(--line)" stroke-width="16" stroke-linecap="round"/><path class="draw" d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="url(#gg)" stroke-width="16" stroke-linecap="round" pathLength="100" stroke-dasharray="${p||.01} 100"/><defs><linearGradient id="gg"><stop stop-color="#0f6fae"/><stop offset="1" stop-color="#0f8f6a"/></linearGradient></defs><text x="100" y="92" text-anchor="middle" style="font-size:30px;font-weight:800;fill:var(--ink)">${p}%</text></svg><small>${o>i?'Bulan ini pengeluaran melebihi pemasukan.':'dari pemasukan bulan ini masih tersisa. '+(p>=20?'Mantap, sudah di atas 20%! 🎉':'Coba kejar 20%.')}</small>`:'<small>Belum ada pemasukan bulan ini.</small>'}
function bars(){const M=[5,4,3,2,1,0].map(mon),v=M.map(m=>[sum('masuk',m),sum('keluar',m)]),max=Math.max(1,...v.flat());
return`<div class="bars">${M.map((m,i)=>`<div><span>${v[i].map((n,j)=>`<i class="${j?'b':'a'}" style="height:${n/max*100}%" title="${rp(n)}" aria-label="${j?'Keluar':'Masuk'} ${rp(n)}"></i>`).join('')}</span><small>${new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'short'})}</small></div>`).join('')}</div><div class="legend"><small class="in">● Masuk</small><small class="out">● Keluar</small></div>`}

function heat(){
  const m=mon(calBack),[y,mo]=m.split('-').map(Number),n=new Date(y,mo,0).getDate(),first=(new Date(y,mo-1,1).getDay()+6)%7,today=iso();
  const title=new Date(y,mo-1,1).toLocaleDateString('id-ID',{month:'long',year:'numeric'});
  const key=d=>m+'-'+String(d).padStart(2,'0');
  const due=ds=>(S.bill||[]).filter(b=>b.paid!=='lunas'&&b.due===ds);
  const short=v=>v>=1e6?+(v/1e6).toFixed(1)+'jt':v>=1e4?Math.round(v/1e3)+'k':v>=1e3?+(v/1e3).toFixed(1)+'k':String(v);
  const max=Math.max(1,...Array.from({length:n},(_,i)=>sum('keluar',key(i+1))));
  const cells=Array.from({length:n},(_,i)=>{
    const d=i+1,ds=key(d),k=sum('keluar',ds),inc=sum('masuk',ds),bill=due(ds).length;
    return`<button type="button" data-a="calday" data-id="${d}" class="${ds===today?'today':''}" aria-pressed="${calDay===d}" aria-label="Tanggal ${d}, masuk ${rp(inc)}, keluar ${rp(k)}${bill?', ada tagihan':''}" style="--h:${k?Math.round(10+k/max*40):0}%"><strong>${d}</strong><em>${k?short(k):''}</em><span>${inc?'<i class="m"></i>':''}${k?'<i class="k"></i>':''}${bill?'<i class="b"></i>':''}</span></button>`}).join('');
  const p=calDay?key(calDay):m,list=calDay?S.tx.filter(t=>t.date===p):[],bills=calDay?due(p):[];
  return`<div class="calhead"><button type="button" class="icon ghost" data-a="calmove" data-id="1" aria-label="Bulan sebelumnya">${I('chevL')}</button><b>${title}</b><button type="button" class="icon ghost" data-a="calmove" data-id="-1" aria-label="Bulan berikutnya">${I('chevR')}</button></div>
  <div class="calsum"><span>Masuk<b class="in">${rp(sum('masuk',m))}</b></span><span>Keluar<b class="out">${rp(sum('keluar',m))}</b></span></div>
  <div class="cal">${['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(x=>`<small>${x}</small>`).join('')}${'<i></i>'.repeat(first)}${cells}</div>
  <div class="calkey"><span><i class="m"></i>Pemasukan</span><span><i class="k"></i>Pengeluaran</span><span><i class="b"></i>Tagihan</span></div>
  <div class="calpanel"><div class="calhead"><b>${calDay?tgl(p):'Sebulan penuh'}</b>${calDay?'<button type="button" class="ghost small" data-a="calday" data-id="0">Lihat sebulan</button>':''}</div>
  ${donut(p)||'<small>Tidak ada pengeluaran. Pilih tanggal lain.</small>'}
  <div class="plist">${list.map(t=>`<div class="row"><span>${esc(t.type==='transfer'?'Transfer':catName(t.cat))}<br><small>${esc(t.note||NM[t.acc]||'')}</small></span><b class="${t.type==='masuk'?'in':t.type==='keluar'?'out':''}">${t.type==='masuk'?'+':t.type==='keluar'?'−':''}${rp(t.amount)}</b></div>`).join('')}
  ${bills.map(x=>`<div class="row"><span>${esc(x.name)}<br><small>Tagihan jatuh tempo</small></span><b>${rp(x.amount)}</b></div>`).join('')}</div></div>`}
function top3(){const d=CATS.map(c=>[c,sum('keluar',mon(),c)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,5);return d.map(([c,n],i)=>`<div class="row"><span>${['🥇','🥈','🥉'][i]||'▫️'} ${c}</span><b>${rp(n)}</b></div><div class="bar"><i class="rank" style="width:${n/d[0][1]*100}%"></i></div>`).join('')}
const banner=(cls,label,big,sub,p)=>`<div class="banner ${cls}"><div><small>${label}</small><b>${big}</b><small>${sub}</small></div>${p===undefined?'':`<span class="orb" style="--p:${Math.min(p,100)}"><span>${p}%</span></span>`}</div>`;

function budgetPage(){const L=budgetList(),lim=L.reduce((a,b)=>a+b.limit,0),used=L.reduce((a,b)=>a+sum('keluar',mon(),b.cat),0);
const rows=L.map(b=>{const u=sum('keluar',mon(),b.cat),p=Math.round(u/b.limit*100),st=p>=100?'o':p>=80?'w':'ok',i=b.cat.indexOf(' '),often=[1,2,3].filter(n=>sum('keluar',mon(n),b.cat)>b.limit).length>1;
return`<div class="drow bud ${st}"><span class="dcell dcat" data-l="Kategori"><span class="ico">${b.cat.slice(0,i)}</span><span>${esc(b.cat.slice(i+1))}${often?' <em class="w">sering lewat</em>':''}</span></span><span class="dcell r" data-l="Batas">${rp(b.limit)}</span><span class="dcell r" data-l="Terpakai">${rp(u)}</span><span class="dcell r strong" data-l="Sisa">${rp(b.limit-u)}</span><span class="dcell dbarc"><span class="bar"><i class="${st}" style="width:${Math.min(p,100)}%"></i></span><small>${p}%</small></span><span class="dcell dact">${acts('budget',b.id)}</span></div>`}).join('');
return banner('v','Sisa anggaran bulan ini',rp(lim-used),`Terpakai ${rp(used)} dari ${rp(lim)}`,lim?Math.round(used/lim*100):0)+addBtn('Anggaran','budget')+(L.length?`<section class="card dense"><div class="drow bud head"><span>Kategori</span><span class="r">Batas</span><span class="r">Terpakai</span><span class="r">Sisa</span><span>Pemakaian</span><span></span></div>${rows}</section>`:EMPTY('Belum ada anggaran','Atur batas belanja per kategori untuk memantau pengeluaranmu.'))}
function billPage(){const L=[...S.bill].sort((a,b)=>(a.paid==='lunas')-(b.paid==='lunas')||a.due.localeCompare(b.due)),open=L.filter(b=>b.paid!=='lunas');
const rows=L.map(b=>{const[c,l]=billState(b);return`<div class="drow bil ${c}"><span class="dcell" data-l="Jatuh tempo">${tgl(b.due)}</span><span class="dcell dcat" data-l="Tagihan">${esc(b.name)}<small> · ${b.repeat}</small></span><span class="dcell r" data-l="Nominal">${rp(b.amount)}</span><span class="dcell" data-l="Status"><em class="${c}">${l}</em></span><span class="dcell dact">${b.paid==='lunas'?'':btn('pay',I('check')+'Bayar',b.id,'','p')}${acts('bill',b.id)}</span></div>`}).join('');
return banner('p','Belum dibayar',rp(open.reduce((a,b)=>a+b.amount,0)),`${open.length} tagihan menunggu`)+addBtn('Tagihan','bill')+(L.length?`<section class="card dense"><div class="drow bil head"><span>Jatuh tempo</span><span>Tagihan</span><span class="r">Nominal</span><span>Status</span><span></span></div>${rows}</section>`:EMPTY('Belum ada tagihan','Tambahkan listrik, internet, atau langganan agar tidak terlewat.'))}

function goalPage(){const have=S.goal.reduce((a,g)=>a+g.saved,0),want=S.goal.reduce((a,g)=>a+g.target,0),icon=n=>/darurat/i.test(n)?'🛟':/libur|trip/i.test(n)?'🏝️':/rumah/i.test(n)?'🏡':/didik|sekolah|anak/i.test(n)?'🎓':'🎯';
return banner('t','Total terkumpul',rp(have),'dari '+rp(want),want?Math.round(have/want*100):0)+addBtn('Target','goal')+`<div class="grid">${S.goal.map((g,i)=>{const p=Math.min(100,Math.round(g.saved/g.target*100)),left=Math.max(0,g.target-g.saved);
return`<section class="goal g${i%3}"><div class="top"><span class="ico">${icon(g.name)}</span><b>${p}%</b></div><em class="ms${p>=100?' ok':''}">${ms(p)}</em><h2>${esc(g.name)}</h2><strong>${rp(g.saved)}</strong><small>dari ${rp(g.target)}</small><div class="bar"><i style="width:${p}%"></i></div><div class="miles">${[25,50,75,100].map(m=>`<span class="${p>=m?'hit':''}">${m}%</span>`).join('')}</div><small>${left?`Kurang ${rp(left)} · ± ${Math.ceil(left/g.monthly)} bulan lagi`:'Tercapai 🎉'} · ${tgl(g.deadline)}</small><div class="foot">${btn('save',I('plus')+'Setor',g.id,'','p')}${acts('goal',g.id)}</div></section>`}).join('')}</div>`+(S.goal.length?'':EMPTY('Belum ada target','Buat target seperti dana darurat atau liburan.'))}

function daily(){const cats=budgetList().map(b=>b.cat);
if(!cats.length)return`<section class="card daily"><small>Jatah harian</small><p class="lead">Atur anggaran dulu untuk melihat batas belanja per hari.</p>${addBtn('Anggaran','budget')}</section>`;
const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate()-now.getDate()+1,today=S.tx.filter(t=>t.type==='keluar'&&t.date===iso()&&cats.includes(t.cat)).reduce((a,t)=>a+t.amount,0),left=budgetList().reduce((a,b)=>a+b.limit-sum('keluar',mon(),b.cat),0),quota=Math.max(0,Math.floor((left+today)/days)),rest=quota-today,p=quota?Math.min(100,Math.round(today/quota*100)):today?100:0;
return`<section class="card daily${rest<0?' over':''}"><small>${rest<0?'Lewat jatah hari ini':'Masih bisa dipakai hari ini'}</small><strong>${money(Math.abs(rest))}</strong><div class="dbar" role="progressbar" aria-label="Jatah terpakai" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>${streak()?`<span class="streak">🔥 ${streak()} hari berturut-turut hemat</span>`:''}<small>Terpakai ${money(today)} dari ${money(quota)} · sisa ${days} hari bulan ini</small></section>`}

/* === Perkiraan & batalkan hapus === */
function projCard(total){const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate(),passed=now.getDate(),left=days-passed,rate=sum('keluar',mon())/passed,end=total-rate*left;
return`<section class="card proj"><small>Perkiraan saldo akhir bulan</small><strong>${S.hide?'¥ ••••••':rp(end)}</strong><small>Rata-rata belanja ${rp(rate)} per hari · ${left} hari lagi · belum termasuk pemasukan yang belum dicatat</small></section>`}
let undoBuf=null,undoT=0;
function undoToast(msg,buf){undoBuf=buf;const t=$('#toast');t.innerHTML=`${esc(msg)}<button type="button" class="undo" data-a="undo">Batalkan</button>`;t.className='on undo-on';clearTimeout(undoT);undoT=setTimeout(()=>{t.className='';undoBuf=null},5000)}
function doUndo(){if(!undoBuf)return;const{k,item}=undoBuf;undoBuf=null;clearTimeout(undoT);$('#toast').className='';if(S.gone)delete S.gone[item.id];item.u=Date.now();S[k].push(item);save();render();toast('Transaksi dikembalikan')}

/* === Fitur tambahan === */
const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
const KW=[['Makan',/makan|minum|kopi|nasi|ramen|bento|jajan|snack/],['Transportasi',/kereta|bus|bensin|grab|taksi|transport|parkir|ojek/],['Beras',/beras/],['Sabun',/sabun|sampo|deterjen|odol/],['Anak',/anak|susu|popok|mainan|sekolah/],['Jalan',/jalan|wisata|nonton|liburan/],['Belanja',/belanja|baju|sepatu|sayur/]];
function parseQuick(t){const m=[...t.matchAll(/(\d[\d.,]*)\s*(ribu|rb|k|juta|jt|man)?(?![a-z\d])/gi)].pop();if(!m)return null;
const mul={k:1e3,rb:1e3,ribu:1e3,jt:1e6,juta:1e6,man:1e4}[(m[2]||'').toLowerCase()],amount=Math.round(mul?parseFloat(m[1].replace(',','.'))*mul:+m[1].replace(/[.,]/g,''));
const note=t.replace(m[0],'').trim(),l=note.toLowerCase(),inc=[['Gaji',/gaji/],['Bonus',/bonus|thr/],['Freelance',/freelance/],['Usaha',/usaha|jualan/],['Hadiah',/hadiah|angpao/],['Pemasukan lain',/pemasukan|terima/]].find(x=>x[1].test(l)),out=KW.find(x=>x[1].test(l));
return amount>0?{type:inc?'masuk':'keluar',cat:inc?pickL(INC,inc[0]):pickL(CATS,out?out[0]:'Lainnya'),acc:/cash|tunai|dompet/.test(l)?'Dompet':/paypay|e-?wallet/.test(l)?'E-wallet':'Bank',amount,note}:null}
const quickBox=()=>`<section class="card qbox"><div class="qhead">${I('sparkle')}<div><h2>Catat cepat</h2><small>Ketik lalu Enter, misalnya “makan 800” atau “gaji 250rb”.</small></div></div><div class="qrow"><input id="qin" aria-label="Catat cepat" placeholder="makan 800" enterkeyhint="done"><label class="voicebtn strukbtn" aria-label="Catat dari foto struk" title="Foto struk">${I('camera')}<input type="file" id="qstruk" accept="image/*" hidden></label>${SR?'<button type="button" class="voicebtn" data-a="voice" aria-label="Catat dengan suara">'+I('mic')+'</button>':''}${btn('quickadd','Catat','','','p')}</div></section>`;
function streak(){const cats=budgetList().map(b=>b.cat);if(!cats.length||!S.tx.length)return 0;const first=S.tx.reduce((a,t)=>t.date<a?t.date:a,iso()),d=new Date(),q=budgetList().reduce((a,b)=>a+b.limit,0)/new Date(d.getFullYear(),d.getMonth()+1,0).getDate();let n=0;
for(let i=1;i<366;i++){const ds=iso(new Date(Date.now()-i*864e5));if(ds<first||S.tx.filter(t=>t.type==='keluar'&&t.date===ds&&cats.includes(t.cat)).reduce((a,t)=>a+t.amount,0)>q)break;n++}return n}
const recDate=r=>{const[y,m]=mon().split('-').map(Number);return mon()+'-'+String(Math.min(r.day,new Date(y,m,0).getDate())).padStart(2,'0')};
function recCard(){const L=S.rec||[];if(!L.length)return'';return`<section class="card"><h2>Transaksi rutin</h2>${L.map(r=>{const due=r.last!==mon()&&recDate(r)<=iso();return`<div class="row"><span>${esc(catName(r.cat)||r.note)}<br><small>${rp(r.amount)} · tiap tanggal ${r.day}${due?' · <b class="warnt">menunggu konfirmasi</b>':''}</small></span><span class="rowend">${due?btn('recok','Catat',r.id,'','p')+btn('recskip','Lewati',r.id,'','ghost'):''}${btn('del','Hapus',r.id,'rec','danger')}</span></div>`}).join('')}</section>`}
const wrapCard=()=>card('Rekap Duitku',`<p class="lead">Ringkasan seru bulanan atau tahunanmu, siap dibagikan.</p><div class="pills">${[[mon(1),'Bulan lalu'],[mon(),'Bulan ini'],[String(new Date().getFullYear()-1),'Tahun lalu']].map(([p,l])=>btn('wrap',l,p,'','ghost')).join('')}</div>`);
let slides=[],slide=0,wrapName='';
const modal=(title,body,actions,ic='')=>`<i class="grab"></i><div class="dhead">${ic?`<span class="dico">${I(ic)}</span>`:''}<b>${title}</b><button type="button" class="icon ghost" data-a="close" aria-label="Tutup">${I('x')}</button></div><div class="dbody">${body}</div>${actions?`<div class="act">${actions}</div>`:''}`;
function showDlg(h){const d=$('#dlg');d.innerHTML=h;if(!d.open)d.showModal()}
function drawSlide(){const[l,v,s]=slides[slide];showDlg(modal('Rekap Duitku',`<div class="wrap w${slide%3}"><small>${wrapName}</small><p>${l}</p><strong>${v}</strong><p>${s}</p><small>${slide+1} dari ${slides.length}</small></div>`,`${slide?btn('wprev','Kembali','','','ghost'):''}${slide<slides.length-1?btn('wnext','Lanjut','','','p'):btn('wshare',I('upload')+'Bagikan','','','p')}`,'chart'))}
function wrapped(p){const L=S.tx.filter(t=>t.date.startsWith(p));if(!L.length)return toast('Belum ada data di periode itu');
const tot=k=>L.filter(t=>t.type===k).reduce((a,t)=>a+t.amount,0),o=tot('keluar'),i=tot('masuk'),top=CATS.map(c=>[c,sum('keluar',p,c)]).sort((a,b)=>b[1]-a[1])[0],big=L.filter(t=>t.type==='keluar').sort((a,b)=>b.amount-a.amount)[0];
wrapName=p.length===4?p:new Date(p+'-01T00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'});
slides=[['Total pengeluaran',rp(o),`${L.length} transaksi tercatat`],['Kategori terbesar',top[1]?catName(top[0]):'-',rp(top[1])],['Sekali bayar terbesar',big?rp(big.amount):'-',big?esc(big.note||catName(big.cat)):''],[i>=o?'Berhasil disisihkan':'Selisih kurang',rp(Math.abs(i-o)),`Pemasukan ${rp(i)}`]];slide=0;drawSlide()}
function shareWrap(){const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,1080,1350);g.addColorStop(0,'#4338ca');g.addColorStop(1,'#9d174d');x.fillStyle=g;x.fillRect(0,0,1080,1350);x.fillStyle='#fff';x.font='800 64px sans-serif';x.fillText(wrapName,80,140);
slides.forEach(([l,v],i)=>{x.font='400 40px sans-serif';x.fillText(l,80,300+i*250);x.font='800 80px sans-serif';x.fillText(v,80,400+i*250,920)});
c.toBlob(b=>{const f=new File([b],'rekap-duitku.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(()=>{});else download(f.name,b,f.type)})}


/* === Gemini Vision AI (OCR struk akurat) === */
let geminiKey='';try{geminiKey=localStorage.duitku_gemini_key||''}catch{}
function saveGeminiKey(k){geminiKey=(k||'').trim();try{if(geminiKey)localStorage.duitku_gemini_key=geminiKey;else localStorage.removeItem('duitku_gemini_key')}catch{}}
async function readStrukGemini(dataUrl){
  if(!geminiKey)throw new Error('NO_KEY');
  const m=dataUrl.match(/^data:(image\/[^;]+);base64,(.+)$/);
  if(!m)throw new Error('IMG_ERR');
  const mimeType=m[1],b64=m[2];
  const catNames=CATS.map(c=>catName(c)).join(', ');
  const prompt=`Baca foto struk/resi belanja Jepang atau Indonesia ini dengan sangat akurat.
Kembalikan HANYA JSON murni tanpa markdown/backticks dengan format:
{"total":angka_bulat,"date":"YYYY-MM-DD","category":"pilih_satu","note":"nama_toko_dan_ringkasan_singkat","items":"daftar_singkat_item_dan_harga"}
Aturan:
- total: total akhir yang dibayar (TOTAL / 合計 / お会計 / Grand Total), bukan kembalian (お釣り) atau uang tunai (お預り). Angka bulat saja.
- date: tanggal transaksi di struk format YYYY-MM-DD. Jika tidak terbaca, kosongkan "".
- category: pilih SATU paling cocok dari daftar berikut: ${catNames}.
- note: nama toko + ringkasan singkat (misal "Ramen Shio + Ocha" atau "Belanja Seiyu").
- items: daftar item singkat dipisah koma (misal "Ramen ¥1350, Ocha ¥230").`;
  const url=`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`;
  const res=await fetch(url,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify({
      contents:[{parts:[{text:prompt},{inline_data:{mime_type:mimeType,data:b64}}]}],
      generationConfig:{temperature:0.1,response_mime_type:'application/json'}
    })
  });
  if(!res.ok){
    const errText=await res.text().catch(()=>'');
    throw new Error('API_'+res.status+'_'+errText.slice(0,120));
  }
  const j=await res.json();
  const txt=j?.candidates?.[0]?.content?.parts?.[0]?.text||'';
  const clean=txt.replace(/```json|```/g,'').trim();
  const parsed=JSON.parse(clean);
  return {
    amount:Math.round(+parsed.total||0),
    date:/^\d{4}-\d{2}-\d{2}$/.test(parsed.date||'')?parsed.date:'',
    category:parsed.category||'',
    note:parsed.note||'',
    items:parsed.items||''
  };
}
function showFullStruk(src){
  if(!src)return;
  let ov=document.getElementById('strukzoom');
  if(!ov){
    ov=document.createElement('div');
    ov.id='strukzoom';
    ov.className='strukzoom';
    ov.innerHTML='<button type="button" class="sz-close" aria-label="Tutup">✕</button><img alt="Foto resi utuh">';
    ov.onclick=()=>ov.classList.remove('open');
    document.body.appendChild(ov);
  }
  ov.querySelector('img').src=src;
  ov.classList.add('open');
}

/* Foto struk: hanya tersimpan di HP ini */
const idb=(mode,fn)=>new Promise((res,rej)=>{const o=indexedDB.open('duitku_struk',1);o.onupgradeneeded=()=>o.result.createObjectStore('s');o.onerror=rej;o.onsuccess=()=>{const t=o.result.transaction('s',mode),r=fn(t.objectStore('s'));t.oncomplete=()=>res(r.result);t.onerror=rej}});
async function struk(id){let src;try{src=await idb('readonly',s=>s.get(id))}catch{return toast('Foto tidak bisa dibuka di browser ini')}
showDlg(modal('Foto struk',src?`<div class="struk-wrap" onclick="showFullStruk('${src}')"><img class="struk-full" src="${src}" alt="Struk"></div>`:'<p class="lead">Belum ada foto. Foto hanya disimpan di HP ini.</p>',
`<label class="filebtn">${src?'Ganti foto':'Pilih atau ambil foto'}<input type="file" id="struk" data-tx="${id}" accept="image/*" hidden></label>${src?btn('strukdel','Hapus foto',id,'','danger'):''}`,'camera'))}
document.addEventListener('change',e=>{if(e.target.id!=='struk')return;const id=e.target.dataset.tx,f=e.target.files[0];if(f)compressPhoto(f).then(d=>idb('readwrite',s=>s.put(d,id))).then(()=>struk(id)).catch(()=>toast('Gagal menyimpan foto'))});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='qin')extra('quickadd');if(e.key==='Enter'&&e.target.id==='ask'){e.preventDefault();ask()}});

function extra(a,id){S.rec=S.rec||[];
if(a==='voice')return voice(),true;if(a==='ask')return ask(),true;
if(a==='quickadd'){const p=parseQuick($('#qin').value);if(p)form('tx',null,p);else toast('Tulis nominalnya, contoh: makan 800')}
else if(a==='addrec'){const t=S.tx.find(x=>x.id===id);if(t.type==='transfer')toast('Transfer belum bisa dijadikan rutin');else{S.rec.push({id:uid(),u:Date.now(),type:t.type,cat:t.cat,acc:t.acc,amount:t.amount,note:t.note,day:+t.date.slice(8),last:t.date.slice(0,7)});save();toast('Dijadikan rutin bulanan')}}
else if(a==='recok'||a==='recskip'){const r=S.rec.find(x=>x.id===id),tid='r'+r.id+mon();if(a==='recok'&&!S.tx.some(x=>x.id===tid))S.tx.push({id:tid,u:Date.now(),type:r.type,cat:r.cat,acc:r.acc,amount:r.amount,note:r.note,date:recDate(r)});r.last=mon();r.u=Date.now();save();render()}
else if(a==='wrap')wrapped(id);else if(a==='wnext'){slide++;drawSlide()}else if(a==='wprev'){slide--;drawSlide()}else if(a==='wshare')shareWrap();
else if(a==='struk')struk(id);else if(a==='strukdel')idb('readwrite',s=>s.delete(id)).then(()=>struk(id));
else return false;return true}

const QUICK=[['new','keluar','up','Pengeluaran'],['new','masuk','down','Pemasukan'],['new','transfer','transfer','Transfer'],['go','Tagihan','receipt','Tagihan'],['go','Target','target','Target'],['go','Anggaran','wallet','Anggaran'],['csv','','download','Ekspor'],['go','Laporan','chart','Laporan']];
const NAV=[['Ringkasan','home'],['Transaksi','list'],['Anggaran','wallet'],['Tagihan','receipt'],['Target','target'],['Laporan','chart']];
const SUB={Ringkasan:()=>new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'}),Transaksi:()=>'Semua catatan masuk & keluar',Anggaran:()=>'Batas belanja · '+new Date().toLocaleDateString('id-ID',{month:'long',year:'numeric'}),Tagihan:()=>'Jatuh tempo & pembayaran',Target:()=>'Tabungan menuju impianmu',Laporan:()=>'Analisis & tren keuangan',Setelan:()=>'Tampilan, keamanan & sinkron'};

const V={
Ringkasan(){
const left=budgetList().reduce((a,b)=>a+b.limit-sum('keluar',mon(),b.cat),0);
const total=ACC.reduce((a,x)=>a+bal(x),0);
const recent=[...S.tx].sort((a,b)=>b.date.localeCompare(a.date)||(b.u||0)-(a.u||0)).slice(0,5);
const lastTx=[...S.tx].sort((a,b)=>(b.u||0)-(a.u||0))[0];
const favs=(S.fav||[]).map(f=>`<button type="button" data-a="usefav" data-id="${f.id}" class="favbtn"><span>${f.type==='masuk'?'💰':'💸'}</span><small>${esc(f.note||catName(f.cat)||'Favorit')}</small><b>${rp(f.amount)}</b></button>`).join('')||'<small>Belum ada favorit. Simpan dari daftar transaksi dengan tombol ⭐.</small>';
const warns=budgetList().map(b=>{const u=sum('keluar',mon(),b.cat),p=u/b.limit*100;return p>=100?`⛔ ${catName(b.cat)} melebihi anggaran`:p>=80?`⚠️ ${catName(b.cat)} ${Math.round(p)}% terpakai`:null}).filter(Boolean);
const menu=QUICK.map(([a,i,ic,l])=>`<button type="button" data-a="${a}" data-id="${i}"><span class="qi">${I(ic)}</span>${l}</button>`).join('');
return`<section class="hero">
  <div class="hero-top"><small>Total saldo</small>${pill(online,online?'Online':'Offline')}</div>
  <button type="button" class="bal" data-v="${total}" data-a="hide" aria-pressed="${!!S.hide}" aria-label="${S.hide?'Tampilkan':'Sembunyikan'} total saldo">${S.hide?'¥ ••••••':rp(total)}</button>
  <div class="accs">${ACC.map(a=>`<button type="button" data-a="setbal" data-id="${a}" aria-label="Atur saldo ${NM[a]}"><span class="ai">${I(ACC_IC[a])}</span><small>${NM[a]}</small><b>${S.hide?'¥ ••••••':rp(bal(a))}</b></button>`).join('')}</div>
  <div class="flowrow">${[['Masuk bulan ini',sum('masuk',mon())],['Keluar bulan ini',sum('keluar',mon())],['Sisa anggaran',left]].map(([l,n])=>`<span><small>${l}</small><b>${money(n)}</b></span>`).join('')}</div>
</section>
${quickBox()}
<div class="sect">Menu cepat</div>
<div class="qgrid">${menu}</div>
${lastTx?`<div class="repeatrow">${btn('repeatlast',I('repeat')+'Ulangi transaksi terakhir','','','ghost')}</div>`:''}
${daily()}
${projCard(total)}
${recCard()}
${tipCard()}
${warns.length?`<section class="card warncard"><h2>Peringatan anggaran</h2>${warns.map(w=>`<div class="row"><span>${w}</span></div>`).join('')}</section>`:''}
<div class="grid">
  ${healthCard()}
  ${weekCard()}
  ${challengeCard()}
  ${recurCard()}
  ${card('Transaksi terbaru',miniRows(recent))}
  ${card('Arus kas 6 bulan',flow())}
  ${card('Pengeluaran bulan ini',donut())}
  ${card('Anggaran',budgets())}
  ${card('Tagihan terdekat',bills())}
  ${card('Target',goals())}
  ${card('Favorit',`<div class="favgrid">${favs}</div>`)}
  ${card('Catatan bersama',`<textarea id="quicknote" rows="3" placeholder="Tulis catatan untuk berdua…">${esc(S.note||'')}</textarea><div class="row"><small>Tersinkron ke HP lain</small>${btn('savenote','Simpan catatan','','','p')}</div>`)}
</div>`},
Transaksi:()=>`<div class="txtools">
  <div class="search">${I('search')}<input id="q" type="search" placeholder="Cari catatan, kategori, akun…" aria-label="Cari" value="${esc(q)}"></div>
  <div class="filters">
    <select id="ft" aria-label="Tipe">${['','masuk','keluar','transfer'].map(x=>`<option value="${x}" ${x===ftype?'selected':''}>${x?{masuk:'Pemasukan',keluar:'Pengeluaran',transfer:'Transfer'}[x]:'Semua tipe'}</option>`).join('')}</select>
    <select id="fm" aria-label="Bulan">${['<option value="">Semua bulan</option>',...Array.from({length:12},(_,i)=>{const m=mon(i);return`<option value="${m}" ${m===fm?'selected':''}>${new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'short',year:'numeric'})}</option>`})].join('')}</select>
    ${btn('selmode',selMode?'Selesai':'Pilih','','',selMode?'on':'ghost')}
    ${btn('csv',I('download')+'Ekspor','','','ghost')}
  </div>
  <div id="selbar" class="selbar">${selMode?selBar():''}</div>
</div>
<div id="tstats" class="tstats">${statsHtml(found())}</div>
<small class="txhint">${selMode?'Ketuk transaksi untuk memilih, lalu hapus sekaligus.':'Ketuk transaksi untuk ubah, hapus, atau jadikan favorit.'}</small>
<section class="card txlist${selMode?' selmode':''}" id="list">${txRows(found(),(q||ftype||fm)?noMatch():undefined)}</section>`,
Anggaran:budgetPage,Tagihan:billPage,Target:goalPage,
Laporan:()=>`<div class="grid">${askCard()}${wrapCard()}${card('Cetak laporan','<p class="lead">Ringkasan bulan ini dalam format cetak. Pilih “Simpan sebagai PDF” di jendela cetak.</p>'+btn('print',I('download')+'Cetak / PDF','','','p'))}${card('Insight',`<p class="lead">${insight()}</p>`)}${card('Rasio tabungan',gauge())}${card('Masuk vs keluar',bars())}${card('Ke mana uangmu pergi',donut())}${card('Juara pengeluaran',top3())}${card('Kalender',heat(),'wide')}${card('Kategori · 3 bulan terakhir',CATS.filter(c=>sum('keluar',mon(),c)+sum('keluar',mon(1),c)).map(c=>`<div class="row"><span>${c}</span><small>${[2,1,0].map(i=>rp(sum('keluar',mon(i),c))).join(' → ')}</small></div>`).join(''))}${card('Sumber pemasukan bulan ini',INC.filter(c=>sum('masuk',mon(),c)).map(c=>`<div class="row"><span>${c}</span><b class="in">${rp(sum('masuk',mon(),c))}</b></div>`).join(''))}</div>`,
Setelan(){
const grp=(h,b)=>`<section class="setgrp"><h2>${h}</h2><div class="setbox">${b}</div></section>`;
const item=(t,sub,ctl,stack)=>`<div class="setitem${stack?' stack':''}"><div class="settxt"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${ctl}</div>`;
const seg=(a,list,cur,label)=>`<div class="sseg" role="group" aria-label="${label}">${list.map(([v,l])=>`<button type="button" data-a="${a}" data-id="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
const bgPick=Object.keys(PIN_BGS).map(k=>`<button type="button" data-a="pinbg" data-id="${k}" class="bgswatch ${!pinPhoto&&pinBg===k?'on':''}" style="background:${PIN_BGS[k]}" aria-label="Latar ${k}"></button>`).join('');
return`<div class="setpage">`
+grp('Tampilan',item('Tema','',seg('theme',[['terang','Terang'],['gelap','Gelap'],['sistem','Ikuti HP']],S.theme,'Tema'),1)
+item('Ukuran tampilan','',seg('size',[['0.9','Kecil'],['1','Normal'],['1.15','Besar'],['1.3','Ekstra']],S.size||'1','Ukuran tampilan'),1)
+item('Kerapatan','',seg('compact',[['','Lega'],['1','Ringkas']],S.compact||'','Kerapatan'),1))
+grp('Privasi & keamanan',item('Sembunyikan saldo',S.hide?'Total dan saldo per akun disembunyikan, angka lain tetap tampil':'Total dan saldo per akun ditampilkan',btn('hide',I(S.hide?'eye':'eyeoff')+(S.hide?'Tampilkan':'Sembunyikan'),'','','ghost'))
+item('PIN 4 digit',pin?'Aktif · terkunci otomatis 5 menit setelah tidak dibuka':'Belum diatur · kunci layar aplikasi',`<div class="setbtns">${pin?btn('changepin','Ganti','','','ghost')+btn('removepin','Hapus','','','danger'):btn('setpin','Atur PIN','','','p')}</div>`)
+item('Sidik jari / Face ID',!bioOK()?'Tidak didukung di browser ini. Buka lewat https di HP.':!pin?'Atur PIN dulu, lalu aktifkan sidik jari atau Face ID.':bioId?'Aktif di HP ini. PIN tetap jadi cadangan.':'Buka cepat dengan sidik jari atau Face ID. Data biometrik tetap di perangkat ini.',!bioOK()?'':!pin?btn('setpin','Atur PIN','','','p'):bioId?btn('biooff','Matikan','','','danger'):btn('bioon','Aktifkan','','','ghost'))
+item('Pesan di layar kunci','',`<div class="setinput"><input id="pinmsg" aria-label="Pesan di layar kunci" value="${esc(pinMsg)}" placeholder="Contoh: Untuk kita berdua">${btn('savepinmsg','Simpan','','','ghost')}</div>`,1)
+item('Latar layar kunci','Pilih warna atau foto dari galeri',`<div class="bgrow">${bgPick}</div>${pinPhoto?`<div class="photoprev" style="background-image:url('${pinPhoto}')"></div>`:''}<div class="setbtns"><label class="filebtn">${pinPhoto?'Ganti foto':'Pilih foto'}<input type="file" id="pinphoto" accept="image/*" hidden></label>${pinPhoto?btn('clearphoto','Hapus foto','','','ghost'):''}</div>`,1))
+grp('Sinkronisasi 2 HP',`<div class="setitem"><div class="settxt"><b>Status</b><small id="st">${esc(status)}</small></div></div>`
+(code?item('Kode sinkron','Rahasiakan kode ini',`<div class="setinput"><input id="synccode" aria-label="Kode sinkron" readonly value="${esc(code)}" onclick="this.select()">${btn('copycode','Salin','','','ghost')}</div><div class="setbtns">${btn('syncnow','Sinkron sekarang','','','p')}${btn('unlink','Putuskan','','','danger')}</div>`,1)
:item('HP pertama','Buat kode untuk dibagikan',btn('newcode','Buat kode','','','p')))
+item('HP kedua','Tempel kode dari HP pertama. Data di HP ini akan diganti.',`<div class="setinput"><input id="code" aria-label="Kode sinkron" placeholder="Tempel kode">${btn('join','Gabung','','','ghost')}</div>`,1))
+grp('Kategori pengeluaran',`<div class="setitem stack"><div class="setinput"><input id="newcat-exp" aria-label="Nama kategori pengeluaran" placeholder="🍕 Jajan">${btn('catadd','Tambah','','exp','p')}</div>${chipsList(CATS,'exp')}<small>Tulis emoji di depan nama, misalnya 🍕 Jajan. Tanpa emoji dipakai 🏷️.</small></div>`)
+grp('Kategori pemasukan',`<div class="setitem stack"><div class="setinput"><input id="newcat-inc" aria-label="Nama kategori pemasukan" placeholder="🎁 Hadiah">${btn('catadd','Tambah','','inc','p')}</div>${chipsList(INC,'inc')}</div>`)
+grp('AI Gemini (Scan Resi)',item('API Key Gemini',geminiKey?'Aktif · scan foto resi memakai Gemini Vision AI (sangat akurat)':'Opsional · masukkan API key Google AI Studio agar scan struk lebih akurat',`<div class="setinput"><input id="geminikey" type="password" aria-label="Gemini API Key" value="${esc(geminiKey)}" placeholder="AIza...">${btn('savegemini','Simpan','','','p')}</div><div class="setbtns">${geminiKey?btn('delgemini','Hapus key','','','danger'):''}</div>`,1))
+grp('Otomasi & data',item('Pengingat tagihan',S.remind?'Aktif · notifikasi H-3 sampai hari jatuh tempo':'Notifikasi H-3 sebelum jatuh tempo',btn('remind',S.remind?'Matikan':'Aktifkan','','',S.remind?'ghost':'p'))
+item('Impor CSV','Mutasi bank atau file ekspor Duitku. Kolom: tanggal, nominal atau debit/kredit, catatan.',`<label class="filebtn">${I('upload')}Pilih file<input type="file" id="importcsv" accept=".csv,text/csv" hidden></label>`))
+grp('Data',item('Cadangan','Simpan salinan data ke file',btn('backup',I('download')+'Unduh','','','ghost'))
+item('Pulihkan','Ambil data dari file cadangan',`<label class="filebtn">${I('upload')}Pilih file<input type="file" id="restore" accept=".json,application/json" hidden></label>`))
+grp('Zona berbahaya',item('Hapus semua data','Transaksi, anggaran, tagihan, dan target',btn('wipe','Hapus','','','danger')))
+`</div>`}};

let lastPage='',lastTotal=null;
function render(vt){
/* Pindah tab: animasi crossfade lewat View Transitions API (jika didukung) */
if(vt!==false&&document.startViewTransition&&page!==lastPage){
  const tr=document.startViewTransition(()=>render(false));
  /* transisi bisa dibatalkan jika DOM berubah saat animasi: itu wajar, jangan jadi error */
  [tr.ready,tr.finished,tr.updateCallbackDone].forEach(p=>p&&p.catch(()=>{}));
  return}
theme();
$('#nav').innerHTML=`<div class="brand"><span class="logo">D</span><div><b>Duitku</b><small>Keuangan pribadi</small></div></div>`
  +NAV.map(([k,ic])=>`<button type="button" data-a="go" data-id="${k}" ${k===page?'aria-current="page"':''}>${I(ic)}<span>${k}</span></button>`).join('')
  +`<div class="navfoot">${pill(online,online?'Tersambung':'Offline')}</div>`;
const changed=page!==lastPage;lastPage=page;
$('#main').innerHTML=`<header><div class="htitle"><small>${SUB[page]()}</small><h1>${page}</h1></div><div class="hact"><button type="button" class="icon" data-a="gsearch" aria-label="Cari di semua data">${I('search')}</button><button type="button" class="icon" data-a="go" data-id="Setelan" aria-label="Setelan" ${page==='Setelan'?'aria-current="page"':''}>${I('sliders')}</button></div></header><div class="page${changed?' enter':''}">${V[page]()}</div>`;countUp();remindCheck();if(changed)ticks();
}

const F={budget:[['cat','Kategori',CATS],['limit','Batas per bulan','number']],bill:[['name','Nama tagihan','text'],['amount','Nominal (¥)','number'],['due','Jatuh tempo','date'],['repeat','Pengulangan',['bulanan','sekali']]],
goal:[['name','Nama (dana darurat, liburan, rumah, pendidikan)','text'],['target','Target (¥)','number'],['saved','Terkumpul (¥)','number'],['monthly','Setoran per bulan (¥)','number'],['deadline','Tenggat','date']]};
function payBill(id,acc){
  const x=S.bill.find(x=>x.id===id);
  if(!x||x.paid==='lunas')return;
  const u=Date.now();
  /* catat transaksi pengeluaran */
  S.tx=S.tx.filter(t=>t.id!=='pay-'+id);
  S.tx.push({id:'pay-'+id,u,date:iso(),type:'keluar',cat:lainnya(),amount:x.amount,note:x.name,acc,to:''});
  /* jika bulanan, buat tagihan bulan berikutnya */
  if(x.repeat==='bulanan'){
    const[y,m,d]=x.due.split('-').map(Number),day=x.day||d;
    const nextDue=iso(new Date(y,m,Math.min(day,new Date(y,m+1,0).getDate())));
    S.bill.push({...x,id:uid(),u,day,paid:'belum',due:nextDue});
  }
  /* tagihan yang sudah dibayar dihapus dari daftar */
  S.gone=S.gone||{};
  S.gone[id]=u;
  S.bill=S.bill.filter(b=>b.id!==id);
  toast('Lunas · tercatat dari '+NM[acc]);
}
function download(name,text,type){const l=document.createElement('a');l.href=URL.createObjectURL(new Blob([text],{type}));l.download=name;l.click()}
function restore(text){let d;try{d=JSON.parse(text)}catch{}if(!d||!d.open)return toast('File cadangan tidak valid');const need=['tx','budget','bill','goal'];if(!need.every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x.id==='string')))return toast('File cadangan tidak valid');if(!Array.isArray(d.fav))d.fav=[];const u=Date.now();K.forEach(k=>{const src=d[k]||[];S[k]=merge({...S,[k]:S[k]||[]},{...S,[k]:src.map(x=>({...x,u}))})[k]});need.concat(['fav']).forEach(k=>(d[k]||[]).forEach(x=>delete S.gone?.[x.id]));K.forEach(k=>{const ids=new Set((S[k]||[]).map(x=>x.id));(d[k]||[]).forEach(x=>{if(!ids.has(x.id))S[k].push({...x,u})})});S.open=d.open;S.openU=u;if(d.note!=null){S.note=d.note;S.noteU=u}save();render();toast('Data dipulihkan')}

/* Preferensi terakhir (mempermudah input berikutnya) */
let lastPref={acc:'Dompet',cat:CATS[0],type:'keluar'};
try{lastPref={...lastPref,...JSON.parse(localStorage.duitku_last)}}catch{}

function txForm(id,pre={}){const d=$('#dlg'),o=id?S.tx.find(x=>x.id===id):pre;if(id&&!o)return;
const base=id?o:{type:lastPref.type||'keluar',cat:lastPref.cat||CATS[0],acc:lastPref.acc||'Dompet',to:'Bank',date:iso(),note:'',amount:''};
const f={...base,...pre,amount:String((pre.amount??o?.amount)??'')};
const chip=(k,v,l=v)=>`<button type="button" data-p="${k}" data-v="${v}" aria-pressed="${f[k]===v}">${l}</button>`;
const draw=()=>{const L=f.type==='masuk'?INC:CATS;if(f.type!=='transfer'&&!L.includes(f.cat))f.cat=L[0];const y=iso(new Date(Date.now()-864e5));
d.innerHTML=`<i class="grab"></i><div class="dhead"><span class="dico">${I('list')}</span><b>${id?'Ubah transaksi':'Catat transaksi'}</b><button type="button" class="icon ghost" data-a="close" aria-label="Tutup">${I('x')}</button></div>
<div class="dbody">
${pendingStruk&&!id?'<div class="struk-wrap" data-a="zoomstruk" title="Ketuk untuk perbesar foto resi"><div class="struk-cap"><span>Foto Resi (Utuh)</span><small>Ketuk untuk perbesar 🔍</small></div><img class="struk-full" src="'+pendingStruk+'" alt="Foto struk"></div>':''}
<div class="sseg">${chip('type','keluar','Pengeluaran')}${chip('type','masuk','Pemasukan')}${chip('type','transfer','Transfer')}</div>
<output class="amt ${f.type}" aria-live="polite">¥${(+f.amount||0).toLocaleString('en-US')}</output>
${f.type==='transfer'?'':`<div class="cats">${L.map(c=>{const i=c.indexOf(' ');return chip('cat',c,`<span>${c.slice(0,i)}</span>${c.slice(i+1)}`)}).join('')}</div>`}
<div class="chips"><small>${f.type==='transfer'?'Dari akun':'Akun'}</small>${ACC.map(a=>chip('acc',a,NM[a])).join('')}</div>
${f.type==='transfer'?`<div class="chips"><small>Ke akun</small>${ACC.map(a=>chip('to',a,NM[a])).join('')}</div>`:''}
<div class="chips"><small>Tanggal</small>${chip('date',iso(),'Hari ini')}${chip('date',y,'Kemarin')}<input type="date" id="fd" aria-label="Tanggal" value="${f.date}"></div>
<input id="fn" class="note" placeholder="Catatan (opsional)" aria-label="Catatan" value="${esc(f.note)}">
<div class="quickamt">${[500,1000,2000,5000].map(n=>`<button type="button" data-p="qa" data-v="${n}">+¥${n.toLocaleString()}</button>`).join('')}</div>
<div class="pad">${['1','2','3','4','5','6','7','8','9','00','0','⌫'].map(n=>`<button type="button" data-p="key" data-v="${n}" aria-label="${n==='⌫'?'Hapus angka':n}">${n}</button>`).join('')}</div>
</div>
<div class="act"><button type="button" data-a="close">Batal</button><button type="button" class="p" data-p="ok">Simpan</button></div>`};
const key=n=>{f.amount=n==='⌫'?f.amount.slice(0,-1):(f.amount+n).replace(/^0+/,'').slice(0,10);draw()};
const ok=()=>{if(!(+f.amount>0))return toast('Isi nominalnya dulu');if(f.type==='transfer'&&f.acc===f.to)return toast('Akun asal dan tujuan harus berbeda');const v={type:f.type,cat:f.type==='transfer'?'':f.cat,acc:f.acc,to:f.to,date:f.date||iso(),note:f.note,amount:+f.amount,u:Date.now()};const nid=id||uid(),cur=S.tx.find(x=>x.id===id);if(cur)Object.assign(cur,v);else S.tx.push({id:nid,...v});if(id)delete S.gone?.[id];
/* simpan preferensi terakhir */
if(!id){lastPref={acc:v.acc,cat:v.cat||lastPref.cat,type:v.type};try{localStorage.duitku_last=JSON.stringify(lastPref)}catch{}}
save();if(pendingStruk&&!id){const p=pendingStruk;pendingStruk=null;idb('readwrite',s=>s.put(p,nid)).catch(()=>{})}d.close();render();toast('Tersimpan ✨')};
d.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const{p,v}=b.dataset;if(p==='ok')return ok();if(p==='key')return key(v);if(p==='qa'){f.amount=String(+f.amount+(+v));return draw()}f[p]=v;draw()};
d.oninput=e=>{if(e.target.id==='fn')f.note=e.target.value;if(e.target.id==='fd')f.date=e.target.value};
d.onkeydown=e=>{if(e.target.tagName==='INPUT')return;if(/^[0-9]$/.test(e.key))key(e.key);if(e.key==='Backspace')key('⌫')};
d.onclose=()=>{pendingStruk=null;d.onclick=d.oninput=d.onkeydown=null};draw();d.showModal()}

function form(k,id,pre={}){if(k==='tx')return txForm(id,pre);const o=id?S[k].find(x=>x.id===id):pre,d=$('#dlg');
const H={budget:['wallet','Anggaran'],bill:['receipt','Tagihan'],goal:['target','Target']}[k],big={budget:'limit',bill:'amount',goal:'target'}[k],QA=[1000,5000,10000];
const qadd=n=>`<div class="qadd">${QA.map(v=>`<button type="button" data-q="${n}" data-v="${v}">+${v.toLocaleString('en-US')}</button>`).join('')}</div>`;
d.innerHTML=`<form class="dform"><i class="grab"></i><div class="dhead"><span class="dico">${I(H[0])}</span><b>${id?'Ubah':'Tambah'} ${H[1].toLowerCase()}</b><button type="button" class="icon ghost" data-a="close" aria-label="Tutup">${I('x')}</button></div>
<div class="dbody">${F[k].map(([n,l,t])=>{if(Array.isArray(t)){const sel=o[n]??t[0];return`<fieldset><legend>${l}</legend><div class="pick ${n}">${t.map(v=>`<label><input type="radio" name="${n}" value="${v}" ${sel===v?'checked':''}><span>${v}</span></label>`).join('')}</div></fieldset>`}
return`<label class="field ${n===big?'big':''}">${l}<input name="${n}" type="${t}" value="${esc(o[n]??(t==='date'?iso():''))}" required ${t==='number'?`min="${n==='saved'?0:1}" inputmode="numeric" placeholder="0"`:''}></label>${t==='number'?qadd(n):''}${k==='goal'&&n==='name'?`<div class="qadd wrapchips">${['Dana darurat','Liburan','Rumah','Pendidikan'].map(v=>`<button type="button" data-q="name" data-v="${v}">${v}</button>`).join('')}</div>`:''}`}).join('')}</div>
<div class="act"><button type="button" data-a="close">Batal</button><button class="p">Simpan</button></div></form>`;
d.firstChild.addEventListener('click',e=>{const q=e.target.closest('[data-q]');if(!q)return;const i=d.querySelector(`[name="${q.dataset.q}"]`);i.value=q.dataset.q==='name'?q.dataset.v:(+i.value||0)+ +q.dataset.v});
d.firstChild.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));F[k].forEach(f=>{if(f[2]==='number')v[f[0]]=+v[f[0]]});if(k==='budget'&&S.budget.some(x=>x.cat===v.cat&&x.id!==id))return toast('Kategori ini sudah punya anggaran. Ubah yang lama');if(k==='bill'){v.day=+v.due.slice(8);if(!id)v.paid='belum'}v.u=Date.now();const cur=S[k].find(x=>x.id===id);if(cur)Object.assign(cur,v);else S[k].push({id:id||uid(),...v});if(id)delete S.gone?.[id];save();d.close();render();toast('Tersimpan')};
d.showModal()}

/* === Fitur 2027: skor kesehatan, pengeluaran berulang, input suara, Tanya Duitku (lokal) === */
function health(){
  const m=mon(),inc=sum('masuk',m),out=sum('keluar',m),today=iso(),L=budgetList();
  const rate=inc?(inc-out)/inc:0;
  const pSave=Math.round(Math.min(1,Math.max(0,rate/.2))*40);
  const okB=L.filter(b=>sum('keluar',m,b.cat)<=b.limit).length;
  const pBud=L.length?Math.round(okB/L.length*30):0;
  const over=S.bill.filter(b=>b.paid!=='lunas'&&b.due<today).length;
  const pBill=Math.max(0,30-over*10);
  const score=pSave+pBud+pBill;
  const label=score>=80?'Sehat 💪':score>=60?'Cukup baik':'Perlu perhatian';
  const parts=[
    ['Tabungan',pSave,40,inc?'Sisihkan 20% pemasukan untuk nilai penuh':'Catat pemasukan bulan ini dulu'],
    ['Anggaran',pBud,30,L.length?(okB<L.length?`${L.length-okB} anggaran terlewat`:'Semua anggaran aman'):'Atur anggaran untuk menilai ini'],
    ['Tagihan',pBill,30,over?`${over} tagihan telat bayar`:'Tidak ada tagihan telat']
  ];
  return{score,label,parts};
}
const healthCard=()=>{const h=health();return`<section class="card health"><div class="hring" style="--p:${h.score}" role="img" aria-label="Skor ${h.score} dari 100"><span data-tick="${h.score}">${h.score}</span></div><div class="hparts"><div><small>Skor kesehatan keuangan</small><h2>${h.label}</h2></div>${h.parts.map(([l,v,max,tip])=>`<div class="hpart"><span>${l}<small class="hp-tip">${tip}</small></span><div class="bar"><i style="width:${v/max*100}%"></i></div><small>${v}/${max}</small></div>`).join('')}</div></section>`};

/* Pengeluaran berulang: catatan sama, satu kali per bulan, nominal hampir sama (±10%), minimal 3 bulan */
function recurring(){
  const M=[5,4,3,2,1,0].map(mon),g={};
  S.tx.forEach(t=>{if(t.type!=='keluar'||!t.note)return;const k=t.note.trim().toLowerCase(),mo=t.date.slice(0,7);
    g[k]=g[k]||{name:t.note.trim(),cat:t.cat,byM:{}};(g[k].byM[mo]=g[k].byM[mo]||[]).push(t.amount)});
  return Object.values(g).map(o=>{
    const ms=M.filter(m=>o.byM[m]);
    if(ms.length<3||ms.some(m=>o.byM[m].length>1))return null;
    const amts=ms.map(m=>o.byM[m][0]).sort((a,b)=>a-b),med=amts[Math.floor(amts.length/2)];
    if(amts.some(a=>Math.abs(a-med)>med*.1))return null;
    return{name:o.name,cat:o.cat,amount:med,n:ms.length};
  }).filter(Boolean).sort((a,b)=>b.amount-a.amount).slice(0,6);
}
const recurCard=()=>{const L=recurring();return card('Pengeluaran berulang',L.length?`<p class="lead">Terdeteksi dari catatanmu · perkiraan ${rp(L.reduce((a,x)=>a+x.amount,0))} per bulan</p>`+L.map(x=>`<div class="mrow"><span class="txico keluar">${emo(x.cat)}</span><div class="txinfo"><b>${esc(x.name)}</b><small>${x.n} bulan berturut · ${esc(catName(x.cat))}</small></div><b class="out">−${rp(x.amount)}</b></div>`).join(''):EMPTY('Belum terdeteksi','Muncul jika ada pengeluaran yang berulang minimal 3 bulan.'))};

/* Tanya Duitku: pencocokan kata kunci di HP ini (bukan AI jaringan, tanpa internet) */
function tanya(t){
  const bulanLalu=/bulan lalu|bulan kemarin|kemarin bulan/.test(t),mingguIni=/minggu ini|7 hari/.test(t);
  const m=bulanLalu?mon(1):mon(),pm=mon(bulanLalu?2:1),lbl=bulanLalu?'bulan lalu':'bulan ini';
  const h=health(),L=budgetList(),total=ACC.reduce((x,y)=>x+bal(y),0),open=S.bill.filter(b=>b.paid!=='lunas');
  const cur=sum('keluar',m),prev=sum('keluar',pm),inc=sum('masuk',m);
  if(mingguIni&&!/tagihan|saldo/.test(t)){
    const d=n=>iso(new Date(Date.now()-n*864e5)),w=(x,y)=>S.tx.filter(z=>z.type==='keluar'&&z.date>d(x)&&z.date<=d(y)).reduce((q,z)=>q+z.amount,0),now=w(7,0),old=w(14,7);
    return `Pengeluaran 7 hari terakhir ${rp(now)}${old?`, 7 hari sebelumnya ${rp(old)} (${now>old?'naik':'turun'} ${Math.abs(Math.round((now-old)/old*100))}%)`:''}.`;
  }
  /* kategori: dari nama kategori atau dari sinonim (misalnya "kopi" → Makan, "grab" → Transportasi) */
  const kw=KW.find(([,re])=>re.test(t));
  const cat=CATS.find(c=>{const k=catName(c).toLowerCase().split(/[\s&]+/)[0];return k.length>2&&t.includes(k)})||(kw&&CATS.find(c=>catName(c).toLowerCase().includes(kw[0].toLowerCase())));
  if(cat){const a=sum('keluar',m,cat),b=sum('keluar',pm,cat);return `${catName(cat)} ${lbl} ${rp(a)}, ${bulanLalu?'sebulan sebelumnya':'bulan lalu'} ${rp(b)}${b?` (${a>b?'naik':'turun'} ${Math.abs(Math.round((a-b)/b*100))}%)`:''}.`}
  if(/terbesar|paling besar|paling banyak/.test(t)){const top=CATS.map(c=>[c,sum('keluar',m,c)]).sort((x,y)=>y[1]-x[1])[0];return top[1]?`Pengeluaran terbesar ${lbl} ada di ${catName(top[0])}, ${rp(top[1])}.`:`Belum ada pengeluaran ${lbl}.`}
  if(/saldo|total uang|uangku/.test(t))return `Total saldo semua akun ${rp(total)}.`;
  if(/tabung|menabung|ditabung/.test(t))return inc?`Kamu menyisihkan ${Math.max(0,Math.round((inc-cur)/inc*100))}% dari pemasukan ${lbl} (${rp(Math.max(0,inc-cur))}).`:`Belum ada pemasukan ${lbl}.`;
  if(/skor|sehat/.test(t))return `Skor kesehatanmu ${h.score}/100 · ${h.label}. ${h.parts.map(p=>p[3]).join('. ')}.`;
  if(/tagihan|bayar|jatuh tempo/.test(t))return open.length?`${open.length} tagihan belum lunas, totalnya ${rp(open.reduce((x,y)=>x+y.amount,0))}.`:'Tidak ada tagihan yang belum lunas. 🎉';
  if(/anggaran|sisa|budget/.test(t)){if(!L.length)return 'Kamu belum mengatur anggaran.';const left=L.reduce((x,b)=>x+b.limit-sum('keluar',m,b.cat),0),over=L.filter(b=>sum('keluar',m,b.cat)>b.limit).map(b=>catName(b.cat));return `Sisa anggaran ${lbl} ${rp(left)}.${over.length?` Terlewat: ${over.join(', ')}.`:' Semua masih di bawah batas.'}`}
  if(/masuk|pemasukan|gaji|income/.test(t))return `Pemasukan ${lbl} ${rp(inc)}.`;
  if(/keluar|pengeluaran|habis|belanja/.test(t))return `Pengeluaran ${lbl} ${rp(cur)}, ${bulanLalu?'sebulan sebelumnya':'bulan lalu'} ${rp(prev)}.`;
  return 'Coba tanya begini: “makan bulan lalu”, “pengeluaran minggu ini”, “kategori terbesar”, “kopi”, “sisa anggaran”, “tagihan belum bayar”, “saldo”, atau “skor kesehatan”.';
}
function ask(){const i=$('#ask'),o=$('#askout');if(!i||!o)return;const t=i.value.trim().toLowerCase();if(!t)return toast('Tulis pertanyaanmu dulu');o.textContent=tanya(t);o.hidden=false}
const askCard=()=>card('Tanya Duitku',`<p class="lead">Tanya pakai kalimat biasa. Jawaban dihitung di HP ini, tanpa internet.</p><div class="qrow"><input id="ask" type="search" aria-label="Tanya keuanganmu" placeholder="Misal: pengeluaran makan bulan ini" enterkeyhint="send"><button type="button" class="p" data-a="ask">Tanya</button></div><div id="askout" class="askout" aria-live="polite" hidden></div>`,'wide');

/* Input suara (Web Speech API, bahasa Indonesia). Hasil langsung masuk ke "Catat cepat". */
function voice(){
  if(!SR)return toast('Perangkat ini belum mendukung input suara');
  const r=new SR(),b=document.querySelector('.voicebtn');
  r.lang='id-ID';r.interimResults=false;r.maxAlternatives=1;
  r.onstart=()=>b&&b.classList.add('rec');
  r.onresult=e=>{const t=e.results[0][0].transcript,qi=$('#qin');if(qi){qi.value=t;extra('quickadd')}};
  r.onerror=e=>toast(({'not-allowed':'Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser.','service-not-allowed':'Izin mikrofon ditolak. Izinkan mikrofon di pengaturan browser.','no-speech':'Tidak ada suara terdengar, coba lagi.','network':'Pengenalan suara butuh koneksi internet.','audio-capture':'Mikrofon tidak ditemukan.','language-not-supported':'Bahasa Indonesia belum didukung di browser ini.'})[e.error]||'Suara tidak terbaca, coba lagi.');
  r.onend=()=>b&&b.classList.remove('rec');
  try{r.start();toast('Silakan bicara, misal: makan 800')}catch{toast('Mikrofon tidak bisa dipakai')}
}

/* Catat dari foto struk: foto dikecilkan, dibaca OCR lokal (Tesseract, dimuat saat dibutuhkan) untuk menebak nominal & kategori */
let pendingStruk=null;
function loadOCR(){return window.Tesseract?Promise.resolve():new Promise((res,rej)=>{const sc=document.createElement('script');sc.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';sc.onload=res;sc.onerror=()=>rej(new Error('ocr'));document.head.appendChild(sc)})}
async function readStruk(src){await loadOCR();const r=await Promise.race([Tesseract.recognize(src,'eng'),new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),30000))]);return r.data.text||''}
function guessTotal(t){let best=null,all=[];for(const ln of t.split('\n')){const ms=[...ln.matchAll(/\d[\d.,]*/g)].map(m=>+m[0].replace(/[.,]/g,'')).filter(n=>n>0&&n<1e7);if(!ms.length)continue;all.push(...ms);if(/total|jumlah|grand|bayar|amount|合計|¥|jpy/i.test(ln))best=ms[ms.length-1]}return best??(all.length?Math.max(...all):0)}
function guessCat(t){const l=t.toLowerCase();return /ramen|restoran|restaurant|cafe|kopi|coffee|sushi|bento|food|makan|bar\b/.test(l)?'Makan':/kereta|taxi|taksi|suica|icoca|parkir|bensin|gas|jr|metro/.test(l)?'Transportasi':/mart|konbini|drug|daiso|supermarket|store|shop/.test(l)?'Belanja':'Lainnya'}
document.addEventListener('change',e=>{if(e.target.id!=='qstruk')return;const f=e.target.files[0];e.target.value='';if(!f)return;
  compressPhoto(f).then(async d=>{
    pendingStruk=d;
    let pre={type:'keluar'};
    if(geminiKey){
      toast('Membaca resi dengan Gemini AI… ✨');
      try{
        const ai=await readStrukGemini(d);
        if(ai.amount>0)pre.amount=ai.amount;
        if(ai.date)pre.date=ai.date;
        if(ai.category)pre.cat=pickL(CATS,ai.category);
        if(ai.note||ai.items)pre.note=[ai.note,ai.items?'('+ai.items+')':''].filter(Boolean).join(' ');
        txForm(null,pre);
        toast(ai.amount?'Gemini AI ✓ ¥'+ai.amount.toLocaleString('en-US'):'Gemini AI: isi nominal manual');
        return;
      }catch(err){
        console.warn('Gemini fallback to OCR:',err);
        toast('Gemini gagal, mencoba OCR lokal…');
      }
    }else{
      toast('Membaca struk… sebentar ya');
    }
    let t='',g=0;
    try{t=await readStruk(d);g=guessTotal(t)}catch{}
    if(t)pre.cat=pickL(CATS,guessCat(t));
    if(g)pre.amount=g;
    txForm(null,pre);
    toast(g?'Nominal terbaca ¥'+g.toLocaleString('en-US')+', cek lagi ya':'Nominal tidak terbaca, isi manual');
  }).catch(()=>{pendingStruk=null;toast('Foto tidak bisa dibuka')})});

/* === Gestur & animasi 2027 === */
/* Angka naik dari 0 ke nilai akhirnya (data-tick, data-suf) */
function ticks(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('[data-tick]').forEach(el=>{const to=+el.dataset.tick,suf=el.dataset.suf||'',t0=performance.now(),dur=900;const st=t=>{const k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,4);el.textContent=Math.round(to*e)+suf;if(k<1)requestAnimationFrame(st)};requestAnimationFrame(st)})}
/* Konfeti saat target mencapai 25/50/75/100% (dihormati: tidak tampil jika pengguna minta gerak dikurangi) */
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cols=['#0f6fae','#0f8f6a','#f5c85c','#ff8a75','#6ab7ff'],host=document.createElement('div');
  host.className='confetti';host.setAttribute('aria-hidden','true');
  for(let i=0;i<70;i++){const s=document.createElement('i');s.style.left=Math.random()*100+'%';s.style.background=cols[i%cols.length];s.style.animationDelay=(Math.random()*.25)+'s';s.style.setProperty('--dx',(Math.random()*240-120)+'px');s.style.setProperty('--r',(Math.random()*720-360)+'deg');host.appendChild(s)}
  document.body.appendChild(host);setTimeout(()=>host.remove(),2800);
}
/* Grafik 7 hari terakhir & tantangan hari tanpa pengeluaran */
const kk=v=>v>=1e6?+(v/1e6).toFixed(1)+'jt':v>=1e3?Math.round(v/1e3)+'k':String(v);
function weekCard(){
  const L=[6,5,4,3,2,1,0].map(i=>{const d=iso(new Date(Date.now()-i*864e5));return{d,label:new Date(d+'T00:00').toLocaleDateString('id-ID',{weekday:'short'}),v:S.tx.filter(t=>t.type==='keluar'&&t.date===d).reduce((a,t)=>a+t.amount,0)}});
  const max=Math.max(1,...L.map(x=>x.v)),tot=L.reduce((a,x)=>a+x.v,0),cols=['--c-indigo','--c-sky','--c-teal','--c-mint','--c-amber','--c-rose','--c-violet'];
  return card('7 hari terakhir',`<p class="lead">Total ${rp(tot)} · rata-rata ${rp(Math.round(tot/7))} per hari</p><div class="wk">${L.map((x,i)=>`<div class="wkcol${x.d===iso()?' today':''}" title="${x.label}: ${rp(x.v)}"><span class="wkval">${x.v?kk(x.v):'–'}</span><i style="height:${Math.max(6,x.v/max*100)}%;background:var(${cols[i]})"></i><small>${x.label}</small></div>`).join('')}</div>`)
}
function challengeCard(){
  const days=[6,5,4,3,2,1,0].map(i=>{const d=iso(new Date(Date.now()-i*864e5));return{d,zero:!S.tx.some(t=>t.type==='keluar'&&t.date===d)}});
  const n=days.filter(x=>x.zero).length;
  const msg=n>=5?'Luar biasa, hampir tiap hari hemat! 🏆':n>=3?'Bagus, terus pertahankan.':'Coba beberapa hari tanpa pengeluaran.';
  return card('Tantangan 7 hari',`<div class="chal"><div class="chal-n"><b data-tick="${n}">${n}</b><small>dari 7 hari</small></div><div><p class="lead">Hari tanpa pengeluaran. ${msg}</p><div class="dots">${days.map(x=>`<span class="dot${x.zero?' ok':''}" title="${x.d}"></span>`).join('')}</div></div></div>`)
}
/* Sorotan kartu mengikuti kursor (hanya perangkat dengan kursor) */
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const c=e.target.closest&&e.target.closest('.card,.tile,.goal');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
/* Tarik ke bawah di Ringkasan untuk sinkron (pull to refresh) */
let ptr=document.createElement('div');ptr.id='ptr';ptr.setAttribute('aria-hidden','true');ptr.innerHTML=I('repeat');document.body.appendChild(ptr);
let pullY=null,pullD=0;
document.addEventListener('touchstart',e=>{pullY=(scrollY<=0&&page==='Ringkasan'&&!$('#dlg').open&&!document.getElementById('lock')?.classList.contains('show'))?e.touches[0].clientY:null},{passive:true});
document.addEventListener('touchmove',e=>{if(pullY==null)return;const d=Math.max(0,Math.min(120,(e.touches[0].clientY-pullY)*.5));pullD=d;ptr.style.transform=`translate(-50%,${Math.min(d,90)-44}px) rotate(${d*3}deg)`;ptr.style.opacity=Math.min(1,d/60)},{passive:true});
document.addEventListener('touchend',()=>{if(pullY==null)return;const go=pullD>=60;pullY=null;pullD=0;ptr.style.transform='';ptr.style.opacity=0;if(go){ptr.classList.add('spin');sync().finally(()=>ptr.classList.remove('spin'));toast('Menyinkronkan…')}});
/* Swipe: geser baris ke kanan untuk ubah, geser antartab di layar */
let T;const TABS=NAV.map(x=>x[0]);
document.addEventListener('touchstart',e=>{const t=e.touches[0];T=e.target.closest('input,select,nav,#fab')||e.touches.length>1?null:{x:t.clientX,y:t.clientY,row:e.target.closest('.swipe'),dlg:e.target.closest('dialog')}},{passive:true});
document.addEventListener('touchmove',e=>{if(!T?.row)return;const dx=e.touches[0].clientX-T.x;if(Math.abs(dx)>Math.abs(e.touches[0].clientY-T.y)){T.row.style.transform=`translateX(${Math.max(0,Math.min(90,dx))}px)`;T.row.dataset.dir='edit'}},{passive:true});
document.addEventListener('touchcancel',()=>{if(T?.row)T.row.style.transform='';T=null});
document.addEventListener('touchend',e=>{if(!T)return;const{x,y,row,dlg}=T,t=e.changedTouches[0],dx=t.clientX-x,dy=t.clientY-y;T=null;if(row)row.style.transform='';
if(dlg){if(dy>90&&dy>Math.abs(dx)*2&&dlg.scrollTop<=0&&e.target.closest('.grab,.sseg,.amt'))dlg.close();return}
if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;
if(row){if(dx>0&&!selMode)txForm(row.dataset.id);return}
if(x<24||x>innerWidth-24)return;const i=TABS.indexOf(page),n=TABS[i+(dx<0?1:-1)];if(i>=0&&n){page=n;render();scrollTo(0,0)}});

/* Delegasi klik */
document.onclick=e=>{const b=e.target.closest('[data-a],#fab');if(!b){const r=e.target.closest('.txrow');if(r)rowTap(r);return}if(b.id==='fab')return form('tx');const{a,id,k}=b.dataset;
if(extra(a,id))return;
if(a==='undo')return doUndo();if(a==='dup'){const t=S.tx.find(x=>x.id===id);if(t)return txForm(null,{type:t.type,cat:t.cat,acc:t.acc,to:t.to||'Bank',amount:t.amount,note:t.note||'',date:iso()})}if(a==='close')return $('#dlg').close();if(a==='add')return form(k);if(a==='new')return form('tx',null,{type:id});if(a==='edit')return form(k,id);
if(a==='go')page=id;if(a==='size')S.size=id;if(a==='compact')S.compact=id;
if(a==='newcode'){setCode([...crypto.getRandomValues(new Uint8Array(12))].map(n=>n.toString(16).padStart(2,'0')).join(''));status='Menyinkronkan…'}
if(a==='unlink'){setCode('');status='Belum aktif'}if(a==='syncnow')return sync();
if(a==='copycode'){const el=$('#synccode');if(!el||!el.value)return toast('Tidak ada kode');const t=el.value;if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(()=>toast('Kode disalin ✓')).catch(()=>{el.select();document.execCommand('copy');toast('Kode disalin ✓')})}else{el.select();document.execCommand('copy');toast('Kode disalin ✓')}return}
if(a==='pinbg'){pinBg=id;pinPhoto='';savePin();toast('Latar layar kunci diubah');render();return}
if(a==='savegemini'){const v=($('#geminikey')||{}).value||'';saveGeminiKey(v);toast(geminiKey?'API Key Gemini disimpan ✓':'API Key kosong');render();return}
if(a==='delgemini'){saveGeminiKey('');toast('API Key Gemini dihapus');render();return}
if(a==='zoomstruk'){showFullStruk(pendingStruk);return}
if(a==='savepinmsg'){const v=($('#pinmsg')||{}).value||'Duitku';pinMsg=v.trim()||'Duitku';savePin();toast('Pesan disimpan');render();return}
if(a==='clearphoto'){pinPhoto='';savePin();toast('Foto dihapus');render();return}
if(a==='setpin'||a==='changepin'){
  showDlg(modal(a==='setpin'?'Atur PIN':'Ganti PIN',`<label class="field">PIN baru (4 digit)<input id="np1" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]*" placeholder="····"></label>
  `,
  btn('close','Batal','','','ghost')+btn('savepin','Simpan','','','p'),'lock'));
  return;
}
if(a==='bioon'){bioOn();return}
if(a==='biooff'){bioClear();toast('Sidik jari dimatikan');render();return}
if(a==='savepin'){
  const p1=($('#np1')||{}).value||'',p2=($('#np2')||{}).value||'';
  if(!/^\d{4}$/.test(p1))return toast('PIN harus 4 angka');
  
  pin=p1;savePin();$('#dlg').close();toast('PIN disimpan');render();return;
}
if(a==='removepin'){
  if(!sure(b))return;
  pin='';pinBuf='';unlocked=true;savePin();bioClear();toast('PIN dihapus');render();return;
}
if(a==='join'){const c=$('#code').value.trim();if(c.length<20)return toast('Kode belum lengkap');if(!sure(b))return;return api(c).then(d=>{if(!d)return toast('Kode tidak ditemukan. Tunggu 1 menit lalu coba lagi');Object.assign(S,d);setCode(c);save();render();toast('HP ini sudah terhubung')}).catch(e=>toast(e.message))}
if(a==='wipe'){if(!sure(b))return;S.gone=S.gone||{};K.forEach(k=>{S[k].forEach(x=>S.gone[x.id]=Date.now());S[k]=[]});S.open={Dompet:0,Bank:0,'E-wallet':0};S.openU=Date.now();toast('Data dikosongkan')}
if(a==='hide')S.hide=!S.hide;if(a==='theme')S.theme=id;
if(a==='del'){if(!sure(b))return;if($('#dlg').open)$('#dlg').close();const old=S[k].find(x=>x.id===id);(S.gone=S.gone||{})[id]=Date.now();S[k]=S[k].filter(x=>x.id!==id);if(k==='tx'&&old)undoToast('Transaksi dihapus',{k,item:old})}
/* Pilih banyak transaksi lalu hapus sekaligus */
if(a==='selmode'){selMode=!selMode;sel.clear();return render()}
if(a==='selall'){const L=found(),all=L.length&&L.every(t=>sel.has(t.id));L.forEach(t=>all?sel.delete(t.id):sel.add(t.id));return paintList()}
if(a==='seldel'){if(!sel.size)return toast('Pilih transaksi dulu');if(!sure(b))return;
  S.gone=S.gone||{};const n=sel.size;S.tx.forEach(t=>{if(sel.has(t.id))S.gone[t.id]=Date.now()});S.tx=S.tx.filter(t=>!sel.has(t.id));sel.clear();selMode=false;save();render();return toast(n+' transaksi dihapus')}
if(a==='gsearch'){showDlg(modal('Cari',`<label class="field">Cari di semua data<input id="gq" type="search" placeholder="Transaksi, tagihan, target…"></label><div id="gres" class="gres"></div>`,btn('close','Tutup','','','ghost'),'search'));gsearchPaint('');return}
if(a==='gtx'){const x=S.tx.find(t=>t.id===id);$('#dlg').close();page='Transaksi';q=x?.note||'';render();return}
if(a==='gpage'){$('#dlg').close();page=id;render();return}
if(a==='print'){return printReport()}
if(a==='remind'){if(S.remind){S.remind=false}else return remindOn()}
if(a==='catadd'){const L=k==='inc'?INC:CATS,v=($('#newcat-'+k)||{}).value||'',t=v.trim();if(!t)return toast('Tulis nama kategori dulu');const m=t.match(/^(\p{Extended_Pictographic}\S*)\s+(.+)$/u);const name=m?`${m[1]} ${m[2].trim()}`:`${k==='inc'?'💰':'🏷️'} ${t}`;if(L.some(c=>catName(c).toLowerCase()===catName(name).toLowerCase()))return toast('Kategori itu sudah ada');L.push(name);saveLists();toast('Kategori ditambah')}
if(a==='catdel'){if(!sure(b))return;const L=k==='inc'?INC:CATS,i=L.indexOf(id);if(i>=0)L.splice(i,1);saveLists();toast('Kategori dihapus')}
if(a==='pay'){showDlg(modal('Bayar tagihan',`<label class="field">Dibayar dari akun<select id="payacc">${ACC.map(x=>`<option value="${x}">${NM[x]}</option>`).join('')}</select></label>`,
  btn('close','Batal','','','ghost')+btn('dopay','Tandai lunas',id,'','p'),'receipt'));return}
if(a==='dopay'){const acc=$('#payacc').value;$('#dlg').close();payBill(id,acc)}
if(a==='setbal'){showDlg(modal('Saldo '+NM[id],`<label class="field">Saldo sekarang (¥)<input id="nb" type="number" inputmode="numeric" value="${bal(id)}"></label>`,
  btn('close','Batal','','','ghost')+btn('dobal','Simpan',id,'','p'),'wallet'));return}
if(a==='dobal'){const v=$('#nb').value;if(v==='')return toast('Isi nominalnya dulu');S.open={...S.open,[id]:S.open[id]+Math.round(+v)-bal(id)};S.openU=Date.now();$('#dlg').close();toast('Saldo diperbarui')}
if(a==='save'){showDlg(modal('Setor ke target',`<label class="field">Nominal (¥)<input id="dep" type="number" min="1" inputmode="numeric" placeholder="0"></label>`,
  btn('close','Batal','','','ghost')+btn('dosave','Setor',id,'','p'),'target'));return}
if(a==='dosave'){const n=+$('#dep').value,g=S.goal.find(g=>g.id===id);if(!(n>0)||!g)return toast('Isi nominal lebih dari 0');const was=Math.min(100,Math.round(g.saved/g.target*100));g.saved+=n;g.u=Date.now();$('#dlg').close();const now=Math.min(100,Math.round(g.saved/g.target*100)),hit=[25,50,75,100].filter(m=>was<m&&now>=m).pop();if(hit)confetti();toast(hit?`🏅 ${g.name} mencapai ${hit}%!`:'Setoran dicatat')}
if(a==='backup')return download('duitku-cadangan.json',JSON.stringify(S),'application/json');
if(a==='calday'){calDay=calDay===+id?0:+id;return render()}
if(a==='calmove'){calBack+=+id;calDay=0;return render()}
if(a==='csv'){const rows=[['tanggal','tipe','kategori','akun','tujuan','nominal','catatan'],...[...S.tx].sort((a,b)=>b.date.localeCompare(a.date)).map(t=>[t.date,t.type,t.cat,NM[t.acc],t.type==='transfer'?NM[t.to]:'',t.amount,t.note])];download('duitku.csv','\ufeff'+rows.map(r=>r.map(c=>`"${String(c).replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')}"`).join(',')).join('\n'),'text/csv');return}
if(a==='repeatlast'){const t=[...S.tx].sort((a,b)=>(b.u||0)-(a.u||0))[0];if(!t)return toast('Belum ada transaksi');return form('tx',null,{type:t.type,cat:t.cat,acc:t.acc,to:t.to,amount:t.amount,note:t.note})}
if(a==='usefav'){const f=(S.fav||[]).find(x=>x.id===id);if(!f)return;return form('tx',null,{type:f.type,cat:f.cat,acc:f.acc,to:f.to||'Bank',amount:f.amount,note:f.note})}
if(a==='addfav'){const t=S.tx.find(x=>x.id===id);if(!t)return;if((S.fav||[]).some(f=>f.amount===t.amount&&f.cat===t.cat&&f.note===t.note))return toast('Sudah ada di favorit');S.fav=S.fav||[];S.fav.push({id:uid(),u:Date.now(),type:t.type,cat:t.cat,acc:t.acc,to:t.to,amount:t.amount,note:t.note||catName(t.cat)});toast('Ditambah ke favorit ⭐')}
if(a==='delfav'){S.fav=(S.fav||[]).filter(x=>x.id!==id);toast('Favorit dihapus')}
if(a==='savenote'){const v=($('#quicknote')||{}).value||'';S.note=v;S.noteU=Date.now();toast('Catatan disimpan')}
save();render()};

/* Status koneksi */
window.addEventListener('online',()=>{online=true;if(page==='Ringkasan')render();sync()});
window.addEventListener('offline',()=>{online=false;if(page==='Ringkasan')render()});
document.oninput=e=>{const{id,value}=e.target;if(id==='gq')return gsearchPaint(value);if(id==='q')q=value;else if(id==='ft')ftype=value;else if(id==='fm')fm=value;else return;if(page==='Transaksi')paintList()};
document.onchange=e=>{
  if(e.target.id==='importcsv'){e.target.files[0]?.text().then(importCSV);return}
  if(e.target.id==='restore'){e.target.files[0]?.text().then(restore);return}
  if(e.target.id==='pinphoto'){
    const f=e.target.files&&e.target.files[0];if(!f)return;
    if(!f.type.startsWith('image/'))return toast('Pilih file gambar');
    compressPhoto(f).then(data=>{pinPhoto=data;savePin();toast('Foto latar disimpan');render()}).catch(()=>toast('Gagal memuat foto'));
    return;
  }
};
setInterval(()=>{if(!document.hidden)sync()},30000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
if(pin&&!unlocked){showLock()}else{render()}
sync();if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
/* kunci lagi saat tab lama tidak aktif (5 menit) */
let lockTimer;document.addEventListener('visibilitychange',()=>{
  if(document.hidden){clearTimeout(lockTimer);lockTimer=setTimeout(()=>{if(pin){unlocked=false;pinBuf='';showLock()}},5*60*1000)}
  else{clearTimeout(lockTimer);if(!document.hidden)sync()}
});
