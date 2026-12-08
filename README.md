# Ourly landing page

The marketing page for Ourly, built to match the app (`our-next-chapter`): same
stack, same colour tokens, same fonts, same logo files.

React 19 + TypeScript + Vite, plain CSS, `lucide-react` for icons. No CSS
framework and no animation library: the motion is native CSS.

## Run it

```sh
npm install
npm run dev       # http://localhost:5173 (no /api: the form shows its error state)
npm run build     # type-check, offer check, build, prerender to dist/
npm run lint
npm test          # the waitlist API, with the database mocked
```

`npm run build` prerenders the page (`src/entry-server.tsx`, `scripts/prerender.mjs`),
so the full content is in the HTML; the browser then hydrates it. Anything that
depends on the clock renders a fixed reference time first (`helpers/time.ts`),
so server and browser HTML match. `scripts/check-offer.mjs` fails the build if
an old price or an inconsistent offer appears anywhere.

## Before going public

1. **Database:** run `db/waitlist.sql` once against your Neon database and set
   `DATABASE_URL` in Vercel → Settings → Environment Variables. Without it the
   form shows an error (503), never a false "You're on the list".
2. **Legal pages:** resolve every highlighted `[...]` note (`<Todo>`) in
   `src/legal/` (retention periods, the app's cookie inventory, which service
   sends invitations, what "lifetime" means). They are visible on the live pages.
3. **Analytics:** turn on Web Analytics in the Vercel project. Funnel events
   (`helpers/analytics.ts`) need a plan with custom events; page views work on any plan.
4. **Password gate:** delete `middleware.ts` when the page should be public.
5. **Domains:** add both `ourlyapp.com` and `www.ourlyapp.com` to the project;
   `vercel.json` redirects www to the apex.
6. **Founder:** set `FOUNDER_NAME` / `FOUNDER_PHOTO` in `components/Founder.tsx`.
7. **Partita IVA:** if you open one, set `operator.vatNumber` in
   `helpers/links.ts`; the footer then shows it, as Italian law requires.

## The offer

`src/helpers/offer.ts` is the single source: 100 founding couples, first month
free, then €30 once for lifetime access (both partners, every feature);
afterwards €5/month or €39/year per couple. Joining the waitlist reserves
nothing: invitations follow sign-up order (the table's `id`), and the offer goes
to the first 100 couples who accept and start their space.

## Where things are

```
api/waitlist.ts           POST /api/waitlist (Vercel function, Neon)
db/waitlist.sql           the waitlist table
src/
  routes.tsx              every page: path, output file, title, description
  main.tsx                picks the page for the URL and hydrates it
  entry-server.tsx        build-time render for the prerender
  App.tsx                 the landing page: boarding-pass hero, departures
                          board, check-ins postcard, steps, founding offer,
                          founder, FAQ, closing form
  legal/                  Privacy Policy, Cookie Policy, Terms, Contact
  helpers/
    offer.ts              prices and offer copy (single source)
    features.ts           the departures board's features and example rows
    faq.ts                FAQ answers, checked against the app
    links.ts              section links, legal links, operator, emails
    waitlist.ts, analytics.ts, email.ts, sample.ts, time.ts
  components/
    WaitlistForm.tsx      email form: loading, error, success, share with partner
    BoardingPass.tsx      the hero's boarding pass with a live countdown
    Departures.tsx        "What's inside": feature tabs styled as a departures board
    Footer.tsx            shared footer (landing and legal pages)
    LegalLayout.tsx       shell for the legal pages
    Hero, Checkins, HowItWorks, Pricing, Founder, Faq, FinalCta, Nav,
    JoinLink, StickyCta
```

Each route becomes its own HTML file (`dist/privacy.html` and so on), served at
`/privacy` by `cleanUrls` in `vercel.json`. Unknown paths get a real 404.

## Content plan (not built yet)

Add articles only when each one is genuinely useful; no empty or thin pages.
Suggested structure: `/guides/<slug>` pages, each linking back to the matching
section of the home page and to the waitlist, and the home page linking to
them from a small "Guides" row above the FAQ once three or more exist.

- Planning: how to plan your next long-distance reunion (→ countdowns, goals);
  how to close the distance in a relationship (→ shared goals); how to create a
  shared future plan as a couple.
- Money: how to save money as a long-distance couple (→ Finances).
- Time: organizing a shared calendar across time zones (→ Calendar); virtual
  date ideas for long-distance couples.
- Connection: weekly check-in questions for long-distance couples (→ check-ins);
  how to stay connected; long-distance relationship goals to set together.
- Comparison: best apps for long-distance couples (honest, includes others).

Each needs its own title, description, canonical URL and a sitemap entry, and
the prerender script would need to render one HTML file per route.

## Theming

`index.css` defines the app's tokens twice: `:root, .theme-light` and
`.theme-dark`. Any subtree picks a theme with the class, which is how the dark
hero, the light sheet, the dark Our Space panel (with light cards inside it) and
the "Light and dark" card's switch all work.

## Motion

- **On load:** the headline words, sub-line and buttons (`.word`, `.fade-up`).
- **Ambient:** drifting glows (`.orb`), floating chips (`.bob`), the marquee,
  the sheen on the adventure card.
- **On scroll:** `.reveal` (rise in), `.tilt` (the app preview flattens) and
  `.grow` (bars fill) use CSS scroll-driven animations
  (`animation-timeline: view()`). They sit in an `@supports` block, so a browser
  without support shows the page as-is, without the scroll effects.
- **Hover lift vs. reveal:** each bento cell is a `.reveal` wrapper around a
  `.card`. They are two elements on purpose: an animation on `transform` would
  override the card's hover transform.
- **Reduce motion:** `prefers-reduced-motion` turns off every animation and
  transition (`index.css`), and the check-in card stops auto-playing.
- **Screenshots:** full-page screenshots show blank sections because `.reveal`
  hides anything outside the viewport; inject
  `.reveal,.tilt,.grow{animation:none!important}` when capturing.

## Moving it into the app repo

The page has no dependency the app doesn't already have. Copy `src/components`
and `src/helpers` into a `landing/` area, keep `App.css` as that page's
stylesheet, and reuse the app's own `index.css` tokens: this page adds only
`--rose-soft`, `--heart-*`, `--radius-xl`, `--ease-spring`, `--card-shadow` and
the `.theme-light` / `.theme-dark` class scoping.
