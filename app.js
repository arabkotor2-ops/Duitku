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

function flow(){const M=[5,4,3,2,1,0].map(mon),v=['masuk','keluar'].map(t=>M.map(m=>sum(t,m))),max=Math.max(1,...v.flat()),x=i=>20+i*72,y=n=>130-n/max*115;
return`<svg viewBox="0 0 400 155" role="img" aria-label="Arus kas 6 bulan">${v.map((a,j)=>{const c=j?'var(--coral)':'var(--sage)',p=a.map((n,i)=>x(i)+','+y(n)).join(' ');return`<polygon points="20,130 ${p} 380,130" fill="${c}" opacity=".12"/><polyline points="${p}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`+a.map((n,i)=>`<circle cx="${x(i)}" cy="${y(n)}" r="4.5" fill="var(--card)" stroke="${c}" stroke-width="2.5"><title>${rp(n)}</title></circle>`).join('')}).join('')}${M.map((m,i)=>`<text x="${x(i)}" y="150" text-anchor="middle">${new Date(m+'-01T00:00').toLocaleDateString('id-ID',{month:'short'})}</text>`).join('')}</svg><div class="legend"><small class="in">● Pemasukan</small><small class="out">● Pengeluaran</small></div>`}

function donut(p=mon()){const d=CATS.map((c,i)=>[c,sum('keluar',p,c),COL[i]]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),tot=d.reduce((a,x)=>a+x[1],0);if(!tot)return'';let at=0;
const arcs=d.map(([c,n,col])=>{const q=n/tot*100,len=d.length>1?Math.max(.6,q-.8):100,o=25-at;at+=q;return`<circle cx="21" cy="21" r="15.915" fill="none" stroke="${col}" stroke-width="5.5" stroke-dasharray="${len} ${100-len}" stroke-dashoffset="${o}"><title>${c}: ${rp(n)} (${q.toFixed(0)}%)</title></circle>`}).join('');
return`<svg class="donut" viewBox="0 0 42 42" role="img" aria-label="Grafik donat pengeluaran, total ${rp(tot)}">${arcs}<text x="21" y="19.6" text-anchor="middle" class="dl">Keluar</text><text x="21" y="24" text-anchor="middle" class="dv">${rp(tot)}</text></svg><div class="legs">`+d.map(([c,n,col])=>`<div class="leg"><i style="background:${col}"></i><span>${c}</span><b>${rp(n)}</b><small>${(n/tot*100).toFixed(0)}%</small></div>`).join('')+'</div>'}

const budgetList=()=>[...new Map([...S.budget].sort((a,b)=>(a.u||0)-(b.u||0)).map(b=>[b.cat,b])).values()];
const budgets=()=>budgetList().map(b=>{const u=sum('keluar',mon(),b.cat),p=u/b.limit*100;return`<div class="row"><span>${esc(b.cat)} ${p>=100?'⛔':p>=80?'⚠️':''}</span><small>${rp(u)} / ${rp(b.limit)} · sisa ${rp(b.limit-u)}</small></div><div class="bar"><i class="${p>=100?'o':p>=80?'w':''}" style="width:${Math.min(p,100)}%"></i></div>`}).join('');

/* Status tagihan: [kelas, label] */
const billState=b=>{const n=Math.round((new Date(b.due)-new Date(iso()))/864e5);return b.paid==='lunas'?['ok','Lunas']:n<0?['o',`Telat ${-n} hari`]:n===0?['o','Hari ini']:n<=3?['w',`H-${n}`]:['',`${n} hari lagi`]};
const bills=()=>[...S.bill].sort((a,b)=>a.due.localeCompare(b.due)).map(b=>{const[c,l]=billState(b);return`<div class="row"><span>${esc(b.name)}<br><small>${tgl(b.due)} · ${b.repeat}</small></span><span class="rowend"><b>${rp(b.amount)}</b><em class="${c}">${l}</em>${b.paid==='lunas'?'':btn('pay','Bayar',b.id,'','ghost')}</span></div>`}).join('');
const goals=()=>S.goal.map(g=>{const p=Math.min(100,Math.round(g.saved/g.target*100)),n=Math.ceil(Math.max(0,g.target-g.saved)/g.monthly);return`<div class="row"><span class="ring" style="--p:${p}"><span>${p}%</span></span><span class="grow">${esc(g.name)}<br><small>${rp(g.saved)} dari ${rp(g.target)}<br>${n?'± '+n+' bulan lagi':'Tercapai 🎉'} · tenggat ${tgl(g.deadline)}</small></span>${btn('save',I('plus')+'Setor',g.id,'','ghost')}</div>`}).join('');
const dayName=d=>d===iso()?'Hari ini':d===iso(new Date(Date.now()-864e5))?'Kemarin':tgl(d);

/* ===== Debt / Pinjaman ===== */
const debtState=d=>{const remaining=d.amount-d.paid;if(remaining<=0)return['ok','Lunas'];const n=Math.round((new Date(d.due)-new Date(iso()))/864e5);return n<0?['o',`Telat ${-n} hari`]:n===0?['o','Hari ini']:n<=3?['w',`H-${n}`]:['',`${n} hari lagi`]};
const debtList=()=>S.debt.map(d=>{const[c,l]=debtState(d),remaining=d.amount-d.paid,pct=Math.round(d.paid/d.amount*100);
return`<section class="ticket debt ${d.type} ${c}"><div class="date"><b>${new Date(d.due+'T00:00').getDate()}</b>${new Date(d.due+'T00:00').toLocaleDateString('id-ID',{month:'short'})}</div>
<div class="info"><h2>${esc(d.name)}</h2><strong>${rp(remaining)} <small>sisa dari ${rp(d.amount)}</small></strong><em class="${c}">${l} · ${d.type==='utang'?'Kewajiban':'Hak tagih'}</em>
<div class="bar"><i class="${pct>=100?'ok':pct>=50?'w':''}" style="width:${Math.min(pct,100)}%"></i></div>
${d.note?`<small>📝 ${esc(d.note)}</small>`:''}
<div class="foot">${remaining>0?btn('depay',I('check')+'Bayar/Terima',d.id,'','p'):''}${acts('debt',d.id)}</div></div></section>`}).join('');
function debtPage(){
  const utang=S.debt.filter(d=>d.type==='utang').reduce((a,d)=>a+(d.amount-d.paid),0);
  const piutang=S.debt.filter(d=>d.type==='piutang').reduce((a,d)=>a+(d.amount-d.paid),0);
  const net=piutang-utang;
  return banner(net>=0?'t':'p',net>=0?'Piutang melebihi utang':'Utang melebihi piutang',rp(Math.abs(net)),
    `Utang ${rp(utang)} · Piutang ${rp(piutang)}`,utang+piutang?Math.round(Math.abs(net)/(utang+piutang)*100):0)
  +addBtn('Utang/Piutang','debt')
  +debtList()
  +(S.debt.length?'':EMPTY('Belum ada utang/piutang','Catat pinjaman atau piutang agar tidak terlupakan.'))
}

/* ===== Year-over-Year Comparison ===== */
function yoyCard(){
  const cur=mon(),last=yoyMon();
  const curTotal=sum('keluar',cur),lastTotal=sum('keluar',last);
  if(!lastTotal)return`<section class="card"><h2>Perbandingan tahun lalu</h2><p class="lead">Belum ada data untuk bulan yang sama tahun lalu.</p></section>`;
  const change=((curTotal-lastTotal)/lastTotal*100).toFixed(1);
  const dir=curTotal>lastTotal?'naik':'turun';
  const icon=curTotal>lastTotal?'📈':'📉';
  const cats=CATS.map((c,i)=>{
    const cv=sum('keluar',cur,c),lv=sum('keluar',last,c);
    if(!cv&&!lv)return null;
    const ch=lv?((cv-lv)/lv*100).toFixed(0):'baru';
    return`<div class="row"><span>${c}</span><small>${rp(cv)} vs ${rp(lv)}</small><b class="${cv>lv?'out':'in'}">${ch==='baru'?'baru':(ch>0?'+':'')+ch+'%'}</b></div>`;
  }).filter(Boolean).join('');
  return`<section class="card yoy">
  <h2>${icon} Perbandingan ${new Date(cur+'-01T00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'})} vs ${new Date(last+'-01T00:00').toLocaleDateString('id-ID',{month:'long',year:'numeric'})}</h2>
  <div class="yoyhead"><span>Masuk<b class="in">${rp(sum('masuk',cur))}</b><small>tahun lalu: ${rp(sum('masuk',last))}</small></span><span>Keluar<b class="out">${rp(curTotal)}</b><small>${dir} ${Math.abs(change)}% dari ${rp(lastTotal)}</small></span></div>
  ${cats||'<p class="lead">Belum ada pengeluaran untuk dibandingkan.</p>'}
  </section>`
}

/* ===== Financial Health Score UI ===== */
function healthCard(){
  const h=healthScore();
  const color=h.total>=60?'var(--sage)':h.total>=40?'var(--gold)':'var(--coral)';
  return`<section class="card health">
  <div class="healthscore" style="--sc:${color};--p:${h.total}"><span>${h.total}</span><small>/100</small></div>
  <b>${h.label}</b>
  <div class="healthdetails">${h.details.map(([l,v,max,info])=>`<div class="hrow"><span>${l}</span><small>${info}</small><div class="bar"><i style="width:${v/max*100}%;background:${color}"></i></div><b>${v}/${max}</b></div>`).join('')}</div>
  </section>`
}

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
return i?`<svg viewBox="0 0 200 112" role="img" aria-label="Rasio tabungan ${p}%"><path d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="var(--line)" stroke-width="16" stroke-linecap="round"/><path class="draw" d="M20 100A80 80 0 0 1 180 100" fill="none" stroke="url(#gg)" stroke-width="16" stroke-linecap="round" pathLength="100" stroke-dasharray="${p||.01} 100"/><defs><linearGradient id="gg"><stop stop-color="#4338ca"/><stop offset="1" stop-color="#14b8a6"/></linearGradient></defs><text x="100" y="92" text-anchor="middle" style="font-size:30px;font-weight:800;fill:var(--ink)">${p}%</text></svg><small>${o>i?'Bulan ini pengeluaran melebihi pemasukan.':'dari pemasukan bulan ini masih tersisa. '+(p>=20?'Mantap, sudah di atas 20%! 🎉':'Coba kejar 20%.')}</small>`:'<small>Belum ada pemasukan bulan ini.</small>'}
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
return banner('v','Sisa anggaran bulan ini',rp(lim-used),`Terpakai ${rp(used)} dari ${rp(lim)}`,lim?Math.round(used/lim*100):0)+addBtn('Anggaran','budget')+`<div class="tiles">${L.map(b=>{const u=sum('keluar',mon(),b.cat),p=Math.round(u/b.limit*100),st=p>=100?'o':p>=80?'w':'ok',i=b.cat.indexOf(' '),often=[1,2,3].filter(n=>sum('keluar',mon(n),b.cat)>b.limit).length>1;
return`<section class="tile ${st}"><div class="top"><span class="ico">${b.cat.slice(0,i)}</span><em>${{o:'Jebol',w:'Hampir habis',ok:'Aman'}[st]}</em></div><h2>${esc(b.cat.slice(i+1))}</h2><strong>${rp(b.limit-u)}</strong><small>sisa dari ${rp(b.limit)} · terpakai ${p}%</small><div class="bar"><i class="${st}" style="width:${Math.min(p,100)}%"></i></div>${often?'<small class="hint">💡 Sering lewat batas</small>':''}<div class="foot">${acts('budget',b.id)}</div></section>`}).join('')}</div>`+(L.length?'':EMPTY('Belum ada anggaran','Atur batas belanja per kategori untuk memantau pengeluaranmu.'))}

