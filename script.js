/* ══════════════════════════════════════════════════════════
   LIFESTREAM — BLOOD DONATION CENTER
   script.js — All JavaScript Interactions & Animations
══════════════════════════════════════════════════════════ */

/* ── 1. PAGE LOADER ──────────────────────────────────────── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.cursor = 'none';
    // Kick off AOS after loader
    initAOS();
    // Animate hero stats counters after reveal
    setTimeout(animateHeroCounters, 600);
  }, 1800);
});

/* ── 2. CUSTOM CURSOR ────────────────────────────────────── */
const cursor    = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.11;
  ringY += (mouseY - ringY) * 0.11;
  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';
  requestAnimationFrame(animateCursorRing);
}
animateCursorRing();

// Hover state for interactive elements
const hoverTargets = document.querySelectorAll(
  'a, button, input, select, .bt-card, .feat-item, .eli-card, .imp-card, .loc-card, .testi-card, .faq-item, .acard-front, .process-step'
);
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('hover');
    cursorRing.classList.add('hover');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('hover');
    cursorRing.classList.remove('hover');
  });
});

/* ── 3. NAVBAR SCROLL EFFECT ─────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
  // Back to top visibility
  document.getElementById('backTop').classList.toggle('visible', window.scrollY > 400);
});

/* ── 4. HAMBURGER / MOBILE MENU ──────────────────────────── */
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close on mobile link click
document.querySelectorAll('.mob-link, .mob-cta').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

/* ── 5. CUSTOM AOS (Animate On Scroll) ───────────────────── */
function initAOS() {
  const aosEls = document.querySelectorAll('[data-aos]');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el    = entry.target;
        const delay = parseInt(el.getAttribute('data-aos-delay') || 0);
        setTimeout(() => {
          el.classList.add('aos-animate');
        }, delay);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -48px 0px' });

  aosEls.forEach(el => observer.observe(el));
}

/* ── 6. HERO COUNTER ANIMATIONS ──────────────────────────── */
function animateHeroCounters() {
  const els = document.querySelectorAll('.stat-num[data-target]');
  els.forEach(el => {
    const target   = parseInt(el.getAttribute('data-target'));
    const duration = 2200;
    const start    = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      if (target >= 1000) {
        el.textContent = (value / 1000).toFixed(0) + 'K+';
      } else {
        el.textContent = value + '+';
      }
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

/* ── 7. IMPACT COUNTERS (scroll-triggered) ───────────────── */
const impCounters = document.querySelectorAll('.imp-num[data-target]');
const impObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el     = entry.target;
    const target = parseInt(el.getAttribute('data-target'));
    const dur    = 2000;
    const start  = performance.now();
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      const v = Math.floor(e * target);
      el.textContent = v >= 1000 ? (v / 1000).toFixed(0) + 'K' : v + '';
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    impObserver.unobserve(el);
  });
}, { threshold: 0.5 });
impCounters.forEach(el => impObserver.observe(el));

/* ── 8. BLOOD TYPE BAR ANIMATIONS ───────────────────────── */
const btCards = document.querySelectorAll('.bt-card');
const btObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('bt-animated');
      }, i * 80);
      btObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });
btCards.forEach(card => btObserver.observe(card));

/* ── 9. IMPACT CARD BAR ANIMATIONS ──────────────────────── */
const impCards = document.querySelectorAll('.imp-card');
const impCardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      impCardObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
impCards.forEach(card => impCardObserver.observe(card));

/* ── 10. FAQ ACCORDION ───────────────────────────────────── */
function toggleFaq(btn) {
  const item   = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');

  // Close all
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  // Open clicked (unless it was already open)
  if (!isOpen) item.classList.add('open');
}
// Expose globally (called from HTML onclick)
window.toggleFaq = toggleFaq;

/* ── 11. DONATION FORM ───────────────────────────────────── */
const donateForm   = document.getElementById('donateForm');
const formSuccess  = document.getElementById('formSuccess');
const submitBtn    = document.getElementById('formSubmit');
const submitText   = submitBtn.querySelector('.submit-text');
const submitLoader = submitBtn.querySelector('.submit-loader');
const submitIcon   = submitBtn.querySelector('.submit-icon');

