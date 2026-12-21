var EVENTS = [
  {id:"tilapia", cat:"diskusi", tag:"Talkshow", tagCls:"", img:"assets/tilapia.jpg", pos:"center",
   title:"Tilapia Talk",
   short:"Obrolan utama soal transformasi tilapia Indonesia — dari benih dan pakan sampai pasar, gimana ikan sejuta umat ini naik kelas.",
   desc:"Tilapia itu salah satu komoditas budidaya paling penting di Indonesia, tapi tantangannya juga nggak sedikit: kualitas benih, efisiensi pakan, kesehatan ikan, sampai daya saing di pasar. Tilapia Talk ngumpulin obrolan itu dalam satu sesi bertema transformasi tilapia Indonesia, biar mahasiswa lihat gambaran besarnya langsung dari orang-orang di lapangannya.",
   who:"Mahasiswa perikanan, pembudidaya muda, dan yang penasaran industri tilapia",
   when:"Bagian dari rangkaian Aquafest 2026 · jam & ruangan mengikuti pengumuman resmi",
   how:"Registrasi lewat Linktree panitia",
   status:"Nama pembicara belum diumumkan di prototype ini"},
  {id:"forum", cat:"diskusi", tag:"Forum", tagCls:"", img:"assets/lab.jpg", pos:"center",
   title:"Forum Bisnis Akuakultur",
   short:"Ruang ketemu antara kampus dan pelaku usaha perairan. Ngobrol peluang, model bisnis, dan jalan masuk ke industri.",
   desc:"Budidaya yang bagus secara teknis belum tentu jalan secara bisnis. Forum ini mempertemukan mahasiswa dengan pelaku usaha akuakultur buat ngobrol hal-hal praktis: peluang pasar, kemitraan, modal, dan keterampilan apa yang sebenarnya dicari industri. Cocok buat yang lagi mikir usaha perairan sendiri atau ngincer karier di sektor ini.",
   who:"Calon wirausaha perairan, mahasiswa tingkat akhir, pelaku UMKM budidaya",
   when:"Rangkaian Aquafest 2026 · detail sesi mengikuti pengumuman resmi",
   how:"Registrasi lewat Linktree panitia",
   status:"Daftar pembicara & mitra belum diumumkan di prototype ini"},
  {id:"essay", cat:"lomba", tag:"Lomba", tagCls:"coral", img:"assets/ponds.jpg", pos:"center",
   title:"Aquaculture Innovation Essay",
   short:"Lomba esai inovasi akuakultur. Tulis gagasan lu soal budidaya yang lebih efisien dan berkelanjutan, adu sama kampus lain.",
   desc:"Punya ide soal pakan alternatif, sistem budidaya hemat air, digitalisasi kolam, atau pengolahan hasil perairan? Lomba esai ini panggungnya. Peserta menuangkan gagasan inovasi akuakultur dalam tulisan yang rapi dan berbasis data — format klasik kompetisi mahasiswa yang selalu jadi tulang punggung Aquafest.",
   who:"Mahasiswa aktif yang suka nulis dan riset",
   when:"Seleksi sebelum main event · tenggat mengikuti pengumuman resmi",
   how:"Formulir dan panduan lomba di Linktree panitia",
   status:"Tema rinci, hadiah, dan tenggat belum diumumkan di prototype ini"},
  {id:"coloring", cat:"lomba", tag:"Lomba", tagCls:"sun", img:"assets/hero.webp", pos:"82% 70%",
   title:"Coloring & Crafting Competition",
   short:"Sisi paling warna-warni Aquafest: lomba mewarnai dan crafting bertema perairan, ramah buat peserta muda dan keluarga.",
   desc:"Nggak semua orang datang ke festival perairan buat dengerin talkshow. Lomba mewarnai dan crafting ini ngasih ruang kreatif bertema ikan dan perairan — pintu masuk yang ramah buat peserta muda dan keluarga yang datang ke main event, sekalian ngenalin dunia akuakultur lewat karya.",
   who:"Peserta muda, keluarga, dan siapa pun yang suka berkarya",
   when:"Seputar main event 26–27 September 2026 · jam mengikuti rundown resmi",
   how:"Pendaftaran lewat Linktree panitia",
   status:"Kategori usia & ketentuan karya belum diumumkan di prototype ini"},
  {id:"tenant", cat:"festival", tag:"Festival", tagCls:"sun", img:"assets/feed.jpg", pos:"center",
   title:"Tenant Kuliner",
   short:"Deretan tenant kuliner di area festival. Habis keliling kolam dan booth, waktunya makan — syukur-syukur serba ikan.",
   desc:"Festival dua hari butuh bahan bakar. Area tenant kuliner jadi titik kumpul pengunjung di sela sesi: jajan, istirahat, dan ngobrol. Buat pelaku usaha kuliner, ini juga etalase buat ketemu ribuan pengunjung kampus dalam satu akhir pekan.",
   who:"Semua pengunjung; slot tenant buat pelaku usaha kuliner",
   when:"Main event 26–27 September 2026, area festival IPB",
   how:"Calon tenant daftar lewat Linktree panitia",
   status:"Daftar tenant & biaya slot belum diumumkan di prototype ini"},
  {id:"main", cat:"festival", tag:"Main event", tagCls:"coral", img:"assets/tank.jpg", pos:"center",
   title:"Main Event Dua Hari",
   short:"Puncaknya: Sabtu–Minggu 26–27 September 2026 di IPB. Booth, panggung, kuliner, dan semua rangkaian ketemu di satu tempat.",
   desc:"Semua jalan Aquafest bermuara ke sini. Dua hari festival terbuka di IPB University: panggung utama, booth komunitas dan mitra, area lomba, tenant kuliner, dan pengumuman pemenang. Inilah wajah Aquafest yang bikin dia disebut event akuakultur mahasiswa terbesar di Indonesia.",
   who:"Terbuka buat umum — mahasiswa, keluarga, komunitas perairan",
   when:"Sabtu–Minggu, 26–27 September 2026 · IPB University, Bogor",
   how:"Info akses dan registrasi lewat Linktree panitia",
   status:"Harga tiket (kalau ada) belum diumumkan — prototype nggak ngarang angka"}
];

