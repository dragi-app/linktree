# DRAGI Links

Static multilingual link hub at `https://links.dragi.app`, hosted on GitHub Pages.
No build step, framework, external fonts, or runtime dependencies.

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`.

## Language behavior

Supported languages: Ukrainian (`uk`), English (`en`), German (`de`), Spanish (`es`).
The page chooses a valid `?lan=` URL value first, then a saved manual choice,
then the first supported language in the browser's preference list. English is
the fallback when none match. Regional variants such as `uk-UA` and `es-MX`
resolve to their base language. Switching the language saves the choice locally
and updates the URL.

Ukrainian shows both НМТ and Мови. Other languages show only language-learning
resources. Language social content is marked as English. Feedback URLs always
use the selected page language. The language picker, document metadata,
support labels, and legal links update together.

## Editing and deployment

- `index.html`: page structure, metadata, and no-JavaScript fallback links.
- `style.css`: responsive layout, colors, focus states, and short animations.
- `app.js`: translations, locale selection, and resource links.
- `CNAME`: existing custom domain; keep this file unchanged.

The site remains compatible with the repository's existing GitHub Pages setup,
including a project URL under `/linktree/`; all local assets use relative paths.
The layout becomes one column below 681px. Reduced-motion preferences disable
animations. Support menus use native keyboard-accessible `details` elements.

Before publishing, review all four locales with `?lan=uk`, `?lan=en`, `?lan=de`,
and `?lan=es`. Check mobile layout, the support menus, and feedback URL language.
