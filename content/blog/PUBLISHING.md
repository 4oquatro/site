# Publishing on the blog

For people and for automations. A post is one `.md` file in `content/blog/<year>/<month>/` (for example `content/blog/2026/12/`). The folder only organises: the address is always `/blog/<file-name>`. After adding the file, `npm run build` publishes it; if something is wrong, the build stops and says what to fix.

Posts are written in Brazilian Portuguese. This guide is in English because it is repository documentation.

## The repository is public

Every file committed here can be read by anyone on GitHub, published or not. `draft: true` and a future `date` only keep a post off the site: the text is still visible in the repository. A draft that must not be seen yet (an announcement, something about a client, news under embargo) stays out of the repository, or on a branch that exists only on your machine, until the day it is published.

## Format

```md
---
title: Golpe do boleto falso: como conferir antes de pagar
description: One or two sentences, up to about 155 characters (200 stops the build). Shown on Google and in the blog list.
kind: artigo
category: golpes
sectors: contabilidades, clinicas
date: 2026-12-02
featured: false
---

Markdown text. Use `##` for sections. Do not repeat the title in the body.
```

- **File name:** becomes the address. Lower case, no accents, words separated by hyphens, using the term a person would search for (`golpe-do-boleto-falso.md`). Never rename a published post: the old address stops existing. Two posts cannot share a name, even in different folders.
- **`kind`:** `artigo` explains something that stays true. `noticia` reports something that happened.
- **`source`:** required for `noticia`. The `https` address of the original source.
- **`sourceName`:** the name of the outlet (`SBT News`), shown as the link to the source. Without it the page shows the address's host.
- **`category`:** required. The theme, one of `golpes`, `acessos`, `dados`, `continuidade`. Each theme has a page (`/blog/tema/golpes`). To add a theme, add a line in `shared/blog.ts`.
- **`sectors`:** optional. The sectors the post is for, comma separated, using the sector page name (`contabilidades`, `clinicas`). The post then shows on `/para/<sector>`.
- **`date`:** `YYYY-MM-DD`, the real publication date. A future date schedules the post: it enters the site when a build runs on that day or later.
- **`updated`:** optional, `YYYY-MM-DD`. Fill in only when the text really changes (a step that no longer works, new data). It is the date Google reads as last modified.
- **`featured: true`:** shown on the home page. Keep at most three.
- **`draft: true`:** shown in `npm run dev` with a "Rascunho" label, left out of the published site.

## Content rules

1. **The reader owns a small or medium business and is not technical.** An acronym only with its meaning in the same sentence.
2. **One subject per post**, answering a question someone would type into Google.
3. **Nothing invented.** No statistic, case, quote or client that does not exist. Numbers only with a source.
4. **News has a verifiable source** and says what changes for a small business. Do not rewrite another outlet's story: summarise in a few lines and add the guidance.
5. **No fear and no promises.** Nothing like "your company will go under", "100% secure" or guarantees. Do not promise 4o4 response times.
6. **No prices** for the service, and do not say where 4o4 is based.
7. **End with what to do.** Concrete steps. The invitation to the Raio-X or to Kevin is added by the page itself; in the text, at most one link to `/kevin` when it makes sense.
8. **No emoji**, short sentences, one idea per sentence.

## Before publishing text written by AI

A person reads it. Check the facts, the steps (banks and apps change) and that the news source exists and says what the text claims. Unreviewed text in volume is treated by Google as low-quality content and drags down the whole site, not just the post.