function billPage(){const L=[...S.bill].sort((a,b)=>(a.paid==='lunas')-(b.paid==='lunas')||a.due.localeCompare(b.due)),open=L.filter(b=>b.paid!=='lunas');
return banner('p','Belum dibayar',rp(open.reduce((a,b)=>a+b.amount,0)),`${open.length} tagihan menunggu`)+addBtn('Tagihan','bill')+L.map(b=>{const[c,l]=billState(b),d=new Date(b.due+'T00:00');
return`<section class="ticket ${c}"><div class="date"><b>${d.getDate()}</b>${d.toLocaleDateString('id-ID',{month:'short'})}</div><div class="info"><h2>${esc(b.name)}</h2><strong>${rp(b.amount)}</strong><em class="${c}">${l}</em><div class="foot">${b.paid==='lunas'?'':btn('pay',I('check')+'Bayar',b.id,'','p')}${acts('bill',b.id)}</div></div></section>`}).join('')+(L.length?'':EMPTY('Belum ada tagihan','Tambahkan listrik, internet, atau langganan agar tidak terlewat.'))}

function goalPage(){const have=S.goal.reduce((a,g)=>a+g.saved,0),want=S.goal.reduce((a,g)=>a+g.target,0),icon=n=>/darurat/i.test(n)?'🛟':/libur|trip/i.test(n)?'🏝️':/rumah/i.test(n)?'🏡':/didik|sekolah|anak/i.test(n)?'🎓':'🎯';
return banner('t','Total terkumpul',rp(have),'dari '+rp(want),want?Math.round(have/want*100):0)+addBtn('Target','goal')+`<div class="grid">${S.goal.map((g,i)=>{const p=Math.min(100,Math.round(g.saved/g.target*100)),left=Math.max(0,g.target-g.saved);
return`<section class="goal g${i%3}"><div class="top"><span class="ico">${icon(g.name)}</span><b>${p}%</b></div><em class="ms${p>=100?' ok':''}">${ms(p)}</em><h2>${esc(g.name)}</h2><strong>${rp(g.saved)}</strong><small>dari ${rp(g.target)}</small><div class="bar"><i style="width:${p}%"></i></div><div class="miles">${[25,50,75,100].map(m=>`<span class="${p>=m?'hit':''}">${m}%</span>`).join('')}</div><small>${left?`Kurang ${rp(left)} · ± ${Math.ceil(left/g.monthly)} bulan lagi`:'Tercapai 🎉'} · ${tgl(g.deadline)}</small><div class="foot">${btn('save',I('plus')+'Setor',g.id,'','p')}${acts('goal',g.id)}</div></section>`}).join('')}</div>`+(S.goal.length?'':EMPTY('Belum ada target','Buat target seperti dana darurat atau liburan.'))}

