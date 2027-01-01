# Auto Global Supply (autoglobalsupply.com)

Automotive parts import/export site for AUTO SPARE PARTS IMPORT EXPORT LLC (Florida doc L24000026269, Opa-locka FL).
TanStack Start on Cloudflare Workers + D1 (`DB`) + R2 (`MEDIA`). Deploys from branch `cloudflare`.

## Business rules (never change without the owner)
- Quote only, except the fixed-price listings in src/content/fixed-prices.ts (owner decision, Dec 29 2026: 70 top US collision parts, priced at the lowest US online price minus 35%, or unchanged when that price is under $100). Those show a price, an Order button and are in the Google Merchant feed /merchant-feed.xml (Merchant Center 5301467573). Edit scripts/top70-prices.json and run `node scripts/build-fixed-prices.mjs`. No other prices anywhere on the site or in content.
- Contact details, company details and addresses live in src/lib/business.ts. Do not edit them.
- Do not promise plug-and-play fitment for upgrade/conversion kits, fixed delivery times, guarantees, or manufacturer affiliation.
- No invented statistics, reviews, testimonials or customer names.
- Positioning (owner, Nov 2026): Auto Global Supply sells from its own stock to bulk and trade buyers (repair shops, dealers, parts stores, fleets). Never describe it as sourcing parts, searching a supplier network or working with suppliers/partners: that attracts supplier and partnership pitches. Do not claim every listing is in stock; availability and quantities are confirmed in each quotation.

## Priority search themes
Target market (owner, Nov 23 2026): US buyers only. The site presents the US company only: never mention China, Guangzhou, Hong Kong, a China warehouse or a non-US phone number anywhere on the site (owner, Nov 23 2026). Contact = US phone/WhatsApp +1 719-512-5025, Opa-locka FL office. Shipping (owner, Nov 23 2026): FREE shipping to every US state, delivered in 1 to 3 business days, bulk orders included; courier/freight/pallet (no air/sea freight, no 'worldwide', no customs/duties talk). Write in American English (catalog, color, center, hood, windshield, gas, repair shop, transmission alongside gearbox), price-free but say quotes are in USD, mention US-relevant models (BMW X5/X7, Mercedes GLE/GLS/S-Class/Sprinter, Range Rover, Cayenne, F-150, Tahoe/Suburban, Escalade, Wrangler) and US buyer types (repair shops, dealers, parts stores, fleets, body shops). Use US search phrasing ("wholesale auto parts", "bulk car parts", "auto parts distributor", "car dashboard replacement"). US landing page: /wholesale-auto-parts-usa — link to it from new articles. Never state tariff rates or any other delivery time than 1–3 business days. Do not rename listings or slugs to change spelling.
1. Dashboards (car dashboards, dashboard upgrade kits, W447 V-Class/Vito dashboards, clusters, screens) — hub /dashboards, brand pages /dashboards/<make>.
2. Interior parts (seats, steering wheels, consoles, door panels, trim, VIP van interiors) — hub /interior-parts, brand pages /interior-parts/<make>.
Hub copy, FAQs and linked guides: src/content/hubs.ts. Most requested configurations: src/content/upgrades.ts.