var SCHEDULE = [
  [
    ["08.00","Gerbang dibuka & registrasi","Pengunjung check-in, ambil gelang atau tanda masuk, dan mulai keliling area booth.","Area masuk"],
    ["09.00","Opening ceremony","Pembukaan resmi Aquafest 2026 bareng panitia dan perwakilan kampus.","Panggung utama"],
    ["10.00","Tilapia Talk","Sesi utama soal transformasi tilapia Indonesia, dari benih sampai pasar.","Panggung utama"],
    ["13.00","Forum Bisnis Akuakultur","Diskusi kampus dan pelaku usaha soal peluang dan model bisnis perairan.","Area forum"],
    ["15.30","Coloring & Crafting — sesi 1","Lomba mewarnai dan crafting bertema perairan mulai jalan.","Area kreatif"],
    ["17.00","Kulineran & panggung sore","Tenant kuliner jadi pusat keramaian, panggung diisi penampilan komunitas.","Area tenant"]
  ],
  [
    ["08.30","Gerbang dibuka","Hari kedua mulai lebih santai: booth dan tenant buka dari pagi.","Area masuk"],
    ["09.30","Presentasi finalis Innovation Essay","Finalis esai inovasi mempresentasikan gagasannya di depan juri.","Area forum"],
    ["11.00","Coloring & Crafting — sesi 2","Sesi lanjutan dan penjurian karya mewarnai dan crafting.","Area kreatif"],
    ["13.30","Tur booth & jejaring mitra","Waktu khusus keliling booth mitra, komunitas, dan UMKM perairan.","Area booth"],
    ["15.30","Pengumuman pemenang","Juara esai inovasi dan karya terbaik diumumkan di panggung utama.","Panggung utama"],
    ["17.00","Closing & sampai jumpa","Penutupan Aquafest 2026 — dan teaser edisi berikutnya.","Panggung utama"]
  ]
];

var FAQS = [
  ["Aquafest itu acara apa, sih?","Aquaculture Festival adalah festival akuakultur mahasiswa IPB University yang jalan sejak 2010 dan disebut event akuakultur mahasiswa terbesar di Indonesia. Tujuannya ngenalin budidaya perairan yang efisien dan berkelanjutan ke publik, lewat talkshow, forum bisnis, lomba, dan festival dua hari."],
  ["Kapan dan di mana main event-nya?","Sabtu–Minggu, 26–27 September 2026 di IPB University, Bogor. Titik venue persisnya dan denah area mengikuti pengumuman panitia di Instagram @aquafestipb."],
  ["Tiketnya berapa?","Di prototype ini harganya sengaja nggak ditulis karena belum ada data resminya. Info akses dan pendaftaran yang valid cuma dari Linktree panitia dan Instagram @aquafestipb — cek di sana sebelum transfer ke siapa pun."],
  ["Bukan anak perikanan, boleh datang?","Boleh banget. Lomba esai dan forumnya memang condong ke mahasiswa, tapi main event, tenant kuliner, dan lomba mewarnai-crafting dirancang ramah buat umum dan keluarga."],
  ["Gimana cara daftar lomba atau tenant?","Semua formulir resmi dikumpulkan panitia di linktr.ee/aquafest.ipb. Kalau ragu, hubungi narahubung di bio Instagram-nya, Arkan Nurraihan Nugraha."],
  ["Website ini resmi?","Bukan — ini prototype konsep. Struktur halamannya meniru pengalaman website event besar, isinya diringkas dari Instagram Aquafest, dan bagian yang belum ada datanya ditandai placeholder."]
];

