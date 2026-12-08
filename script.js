// Nomor WhatsApp tujuan pemesanan (format internasional tanpa +)
const WA_NUMBER = '6281234567890';

document.getElementById('year').textContent = new Date().getFullYear();

// Navbar scroll + back to top
const navbar = document.getElementById('navbar');
const toTop = document.getElementById('toTop');
const onScroll = () => {
  const y = window.scrollY;
  navbar.classList.toggle('scrolled', y > 40);
  toTop.classList.toggle('show', y > 600);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  hamburger.classList.remove('open');
  navLinks.classList.remove('open');
}));

// Reveal on scroll + taste bars
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('visible');
    e.target.querySelectorAll('.bar i').forEach(b => (b.style.width = b.dataset.w + '%'));
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Product filter
const filterBtns = document.querySelectorAll('#filter button');
const cards = document.querySelectorAll('.product-card');
filterBtns.forEach(btn => btn.addEventListener('click', () => {
  filterBtns.forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const f = btn.dataset.filter;
  cards.forEach(c => {
    const show = f === 'all' || c.dataset.cat === f;
    c.classList.toggle('hide', !show);
    if (show) c.classList.add('visible');
  });
}));

// "Pesan" buttons preselect product in form
const produkSelect = document.getElementById('produkSelect');
document.querySelectorAll('.order-btn').forEach(btn => btn.addEventListener('click', () => {
  produkSelect.value = btn.dataset.product;
}));

// Testimonial slider
const track = document.getElementById('testiTrack');
const dotsWrap = document.getElementById('testiDots');
const slides = track.children.length;
let current = 0;
for (let i = 0; i < slides; i++) {
  const d = document.createElement('button');
  d.setAttribute('aria-label', `Testimoni ${i + 1}`);
  d.addEventListener('click', () => { go(i); restart(); });
  dotsWrap.appendChild(d);
}
function go(i) {
  current = (i + slides) % slides;
  track.style.transform = `translateX(-${current * 100}%)`;
  [...dotsWrap.children].forEach((d, idx) => d.classList.toggle('active', idx === current));
}
let timer;
const restart = () => { clearInterval(timer); timer = setInterval(() => go(current + 1), 5000); };
go(0); restart();

// Order form -> WhatsApp
document.getElementById('orderForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const msg =
`Halo Kopi Robusta Dampit, saya ingin memesan:

Nama: ${data.get('nama')}
Produk: ${data.get('produk')}
Jumlah: ${data.get('jumlah')}
Gilingan: ${data.get('gilingan')}
Alamat: ${data.get('alamat')}

Terima kasih!`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
});
