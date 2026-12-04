// Language switcher: visual state only for now (translations come later).
const buttons = document.querySelectorAll('.lang__btn');

buttons.forEach((btn) => {
  btn.addEventListener('click', () => {
    buttons.forEach((b) => b.classList.toggle('is-active', b === btn));
    document.documentElement.lang = btn.dataset.lang === 'ua' ? 'uk' : btn.dataset.lang === 'dk' ? 'da' : 'en';
  });
});
