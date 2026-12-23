# Third-party notices for the website

The website in `site/` ships these fonts and marks made by others. Each is used unmodified.

## Fonts

All three are self-hosted from `site/public/fonts/`, as the variable Latin subset in WOFF2, each with its licence beside it.

| Font | Used for | Copyright | Licence |
|---|---|---|---|
| Inter | Body text, buttons and navigation | Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter) | SIL Open Font License 1.1, `inter-OFL.txt` |
| Geist | Headings, notes and labels | Copyright 2024 The Geist Project Authors (https://github.com/vercel/geist-font) | SIL Open Font License 1.1, `geist-OFL.txt` |
| Unbounded | The kinetube wordmark only | See `unbounded-OFL.txt` | SIL Open Font License 1.1, `unbounded-OFL.txt` |

The WOFF2 files come from the Fontsource packages `@fontsource-variable/inter` 5.3.2 and `@fontsource-variable/geist` 5.3.1. They are copied as assets; neither package is a dependency.

## Brand marks

The marks of YouTube, Instagram, GitHub, Hugging Face, PyPI, FFmpeg, Python, Apple and Linux in `site/src/components/marks.tsx` are the SVG paths from Simple Icons 16.41.0 (https://simpleicons.org), released under CC0 1.0. The marks themselves belong to their owners. The site shows them only to name the services kinetube connects to and the tools it installs, never to suggest an endorsement. yt-dlp, whisper.cpp and instaloader have no mark in Simple Icons, so the site shows a plain Lucide icon beside their names.

## Icons

Every other icon is from Lucide (https://lucide.dev), under the ISC License, through the `lucide-react` package.
