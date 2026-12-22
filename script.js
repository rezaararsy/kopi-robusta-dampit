// Nomor WhatsApp tujuan pemesanan (format internasional tanpa +)
const WA_NUMBER = '6281234567890';

document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// Navbar scroll + Back to top + Mobile drawer
// =========================================================
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
const footerEl = document.querySelector('.footer');

function revealVisibleElements() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= vh + 40) {
      el.classList.add('visible');
    }
  });
}

const onScroll = () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  const footerNear = footerEl ? footerEl.getBoundingClientRect().top < window.innerHeight - 24 : false;
  toTop.classList.toggle('show', y > 600 && !footerNear);
  revealVisibleElements();
};
window.addEventListener('scroll', onScroll, { passive: true });
window.addEventListener('hashchange', () => setTimeout(revealVisibleElements, 60));

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navBackdrop = document.getElementById('navBackdrop');

function setMenuOpen(open) {
  hamburger.classList.toggle('open', open);
  navLinks.classList.toggle('open', open);
  navBackdrop.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
}

hamburger.addEventListener('click', () => {
  setMenuOpen(!navLinks.classList.contains('open'));
});
navBackdrop.addEventListener('click', () => setMenuOpen(false));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') setMenuOpen(false);
});

// =========================================================
// Reveal on scroll
// =========================================================
const io = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    io.unobserve(entry.target);
  });
}, { threshold: 0.01, rootMargin: '0px 0px 40px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
onScroll();

// =========================================================
// Toast feedback helper
// =========================================================
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}

// =========================================================
// Product category filter
// =========================================================
const filterBtns = document.querySelectorAll('#filter button');
const productGrid = document.getElementById('productGrid');
const cards = document.querySelectorAll('.product-card');

filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');

  const f = btn.dataset.filter;
  productGrid.classList.toggle('filtered', f !== 'all');
  cards.forEach(card => {
    const show = f === 'all' || card.dataset.cat === f;
    card.classList.toggle('hide', !show);
    if (show) card.classList.add('visible');
  });
}));

// =========================================================
// Interactive Flavor Radar & Cupping Explorer
// =========================================================
const FLAVOR_PROFILES = {
  natural: {
    summary: 'Karakter klasik Robusta Dampit Natural: body tebal, cokelat pekat dominan, dan aftertaste panjang.',
    metrics: { body: 90, cokelat: 85, pahit: 70, manis: 55, asam: 20 }
  },
  honey: {
    summary: 'Fine Robusta petik merah proses honey: manis gula merah dan kacang panggang yang bersih dengan pahit lembut.',
    metrics: { body: 78, cokelat: 72, pahit: 40, manis: 84, asam: 42 }
  },
  susu: {
    summary: 'Dampit Blend Kopi Susu: intensitas body maksimal dan sentuhan karamel toffee agar tetap kuat menembus susu & gula aren.',
    metrics: { body: 96, cokelat: 88, pahit: 78, manis: 62, asam: 15 }
  }
};

const radarShape = document.getElementById('radarShape');
const flavorSummary = document.getElementById('flavorSummary');
const flavorTabs = document.querySelectorAll('.flavor-tabs button');

function computePentagonPoints(metrics) {
  const order = ['body', 'cokelat', 'pahit', 'manis', 'asam'];
  const cx = 140;
  const cy = 128;
  const maxR = 100;
  return order.map((key, idx) => {
    const angle = (-90 + idx * 72) * (Math.PI / 180);
    const radius = (metrics[key] / 100) * maxR;
    const x = (cx + radius * Math.cos(angle)).toFixed(1);
    const y = (cy + radius * Math.sin(angle)).toFixed(1);
    return `${x},${y}`;
  }).join(' ');
}

function setFlavorProfile(key) {
  const profile = FLAVOR_PROFILES[key];
  if (!profile) return;

  radarShape.setAttribute('points', computePentagonPoints(profile.metrics));
  flavorSummary.textContent = profile.summary;

  Object.entries(profile.metrics).forEach(([metric, val]) => {
    const bar = document.querySelector(`.bar i[data-metric="${metric}"]`);
    const label = document.querySelector(`em[data-val="${metric}"]`);
    if (bar) bar.style.width = `${val}%`;
    if (label) label.textContent = val;
  });
}

flavorTabs.forEach(btn => btn.addEventListener('click', () => {
  flavorTabs.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  setFlavorProfile(btn.dataset.profile);
}));

setFlavorProfile('natural');

