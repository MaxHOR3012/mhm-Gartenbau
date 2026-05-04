/* ── HEADER SCROLL ─────────────────────────────────────────── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

/* ── MOBILE NAV ────────────────────────────────────────────── */
const navToggle = document.getElementById('navToggle');
const nav       = document.getElementById('nav');
const spans     = navToggle.querySelectorAll('span');

function openNav(open) {
  nav.classList.toggle('open', open);
  navToggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
  document.body.style.overflow = open ? 'hidden' : '';
  spans[0].style.transform = open ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity   = open ? '0' : '';
  spans[2].style.transform = open ? 'translateY(-7px) rotate(-45deg)' : '';
}

navToggle.addEventListener('click', () => openNav(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => openNav(false)));

/* ── SCROLL REVEAL ─────────────────────────────────────────── */
const items = Array.from(document.querySelectorAll('.ref-item'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.06 });

items.forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 0.06}s`;
  revealObserver.observe(el);
});

/* ── LIGHTBOX ──────────────────────────────────────────────── */
const lightbox  = document.getElementById('lightbox');
const lbImg     = document.getElementById('lbImg');
const lbCounter = document.getElementById('lbCounter');
let current = 0;

function openLightbox(index) {
  current = index;
  lbImg.src = items[current].dataset.src;
  lbImg.alt = items[current].querySelector('img').alt;
  lbCounter.textContent = `${current + 1} / ${items.length}`;
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
  lbImg.src = '';
}

function showNext() { openLightbox((current + 1) % items.length); }
function showPrev() { openLightbox((current - 1 + items.length) % items.length); }

items.forEach((item, i) => item.addEventListener('click', () => openLightbox(i)));
document.getElementById('lbClose').addEventListener('click', closeLightbox);
document.getElementById('lbNext').addEventListener('click', showNext);
document.getElementById('lbPrev').addEventListener('click', showPrev);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape')     closeLightbox();
  if (e.key === 'ArrowRight') showNext();
  if (e.key === 'ArrowLeft')  showPrev();
});
