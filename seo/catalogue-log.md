# Catalogue additions log — autoglobalsupply.com
Weekly review of what customers searched for (D1 `search_log`, `part_requests`) and what was added.

## 2026-11-17 — search tracking started
- Added search logging (searches with text, and filter combinations that returned nothing).
- Added the first individual listing in scripts/data-extra.mjs: Honda Vezel Hybrid i-DCD dual-clutch transmission (part number from a previous customer enquiry).

## 2026-11-30 — weekly review (search_log and part_requests, last 8 days)
- Data: 9 distinct searches (8 with 0 results), 0 part requests, 1 quote (Jeep Grand Wagoneer WS front cut, listed).
- Top unmet searches: Ram 1500 DT + 5.7 HEMI filter (x3), Peugeot + Transmission category (x2, 2 countries), "classe v" (x2), BMW 3 Series F30 + B58 filter, Mercedes C-Class W205 + OM651 filter, "duel clutch assembly", "front left air suspension strut", "front air strut- ram ram d1 dt7".
- Fixed:
  - Vehicle + engine filters (Ram DT 5.7 HEMI, F30 B58, W205 OM651): all vehicles and engines were already listed; the filter dropped everything when an engine was chosen. Filter fixed (see seo/log.md), each now returns the vehicle's and engine's parts.
  - Peugeot transmissions: added gearboxes Peugeot EAT6 6-speed (Aisin TF-70SC) and EAT8 8-speed (Aisin AWF8F35) for the 308 T9 and 3008 P84 (+8 listings: automatic gearbox, mechatronic unit / valve body, torque converter, oil pan filter and service kit each). Catalog 19,841 → 19,849.
  - "classe v" / "v klasse": text search now reads Mercedes "classe X" and "X klasse" as "X-Class" (src/lib/catalog.functions.ts).
  - Search terms also drop leading/trailing hyphens and dots ("strut-" → "strut"), so "front air strut ram dt" finds the Ram 1500 DT front air strut.
  - SYN: front air strut and rear air spring + "air suspension", "air ride", "left", "right"; dual clutch pack + "dual clutch assembly", "duel clutch" (misspelling), "dct clutch kit".
- Not matched: the exact text "front air strut- ram ram d1 dt7" still returns 0 because of the stray tokens "d1" and "dt7" (all search words must match); the same visitor's other searches and the Ram 1500 DT filter now find the part.
- Rejected: none (no spam, tests or non-automotive searches this week).

## 2026-12-14 — weekly review (search_log and part_requests, last 8 days)
- Data: 11 distinct searches (15 searches, 6 countries); 5 with 0 results; 0 part requests, 0 quotes.
- Fixed (wording, no new listings; catalog stays 19,849):
  - "front and rear seats for s 550 mercedes benz 2014" (US, 0 results): text search now drops filler words (and, for, the, of, with...), drops model years when other words remain (listings carry generation codes, not years) and reads Mercedes badges typed with the engine number ("s 550", "s550", "e350", "c 300", "g550") as the model ("s-class"...). Now 3 results: S-Class W221/W222/W223 complete seat sets (2014 S550 = W222). SYN: front seat set and rear seat + "seats"; "front and rear seats" now finds all 177 complete seat sets (was 9).
  - "schermo land rover discovery 2015" (IT, 0): "schermo" (Italian: screen) → "screen"; SYN infotainment display + "screen touchscreen monitor". Now 11 results incl. Discovery 4 L319 infotainment display.
  - "bentely" (SA, 0 on Dec 9): already fixed by the Dec 11 TYPOS map (513 results on Dec 11).
  - Numeric searches (?q=2014, ?q=<part number>) were dropped by the URL parser (number, not text) and redirected to the unfiltered catalog; they are now kept (src/lib/search-params.ts).
- Not added: "56500d3190" (GD, x2) — Hyundai steering gear part number (56500-D3xxx = Tucson TL steering gear); exact variant not confirmed, and the Hyundai Tucson TL Steering Rack listing already exists. "1n6aa1e55hn541245" (US) — a VIN (2017 Nissan Titan); not added (vehicle identifier, no part named).
- Rejected: none.
- deploy-ci (local D1): 0 new, 0 removed, 511 changed (search text), then 0 changed.

