# The 2021 portfolio, rebuilt in React (served at /portfolio2021-refresh/)

This folder is a second site inside the main repo: its own `package.json` and Vite build, deployed as its own folder of the main site at
https://anisaanuar.github.io/portfolio2021-refresh/ (see `.github/workflows/deploy.yml`, and `base` in `vite.config.js`).
It uses the main site's pictures, projects and the 2021 originals by their site-root paths (`/images/...`, `/projects/...`,
`/portfolio2021/...`); the dev server hands those files out from `../public`. Its own files are just `public/favicon.svg` and
`public/images/resume-preview.jpg`. Each page gets its own folder in the build (`scripts/route-folders.mjs`) because GitHub Pages
has a single 404 page.

```
cd refresh && npm ci && npm run dev    # http://localhost:5173/portfolio2021-refresh/
```

---

# Anisa Anuar's portfolio

React 18 + Vite 5 single-page site (react-router `BrowserRouter`), styled with Sass (`src/styles/site.scss`). It is her
**2021 portfolio rebuilt in React**: the same look as the 2021 pages (white page, shadowed header with a menu, sage green
accents, the grey-and-green chat windows on the home page, floated captioned photos, a plain project grid), with the sizes,
spacing and colors turned into tokens (CSS variables at the top of `site.scss`) and made fluid so it works from a phone to
a wide desktop. Content from the later "stage" iteration (About Me copy, Work Experience stories and photos, Outside of
Work, Guest Appearances) was brought in. The 2021 originals are kept as static pages in `public/portfolio2021`, and the
projects without a React page yet link to them.

Deployed to GitHub Pages under https://anisaanuar.github.io/portfolio2021-refresh/ by the repo's workflow on every push to
`master` (Pages source is "GitHub Actions"). The root of the site is still the earlier scroll-"stage" site (the code one level
up); the 2021 originals stay at /portfolio2021/. The old static HTML site is tagged `old-site`.

```
npm ci          # install (the lockfile uses the public npm registry; don't let a company npm registry rewrite it)
npm run dev     # local dev server
npm run build   # production build into dist/
```

## How Anisa likes to work

- Small, incremental steps. Do only what is asked; don't add extras. **Stay close to what she describes**: for the rebuild she
  wanted it to "mostly look the same" as 2021, with cleaned-up sizing, spacing and tokens, not a redesign.
- The words are hers: write copy in her voice (warm, plain, a bit playful), and use details from her earlier portfolios
  (`public/portfolio2019`, `2020`, `2021`) when drafting.
- Say what was and wasn't checked. Don't claim something looks right unless it was actually seen.
- Intuit's tooling blocks pushing to github.com from Claude sessions here; she pushes herself.

## Structure

- Routes (`src/App.jsx`): `/` home, `/about`, `/experience` (Intuit, PayJoy, Nokia and Work studies on one page with a
  "Scroll down to" list; the old `/experience/:slug` links redirect to its parts), `/projects`, `/leadership`, `/contact`
  ("Get in touch"), `/history` (past portfolios).
- Layout: `components/SiteHeader.jsx` (the menu: plain links, and a panel on small screens; a paper-airplane icon for Contact is parked), `Layout.jsx` (header, page,
  footer with the round icon links).
- Home: `components/ChatWindows.jsx` holds the 2021 chat-window SVGs as drawn (one wide, one phone); `site.scss` positions
  them in percentages of one box so they scale together; the bubbles fade in with CSS delays.
- Data: `data/resume.js` (jobs, Outside of Work, Guest Appearances), `data/projects.js`, `data/history.js`,
  `data/workstudies.js` (carried over from the 2021 Work Studies page). Text uses `**bold**`, `_italic_`/`*italic*`, and
  `[words](key)` for links (see `lib/rich.jsx`).
- Fonts: Proxima Nova from her Typekit kit (as in 2021), with Zalando Sans as the fallback.
- Wordmark (`components/AnisaMark.jsx`) is dark grey. The favicon is `public/favicon.svg` (her A on a sage circle).

## Open items

- The wordmark's one-time sweep animation is parked: `AnisaMark` still supports a `sheen` prop and the styles are in
  `src/styles/_wordmark-sweep.scss` (not imported). She is working out the look.
- The Intuit (current role) page mixes intro paragraphs and a list; the other jobs are stories.
- Projects without a star have only a preview; the starred ones open the archived 2021 write-ups. Porting those pages to
  React is not done.
- The built site is about 1.5 GB (mostly the 2019-2021 archives), over GitHub Pages' 1 GB guideline. If a deploy fails on
  size, trim archive videos/PDFs from the published copy.
