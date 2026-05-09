// ========== Scroll progress bar ==========
const scrollProgress = document.getElementById('scrollProgress');
let progressTicking = false;

function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = progress + '%';
  progressTicking = false;
}

window.addEventListener('scroll', () => {
  if (!progressTicking) {
    requestAnimationFrame(updateScrollProgress);
    progressTicking = true;
  }
}, { passive: true });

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
        // Fallback for older browsers / non-secure contexts (file://)
        const textarea = document.createElement('textarea');
        textarea.value = email;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }

      copyBtn.classList.add('copied');
      if (copyTextSpan) copyTextSpan.textContent = 'Copied!';

      setTimeout(() => {
        copyBtn.classList.remove('copied');
        if (copyTextSpan) copyTextSpan.textContent = originalText;
      }, 2200);
    } catch (err) {
      if (copyTextSpan) copyTextSpan.textContent = 'Failed';
      setTimeout(() => {
        if (copyTextSpan) copyTextSpan.textContent = originalText;
      }, 2000);
    }
  });
}

// ========== Cursor glow ==========
const cursorGlow = document.getElementById('cursorGlow');
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let glowX = mouseX;
let glowY = mouseY;

if (cursorGlow && window.matchMedia('(min-width: 769px)').matches) {
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.1;
    glowY += (mouseY - glowY) * 0.1;
    cursorGlow.style.transform = `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`;
    requestAnimationFrame(animateGlow);
  }
  animateGlow();
}

// ========== Nav scroll effect ==========
const nav = document.getElementById('nav');
const navToggle = document.getElementById('navToggle');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ========== Mobile menu (hamburger -> X with slide-in panel) ==========
const navBackdrop = document.getElementById('navBackdrop');
const navMenu = document.getElementById('navMenu');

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

function toggleMenu() {
  if (nav.classList.contains('menu-open')) closeMenu();
  else openMenu();
}

if (navToggle) {
  navToggle.addEventListener('click', toggleMenu);

  // Close on link click
  document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close on backdrop click
  if (navBackdrop) {
    navBackdrop.addEventListener('click', closeMenu);
  }

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('menu-open')) {
      closeMenu();
    }
  });

  // Close on viewport resize past breakpoint
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 860 && nav.classList.contains('menu-open')) {
        closeMenu();
      }
    }, 100);
  });
}

// ========== Reveal on scroll (multi-variant) ==========
const revealEls = document.querySelectorAll('.reveal, .fade-up, .fade-left, .fade-right, .scale-in, .blur-in');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      const delay = parseInt(entry.target.dataset.delay || idx * 80, 10);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -80px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ========== Smooth scroll with offset ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 70;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========== Hero entrance ==========
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-content > *').forEach((el, idx) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    setTimeout(() => {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }, 100 + idx * 120);
  });

  const photoWrap = document.querySelector('.hero-photo-wrap');
  if (photoWrap) {
    photoWrap.style.opacity = '0';
    photoWrap.style.transform = 'scale(0.92)';
    photoWrap.style.transition = 'opacity 1s ease 0.4s, transform 1s cubic-bezier(0.25, 1, 0.5, 1) 0.4s';
    setTimeout(() => {
      photoWrap.style.opacity = '1';
      photoWrap.style.transform = 'scale(1)';
    }, 100);
  }
});