## Where things live
- Guides: src/content/guides.ts (append an object; `published: "YYYY-MM-DD"`; body markdown with ##, -, 1., **bold**, [text](/link)).
- Static page copy: src/content/pages.ts. FAQ page: FAQ in the same file.
- Catalogue: generated. Edit scripts/data-vehicles.mjs (makes, engines, vehicles, gearboxes), scripts/data-parts.mjs (part types) and scripts/data-extra.mjs (individual listings), then `npm run catalogue`. This rewrites src/data/taxonomy.json, src/data/catalogue-index.json and seed/catalogue.sql. Commit all three. On deploy, `npm run deploy:ci` syncs the live D1 table automatically (inserts new listings, removes dropped ones, updates changed names/search text), so no manual reseed is needed. Never rename existing listings: product URLs come from names. Never run a full reseed (FORCE_RESEED) without the owner: it writes ~100k rows.
- Search terms that fail because of wording (e.g. "hood" vs "bonnet") are fixed by adding words to SYN in scripts/build-catalogue.mjs.

## D1 usage (important)
- Catalogue filtering, counts, facets, related parts, hub tables and the sitemap run in memory from src/data/catalogue-index.json (src/lib/catalog-index.server.ts). Listing cards, product pages, related parts and hubs are built from the index too. D1 is read only for text search (one pass returning slugs, with an in-memory fallback), forms, trade accounts and the search log. Never add queries that scan or COUNT/GROUP BY the whole products table on page views: the account is limited to 5M D1 row reads per day on the free plan.

## Client search log
- Visitors' catalogue searches are stored in D1 table `search_log` (q, make, model, gen, engine, category, part, results, path, country, created_at), sent by the browser after results render (POST /api/search-log). Rows with results = 0 are the main signal. Also read `part_requests` (part_name, make, model, year, engine, oem) for what customers asked for by form.
- Weekly review: add genuine automotive parts that customers searched for and did not find. Real vehicles, engines and parts only; verify model years/engine codes with a reliable source; part numbers only when confirmed. Ignore spam, tests, gibberish and non-automotive searches.
- Real internal URLs: /parts (filters: ?make=&model=&gen=&engine=&category=&part=), /category/<slug>, /brands/<make>, /part/<slug>, /dashboards, /dashboards/<make>, /interior-parts, /interior-parts/<make>, /parts-upgrades, /guides/<slug>, /request-a-part, /quote, /trade, /wholesale, /faq, /shipping, /contact, /about.
- Part type slugs for ?part=: see `s` values in scripts/data-parts.mjs (e.g. dashboard, dashboard-upgrade-kit, instrument-cluster, infotainment-screen, steering-wheel, front-seat-set, complete-seat-set, vip-interior-conversion).
- SEO helpers: src/lib/seo.ts (pageHead adds title, description, canonical, OG, JSON-LD). Sitemap: /sitemap.xml is a sitemap index (src/routes/sitemap[.]xml.ts) listing /sitemap-pages.xml (static pages, categories, brands, hubs, guides) and /sitemap-interior.xml (interior listings only). Other /part/ pages are live and linked but left out of the sitemap on purpose (owner, Dec 8 2026) so Google focuses on dashboards and interior parts. Guide bodies render [text](/path) links via src/components/site/Markdown.tsx (site-relative links only).

## Checks before pushing
`npm install --legacy-peer-deps && npx vite build`. Local data: `npx wrangler d1 migrations apply DB --local && npm run db:seed:local`; test the remote sync logic locally with `D1_LOCAL=1 node scripts/deploy-ci.mjs`, then `npx vite preview --port 4173`.

## Reviews (owner decision, Nov 24 2026)
- Google review link: https://g.page/r/CUk1T9_-lfp1EBM/review (BUSINESS.googleReviewUrl) — in footer, Contact page and every email footer.
- Reviews shown on the site live in src/content/reviews.ts and must be real, verifiable reviews copied word for word from the Google Business Profile. Never write, generate, edit or import review lists; never add review/rating schema for self-hosted reviews.

## IndexNow
- Key: 1ec7e6653cc9247630d3d9346cca3e73 (public/1ec7e6653cc9247630d3d9346cca3e73.txt). After publishing new or changed URLs, POST them to https://api.indexnow.org/indexnow as JSON {host:"autoglobalsupply.com", key, keyLocation:"https://autoglobalsupply.com/<key>.txt", urlList}.

## Online checkout (owner decision, Dec 30 2026)
- Only for the fixed-price listings. Part page "Buy now" → /checkout?part=<slug> → Stripe's hosted payment page → /checkout/complete. Everything else stays quote only.
- Switch: `LIVE` in src/lib/checkout-config.ts (off by default). Before turning it on, the Worker needs the secrets STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET, and Stripe needs a webhook to /api/stripe-webhook for `checkout.session.completed`. Never put keys in this repository.
- Orders are in D1 table `orders`. Only src/lib/orders.server.ts marks an order paid, after reading the payment from Stripe. Prices always come from src/content/fixed-prices.ts on the server.
- Local test build: `VITE_CHECKOUT=1 npx vite build` with STRIPE_* values in .dev.vars (git-ignored).