function daily(){const cats=budgetList().map(b=>b.cat);
if(!cats.length)return`<section class="card daily"><small>Jatah harian</small><p class="lead">Atur anggaran dulu untuk melihat batas belanja per hari.</p>${addBtn('Anggaran','budget')}</section>`;
const now=new Date(),days=new Date(now.getFullYear(),now.getMonth()+1,0).getDate()-now.getDate()+1,today=S.tx.filter(t=>t.type==='keluar'&&t.date===iso()&&cats.includes(t.cat)).reduce((a,t)=>a+t.amount,0),left=budgetList().reduce((a,b)=>a+b.limit-sum('keluar',mon(),b.cat),0),quota=Math.max(0,Math.floor((left+today)/days)),rest=quota-today,p=quota?Math.min(100,Math.round(today/quota*100)):today?100:0;
return`<section class="card daily${rest<0?' over':''}"><small>${rest<0?'Lewat jatah hari ini':'Masih bisa dipakai hari ini'}</small><strong>${money(Math.abs(rest))}</strong><div class="dbar" role="progressbar" aria-label="Jatah terpakai" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>${streak()?`<span class="streak">🔥 ${streak()} hari berturut-turut hemat</span>`:''}<small>Terpakai ${money(today)} dari ${money(quota)} · sisa ${days} hari bulan ini</small></section>`}

