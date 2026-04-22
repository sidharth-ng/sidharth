/* =============================================
   CASALABS — main.js
   Animations: reveal on scroll, parallax,
   navbar scroll, marquee pause on hover
   ============================================= */

// ── NAVBAR SCROLL ──────────────────────────────
const navbar = document.getElementById('navbar');
const navbarMobile = document.getElementById('navbar-mobile');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY > 40;
  if (navbar) navbar.classList.toggle('scrolled', scrolled);
}, { passive: true });

// ── SCROLL REVEAL ──────────────────────────────
const revealEls = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay based on sibling index
      const siblings = Array.from(entry.target.parentElement.children);
      const idx = siblings.indexOf(entry.target);
      const delay = idx * 80;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, delay);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealEls.forEach(el => revealObserver.observe(el));

// ── PARALLAX MOCKUPS ───────────────────────────
const mockups = document.querySelectorAll('.mockup[data-parallax]');

if (mockups.length > 0) {
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const scrollY = window.scrollY;
        mockups.forEach(el => {
          const factor = parseFloat(el.dataset.parallax || 0);
          const offset = scrollY * factor;
          el.style.transform = getTransformForMockup(el, offset);
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

function getTransformForMockup(el, offset) {
  if (el.classList.contains('mockup-laptop')) {
    return `translateX(-50%) translateY(${offset}px)`;
  }
  return `translateY(${offset}px)`;
}

// ── CURSOR GLOW (desktop only) ─────────────────
if (window.matchMedia('(pointer: fine)').matches) {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 320px;
    height: 320px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(255,77,0,0.05) 0%, transparent 70%);
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
    top: -200px; left: -200px;
  `;
  document.body.appendChild(glow);

  let mouseX = -200, mouseY = -200;
  let glowX = -200, glowY = -200;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  (function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top  = glowY + 'px';
    requestAnimationFrame(animateGlow);
  })();
}

// ── MARQUEE PAUSE ON HOVER ─────────────────────
document.querySelectorAll('.marquee-band').forEach(band => {
  band.addEventListener('mouseenter', () => {
    band.querySelectorAll('.marquee-track').forEach(t => {
      t.style.animationPlayState = 'paused';
    });
  });
  band.addEventListener('mouseleave', () => {
    band.querySelectorAll('.marquee-track').forEach(t => {
      t.style.animationPlayState = 'running';
    });
  });
});

// ── SMOOTH ANCHOR SCROLL ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── CARD TILT (subtle, desktop only) ──────────
if (window.matchMedia('(pointer: fine)').matches) {
  const tiltCards = document.querySelectorAll('.testimonial-card, .service-card, .project-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const tiltX = y * -6;
      const tiltY = x * 6;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ── HERO HEADLINE WORD REVEAL ─────────────────
(function heroTextReveal() {
  const headline = document.querySelector('.hero-headline');
  if (!headline) return;
  // already handled by CSS animation — nothing needed
})();

// ── COUNTER ANIMATE (metrics if any) ──────────
function animateCount(el, end, duration = 1200) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * end);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = end;
  };
  requestAnimationFrame(step);
}

// ── INIT ──────────────────────────────────────
console.log('%cCASALABS', 'font-family:monospace;font-size:2rem;font-weight:800;color:#FF4D00;');
console.log('%cPremium App Development', 'font-family:monospace;color:#666;');
