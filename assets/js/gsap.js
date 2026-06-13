/* ============================================================
   gsap.js — All GSAP / ScrollTrigger animations for index.html
   Runs after pageReady event (fired by main.js after loader)
   ============================================================ */

document.addEventListener('pageReady', initAnimations);
// Fallback if loader not present
if (document.readyState === 'complete') { initAnimations(); }
else { window.addEventListener('load', initAnimations); }

let _initialized = false;

function initAnimations() {
  if (_initialized) return;
  _initialized = true;

  // Register plugins
  gsap.registerPlugin(ScrollTrigger);

  /* ==========================================================
     1. HERO ANIMATIONS
     ========================================================== */
  const heroSection = document.getElementById('hero');
  if (heroSection) {

    // Badge
    gsap.from('.hero-badge', {
      opacity: 0, y: 20, duration: 0.7, ease: 'power2.out', delay: 0.3
    });

    // Split Text — heading chars
    const heroHeading = document.getElementById('hero-heading');
    if (heroHeading) {
      const text = heroHeading.textContent;
      heroHeading.innerHTML = '';
      [...text].forEach(char => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char;
        span.classList.add('split-char');
        heroHeading.appendChild(span);
      });

      gsap.to('.split-char', {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.025,
        delay: 0.5
      });
    }

    // Sub-heading + CTAs
    gsap.from('.hero-sub', {
      opacity: 0, y: 30, duration: 0.8, ease: 'power2.out', delay: 1.0
    });

    gsap.from('.hero-ctas', {
      opacity: 0, y: 30, duration: 0.8, ease: 'power2.out', delay: 1.2
    });

    gsap.from('.hero-stats-row', {
      opacity: 0, y: 30, duration: 0.8, ease: 'power2.out', delay: 1.4
    });

    // Parallax on hero background
    gsap.to('.hero-bg', {
      yPercent: 20,
      ease: 'none',
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true
      }
    });

    // Mouse parallax
    heroSection.addEventListener('mousemove', e => {
      const xPct = (e.clientX / window.innerWidth - 0.5) * 12;
      const yPct = (e.clientY / window.innerHeight - 0.5) * 8;
      gsap.to('.hero-bg', { x: xPct, y: yPct, duration: 1.2, ease: 'power1.out' });
    });
  }

  /* ==========================================================
     2. COMPANY OVERVIEW
     ========================================================== */
  gsap.from('.overview-img', {
    opacity: 0,
    clipPath: 'inset(0 100% 0 0)',
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '.overview-img',
      start: 'top 80%',
    }
  });

  gsap.from('.overview-content > *', {
    opacity: 0,
    y: 40,
    duration: 0.7,
    ease: 'power2.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.overview-content',
      start: 'top 80%',
    }
  });

  /* ==========================================================
     3. STATS COUNTERS
     ========================================================== */
  const statItems = document.querySelectorAll('.stat-item');
  statItems.forEach(item => {
    const counter = item.querySelector('.counter-value');
    const suffix = item.dataset.suffix || '';
    const target = parseInt(item.dataset.target) || 0;

    gsap.from(item, {
      opacity: 0,
      scale: 0.85,
      duration: 0.6,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: '.stats-section',
        start: 'top 75%',
        onEnter: () => {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => {
              counter.textContent = Math.round(obj.val) + suffix;
            }
          });
        },
        once: true
      }
    });
  });

  /* ==========================================================
     4. SERVICES CARDS
     ========================================================== */
  gsap.from('.service-card', {
    opacity: 0,
    y: 60,
    duration: 0.65,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '.services-grid',
      start: 'top 80%',
    }
  });

  /* ==========================================================
     5. INDUSTRY CARDS
     ========================================================== */
  gsap.from('.industry-card', {
    opacity: 0,
    y: 50,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.industries-grid',
      start: 'top 80%',
    }
  });

  /* ==========================================================
     6. FEATURED PROJECTS — horizontal feel
     ========================================================== */
  gsap.from('.project-card', {
    opacity: 0,
    x: 60,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.projects-grid',
      start: 'top 80%',
    }
  });

  /* ==========================================================
     7. GLOBAL PRESENCE — map markers
     ========================================================== */
  gsap.from('.map-marker', {
    opacity: 0,
    scale: 0,
    duration: 0.5,
    ease: 'back.out(2)',
    stagger: 0.2,
    scrollTrigger: {
      trigger: '.map-container',
      start: 'top 75%',
    }
  });

  /* ==========================================================
     8. CERTIFICATIONS
     ========================================================== */
  gsap.from('.cert-card', {
    opacity: 0,
    y: 40,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.1,
    scrollTrigger: {
      trigger: '.certs-grid',
      start: 'top 80%',
    }
  });

  /* ==========================================================
     9. TESTIMONIALS SLIDER
     ========================================================== */
  initTestimonialSlider();

  /* ==========================================================
     10. CONTACT CTA
     ========================================================== */
  gsap.from('.cta-content > *', {
    opacity: 0,
    y: 50,
    duration: 0.7,
    ease: 'power2.out',
    stagger: 0.15,
    scrollTrigger: {
      trigger: '.cta-section',
      start: 'top 80%',
    }
  });

  /* ==========================================================
     11. FOOTER REVEAL
     ========================================================== */
  gsap.from('#footer .footer-col', {
    opacity: 0,
    y: 40,
    duration: 0.6,
    ease: 'power2.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '#footer',
      start: 'top 85%',
    }
  });

  /* ==========================================================
     12. GENERIC SECTION HEADINGS
     ========================================================== */
  gsap.utils.toArray('.section-heading').forEach(el => {
    gsap.from(el, {
      opacity: 0,
      y: 35,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 85%' }
    });
  });

}

/* ==========================================================
   Testimonial Slider
   ========================================================== */
function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  if (!track) return;

  const slides = track.querySelectorAll('.testimonial-slide');
  let current = 0;
  const total = slides.length;
  const dots = document.querySelectorAll('.testimonial-dot');

  function goTo(idx) {
    current = (idx + total) % total;
    gsap.to(track, {
      x: -current * 100 + '%',
      duration: 0.55,
      ease: 'power3.inOut'
    });
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  // Auto-advance
  const autoPlay = setInterval(() => goTo(current + 1), 5000);

  document.querySelector('.testimonial-prev')?.addEventListener('click', () => {
    clearInterval(autoPlay);
    goTo(current - 1);
  });
  document.querySelector('.testimonial-next')?.addEventListener('click', () => {
    clearInterval(autoPlay);
    goTo(current + 1);
  });

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => { clearInterval(autoPlay); goTo(i); });
  });
}