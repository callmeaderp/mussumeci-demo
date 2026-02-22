/* ── Mobile Nav Toggle ────────────────────────────────────── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobile-menu');
const mobileLinks = mobileMenu?.querySelectorAll('a');

burger?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden');
  burger.setAttribute('aria-expanded', !open);
  // swap icon
  burger.querySelector('.icon-open').classList.toggle('hidden');
  burger.querySelector('.icon-close').classList.toggle('hidden');
});

mobileLinks?.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    burger.setAttribute('aria-expanded', 'false');
    burger.querySelector('.icon-open').classList.remove('hidden');
    burger.querySelector('.icon-close').classList.add('hidden');
  });
});

/* ── Sticky Nav Shadow ────────────────────────────────────── */
const nav = document.getElementById('main-nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('nav-scrolled', window.scrollY > 40);
}, { passive: true });

/* ── IntersectionObserver — Scroll Animations ─────────────── */
const animEls = document.querySelectorAll('.anim');
const animObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        animObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
);
animEls.forEach(el => animObserver.observe(el));

// Fallback: reveal elements already in/near viewport on load
requestAnimationFrame(() => {
  animEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 50) {
      el.classList.add('visible');
      animObserver.unobserve(el);
    }
  });
});

/* ── Counter Animation ────────────────────────────────────── */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  const duration = 2200;
  let start = null;

  function ease(t) {
    return 1 - Math.pow(1 - t, 3);  // cubic ease-out
  }

  function tick(ts) {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    const value = Math.round(ease(progress) * target);
    el.textContent = prefix + value.toLocaleString() + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

const counters = document.querySelectorAll('[data-count]');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCounter(e.target);
        counterObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.3 }
);
counters.forEach(el => counterObserver.observe(el));

/* ── Active Nav Highlighting ──────────────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY + 120;
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { passive: true });

/* ── Contact Form Demo ────────────────────────────────────── */
const form = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!submitBtn) return;
  const original = submitBtn.innerHTML;
  submitBtn.innerHTML = `
    <svg class="inline w-5 h-5 mr-1 -mt-0.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/>
    </svg>
    Message Sent!
  `;
  submitBtn.disabled = true;
  submitBtn.classList.remove('bg-electric-500', 'hover:bg-electric-600');
  submitBtn.classList.add('bg-green-500');
  setTimeout(() => {
    submitBtn.innerHTML = original;
    submitBtn.disabled = false;
    submitBtn.classList.remove('bg-green-500');
    submitBtn.classList.add('bg-electric-500', 'hover:bg-electric-600');
    form.reset();
  }, 3500);
});

/* ── Dynamic Year ─────────────────────────────────────────── */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
