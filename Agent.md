# SafarSathi: agent rules, map and progress

Read this first, then open only the files your task touches.

## Rules

1. **Commit and push to `origin/main` after every change**, without waiting to be asked.
2. **No co-author.** No `Co-Authored-By` line or any other co-author or tool attribution in commits.
3. Add an entry to "Progress" below with every change, and keep "Still to do" current.
4. Keep `noindex` (the owner removed the on-page "Sample website" banner). No real business's name, prices or photos, no invented
   reviews or ratings. No online payment.
5. This repository is public: no lead data, no secrets.
6. Respect `prefers-reduced-motion`. Keep the page free of sideways scroll from 320px to 2560px.
7. Content width is at most 1550px (`wrap` in `src/index.css`).

## Goal

A frontend-only sample website for taxi and tour operators, shown to owners in Bokaro Steel City to sell them a website.
English. No backend.

- Live: https://aman-0402.github.io/SafarSathi/
- Code: https://github.com/Aman-0402/SafarSathi
- Stack: React 19, TypeScript, Vite 8, Tailwind CSS 4, lucide-react, Lenis (smooth scroll).

## Pages

Separate HTML files, built by Vite (`build.rollupOptions.input` in `vite.config.ts`). Links between pages are normal links.

| URL | Page | Holds |
|---|---|---|
| `/` | Home | Hero with 3D object, photo strip, highlights, steps, closing band |
| `/rides/` | Main | Popular routes and cars |
| `/about/` | About | Story, photo, FAQ |
| `/gallery/` | Gallery | Photo wall with a lightbox |
| `/contact/` | Contact | Hours, address, map link, WhatsApp |

To add a page: copy a `<slug>/index.html`, set `data-page`, add it to `input` in `vite.config.ts`, add it to `NAV` and `App`.

## What the site has

- Fare estimate by route, car and one way or round trip
- Cab booking form
- Popular routes that fill the form
- Cars list and phone action bar

## File map

| File | What it holds |
|---|---|
| `src/site.ts` | Name, phone, address, hours, prices, "Website by" line. Start here to adapt it for a client. |
| `src/home.tsx`, `src/home.css` | Home cards: `TripKinds`, `Fleet`, `RideJourney` (pinned ride), and the shared `FAQ_ITEMS`. |
| `src/scroll.css`, `src/minitaxi.tsx` | Scroll-driven motion (CSS only, progressive) and the small SVG taxi it uses. SVG ids must be unique per use. |
| `src/contact.tsx`, `src/contact.css` | Contact page: `ContactMain` (ways to reach us, question form, map card). |
| `src/gallery.tsx`, `src/gallery.css` | Gallery page: `PhotoWall` with filters and viewer. Edit the `SHOTS` list when photos change. |
| `src/about.tsx`, `src/about.css` | About page: `Story`, `Promises`, `Reach`. |
| `src/rides.tsx`, `src/rides.css` | Routes and cars page: `RoutePlanner` (cards and fare table). |
| `src/hero.tsx` | Home hero and booking card (state for route, car, trip). |
| `src/App.tsx` | All four pages (home, rides, about, contact) plus the shared header, footer and phone bar. `page` decides which one renders. |
| `src/nav.ts` | `page` (read from `data-page` on the html element) and `href()` for links that work under the base path |
| `index.html`, `rides/index.html`, `about/index.html`, `contact/index.html` | One real HTML file per page, each with its own title and `data-page`. All load the same script. |
| `src/logic.js` | fare, booking message and question message. Tested in `test/`. |
| `src/fx.tsx` | Scroll reveal, card tilt, smooth scroll, headline words, photo strip, photo placeholder |
| `src/fx.css` | Shared animations and reduced-motion switch-off |
| `src/intro.css`, `public/intro.js`, markup at the top of `index.html` body | Welcome animation on Home, about 4.5 seconds: a side-view taxi (SVG) rolls in, headlights on, cruises through a Bokaro-style dusk (steel plant chimneys, cooling towers, street lamps), then pulls away. Layers sit at different CSS 3D depths and slide at different speeds (parallax), with a camera sway. Skip button and Escape. `intro.js` skips it for repeat visits (sessionStorage `ss-intro`) and reduced motion; pure CSS ends it, so it never sticks without scripts. The HTML block is generated, so edit carefully; do not name a class `.road` (the hero road uses it). |
| `scripts/budget.mjs` | Speed budget (`npm run budget`, run in CI after build): JS 100 KB gzip, CSS 20 KB gzip, largest photo 250 KB |
| `src/sections.tsx` | How-it-works steps, questions and closing band |
| `src/index.css` | Theme colours, fonts, buttons |
| `public/photos/` | hero, s1, s2, s3, s4, s5, s6 (webp) |
| `PHOTOS.md` | Source and licence of every photo |
| `vite.config.ts` | Base path `/SafarSathi/`, the Content Security Policy, and preloads for the main font and each page's hero photo, added at build |
| `.github/workflows/pages.yml` | Test, type check, build and deploy on every push |

