// ============ DATA PAKET ============
const packages = [
  {
    id:1, name:"Paket Rafting Super Hemat", price:200000,
    img:"images/gallery-1.jpg",
    tag:"SUPER HEMAT",
    desc:"Paket rafting paling terjangkau, cocok untuk pemula & keluarga yang ingin mencoba serunya arung jeram tanpa ribet.",
    includes:["Rafting trip 12 km sungai cisadane","Instruktur & tim rescue","Helmet, Pelampung, Dayung,","Local Transport","Gazebo","toilet & ruang bilas","Free Live musik / Karaoke","Asuransi Pengobatan Ringan"]
  },
  {
    id:2, name:"Paket Rafting Hemat", price:220000,
    img:"images/gallery-2.jpg",
    tag:"HEMAT",
    desc:"Rafting seru dengan tambahan welcome drink, snack tradisional, dan kelapa muda segar setelah pengarungan.",
    includes:["Rafting trip 12 km sungai cisadane","Instruktur & tim rescue","Helmet, Pelampung, Dayung,","Welcome Drink","Snack Tradisional","Kelapa Muda","Local Transport","Gazebo","toilet & ruang bilas","Free Live musik / Karaoke","Asuransi Pengobatan Ringan"]
  },
  {
    id:3, name:"Paket Rafting Special", price:250000,
    img:"images/gallery-3.jpg",
    tag:"SPECIAL",
    desc:"Paket lengkap dengan makan siang, snack, dan kelapa muda — pengalaman rafting paling memuaskan.",
    includes:["Rafting trip 12 km sungai cisadane","Instruktur & tim rescue","Helmet, Pelampung, Dayung,","Welcome Drink","Snack Tradisional","Makan 1x","Kelapa Muda","Local Transport","Gazebo","toilet & ruang bilas","Free Live musik / Karaoke","Asuransi Pengobatan Ringan"]
  },
  {
    id:4, name:"Paket Outbound Fun Games", price:150000,
    img:"images/gallery-4.jpg",
    tag:"FUN GAMES",
    desc:"Rangkaian permainan seru untuk kebersamaan tim, lengkap dengan instruktur dan perlengkapan lapangan.",
    includes:["Design program fun games","Master game","All equipment & Accessories","Sound system untuk kegiatan lapangan","Mineral Water","Souvenir eksklusif","Medical asisten"]
  },
  {
    id:5, name:"Paket Outbound Fun Team Building", price:250000,
    img:"images/gallery-5.jpg",
    tag:"FUN TEAM BUILDING",
    desc:"Program team building lengkap dengan review & debrief, cocok untuk mempererat kekompakan tim perusahaan.",
    includes:["Design program fun games","Master game","All equipment & Accessories","Review program","De brief","Sound system untuk kegiatan lapangan","Mineral Water","Medical asisten"]
  },
  {
    id:6, name:"Paket Tracking Curug Cikaracak", price:230000,
    img:"images/gallery-6.jpg",
    tag:"TRACKING",
    desc:"Jelajahi keindahan Curug Cikaracak lewat trek alam, lengkap dengan makan siang dan live musik karaoke.",
    includes:["Trasportasi","Tiket masuk curug","Snack dan air mineral","kamar bilas & toilet","Gazebo","Makan siang 1x","Live musik karaoke"]
  },
  {
    id:7, name:"Paket Paint Ball 40 Peluru", price:170000,
    img:"images/gallery-7.jpg",
    tag:"PAINT BALL",
    desc:"Rasakan sensasi perang-perangan seru dengan senjata tipmen 98 dan 40 peluru per orang di war area yang menantang.",
    includes:["Instructure","Senjata tipmen 98 custome semi otomatic","Seragam, Helmet, Body vest","40 butir peluru per senjata","Seting war area ( barikade, jaring)","Mineral water","Smoke effect (bom asap)"]
  },
  {
    id:8, name:"Paket Paint Ball 30 Peluru", price:150000,
    img:"images/gallery-8.jpg",
    tag:"PAINT BALL",
    desc:"Keseruan paint ball dengan 30 peluru per orang, lengkap dengan seragam dan perlengkapan safety.",
    includes:["Instructure","Senjata tipmen 98 custome semi otomatic","Seragam, Helmet, Body vest","30 butir peluru per senjata","Seting war area ( barikade, jaring)","Mineral water","Smoke effect (bom asap)"]
  },
  {
    id:9, name:"Paket ATV Adventure 25", price:175000,
    img:"images/gallery-9.jpg",
    tag:"ATV",
    desc:"Pacu adrenalin naik ATV selama 25 menit menyusuri jalur off-road yang menantang.",
    includes:["Air mineral","Atv Duration 25 Menit"]
  },
  {
    id:10, name:"Paket ATV Adventure 50", price:300000,
    img:"images/gallery-10.jpg",
    tag:"ATV",
    desc:"Sensasi berkendara ATV lebih lama, 50 menit, untuk pengalaman off-road yang lebih puas.",
    includes:["Air mineral","Atv Duration 50 Menit"]
  },
  {
    id:11, name:"Paket Jungle Offroad Adventure", price:370000,
    img:"images/gallery-11.jpg",
    tag:"OFFROAD",
    desc:"Petualangan offroad seru naik Land Rover menyusuri jalur hutan, minimal 7 orang per mobil.",
    includes:["Mobil Lan Rover","Tiket Retribusi Jalur Road","1 mobil 7 orang","Mineral Water","Minimum Order 7 orang","Rest Area (Track off road","toilet"]
  },
  {
    id:12, name:"Paket Camping Ceria", price:350000,
    img:"images/gallery-12.jpg",
    tag:"CAMPING",
    desc:"Nikmati malam seru berkemah lengkap dengan tenda, api unggun, dan live musik karaoke.",
    includes:["Tenda dome isi 3 orang","sleeping bag","matras","3x makan","2x coffe break","Gajebo / lesehan","Kamar bilas","Api unggun","Sound music / karaoke"]
  },
];

