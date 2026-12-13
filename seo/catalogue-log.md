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