/* === Fitur tambahan === */
const KW=[[0,/makan|minum|kopi|nasi|ramen|bento|jajan|snack/],[1,/kereta|bus|bensin|grab|taksi|transport|parkir|ojek/],[2,/beras/],[5,/sabun|sampo|deterjen|odol/],[7,/anak|susu|popok|mainan|sekolah/],[4,/jalan|wisata|nonton|liburan/],[3,/belanja|baju|sepatu|sayur/]];
function parseQuick(t){const m=[...t.matchAll(/(\d[\d.,]*)\s*(ribu|rb|k|juta|jt|man)?(?![a-z\d])/gi)].pop();if(!m)return null;
const mul={k:1e3,rb:1e3,ribu:1e3,jt:1e6,juta:1e6,man:1e4}[(m[2]||'').toLowerCase()],amount=Math.round(mul?parseFloat(m[1].replace(',','.'))*mul:+m[1].replace(/[.,]/g,''));
const note=t.replace(m[0],'').trim(),l=note.toLowerCase(),inc=[[0,/gaji/],[1,/bonus|thr/],[2,/freelance/],[3,/usaha|jualan/],[5,/hadiah|angpao/],[6,/pemasukan|terima/]].find(x=>x[1].test(l)),out=KW.find(x=>x[1].test(l));
return amount>0?{type:inc?'masuk':'keluar',cat:inc?INC[inc[0]]:CATS[out?out[0]:6],acc:/cash|tunai|dompet/.test(l)?'Dompet':/paypay|e-?wallet/.test(l)?'E-wallet':'Bank',amount,note}:null}
const quickBox=()=>`<section class="card qbox"><div class="qhead">${I('sparkle')}<div><h2>Catat cepat</h2><small>Ketik lalu Enter, misalnya "makan 800" atau "gaji 250rb".</small></div></div><div class="qrow"><input id="qin" aria-label="Catat cepat" placeholder="makan 800" enterkeyhint="done">${btn('quickadd','Catat','','','p')}</div></section>`;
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

