// NUMMA — minimal JS for menu + form
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      const expanded = links.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });
  }

  // Highlight current page in nav
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  // Contact form: graceful fake submit
  const form = document.querySelector('form[data-contact]');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      const original = btn.textContent;
      btn.textContent = 'Envoi en cours…';
      btn.disabled = true;
      setTimeout(() => {
        form.innerHTML = '<div style="text-align:center;padding:2rem 0;"><h3 style="color:var(--numma-purple-700);margin-bottom:.5rem;">Merci !</h3><p>Nous revenons vers vous sous 24 h ouvrées.</p></div>';
      }, 900);
    });
  }
});
