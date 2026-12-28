# Deploy pilot (free static hosting)

The app is a **static** Vite build (`dist/`). No server, no API keys in the repo.

## GitHub Pages (included in repo)

Copy [`docs/deploy-pages-workflow.yml`](deploy-pages-workflow.yml) to `.github/workflows/deploy-pages.yml`. After you push to `main`:

1. GitHub → **Settings** → **Pages** → Source: **GitHub Actions**.
2. The workflow publishes `https://<user>.github.io/<repo>/`.

Vite `base` is set automatically in CI via `GITHUB_PAGES_BASE`.

## Cloudflare Pages (alternative)

1. Push this repo to GitHub (see below).
2. [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select the repo and branch (`main`).
4. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable (optional):** `NODE_VERSION` = `20`
5. Deploy. Your site will be at `https://<project-name>.pages.dev`.

SPA routing is handled by [`public/_redirects`](../public/_redirects) (`/* → index.html`).

Security headers for Netlify/Cloudflare are in [`public/_headers`](../public/_headers).

## Vercel / Netlify

Same build command and `dist` output. Netlify reads `_redirects` and `_headers` from `public/` automatically.

## GitHub repository

```bash
git init   # if needed
git add .
git commit -m "Pilot static LMS"
gh repo create lms-v1 --public --source=. --remote=origin --push
```

Or use an existing remote if you already created the repo.

## After deploy — smoke test

1. Open `/login` — enter a `@arhitekt.hr` address.
2. **Home**, **Courses**, deep link e.g. `/courses/arh-konstrukcije-i` (refresh the page; should not 404).
3. **Materials → Open** — SharePoint opens; sign in with school Microsoft account if prompted.
4. **Sign out** clears session.

## Updating course catalogs

On your Mac (OneDrive shortcuts synced):

```bash
npm run import:materials
git add src/data/materials/
git commit -m "Refresh materials catalog"
git push
```

Pages redeploys on push.

## Custom domain (optional)

Cloudflare Pages → **Custom domains** → add a subdomain you control. HTTPS is automatic.