/* Foto struk: hanya tersimpan di HP ini */
const idb=(mode,fn)=>new Promise((res,rej)=>{const o=indexedDB.open('duitku_struk',1);o.onupgradeneeded=()=>o.result.createObjectStore('s');o.onerror=rej;o.onsuccess=()=>{const t=o.result.transaction('s',mode),r=fn(t.objectStore('s'));t.oncomplete=()=>res(r.result);t.onerror=rej}});
async function struk(id){let src;try{src=await idb('readonly',s=>s.get(id))}catch{return toast('Foto tidak bisa dibuka di browser ini')}
showDlg(modal('Foto struk',src?`<img class="struk" src="${src}" alt="Struk">`:'<p class="lead">Belum ada foto. Foto hanya disimpan di HP ini.</p>',
`<label class="filebtn">${src?'Ganti foto':'Pilih atau ambil foto'}<input type="file" id="struk" data-tx="${id}" accept="image/*" hidden></label>${src?btn('strukdel','Hapus foto',id,'','danger'):''}`,'camera'))}
document.addEventListener('change',e=>{if(e.target.id!=='struk')return;const id=e.target.dataset.tx,f=e.target.files[0];if(f)compressPhoto(f).then(d=>idb('readwrite',s=>s.put(d,id))).then(()=>struk(id)).catch(()=>toast('Gagal menyimpan foto'))});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='qin')extra('quickadd')});

function extra(a,id){S.rec=S.rec||[];
if(a==='quickadd'){const p=parseQuick($('#qin').value);if(p)form('tx',null,p);else toast('Tulis nominalnya, contoh: makan 800')}
else if(a==='addrec'){const t=S.tx.find(x=>x.id===id);if(t.type==='transfer')toast('Transfer belum bisa dijadikan rutin');else{S.rec.push({id:uid(),u:Date.now(),type:t.type,cat:t.cat,acc:t.acc,amount:t.amount,note:t.note,day:+t.date.slice(8),last:t.date.slice(0,7)});save();toast('Dijadikan rutin bulanan')}}
else if(a==='recok'||a==='recskip'){const r=S.rec.find(x=>x.id===id),tid='r'+r.id+mon();if(a==='recok'&&!S.tx.some(x=>x.id===tid))S.tx.push({id:tid,u:Date.now(),type:r.type,cat:r.cat,acc:r.acc,amount:r.amount,note:r.note,date:recDate(r)});r.last=mon();r.u=Date.now();save();render()}
else if(a==='wrap')wrapped(id);else if(a==='wnext'){slide++;drawSlide()}else if(a==='wprev'){slide--;drawSlide()}else if(a==='wshare')shareWrap();
else if(a==='depay'){
  const d=S.debt.find(x=>x.id===id);if(!d)return;
  showDlg(modal(d.type==='utang'?'Bayar utang':'Terima pembayaran',`<label class="field">Nominal (¥)<input id="depay" type="number" min="1" inputmode="numeric" value="${d.amount-d.paid}"></label><small>Sisa: ${rp(d.amount-d.paid)}</small>`,
    btn('close','Batal','','','ghost')+btn('dodepay','Simpan',id,'','p'),'heart'));return
}
else if(a==='dodepay'){
  const d=S.debt.find(x=>x.id===id),n=+$('#depay').value;
  if(!(n>0)||!d)return toast('Isi nominal lebih dari 0');
  d.paid=Math.min(d.amount,d.paid+n);d.u=Date.now();
  $('#dlg').close();
  toast(d.paid>=d.amount?'Lunas! 🎉':'Pembayaran dicatat');
  save();render();return
}
else if(a==='struk')struk(id);else if(a==='strukdel')idb('readwrite',s=>s.delete(id)).then(()=>struk(id));
else return false;return true}

