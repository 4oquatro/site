# 4o4 site

Marketing site and blog of 4o4, in the same visual language as Kevin: flat stage, square corners, 1px rules, wide Archivo, pixels on the brand grid and a single red. The previous landing page lives in `../site`, untouched.

The site and Kevin are separate systems. They share no backend; the site only links to Kevin.

```bash
npm install
npm run dev      # http://127.0.0.1:3000
npm run build    # type check, then every page as static HTML in dist/
```

Site copy and public addresses are in Brazilian Portuguese. Code, comments and documentation are in English.

## How it is built

- Nuxt 4 in static mode (`nuxt generate`), Vue 3, TypeScript and Tailwind v4. The build writes every page as HTML; there is no site server in production. Tokens in `app/design/tokens.css` are the same as Kevin's.
- Each file in `app/pages/` is an address. `app/pages/index.vue` stacks the sections from `app/sections/` in the order they appear.
- `build/` runs only at build time (reading posts, sitemap, feed, llms.txt). `shared/blog.ts` is what the build and the pages both know about a post.
- The page alternates three stages: red (`data-theme="red"`), black and paper (`data-theme="light"`).
- `BigPixels.vue` puts giant pixel objects behind the content, drifting slightly on scroll.
- `app/kevin/` is the miniature of Kevin: the same field, the live logo and fixed example answers (`demo.ts`). Nothing leaves the page.
- Fonts are served by the site itself (`app/assets/fonts`), with no third-party request.
- `cms/` holds the Docker Compose for the content panel (Directus). Not connected yet.

## Settings

Addresses live in `app/site.ts`; values that change per environment come from `.env`:

- `VITE_BOOKING_URL`: Cal.com link. Shows the calendar on `/conversa`.
- `VITE_KEVIN_URL`: public address of Kevin. Without it, "Abrir o Kevin" is hidden.
- `VITE_WHATSAPP`: number with country and area code, digits only. Without it, the WhatsApp button is hidden.
- `VITE_GA_ID`: Google Analytics ID (`G-...`). Turns on Google Analytics and its consent notice.
- `email`, `legalName`, `cnpj`, `umami`: edited in `app/site.ts`.

Visits are counted twice over (`app/analytics.ts`). Umami, on the 4o4's own server, counts every visit to `4o4.com.br` without cookies and asks nothing; on any other address (a preview, `npm run dev`) its script sends nothing. Google Analytics counts only the visitors who accept the notice. Both get the same events.

`.env.development.local` is read only by `npm run dev`, for values that should exist only on this machine.

## Deploy

The repository is public (`4oquatro/site`). Nothing secret is committed; `.env` is ignored and `.env.example` lists the build variables.

- **Image:** `Dockerfile` builds the static files with Node and serves them with nginx as a non-root user on port 8080 (`deploy/nginx.conf`: real 404, `/certificado/<code>` falls back to the app shell, long cache only for `/_nuxt`, `/healthz`). HTTPS and the `www` redirect belong to the proxy on the server.
- **CI** (`.github/workflows/ci.yml`): every pull request runs `npm ci` and `npm run build`. Required to merge into `main`.
- **Deploy** (`.github/workflows/deploy.yml`): on every push to `main`, and daily at 06:00 São Paulo when a post came due, builds the arm64 image, pushes it to `ghcr.io/4oquatro/site`, attests its provenance and writes the image digest into `deploy/compose.yml` on the `production` branch (`deploy/promote.sh`). Doco-CD on the server watches that branch and pulls. CI never reaches the server.
- **`production` branch:** holds only what is in `deploy/production`. To change the compose file, change it there on `main`.
- **Rollback** (`.github/workflows/rollback.yml`): run by hand with the digest of an earlier image. The next deploy moves production forward again.
- **Settings the workflows need:** repository variables `VITE_BOOKING_URL`, `VITE_GA_ID`, `VITE_KEVIN_URL`, `VITE_WHATSAPP`; secret `PRODUCTION_DEPLOY_KEY`, the private half of a deploy key with write access that the `production` ruleset lets through.
- **Commits:** English, Conventional Commits, one line.

## Blog