// =========================================================
// Interactive Brew Guide & Ratio Calculator
// =========================================================
const BREW_RECIPES = {
  tubruk: {
    title: 'Kopi Tubruk ala Dampit',
    coffeePerCup: 14,
    liquidPerCup: 150,
    liquidLabel: 'Air Panas',
    temp: '92°C',
    grind: 'Halus',
    tip: 'Gunakan air mineral bersuhu 92°C dan hindari mengaduk lagi setelah ampas mengendap agar tegukan tetap bersih.',
    steps: (coffee, liquid) => [
      { title: 'Takar Bubuk Kopi', desc: `Siapkan ${coffee} g kopi bubuk halus ke dalam gelas keramik hangat untuk ${liquid} ml air.` },
      { title: 'Siapkan Suhu Ideal', desc: 'Didihkan air lalu diamkan ±30 detik hingga turun ke kisaran 90–94°C agar rasa cokelat tidak gosong.' },
      { title: 'Tuang & Aduk Perlahan', desc: 'Tuang air panas secara melingkar, lalu aduk lembut 3–4 kali hingga seluruh bubuk terendam merata.' },
      { title: 'Diamkan & Nikmati', desc: 'Tunggu 4 menit sampai ampas turun sempurna ke dasar gelas. Nikmati murni atau bersama irisan gula aren.' }
    ]
  },
  kopisusu: {
    title: 'Es Kopi Susu Gula Aren',
    coffeePerCup: 18,
    liquidPerCup: 120,
    liquidLabel: 'Susu Segar',
    temp: '93°C',
    grind: 'Halus',
    tip: 'Gunakan Dampit Blend Kopi Susu dan diamkan biang kopi 1 menit sebelum dituang ke es batu agar rasa tetap padat.',
    steps: (coffee, liquid, cups) => [
      { title: 'Buat Ekstrak Kopi Pekat', desc: `Seduh ${coffee} g kopi Dampit dengan ${cups * 60} ml air panas (atau 1 shot moka pot/espresso per gelas).` },
      { title: 'Siapkan Gula Aren', desc: `Tuang ${cups * 20} ml sirup gula aren cair ke dasar gelas saji, lalu tambahkan es batu secukupnya.` },
      { title: 'Tuang Susu Segar', desc: `Tambahkan ${liquid} ml susu fresh milk dingin perlahan agar terbentuk gradasi warna yang cantik.` },
      { title: 'Sempurnakan dengan Kopi', desc: 'Tuang ekstrak kopi Dampit di bagian atas. Aduk rata sebelum dinikmati untuk perpaduan creamy dan bold.' }
    ]
  },
  v60: {
    title: 'V60 Fine Robusta Honey',
    coffeePerCup: 15,
    liquidPerCup: 225,
    liquidLabel: 'Air Seduh',
    temp: '88°C',
    grind: 'Sedang',
    tip: 'Suhu lebih rendah (88°C) pada Fine Robusta Honey membantu mengeluarkan manis brown sugar tanpa menarik rasa pahit berlebih.',
    steps: (coffee, liquid, cups) => [
      { title: 'Bilas Kertas Filter', desc: `Letakkan dripper V60, bilas filter dengan air panas lalu masukkan ${coffee} g Fine Robusta gilingan sedang.` },
      { title: 'Blooming 35 Detik', desc: `Tuang ${cups * 35} ml air bersuhu 88°C secara merata untuk melepaskan gas segar dari biji sangrai.` },
      { title: 'Tuang Bertahap', desc: `Lanjutkan penuangan melingkar dalam 2 tahap hingga total air mencapai ${liquid} ml pada menit ke-2.` },
      { title: 'Swirl & Sajikan', desc: 'Biarkan tetesan selesai di sekitar 2:30 menit, goyangkan server perlahan agar aroma kacang & gula merah terbuka.' }
    ]
  }
};

let activeBrew = 'tubruk';
let cupCount = 1;

const brewTabs = document.querySelectorAll('#brewTabs button');
const brewTitleEl = document.getElementById('brewTitle');
const cupCountEl = document.getElementById('cupCount');
const specCoffeeEl = document.getElementById('specCoffee');
const specLiquidLabelEl = document.getElementById('specLiquidLabel');
const specLiquidEl = document.getElementById('specLiquid');
const specTempEl = document.getElementById('specTemp');
const specGrindEl = document.getElementById('specGrind');
const brewStepsEl = document.getElementById('brewSteps');
const brewTipEl = document.getElementById('brewTip');

