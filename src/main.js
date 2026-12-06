import { applyLanguage, DEFAULT_LANG, t } from './i18n.js';

// Theme switcher: light (default) / dark, remembered in localStorage.
const themeToggle = document.getElementById('theme-toggle');

function updateThemeLabel() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  const lang = document.documentElement.dataset.lang || DEFAULT_LANG;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', t(lang, isDark ? 'themeToLight' : 'themeToDark'));
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  updateThemeLabel();
  try {
    localStorage.setItem('theme', theme);
  } catch (e) {
    /* storage unavailable */
  }
}

themeToggle.addEventListener('click', () => {
  applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
});

// Language switcher: English by default, text updates instantly without reloading.
document.querySelectorAll('.lang__btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyLanguage(btn.dataset.lang);
    updateThemeLabel();
  });
});

applyLanguage(DEFAULT_LANG);
updateThemeLabel();
