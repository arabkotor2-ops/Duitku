/* ===== Duitku · app ===== */
const $=s=>document.querySelector(s),rp=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'JPY',maximumFractionDigits:0}).format(n);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const iso=(d=new Date())=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const tgl=s=>new Date(s+'T00:00').toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
const CATS=['🍜 Makan','🛵 Transportasi','🌾 Beras','🛍️ Belanja','🚶 Jalan jalan','🧼 Sabun','✨ Lainnya','👶 Anak'],INC=['💼 Gaji','🎁 Bonus & THR','🧑‍💻 Freelance','🏪 Usaha','📈 Investasi','🎀 Hadiah','💰 Pemasukan lain'],ACC=['Dompet','Bank','E-wallet'],COL=['#e0715a','#6f9c80','#5b74b5','#d9a441','#9a6fb0','#4aa3a8','#8a92a6','#e86aa6'];
const NM={Dompet:'Cash',Bank:'Tabungan','E-wallet':'E-wallet'};
const ACC_IC={Dompet:'cash',Bank:'bank','E-wallet':'phone'};
const DEBT_IC={utang:'out',piutang:'in'};
const emo=c=>(c||'✨').split(' ')[0],catName=c=>(c||'').split(' ').slice(1).join(' ')||c||'';
const mon=(back=0)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-back);return iso(d).slice(0,7)};
const yoyMon=()=>{const d=new Date();d.setFullYear(d.getFullYear()-1);d.setDate(1);return iso(d).slice(0,7)};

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
  sparkle:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  lock:'<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  alert:'<path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17v.01"/>',
  heart:'<path d="M12 21C7 16.5 3 13 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5c0 4.5-4 8-9 12.5z"/>',
  bell:'<path d="M6 9a6 6 0 0 1 12 0v5l2 3H4z"/><path d="M10 21h4"/>',
  scale:'<path d="M12 3v18M3 7h18M7 7l-3 7a4 4 0 0 0 6 0L7 7zM17 7l-3 7a4 4 0 0 0 6 0l-3-7z"/>'
};
const I=(n,c='')=>`<svg class="ic${c?' '+c:''}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]||''}</svg>`;

function seed(){const tx=[],add=(m,day,type,cat,amount,note,acc='Bank')=>{const date=m+'-'+String(day).padStart(2,'0');if(date<=iso())tx.push({id:uid(),date,type,cat,amount,note,acc,to:''})};
for(let i=5;i>=0;i--){const m=mon(i);add(m,1,'masuk',INC[0],250000,'Gaji bulanan');add(m,1,'keluar',CATS[2],70000,'Sewa apartemen');
[3,8,13,18,23,27].forEach((d,k)=>{add(m,d,'keluar',CATS[0],900+k*250+i*80,'Makan & kopi','E-wallet');add(m,d+1,'keluar',CATS[1],420+k*60,'Ojek online','E-wallet')});
add(m,10,'keluar',CATS[3],14000+i*900,'Belanja bulanan');add(m,15,'keluar',CATS[4],3600,'Nonton','Dompet')}
return{tx,budget:[[0,20000],[1,6000],[3,20000],[4,8000]].map(([c,limit])=>({id:uid(),cat:CATS[c],limit})),
bill:[['Listrik',6500,3],['Internet',4500,7],['Asuransi kesehatan',12000,0]].map(([name,amount,n])=>({id:uid(),name,amount,due:iso(new Date(Date.now()+n*864e5)),paid:'belum',repeat:'bulanan'})),
goal:[{id:uid(),name:'Dana darurat',target:600000,saved:250000,monthly:30000,deadline:mon(-18)+'-01'},{id:uid(),name:'Liburan',target:150000,saved:60000,monthly:15000,deadline:mon(-8)+'-01'}],
debt:[{id:uid(),name:'Pinjaman buku',type:'utang',amount:15000,paid:5000,due:mon(1)+'-15',note:'Kembalikan ke toko'},
      {id:uid(),name:'Piutang teman',type:'piutang',amount:10000,paid:0,due:mon(1)+'-28',note:'Beli makan bareng'}],
fav:[],rec:[],note:'',open:{Dompet:15000,Bank:200000,'E-wallet':10000},theme:'sistem',hide:false,notif:false}}

