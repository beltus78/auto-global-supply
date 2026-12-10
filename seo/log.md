# SEO log — autoglobalsupply.com

## 2026-11-14 — launch of the Cloudflare rebuild
- Site rebuilt off Lovable on Cloudflare Workers + D1. 15,535 catalogue listings across 26 brands, 200 vehicle generations, 113 engine families, 31 gearboxes.
- Priority themes set by the owner: dashboards and interior parts. Added hubs /dashboards and /interior-parts with FAQPage schema, 26 brand pages for each, and three new guides (W447 dashboard upgrade guide, replacement dashboard options, interior parts checklist).
- All old URLs kept (/parts, /brands, /request-a-part, /how-it-works, /quality-fitment, /wholesale, /about, /contact, /faq, /shipping, /warranty, /returns, /guides, /privacy, /terms, /part/<old slugs>). /auth, /account, /garage, /wishlist and /factory 301 to their replacements.
- Search Console: confirm the property for autoglobalsupply.com exists and resubmit /sitemap.xml after the switch.

## 2026-11-17 — Catch-up run (missed article runs and health checks)
Brought the site level with the other sites, which had four article runs (Nov 9 ×2, Nov 13, Nov 17) and daily health checks before this repo existed.

**Search Console (last 28 days):** 4 query rows, 0 clicks, all on the old Lovable home page ("global auto parts supplier" pos ~90, "supply global body aftermarket replacement car parts" pos ~32). Expected: the domain still points at the Lovable site until it is moved to the Worker.

**Competitor/keyword findings:** results for dashboard and interior queries are dominated by owner forums (MBWorld threads on W222 dashboards lifting in heat) and retrofit specialists (genuine Mercedes retrofit kit sellers, German VIP van converters for the V-Class). Few plain-English buying guides from parts suppliers: room for clear guides that end in a quotation.

**Four new guides (3 dashboard/interior, 1 drivetrain):**
- Keyword: W222 dashboard peeling / S-Class dashboard replacement → https://autoglobalsupply.com/guides/mercedes-s-class-w222-dashboard-peeling-replacement
- Keyword: V-Class VIP interior conversion → https://autoglobalsupply.com/guides/mercedes-v-class-vip-interior-conversion-guide
- Keyword: replacement car seats (airbags, wiring, fitment) → https://autoglobalsupply.com/guides/replacement-car-seats-wiring-airbags-fitment
- Keyword: ZF 8HP gearbox replacement → https://autoglobalsupply.com/guides/zf-8hp-gearbox-identify-right-replacement
Linked from the /dashboards and /interior-parts hubs.

**Health check (local build, all 255 non-product sitemap URLs + 150 random product pages + nav pages):** all 200, one H1 each, canonicals and OG tags present, JSON-LD valid, 2,932 internal links checked, none broken.
**Found & fixed:**
- /social-preview.png (the og:image on every page) did not exist → added a 1200×630 preview image, plus og:image width/height.
- Missing apple-touch-icon, 32px PNG favicon, 192/512 icons and site.webmanifest (the other sites have them) → added and linked.
- 68 meta descriptions outside 120–160 chars (brand, category, hub, legal and product pages) → `fitDescription()` in src/lib/seo.ts now trims long ones at a sentence and completes short ones; product descriptions rewritten; legal/search descriptions rewritten by hand; 8 older guide descriptions lengthened.
- "Used, tested" condition label read badly in sentences → "Used and tested".