// ============ RENDER PACKAGES ============
const grid = document.getElementById('packageGrid');
const allGrid = document.getElementById('allPackagesGrid');
const selectPaket = document.getElementById('paket');

// Berapa paket yang ditampilkan di section utama sebelum "Lihat Semua Paket"
const HOMEPAGE_PACKAGE_COUNT = 6;

function renderPackageCard(p, i){
  const delay = (i % 6) * 60;
  return `
    <div class="package-card reveal bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col" style="transition-delay:${delay}ms">
      <div class="img-wrap h-28 sm:h-32 relative">
        <img src="${p.img}" alt="${p.name}" class="w-full h-full object-cover" onerror="this.src='images/placeholder.jpg'" loading="lazy" />
        <span class="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#FF6A3D] text-white text-[9px] sm:text-xs font-bold px-2 py-0.5 sm:px-3 sm:py-1 rounded-full">${p.tag}</span>
      </div>
      <div class="p-2.5 sm:p-4 flex flex-col flex-1">
        <h3 class="font-bold text-[12px] sm:text-lg text-[#0E5C68] mb-2 sm:mb-3 leading-snug line-clamp-2 flex-1">${p.name}</h3>
        <button onclick="openModal(${p.id})" class="btn-primary w-full !py-2 sm:!py-2.5 !px-2 !rounded-full text-[11px] sm:text-sm flex items-center justify-center gap-1.5"><i class="fas fa-eye text-[10px] sm:text-xs"></i><span>Detail</span></button>
      </div>
    </div>`;
}

packages.forEach((p, i) => {
  const cardHtml = renderPackageCard(p, i);

  // 6 paket pertama tampil di homepage
  if (i < HOMEPAGE_PACKAGE_COUNT) {
    grid.innerHTML += cardHtml;
  }

  // Semua 12 paket tampil di halaman "Lihat Semua Paket"
  if (allGrid) {
    allGrid.innerHTML += cardHtml;
  }

  selectPaket.innerHTML += `<option value="${p.id}" data-price="${p.price}">${p.name} - Rp ${p.price.toLocaleString('id-ID')}</option>`;
});

