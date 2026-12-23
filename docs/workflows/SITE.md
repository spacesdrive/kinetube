# The website

The kinetube website lives in `site/` and is served at https://kinetube.ujjwal.fyi. It is a marketing page and the user docs (ADR-040). Since 2.2.0 the home page follows the structure, sizes, type, colours and motion of the peec.ai home page, rewritten for kinetube with its own copy and pictures of the real app; the docs use the same fonts and colours (ADR-045).

## Run it

```bash
cd site
npm install
npm run dev        # http://localhost:5174, beside the app's own 5173
```

From the repository root, `npm run site:dev` does the same, and `npm run site:check` runs the type check, lint, tests and the production build.

## How it is built

| Path | What it is |
|---|---|
| `site/src/pages/Home.tsx` | The hero, in the first bundle. Its entrance is CSS only. |
| `site/src/pages/HomeBelow.tsx` | Everything below the hero, in peec's order, loaded after it |
| `site/src/components/home/` | One file per section: `Hero` and `HeroTabs`, `BuiltOn`, `Mission`, `Features` with `StepNav` and the copy in `featureList.ts`, `Formats`, `FileArc`, `Facts`, `Releases`, `Guides`, `Faq` and `Finale` |
| `site/src/components/sections/primitives.tsx` | The shared frame: the 1248px column with guide lines, hairlines, the header row, the 640px stage with its blurred fade, the notes row, the scroll reveal and the arrow link |
| `site/src/components/mockups/app/` | The pictures of the app, drawn in React with the site's tokens: the real sidebar and top bar (`AppFrame`), whole screens (`screens.tsx`), the two panes each feature shows (`features.tsx`) and the small controls (`kit.tsx`) |
| `site/src/components/mockups/demo.ts` | The one made-up person every picture shows (folder, Instagram accounts, a recording, a queue), so the pictures agree with each other |
| `site/src/components/mockups/sample.ts` | NASA's public videos, the same the README recordings use, with the app's real quality labels |
| `site/public/media/thumbs/` | The NASA thumbnails |
| `site/content/docs/` | The docs pages in MDX. `site/src/docs/nav.ts` is the one list of tabs, groups and pages. |
| `site/build/docsPlugin.ts` | Builds the docs search index and writes `sitemap.xml` and `llms.txt` |

The site has its own neutral tokens in `site/src/index.css` (ink `#171717` on `#f7f7f7`, a dark theme, and an always-dark `.band` for the finale), self-hosts Inter, Geist and, for the wordmark only, Unbounded in `site/public/fonts/`, and uses Lucide icons and Simple Icons marks. `site/THIRD_PARTY_NOTICES.md` credits them. `docs/design-reference.md` has a "Website" section with the tokens and type scale.

## Motion

Every animation is CSS, so the site has no animation library. The hero enters from 12px and 24px below over 900ms on `--ease-out-expo`, blocks settle in once from 14px and a 2px blur as they scroll into view (`Reveal`), tab panels swap in over 350ms, the mission steps stream in once in under five seconds, and the file tiles float. The hero's Pause button stops the tab rotation and every looping animation (`html[data-motion="paused"]`, `src/lib/motion.ts`). With reduced motion on, movement becomes a short fade, the tabs stop turning and the mission shows its last state.

## Change the docs

1. Add or edit an `.mdx` file in `site/content/docs/`. Each starts with `export const meta = { title: '...', description: '...' }`.
2. Add a new page to `DOC_TABS` in `site/src/docs/nav.ts`.
3. Run `npm test` in `site/`. The tests check that every sidebar entry has a page, every page is in the sidebar, every page has a title and a description, links between docs pages resolve, and no file holds an em or en dash or an emoji.

The docs are ported from `docs/USER_GUIDE.md`, the README, `CONTRIBUTING.md` and `docs/philosophy/CROSS_PLATFORM.md`. When one of those changes, change the matching docs page in the same commit.

## Deploy

`.github/workflows/deploy-site.yml` runs on every push and pull request that changes `site/` or the workflow itself:

1. `npm ci`, the type check, lint, tests and the build, in `site/`.
2. On `main` only: `wrangler pages deploy dist --project-name=kinetube-site --branch=main`.

So a commit to `main` that touches `site/` is live a minute or two later. A pull request only runs the checks. Run the workflow by hand from the Actions tab to deploy without a change.

The release workflow also starts this one when every installer is uploaded, because the hero shows the app version. `vite.config.ts` reads it from the root `package.json` into `__APP_VERSION__` (`APP_VERSION` in `src/lib/links.ts`).

## Download links

The Download buttons fetch the Windows installer itself, not the release page: `DOWNLOAD_URL` in `src/lib/links.ts` is `releases/latest/download/KineTube-Setup.exe`, and the hero links the macOS and Linux installers the same way. GitHub answers those addresses with the newest release's file, so a release needs no site change (ADR-042). `opensInNewTab()` keeps these links in the same tab, since the browser saves the file without leaving the page; every other outside link opens a new tab. The install docs page lists the same four links.

| Setting | Where |
|---|---|
| Cloudflare Pages project | `kinetube-site` (classic Pages, production branch `main`) |
| Custom domain | `kinetube.ujjwal.fyi`, a proxied CNAME to `kinetube-site.pages.dev` in the `ujjwal.fyi` zone |
| Repository secrets | `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` |
| Headers | `site/public/_headers`: a year of caching for hashed assets and fonts, a week for media, and basic security headers |

Cloudflare Pages serves `index.html` for any path that has no file, so the router handles `/docs/...` and the 404 page.

## Before you ship a change

- Check the page at 1440 by 900 and 390 by 844, in both themes, and with reduced motion on. Nothing may scroll sideways at 390.
- Press Pause in the hero and check that the tabs and the floating tiles stop.
- Every number outside a product picture must come from the README or the docs. The site shows no testimonials, customer logos, ratings or statistics that kinetube does not have: the logo row names only services kinetube uses, the stories are the app's own limits and the quotes are release notes.
- The copy follows `docs/WRITING_STANDARDS.md`: no dashes as punctuation, no emoji, short and plain.
