/* ============================================================
   navbar.js — Sticky navbar, dropdowns, mobile menu
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');

  if (!navbar) return;

  /* ---------- Scroll: toggle .scrolled ---------- */
  const handleScroll = () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run on load

  /* ---------- GSAP Navbar entrance ---------- */
  gsap.from(navbar, {
    y: -80,
    opacity: 0,
    duration: 0.9,
    ease: 'power3.out',
    delay: 0.2
  });

  /* ---------- Hamburger / Mobile Menu ---------- */
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen);
      // Animate hamburger lines
      const lines = hamburger.querySelectorAll('span');
      if (isOpen) {
        gsap.to(lines[0], { rotate: 45, y: 8, duration: 0.3 });
        gsap.to(lines[1], { opacity: 0, duration: 0.2 });
        gsap.to(lines[2], { rotate: -45, y: -8, duration: 0.3 });
      } else {
        gsap.to(lines[0], { rotate: 0, y: 0, duration: 0.3 });
        gsap.to(lines[1], { opacity: 1, duration: 0.2 });
        gsap.to(lines[2], { rotate: 0, y: 0, duration: 0.3 });
      }
    });
  }

  /* ---------- Mobile sub-menu accordions ---------- */
  mobileDropdownToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const sub = toggle.nextElementSibling;
      if (!sub) return;
      const isOpen = sub.classList.toggle('open');
      sub.style.maxHeight = isOpen ? sub.scrollHeight + 'px' : '0';
    });
  });

  /* ---------- Active nav link ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link[data-page]');
  navLinks.forEach(link => {
    if (link.dataset.page === currentPage) {
      link.classList.add('active');
    }
  });

  /* ---------- Desktop dropdown GSAP hover (for JS-enhanced feel) ---------- */
  const navItems = document.querySelectorAll('.nav-item[data-has-dropdown]');
  navItems.forEach(item => {
    const dropdown = item.querySelector('.nav-dropdown');
    if (!dropdown) return;

    item.addEventListener('mouseenter', () => {
      gsap.to(dropdown, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out', pointerEvents: 'all' });
    });

    item.addEventListener('mouseleave', () => {
      gsap.to(dropdown, { opacity: 0, y: -8, duration: 0.18, ease: 'power2.in', pointerEvents: 'none' });
    });
  });
});