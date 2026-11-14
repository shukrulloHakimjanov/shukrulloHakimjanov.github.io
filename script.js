// ===== Theme toggle (light paper ↔ dark chalkboard) =====
(function () {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const icon = btn.querySelector('.theme-icon');
  const label = btn.querySelector('.theme-label');

  function render() {
    const dark = root.getAttribute('data-theme') === 'dark';
    icon.textContent = dark ? '☀' : '☾';
    label.textContent = dark ? 'paper' : 'chalkboard';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  }

  btn.addEventListener('click', () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    if (dark) root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', 'dark');
    try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) {}
    render();
  });

  render();
})();

// ===== Lab 8a notes: show / hide =====
(function () {
  const btn = document.getElementById('notesToggle');
  const body = document.getElementById('notesBody');
  btn.addEventListener('click', () => {
    const open = body.hidden;
    body.hidden = !open;
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'close the notes ↑' : 'peek at the notes ↓';
  });
})();

// ===== Copy email =====
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'copied ✓';
    } catch (e) {
      btn.textContent = 'select & copy';
    }
    setTimeout(() => (btn.textContent = 'copy'), 1800);
  });
});

// ===== Reveal sections on scroll =====
(function () {
  const items = document.querySelectorAll('.section');
  if (!('IntersectionObserver' in window)) return;
  items.forEach((el) => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => io.observe(el));
})();

// ===== Footer year =====
document.getElementById('year').textContent = new Date().getFullYear();
