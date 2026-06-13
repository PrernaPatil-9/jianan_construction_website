/* ============================================================
   contact.js — Contact form validation & submission
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const btn = form.querySelector('[type="submit"]');
    const btnText = btn.querySelector('.btn-text');
    const btnLoader = btn.querySelector('.btn-loader');

    // Validate
    let valid = true;
    form.querySelectorAll('[required]').forEach(field => {
      field.classList.remove('error');
      if (!field.value.trim()) {
        field.classList.add('error');
        valid = false;
      }
    });

    if (!valid) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    // Submit state
    btnText && (btnText.style.display = 'none');
    btnLoader && (btnLoader.style.display = 'inline');
    btn.disabled = true;

    // Simulate API call
    await new Promise(r => setTimeout(r, 1800));

    btnText && (btnText.style.display = 'inline');
    btnLoader && (btnLoader.style.display = 'none');
    btn.disabled = false;

    showToast('Thank you! We will get back to you within 24 hours.', 'success');
    form.reset();
  });

  function showToast(msg, type) {
    const toast = document.createElement('div');
    toast.className = `fixed bottom-6 left-1/2 -translate-x-1/2 z-[9999] px-6 py-3 rounded-xl text-white text-sm font-medium shadow-xl
      ${type === 'success' ? 'bg-green-500' : 'bg-red-500'}`;
    toast.textContent = msg;
    document.body.appendChild(toast);
    gsap.from(toast, { y: 40, opacity: 0, duration: 0.4, ease: 'power2.out' });
    setTimeout(() => {
      gsap.to(toast, { y: 40, opacity: 0, duration: 0.4, ease: 'power2.in', onComplete: () => toast.remove() });
    }, 4000);
  }
});