donateForm.addEventListener('submit', e => {
  e.preventDefault();

  // Validate required fields
  let valid = true;
  donateForm.querySelectorAll('[required]').forEach(input => {
    const group = input.closest('.field-group');
    if (!input.value.trim()) {
      group.classList.add('invalid');
      valid = false;
    } else {
      group.classList.remove('invalid');
    }
  });

  // Email format validation
  const emailInput = donateForm.querySelector('[type="email"]');
  if (emailInput && emailInput.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
    emailInput.closest('.field-group').classList.add('invalid');
    valid = false;
  }

  if (!valid) {
    // Shake the form
    donateForm.style.animation = 'formShake 0.4s ease';
    setTimeout(() => { donateForm.style.animation = ''; }, 400);
    return;
  }

  // Loading state
  submitIcon.hidden   = true;
  submitText.textContent = 'Scheduling...';
  submitLoader.hidden = false;
  submitBtn.disabled  = true;

  // Simulate API call
  setTimeout(() => {
    donateForm.hidden      = true;
    formSuccess.hidden     = false;
    submitLoader.hidden    = true;
  }, 1800);
});

// Add shake keyframes dynamically
const shakeStyle = document.createElement('style');
shakeStyle.textContent = `
  @keyframes formShake {
    0%,100%{transform:translateX(0)}
    20%{transform:translateX(-8px)}
    40%{transform:translateX(8px)}
    60%{transform:translateX(-5px)}
    80%{transform:translateX(5px)}
  }
`;
document.head.appendChild(shakeStyle);

// Real-time field validation clearing
donateForm.querySelectorAll('input, select').forEach(input => {
  input.addEventListener('input', () => {
    input.closest('.field-group').classList.remove('invalid');
  });
});

/* ── 12. CTA SECTION PARTICLES ───────────────────────────── */
function createParticles() {
  const container = document.getElementById('ctaParticles');
  if (!container) return;
  for (let i = 0; i < 22; i++) {
    const p = document.createElement('div');
    p.className = 'cta-particle';
    const size = Math.random() * 4 + 2;
    p.style.cssText = `
      width:${size}px;
      height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 7 + 6}s;
      animation-delay:${Math.random() * 8}s;
      opacity:${Math.random() * 0.5 + 0.2};
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ── 13. BACK TO TOP ─────────────────────────────────────── */
document.getElementById('backTop').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── 14. SMOOTH ANCHOR SCROLL (for nav links) ────────────── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 78; // navbar height
      const top    = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ── 15. ACTIVE NAV LINK HIGHLIGHT ──────────────────────── */
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.style.color = '';
        link.style.fontWeight = '';
        if (link.getAttribute('href') === `#${id}`) {
          link.style.color = 'var(--red)';
        }
      });
    }
  });
}, { threshold: 0.4, rootMargin: '-80px 0px 0px 0px' });
sections.forEach(s => sectionObserver.observe(s));

/* ── 16. TESTIMONIALS DRAG SCROLL ────────────────────────── */
const track = document.getElementById('testiTrack');
if (track) {
  let isDragging = false;
  let startX     = 0;
  let scrollLeft = 0;

  track.addEventListener('mousedown', e => {
    isDragging = true;
    startX     = e.pageX - track.offsetLeft;
    scrollLeft = track.scrollLeft;
    track.style.animationPlayState = 'paused';
    track.style.cursor = 'grabbing';
  });
  track.addEventListener('mouseleave', () => {
    isDragging = false;
    track.style.animationPlayState = '';
    track.style.cursor = '';
  });
  track.addEventListener('mouseup', () => {
    isDragging = false;
    track.style.animationPlayState = '';
    track.style.cursor = '';
  });
  track.addEventListener('mousemove', e => {
    if (!isDragging) return;
    e.preventDefault();
    const x    = e.pageX - track.offsetLeft;
    const walk = (x - startX) * 1.8;
    track.scrollLeft = scrollLeft - walk;
  });
}

/* ── 17. BLOOD BAG LABEL — CHANGE ON HOVER ───────────────── */
const bbLabel = document.querySelector('.bb-label span');
const bloodTypes = ['A+', 'B+', 'O−', 'AB+', 'O+', 'A−'];
let btIndex = 0;
if (bbLabel) {
  setInterval(() => {
    bbLabel.style.opacity = '0';
    bbLabel.style.transform = 'translateY(-8px)';
    setTimeout(() => {
      btIndex = (btIndex + 1) % bloodTypes.length;
      bbLabel.textContent = bloodTypes[btIndex];
      bbLabel.style.opacity = '';
      bbLabel.style.transform = '';
    }, 320);
    bbLabel.style.transition = 'opacity 0.3s, transform 0.3s';
  }, 2200);
}