## 2026-11-17 (evening) — D1 daily read limit hit; catalogue reads moved to an in-memory index
- Symptom: every page reading the catalogue (home, /parts, hubs, brand, category and part pages) returned the error page. Cause: the account exceeded D1's free daily read limit (5M rows). Catalogue pages counted and grouped all 15,535 rows on every view (30k–45k rows per filtered page), and Googlebot started crawling the many filter links after the sitemap was submitted.
- Fix: scripts/build-catalogue.mjs now also writes src/data/catalogue-index.json (slug + category/type/make/vehicle/engine/gearbox per listing, 84 KB gzipped). src/lib/catalog-index.server.ts does filtering, counts, facets, related parts, hub tables and the sitemap in memory; D1 is read only for the rows a page displays (by slug). Text search (?q=) is the only remaining full scan (one pass returning slugs).
- If D1 is unavailable, listing pages still render (counts, links, tables) without the product cards instead of failing.
- robots.txt: disallow /search, ?q= URLs and /api/.
- Follow-up: the index now also carries name, SKU, side, part number and note, so listing cards, product pages, related parts, hubs and the sitemap need no D1 reads at all. Text search reads D1 once (slugs) and falls back to matching names/SKUs/vehicles from the index if D1 is unavailable. Tested with the local products table emptied and dropped: every page and search still renders. D1 is now only needed for forms, trade accounts, the search log and (later) product photos.

## 2026-11-23 — US focus
- Owner: focus SEO on US buyers for now. Switched site copy to American English (catalog, color, center, windshield, hood, gas, repair shop), html lang en-US, og:locale en_US, Organization areaServed United States first.
- New landing page /wholesale-auto-parts-usa (US buyers, USD quotes, shipping and customs to the US), linked from footer and home. Home title now "Wholesale Car Parts for US Buyers".
- Listing names and slugs left unchanged (British spellings in part type names stay, to keep URLs).

## 2026-11-23 — US-only presentation
- Owner: site must show strictly the US company. Removed every mention of China/Guangzhou, the China warehouse address and the Hong Kong (+852) number; contact is US only (+1 719-512-5025 phone/WhatsApp, Opa-locka FL office).
- Shipping page rewritten for every US state (courier, freight, pallet); "worldwide", air/sea freight and export wording removed; forms ask for US state instead of country.
- Guide how-to-import-auto-parts-from-china removed; its URL 301-redirects to /shipping.
- Quotations state where each order ships from and any duties, so the site makes no claim about shipping origin.

## 2026-11-23 — Free US shipping
- Owner: shipping is free within the US and takes 1 to 3 business days, bulk orders included. Updated shipping page, US page, FAQ, hubs, guides, product pages, trade page, home and meta descriptions; removed customs/duties wording.

## 2026-11-24 — US makes added
- Added GMC, Ram, Dodge, Chrysler, Lincoln, Buick; expanded Ford, Chevrolet, Cadillac, Jeep, Tesla. +82 generations, +41 engine codes (EcoBoost, Power Stroke, Godzilla, EcoTec3 L84/L87, Duramax L5P/LML/LM2/LWN, LT1/LT2/LT4, HEMI SC, Hurricane, Cummins…), +7 transmissions (6L80, 10L1000, 6R80, 10R140, TorqueFlite 8HP, AS69RC). Catalog 15,536 → 19,841 listings; sitemap ~19,985 URLs.
- IndexNow key added: 1ec7e6653cc9247630d3d9346cca3e73
- 2026-11-24 IndexNow: full sitemap submitted (19,985 URLs)

## 2026-11-25 — Daily check
- Build OK (no test files). Local crawl: all 144 non-product sitemap URLs + 2×150 random product pages (two samples), ~5,250 internal links. All 200, one H1, unique titles, canonicals/OG/JSON-LD valid, lang en-US, og:locale en_US, areaServed United States, no prices, no China/HK/import/customs/worldwide wording, delivery always "1 to 3 business days". Live home and /sitemap.xml: 200.
- Found & fixed (American English in visible copy): nav "Catalogue" → "Catalog"; "Enquire/enquiry/enquiries" → "Inquire/inquiry/inquiries" (header, footer, WhatsApp button, home, parts-upgrades, how-it-works, terms, privacy, FAQ, contact title); "Catalogue information" → "Catalog information"; "working days" → "business days"; finalised/fulfil/labour/colours/authorised → US spellings; /parts title "Automotive Parts Catalog".
- Part-type and engine descriptions (descriptions only; listing names and slugs untouched, catalogue-index.json and seed unchanged): centre → center, colour → color, bonnet → hood, windscreen → windshield, tyres → tires, aluminium → aluminum, silencers → mufflers, kerb → curb, boot lid → trunk lid; engine fuel label "Petrol" → "Gasoline"; Body & Exterior category text "hoods, fenders".
- /guides meta description no longer mentions "importing"; how-it-works "Destination country" → "Delivery state"; privacy "country" → "US state"; W447 guide "vary by country" → "vary by state".
- fitDescription() could return 161 characters when cutting at a word; now max 160 (3 pages).
- Left as intended: part type names inside listing names/slugs (Centre Console, Bonnet / Hood, Windscreen, Tailgate / Boot Lid), legal name "IMPORT EXPORT LLC", "we do not take on ... sourcing agents" deflection. 37 of 19,841 product titles are 66–72 chars (long listing names), minor.

