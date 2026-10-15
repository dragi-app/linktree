/* Static, dependency-free authoring keeps the existing GitHub Pages deployment. */
(() => {
  'use strict';

  const COPY = {
    "uk": {
      "pageTitle": "Dragi — підтримка та корисні посилання",
      "metaDescription": "Підтримка застосунку Dragi, повідомлення про помилки, наші соцмережі та Dragi Progress.",
      "skip": "Перейти до підтримки",
      "languageLabel": "Мова сторінки",
      "legalLabel": "Правова інформація",
      "eyebrow": "Центр підтримки Dragi",
      "title": "Підтримка Dragi.",
      "titleAccent": "Ми на зв’язку.",
      "description": "Звернися до команди або повідом про проблему.",
      "nmt": "НМТ",
      "nmtKicker": "Підготовка до іспиту",
      "nmtDescription": "Соцмережі напряму підготовки до НМТ.",
      "languages": "Мови",
      "languagesKicker": "Вивчення мов",
      "languagesDescription": "Мовні соцмережі та Dragi Progress.",
      "englishBadge": "англійською",
      "support": "Підтримка застосунку",
      "supportDescription": "Написати команді Dragi",
      "telegram": "НМТ: написати в Telegram",
      "email": "Написати листа",
      "report": "Повідомити про помилку",
      "reportDescription": "Проблема в роботі Dragi",
      "socials": "Наші соцмережі",
      "progress": "Dragi Progress",
      "progressDescription": "Челендж засновника та план твоєї мовної цілі.",
      "terms": "Умови використання",
      "privacy": "Політика конфіденційності",
      "resources": "Наші соцмережі",
      "resourceHint": "НМТ та мови",
      "resourceCta": "Наші соцмережі та Dragi Progress"
    },
    "en": {
      "pageTitle": "Dragi — support and useful links",
      "metaDescription": "Get help with the Dragi app, report a bug and find our social channels and Dragi Progress.",
      "skip": "Skip to support",
      "languageLabel": "Page language",
      "legalLabel": "Legal information",
      "eyebrow": "Dragi support centre",
      "title": "Dragi support.",
      "titleAccent": "We’re here to help.",
      "description": "Contact the team or report a problem with the app.",
      "languages": "Languages",
      "languagesKicker": "Language learning",
      "languagesDescription": "Social channels and Dragi Progress.",
      "englishBadge": "in English",
      "support": "App support",
      "supportDescription": "Contact the Dragi team",
      "email": "Send an email",
      "report": "Report a bug",
      "reportDescription": "Tell us what went wrong",
      "socials": "Our social channels",
      "progress": "Dragi Progress",
      "progressDescription": "The founder’s challenge and a plan for your own language goal.",
      "terms": "Terms of use",
      "privacy": "Privacy policy",
      "resources": "Our social channels",
      "resourceHint": "Language learning",
      "resourceCta": "Our social channels and Dragi Progress"
    },
    "de": {
      "pageTitle": "Dragi — Support und hilfreiche Links",
      "metaDescription": "Hilfe zur Dragi-App, Fehler melden, unsere Social-Media-Kanäle und Dragi Progress.",
      "skip": "Zum Support springen",
      "languageLabel": "Sprache der Seite",
      "legalLabel": "Rechtliche Informationen",
      "eyebrow": "Dragi-Hilfe und Kontakt",
      "title": "Dragi-Support.",
      "titleAccent": "Wir helfen dir.",
      "description": "Kontaktiere das Team oder melde ein Problem mit der App.",
      "languages": "Sprachen",
      "languagesKicker": "Sprachen lernen",
      "languagesDescription": "Social Media und Dragi Progress.",
      "englishBadge": "auf Englisch",
      "support": "App-Support",
      "supportDescription": "Kontaktiere das Dragi-Team",
      "email": "E-Mail schreiben",
      "report": "Fehler melden",
      "reportDescription": "Ein Problem in der App",
      "socials": "Unsere Social-Media-Kanäle",
      "progress": "Dragi Progress",
      "progressDescription": "Die Challenge des Gründers und ein Plan für dein eigenes Sprachziel.",
      "terms": "Nutzungsbedingungen",
      "privacy": "Datenschutzerklärung",
      "resources": "Unsere Social-Media-Kanäle",
      "resourceHint": "Sprachen lernen",
      "resourceCta": "Unsere Kanäle und Dragi Progress"
    },
    "es": {
      "pageTitle": "Dragi — soporte y enlaces útiles",
      "metaDescription": "Obtén ayuda con Dragi, informa de un error y encuentra nuestras redes sociales y Dragi Progress.",
      "skip": "Ir al soporte",
      "languageLabel": "Idioma de la página",
      "legalLabel": "Información legal",
      "eyebrow": "Ayuda y contacto de Dragi",
      "title": "Soporte de Dragi.",
      "titleAccent": "Estamos aquí.",
      "description": "Contacta con el equipo o informa de un problema con la app.",
      "languages": "Idiomas",
      "languagesKicker": "Aprendizaje de idiomas",
      "languagesDescription": "Redes sociales y Dragi Progress.",
      "englishBadge": "en inglés",
      "support": "Soporte de la app",
      "supportDescription": "Contacta con el equipo de Dragi",
      "email": "Enviar un correo",
      "report": "Informar de un error",
      "reportDescription": "Cuéntanos qué ha pasado",
      "socials": "Nuestras redes sociales",
      "progress": "Dragi Progress",
      "progressDescription": "El reto del fundador y un plan para tu propia meta con el idioma.",
      "terms": "Términos de uso",
      "privacy": "Política de privacidad",
      "resources": "Nuestras redes sociales",
      "resourceHint": "Idiomas",
      "resourceCta": "Nuestras redes y Dragi Progress"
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
  const grid = document.getElementById('social-links');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let revealObserver = null;

  function revealCards() {
    if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
    try {
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(entries => {
          entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          });
        }, { threshold: .08 });
      }
      revealObserver.disconnect();
      document.documentElement.classList.add('has-card-reveal');
      grid.querySelectorAll('.link-card').forEach(card => revealObserver.observe(card));
    } catch {
      document.documentElement.classList.remove('has-card-reveal');
    }
  }

  function normalizeLocale(locale) {
    const code = String(locale || '').trim().toLowerCase().split(/[-_]/)[0];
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
        <div class="card-title-line"><h2 class="card-title" id="${type}-title">${isNmt ? copy.nmt : copy.languages}</h2></div>
        <p class="card-description">${isNmt ? copy.nmtDescription : copy.languagesDescription}</p>
      </header>
      <div class="social-label"><span>${copy.socials}</span>${isNmt ? '' : `<span class="english-badge">${copy.englishBadge}</span>`}</div>
      <div class="card-links">${CHANNELS[type].map(channel => externalLink(channel.url, channel.name, channel.handle, channel.icon)).join('')}</div>
      ${isNmt ? '' : `
        <a class="progress-link" href="https://progress.dragi.app/${language}/" target="_blank" rel="noopener noreferrer">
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
    document.getElementById('report-link').href = `https://feedback.dragi.app/?lan=${language}`;
    document.getElementById('primary-support-options').innerHTML =
      supportLink('mailto:contact@dragi.app', copy.email, 'mail') +
      (language === 'uk' ? supportLink('https://t.me/dragi_support', copy.telegram, 'telegram') : '');
    grid.classList.toggle('is-single', language !== 'uk');
    const cards = language === 'uk' ? [makeCard('nmt', language), makeCard('languages', language)] : [makeCard('languages', language)];
    grid.replaceChildren(...cards);
    revealCards();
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

  // Touch and hover feedback never delay links or native support disclosure.
  document.querySelectorAll('.action-button').forEach(button => {
    button.addEventListener('pointerdown', event => {
      if (reducedMotion.matches || (event.pointerType === 'mouse' && event.button !== 0)) return;
      button.classList.add('is-pressed');
      const rect = button.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'tap-ripple';
      ripple.setAttribute('aria-hidden', 'true');
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      button.append(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    });
    ['pointerup', 'pointercancel', 'pointerleave', 'blur'].forEach(type => {
      button.addEventListener(type, () => button.classList.remove('is-pressed'));
    });
    button.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty('--tilt-x', `${((event.clientY - rect.top) / rect.height - .5) * -5}deg`);
      button.style.setProperty('--tilt-y', `${((event.clientX - rect.left) / rect.width - .5) * 5}deg`);
    });
    button.addEventListener('pointerleave', () => {
      button.style.removeProperty('--tilt-x');
      button.style.removeProperty('--tilt-y');
    });
  });
  window.addEventListener('pageshow', () => {
    document.querySelectorAll('.is-pressed, .tap-ripple').forEach(element => {
      if (element.classList.contains('tap-ripple')) element.remove();
      else element.classList.remove('is-pressed');
    });
  });
})();