// ============ MODAL ============
function formatRp(n){ return 'Rp '+n.toLocaleString('id-ID'); }
function openModal(id){
  const p = packages.find(x=>x.id===id);
  const includesList = p.includes.map(x=>`<li class="flex gap-2"><i class="fas fa-check-circle text-green-500 mt-1"></i>${x}</li>`).join('');
  document.getElementById('modalBody').innerHTML = `
    <div class="relative">
      <img src="${p.img}" class="w-full h-56 object-cover" onerror="this.src='images/placeholder.jpg'" />
      <button onclick="closeModal()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-white hover:bg-[#FF6A3D] hover:text-white transition flex items-center justify-center shadow-lg"><i class="fas fa-times"></i></button>
      <span class="absolute bottom-3 left-3 bg-[#FF6A3D] text-white text-xs font-bold px-3 py-1 rounded-full">${p.tag}</span>
    </div>
    <div class="p-6">
      <h3 class="text-2xl font-black text-[#0E5C68]">${p.name}</h3>
      <p class="text-slate-600 mt-2 text-sm">${p.desc}</p>
      <div class="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-blue-50 p-4 rounded-xl">
        <div>
          <p class="text-xs text-slate-500">Harga per Orang</p>
          <p class="text-xl sm:text-2xl font-black text-[#E14F22] whitespace-nowrap">${formatRp(p.price)}</p>
        </div>
        <a href="#booking" onclick="closeModal();showOnlySection('booking');document.getElementById('paket').value='${p.id}';updateTotal();" class="btn-primary !py-2 !px-5 text-sm text-center w-full sm:w-auto">Pilih Paket</a>
      </div>
      <h4 class="font-bold mt-6 mb-3 text-[#0E5C68]"><i class="fas fa-gift text-[#FF6A3D] mr-2"></i>Include Paket:</h4>
      <ul class="space-y-2 text-sm text-slate-700">${includesList}</ul>
    </div>`;
  document.getElementById('modal').classList.add('active');
}
function closeModal(){ document.getElementById('modal').classList.remove('active'); }

// ============ TESTIMONIALS ============
const testi = [
  { name:"Ahmad Rizky", rating:5, text:"Pengalaman luar biasa! Pemandu ramah dan profesional, peralatan lengkap, dan yang pasti seru banget. Recommended untuk outing kantor!", avatar:"AR" },
  { name:"Siti Nurhaliza", rating:5, text:"Awalnya takut, tapi setelah coba ternyata nagih! Anak-anak senang banget, keamanan dijaga ketat. Thank you Rafting Syifa!", avatar:"SN" },
  { name:"Budi Santoso", rating:5, text:"Harga sangat worth it, fasilitas lengkap tidak ada biaya tambahan. Foto-foto juga bagus banget, sudah termasuk. Pasti balik lagi!", avatar:"BS" },
  { name:"Dewi Lestari", rating:5, text:"Seru abis! Arusnya mantap tapi tetap aman karena pemandu sangat berpengalaman. Makan siangnya juga enak banget, puas!", avatar:"DL" },
  { name:"Rendi Pratama", rating:5, text:"Spotnya instagramable, cocok buat yang suka foto. Tim dokumentasi mereka juga jago. Paket private-nya worth banget!", avatar:"RP" }
];

let testiIdx = 0;
const track = document.getElementById("testiTrack");
const dots = document.getElementById("testiDots");
const avatarColors = [
  "from-[#FF6A3D] to-[#C43D16]",
  "from-blue-500 to-blue-700",
  "from-emerald-500 to-emerald-700",
  "from-purple-500 to-purple-700",
  "from-amber-500 to-amber-700"
];

testi.forEach((t, i) => {
  const stars = "★".repeat(t.rating) + "☆".repeat(5 - t.rating);
  const color = avatarColors[i % avatarColors.length];

  track.innerHTML += `
    <div class="testi-slide shrink-0 snap-center w-[80%] sm:w-[62%] transition-all duration-500 ease-out" style="opacity:.55;">
      <div class="relative pt-9">
        <div class="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white font-bold text-lg shadow-lg ring-4 ring-[#0E5C68] z-10">
          ${t.avatar}
        </div>
        <div class="bg-white/10 border border-white/20 rounded-2xl pt-12 pb-8 px-6 sm:px-8 text-center h-[320px] sm:h-[300px] flex flex-col justify-center overflow-hidden">
          <h4 class="font-bold text-lg">${t.name}</h4>
          <p class="star text-sm mt-1 tracking-wider">${stars}</p>
          <p class="text-blue-50 italic leading-relaxed mt-4 text-sm sm:text-base line-clamp-5">
            "${t.text}"
          </p>
        </div>
      </div>
    </div>
  `;

  dots.innerHTML += `
    <button
      onclick="goTesti(${i})"
      class="w-2.5 h-2.5 rounded-full ${i === 0 ? 'bg-red-400' : 'bg-white/30'} transition">
    </button>
  `;
});