## Commands

`npm run dev` (port 5186), `npm test`, `npm run check`, `npm run build`, `npm run budget`.

`vite preview` serves at `/`, but the build uses `/SafarSathi/`, so assets 404 there. To test a build, serve `dist` under `/SafarSathi/` with any static server.

If a deploy fails with "Fetching artifact metadata failed", re-run it: `gh run rerun <run id>`.

## Progress

- 2026-12-23: Fix: the phone menu button showed beside the desktop links (an unlayered `.phone-menu { display: flex }` beat Tailwind's `md:hidden`). It is now hidden from 768px up (`src/index.css`). Checked at 320 to 1920px.
- 2026-12-22: `recover.ts` (a build plugin) adds `recover.js` to every page: if a script or stylesheet of the site 404s after a deploy (old cached HTML), the page reloads once by itself instead of staying blank.
- 2026-12-21: Fare table on phones shows the chosen car's column only, so it fits without sliding sideways (`src/rides.css`).
- 2026-12-19: Speed fix after a live Lighthouse run showed Home mobile blocking time jumping. The footer taxi now moves with `translate` (compositor) instead of the `left` property (layout every frame, forever), and the grey photo placeholder sheen stops after 5 loops instead of running for ever under loaded photos. Lighthouse scores vary a lot run to run on Pages (Home mobile 72 to 98 with no change), so judge by several runs.
- 2026-12-19: Phone navbar (`src/App.tsx` `PhoneMenu`, `src/index.css`). The sideways-scrolling text row under the header is gone. Phones get a menu button in the header; it opens a panel with all five pages (icon, big tap row, current page in yellow), closes on Escape, a tap outside or a link tap, and links animate in one by one (off with reduced motion). Desktop nav unchanged. axe 0 violations open and closed, no sideways scroll at 390.
- 2026-12-19: Phone animations (`src/scroll.css`, `src/index.css`). "How a ride works" now plays on phones too: not pinned, the night road runs as it scrolls through the screen (its own view timeline `--jr`), pins light as the taxi passes and each step card lights as it arrives. The swipeable car row scales and brightens cards as they slide in. Touch screens (`hover: none`) get tap feedback on cards, chips, options and the quick bar instead of hover effects. axe 0 violations, no sideways scroll 320/390, budget ok.
- 2026-12-19: Header and footer motion (`src/index.css`, `src/scroll.css`, `src/App.tsx`). Header: logo, page links and Book button drop in one after another as the welcome screen fades (same `intro-leaving` / `no-intro` gate as the hero), the logo car slides on hover, the current page has a thick yellow underline. The phone quick-action bar slides up once the page starts to scroll (scroll-driven; stays put where unsupported). Footer: a dashed road with a taxi that drives across slowly, columns rise in on view, links get a sliding yellow underline. No scroll progress line (owner removed it earlier). All off with reduced motion. axe 0 violations, no sideways scroll 320/390, budget ok.
- 2026-12-19: Contact animations (`src/contact.tsx`, `src/contact.css`): reach cards slide in from the left and the form from the right; the WhatsApp icon has a pulsing ring and icons tilt on hover; form fields lift with a gold focus glow and the send icon flies on hover and away on send; the "WhatsApp should have opened" note pops in; on the map the blocks appear one by one, the pin drops with a squash, and a taxi and a grey car drive along the main road (hidden with reduced motion). axe 0 violations, no sideways scroll 320/390, budget ok (JS 90.2 of 100 KB).
- 2026-12-19: "How a ride works" rebuilt as a night-road scene (`RideJourney` in `src/home.tsx`, motion in `src/scroll.css`). While pinned: a steel-plant skyline with smoking chimneys and a tree line scroll past at two speeds, the road dashes stream by, the taxi has headlights, three map pins (Check, Send, Ride) light up as the taxi reaches each one, matching the step cards, and at the end the hint turns into a "Ready? Check your fare" link (hidden from keyboard until visible). Phones and browsers without scroll-driven animation keep the plain cards. The JS budget in `scripts/budget.mjs` went from 90 KB to 100 KB (gzip, includes the lazy smooth-scroll file) because of the drawn scenes; the first-load cost is still small. axe 0 violations, no sideways scroll 320/390.
- 2026-12-19: Gallery animations (`src/gallery.tsx`, `src/gallery.css`): photos open with a curtain reveal and settle from a zoom, drift inside their frames while scrolling (scroll-driven, where supported), tilt and glow on hover; the wall re-reveals when a filter changes; the count and chosen chip animate; the viewer slides photos in from the side they came from, blurs the backdrop and keeps the current thumbnail centred. Off with reduced motion. axe 0 violations, no sideways scroll 320/390.
- 2026-12-19: About animations (`src/about.tsx`, `src/about.css`): story text rises line by line, the two photos open with a curtain reveal, the "Bokaro Steel City" badge drops in and its pin hops, and the "where we go" places slide in with a distance bar under each (`--w`). All inside `.fx`, so reduced motion gets the plain page.
- 2026-12-19: "Trips we do" now has picture cards (`src/tripart.tsx`, `.trips` in `src/home.css`): five drawn scenes (plane over a runway, train at a platform, taxi under a marigold garland with hearts, hills with a winding road, a night road with a signpost). They are original SVG, so no photo licence to track, and they move gently (faster on hover; off with reduced motion). 3 + 2 cards on wide screens, rows with a thumbnail on phones. About's "What you can count on" keeps the old `.kinds` cards. JS is now 89.4 KB of the 90 KB budget, so check `npm run budget` before adding more script.
- 2026-12-19: Routes and cars animations (`src/rides.tsx`, `src/rides.css`). Fares roll to their new value when the car or trip type changes (`Money`, plain text with reduced motion); the one-way/round-trip switch has a sliding thumb; the chosen car chip pops; distance bars end in a pulsing taxi-yellow dot; route cards get the hover lift and cursor glow; the fare table lights the hovered row and fades its highlighted column when the car changes. Mouse-only effects need `hover: hover`; all off with reduced motion. axe 0 violations, no sideways scroll at 320/390, budget ok.
- 2026-12-19: Home animations improved. Hero entrance (`src/hero.css`): eyebrow, text, buttons, trip chips, trust list and the booking card rise in order, starting as the welcome screen fades (`intro.js` adds `intro-leaving` at 3.8s; `no-intro` for repeat visits). The h1 is never animated (LCP). The chosen trip chip pops, the Book button nudges now and then, and the fare box has a slow sheen. Trip and car cards (`src/home.css`) lift on hover with a gold cursor glow (position set in `useFx`), the icon tilts, the car slides. Hover effects only on mouse screens; all off with reduced motion. axe 0 violations, budget ok.
- 2026-12-19: phone layout pass on every page. Header page links now fit one row at 390px; the four cars on Home are a swipe row (snap) instead of a long stack; "Trips we do" cards are compact rows; the Routes car chips scroll in one row and the fare table keeps its route column fixed while the fares scroll; the Gallery is two columns on phones; the Home trip map keeps its car inside the drawing and its three figures stay on one line. No sideways scroll at 320 and 390 on all five pages, axe 0 violations, 3 tests pass, budget ok.
- 2026-12-19: scroll motion added, all in CSS (`src/scroll.css`, `src/minitaxi.tsx`, `RideJourney` in `src/home.tsx`). It runs only where `animation-timeline` is supported and the visitor has not asked for reduced motion; other browsers (Firefox for now) keep the plain page. Effects: header shadow, hero photo parallax and text lift, a taxi that drives across the hero road with wheels turning, the photo strip and word band sliding with scroll, icons popping in, cars sliding in, distance bars growing, About photos floating, title underlines drawing, and a pinned "How a ride works" where a taxi drives a road and lights each step (large screens only; phones get the plain cards). Step text stays fully readable (an earlier faded version failed the contrast check). Lighthouse after the earlier fixes: mobile home 97, other pages 100; accessibility 100 on every page.
- 2026-12-19: Lighthouse on the live site (mobile / desktop): home performance 96 / 100, accessibility 97 / 100, best practices 100; SEO 63 only because of the deliberate `noindex`. Fixes from it: a phone-sized hero photo (`hero-m.webp`, 85 KB instead of 218 KB; preloaded by screen size), the word band text drawn from CSS so it is not flagged for contrast, and sizes on the closing band photo. Not fixable on GitHub Pages: cache lifetime is fixed at 10 minutes.
- 2026-12-18: Contact page redone (`src/contact.tsx`, `src/contact.css`). Icon cards for WhatsApp, Call (only when a phone number is set), hours and office; an "Ask a question" form (name, topic, message) that opens WhatsApp with the text ready (`questionMessage()` in `src/logic.js`, tested); a drawn map card with a pulsing pin and a Get directions button (no embedded map, because the security policy allows only this site's own content); questions and a closing band. axe: 0 violations; 3 tests pass.
- 2026-12-18: Gallery page redone (`src/gallery.tsx`, `src/gallery.css`; the old `Gallery` and its CSS were removed). Filter chips (all, highways, hills, forest lanes) with a live photo count, captions that slide up on hover and stay visible on touch screens, and a new viewer: arrows, swipe, Home and End keys, a thumbnail strip, caption and "3 of 7", next photo preloaded. Each photo now has a real description (what it shows) instead of empty alt text. Closing band added. axe: 0 violations. When photos are replaced, edit the `SHOTS` list.
- 2026-12-18: About page redone (`src/about.tsx`, `src/about.css`). New order: story with two overlapping photos and a place badge, "What you can count on" cards, stats, a navy "Where we go from Bokaro" panel (each place opens the booking form with it chosen), common questions, and a closing band. All claims come from text the site already had; no team, years or customer numbers were invented. axe: 0 violations.
- 2026-12-18: Home hero made compact so it fits one screen (checked 1280x720 and 1920x1080): smaller headline, tagline as eyebrow, hours moved into the trust list, and a tighter booking card (route and trip on one row, four car tiles in a row, a one-line fare box, name and pickup side by side). Section height is the window under the header (`.hero2` in `src/hero.css`).
- 2026-12-18: Routes and cars page redone (`src/rides.tsx`, `src/rides.css`). A car picker and one way / round trip switch drive every route card (nearest first, distance bar, drive time, fare) and a fare table of every route by every car with the chosen car highlighted. Cars section reuses `Fleet`; closing band asks about places not on the list. Book links pass `?route=&car=&trip=round`, which the hero reads. Added `driveTime()` in `src/extras.tsx`. axe: 0 violations; no sideways scroll at 320, 390 or 768.
- 2026-12-18: Home sections below the hero redone. New order: photo strip, stats (rate, routes, cars, hours), "Trips we do" cards, "Your trip, mapped", "Pick your car" cards (sample fare to the first route, link opens the form with that car through `?car=`), word band, how it works, common questions, closing band with a WhatsApp button. Code in `src/home.tsx` and `src/home.css`; the questions are shared with About (`FAQ_ITEMS`). Fixed the second word-band row, which was invisible, and the car covering the "Bokaro" label on the map. axe: 0 violations.
- 2026-12-18: Home hero redone (`src/hero.tsx`, `src/hero.css`): live hours pill, two buttons, popular-trip chips that set the route, trust list (only claims the site already makes), and a booking card with car picker cards, a one way / round trip switch and a fare box. axe reports 0 violations. Intro taxi made smooth: slow suspension roll instead of a fast bounce, slower wheel spin, no rotation pops while driving in, GPU-friendly road dashes (moved with transform, not background-position).
- 2026-12-18: loading animation redone to look realistic: SVG taxi with glass, silhouettes, gloss, checker stripe, spinning rims, headlight beam and exhaust; layered dusk skyline, tree line and street lamps with parallax and camera sway; speed lines; the taxi drives off as the curtain lifts.
- 2026-12-18: accessibility and speed pass, plus a welcome animation.
  - Intro: 3D taxi on a moving road with the name and a progress bar (see file map).
  - Accessibility: skip link, `main` target, `dt` before `dd` in stat lists (looked the same with `column-reverse`), live regions for the fare and trip numbers, screen readers get final count-up numbers, "opens in a new tab" hints, form name, scroll padding under the sticky header and phone bar. axe-core (WCAG 2.2 AA plus best practice) reports 0 violations on all five pages.
  - Fixed a bug: two `drive` keyframes clashed, so the car on "Your trip, mapped" never moved (now `car-drive`).
  - Speed: Lenis loads after first paint, hero photo 357 KB to 218 KB and preloaded per page with the font, photo sizes set on gallery images (no jumping), cursor glow loop stops when idle, budget script in CI.
- 2026-12-18: added README.md (what the site is, live link, pages).
- First version of the taxi demo: features above, tests, GitHub Pages deploy.
- Added a Content Security Policy to the built page.
- Redesign: width up to 1550px, photo hero, CC0 stock photos, animated placeholders, scroll reveal,
  parallax-style motion, card tilt, photo strip, progress line, smooth scrolling.

- Section polish: sticky header, how-it-works steps, questions, closing photo band.

- Fixed sideways scrolling on phones before reveal animations ran (`overflow-x: clip` on html and body).

- Removed the scroll progress line at the top of the page.

- Split into four real pages (Home, rides, About, Contact) with a shared header, footer and phone bar.

- Added eye-catching extras on Home (`src/flair.tsx`, `src/extras.tsx`, styles at the end of `src/fx.css`): cursor glow, magnetic buttons, click burst and card spotlight (mouse devices only, off with reduced motion), shine on buttons, a word marquee, count-up numbers worked out from the site's own data (no invented claims), and a "Your trip, mapped" route with a driving car, distance, time and fare (opens the booking form with the route chosen).

- Design polish from the design-taste checklist: balanced headings, no scale-from-zero animations, no repeating stripe gradients, a quicker ease-out on scroll reveals, pressed and invalid-field states, and the counted numbers redone as a left-aligned strip in the text colour (they were accent-coloured and unreadable on pale pages for the yellow and lime themes). The hero road dashes use a plain gradient.
- 2026-12-20: Polish: removed the glow that followed the cursor; titles wrap with single spacing; outline words in the moving band are clean now (no stray lines inside letters).
- 2026-12-20: `PLACE.phone` in `src/site.ts` is now the owner's own number (their decision), so WhatsApp messages
  and the Call buttons reach them while this is a demo. Put the client's number there for a real business.

## Still to do

- Home mobile speed: a trace (4x CPU, slow 4G) shows the page mount is the cost: ~300 ms of React render, then one full relayout of ~1,240 elements (~400 ms) and ~165 ms of style recalc, at about 2 s. Live Lighthouse blocking time swings 300 to 1,500 ms depending on whether that lands before the page counts as interactive. Idea: `content-visibility: auto` on plain below-the-fold sections (FAQ, footer, bands; not the pinned ride scene), or fewer SVG nodes in the trip pictures and ride scene. Re-test with several runs.

- Real business name, phone number, address and prices from the client (`src/site.ts`).
- The owner's own photos in place of the stock ones.
- Uptime monitoring (needs an outside service).
- Re-run an axe scan after any layout change; contrast over photos is only partly checked by tools.

## Copyright header

Every source file starts with the copyright notice from LICENSE (`/*! ... */` in ts, tsx, js, mjs and css; an HTML comment in html). Put the same notice at the top of every new file and never remove it. Keep `LICENSE`, the README section and the package.json author and license fields.
