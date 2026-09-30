/* Static, dependency-free authoring keeps the existing GitHub Pages deployment. */
(() => {
  'use strict';

  const COPY = {
    uk: {
      pageTitle: 'DRAGI — твій світ навчання',
      metaDescription: 'Усі посилання DRAGI: підготовка до НМТ, вивчення мов, наші соцмережі та підтримка застосунку.',
      skip: 'Перейти до посилань', languageLabel: 'Мова сторінки', legalLabel: 'Правова інформація',
      eyebrow: 'Маленькі кроки. Великі зміни.', title: 'Твій наступний крок —', titleAccent: 'з DRAGI.',
      description: 'Навчайся, надихайся, залишайся на зв’язку.\nУсе, що потрібно, — в одному місці.',
      nmt: 'НМТ', nmtKicker: 'Готуйся впевнено', nmtDescription: 'До НМТ — успішно та в кайф.',
      languages: 'Мови', languagesKicker: 'Відкривай світ', languagesDescription: 'Нові слова. Нові можливості.',
      englishBadge: 'in English', support: 'Підтримка застосунку', supportDescription: 'Ми поруч, якщо потрібна допомога',
      telegram: 'Написати у Telegram', email: 'Написати листа',
      report: 'Повідомити про помилку', reportDescription: 'Допоможи DRAGI стати кращим',
      socials: 'Зустрінемось у соцмережах',
      progress: 'Долучайся до продуктивного вивчення мови', progressDescription: 'Твій прогрес починається тут',
      nmtNote: 'Твоя підготовка. Наш спільний результат.', closing: 'Класно, що ти з нами.',
      terms: 'Умови використання', privacy: 'Політика конфіденційності', signoff: 'Для твого наступного кроку'
    },
    en: {
      pageTitle: 'DRAGI — your world of learning',
      metaDescription: 'Discover DRAGI language learning, our social channels, and app support. All your links in one place.',
      skip: 'Skip to links', languageLabel: 'Page language', legalLabel: 'Legal information',
      eyebrow: 'Small steps. Big changes.', title: 'Your next chapter.', titleAccent: 'With DRAGI.',
      description: 'Learn, get inspired, stay connected.\nEverything you need, all in one place.',
      languages: 'Languages', languagesKicker: 'Open up your world', languagesDescription: 'New words. New possibilities.',
      englishBadge: 'in English', support: 'App support', supportDescription: 'Here whenever you need a hand',
      email: 'Send an email', report: 'Report a bug', reportDescription: 'Help us make DRAGI even better',
      socials: 'Let’s meet on social',
      progress: 'Make your language learning count', progressDescription: 'Your progress starts here',
      closing: 'Glad to have you here.', terms: 'Terms of use', privacy: 'Privacy policy', signoff: 'Made for your next step'
    },
    de: {
      pageTitle: 'DRAGI — deine Welt des Lernens',
      metaDescription: 'Sprachen lernen mit DRAGI: unsere Social-Media-Kanäle und App-Support. Alle Links an einem Ort.',
      skip: 'Zu den Links springen', languageLabel: 'Sprache der Seite', legalLabel: 'Rechtliche Informationen',
      eyebrow: 'Kleine Schritte. Große Veränderungen.', title: 'Dein nächster Schritt.', titleAccent: 'Mit DRAGI.',
      description: 'Lerne, lass dich inspirieren, bleib in Verbindung.\nAlles, was du brauchst, an einem Ort.',
      languages: 'Sprachen', languagesKicker: 'Entdecke die Welt', languagesDescription: 'Neue Wörter. Neue Möglichkeiten.',
      englishBadge: 'auf Englisch', support: 'App-Support', supportDescription: 'Wir helfen dir gerne weiter',
      email: 'E-Mail schreiben', report: 'Fehler melden', reportDescription: 'Hilf uns, DRAGI noch besser zu machen',
      socials: 'Wir sehen uns auf Social Media',
      progress: 'Lerne Sprachen mit echtem Fortschritt', progressDescription: 'Dein Fortschritt beginnt hier',
      closing: 'Schön, dass du dabei bist.', terms: 'Nutzungsbedingungen', privacy: 'Datenschutzerklärung', signoff: 'Für deinen nächsten Schritt'
    },
    es: {
      pageTitle: 'DRAGI — tu mundo de aprendizaje',
      metaDescription: 'Aprende idiomas con DRAGI: nuestras redes sociales y soporte de la app. Todos los enlaces en un solo lugar.',
      skip: 'Ir a los enlaces', languageLabel: 'Idioma de la página', legalLabel: 'Información legal',
      eyebrow: 'Pequeños pasos. Grandes cambios.', title: 'Tu próximo paso.', titleAccent: 'Con DRAGI.',
      description: 'Aprende, inspírate y mantente en contacto.\nTodo lo que necesitas, en un solo lugar.',
      languages: 'Idiomas', languagesKicker: 'Descubre el mundo', languagesDescription: 'Nuevas palabras. Nuevas posibilidades.',
      englishBadge: 'en inglés', support: 'Soporte de la app', supportDescription: 'Aquí cuando necesites ayuda',
      email: 'Enviar un correo', report: 'Informar de un error', reportDescription: 'Ayúdanos a mejorar DRAGI',
      socials: 'Nos vemos en las redes',
      progress: 'Aprende idiomas y avanza de verdad', progressDescription: 'Tu progreso empieza aquí',
      closing: 'Nos alegra que estés aquí.', terms: 'Términos de uso', privacy: 'Política de privacidad', signoff: 'Para tu próximo paso'
    }
  };

  const ICONS = {
    arrow: '<path d="M6 18 18 6M6 6h12v12"/>',
    chevron: '<path d="m7 10 5 5 5-5"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v6c4 3 8 3 12 0v-6M22 9v7"/>',
    languages: '<path d="M3 5h12M9 3v2M5 5c1 5 4 8 9 10M13 5c-1 5-4 8-9 10M13 21l4-10 4 10M14.5 17h5"/>',
    support: '<path d="M4 13v-2a8 8 0 0 1 16 0v2M4 12H3v6h4v-6H4Zm16 0h1v6h-4v-6h3ZM20 18c0 3-4 3-7 3"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/>',
    telegram: '<path d="m21 3-4 18-6-5-4 3 1-6L21 3ZM8 13 3 11l18-8M11 16l-3-3"/>',
    bug: '<rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9 8V6a3 3 0 0 1 6 0v2M12 11v6M3 10l4 2M3 16h4M4 22l4-4M21 10l-4 2M21 16h-4M20 22l-4-4"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',
    tiktok: '<path d="M14 3v12a4 4 0 1 1-4-4M14 3c1 4 3 5 6 5" stroke-width="2.3"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none"/>',
    progress: '<path d="M4 19V5M4 19h16M8 14l4-4 3 3 5-7M15 6h5v5"/>',
    sparkle: '<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>'
  };

  const CHANNELS = {
    nmt: [
      { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/dragi_space', handle: '@dragi_space' },
      { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@dragi_space', handle: '@dragi_space' },
      { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@dragi_space', handle: '@dragi_space' }
    ],
    languages: [
      { name: 'Instagram', icon: 'instagram', url: 'https://instagram.com/dragi_learn', handle: '@dragi_learn' },
      { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@dragi_learn', handle: '@dragi_learn' },
      { name: 'YouTube', icon: 'youtube', url: 'https://www.youtube.com/@dragi_languages', handle: '@dragi_languages' }
    ]
  };

  const STORAGE_KEY = 'dragi-language';
  const picker = document.getElementById('language');
  const grid = document.getElementById('links');

  function normalizeLocale(locale) {
    const code = String(locale || '').toLowerCase().split(/[-_]/)[0];
    return Object.hasOwn(COPY, code) ? code : null;
  }

  function initialLanguage() {
    // An explicit link wins; then a saved choice; finally browser preferences.
    const requested = normalizeLocale(new URLSearchParams(location.search).get('lan'));
    if (requested) return requested;
    try {
      const saved = normalizeLocale(localStorage.getItem(STORAGE_KEY));
      if (saved) return saved;
    } catch { /* Browser storage may be disabled. Locale detection still works. */ }
    for (const locale of navigator.languages || [navigator.language]) {
      const language = normalizeLocale(locale);
      if (language) return language;
    }
    return 'en';
  }

  function icon(name, className = '') {
    return `<svg class="${className}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
  }

  function externalLink(url, title, description, iconName) {
    return `<a class="link-row" href="${url}" target="_blank" rel="noopener noreferrer">
      <span class="link-icon ${iconName}">${icon(iconName)}</span>
      <span class="link-copy"><span class="link-title">${title}</span><span class="link-description">${description}</span></span>
      ${icon('arrow', 'row-arrow')}
    </a>`;
  }

  function supportLink(url, title, iconName) {
    const attributes = url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener noreferrer"';
    return `<a class="support-link" href="${url}"${attributes}>${icon(iconName)}<span>${title}</span>${icon('arrow', 'row-arrow')}</a>`;
  }

  function makeCard(type, language) {
    const copy = COPY[language];
    const isNmt = type === 'nmt';
    const card = document.createElement('section');
    card.className = `link-card ${type}`;
    card.setAttribute('aria-labelledby', `${type}-title`);
    card.dataset.group = type;
    card.innerHTML = `
      <header class="card-header">
        <div class="card-topline"><span class="card-emblem">${icon(isNmt ? 'cap' : 'languages')}</span><span class="card-kicker">${isNmt ? copy.nmtKicker : copy.languagesKicker}</span></div>
        <div class="card-title-line"><h2 class="card-title" id="${type}-title">${isNmt ? copy.nmt : copy.languages}</h2>${isNmt ? '' : `<span class="english-badge"${language === 'uk' ? ' lang="en"' : ''}>${copy.englishBadge}</span>`}</div>
        <p class="card-description">${isNmt ? copy.nmtDescription : copy.languagesDescription}</p>
      </header>
      <div class="card-links">
        <details class="support">
          <summary class="link-row"><span class="link-icon">${icon('support')}</span><span class="link-copy"><span class="link-title">${copy.support}</span><span class="link-description">${copy.supportDescription}</span></span>${icon('chevron', 'row-arrow support-chevron')}</summary>
          <div class="support-options">
            ${isNmt ? supportLink('https://t.me/dragi_support', copy.telegram, 'telegram') : ''}
            ${supportLink('mailto:contact@dragi.app', copy.email, 'mail')}
          </div>
        </details>
        ${externalLink(`https://feedback.dragi.app/?lan=${language}`, copy.report, copy.reportDescription, 'bug')}
      </div>
      <p class="social-label">${copy.socials}</p>
      <div class="card-links">${CHANNELS[type].map(channel => externalLink(channel.url, channel.name, channel.handle, channel.icon)).join('')}</div>
      ${isNmt ? `<p class="card-footnote">${icon('sparkle')}${copy.nmtNote}</p>` : `
        <a class="progress-link" href="https://progress.dragi.app" target="_blank" rel="noopener noreferrer">
          <span class="link-icon">${icon('progress')}</span><span class="link-copy"><span class="link-title">${copy.progress}</span><span class="link-description">${copy.progressDescription}</span></span>${icon('arrow', 'row-arrow')}
        </a>`}
    `;
    return card;
  }

  function render(language) {
    const copy = COPY[language];
    document.documentElement.lang = language;
    document.title = copy.pageTitle;
    document.querySelector('meta[name="description"]').content = copy.metaDescription;
    document.querySelector('meta[property="og:title"]').content = copy.pageTitle;
    document.querySelector('meta[property="og:description"]').content = copy.metaDescription;
    document.querySelectorAll('[data-copy]').forEach(element => {
      element.textContent = copy[element.dataset.copy];
    });
    document.querySelectorAll('[data-copy-aria]').forEach(element => {
      element.setAttribute('aria-label', copy[element.dataset.copyAria]);
    });
    picker.value = language;
    grid.classList.toggle('is-single', language !== 'uk');
    const cards = language === 'uk' ? [makeCard('nmt', language), makeCard('languages', language)] : [makeCard('languages', language)];
    grid.replaceChildren(...cards);
  }

  picker.addEventListener('change', () => {
    const language = normalizeLocale(picker.value) || 'en';
    try { localStorage.setItem(STORAGE_KEY, language); } catch { /* The selected page still updates. */ }
    const url = new URL(location.href);
    url.searchParams.set('lan', language);
    try { history.replaceState(null, '', url); } catch { /* Preview/file hosts may restrict history updates. */ }
    render(language);
  });

  document.getElementById('year').textContent = new Date().getFullYear();
  render(initialLanguage());
})();