/* ── 18. STAGGER ANIMATION FOR PROCESS STEPS ─────────────── */
const processSteps = document.querySelectorAll('.process-step');
const processObserver = new IntersectionObserver(entries => {
  if (entries.some(e => e.isIntersecting)) {
    processSteps.forEach((step, i) => {
      setTimeout(() => {
        step.style.opacity = '1';
        step.style.transform = 'translateY(0)';
      }, i * 120);
    });
    processObserver.disconnect();
  }
}, { threshold: 0.15 });
processSteps.forEach(s => {
  s.style.opacity = '0';
  s.style.transform = 'translateY(30px)';
  s.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  processObserver.observe(s);
});

/* ── 19. LOCATION CARD PARALLAX ON MOUSE MOVE ───────────── */
document.querySelectorAll('.loc-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x    = (e.clientX - rect.left) / rect.width  - 0.5;
    const y    = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-12px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
});

/* ── 20. BLOOD TYPE CARD — TILT EFFECT ───────────────────── */
document.querySelectorAll('.bt-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width  - 0.5) * 14;
    const y = ((e.clientY - rect.top)  / rect.height - 0.5) * 14;
    card.style.transform = `translateY(-12px) scale(1.02) rotateX(${-y}deg) rotateY(${x}deg)`;
    card.style.transition = 'transform 0.08s linear';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.45s cubic-bezier(.34,1.56,.64,1)';
    card.style.transform  = '';
  });
});

/* ── 21. NAVBAR LINK MAGNETIC EFFECT ─────────────────────── */
document.querySelectorAll('.nav-links a:not(.nav-cta)').forEach(link => {
  link.addEventListener('mousemove', e => {
    const rect  = link.getBoundingClientRect();
    const x     = e.clientX - rect.left - rect.width  / 2;
    const y     = e.clientY - rect.top  - rect.height / 2;
    link.style.transform = `translate(${x * 0.22}px, ${y * 0.22}px)`;
  });
  link.addEventListener('mouseleave', () => {
    link.style.transform = '';
    link.style.transition = 'transform 0.4s ease';
  });
});

/* ── 22. ABOUT CARD STACK — PARALLAX ─────────────────────── */
const acardFront = document.querySelector('.acard-front');
if (acardFront) {
  acardFront.addEventListener('mousemove', e => {
    const rect = acardFront.getBoundingClientRect();
    const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 18;
    const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * 18;
    acardFront.style.transform = `translateY(-6px) rotateX(${-y}deg) rotateY(${x}deg)`;
    acardFront.style.transition = 'transform 0.1s linear';
  });
  acardFront.addEventListener('mouseleave', () => {
    acardFront.style.transition = 'transform 0.5s ease';
    acardFront.style.transform  = 'translateY(0) rotateX(0) rotateY(0)';
  });
}

/* ── 23. RIPPLE EFFECT ON BUTTONS ────────────────────────── */
document.querySelectorAll('.btn-primary, .form-submit, .cta-btn-white, .nav-cta').forEach(btn => {
  btn.addEventListener('click', e => {
    const rect   = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    const size   = Math.max(rect.width, rect.height) * 2;
    ripple.style.cssText = `
      position:absolute;
      width:${size}px; height:${size}px;
      border-radius:50%;
      background:rgba(255,255,255,0.25);
      left:${e.clientX - rect.left - size/2}px;
      top:${e.clientY - rect.top  - size/2}px;
      transform:scale(0);
      animation:rippleAnim 0.55s ease-out forwards;
      pointer-events:none;
    `;
    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  });
});

// Ripple keyframe
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform:scale(1); opacity:0; }
  }
`;
document.head.appendChild(rippleStyle);

/* ── 24. TICKER PAUSE ON HOVER ───────────────────────────── */
const tickerTrack = document.querySelector('.ticker-track');
if (tickerTrack) {
  const ticker = tickerTrack.closest('.ticker');
  ticker.addEventListener('mouseenter', () => { tickerTrack.style.animationPlayState = 'paused'; });
  ticker.addEventListener('mouseleave', () => { tickerTrack.style.animationPlayState = 'running'; });
}

/* ── 25. INIT LOG ────────────────────────────────────────── */
console.log(
  '%c LifeStream 🩸 ',
  'background:#C1121F; color:white; font-size:14px; font-weight:bold; padding:6px 14px; border-radius:4px;',
  '\nBlood Donation Center — Proudly built with HTML, CSS & JS'
);