function renderBrew() {
  const recipe = BREW_RECIPES[activeBrew];
  const totalCoffee = recipe.coffeePerCup * cupCount;
  const totalLiquid = recipe.liquidPerCup * cupCount;

  brewTitleEl.textContent = recipe.title;
  cupCountEl.textContent = cupCount;
  specCoffeeEl.textContent = `${totalCoffee} g`;
  specLiquidLabelEl.textContent = recipe.liquidLabel;
  specLiquidEl.textContent = `${totalLiquid} ml`;
  specTempEl.textContent = recipe.temp;
  specGrindEl.textContent = recipe.grind;

  const steps = recipe.steps(totalCoffee, totalLiquid, cupCount);
  brewStepsEl.innerHTML = steps.map((step, i) => `
    <li>
      <span class="step-idx">0${i + 1}</span>
      <div>
        <h3>${step.title}</h3>
        <p>${step.desc}</p>
      </div>
    </li>
  `).join('');

  brewTipEl.innerHTML = `<strong>Tips Dampit:</strong> ${recipe.tip}`;
}

brewTabs.forEach(btn => btn.addEventListener('click', () => {
  brewTabs.forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  activeBrew = btn.dataset.brew;
  renderBrew();
}));

document.getElementById('cupMinus').addEventListener('click', () => {
  if (cupCount > 1) {
    cupCount -= 1;
    renderBrew();
  }
});

document.getElementById('cupPlus').addEventListener('click', () => {
  if (cupCount < 5) {
    cupCount += 1;
    renderBrew();
  }
});

renderBrew();

// =========================================================
// Order Sheet: Live total, smart grind selector, & WA submit
// =========================================================
const produkSelect = document.getElementById('produkSelect');
const qtyInput = document.getElementById('qtyInput');
const grindSelect = document.getElementById('grindSelect');
const orderTotalEl = document.getElementById('orderTotal');

const formatIDR = num => `Rp ${num.toLocaleString('id-ID')}`;

function syncOrderState() {
  const opt = produkSelect.selectedOptions[0];
  const price = Number(opt?.dataset.price || 0);
  const type = opt?.dataset.type || 'roasted';
  const qty = Math.max(1, parseInt(qtyInput.value, 10) || 1);
  orderTotalEl.textContent = formatIDR(price * qty);

  let greenOpt = grindSelect.querySelector('option[value="Green Bean (Biji Mentah)"]');
  if (type === 'green') {
    if (!greenOpt) {
      greenOpt = document.createElement('option');
      greenOpt.value = 'Green Bean (Biji Mentah)';
      greenOpt.textContent = 'Green Bean (Biji Mentah)';
      grindSelect.appendChild(greenOpt);
    }
    grindSelect.value = 'Green Bean (Biji Mentah)';
    grindSelect.disabled = true;
  } else {
    if (greenOpt) greenOpt.remove();
    grindSelect.disabled = false;
    if (type === 'bubuk' && grindSelect.value === 'Biji Utuh') {
      grindSelect.value = 'Halus (Tubruk)';
    }
  }
}

produkSelect.addEventListener('change', syncOrderState);
qtyInput.addEventListener('input', syncOrderState);

document.getElementById('qtyMinus').addEventListener('click', () => {
  const val = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1);
  qtyInput.value = val;
  syncOrderState();
});

document.getElementById('qtyPlus').addEventListener('click', () => {
  const val = (parseInt(qtyInput.value, 10) || 1) + 1;
  qtyInput.value = val;
  syncOrderState();
});

// "Pesan" buttons preselect product in order form + show toast
document.querySelectorAll('.order-btn').forEach(btn => btn.addEventListener('click', () => {
  const targetProduct = btn.dataset.product;
  produkSelect.value = targetProduct;
  syncOrderState();
  showToast(`Varian "${targetProduct}" dipilih di lembar pemesanan.`);
}));

syncOrderState();

// Submit order -> WhatsApp
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const grindVal = grindSelect.disabled ? 'Green Bean (Biji Mentah)' : grindSelect.value;
  const totalText = orderTotalEl.textContent;
  const msg =
`Halo Kopi Robusta Dampit, saya ingin memesan:

Nama: ${data.get('nama')}
Produk: ${data.get('produk')}
Jumlah: ${data.get('jumlah')}
Gilingan: ${grindVal}
Estimasi Total: ${totalText}
Alamat: ${data.get('alamat')}

Terima kasih!`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
});
