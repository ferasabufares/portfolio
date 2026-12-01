# ferasabufares.com

Personal portfolio of **Feras Abu Fares** — Senior React Native Developer & Mobile Team Lead (Amman, Jordan).

Static site (HTML + CSS, no build step), bilingual Arabic / English.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole site. Profile links are in the `LINKS` object near the bottom. |
| `404.html` | Not-found page |
| `vercel.json` | Clean URLs + security headers |
| `favicon.svg`, `robots.txt`, `sitemap.xml` | Icon and SEO |

## Deploy on Vercel
1. vercel.com → **Add New → Project** → import this repo.
2. Framework Preset: **Other**. Leave Build Command and Output Directory empty → **Deploy**.
3. Project → **Settings → Domains** → add `ferasabufares.com` and `www.ferasabufares.com`.
4. In Namecheap → **Domain List → Manage → Advanced DNS**, add the records Vercel shows
   (usually `A @ 76.76.21.21` and `CNAME www cname.vercel-dns.com`).

Every push to `main` redeploys automatically.

## Local preview
```bash
npx serve .
```