const slides = [...track.children];

function updateActiveVisual(){
  const trackRect = track.getBoundingClientRect();
  const trackCenter = trackRect.left + trackRect.width / 2;
  let closest = 0;
  let closestDist = Infinity;

  slides.forEach((slide, i) => {
    const r = slide.getBoundingClientRect();
    const slideCenter = r.left + r.width / 2;
    const dist = Math.abs(slideCenter - trackCenter);
    if (dist < closestDist) { closestDist = dist; closest = i; }

    if (dist < r.width * 0.5) {
      const ratio = 1 - (dist / (r.width * 0.5));
      const opacity = 0.55 + ratio * 0.45;
      slide.style.transform = `scale(1)`;
      slide.style.opacity = opacity;
    } else {
      slide.style.transform = `scale(1)`;
      slide.style.opacity = .55;
    }
  });

  if (closest !== testiIdx) {
    testiIdx = closest;
    [...dots.children].forEach((d, k) => {
      d.className = `w-2.5 h-2.5 rounded-full transition ${
        k === testiIdx ? "bg-red-400" : "bg-white/30"
      }`;
    });
  }
}

let scrollTicking = false;
track.addEventListener('scroll', () => {
  if (!scrollTicking) {
    requestAnimationFrame(() => { updateActiveVisual(); scrollTicking = false; });
    scrollTicking = true;
  }
});
window.addEventListener('resize', updateActiveVisual);
setTimeout(updateActiveVisual, 100);

function goTesti(i) {
  if (i < 0) i = testi.length - 1;
  if (i >= testi.length) i = 0;
  const slide = slides[i];
  const target = slide.offsetLeft - (track.clientWidth - slide.offsetWidth) / 2;
  track.scrollTo({ left: target, behavior: 'smooth' });
  testiIdx = i;
}

function changeTesti(dir) {
  goTesti(testiIdx + dir);
}

setInterval(() => changeTesti(1), 6000);

// ============ FORM & WA ============
function updateTotal(){
  const sel = document.getElementById('paket');
  const qty = parseInt(document.getElementById('jumlah').value) || 0;
  const price = sel.value ? packages.find(p=>p.id==sel.value).price : 0;
  document.getElementById('totalHarga').textContent = formatRp(price * qty);
}

function submitBooking(e){
  e.preventDefault();
  const nama = document.getElementById('nama').value.trim();
  const wa = document.getElementById('wa').value.trim();
  const paketId = document.getElementById('paket').value;
  const jumlah = document.getElementById('jumlah').value;
  const catatan = document.getElementById('catatan').value.trim() || '-';
  if(!nama||!wa||!paketId) { alert('Mohon lengkapi data wajib!'); return; }

  const paket = packages.find(p=>p.id==paketId);
  const total = paket.price * parseInt(jumlah);
  const msg = `Halo Admin Rafting Syifa Adventure, saya ingin booking paket rafting. Berikut datanya:%0A%0A`+
              `- Nama: ${nama}%0A`+
              `- No. WA: ${wa}%0A`+
              `- Paket: ${paket.name}%0A`+
              `- Jumlah Orang: ${jumlah} Pax%0A`+
              `- Catatan: ${catatan}%0A`+
              `- Total Harga: Rp ${total.toLocaleString('id-ID')}`;
  window.open(`https://wa.me/6289512559848?text=${msg}`, '_blank');

  // Kosongkan lagi form setelah data terkirim, supaya kalau user balik ke web
  // form-nya sudah bersih lagi (tidak menyisakan data pesanan sebelumnya)
  document.getElementById('bookingForm').reset();
  updateTotal();
}

// ============ SCROLL REVEAL ============
const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('show'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el=> observer.observe(el));

// ============ MOBILE MENU (buka/tutup panel hamburger) ============
const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = document.getElementById("menuIcon");
const mobileMenuOverlay = document.getElementById("mobileMenuOverlay");

menuToggle.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
  menuIcon.classList.toggle("fa-bars");
  menuIcon.classList.toggle("fa-times");
  mobileMenuOverlay.classList.toggle("open");
  document.body.classList.toggle("menu-locked");
  document.documentElement.classList.toggle("menu-locked");
});