## 2026-11-26 — Daily check
- Build OK (no test files). Local crawl: all 144 non-product sitemap URLs + 150 random product pages + nav pages (296 pages, ~5,500 internal links/images). All 200, one H1, unique titles ≤65 chars, descriptions 110–160, canonicals/OG/JSON-LD valid, lang en-US, og:locale en_US, no prices, no China/HK/worldwide/customs/freight wording, delivery always "1 to 3 business days". /quote noindex (intended). Live home and /sitemap.xml: 200.
- Found & fixed (American English in visible copy): part-type description "Windscreen wiper motor" → "Windshield wiper motor" (scripts/data-parts.mjs, all Wiper Motor & Linkage pages); BMW brand intro "saloons" → "sedans" (scripts/data-vehicles.mjs); two guides "saloons"/"saloon seats" → "sedans"/"sedan seats". `npm run catalogue` rerun: only taxonomy.json changed (catalogue-index.json and seed unchanged).
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Windscreen, Tailgate / Boot Lid), legal name "IMPORT EXPORT LLC", "we do not take on ... sourcing agents" deflection.

## 2026-11-27 — Daily check
- Build OK (no test files). Local crawl: all 144 non-product sitemap URLs + 150 random product pages (294 pages, 5,237 internal links/images). All 200, one H1, unique titles ≤65 chars, descriptions 110–160, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid, lang en-US, og:locale en_US, no hreflang, all images have alt. Filtered views (/parts?…, /search) and /quote noindex (intended). robots.txt and sitemap (19,985 URLs) valid. No prices, no China/HK/worldwide/customs/air or sea freight wording, delivery always "1 to 3 business days"; every page that says "gearbox" also says "transmission". Live home and /sitemap.xml: 200.
- Found & fixed: OEM part number guide "catalogued" → "cataloged" (src/content/guides.ts).
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Windscreen, Tailgate / Boot Lid), legal name "IMPORT EXPORT LLC", "we do not take on ... sourcing agents" deflection.
- Note: the local workerd runtime crashed twice during the first crawl (shared sandbox; other sites' workerd processes trapped at the same moments). Retried URLs all returned 200; not a site issue.

## 2026-11-27 — Article: Ford F-150 dashboard replacement
- Keyword: Ford F-150 dashboard replacement (US dashboard keyword; the two previous article runs were replacement car seats [interior] and ZF 8HP [drivetrain], so this run had to be dashboard/interior) → https://autoglobalsupply.com/guides/ford-f-150-dashboard-replacement-guide
- Covers 2009–2014 (P415), 2015–2020 (P552) and 2021-on (P702) trucks: what changes the part (screen size, cluster type, head-up display, column vs console shifter, color), used vs new vs upgrade kit, airbags, fitting, multi-truck fleet orders. Links /dashboards, /dashboards/ford, /wholesale-auto-parts-usa, /part/ford-f-150-p702-dashboard-assembly, the upgrade-kit guide and /request-a-part. Added to the /dashboards hub guides list (now 5).
- Search Console (28 days, 150 query rows, 0 clicks): impressions mostly on the OEM part number guide ("how to find part number" 20 impr pos 74, "how to find oem part number" US pos 19.9, "oem part number" US pos 7.3, "what is an oem number" US pos 11.7) and the W214 exhaust page (16 impr pos 15.5, outside the US). US dashboard/interior queries: none on page one; best "parts of the interior of a car" pos 23, "automotive interior components" pos 40, "interior parts of a car" pos 54 (all the interior checklist guide). Non-US interior hits: "nissan interior parts" pos 12 (Sri Lanka), "audi a6 c8 rear seats" pos 4 (Denmark), "w906 interior" pos 2 (Bulgaria).
- Competitor findings: "F-150 dashboard replacement" results are retail dash bezels/trim panels, forum threads (mostly 1970s–2000s trucks) and single eBay listings. Nobody explains modern F-150 dashboards by generation and trim for repair shops and fleets. Retailers sell 8-to-12-inch screen upgrade kits for the 2021-on truck, and lower dash trim differs for the 12-inch screen and floor vs column shift.
- Ideas for next time: Chevrolet Tahoe/Suburban/GMC Yukon T1XX dashboard or seats (all listed), Cadillac Escalade steering wheel replacement, Ram 1500 dashboard; strengthen the OEM part number guide (several US queries at 7–20) as a quick-win run.

## 2026-11-29 — Daily check
- Build OK (no test files). Local crawl: all 145 non-product sitemap URLs + 150 random product pages (295 pages, 5,125 internal links/images) plus /quote, /request-a-part, /trade, /search. All 200, one H1, unique titles, descriptions 110–160, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid, lang en-US, og:locale en_US, areaServed United States, no hreflang, all images have alt. Filtered views (/parts?…, /category/<slug>?…, /search?q=) and /quote noindex (intended). robots.txt and sitemap (19,986 URLs) valid. No prices, no China/HK/import/worldwide/customs/freight wording, delivery always "1 to 3 business days". Live home and /sitemap.xml: 200.
- Found & fixed: Terms "Catalog information" said the quotation records "supplier information" (implies third-party suppliers, against own-stock positioning) → "the confirmed part, condition, specification and contents for that order" (src/content/pages.ts).
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Windscreen), legal name "IMPORT EXPORT LLC", "not plug-and-play" disclaimers, "we do not take on ... suppliers, sourcing agents" deflection, interior guide advice about mixing trim "from different suppliers". One product title is 66 chars (long listing name, C207 Wiper Motor & Linkage), minor.

