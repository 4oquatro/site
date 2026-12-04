# Content panel (not connected to the site yet)

Directus + Postgres, to publish on the blog without touching the repository. Today the site reads posts from `content/blog`; this is ready for when the server exists. It belongs to the site only: Kevin uses none of it.

```bash
cp .env.example .env   # fill it in
docker compose up -d
```

Opens at `http://127.0.0.1:8055` on the server. To reach it from another device: `tailscale serve --bg 8055`.

## How it will work

1. A post is written in the panel and published there.
2. A Directus flow ("Event Hook" trigger, "Webhook / Request URL" operation) notifies CI, with a secret.
3. CI runs `npm run build` and deploys the files. The site stays static.

## What is missing to connect it

- Create the `posts` collection with the same fields as the header in `content/blog/PUBLISHING.md`.
- Replace the file reading in `build/posts.ts` with reading from the panel (pages do not change).
- Create the flow that notifies CI, and a daily build for scheduled posts.
- Backups: the `database` volume (`pg_dump`) and the `uploads` volume.

## Licence

Directus 12 runs free without a key on the Core tier (3 people in the panel, 25 collections, 5 flows), enough for a blog. Companies under US$5M revenue and under 50 people can request an uncapped key at directus.com/oig. Check the terms at directus.com/license before deploying.

This compose file has not been run yet. Confirm the image version against the Directus release notes first.