let S,page='Ringkasan',q='',ftype='',fm='',selMode=false,calBack=0,calDay=0;
const sel=new Set();
try{S=JSON.parse(localStorage.duitku_jpy)}catch{}
S=S||seed();
if(!S.fav)S.fav=[];if(!S.rec)S.rec=[];if(!S.debt)S.debt=[];if(S.note==null)S.note='';if(S.notif==null)S.notif=false;
let timer,code='',status='Belum aktif',busy=false,again=false,online=navigator.onLine;try{code=localStorage.duitku_code||''}catch{}
const K=['tx','budget','bill','goal','debt','fav','rec'];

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
async function bioOn(){try{const c=await navigator.credentials.create({publicKey:{challenge:rnd(32),rp:{name:'Duitku'},user:{id:rnd(16),name:'duitku',displayName:'Duitku'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required'},timeout:60000}});bioId=b64(c.rawId);try{localStorage.duitku_bio=bioId}catch{}toast('Sidik jari diaktifkan ✓');render()}catch(e){toast('Dibatalkan atau tidak didukung perangkat ini')}}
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
try{firebase.initializeApp(firebaseConfig)}catch(e){console.warn('Firebase init gagal:',e)}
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
function toast(m){const t=$('#toast');t.textContent=m;t.className='on';clearTimeout(t._t);t._t=setTimeout(()=>t.className='',2200)}

const mq=matchMedia('(prefers-color-scheme: dark)');
const theme=()=>{const h=document.documentElement;h.dataset.t=S.theme==='gelap'||S.theme==='sistem'&&mq.matches?'dark':'light';h.dataset.compact=S.compact?1:0;$('#main').style.zoom=S.size||1};
mq.onchange=theme;

/* ===== Notifikasi Lokal ===== */
function checkNotifications(){
  if(!S.notif||!('Notification'in window)||Notification.permission!=='granted')return;
  const today=iso();
  const dueToday=S.bill.filter(b=>b.paid!=='lunas'&&b.due===today);
  const dueSoon=S.bill.filter(b=>{if(b.paid==='lunas')return false;const diff=Math.round((new Date(b.due)-new Date())/864e5);return diff>0&&diff<=2});
  const overdue=S.bill.filter(b=>{if(b.paid==='lunas')return false;return new Date(b.due)<new Date(today)});
  const debtDue=S.debt.filter(d=>d.paid<d.amount&&d.due===today);
  const msgs=[];
  if(overdue.length)msgs.push(overdue.length+' tagihan terlambat!');
  if(dueToday.length)msgs.push(dueToday.length+' tagihan jatuh tempo hari ini');
  if(dueSoon.length)msgs.push(dueSoon.length+' tagihan segera jatuh tempo');
  if(debtDue.length)msgs.push(debtDue.length+' utang/piutang jatuh tempo hari ini');
  if(msgs.length)Notification.requestPermission().then(p=>{if(p==='granted')new Notification('Duitku — Pengingat',{body:msgs.join(' · '),icon:'icon-192.png',badge:'icon-192.png'})});
}
function toggleNotif(){
  if(!('Notification'in window)){toast('Browser tidak mendukung notifikasi');return}
  if(S.notif){S.notif=false;toast('Notifikasi dimatikan')}
  else{Notification.requestPermission().then(p=>{if(p==='granted'){S.notif=true;toast('Notifikasi diaktifkan 🔔');checkNotifications()}else toast('Izin notifikasi ditolak')})}
  save();render()
}

/* ===== Health Score ===== */
function healthScore(){
  const i=sum('masuk',mon()),o=sum('keluar',mon());
  /* 1. Rasio tabungan (0-40 pts) */
  const savingsRate=i>0?Math.max(0,(i-o)/i):0;
  const s1=savingsRate>=0.3?40:savingsRate>=0.2?32:savingsRate>=0.1?20:savingsRate>0?10:0;
  /* 2. Kepatuhan budget (0-30 pts) */
  const L=budgetList(),overL=L.filter(b=>sum('keluar',mon(),b.cat)>=b.limit),warnL=L.filter(b=>sum('keluar',mon(),b.cat)>=b.limit*0.8&&sum('keluar',mon(),b.cat)<b.limit);
  const s2=L.length?Math.max(0,30-Math.round(overL.length/L.length*30)-Math.round(warnL.length/L.length*10)):15;
  /* 3. Dana darurat (0-20 pts): 3 bulan pengeluaran ideal */
  const avgExp=[0,1,2].map(n=>sum('keluar',mon(n))).filter(x=>x>0);
  const avg=avgExp.length?avgExp.reduce((a,b)=>a+b,0)/avgExp.length:0;
  const emergency=S.goal.find(g=>/darurat/i.test(g.name));
  const monthsCovered=avg>0?(emergency?.saved||0)/avg:0;
  const s3=monthsCovered>=3?20:monthsCovered>=2?16:monthsCovered>=1?10:monthsCovered>0?5:0;
  /* 4. Beban utang (0-10 pts) */
  const totalDebt=S.debt.filter(d=>d.type==='utang').reduce((a,d)=>a+(d.amount-d.paid),0);
  const s4=totalDebt===0?10:totalDebt<avg*0.5?8:totalDebt<avg?5:totalDebt<avg*2?2:0;
  const total=s1+s2+s3+s4;
  const label=total>=80?'Sehat 🏆':total>=60?'Baik 👍':total>=40?'Perlu perhatian ⚠️':total>=20?'Berisiko 🚨':'Kritis ⛔';
  return{total,label,savingsRate:savingsRate,monthsCovered,avgExp:avg,totalDebt,details:[
    ['Rasio tabungan',s1,40,savingsRate*100+'%'],
    ['Kepatuhan budget',s2,30,L.length?Math.round((L.length-overL.length)/L.length*100)+'% aman':'-'],
    ['Dana darurat',s3,20,monthsCovered.toFixed(1)+' bulan'],
    ['Beban utang',s4,10,totalDebt?'¥'+totalDebt.toLocaleString():'Nihil']
  ]}
}

/* ===== Data & komponen ===== */
const sum=(type,m,cat)=>S.tx.filter(t=>t.type===type&&t.date.startsWith(m)&&(!cat||t.cat===cat)).reduce((a,t)=>a+t.amount,0);
const bal=a=>S.tx.reduce((s,t)=>s+(t.acc===a?(t.type==='masuk'?1:-1)*t.amount:0)+(t.type==='transfer'&&t.to===a?t.amount:0),S.open[a]);
const money=n=>S.hide?'¥ ••••••':rp(n);
const EMPTY=(t,s)=>`<div class="empty"><span class="eico">${I('sparkle')}</span><p>${t}</p><small>${s}</small></div>`;
const card=(h,b,c='')=>`<section class="card ${c}"><h2>${h}</h2>${b||EMPTY('Belum ada data','Yuk mulai catat agar bagian ini terisi.')}</section>`;
const btn=(a,l,id='',k='',c='')=>`<button type="button"${c?` class="${c}"`:''} data-a="${a}" data-id="${id}" data-k="${k}">${l}</button>`;
const addBtn=(l,k)=>`<div class="addrow"><button type="button" class="p" data-a="add" data-k="${k}">${I('plus')}${l}</button></div>`;
const acts=(k,id)=>(k==='tx'?btn('addfav',I('star')+'Favorit',id)+btn('addrec',I('repeat')+'Rutin',id)+btn('struk',I('camera')+'Struk',id):'')+btn('edit',I('pencil')+'Ubah',id,k)+btn('del',I('trash')+'Hapus',id,k,'danger');
const pill=(on,l)=>`<span class="pill ${on?'ok':'off'}">${l}</span>`;

function flow(){const M=[5,4,3,2,1,0].map(mon),v=['masuk','keluar'].map(t=>M.map(m=>sum(