## 2026-11-30 — Daily check
- Build OK (no test files). Local crawl: all 145 non-product sitemap URLs + 150 random product pages + every listing with a name over 60 characters + the 8 new Peugeot gearbox listings + /quote, /request-a-part, /trade, /search (525 pages, 5,569 internal links). All 200, one H1, unique titles, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid, lang en-US, og:locale en_US, areaServed United States, no hreflang, all images have alt. Filtered views and /quote noindex (intended). robots.txt and sitemap (19,994 URLs locally) valid. No prices, no banned origin/shipping wording, delivery always "1 to 3 business days". Live home and /sitemap.xml: 200.
- Found & fixed: catalog filter make > model > generation > engine always returned 0 parts when an engine was chosen (vehicle finder step 4); it now shows the vehicle's parts plus that engine's parts (src/lib/catalog-index.server.ts). Seen in the search log for Ram 1500 DT 5.7 HEMI, BMW F30 B58 and Mercedes W205 OM651.
- Found & fixed: product meta descriptions for 5 long listing names were cut to "...in 1 to 3 business." → shorter first sentence for long names keeps "1 to 3 business days" whole (src/lib/taxonomy.ts).
- Found & fixed: 12 product <title>s over 65 characters (C207 Coupe / Cabriolet and Silverado 2500HD listings) → page title shortened (model alternative, trailing parenthesis, then make dropped as needed); H1, listing names and slugs unchanged (src/routes/part.$slug.tsx).
- Left as intended: part type names inside listing names/slugs (Centre Console, Bonnet / Hood), legal name "IMPORT EXPORT LLC", "not plug-and-play" disclaimers, "we do not take on ... sourcing agents" deflection.

