# Deployment — Vercel · Cloudflare Pages · Local

The site is a **Next.js static export** (`output: "export"` in `website/next.config.ts`).
One build produces `website/out/` — deploy that folder anywhere static. No server runtime needed.

Prereqs everywhere: **Node ≥ 20** (`website/.nvmrc` = 20, `engines` in `website/package.json`).

## Local launch

```bash
cd website
npm ci            # first time only (or: npm install)

npm run dev       # dev server  -> http://localhost:3000  (hot reload)
npm run build     # production static export -> website/out/
npm run preview   # serve the export locally -> http://localhost:4173
npm run smoke     # assert sections/assets/no dead links in out/index.html
npm run typecheck # tsc --noEmit
```

## Vercel

**Recommended — Root Directory path (Vercel's own install/build):**
1. Settings → General → **Root Directory:** `website`
2. Framework Preset: **Next.js** (auto-detected)
3. Install / Build / Output overrides: **off** (Vercel defaults: `npm install`, `next build`, static export output)
4. Node.js Version: **22.x**
5. Redeploy **without** build cache

**Alternative — zero-config from repo root (no custom commands):** the root `package.json`
delegates to `website/` (`postinstall` installs website deps, `build` builds them), and root
`vercel.json` only sets `outputDirectory: website/out` + security headers. Verified from a
clean slate: root `npm install && npm run build` → `website/out/index.html` → smoke ✅.
Also enables local launch from the root: `npm run dev` / `npm run preview`.

> ⚠️ Custom install commands kept failing on Vercel's builder with an npm usage dump
> (`Run "npm help ci" for more info`) — `--prefix ci`, `cd … && npm ci`, and `cd … && npm install`
> all exited 1, while identical commands succeed locally (lockfile verified valid and
> npm-11-compatible). That's why both paths above avoid custom commands entirely.
> If it still fails, read the **first** lines of the npm error (above `--allow-remote`) — the
> usage tail is identical for every failure mode; the head names the actual cause.
- security headers + immutable cache for `/_next/static/*`

Steps: [vercel.com/new](https://vercel.com/new) → import this repo → **Deploy** (no settings to change).
Alternative: set project Root Directory to `website/` in the dashboard and delete the root `vercel.json` commands — either path works, not both.

## Cloudflare Pages

Root `wrangler.toml` (repo root) and `website/wrangler.toml` are both included — use whichever matches your project root. `website/public/_headers` ships with the build either way.

**Git integration — Pages:** Create project → connect repo → set:
- Project root directory: `website`
- Build command: `npm run build`
- Build output directory: `out`
- Node version is read from `website/.nvmrc` (20)

**Git integration — Workers Builds:** project settings:
- Root directory: *(repo root — leave blank)*
- Build command: `npm --prefix website ci && npm --prefix website run build`
- Deploy command: `npx wrangler deploy`

  Foolproof single-command variant (builds inside the deploy step, ignores the Build command):
  `npm --prefix website ci && npm --prefix website run build && npx wrangler deploy`

> ⚠️ `assets.directory … does not exist (/opt/buildhome/repo/website/out)` = the deploy step ran
> before anything was built — `out/` is gitignored, so a fresh checkout never contains it.
> Set the Build command above (or use the foolproof single deploy command). Verified by
> simulating a fresh clone: delete `website/out`, rebuild from repo root, `wrangler deploy --dry-run` reads all 36 files.

**Direct upload from repo root (no git):**

```bash
npm --prefix website run build
npx wrangler pages deploy website/out --project-name axiomguard-ai
# …or, equivalently (root wrangler.toml is a static-assets config):
npx wrangler deploy
```

> ⚠️ `Missing entry-point to Worker script or to assets directory` = plain `wrangler deploy`
> ran against a Pages-only config. The included `wrangler.toml` files now carry an `[assets]`
> directory (`website/out` at repo root, `out` under `website/`), so both commands above work.
> Build first — `out/` is gitignored and absent on a fresh clone.

> ⚠️ `Could not detect a directory containing static files` = Cloudflare was pointed at a folder
> with no `index.html` in it (repo root, `website/`, or an unbuilt clone — `out/` is gitignored).
> Fix: build first, then point the output directory at **`out`** (root=`website/`) or
> **`website/out`** (root=repo root). Never the source folders.

`_headers` (security headers + long cache for `/_next/static/*`) is copied into `out/` at build time and applied by Pages automatically. It is ignored by Vercel/local `serve` — each target uses its own headers config (`vercel.json` for Vercel).

## Notes

- **Trailing slashes:** `trailingSlash: true` — routes export as `path/index.html`; all three hosts serve them correctly.
- **Images:** `images.unoptimized: true` — no image optimization server needed.
- **Favicon:** `app/icon.svg` (linked) + `public/favicon.ico` (fallback probe).
- **Not included:** actual deployments (needs your Vercel/Cloudflare accounts), custom domains, analytics.
