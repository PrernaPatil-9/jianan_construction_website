/* ============================================================
   main.js — Core utilities: loader, scroll progress, back-to-top
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Page Loader ---------- */
  const loader = document.getElementById('page-loader');
  const loaderBar = document.querySelector('.loader-bar');

  if (loader && loaderBar) {
    // Animate bar to 100%
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 18;
      if (progress >= 100) { progress = 100; clearInterval(interval); }
      loaderBar.style.width = progress + '%';
    }, 80);

    window.addEventListener('load', () => {
      clearInterval(interval);
      loaderBar.style.width = '100%';
      setTimeout(() => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.6,
          ease: 'power2.inOut',
          onComplete: () => {
            loader.style.display = 'none';
            // Fire page-entry animations
            document.dispatchEvent(new Event('pageReady'));
          }
        });
      }, 300);
    });
  } else {
    document.dispatchEvent(new Event('pageReady'));
  }

  /* ---------- Scroll Progress Bar ---------- */
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';
    }, { passive: true });
  }

  /* ---------- Back to Top ---------- */
  const btt = document.getElementById('back-to-top');
  if (btt) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        btt.classList.add('visible');
      } else {
        btt.classList.remove('visible');
      }
    }, { passive: true });

    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Smooth external page transitions ---------- */
  const internalLinks = document.querySelectorAll('a[href]:not([href^="#"]):not([href^="mailto"]):not([href^="tel"]):not([target="_blank"])');
  internalLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.endsWith('.html')) {
      link.addEventListener('click', e => {
        e.preventDefault();
        gsap.to('body', {
          opacity: 0,
          duration: 0.3,
          ease: 'power1.in',
          onComplete: () => { window.location.href = href; }
        });
      });
    }
  });

  // Fade in on arrival
  gsap.from('body', { opacity: 0, duration: 0.4, ease: 'power1.out' });

});