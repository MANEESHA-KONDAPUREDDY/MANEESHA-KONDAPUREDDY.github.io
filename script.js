// =====================================================================
// Maneesha Kondapureddy — portfolio interactions
// =====================================================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ========== Split hero name into letters ==========
document.querySelectorAll('.split-letters').forEach((el) => {
  const text = el.textContent;
  el.setAttribute('aria-label', text);
  el.textContent = '';
  [...text].forEach((ch, i) => {
    const span = document.createElement('span');
    span.className = 'ch';
    span.setAttribute('aria-hidden', 'true');
    span.style.setProperty('--i', i);
    span.textContent = ch === ' ' ? ' ' : ch;
    el.appendChild(span);
  });
});

// ========== Floating particles in the hero ==========
const particles = document.getElementById('particles');
if (particles && !reduceMotion) {
  const colors = ['#7c5cff', '#00d4ff', '#a78bfa', '#22d3ee'];
  const count = window.innerWidth < 700 ? 12 : 26;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('span');
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--s', (2 + Math.random() * 4).toFixed(1) + 'px');
    p.style.setProperty('--d', (9 + Math.random() * 10).toFixed(1) + 's');
    p.style.setProperty('--delay', (-Math.random() * 18).toFixed(1) + 's');
    p.style.setProperty('--x', (Math.random() * 120 - 60).toFixed(0) + 'px');
    p.style.setProperty('--c', colors[i % colors.length]);
    particles.appendChild(p);
  }
}

// ========== Intro loader -> hero entrance ==========
let started = false;
function startPage() {
  if (started) return;
  started = true;
  document.body.classList.add('loaded');
  setTimeout(() => {
    document.querySelectorAll('.hero .count').forEach(countUp);
  }, reduceMotion ? 0 : 900);
}
const t0 = performance.now();
window.addEventListener('load', () => {
  const wait = reduceMotion ? 0 : Math.max(0, 1000 - (performance.now() - t0));
  setTimeout(startPage, wait);
});
setTimeout(startPage, 3000); // failsafe if some asset hangs

// ========== Count-up numbers ==========
function countUp(el) {
  if (el.dataset.done) return;
  el.dataset.done = '1';
  const to = parseFloat(el.dataset.to);
  const dec = parseInt(el.dataset.decimals || '0', 10);
  if (reduceMotion) { el.textContent = to.toFixed(dec); return; }
  const dur = 1600;
  const start = performance.now();
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  function frame(now) {
    const t = Math.min(1, (now - start) / dur);
    el.textContent = (to * ease(t)).toFixed(dec);
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

// ========== Stagger groups: give each child an increasing delay ==========
document.querySelectorAll('[data-stagger]').forEach((group) => {
  const step = parseInt(group.dataset.stagger || '90', 10) || 90;
  const base = parseInt(group.dataset.staggerBase || '0', 10) || 0;
  [...group.children].forEach((child, i) => {
    if (!child.dataset.delay) child.dataset.delay = String(base + i * step);
  });
});

// ========== Reveal on scroll (all variants) ==========
const revealSel = '.reveal, .fade-up, .fade-left, .fade-right, .scale-in, .blur-in, .flip-up, .zoom-out, .pop-in, .clip-reveal, .mask-title';
const revealEls = document.querySelectorAll(revealSel);

if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || '0', 10);
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
  revealEls.forEach((el) => revealObserver.observe(el));
}

// ========== Scroll-driven effects (one rAF loop) ==========
const scrollProgress = document.getElementById('scrollProgress');
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');
const timeline = document.getElementById('timeline');
const timelineProgress = document.getElementById('timelineProgress');
const timelineItems = timeline ? [...timeline.querySelectorAll('.timeline-item')] : [];
const parallaxEls = [...document.querySelectorAll('[data-parallax]')];
const heroPhoto = document.getElementById('heroPhoto');
const sections = [...document.querySelectorAll('section[id]')];
const navLinks = [...document.querySelectorAll('.nav-links a')];
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  const vh = window.innerHeight;
  const docH = document.documentElement.scrollHeight - vh;
  const p = docH > 0 ? y / docH : 0;

  if (scrollProgress) scrollProgress.style.width = (p * 100) + '%';
  if (nav) nav.classList.toggle('scrolled', y > 20);
  if (toTop) {
    toTop.classList.toggle('show', y > vh * 0.8);
    toTop.style.setProperty('--p', p.toFixed(3));
  }

  // Timeline line fills as you scroll through it
  if (timeline && timelineProgress) {
    const r = timeline.getBoundingClientRect();
    const fill = Math.min(1, Math.max(0, (vh * 0.65 - r.top) / r.height));
    timelineProgress.style.setProperty('--p', fill.toFixed(3));
    const lineY = r.top + fill * r.height;
    timelineItems.forEach((it) => {
      const m = it.querySelector('.timeline-marker');
      if (m) it.classList.toggle('lit', m.getBoundingClientRect().top < lineY);
    });
  }

  // Parallax (uses the `translate` property so it doesn't fight CSS animations)
  if (!reduceMotion && y < vh * 1.5) {
    parallaxEls.forEach((el) => {
      const f = parseFloat(el.dataset.parallax) || 0;
      el.style.translate = `0 ${(y * f).toFixed(1)}px`;
    });
    if (heroPhoto && window.innerWidth > 980) heroPhoto.style.translate = `0 ${(y * 0.08).toFixed(1)}px`;
  }

  // Scroll-spy for nav links
  let current = '';
  sections.forEach((s) => { if (s.getBoundingClientRect().top < vh * 0.4) current = s.id; });
  navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + current));

  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
}, { passive: true });
window.addEventListener('resize', onScroll);
onScroll();

