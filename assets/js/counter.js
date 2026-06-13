/* ============================================================
   counter.js — Standalone counter (used by gsap-animations too)
   Only needed if you want counter without full GSAP file
   ============================================================ */

function initCounters() {
  const items = document.querySelectorAll('.stat-item[data-target]');
  items.forEach(item => {
    const counter = item.querySelector('.counter-value');
    if (!counter) return;
    const suffix = item.dataset.suffix || '';
    const target = parseInt(item.dataset.target) || 0;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2.2,
      ease: 'power2.out',
      onUpdate: () => { counter.textContent = Math.round(obj.val) + suffix; }
    });
  });
}