## 2026-12-15 — Gap products: interior part types and US dashboards (+15 listings)
- Why: owner asked for gap listings that bring search traffic and leads. The Dec 15 "car interior parts names" guide found no listings for glove boxes, A-pillar trim, sun visors, carpet or sill plates (customers searching those words got 0 results), and US "lite" vehicles (Escalade K2XL, Tahoe K2UC, Grand Cherokee WL, Wrangler JL) had no dashboard listing.
- New part types (scripts/data-parts.mjs, tier 9 = listed only through EXTRA, so nothing is generated in bulk): glove-box, a-pillar-trim, sun-visor, floor-carpet, door-sill-plate. SYN: glovebox / glove compartment, a pillar / windshield pillar, sunvisor, carpeting / flooring, scuff plate / treadplate / kick plate.
- New listings (scripts/data-extra.mjs, each with its own note): Ford F-150 P552, Ram 1500 DT and Jeep Grand Cherokee WK2 glove box; Chevrolet Tahoe T1XX and Cadillac Escalade T1XL A-pillar trim; Mercedes-Benz S-Class W222 and Rolls-Royce Cullinan RR31 sun visor; Ford F-150 P702 and Chevrolet Silverado 1500 T1XX floor carpet; Cadillac Escalade T1XL and Rolls-Royce Cullinan RR31 door sill plates; dashboard assemblies for Cadillac Escalade K2XL, Chevrolet Tahoe K2UC, Jeep Grand Cherokee WL and Jeep Wrangler JL. Catalog 19,849 → 19,864.
- Facts checked: 2015 Escalade 12.3-inch reconfigurable cluster, 8-inch CUE screen, cut-and-sewn materials and real wood (Cadillac launch release via conceptcarz); 2024 Wrangler standard 12.3-inch Uconnect 5 screen replacing the 7-inch and 8.4-inch units (cars.com); Grand Cherokee L optional 10.25-inch passenger screen on upper trims (Autoblog). No part numbers added.
- Already covered (no change): Ram 1500 DT front air strut, rear air spring, compressor and valve block (DT has the air flag); S-Class W222 complete seat set; Rolls-Royce Cullinan, Ghost and Phantom dashboards, seats, consoles and door panels.
- Not added: cargo/trunk trim, overhead console, seat covers (next batch); "dual glove box" wording for the Ram DT (not confirmed by a reliable source). If one of the lite vehicles is promoted to std later, remove its EXTRA dashboard first (the generator would create the same slug and stop with "Duplicate slug").
- Linked from: /interior-parts hub (new part-type chips), car interior parts names guide (glossary entries now link to /parts?part=glove-box, a-pillar-trim, sun-visor, floor-carpet, door-sill-plate), Tahoe dashboard guide (K2UC dashboard). All 15 are interior listings, so they are in /sitemap-interior.xml.
- Local checks: searches "glove box" 3, "a pillar trim" 2, "sun visor" 2, "floor carpet" 2, "scuff plates" 2, "escalade 2017 dashboard" 3, "tahoe 2016 dashboard" 3, "wrangler jl dashboard" 1; 15 new pages 200, one H1, titles ≤ 65, canonical OK, no Product markup; 381 internal links 200. deploy-ci (local D1): 15 new, then 0.

