# Hosting

wemiller.com is served from Cloudflare Workers static assets (a Worker with no code, just files),
configured by `wrangler.jsonc`. GitHub Pages still gets the same build while both are live, as the
fallback.

## How a deploy reaches the site

`.github/workflows/deploy-pages.yml` builds the site once and uploads it as the `github-pages`
artifact. Two jobs publish that artifact:

- `deploy` gives it to GitHub Pages.
- `deploy-workers` unpacks it into `site/` and runs `wrangler deploy`. The assets are replaced
  atomically, so there is nothing to purge.

`_headers` sets the headers (long-lived caching for stamped files under `/slides`, `/assets`, `/og`
and `/apps/*/assets`; everything else revalidates). `.assetsignore` keeps hidden and build-only files (but not `.well-known`, which app-link verification needs)
out. Unknown paths get `404.html` with a real 404, and `/apps` redirects to `/apps/`.

## Why not GitHub Pages alone

GitHub Pages limits bursts of requests to its origin (HTTP 429), and the site's "save for offline"
button fetches about 3,500 files, 580 MB. On Cloudflare there is no separate origin to throttle.
Limits to know: 20,000 files per deploy and 25 MiB per file on the free plan (the site has about
5,500 files, largest 13 MB).

## One-time setup

1. The repository secret `CLOUDFLARE_API_TOKEN` needs **Workers Scripts: Edit** on the account that owns
   the Worker (and, while the purge job exists, **Cache Purge** on the zone).
2. `gh variable set CLOUDFLARE_ACCOUNT_ID -R blaineam/blaineam.github.io --body <account id>`.
3. Point wemiller.com at the Worker (Workers & Pages > wemiller > Settings > Domains & Routes >
   Add > Custom domain).

## Rolling back

wemiller.com has been served by the Worker since 2026-12-08. GitHub Pages still gets every build, so
it holds the latest copy. To go back: remove the custom domain from the Worker (Workers & Pages >
wemiller > Settings > Domains & Routes), then restore the apex record GitHub Pages needs (a proxied
CNAME to `blaineam.github.io`, or A records for GitHub Pages' published addresses). The
`CNAME` file in this repo keeps the Pages side set to wemiller.com.

The `purge` job stays: a Cloudflare cache rule on the zone still sits in front of the Worker
(responses show `cf-cache-status: HIT`), so a deploy purges what changed.
