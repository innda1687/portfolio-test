// Language switcher: visual state only for now (translations come later).
const buttons = document.querySelectorAll('.lang__btn');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
    document.documentElement.lang = btn.dataset.lang === 'ua' ? 'uk' : btn.dataset.lang === 'dk' ? 'da' : 'en';
  });
});

// Theme switcher: light (default) / dark, remembered in localStorage.
const themeToggle = document.getElementById('theme-toggle');

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const isDark = theme === 'dark';
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  try {
    localStorage.setItem('theme', theme);
  } catch (e) {
    /* storage unavailable */
  }
}

applyTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeToggle.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});
