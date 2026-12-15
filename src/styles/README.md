# Design system

`tokens.css` defines the shared palette, spacing, typography and motion tokens.
The green accent is `#68c368` (`--green`, hover `--accent-hover`); official brand
files and the brand colors in the visual identity gallery remain unchanged.

- Use `--ink` for the canvas, `--ink-soft` for cards, and `--panel` for elevation.
- Use `--paper` for primary text and `--muted` for supporting text.
- Use `--green` for actions and keyboard focus, with dark text on filled actions.
- Use the display family for headings, the body family for prose, and mono for
  short labels and numbering.
- Use the spacing scale and responsive `--section-space` for layout rhythm.
- Keep decorative backgrounds low contrast (no grid patterns) and official logos unmodified.

Home composition lives in `features/home/home.css`, scoped under `.home`.
Shared controls and secondary pages retain their styles in `index.css`.
`components/SiteUI.jsx` contains the shared arrow and event list. Event cards
remain non-interactive because individual event destinations are not provided.

Keyboard focus stays visible; reduced motion disables transitions and animation.
Method and FAQ share `components/Accordion.jsx`, retaining native details/summary.
Height transitions measure content, support reversal and respect reduced motion.
`components.css` provides shared accordion and secondary-page styling.
The mobile menu supports Escape and restores
focus to its toggle. Validate layout in a browser from 320px through wide desktop
before publishing, including the four secondary routes.

Route titles, descriptions, the official domain and sharing image are configured
in `data/page-meta.js`. The build writes metadata directly into each route's HTML
for social crawlers, including noindex on the 404 page. Review `siteUrl` when
deploying to a different domain or fork.

The featured event's `nextEvent.date` in `content/site.mdx` uses YYYY-MM-DD.
It is displayed as upcoming through the end of that day in America/Sao_Paulo;
afterward it appears in the history. Existing undated talks stay in the history.
Do not invent dates, member roles or write-up destinations to fill empty fields.

## Seasonal Christmas layer

`christmas.css` (loaded last, after `offensive.css`) is a festive layer scoped
under `html.is-christmas`. It keeps the dark hacker base and adds, during the
holiday season: ambient **snow** falling on the home page (`components/Snowfall.jsx`,
a pointer-events-none canvas that does not mount under reduced motion), a holiday
accent recolour (red primary buttons and selection, gold eyebrows, headings and
footer sign-off), a warmed red/green hero glow on the home page, a gold frost
line under the header, and a Santa hat perched on the wolf wordmark. Event pages
(Pink Hat, WPOS) keep their own palettes — the recolour only touches shared
`.primary` controls and the home page.

The hat is a small inline SVG that always sits in the header markup (next to
`.brand-mark`) but is hidden outside the season; `html.is-christmas .brand-hat`
reveals it and the `--hat-w / --hat-x / --hat-y / --hat-rot` variables position
it over the head (both the default and WPOS marks share the same viewBox). The
same hat also sits over the large hero logo on the home page (`.hero-hat` inside
`.hero-logo`), with its own set of those variables in percentages of the square
logo box.

`App.jsx` toggles the `is-christmas` class and mounts `<Snowfall />` on the home
route when `isChristmasSeason()` (`lib/season.js`) is true — December 1 through January 6
(Dia de Reis), evaluated in `America/Sao_Paulo`, with no hard-coded year, so it
returns every holiday season. Everything is applied client-side (progressive
enhancement); the static build HTML carries no festive markup until the app
runs. To retire the theme, remove the `christmas.css` import in `main.jsx`, the
`<Snowfall />` render in `App.jsx`, and this file.

## Seasonal Halloween layer

`halloween.css` mirrors the Christmas layer under `html.is-halloween`, which
`App.jsx` adds whenever `isHalloweenSeason()` is true — all of October, in
`America/Sao_Paulo`, no hard-coded year. It adds: ambient **bats** drifting and
flapping on the home page (`components/BatSwarm.jsx`, a pointer-events-none canvas
that does not mount under reduced motion), static **spider webs** in the page
corners on every route (`components/Cobwebs.jsx` — the top pair sits above the
sticky header, the bottom pair over the content), a pumpkin-orange accent recolour
(orange primary buttons, selection, eyebrows, headings and footer sign-off), an
orange/purple haunted glow on the hero, an orange header rule, and a **witch hat**
on the wolf mark and the hero logo. The hats (`.brand-witch`, `.hero-witch`) share
the inline-SVG + `--hat-*` variable pattern of the Christmas hats, drawn by
`components/SeasonalHats.jsx` (`SantaHat`, `WitchHat`). As with Christmas, only
shared `.primary` controls and the home page are recoloured, so event pages keep
their palettes. Retire it the same way: drop the import, the `<BatSwarm />` render
and this file.