## 2026-12-21 — weekly review (search_log, part_requests and quotes, last 8 days)
- Data: 13 distinct searches (17 searches); 9 with 0 results; 0 part requests; 1 quote (Ram 2500 facelift conversion kit: Laramie/Limited headlamps and grille surround, unpainted; already listed).
- Fixed (catalog 19,973 → 20,146 rows, +173 listings; no listing renamed or removed):
  - "2015 lexus ls460 ls600h awd front forward & rearward control arm" (US, 0): the Lexus LS XF40 (2007–2017 model years, LS 460 / LS 600h) was missing. Added LS XF40 (lite, air awd) with engines 1UR-FSE (4.6L V8) and 2UR-FSE (5.0L V8 hybrid): 34 vehicle listings + 2 × 15 engine listings. Search now reads Lexus badges with the engine number ("ls460", "ls 600h", "rx350" → the model) and drops drivetrain words (awd, rwd, fwd, 2wd); SYN front control arm set + "forward rearward lower upper wishbone a-arm". Now 2 results (LS XF40 and XF50 front control arm sets).
  - "fourchette sélecteur de vitesse 5eme et marche arrière pour kia sorento 2008" (x2) and "fourchette transmission manuel kia sorento 2008" (same country, 0): the first-generation Kia Sorento BL (2002–2009) was missing. Added Sorento BL (lite, awd, "classic" so no screen/sensor/camera listings) with engines G4JS 2.4, G6CU 3.5 V6, G6DB 3.3 V6, G6DA 3.8 V6, D4CB 2.5 CRDi (port-injected petrols get no high-pressure fuel pump listing; the timing-belt G4JS and G6CU get no timing chain kit). New part type gearbox-shift-fork (tier 9, listed only as individual listings) and one listing: Kia Sorento BL Manual Transmission Shift Fork (5th / Reverse) (no part number). Search now folds accents (é → e). Both searches now return that listing.
  - "2025 chevrolet suburban complete interior conversion kit" (x2, US, 0): SYN dashboard upgrade kit + "complete interior conversion kit". Now 1 result: Chevrolet Suburban T1XX Dashboard & Infotainment Upgrade Kit (T1XX covers 2021 on).
  - "front head light 2020 ram" (US, 0): SYN headlight + "head light front". Now 12 results incl. Ram 1500 DT headlights (left/right).
- Facts checked: Lexus LS XF40 production 2006–2017 (2007–2017 model years), 1UR-FSE LS 460 / 2UR-FSE LS 600h, AWD on LS 600h and USF45/46 LS 460 AWD (Wikipedia Lexus LS XF40); Kia Sorento first generation 2002–2009, 3.5 V6 at launch, 3.3 and 3.8 Lambda V6 from the 2007 update, 5-speed manual at launch, 2.5 diesel (Wikipedia Kia Sorento; cars-data.com Sorento BL; engine codes G4JS, G6CU, G6DB, D4CB from avtotachki.com Kia Sorento engines; G6DA = Hyundai Lambda 3.8).
- Not added: "300sd" (1 search, 1 country) — Mercedes W126 300SD (1981–85) / W140 (1994) classic diesel; needs the W126 generation plus a "300sd"-style badge reading; revisit if repeated. VINs "sal1l9e98sa461136" (x2, Land Rover), "jthcl5efxf5024394" (Lexus LS 460, same visitor as the control-arm search, now covered) and "1n6aa1e55hn541245" (Nissan Titan, again) — vehicle identifiers, no part named; VIN lookup is not offered in search. "engine harness 2019 chevy silverado" returned 8 results (met).
- Rejected: none.
- deploy-ci (local D1, from last week's seed): 173 new, 0 removed, 1,008 changed (search text from the SYN additions), then 0/0/0.
- Local checks: 173 new /part/ pages 200, one H1, titles ≤ 65, descriptions in range, canonical OK, no Product markup, no banned wording.

## 2026-12-28 — weekly review (search_log, part_requests and quotes, last 8 days)
- Data: 7 distinct searches (8 searches, 4 countries); 3 with 0 results; 0 part requests, 0 quotes.
- Fixed (wording, no new listings; catalog stays 20,146):
  - "radio" (DK, 1 result): SYN infotainment head unit + "radio stereo car stereo head unit". "radio", "car stereo" and "head unit" now list the infotainment head units (e.g. Audi A4 B9, A6 C7/C8, Q5 head units).
- Not added: "ags-q-261215-8gd8" (US) — a visitor typed their own quote reference into the catalog search (not a part; quotes are answered by email); "wddkj5kb4cf 164358" (US) — a VIN (Mercedes-Benz), no part named, VIN lookup not offered; "international" (DE) — too vague (brand or shipping wording), not repeated.
- Met: "vr38det" 18, "supercharger" 7, "jeep wrangler jk" 93.
- Rejected: none.
- deploy-ci (local D1): 0 new, 0 removed, 0 changed after the local reseed, then 0/0/0. Local preview: /parts?q=radio, car stereo, head unit return head-unit listings.