## 2026-12-02 — Daily check + Search Console Fix Queue (SC-004, SC-005, SC-006)
- Build OK, `tsc --noEmit` now clean. Local crawl: all 145 non-product sitemap URLs + 150 random product pages + /quote, /request-a-part, /trade, /search (299 pages, 5,156 further internal links). All 200, one H1, unique titles ≤ 65, descriptions in range, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid, lang en-US, og:locale en_US, no hreflang, all images have alt. Filtered views, /search and /quote noindex (intended). robots.txt and sitemap (19,994 URLs) valid. No prices, no banned origin/shipping wording; delivery always "1 to 3 business days". Live home and /sitemap.xml: 200.
- SC-004 fixed: "/category/$slug" (and /part/$slug, /brands/$slug, /guides/$slug, /dashboards/$make, /interior-parts/$make) are route templates in the framework's inline route manifest that Googlebot crawled as URLs. Any literal placeholder path now 301s to its hub (/category/$slug → /parts) in src/server.ts. No page links to them.
- SC-005 fixed: /request-a-part?part=… keeps its canonical to /request-a-part and is now `noindex, follow`; the form prefill still works; /request-a-part itself stays indexable (src/routes/request-a-part.tsx).
- SC-006 fixed: every /part/ page emitted Product JSON-LD without offers (prices are never shown), so Google flagged it. Removed the Product markup from part pages; BreadcrumbList stays (src/routes/part.$slug.tsx).
- Also fixed: two implicit-any TypeScript errors in src/lib/error-capture.ts.
- Left as intended: "we do not take on ... sourcing agents" deflection; "answered within one to two business days" on /how-it-works is the quote reply time, not delivery.

## 2026-12-03 — Daily check
- Build OK (no test files), `tsc --noEmit` clean. Local crawl: all 145 non-product sitemap URLs + 150 random product pages (two samples) + /quote, /request-a-part, /request-a-part?part=…, /trade, /search and Honda Vezel listings (~305 pages per pass, ~2,570 further internal links/images per pass). All 200, one H1, unique titles ≤ 65, descriptions 110–160, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid, lang en-US, og:locale en_US, areaServed United States, no hreflang, all images have alt, no broken links. robots.txt and sitemap (19,994 URLs) valid. No prices; delivery always "1 to 3 business days". Live home, /sitemap.xml, /request-a-part: 200.
- Yesterday's fixes hold: /category/$slug (and %24slug) 301 → /parts, no rendered href contains a "$slug" or "${" placeholder; /request-a-part?part=… canonical to /request-a-part and noindex, follow; no Product JSON-LD on part pages (Honda Vezel listings checked).
- Found & fixed: the buyers-only notice on /about, /wholesale, /contact and /request-a-part named "sourcing agents" and "partnership offers" (banned wording) → "vendor and business proposals are not answered" (src/content/pages.ts, src/routes/contact.tsx, src/routes/request-a-part.tsx).
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Windscreen), legal name "IMPORT EXPORT LLC", "not plug-and-play" disclaimers, "quote the same day" (quote reply time, not delivery), old China guide URL kept only as a 301 in src/server.ts.

