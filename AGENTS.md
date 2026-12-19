# AGENTS.md

## Project overview
Peak Surf website (https://www.peaksurf.club) is a static marketing site for the Peak iOS app. It is a Vite + React + Tailwind multi-page build with no backend services, deployed on Vercel (project `peak-site`). Vercel deploys production from `main`. The `prod` branch records the same release commit.

## Key paths
- `client/src/site.ts`: single source of truth for app facts (current version, release dates, App Store URL, minimum iOS, support email).
- `client/src/seo/pages.ts`: page registry. Titles, descriptions, canonicals, Open Graph, JSON-LD, sitemap entries, and llms.txt summaries for every page.
- `client/src/seo/routes.ts`: public URL paths (extensionless) used for all internal links.
- `client/src/content/`: copy shared between pages, structured data, and llms files (`faq.ts`, `features.ts`, `releases.ts`, `appleWatch.ts`, `guides.ts`, `logTemplate.ts`).
- `client/src/components/SiteChrome.tsx`: the sticky navigation (Peak mark, page links, Get Peak button, mobile menu sheet), the footer (footnotes, breadcrumbs, link columns, legal row), and the skip link.
- `client/src/components/Kit.tsx`: page building blocks. `PageShell` wraps every page (skip link, nav, `main`, footer, mobile download bar, scroll reveals); also `PageHero`, `DownloadBlock`, `Device` (iPhone frame around a real screenshot), `ChevronLink`, and `AppIcon`.
- `client/src/components/Icons.tsx`: inline SVG icons (chevrons, privacy glyphs, Control Center glyphs).
- `client/src/content/screens.ts`: app screenshots used in device frames, with alt text.
- `client/src/useReveal.ts`: adds the fade-up on scroll for `data-reveal` elements; skipped under reduced motion.
- `client/src/components/MobileDownloadBar.tsx`: the download bar pinned to the bottom of the screen on phones.
- `client/src/components/AppStoreBadge.tsx`: Apple's official App Store badge, the desktop QR code, and the Android "iPhone only" note.
- `client/src/App.tsx`: home page layout and marketing copy.
- `client/src/components/SurfGuide.tsx` and `guide.css` supply the shared article layout for the journal, boards, windows, stats calculator and backup guides. Label fictional examples.
- Other pages: `FeaturesPage.tsx`, `AppleWatchPage.tsx`, `FaqPage.tsx`, `AboutPage.tsx`, `ChangelogPage.tsx`, `PrivacyPage.tsx`, `SupportPage.tsx`, `NotFoundPage.tsx`.
- `client/*.html`: minimal page shells. Each has a `<!--peak:head-->` placeholder that `vite.config.ts` fills from the page registry, plus one module script.
- `client/src/index.css`: the whole design system: color tokens, type scale (`t-hero`, `t-headline`, `t-title`, `t-card`, `t-eyebrow`, `t-intro`, `t-body`, `t-caption`), layout (`wrap`, `section`), and shared component classes.
- `public/`: static assets (logos, icons, screenshots, `app-store-badge.svg`, `app-store-qr.svg`) and `robots.txt`.
- `vercel.json`: clean URLs, legacy redirects, cache and security headers.
- `scripts/prerender.mjs`: prerenders every page and writes `sitemap.xml`, `llms.txt`, `llms-full.txt`, and the blank `surf-log-template.csv` into `dist/`.
- `scripts/check-seo.mjs`: validates the built site; fails the build on SEO regressions.
- `scripts/check-analytics.mjs`: enforces the Vercel Analytics setup and App Store click tracking.

## URLs
Pages are served without `.html` (`/features`, `/faq`, `/apple-watch-surf-tracking`, `/surf-journal-template`, `/compare-surfboards`, `/best-time-to-surf`, `/surf-stats-calculator`, `/surf-log-backup`, `/about`, `/changelog`, `/privacy`, `/support`). `vercel.json` sets `cleanUrls: true`, so old `/about.html` links 308-redirect to `/about`. Always link with `hrefFor()` from `seo/routes.ts`; `check:seo` fails on internal `.html` links or links that do not resolve.

## Dev commands
- `npm install`
- `npm run dev` (Vite dev server on port 5000; pages are not prerendered and clean URLs need the `.html` suffix in dev)
- `npm run build` (analytics check, Vite build, prerender, then SEO check; output in `dist`)
- `npm run check` (TypeScript typecheck and analytics check)
- `npm run check:seo` (re-run the SEO check against an existing `dist`)
- To preview production behaviour (clean URLs, 404 page) locally: `npx serve dist`

## Releasing a new app version
When a version goes live on the App Store (not when it is submitted):
1. Update `APP_VERSION` and `APP_VERSION_RELEASED` in `client/src/site.ts`.
2. Add release notes to the top of `client/src/content/releases.ts`.
3. Update `faq.ts` ("What is the latest version of Peak?") and `features.ts` if features changed. Check `guides.ts` against the public release, especially board eligibility, time windows and privacy. Describe shipped features only. Verify the claims against the public release and update the pinned commit and reviewedVersion in `content/sources.ts`.
4. Bump `updated` for changed pages in `client/src/seo/pages.ts` (drives sitemap `lastmod` and `dateModified`).
5. Run `npm run check` and `npm run build`. For an authorized production release, push the same commit to `main` and `prod` and verify the live domain.

Facts can be checked against the live App Store listing: `curl -s "https://itunes.apple.com/lookup?id=6757644027&country=us"`.

## Adding a page
1. Add an entry to `pages` in `client/src/seo/pages.ts` and a path to `client/src/seo/routes.ts`.
2. Create `client/<file>.html` from an existing shell (keep `<!--peak:head-->` and exactly one module script).
3. Create the entry module (`client/src/<name>.tsx`, copy `about.tsx`, mounting `<Analytics />` once) and the page component wrapped in `PageShell` (use `PageHero` and `DownloadBlock` where they fit).
4. Give every `AppStoreLink` a unique static `location` (`<page>_header` for the nav Get pill, `<page>_sticky_bar`, `<page>_footer_cta`). Mark in-page download buttons with `data-download-cta` so the mobile download bar steps aside while they are on screen.
5. Add it to `footerNav` in `SiteChrome.tsx` so it is linked site-wide.
Vite inputs, prerendering, sitemap, and llms files pick it up from the registry automatically.

## SEO and answer-engine (AEO) rules
- Every page needs one `<h1>`, a 30–62 character title, and a 110–160 character description, all unique. `check:seo` enforces this.
- FAQ answers are plain strings in `content/faq.ts`; the FAQPage JSON-LD uses the same strings, so visible text and structured data always match. Keep answers direct, factual, and true for the current App Store version.
- Keep FAQ and guide section IDs stable. The HTML, structured data and text reference use these URLs as citations. Include the answer in prerendered HTML even when an example has interactive controls.
- New guides use a `Guide` entry in `content/guides.ts`. Add its route, module, shell, source references, contextual links and footer link. Keep the original publication date, updating only the revision date when content changes.
- The `MobileApplication` JSON-LD reads `softwareVersion` from `APP_VERSION`; never hard-code version numbers in copy, use the constant.
- `robots.txt` explicitly allows search and AI crawlers. `llms.txt`/`llms-full.txt` are generated; do not hand-edit them in `dist`.
- Page-specific share previews come from `seo/social.ts` and `scripts/social-cards.mjs`. Check in refreshed JPEGs from the generator when changing a card.
- Heading levels must not skip (h1 → h2 → h3) for accessibility and outline quality.

## Environment
No required environment variables.

## Structure and styling
- The site pairs real app screens with Peak’s journal wave, white and light gray sections, dark teal labels and blue links. Keep the navigation transparent over the top of the home cover and light on scroll or when the phone menu opens.
- Sentence case everywhere. Footnote markers (`<sup>`) in copy are numbered in reading order and explained in the `footnotes` passed to `PageShell`.
- Typography uses native SF Pro on Apple platforms through `--font-sans` in `client/src/index.css`, with system-font fallbacks elsewhere. All typography utilities and Tailwind `font-sans` share this stack; do not reintroduce SF Pro Rounded or Inter.
- Motion is CSS-only: hero elements use `rise`/`rise-1..3` on load, later content uses `data-reveal` (optionally `"2"`/`"3"` for stagger). Both are off under reduced motion, and content is visible without JavaScript.
- Home page sections stay inside `client/src/App.tsx` to maintain a single-page flow; deeper content gets its own registered page.

## Mobile and touch rules
- Design for a 375–390px iPhone first. No text below 12px and no tap target below 44×44px (footer links, chips, and menu rows included).
- Keep one download action in reach on phones. An in-page badge takes priority when at least 60% is visible below the sticky header. Otherwise the compact header button appears until half a screen of scrolling, then the bottom bar takes over. The root classes are `inline-download` and `download-bar-on`. Android visitors get no bottom bar.
- The home highlights gallery is a horizontal scroll-snap row at every width with previous/next paddles on pointer devices. Sticky jump-link chips (`chipnav`) scroll sideways on phones and center on desktop; keep chip labels short.
- In-page download buttons use Apple's official badge (`AppStoreBadge`, at least 40px tall, never recolored). The nav Get pill and the bar button stay as text pills. `public/app-store-badge.svg` came from Apple's marketing toolbox (toolbox.marketingtools.apple.com). If the App Store ID changes, regenerate the QR code: `npx qrcode@1.5.4 -t svg -e M -q 2 -d 000000 -l ffffff -o public/app-store-qr.svg "https://apps.apple.com/app/id<ID>"`.
- Tailwind's `hoverOnlyWhenSupported` is on, and hand-written hover effects in `index.css` sit inside `@media (hover: hover)`, so taps never leave cards stuck in a hover state. Give tappable elements an `:active` state instead (buttons scale down slightly by default).
- The hero switches between Session, History and Stats in one phone frame. Only Session gets priority. The WebP cover comes from the Peak iOS JournalSwell asset. Preload it only on the homepage, Features and Apple Watch. It is decorative and depicts no identified surf break.
- Home uses native `<details>` for selected questions. The full FAQ prerenders all answers and filters them in memory by topic, question and answer. Verify that Show all restores every answer and returns focus to search.

## Tests
Run `npm run check` and `npm run build` for types, analytics, prerendering and SEO. Inspect the gallery, screen picker, mobile menu and download handoff, sticky topic links and FAQ filtering in a browser. Check a direct FAQ URL, download the CSV and test all three board filters. The 2026-12-15 local check covered 12 pages including the 404 at six widths from 320 to 1280px. Mobile Lighthouse scored 100 for accessibility and SEO on Home, FAQ, Apple Watch and all three surf guides. Performance ranged from 99 to 100. These lab measurements do not measure rankings or AI citations.
