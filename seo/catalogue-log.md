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
