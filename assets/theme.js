(() => {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  let saved;
  try { saved = localStorage.getItem('patton-theme'); } catch {}
  if (!['light', 'dark'].includes(saved)) saved = null;
  const current = () => saved || (media.matches ? 'dark' : 'light');
  function apply() {
    const theme = current();
    document.documentElement.dataset.theme = theme;
    const button = document.getElementById('theme');
    if (button) {
      const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      button.setAttribute('aria-label', label);
      button.title = label;
    }
  }
  apply();
  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('theme');
    button.hidden = false;
    apply();
    button.addEventListener('click', () => {
      saved = current() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('patton-theme', saved); } catch {}
      apply();
    });
  });
  media.addEventListener('change', apply);
})();