## 2026-12-04 — Article: Chevy Tahoe dashboard replacement
- Keyword: Chevy Tahoe dashboard replacement (US dashboard keyword; the last three article runs were replacement car seats [interior], ZF 8HP [drivetrain] and Ford F-150 dashboard [dashboard], so this run had to be dashboard/interior to keep 2 of every 3) → https://autoglobalsupply.com/guides/chevy-tahoe-dashboard-replacement-guide
- Covers Tahoe/Suburban 2015–2020 (K2UC/K2YC), 2021–2024 (T1XX: push-button shift controls, 10.2-inch screen, 2021 analog vs 2022-on 12-inch digital cluster, available head-up display) and the 2025 refresh (17.7-inch screen, 11-inch cluster, column shifter); Tahoe vs Suburban vs Yukon vs Escalade; fleet/police equipment cut-outs; used vs new vs upgrade kit; airbags; multi-truck fleet orders. Links /dashboards, /dashboards/chevrolet, /wholesale-auto-parts-usa, the Tahoe and Suburban T1XX dashboard assemblies, the Tahoe T1XX instrument cluster, the upgrade-kit guide and /request-a-part. Added to the /dashboards hub guides list (now 6, the maximum).
- Search Console (28 days, 0 clicks): US dashboard/interior queries — none on page one; closest "rolls royce cullinan dashboard" pos 10.5 (2 impr, /part/rolls-royce-cullinan-rr31-dashboard-assembly); "parts of the interior of a car" pos 23, "automotive interior components" 40, "interior parts of a car" 54 (interior checklist guide); "range rover sport l494 interior" pos 46. Other US: OEM part number guide ("how to find oem part number" 17.9, "manufacturers part numbers" 19, "manufacturer part number" 25.6), "tesla model 3 onboard charger" 11, "tesla model y brake calipers" 12, "9ya cayenne wheels" 13.7. Non-US: W214 exhaust 15.5, C190 AMG GT exhaust 16.6, "w906 interior" pos 2 (Bulgaria).
- Competitor findings: "Tahoe dashboard replacement" results are aftermarket dash caps/covers, radio dash kits, single OEM upper trim panels on dealer parts sites, salvage listings (e.g. 2021–23 Suburban dash panel with head-up display) and forum threads about cracked GMT900 dashes. Nobody explains Tahoe/Suburban dashboards by generation, cluster and shifter for repair shops and fleets.
- Product gaps: no dashboard assembly listing for the 2015–2020 Tahoe/Suburban (K2UC/K2YC) — only steering wheels; no GMT900 (2007–2014) Tahoe/Suburban generation in the catalog at all.
- Ideas for next time: the /dashboards hub guides list is full (6) — next dashboard guide should swap out the oldest generic one or strengthen a hub instead; interior runs: Cadillac Escalade steering wheel replacement, Tahoe/Suburban T1XX seats; quick win: strengthen the Rolls-Royce Cullinan dashboard page / /dashboards/rolls-royce (pos 10.5) and the OEM part number guide.

## 2026-12-05 — Daily check
- Build OK (no test files), `tsc --noEmit` clean. Local crawl: all 146 non-product sitemap URLs + 150 random product pages + /quote, /request-a-part, /request-a-part?part=…, /trade, /search, /parts?make=bmw (302 pages, 5,153 further internal links/images). All 200, one H1, unique titles ≤ 65, descriptions 110–160, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid (no Product markup), lang en-US, og:locale en_US, no hreflang, all images have alt, no broken links. Filtered views, /search, /quote and prefilled /request-a-part noindex (intended). robots.txt and sitemap (19,995 URLs) valid. No prices, no banned origin/shipping/sourcing wording; delivery always "1 to 3 business days". Live: home, robots.txt, sitemap.xml, /request-a-part 200 in < 1.2 s; 80 random sitemap URLs pass the same checks; TLS valid to Jan 3 2027. After deploy: security headers live on pages and static files, http:// → https 301 (one hop) confirmed.
- Found & fixed: live responses had no security headers (no Strict-Transport-Security, X-Content-Type-Options or frame policy) → the Worker now adds HSTS, nosniff, X-Frame-Options SAMEORIGIN and Referrer-Policy to every response (src/server.ts), and public/_headers adds the same to static files.
- Found & fixed: http://autoglobalsupply.com/ returned 200 instead of redirecting → the Worker now sends http:// and www. requests to https://autoglobalsupply.com in a single 301 (src/server.ts).
- Not fixable in code: www.autoglobalsupply.com has no DNS record (NXDOMAIN), so the www → apex redirect never runs. Needs a proxied www DNS record / Worker route in Cloudflare.
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Windscreen), legal name "IMPORT EXPORT LLC".