function closeMobileMenu(){
  mobileMenu.classList.remove('open');
  menuIcon.classList.add('fa-bars');
  menuIcon.classList.remove('fa-times');
  mobileMenuOverlay.classList.remove('open');
  document.body.classList.remove('menu-locked');
  document.documentElement.classList.remove('menu-locked');
}

// ============ NAVIGASI PER-SECTION ============
// Daftar semua section utama di halaman (id-nya). Footer TIDAK dimasukkan
// di sini karena footer memang harus selalu kelihatan di semua tampilan.
// "all-packages" ikut dimasukkan supaya halaman "Lihat Semua Paket" juga
// otomatis disembunyikan lagi saat user pindah ke section lain.
const allSectionIds = ['home','why','profil','packages','gallery','testimoni','booking','contact','all-packages'];

function showOnlySection(targetId){
  allSectionIds.forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;

    // "all-packages" adalah halaman terpisah: hanya boleh tampil kalau
    // memang sedang dituju. Ia TIDAK ikut ditampilkan saat targetId
    // "home" (beda dari section normal lain yang semuanya tampil di home).
    if (id === 'all-packages') {
      el.style.display = (targetId === 'all-packages') ? '' : 'none';
      return;
    }

    if (targetId === 'home' || id === targetId) {
      el.style.display = '';
    } else {
      el.style.display = 'none';
    }
  });
  window.scrollTo({ top: 0, behavior: 'auto' });
  if (history.pushState) {
    history.pushState(null, '', '#' + targetId);
  }
}

// Terapkan ke semua link di navbar desktop & menu mobile (termasuk tombol
// "Pesan Sekarang" di navbar). Link lain di luar navbar (misal tombol
// "Pilih Paket" di modal, atau link di footer) tetap scroll biasa seperti semula.
document.querySelectorAll('#mainNavbar a[href^="#"], #mobileMenu a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href').slice(1);
    showOnlySection(targetId);
    closeMobileMenu();
  });
});

// Tombol "Lihat Semua Paket" & "Kembali" di halaman semua paket
const viewAllPackagesBtn = document.getElementById('viewAllPackagesBtn');
if (viewAllPackagesBtn) {
  viewAllPackagesBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showOnlySection('all-packages');
  });
}

const backToPackagesBtn = document.getElementById('backToPackagesBtn');
if (backToPackagesBtn) {
  backToPackagesBtn.addEventListener('click', (e) => {
    e.preventDefault();
    showOnlySection('home');
  });
}

// Sinkronkan tampilan dengan tombol Back/Forward browser juga (bukan cuma
// klik menu navbar), supaya user bisa "kembali" pakai tombol back browser.
window.addEventListener('popstate', () => {
  const hash = window.location.hash ? window.location.hash.slice(1) : 'home';
  showOnlySection(allSectionIds.includes(hash) ? hash : 'home');
});
const galleryImages = [
  "images/gallery-1.jpg",
  "images/gallery-2.jpg",
  "images/gallery-3.jpg",
  "images/rp1.jpg",
  "images/rp2.jpg",
  "images/rp3.jpg",
  "images/rp4.jpg",
  "images/rp5.jpg"
];
let lightboxIdx = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');

function renderLightbox(){
  lightboxImg.src = galleryImages[lightboxIdx];
  lightboxImg.onerror = function(){ this.src = 'images/placeholder.jpg'; };
}

function openLightbox(i){
  lightboxIdx = i;
  renderLightbox();
  lightbox.classList.add('active');
}

function closeLightbox(){
  lightbox.classList.remove('active');
}

function changeLightbox(dir){
  lightboxIdx = (lightboxIdx + dir + galleryImages.length) % galleryImages.length;
  renderLightbox();
}

document.addEventListener('keydown', e=>{
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'ArrowRight') changeLightbox(1);
  if (e.key === 'ArrowLeft') changeLightbox(-1);
});

// ESC close modal
document.addEventListener('keydown', e=>{ if(e.key==='Escape'){ closeModal(); closeLightbox(); } });

// ====== NAVBAR STYLE ON SCROLL ======
const mainNavbar = document.getElementById('mainNavbar');
if (mainNavbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainNavbar.classList.add('scrolled');
    } else {
      mainNavbar.classList.remove('scrolled');
    }
  });
}