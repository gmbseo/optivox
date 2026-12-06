# Optivox

Bilingual (Hebrew / English) marketing website for **Optivox**: website development, SEO, and AI search optimization (GEO) for small and mid-sized businesses.

**Stack:** Astro 7 (static output) · TypeScript · Tailwind CSS v4 · Netlify · Make.com

Client JavaScript is limited to the header menu and the contact form.

---

## Quick start

Requires Node.js 22+.

```bash
npm install
npm run dev        # http://localhost:4321
```

```bash
npm run build      # Israel site: astro check + astro build into dist/
npm run build:uae  # UAE site: astro.config.uae.mjs into uae/dist/
npm run preview    # serve dist/ locally
```

Build-time origins (set in Netlify):

- `SITE_URL` / `ISRAEL_SITE_URL` — `https://optivox.co.il` (canonical host: Hebrew at `/`, English at `/en/`)
- `UAE_SITE_URL` — `https://optivox.io` (separate build, English at `/`, canonical on itself)

`optivox.io` is not a mirror of the Israel site. It is a separate Astro build (`astro.config.uae.mjs`, source in `uae/`) deployed as a second Netlify site. The two sites do not use `hreflang` between them. English pages on `.co.il` link to the UAE site in the footer (“Optivox UAE”). The UAE site links back as “Optivox Israel”.

---

## Languages and routes

Hebrew is the default language on `optivox.co.il` (RTL at `/`). English is at `/en/` on the same host. Canonical URLs, `hreflang` and the sitemap all use `https://optivox.co.il`. `hreflang` is `he-IL`, `en`, and `x-default` (Hebrew).

While `optivox.io` is still attached to the Israel Netlify site, root `netlify.toml` rewrites it to the English Israel pages. That is only a holding pattern. After the domain moves to the UAE Netlify site (base directory `uae`), those rewrites receive no traffic.

| Hebrew | English | Page |
|--------|---------|------|
| `/` | `/en/` | Home |
| `/services/` | `/en/services/` | Services overview |
| `/services/website-development/` | `/en/services/website-development/` | Website development |
| `/services/seo/` | `/en/services/seo/` | SEO |
| `/services/ai-search-optimization/` | `/en/services/ai-search-optimization/` | AI search optimization |
| `/about/` | `/en/about/` | About |
| `/contact/` | `/en/contact/` | Contact form with two submit actions (`flow=contact` or `flow=audit`) |
| `/accessibility/` | `/en/accessibility/` | Accessibility statement |

Also generated: `/sitemap-index.xml` (Hebrew and English URLs on `optivox.co.il`, with `hreflang`), `/robots.txt` (allows AI crawlers and points at the sitemap) and `/llms.txt` plus `/en/llms.txt`.

### optivox.io (UAE)

English only. Canonical URLs are `https://optivox.io/...`. No `hreflang` to `.co.il`. No Dubai address, phone, or email. Contact is the form or WhatsApp.

| Path | Page |
|------|------|
| `/` | Home |
| `/services/website-development/` | Website design and development |
| `/services/local-seo/` | Local SEO |
| `/services/seo/` | SEO |
| `/services/ai-search-optimization/` | AI search optimization |
| `/about/` | About |
| `/contact/` | Contact form (`flow=contact` or `flow=audit`) |

Also generated for this build only: `/sitemap-index.xml`, `/robots.txt`, and `/llms.txt`. `/contact/thanks/` is noindex and omitted from the sitemap.

---

## Project structure

```
src/
├── config/site.ts         # Name, email, phone, WhatsApp, logo
├── content/services.ts    # All service copy, both languages
├── i18n/                  # Locale helpers and UI strings
├── lib/schema.ts          # JSON-LD builders
├── layouts/Base.astro     # <html lang/dir>, SEO head, header, footer
├── components/            # Header, Footer, Seo, Faq, CtaBand, Icon, ...
├── views/                 # Page bodies, shared by both languages (take a `lang` prop)
├── pages/                 # Thin route wrappers: Hebrew at root, English under en/
└── styles/global.css      # Tailwind theme tokens and components
uae/                       # optivox.io only. Not part of the Israel build.
├── pages/                 # English routes at the site root
├── content/               # UAE copy (not a translation of src/content)
├── components/ layouts/ lib/
└── netlify.toml           # Used when the Netlify base directory is `uae`
```

### Common edits

- **Contact details and Google Business Profile:** `src/config/site.ts`. `googleBusinessProfile` is the Maps CID URL used for schema `sameAs` / `hasMap`, the map embed, and the “view on Google Maps” links. Empty `phone` / `whatsapp` / `email` values are hidden automatically. Opening hours are confirmed as 24/7.
- **Service copy:** `src/content/services.ts`
- **Navigation and UI strings:** `src/i18n/ui.ts`
- **Adding a service:** add an entry to `services` in `src/content/services.ts` and add its slug to `ServiceSlug`. Pages, navigation, sitemap and `llms.txt` pick it up automatically.

---

## Deployment (Netlify)

Two sites, one repository.

**optivox.co.il** uses the root `netlify.toml`: `npm run build`, publish `dist/`. Do not change that build command when adding the UAE site.

**optivox.io** is a second Netlify site. Set its base directory to `uae` so `uae/netlify.toml` applies (`npm run build:uae`, publish `uae/dist`). Add `PUBLIC_MAKE_WEBHOOK_URL` there too. Move the `optivox.io` and `www.optivox.io` domains onto that site only after a deploy looks right. Until the domain moves, the root config still rewrites `.io` to the Israel English pages.

- The contact form has two submit buttons and POSTs JSON to a **Make.com** webhook (`PUBLIC_MAKE_WEBHOOK_URL`). Payload: `flow` (`contact` | `audit`), `name`, `business`, `email`, `phone`, `website`, `gbp` (Google Maps / business profile link), `service`, `language`, `origin`, `message`, `reply_subject`, `reply_html`. The UAE form adds `market` (`uae`) and `audience` (`uae-business`, `israeli-expanding`, or `other`). Make routes by `flow`: contact = lead mail + Sheet + thank-you; audit = same plus AI first-pass report. Audit requires at least one of `website` or `gbp`.
- `/_astro/*` assets get long-lived immutable cache headers.
- Unknown `/en/*` URLs on `.co.il` return the English 404 page. On the UAE site, `/en/*` redirects to the unprefixed English path.

### Post-deploy checklist

- [ ] Confirm `SITE_URL` matches the production domain
- [ ] Submit `/sitemap-index.xml` in Google Search Console and Bing Webmaster Tools
- [ ] Confirm `PUBLIC_MAKE_WEBHOOK_URL` and a test submission from `/contact/`
- [ ] Add analytics (with a cookie consent banner)

---

## License

Proprietary — Optivox. All rights reserved.
