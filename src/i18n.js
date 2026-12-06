// Translations for the first screen. Default language: English.
// Keys are referenced from index.html via data-i18n (text), data-i18n-html (text with markup),
// data-i18n-alt / data-i18n-aria (attributes).

export const translations = {
  en: {
    docTitle: 'Diana Luppu — Brand & Digital Designer',
    docDescription: 'Portfolio of Diana Luppu, Brand & Digital Designer based between Denmark and Ukraine.',
    navWork: 'Work',
    navReviews: 'Reviews',
    navAbout: 'About',
    navContact: 'Contact',
    langLabel: 'Language',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    emailMe: 'Email me',
    seeWork: 'See work',
    portraitAlt: 'Portrait of Diana Luppu',
    role: 'Brand & Digital Designer · DENMARK · UKRAINE',
    title: 'I make complex<br />products look<br /><span>clear and sell.</span>',
    intro:
      'I work across brand, digital experiences, and campaigns, taking ideas from early concepts to finished work. I’ve spent over a decade working with gaming, technology, and SaaS companies, combining visual design with systems, code, and new ways of making things.',
    statusLabel: 'Available now',
    statusTitle: 'Open to<br />new projects',
    statusText: 'Freelance projects or full-time, remote: UX/UI, marketing design, landing pages and ad creatives.',
    expLabel: 'EXPERIENCE',
    expNum: '7+ yrs',
    expText: '60+ case studies, 30+ executive presentations (one for a Big 4 firm) and dozens of landing pages.',
    toolkitLabel: 'TOOLKIT',
    toolAi: 'AI tools',
  },
  dk: {
    docTitle: 'Diana Luppu — Brand- og digitaldesigner',
    docDescription: 'Portfolio for Diana Luppu, brand- og digitaldesigner med base mellem Danmark og Ukraine.',
    navWork: 'Arbejde',
    navReviews: 'Anbefalinger',
    navAbout: 'Om mig',
    navContact: 'Kontakt',
    langLabel: 'Sprog',
    themeToDark: 'Skift til mørkt tema',
    themeToLight: 'Skift til lyst tema',
    emailMe: 'Skriv til mig',
    seeWork: 'Se arbejde',
    portraitAlt: 'Portræt af Diana Luppu',
    role: 'Brand- og digitaldesigner · DANMARK · UKRAINE',
    title: 'Jeg gør komplekse<br />produkter tydelige<br /><span>og salgsklare.</span>',
    intro:
      'Jeg arbejder med brand, digitale oplevelser og kampagner og fører idéer fra de første koncepter til færdigt resultat. I over ti år har jeg arbejdet med virksomheder inden for gaming, teknologi og SaaS, hvor jeg kombinerer visuelt design med systemer, kode og nye måder at skabe på.',
    statusLabel: 'Ledig nu',
    statusTitle: 'Åben for<br />nye projekter',
    statusText: 'Freelanceprojekter eller fuldtid, remote: UX/UI, marketingdesign, landingssider og reklamekreativer.',
    expLabel: 'ERFARING',
    expNum: '7+ år',
    expText: '60+ casestudier, 30+ præsentationer for ledelsen (én til en Big 4-virksomhed) og snesevis af landingssider.',
    toolkitLabel: 'VÆRKTØJER',
    toolAi: 'AI-værktøjer',
  },
  ua: {
    docTitle: 'Діана Луппу — дизайнерка брендів і цифрових продуктів',
    docDescription: 'Портфоліо Діани Луппу, дизайнерки брендів і цифрових продуктів, яка працює між Данією та Україною.',
    navWork: 'Роботи',
    navReviews: 'Відгуки',
    navAbout: 'Про мене',
    navContact: 'Контакти',
    langLabel: 'Мова',
    themeToDark: 'Увімкнути темну тему',
    themeToLight: 'Увімкнути світлу тему',
    emailMe: 'Написати мені',
    seeWork: 'Дивитись роботи',
    portraitAlt: 'Портрет Діани Луппу',
    role: 'Дизайнерка брендів і цифрових продуктів · ДАНІЯ · УКРАЇНА',
    title: 'Роблю складні<br />продукти чіткими<br /><span>й затребуваними.</span>',
    intro:
      'Працюю з брендом, цифровим досвідом і кампаніями: веду ідеї від перших концепцій до готового результату. Понад десять років співпрацюю з компаніями з ігрової індустрії, технологій та SaaS, поєднуючи візуальний дизайн із системним підходом, кодом і новими способами створення.',
    statusLabel: 'Доступна зараз',
    statusTitle: 'Відкрита до<br />нових проєктів',
    statusText: 'Фріланс-проєкти або фултайм, віддалено: UX/UI, маркетинговий дизайн, лендинги та рекламні креативи.',
    expLabel: 'ДОСВІД',
    expNum: '7+ років',
    expText: '60+ кейсів, понад 30 презентацій для топменеджменту (одна — для компанії Big 4) і десятки лендингів.',
    toolkitLabel: 'ІНСТРУМЕНТИ',
    toolAi: 'AI-інструменти',
  },
};

export const DEFAULT_LANG = 'en';
const htmlLang = { en: 'en', dk: 'da', ua: 'uk' };

export function t(lang, key) {
  return (translations[lang] ?? translations[DEFAULT_LANG])[key];
}

export function applyLanguage(lang) {
  if (!translations[lang]) lang = DEFAULT_LANG;
  document.documentElement.lang = htmlLang[lang];
  document.documentElement.dataset.lang = lang;
  document.title = t(lang, 'docTitle');
  document.querySelector('meta[name="description"]')?.setAttribute('content', t(lang, 'docDescription'));

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(lang, el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(lang, el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    el.setAttribute('alt', t(lang, el.dataset.i18nAlt));
  });
  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(lang, el.dataset.i18nAria));
  });

  document.querySelectorAll('.lang__btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