const QUICK=[['new','keluar','up','Pengeluaran'],['new','masuk','down','Pemasukan'],['new','transfer','transfer','Transfer'],['go','Tagihan','receipt','Tagihan'],['go','Target','target','Target'],['go','Utang','heart','Utang/Piutang'],['csv','','download','Ekspor'],['go','Laporan','chart','Laporan']];
const NAV=[['Ringkasan','home'],['Transaksi','list'],['Anggaran','wallet'],['Tagihan','receipt'],['Target','target'],['Utang','heart'],['Laporan','chart']];
const SUB={Ringkasan:()=>new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'}),Transaksi:()=>'Semua catatan masuk & keluar',Anggaran:()=>'Batas belanja · '+new Date().toLocaleDateString('id-ID',{month:'long',year:'numeric'}),Tagihan:()=>'Jatuh tempo & pembayaran',Target:()=>'Tabungan menuju impianmu',Utang:()=>'Utang & piutang',Laporan:()=>'Analisis & tren keuangan',Setelan:()=>'Tampilan, keamanan & sinkron'};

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
  <button type="button" class="bal" data-v="${total}" data-a="hide" aria-pressed="${!!S.hide}" aria-label="${S.hide?'Tampilkan':'Sembunyikan'} saldo">${money(total)}</button>
  <div class="accs">${ACC.map(a=>`<button type="button" data-a="setbal" data-id="${a}" aria-label="Atur saldo ${NM[a]}"><span class="ai">${I(ACC_IC[a])}</span><small>${NM[a]}</small><b>${money(bal(a))}</b></button>`).join('')}</div>
  <div class="flowrow">${[['Masuk bulan ini',sum('masuk',mon())],['Keluar bulan ini',sum('keluar',mon())],['Sisa anggaran',left]].map(([l,n])=>`<span><small>${l}</small><b>${money(n)}</b></span>`).join('')}</div>
</section>
${healthCard()}
${quickBox()}
<div class="sect">Menu cepat</div>
<div class="qgrid">${menu}</div>
${lastTx?`<div class="repeatrow">${btn('repeatlast',I('repeat')+'Ulangi transaksi terakhir','','','ghost')}</div>`:''}
${daily()}
${recCard()}
${tipCard()}
${warns.length?`<section class="card warncard"><h2>Peringatan anggaran</h2>${warns.map(w=>`<div class="row"><span>${w}</span></div>`).join('')}</section>`:''}
<div class="grid">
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
    <input id="fm" type="month" aria-label="Bulan" value="${fm}">
    ${btn('selmode',selMode?'Selesai':'Pilih','','',selMode?'on':'ghost')}
    ${btn('csv',I('download')+'Ekspor','','','ghost')}
  </div>
  <div id="selbar" class="selbar">${selMode?selBar():''}</div>
</div>
<div id="tstats" class="tstats">${statsHtml(found())}</div>
<small class="txhint">${selMode?'Ketuk transaksi untuk memilih, lalu hapus sekaligus.':'Ketuk transaksi untuk ubah, hapus, atau jadikan favorit.'}</small>
<section class="card txlist${selMode?' selmode':''}" id="list">${txRows(found(),(q||ftype||fm)?noMatch():undefined)}</section>`,
Anggaran:budgetPage,Tagihan:billPage,Target:goalPage,Utang:debtPage,
Laporan:()=>`<div class="grid">${healthCard()}${yoyCard()}${wrapCard()}${card('Insight',`<p class="lead">${insight()}</p>`)}${card('Rasio tabungan',gauge())}${card('Masuk vs keluar',bars())}${card('Ke mana uangmu pergi',donut())}${card('Juara pengeluaran',top3())}${card('Kalender',heat(),'wide')}${card('Kategori · 3 bulan terakhir',CATS.filter(c=>sum('keluar',mon(),c)+sum('keluar',mon(1),c)).map(c=>`<div class="row"><span>${c}</span><small>${[2,1,0].map(i=>rp(sum('keluar',mon(i),c))).join(' → ')}</small></div>`).join(''))}${card('Sumber pemasukan bulan ini',INC.filter(c=>sum('masuk',mon(),c)).map(c=>`<div class="row"><span>${c}</span><b class="in">${rp(sum('masuk',mon(),c))}</b></div>`).join(''))}</div>`,
Setelan(){
const grp=(h,b)=>`<section class="setgrp"><h2>${h}</h2><div class="setbox">${b}</div></section>`;
const item=(t,sub,ctl,stack)=>`<div class="setitem${stack?' stack':''}"><div class="settxt"><b>${t}</b>${sub?`<small>${sub}</small>`:''}</div>${ctl}</div>`;
const seg=(a,list,cur,label)=>`<div class="sseg" role="group" aria-label="${label}">${list.map(([v,l])=>`<button type="button" data-a="${a}" data-id="${v}" aria-pressed="${cur===v}">${l}</button>`).join('')}</div>`;
const bgPick=Object.keys(PIN_BGS).map(k=>`<button type="button" data-a="pinbg" data-id="${k}" class="bgswatch ${!pinPhoto&&pinBg===k?'on':''}" style="background:${PIN_BGS[k]}" aria-label="Latar ${k}"></button>`).join('');
return`<div class="setpage">`
+grp('Tampilan',item('Tema','',seg('theme',[['terang','Terang'],['gelap','Gelap'],['sistem','Ikuti HP']],S.theme,'Tema'),1)
+item('Ukuran tampilan','',seg('size',[['0.9','Kecil'],['1','Normal'],['1.15','Besar'],['1.3','Ekstra']],S.size||'1','Ukuran tampilan'),1)
+item('Kerapatan','',seg('compact',[['','Lega'],['1','Ringkas']],S.compact||'','Kerapatan'),1))
+grp('Notifikasi',item('Pengingat tagihan',S.notif?'Aktif':'Matikan',btn('notif',I('bell')+(S.notif?'Matikan':'Aktifkan'),'','','ghost')))
+grp('Privasi & keamanan',item('Saldo',S.hide?'Sedang disembunyikan':'Sedang ditampilkan',btn('hide',I(S.hide?'eye':'eyeoff')+(S.hide?'Tampilkan':'Sembunyikan'),'','','ghost'))
+item('PIN 4 digit',pin?'Aktif':'Belum diatur',`<div class="setbtns">${pin?btn('changepin','Ganti','','','ghost')+btn('removepin','Hapus','','','danger'):btn('setpin','Atur PIN','','','p')}</div>`)
+(pin&&bioOK()?item('Sidik jari / Face ID',bioId?'Aktif di HP ini':'Buka kunci lebih cepat dengan biometrik perangkat',bioId?btn('biooff','Matikan','','','danger'):btn('bioon','Aktifkan','','','ghost')):'')
+item('Pesan di layar kunci','',`<div class="setinput"><input id="pinmsg" aria-label="Pesan di layar kunci" value="${esc(pinMsg)}" placeholder="Contoh: Untuk kita berdua">${btn('savepinmsg','Simpan','','','ghost')}</div>`,1)
+item('Latar layar kunci','Pilih warna atau foto dari galeri',`<div class="bgrow">${bgPick}</div>${pinPhoto?`<div class="photoprev" style="background-image:url('${pinPhoto}')"></div>`:''}<div class="setbtns"><label class="filebtn">${pinPhoto?'Ganti foto':'Pilih foto'}<input type="file" id="pinphoto" accept="image/*" hidden></label>${pinPhoto?btn('clearphoto','Hapus foto','','','ghost'):''}</div>`,1))
+grp('Sinkronisasi 2 HP',`<div class="setitem"><div class="settxt"><b>Status</b><small id="st">${esc(status)}</small></div></div>`
+(code?item('Kode sinkron','Rahasiakan kode ini',`<div class="setinput"><input id="synccode" aria-label="Kode sinkron" readonly value="${esc(code)}" onclick="this.select()">${btn('copycode','Salin','','','ghost')}</div><div class="setbtns">${btn('syncnow','Sinkron sekarang','','','p')}${btn('unlink','Putuskan','','','danger')}</div>`,1)
:item('HP pertama','Buat kode untuk dibagikan',btn('newcode','Buat kode','','','p')))
+item('HP kedua','Tempel kode dari HP pertama. Data di HP ini akan diganti.',`<div class="setinput"><input id="code" aria-label="Kode sinkron" placeholder="Tempel kode">${btn('join','Gabung','','','ghost')}</div>`,1))
+grp('Data',item('Cadangan JSON','Simpan salinan data ke file',btn('backup',I('download')+'Unduh','','','ghost'))
+item('Ekspor CSV','Unduh transaksi sebagai spreadsheet',btn('csv',I('download')+'CSV','','','ghost'))
+item('Pulihkan','Ambil data dari file cadangan',`<label class="filebtn">${I('upload')}Pilih file<input type="file" id="restore" accept=".json,application/json" hidden></label>`))
+grp('Zona berbahaya',item('Hapus semua data','Transaksi, anggaran, tagihan, target & utang',btn('wipe','Hapus','','','danger')))
+`</div>`}};

let lastPage='',lastTotal=null;
function render(){theme();
$('#nav').innerHTML=`<div class="brand"><span class="logo">D</span><div><b>Duitku</b><small>Keuangan pribadi</small></div></div>`
  +NAV.map(([k,ic])=>`<button type="button" data-a="go" data-id="${k}" ${k===page?'aria-current="page"':''}>${I(ic)}<span>${k}</span></button>`).join('')
  +`<div class="navfoot">${pill(online,online?'Tersambung':'Offline')}</div>`;
const changed=page!==lastPage;lastPage=page;
$('#main').innerHTML=`<header><div class="htitle"><small>${SUB[page]()}</small><h1>${page}</h1></div><button type="button" class="icon" data-a="go" data-id="Setelan" aria-label="Setelan" ${page==='Setelan'?'aria-current="page"':''}>${I('sliders')}</button></header><div class="page${changed?' enter':''}">${V[page]()}</div>`;countUp();
}

const F={budget:[['cat','Kategori',CATS],['limit','Batas per bulan','number']],bill:[['name','Nama tagihan','text'],['amount','Nominal (¥)','number'],['due','Jatuh tempo','date'],['repeat','Pengulangan',['bulanan','sekali']]],
goal:[['name','Nama (dana darurat, liburan, rumah, pendidikan)','text'],['target','Target (¥)','number'],['saved','Terkumpul (¥)','number'],['monthly','Setoran per bulan (¥)','number'],['deadline','Tenggat','date']],
debt:[['name','Nama (misal: Pinjaman buku)','text'],['type','Jenis',['utang','piutang']],['amount','Total (¥)','number'],['paid','Sudah dibayar/diterima (¥)','number'],['due','Jatuh tempo','date'],['note','Catatan (opsional)','text']]};
function payBill(id,acc){
  const x=S.bill.find(x=>x.id===id);
  if(!x||x.paid==='lunas')return;
  const u=Date.now();
  /* catat transaksi pengeluaran */
  S.tx=S.tx.filter(t=>t.id!=='pay-'+id);
  S.tx.push({id:'pay-'+id,u,date:iso(),type:'keluar',cat:CATS[6],amount:x.amount,note:x.name,acc,to:''});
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
function restore(text){let d;try{d=JSON.parse(text)}catch{}if(!d||!d.open)return toast('File cadangan tidak valid');const need=['tx','budget','bill','goal','debt'];if(!need.every(k=>Array.isArray(d[k])&&d[k].every(x=>x&&typeof x.id==='string')))return toast('File cadangan tidak valid');if(!Array.isArray(d.fav))d.fav=[];if(!Array.isArray(d.rec))d.rec=[];const u=Date.now();K.forEach(k=>{const src=d[k]||[];S[k]=merge({...S,[k]:S[k]||[]},{...S,[k]:src.map(x=>({...x,u}))})[k]});need.concat(['fav','rec']).forEach(k=>(d[k]||[]).forEach(x=>delete S.gone?.[x.id]));K.forEach(k=>{const ids=new Set((S[k]||[]).map(x=>x.id));(d[k]||[]).forEach(x=>{if(!ids.has(x.id))S[k].push({...x,u})})});S.open=d.open;S.openU=u;if(d.note!=null){S.note=d.note;S.noteU=u}save();render();toast('Data dipulihkan')}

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
const ok=()=>{if(!(+f.amount>0))return toast('Isi nominalnya dulu');if(f.type==='transfer'&&f.acc===f.to)return toast('Akun asal dan tujuan harus berbeda');const v={type:f.type,cat:f.type==='transfer'?'':f.cat,acc:f.acc,to:f.to,date:f.date||iso(),note:f.note,amount:+f.amount,u:Date.now()};const cur=S.tx.find(x=>x.id===id);if(cur)Object.assign(cur,v);else S.tx.push({id:id||uid(),...v});if(id)delete S.gone?.[id];
/* simpan preferensi terakhir */
if(!id){lastPref={acc:v.acc,cat:v.cat||lastPref.cat,type:v.type};try{localStorage.duitku_last=JSON.stringify(lastPref)}catch{}}
save();d.close();render();toast('Tersimpan ✨')};
d.onclick=e=>{const b=e.target.closest('[data-p]');if(!b)return;const{p,v}=b.dataset;if(p==='ok')return ok();if(p==='key')return key(v);if(p==='qa'){f.amount=String(+f.amount+(+v));return draw()}f[p]=v;draw()};
d.oninput=e=>{if(e.target.id==='fn')f.note=e.target.value;if(e.target.id==='fd')f.date=e.target.value};
d.onkeydown=e=>{if(e.target.tagName==='INPUT')return;if(/^[0-9]$/.test(e.key))key(e.key);if(e.key==='Backspace')key('⌫')};
d.onclose=()=>{d.onclick=d.oninput=d.onkeydown=null};draw();d.showModal()}

function form(k,id,pre={}){if(k==='tx')return txForm(id,pre);const o=id?S[k].find(x=>x.id===id):pre,d=$('#dlg');
const H={budget:['wallet','Anggaran'],bill:['receipt','Tagihan'],goal:['target','Target'],debt:['heart','Utang/Piutang']
