# AXIOMGUARD AI

**Intelligence to Act. Authority to Control.**
Runtime Authority & Permission Intelligence Platform — product website (Introduction page).

## Quick start (local)

```bash
cd website
npm ci
npm run dev        # http://localhost:3000
```

Production build + local preview of the static export:

```bash
npm run build      # -> website/out/
npm run preview    # http://localhost:4173
```

## Deploy

One static build (`website/out/`) deploys unchanged to **Vercel**, **Cloudflare Pages**, or any static host.
Full steps: [`docs/deployment.md`](docs/deployment.md).

- Vercel: import the repo — root `vercel.json` is preconfigured.
- Cloudflare Pages: project root `website/`, build `npm run build`, output `out` (see `website/wrangler.toml`).

## Docs

- [`docs/web-introduction-plan.md`](docs/web-introduction-plan.md) — page plan & design (from the PRD screen pack)
- [`docs/deployment.md`](docs/deployment.md) — Vercel / Cloudflare / local launch guide

Requires Node ≥ 20.