- A post is a Markdown file in `content/blog/<year>/<month>/`. The file name is the address (`golpe-do-boleto-falso.md` → `/blog/golpe-do-boleto-falso`). Rules are in `content/blog/PUBLISHING.md`.
- Header between `---` lines: `title`, `description`, `date` and `category` are required; `sectors`, `updated`, `featured` and `draft` are optional. If something is wrong the build stops and says what to fix.
- `/blog` lists everything, 12 per page (`/blog/pagina/2`). Each theme and the news have their own page (`/blog/tema/golpes`, `/blog/tema/noticias`).
- Lists load only post headers; the text of each post is a separate file loaded by its page.
- Drafts (`draft: true`) and future-dated posts stay out of production builds, file name included. A scheduled post needs a build on its day (a daily CI build covers it).

## SEO and indexing

- Title, description, canonical address, Open Graph and structured data are set per page with `usePage` (`app/seo.ts`).
- The build starts at the home page and follows links: a page exists once something links to it.
- `sitemap.xml`, `feed.xml` and `llms.txt` are written from the pages the build actually produced (`build/indexing.ts`). `noindex` pages are left out. `lastmod` appears only on posts, from `updated`/`date`.
- `public/robots.txt` allows everything and points to the sitemap.
- The public address is `SITE_URL` in `shared/blog.ts` (today `https://4o4.com.br`).
- After publishing: verify the domain in Google Search Console with a DNS TXT record and submit the sitemap; the same in Bing Webmaster Tools.

## Sector pages

One page per file in `app/sectors` (`contabilidades.ts` becomes `/para/contabilidades`). The file carries everything that names the sector: opening, pains, what is at stake, common scams, the questions for the Kevin miniature and doubts. Blog posts appear when the post names the sector in `sectors`. The page enters the footer and the sitemap by itself.

- Each page needs its own text. Swapping only the sector name makes search engines treat it as a duplicate.
- `stopCost` turns on the "cost of a stopped day" sum. On test, only on clínicas.
- `cases` stays empty until there is a real case, told with consent. Never invent one.

## Certificates

`/certificado` is the public page where anyone checks a certificate by its code; the home page links to it. No certificate has been issued yet. The published site carries two examples (a valid and a revoked one) so anyone can see how the check works; every other code answers "not found". Development has one example per type and state. Example data lives in `app/certificates/index.ts`, is tagged as such on the page, and those pages are `noindex`. The real version will ask a certificate service when the page opens.

The badges are image files in `public/selos` (one SVG and one PNG per type). The site only shows them; they are drawn and exported by `../selos/export.ts`, outside this project.

## Metrics

Nothing is counted before the visitor clicks "Aceitar". Events: `page_view`, `dominio_enviado`, `ir_para_conversa`, `ir_para_contato`, `contato_email`, `contato_whatsapp`, `agendar_conversa`, `conversa_marcada`, `agenda_demorou`, `abrir_kevin`, `ver_pagina_kevin`. An e-mail opened from a sector page carries the sector in its subject.

## Home under test

The home (`app/pages/index.vue`) has two versions that differ in the opening and in the contact block. Both are in the published HTML; a small script in the page head (`nuxt.config.ts`) draws one per visitor, keeps it in `localStorage` (`4o4:home`) and sets `data-home` on `<html>`, and CSS hides the other (`app/design/main.css`). `?home=1` or `?home=2` forces a version.

Every event, in Umami and in Google Analytics, carries `home_version`. To compare the versions in GA4, register it once as an event-scoped custom dimension (Admin, Custom definitions).

`utm_*` labels in the address are kept for the visit and handed to the Cal.com calendar, so a booking records its campaign. The version of the home goes with them as `utm_term` (`home-1` or `home-2`), in the calendar on the page and in the link that opens it in a new tab, so Cal.com shows the version on each booking.

The clients section (`ClientsSection.vue`) holds example logos and an example testimonial, so it only shows in development until there are real ones, each with the client's written permission.

## Share image

The card a pasted link shows is a 1200×630 PNG in `public`: `og.png` for the site, and one of its own for Kevin (`og-kevin.png`), the Raio-X (`og-raio-x.png`) and each sector (`og-<sector>.png`). A page names its card in `usePage({ card })`; a sector, in its file. The images are exported by the brand side, not drawn in this repository.
