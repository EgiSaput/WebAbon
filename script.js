// ========== Inisialisasi AOS ==========
AOS.init({
  once: true,
  duration: 700,
  easing: 'ease-out-cubic'
});

// ========== Mobile Navigation ==========
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isShown = navLinks.classList.toggle('show');
    navToggle.setAttribute('aria-expanded', isShown ? 'true' : 'false');
    document.body.classList.toggle('nav-open', isShown);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    });
  });
}

// ========== Swiper Testimonial Slider ==========
new Swiper('.t-slider', {
  loop: true,
  autoHeight: true,
  autoplay: { delay: 4500, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true }
});

// ========== Product Modal Data (REVISI) ==========
const productDetails = {
  ayam: {
    intro:
      "Abon Ayam Bawang adalah Abon Ayam dengan taburan bawang goreng asli yang renyah menciptakan cita rasa yang lebih harum, lezat, dan menggugah selera.",
    bullets: [
      "Rasa gurih lebih mantap dari perpaduan Daging Ayam Asli dan Bawang Goreng",
      "Tekstur kering, lembut, dan renyah",
      "Praktis & serbaguna, bisa untuk banyak jenis makanan",
      "Tahan lama, aman untuk bekal atau stok makanan",
      "Disukai semua usia, dari anak hingga dewasa"
    ],
    tagline: "“Abon Ayam Bawang — gurih, harum, dan selalu siap menemani momen makan bersama keluarga. Praktis, lezat, dan bikin nagih”"
  },
  sapi: {
    intro:
      "Abon Sapi Bawang adalah Abon Sapi dengan taburan bawang goreng asli yang renyah menciptakan cita rasa yang lebih harum, lezat, dan menggugah selera.",
    bullets: [
      "Rasa gurih dan kaya rempah dari perpaduan Daging Sapi Asli dan Bawang Goreng",
      "Tekstur lembut & renyah, tidak terlalu berminyak",
      "Praktis, tinggal tabur atau langsung dimakan",
      "Tahan lama tanpa pengawet",
      "Serbaguna, cocok untuk berbagai menu"
    ],
    tagline: "“Abon Sapi Bawang  perpaduan gurihnya Daging Sapi dan harumnya Bawang Goreng yang bikin setiap suapan semakin nikmat. Praktis, lezat, dan pas untuk momen makan keluarga”"
  },
  bawang: {
    intro: "Bawang goreng yang dibuat dengan Resep dan Proses Tradisional",
    bullets: [
      "Aroma harum yang menggugah selera",
      "Rasa gurih alami tanpa tambahan MSG",
      "Tekstur renyah dan tidak mudah melempem",
      "Serbaguna, cocok untuk hampir semua jenis masakan",
      "Praktis, tinggal tabur untuk meningkatkan cita rasa makanan",
      "Banyaknya manfaat seperti antioksidan dan membantu melawan radikal bebas yang dapat merusak sel tubuh"
    ],
    tagline: "“Bawang Goreng — pedih di mata enak di rasa”"
  }
};

// ========== Modal Elemen ==========
const modal = document.getElementById('productModal');
const backdrop = document.getElementById('modalBackdrop');
const mImg = document.getElementById('mImg');
const mTitle = document.getElementById('mTitle');
const mDesc = document.getElementById('mDesc');
const mWA = document.getElementById('mWA');
const closeBtn = document.getElementById('modalClose');

function lockBodyScroll() {
  const scrollBarW = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = 'hidden';
  document.body.style.paddingRight = scrollBarW ? `${scrollBarW}px` : '';
}

function unlockBodyScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

function openModal(card) {
  const key = card.dataset.product;
  const title = card.dataset.title;
  const img = card.dataset.img;

  mTitle.textContent = title;
  mImg.src = img;
  mImg.alt = title;

  const details = productDetails[key];
  if (details) {
    const listHtml = details.bullets.map(item => `<li>${item}</li>`).join('');
    mDesc.innerHTML = `
      <p class="m-intro">${details.intro}</p>
      <ul class="m-list">${listHtml}</ul>
      <p class="m-tagline">${details.tagline}</p>
    `;
  } else {
    mDesc.innerHTML = '';
  }

  const msg = encodeURIComponent(`Halo Bona Family, saya ingin pesan ${title}.`);
  mWA.href = `https://wa.me/6281234567890?text=${msg}`;

  lockBodyScroll();
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
  unlockBodyScroll();
}

document.querySelectorAll('.product-card .view-detail, .product-card .p-media')
  .forEach(node => {
    node.addEventListener('click', e => {
      const card = e.currentTarget.closest('.product-card');
      if (!card) return;
      openModal(card);
    });
  });

if (backdrop) backdrop.addEventListener('click', closeModal);
if (closeBtn) closeBtn.addEventListener('click', closeModal);

window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
});