## Offensive-security layer

`offensive.css` (loaded last) holds the terminal idiom: typed prompt, the
`unbreakable.conf` card, the tag ticker, the method pipeline, comment-style
headings, desaturated team portraits (color returns on hover/focus and on touch
devices), the terminal 404 and the command palette. All motion sits inside
`prefers-reduced-motion: no-preference`; the ticker and typing degrade to static.

Everything shown comes from `content/site.mdx` (`home.terminal`, `home.ticker`,
`home.method.pipeline`). Do not add fake command output, scores or stats.

The command palette opens with Ctrl/Cmd+K or `/`; its catalogue is built by
`lib/commands.js` from the same navigation and social links as the header.
The Konami code and the `sudo su` palette command trigger a short Matrix rain.

`scripts/generate-static-routes.mjs` also writes a strict Content-Security-Policy
meta tag (build only; the dev server needs inline scripts)

## CTF Pink Hat page and redirects

`/eventos/ctf-pink-hat` (`features/pink-hat/`) has its own palette, scoped to
`.pinkhat` with `--ph-*` tokens measured from the event art: black, hot pink
`#e92974`, soft pink `#ff8fbe` for small text, dark magenta `#761639` for rules
and chevrons. The team's `pinkhat.css` uses `#ff0a78`; the event art measures darker,
so swap `--ph-pink` if you want the two sites to match exactly.

Content lives in `content/site.mdx` under `pinkHat`. The date and place come
from the poster; do not add schedule, prizes or a registration link until the
organizers publish them. The poster itself sits in `public/eventos/` and is
also the page's `og:image`.

Short aliases live in `redirects` in `data/page-meta.js` (`/pinkhat` today).
The build writes a static `meta refresh` page for each one (no JavaScript, so it
passes the CSP), and the app redirects client-side in dev. Aliases are kept out
of the sitemap.

### Pink Hat gallery, podium and photos

`PhotoCarousel.jsx` is a native scroll-snap carousel (swipe, arrow keys, buttons,
pixel dots). Photos show whole over a blurred copy of themselves, so portrait
and landscape mix freely. Rotation is automatic, pauses on hover/focus and after
any manual navigation, has a Pausar/Retomar button, and is off under reduced
motion. Its styles, the podium, the pink ticker and the hero extras live in
`features/pink-hat/gallery.css`.

Photos are optimized WebP (max 1600 px, quality 80, no metadata) in
`src/assets/eventos/pink_hat_ctf/`, listed with captions and alt text in
`pinkHat.gallery` in `content/site.mdx`. To add one, convert it the same way
(the untouched originals sit beside them as `.jpg`, unused by the build), give
it a descriptive name and add an entry. Alt text describes the scene and never
names people.

The photo of the on-screen TOP 10 ranking is deliberately not published: it
shows participants' usernames and scores. Add it only with their consent.
The podium names no winners for the same reason.

## Talk pages

`/eventos/ligolo-ng` and `/eventos/tunelamento-dns` share one template,
`features/talks/TalkPage.jsx`, driven by `talks` in `content/site.mdx`. Each
section renders only when its key exists (`chain`, `pivot`, `threat`,
`signals`, `research`, `quote`), so a new talk picks the ones it
needs. The accent comes from the talk's opening slide: `.talk.is-<theme>` in
`features/talks/talks.css` sets `--talk-accent`, `--talk-glow` and `--talk-bar`.

Facts come from the slides and from the posts by the group and the speakers.
Blocks marked "Contexto" explain the topic in general terms and say so; do not
attribute details to a speaker that the sources do not state. Covers live in
`public/eventos/` because they double as the `og:image`.
