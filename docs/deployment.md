# Deployment

The site is static. Wrangler uploads `dist/` to the `underpressured-app` Worker on Cloudflare. The Worker serves `https://underpressured.app`. `wrangler.jsonc` holds the config.

## How a deploy happens

| Event | Validate | Deploy |
| --- | --- | --- |
| Pull request | Yes | No |
| Push to `main` | Yes | Yes |
| Manual run | Yes | No |

The workflow is `.github/workflows/ci.yml`. The deploy job uploads the same `dist/` that passed validation.

## One-time setup

1. In Cloudflare, add the `underpressured.app` zone. Wait for the status **Active**.
2. Remove any apex CNAME record. It conflicts with the Worker custom domain.
3. Create an API token from the **Edit Cloudflare Workers** template. Scope it to this account and zone.
4. In GitHub, create the environment `production`. Add two secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.

Wrangler creates the Worker, DNS record, and certificate on the first deploy. The `workers.dev` route is off. To serve `www`, add a second route in `wrangler.jsonc`.

## Deploy from your machine

This skips CI. It uploads your local files, including uncommitted changes.

```bash
bun run cf:login
bun run deploy
```

## Roll back

Revert the change on `main` and push. CI deploys the revert.

## Failures

- Authentication fails: check the token scope and expiry, and the secrets in `production`.
- Custom domain fails: check that the zone is active in the same account, and that no apex CNAME exists.
- Build fails to fetch the font: Astro downloads it from Fontsource at build time. Allow outbound HTTPS.