## 2026-12-06 — Daily check
- Build OK (no test files), `tsc --noEmit` clean. Local crawl: all 146 non-product sitemap URLs + 150 random product pages + /quote, /request-a-part, /request-a-part?part=…, /trade, /search, /parts?make=bmw (300 pages, 5,080 further internal links/images). All 200, one H1, unique titles ≤ 65, descriptions 110–160, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid (no Product markup), lang en-US, og:locale en_US, no hreflang, all images have alt, no broken links. Filtered views (/parts?…, /category/<slug>?…, /search?…), /quote and prefilled /request-a-part noindex (intended). robots.txt and sitemap (19,995 URLs) valid. No prices, no banned origin/shipping/sourcing wording; delivery always "1 to 3 business days"; plug-and-play only appears as "not plug-and-play".
- Live: home, robots.txt, sitemap.xml, /request-a-part, /contact, /quote, /trade 200 in < 0.9 s; 80 random sitemap URLs pass the same checks (853 further links, none broken); HSTS, nosniff, X-Frame-Options present; http:// → https 301 in one hop; TLS valid to Jan 4 2027.
- Nothing to fix in code. Still open (SC-015): www.autoglobalsupply.com has no DNS record (NXDOMAIN on Google and Cloudflare resolvers), needs a proxied www record in Cloudflare.
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Boot Lid), legal name "IMPORT EXPORT LLC".

## 2026-12-08 — Sitemap focus, US wording, guide links (owner approved)
- Search Console (Nov 10 – Dec 6): 17 clicks, ~1,600 impressions (US 426 / 3 clicks). Impressions peaked Nov 24 (291) and fell to 6–16/day from Dec 2; only 717 of 19,995 sitemap URLs had any impression. Likely cause: ~18k near-identical product pages with illustrations only.
- /sitemap.xml is now a sitemap index: /sitemap-pages.xml (146 URLs: static pages, categories, brands, dashboard/interior hubs, guides) and /sitemap-interior.xml (1,578 interior listings). The other ~18,270 /part/ pages stay live, linked and indexable but are no longer in the sitemap.
- Product pages: "the country we are shipping to" → "the US state we are shipping to" (all listings). W447 VIP guide: "the country where the van is registered" → "the US state where the van is registered".
- Found & fixed: guide bodies printed [text](/link) markdown as plain text since launch, so all 49 in-guide links (to hubs, /wholesale-auto-parts-usa, listings, /request-a-part) did not exist as links. Markdown.tsx now renders site-relative links; all 27 distinct guide link targets return 200 locally.
- Build OK, tsc clean; local preview: sitemaps 200 (application/xml), home, hubs, US page, guides and product pages 200.

## 2026-12-08 — Model-specific interior text (owner approved, audit fix 5)
- New src/content/vehicle-interiors.ts: per-generation text for 18 top US vehicles (S-Class W222/W223, GLE W167, GLS X167, X5 G05, X7 G07, Range Rover L405/L460, F-150 P552/P702, Tahoe/Suburban T1XX, Escalade/ESV T1XL, Silverado 1500 T1XX, Ram 1500 DT, Wrangler JL, Grand Cherokee WL). Shown on their 140 interior /part/ pages as "About the <vehicle> interior": an intro plus a dashboard, seat, steering wheel or console paragraph matched to the part type, and a link to the matching guide where one exists.
- Facts (model years, screen/cluster sizes, refresh years, seat layouts) checked against GM, Stellantis and Mercedes-Benz USA press releases and US auto media (cars.com, motor1, engadget, The Drive).
- Listing names, slugs, catalogue index and D1 unchanged. Build OK, tsc clean; all 140 pages 200 locally with one H1 and the new section.
- Next candidates: Sprinter W907, Cayenne 9YA, Expedition U553, Navigator U554, Sierra/Yukon T1XX, Escalade K2XL, Tahoe/Suburban K2UC/K2YC.

