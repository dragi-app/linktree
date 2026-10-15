# DRAGI Links

Static multilingual link hub at `https://links.dragi.app`, hosted on GitHub Pages.
No build step, framework, third-party font requests, or runtime dependencies.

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

Ukrainian shows both НМТ and Мови social channels. Other languages show only
language-learning channels. Language social content is marked as English. Feedback URLs always
use the selected page language. The language picker, document metadata,
support labels, and legal links update together.

The two primary actions are app support and reporting a bug. Support opens a
native disclosure with email and, in Ukrainian, an explicitly labeled НМТ Telegram
option. The report URL and Dragi Progress destination follow the selected page
language (`/uk/`, `/en/`, `/de/`, `/es/`). The English-language badge labels the
social channels rather than the course language.

## Editing and deployment

- `index.html`: page structure, metadata, and no-JavaScript fallback links.
- `style.css`: responsive layout, colors, focus states, and short animations.
- `app.js`: translations, locale selection, and resource links.
- `CNAME`: existing custom domain; keep this file unchanged.
- `assets/fonts/`: locally hosted Manrope variable font and its SIL Open Font License.
- `.local-review/`: ignored screenshots, checks, and local review materials.

The site remains compatible with the repository's existing GitHub Pages setup,
including a project URL under `/linktree/`; all local assets use relative paths.
Social panels become one column at 760px and below; the primary support actions
stack at 600px and below. The visual style uses a restrained purple-to-orange
gradient, clear typography and raised support/report controls. The primary
actions enter in sequence and respond to touch or hover without delaying
navigation. Social panels appear below them and reveal on scroll. The `#links`
anchor points to support; `#social-links` points to social channels. Reduced-motion preferences
disable animations and leave every link visible. Support menus use native
keyboard-accessible `details` elements.

Before publishing, review all four locales with `?lan=uk`, `?lan=en`, `?lan=de`,
and `?lan=es`. Check mobile layout, the support menus, and feedback URL language.
