// Translations for the first screen. Default language: English.
// Keys are referenced from index.html via data-i18n (text), data-i18n-html (text with markup),
// data-i18n-alt / data-i18n-aria (attributes).

export const translations = {
  en: {
    docTitle: 'Diana Luppu — UX/UI & Brand Designer',
    docDescription: 'Portfolio of Diana Luppu, UX/UI & Brand Designer based between Denmark and Ukraine.',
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
    role: 'UX/UI & Brand Designer · DENMARK · UKRAINE',
    title: 'I make complex<br />products look<br /><span>clear and sell.</span>',
    intro:
      "I work across a wide range of UX/UI design and visual communication projects, translating business requirements into intuitive user experiences and scalable design solutions. I've collaborated closely with Product, Development and QA teams to deliver end-to-end design solutions from initial concepts and user flows to high-fidelity prototypes and final implementation.",
    statusLabel: 'Available now',
    statusTitle: 'Open to<br />new projects',
    statusText: 'Freelance projects or full-time, remote: UX/UI, marketing design, landing pages and ad creatives.',
    expLabel: 'EXPERIENCE',
    expNum: '7+ yrs',
    expText: '60+ case studies across UX/UI, brand, and marketing, plus 30+ executive presentations (one for a Big 4 firm).',
    toolkitLabel: 'TOOLKIT',
    toolAi: 'AI tools',
  },
  dk: {
    docTitle: 'Diana Luppu — UX/UI- og brand-designer',
    docDescription: 'Portfolio for Diana Luppu, UX/UI- og brand-designer med base mellem Danmark og Ukraine.',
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
    role: 'UX/UI- og brand-designer · DANMARK · UKRAINE',
    title: 'Jeg gør komplekse<br />produkter tydelige<br /><span>og salgsklare.</span>',
    intro:
      'Jeg arbejder med en bred vifte af projekter inden for UX/UI-design og visuel kommunikation, hvor jeg omsætter forretningskrav til intuitive brugeroplevelser og skalerbare designløsninger. Jeg har samarbejdet tæt med produkt-, udviklings- og QA-teams om at levere designløsninger hele vejen fra de første koncepter og brugerflows til high-fidelity-prototyper og endelig implementering.',
    statusLabel: 'Ledig nu',
    statusTitle: 'Åben for<br />nye projekter',
    statusText: 'Freelanceprojekter eller fuldtid, remote: UX/UI, marketingdesign, landingssider og reklamekreativer.',
    expLabel: 'ERFARING',
    expNum: '7+ år',
    expText: '60+ casestudier inden for UX/UI, brand og marketing samt 30+ præsentationer for ledelsen (én til en Big 4-virksomhed).',
    toolkitLabel: 'VÆRKTØJER',
    toolAi: 'AI-værktøjer',
  },
  ua: {
    docTitle: 'Діана Луппу — UX/UI- та бренд-дизайнерка',
    docDescription: 'Портфоліо Діани Луппу, UX/UI- та бренд-дизайнерки, яка працює між Данією та Україною.',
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
    role: 'UX/UI- та бренд-дизайнерка · ДАНІЯ · УКРАЇНА',
    title: 'Роблю складні<br />продукти чіткими<br /><span>й затребуваними.</span>',
    intro:
      'Працюю з широким спектром проєктів з UX/UI-дизайну та візуальних комунікацій, перетворюючи бізнес-вимоги на інтуїтивний користувацький досвід і масштабовані дизайн-рішення. Тісно співпрацювала з командами Product, розробки та QA, створюючи дизайн-рішення повного циклу: від перших концепцій і користувацьких флоу до hi-fi прототипів і фінальної реалізації.',
    statusLabel: 'Доступна зараз',
    statusTitle: 'Відкрита до<br />нових проєктів',
    statusText: 'Фріланс-проєкти або фултайм, віддалено: UX/UI, маркетинговий дизайн, лендинги та рекламні креативи.',
    expLabel: 'ДОСВІД',
    expNum: '7+ років',
    expText: '60+ кейсів з UX/UI, бренду та маркетингу й понад 30 презентацій для топменеджменту (одна — для компанії Big 4).',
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