## 2026-12-08 — OEM part number guide rewrite (owner approved, audit fix 8)
- /guides/how-to-find-your-oem-part-number (best US page: "oem part number" 7.3, "what is an oem number" 11.7, "how to find oem part number" 17.9, "manufacturer part number" 25.6) grew from ~100 to ~1,000 words: OEM vs OE vs aftermarket vs VIN, where the number is printed on dashboards/clusters/seats/steering wheels/consoles/engines/transmissions, VIN lookup steps and supersession, brand formats (Mercedes, BMW/MINI, Ford/Lincoln, GM, Mopar, Land Rover), what to send when the label is gone. Title "How to Find Your OEM Part Number (by VIN or on the Part)", new description. Slug unchanged.
- Guide type gains optional `updated`; Article JSON-LD gets dateModified and the sitemap lastmod uses it.
- Internal links: guide now links /dashboards, /interior-parts, /wholesale-auto-parts-usa and /request-a-part; /interior-parts hub guide list adds it (5); every /part/ page's "part number" bullet links to it.
- Build OK, tsc clean; guide links all 200 locally.

## 2026-12-10 — Daily check
- Build OK (no test files), `tsc --noEmit` clean. Local crawl: all 146 /sitemap-pages.xml URLs + 150 random /part/ pages + /quote, /request-a-part, /request-a-part?part=…, /trade, /search, /parts?make=bmw (300 pages, all further internal links/images checked). All 200, one H1, unique titles ≤ 65, descriptions in range, canonicals on autoglobalsupply.com, OG tags and JSON-LD valid (no Product markup), lang en-US, og:locale en_US, no hreflang, all images have alt, no broken links. Filtered views, /quote and prefilled /request-a-part noindex (intended). No prices; no China/international/customs/sourcing wording; "freight" only as "courier, freight or pallet".
- Live: home, robots.txt, sitemap index and both child sitemaps, /request-a-part, /quote, /contact, /trade, /wholesale-auto-parts-usa, /dashboards, /interior-parts 200 in < 0.7 s; all 146 page URLs + 80 random sitemap URLs pass the same checks, no broken links. HSTS, nosniff, X-Frame-Options present; TLS valid to Jan 8 2027 (apex and www).
- SC-015 confirmed fixed live: https://www. and http://www. → https://autoglobalsupply.com/ in one 301 (path and query kept); http:// apex also one 301.
- Found & fixed: the sitemap index gave /sitemap-pages.xml lastmod 2026-11-29 although it holds guides updated Dec 4 and Dec 8 → the index now uses the newest date inside each child sitemap (src/routes/sitemap[.]xml.ts).
- Left as intended: part type names inside listing names/slugs and filter labels (Centre Console, Bonnet / Hood, Windscreen), legal name "IMPORT EXPORT LLC", old China guide URL kept only as a 301.

## 2026-12-10 — Climate-region guides, batch 1 (owner approved approach)
- Owner chose climate-region + model guides over per-state/per-city pages (doorway-page risk). Code targets the US as one market; no state/city lists exist.
- Competitor check: "wholesale auto parts <city>" is owned by BBB/Superpages directories and Maps; product terms by CARiD, Walmart, Advance Auto Parts, eBay, AmericanTrucks; "dash cracking / Texas sun" answers by forums and thin tip pages — the gap these guides target.
- New src/content/guides-regions.ts (spread into GUIDES): Southwest sun damage, Texas truck interiors, Florida humidity/flood, Midwest/Northeast winter, Colorado/Utah altitude. Each has its own climate mechanism, failure list, vehicles and FAQ; cross-linked; link /wholesale-auto-parts-usa, hubs, model guides and real /part/ pages. Facts: ASU 2018 Tempe hot-car study (dash 157°F sun / 118°F shade), WHO UV fact sheet (UV rises with altitude, snow reflects UV).
- /interior-parts hub guide list adds the Southwest guide (6).
- Build OK, tsc clean; 5 guides 200 locally, one H1, titles 57–59, descriptions 149–160; all 100 internal links 200.
- Next batches: Pacific Northwest/coastal California; Gulf states (Louisiana, Mississippi, Alabama); Southeast (Georgia, Carolinas); model guides for Ram 1500 DT, Silverado/Sierra T1XX, Escalade, Sprinter W907, Wrangler JL.
