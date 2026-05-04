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
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.style.opacity   = '1';
    entry.target.style.transform = 'translateY(0)';
    observer.unobserve(entry.target);
  });
}, { threshold: 0.08 });

document.querySelectorAll('.svc, .contact__list li').forEach((el, i) => {
  el.style.opacity    = '0';
  el.style.transform  = 'translateY(20px)';
  el.style.transition = `opacity .45s ease ${i * 0.04}s, transform .45s ease ${i * 0.04}s`;
  observer.observe(el);
});

/* ── CONTACT FORM ──────────────────────────────────────────── */
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('[type=submit]');
  const orig = btn.textContent;
  btn.disabled = true;
  btn.textContent = 'Wird gesendet …';
  setTimeout(() => {
    btn.textContent = '✓ Anfrage gesendet!';
    btn.style.background = 'var(--green-dark)';
    this.reset();
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  }, 1000);
});