/* nav mobile */
var burger=document.getElementById('burger'),menu=document.getElementById('menu');
burger.addEventListener('click',function(){
  var open=menu.classList.toggle('open');
  burger.setAttribute('aria-expanded',open);
});
menu.addEventListener('click',function(e){ if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');} });

/* countdown */
var target=new Date('2026-09-26T08:00:00+07:00').getTime();
var note=document.getElementById('countNote');
if(Date.now()>target){
  /* tanggal asli sudah lewat: jalankan simulasi supaya struktur countdown tetap kebaca */
  target=Date.now()+((45*24+7)*3600+23*60+10)*1000;
  note.textContent='Mode simulasi prototype — tanggal aslinya, 26 September 2026, sudah lewat pas halaman ini dibuka, jadi angkanya dicontohkan. Di website aslinya countdown ini ngitung beneran ke hari-H.';
  note.classList.add('show');
}
function pad(n){return String(n).padStart(2,'0');}
function tick(){
  var diff=Math.max(0,target-Date.now());
  var d=Math.floor(diff/86400000),h=Math.floor(diff/3600000)%24,m=Math.floor(diff/60000)%60,s=Math.floor(diff/1000)%60;
  document.getElementById('d').textContent=pad(d);
  document.getElementById('h').textContent=pad(h);
  document.getElementById('m').textContent=pad(m);
  document.getElementById('s').textContent=pad(s);
}
tick();setInterval(tick,1000);

/* events + filter + modal */
var eventsEl=document.getElementById('events');
eventsEl.innerHTML=EVENTS.map(function(e,i){
  return '<button class="event reveal" data-cat="'+e.cat+'" data-i="'+i+'" aria-haspopup="dialog">'
    +'<span class="thumb"><img src="'+e.img+'" alt="" loading="lazy" style="object-position:'+e.pos+'"><span class="tag '+e.tagCls+'">'+e.tag+'</span></span>'
    +'<span class="body"><h3>'+e.title+'</h3><p>'+e.short+'</p><span class="more">Lihat detail →</span></span></button>';
}).join('');

document.getElementById('filters').addEventListener('click',function(ev){
  var b=ev.target.closest('button'); if(!b) return;
  this.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b);});
  var f=b.dataset.f;
  eventsEl.querySelectorAll('.event').forEach(function(c){
    c.hidden = f!=='semua' && c.dataset.cat!==f;
    if(!c.hidden) c.classList.add('in');
  });
});

var modal=document.getElementById('modalOverlay');
eventsEl.addEventListener('click',function(ev){
  var c=ev.target.closest('.event'); if(!c) return;
  var e=EVENTS[+c.dataset.i];
  document.getElementById('mImg').src=e.img;
  document.getElementById('mImg').style.objectPosition=e.pos;
  document.getElementById('mCat').textContent=e.tag+' · Aquafest 2026';
  document.getElementById('mTitle').textContent=e.title;
  document.getElementById('mDesc').textContent=e.desc;
  document.getElementById('mWho').textContent=e.who;
  document.getElementById('mWhen').textContent=e.when;
  document.getElementById('mHow').textContent=e.how;
  document.getElementById('mStatus').textContent=e.status;
  modal.classList.add('open');
  modal.querySelector('.x').focus();
});

/* schedule tabs */
var timeline=document.getElementById('timeline');
function renderDay(i){
  timeline.innerHTML=SCHEDULE[i].map(function(r){
    return '<div class="slot"><time>'+r[0]+' WIB</time><span class="node"></span>'
      +'<div class="what"><h3>'+r[1]+'</h3><p>'+r[2]+'</p></div>'
      +'<span class="where">'+r[3]+'</span></div>';
  }).join('');
}
renderDay(0);
document.querySelectorAll('.day-tabs button').forEach(function(b){
  b.addEventListener('click',function(){
    document.querySelectorAll('.day-tabs button').forEach(function(x){x.setAttribute('aria-selected',x===b);});
    renderDay(+b.dataset.day);
  });
});

/* faq */
document.getElementById('faqList').innerHTML=FAQS.map(function(f,i){
  return '<div class="faq-item'+(i===0?' open':'')+'"><button aria-expanded="'+(i===0)+'">'+f[0]+'<span class="plus">+</span></button><div class="ans">'+f[1]+'</div></div>';
}).join('');
document.getElementById('faqList').addEventListener('click',function(ev){
  var b=ev.target.closest('button'); if(!b) return;
  var item=b.parentElement, was=item.classList.contains('open');
  this.querySelectorAll('.faq-item').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false');});
  if(!was){item.classList.add('open');b.setAttribute('aria-expanded','true');}
});

/* lightbox */
var lb=document.getElementById('lightbox');
document.getElementById('gallery').addEventListener('click',function(ev){
  var b=ev.target.closest('button'); if(!b) return;
  var img=b.querySelector('img');
  document.getElementById('lbImg').src=img.src;
  document.getElementById('lbImg').alt=img.alt;
  document.getElementById('lbCap').textContent=b.dataset.cap+' · referensi visual, bukan dokumentasi Aquafest';
  lb.classList.add('open');
});

/* close overlays */
document.querySelectorAll('.overlay').forEach(function(o){
  o.addEventListener('click',function(ev){
    if(ev.target===o||ev.target.closest('[data-close]')) o.classList.remove('open');
  });
});
document.addEventListener('keydown',function(ev){
  if(ev.key==='Escape') document.querySelectorAll('.overlay.open').forEach(function(o){o.classList.remove('open');});
});

/* reveal */
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);} });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});
}else{
  document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
}
