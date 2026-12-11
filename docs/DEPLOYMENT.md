# Deployment guide

> Do not point a public domain at the site, enable indexing or activate checkout without the owner's approval and the legal review.

## Option A — Vercel (simplest for Next.js)

Note: Vercel's free **Hobby** plan is for non-commercial use. A private preview to show the founder is fine; for the live shop use a paid plan or Option B.

1. Push the project to a (private) GitHub repository.
2. vercel.com → **Add New… → Project** → import the repository → Framework "Next.js" is detected → **Deploy**.
3. Settings → Environment Variables: add values from `.env.example` (at minimum `NEXT_PUBLIC_SITE_URL=https://<your-project>.vercel.app`). Keep `NEXT_PUBLIC_ALLOW_INDEXING=false` until launch.
4. Redeploy. Every push to `main` deploys automatically; pull requests get preview URLs.
5. Domain: Settings → Domains → add `komorebi-papercraft.de` (example) and follow the DNS instructions.

CLI alternative:

```bash
npm i -g vercel
vercel            # first time: links the project
vercel --prod
```

## Option B — Netlify (free tier allows commercial sites)

1. app.netlify.com → **Add new site → Import an existing project** → GitHub repo.
2. Build command `npm run build`, publish directory `.next` (Netlify's Next.js runtime is applied automatically).
3. Add environment variables, deploy.

## Option C — Any Node host / VPS

```bash
npm ci
npm run build
NODE_ENV=production PORT=3000 npm start
```

Run behind a reverse proxy (Caddy/nginx) with HTTPS. Use a process manager (systemd or pm2).

## Environment variables

See `.env.example`. Secrets (`SHOPIFY_STOREFRONT_ACCESS_TOKEN`, `RESEND_API_KEY`, `NEWSLETTER_API_KEY`) go **only** into the hosting provider's settings, never into Git.

## Turning features on

| Feature | Steps |
|---|---|
| Form e-mails | Create Resend account → verify sending domain → `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` |
| Shopify checkout | Shopify store → create products/variants → Headless/Storefront API token → put each variant's GID into `shopifyVariantId` → `SHOPIFY_STORE_DOMAIN`, `SHOPIFY_STOREFRONT_ACCESS_TOKEN`, `NEXT_PUBLIC_COMMERCE_MODE=shopify` |
| Analytics | See `docs/ANALYTICS_GUIDE.md` |
| Indexing | Only after the launch checklist: `NEXT_PUBLIC_ALLOW_INDEXING=true` |

## After each deploy

```bash
node scripts/qa.mjs https://<your-domain>
```

and run Lighthouse in Chrome DevTools on `/de`, `/de/shop` and one product page (mobile).
