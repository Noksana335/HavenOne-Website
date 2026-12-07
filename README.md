# Haven One — Website

The Haven One storefront site: Home, About, Products, FAQ, Contact, Returns, Privacy and Terms.
It is a static website (no server, no database). GitHub builds it and hosts it for free on **GitHub Pages**.

---

## Going live (one-time setup)

1. **Replace everything in your GitHub repo with the files in this folder.**
   The old Replit files (`.replit`, `replit.md`, `artifacts/`, `lib/`, `scripts/`, `attached_assets/`, `pnpm-*` files) must be deleted. They are no longer used.
2. In the repo on GitHub go to **Settings → Pages**.
   Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to the `main` branch (or open the **Actions** tab and run **Deploy to GitHub Pages**).
4. After about 1–2 minutes the site is live at
   `https://<your-github-username>.github.io/<repo-name>/`
   The link also appears in **Settings → Pages** and in the Actions run.

From then on, **every push to `main` updates the live site automatically.**

### Using your own domain (optional, e.g. havenone.co.za)

1. Create a file `public/CNAME` containing just your domain, e.g. `havenone.co.za`.
2. At your domain registrar, add the DNS records GitHub lists under **Settings → Pages → Custom domain**
   (4 `A` records to GitHub's IPs, or a `CNAME` for `www` pointing to `<username>.github.io`).
3. Enter the domain in **Settings → Pages → Custom domain** and tick **Enforce HTTPS**.

The build detects `public/CNAME` and serves the site from `/` automatically.

---

## Editing the site

| What you want to change | File |
|---|---|
| Takealot link, email, phone, address, warranty periods | `src/config/site.ts` |
| Products (names, blurbs, in stock / coming soon) | `src/data/products.ts` |
| Product photos | `src/assets/products/` (keep the same file names, or update `products.ts`) |
| Page text | `src/pages/*.tsx` |
| Colours and fonts | `src/index.css` (`--ink`, `--parchment`, `--ember`, …) |
| Browser-tab title, Google description | `index.html` |

You can edit any of these directly on github.com (pencil icon → **Commit changes**). The site redeploys on its own.

### Before launch, fill in

- `src/config/site.ts` → `takealotUrl`, `address`, `warrantyPeriod`, `electricalWarrantyPeriod`
- Remove the visible "PLACEHOLDER" notes once the wording is confirmed:
  - `src/pages/About.tsx` — "PLACEHOLDER COPY" banner
  - `src/pages/Returns.tsx` — "PLACEHOLDER POLICY" banner
  - `src/pages/FAQ.tsx` — the `note: 'PLACEHOLDER — …'` lines

### Adding a new page

1. Create `src/pages/NewPage.tsx`.
2. Add a `<Route path="/new-page" component={NewPage} />` in `src/App.tsx`.
3. Add `'new-page'` to the `ROUTES` list in `vite.config.ts` (so the direct link works on GitHub Pages).

---

## Running it on your computer (optional)

Requires [Node.js](https://nodejs.org) 20.19 or newer.

```bash
npm install
npm run dev       # live preview at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## How it is built

- React 19 + TypeScript, bundled by Vite, styled with Tailwind CSS 4, routing by `wouter`.
- `npm run build` writes plain HTML/CSS/JS/images to `dist/`, including a copy of the page for each route
  (`about/index.html`, `products/index.html`, …) plus `404.html`, so links work on any static host.
- `.github/workflows/deploy.yml` builds on every push to `main` and publishes `dist/` to GitHub Pages.
- `docs/original-build-brief.md` is the original design brief, kept for reference (not part of the site).