// ========== Copy email to clipboard ==========
const copyBtn = document.getElementById('copyEmail');
const emailAddress = document.getElementById('emailAddress');
if (copyBtn && emailAddress) {
  copyBtn.addEventListener('click', async () => {
    const email = emailAddress.textContent.trim();
    const copyTextSpan = copyBtn.querySelector('.copy-text');
    const originalText = copyTextSpan ? copyTextSpan.textContent : 'Copy';
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      copyBtn.classList.add('copied');
      if (copyTextSpan) copyTextSpan.textContent = 'Copied!';
      setTimeout(() => {
        copyBtn.classList.remove('copied');
        if (copyTextSpan) copyTextSpan.textContent = originalText;
      }, 2200);
    } catch (err) {
      if (copyTextSpan) copyTextSpan.textContent = 'Failed';
      setTimeout(() => { if (copyTextSpan) copyTextSpan.textContent = originalText; }, 2000);
    }
  });
}

// ========== Cursor glow ==========
const cursorGlow = document.getElementById('cursorGlow');
if (cursorGlow && finePointer && !reduceMotion) {
  let mx = window.innerWidth / 2, my = window.innerHeight / 2, gx = mx, gy = my;
  document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });
  (function animateGlow() {
    gx += (mx - gx) * 0.1;
    gy += (my - gy) * 0.1;
    cursorGlow.style.transform = `translate(${gx}px, ${gy}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateGlow);
  })();
}

// ========== 3D tilt cards ==========
if (finePointer && !reduceMotion) {
  document.querySelectorAll('.tilt').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (!card.classList.contains('visible') && card.matches(revealSel)) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.classList.add('tilting');
      card.style.transform = `perspective(900px) rotateX(${(-y * 8).toFixed(2)}deg) rotateY(${(x * 10).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.classList.remove('tilting');
      card.style.transform = '';
    });
  });

  // Magnetic buttons
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      btn.style.transform = `translate(${(x * 0.25).toFixed(1)}px, ${(y * 0.35).toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
  });
}

// ========== Project filters with sliding pill ==========
const filterBtns = [...document.querySelectorAll('.filter-btn')];
const filterPill = document.querySelector('.filter-pill');
const cards = [...document.querySelectorAll('#projectsGrid .project-card')];

function movePill(btn) {
  if (!filterPill || !btn) return;
  filterPill.style.width = btn.offsetWidth + 'px';
  filterPill.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
}
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
    movePill(btn);
    const f = btn.dataset.filter;
    let i = 0;
    cards.forEach((card) => {
      const show = f === 'all' || card.dataset.cat === f;
      card.classList.toggle('is-hidden', !show);
      card.classList.remove('is-entering');
      if (show) {
        card.classList.add('visible');
        void card.offsetWidth; // restart animation
        card.style.animationDelay = (i++ * 70) + 'ms';
        card.classList.add('is-entering');
      }
    });
  });
});
window.addEventListener('load', () => movePill(document.querySelector('.filter-btn.active')));
window.addEventListener('resize', () => movePill(document.querySelector('.filter-btn.active')));
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => movePill(document.querySelector('.filter-btn.active')));

// ========== Mobile menu (hamburger -> X with slide-in panel) ==========
const navToggle = document.getElementById('navToggle');
const navBackdrop = document.getElementById('navBackdrop');

function openMenu() {
  nav.classList.add('menu-open');
  document.body.classList.add('menu-open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'true');
}
function closeMenu() {
  nav.classList.remove('menu-open');
  document.body.classList.remove('menu-open');
  if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
}
if (navToggle) {
  navToggle.addEventListener('click', () => (nav.classList.contains('menu-open') ? closeMenu() : openMenu()));
  document.querySelectorAll('.nav-menu a').forEach((link) => link.addEventListener('click', closeMenu));
  if (navBackdrop) navBackdrop.addEventListener('click', closeMenu);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('menu-open')) closeMenu(); });
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (window.innerWidth > 860 && nav.classList.contains('menu-open')) closeMenu(); }, 100);
  });
}

// ========== Smooth scroll with offset ==========
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const id = this.getAttribute('href');
    const target = id.length > 1 ? document.querySelector(id) : null;
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top: id === '#home' ? 0 : top, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });
});
