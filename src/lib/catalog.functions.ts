import { createServerFn } from "@tanstack/react-start";
import { queryOptions } from "@tanstack/react-query";
import { z } from "zod";
import { findVehicles, vehicleBy, type ProductRow } from "./taxonomy";

const COLS = "slug,sku,name,cat,ptype,make,veh,eng,gbx,side,image";
export const PAGE_SIZE = 30;

const slug = z.string().max(80).regex(/^[a-z0-9.\- ]*$/i).optional();
export const searchSchema = z.object({
  q: z.string().max(120).optional(),
  category: slug,
  make: slug,
  model: slug,
  gen: slug,
  engine: z.string().max(40).optional(),
  part: slug,
  page: z.number().int().min(1).max(500).optional(),
});
export type CatalogueSearch = z.infer<typeof searchSchema>;

// Common misspellings and nicknames typed into the catalog search (search log, Dec 2026: "bentely"
// found 0 results while "bentley" found 513). Keys are single typed words; values replace them.
const TYPOS: Record<string, string> = {
  bentely: "bentley", bently: "bentley", bentlee: "bentley",
  mercedez: "mercedes", mercades: "mercedes", mersedes: "mercedes",
  porshe: "porsche", porche: "porsche", porsh: "porsche",
  lamborgini: "lamborghini", lamborghine: "lamborghini", lambo: "lamborghini",
  maserrati: "maserati", masserati: "maserati", maseratti: "maserati",
  rollsroyce: "rolls-royce", "rolls-roys": "rolls-royce", roys: "royce",
  rangerover: "range rover", landrover: "land rover",
  volkswagon: "volkswagen", vw: "volkswagen",
  chevy: "chevrolet", chevorlet: "chevrolet", chevrolette: "chevrolet",
  cadilac: "cadillac", caddilac: "cadillac",
  hyundia: "hyundai", hundai: "hyundai", huyndai: "hyundai",
  nissian: "nissan", toyta: "toyota", toyoto: "toyota",
  jaguer: "jaguar", jagaur: "jaguar", lexsus: "lexus", lincon: "lincoln", telsa: "tesla",
  dashbaord: "dashboard", dasboard: "dashboard", dashbord: "dashboard", dashborad: "dashboard",
  stearing: "steering", steeringwheel: "steering wheel", transmision: "transmission", tranmission: "transmission",
  infotaiment: "infotainment", instrumentcluster: "instrument cluster",
  schermo: "screen",
};

// Filler words in sentence-style searches ("front and rear seats for s 550 mercedes benz 2014", search log
// Dec 2026, 0 results): every word must match, so these are dropped. Model years are dropped too when other
// words remain, because listings carry generation codes, not years.
// Drivetrain words ("awd", "rwd"...) are dropped too: listings carry the generation, not the drive layout.
const STOP = new Set(["a", "an", "and", "the", "for", "of", "to", "with", "on", "in", "my", "need", "looking", "awd", "rwd", "fwd", "2wd"]);
const YEAR = /^(19[5-9]\d|20[0-4]\d)$/;

function tokens(q?: string) {
  return (q ?? "")
    .toLowerCase()
    // accents typed in other languages ("sélecteur", "arrière") -> plain letters, so the word still matches
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9.\- ]+/g, " ")
    .split(/\s+/)
    .map((w) => TYPOS[w] ?? w)
    .join(" ")
    // Mercedes model names typed the French/Italian or German way: "classe v", "v klasse" -> "v-class"
    .replace(/\bclasse\s+([a-z]{1,3})\b/g, "$1-class")
    .replace(/\b([a-z]{1,3})[\s-]?klasse\b/g, "$1-class")
    // Mercedes badges typed with the engine number: "s 550", "s550", "e350", "c 300", "g550" -> "s-class" etc.
    .replace(/\b([abcegs])\s?\d{3}[a-z]?\b/g, "$1-class")
    // Lexus badges typed with the engine number: "ls460", "ls 600h", "gx 460", "rx350" -> the model name
    .replace(/\b(ls|gs|is|es|rx|gx|lx)\s?\d{3}[a-z]{0,2}\b/g, "$1")
    .split(/\s+/)
    .map((w) => w.replace(/^[.\-]+|[.\-]+$/g, ""))
    .filter((w) => w && !STOP.has(w))
    .filter((w, _i, all) => !YEAR.test(w) || all.every((x) => YEAR.test(x)))
    .slice(0, 8);
}

export const searchCatalogue = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => searchSchema.parse(d ?? {}))
  .handler(async ({ data: s }) => {
    const { ITEMS, matcher, rowsFor } = await import("./catalog-index.server");
    const page = s.page ?? 1;
    let pool = ITEMS;
    const words = tokens(s.q);
    if (words.length) {
      // Text search reads D1 once (slugs only, full synonym/fitment search text). If D1 is unavailable,
      // fall back to matching names, SKUs, part numbers and vehicle names from the bundled index.
      try {
        const { getDb } = await import("./env.server");
        const { results } = await getDb()
          .prepare(`SELECT slug FROM products WHERE ${words.map(() => "search LIKE ?").join(" AND ")}`)
          .bind(...words.map((w) => `%${w}%`))
          .all<{ slug: string }>();
        const hit = new Set(results.map((r) => r.slug));
        pool = ITEMS.filter((i) => hit.has(i.slug));
      } catch (e) {
        console.error("search fell back to index", e);
        const { haystack } = await import("./catalog-index.server");
        pool = ITEMS.filter((i) => words.every((w) => haystack(i).includes(w)));
      }
    }
    const all = pool.filter(matcher(s));
    const categories: Record<string, number> = {};
    for (const i of pool.filter(matcher(s, true))) categories[i.cat] = (categories[i.cat] ?? 0) + 1;
    const slugs = all.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map((i) => i.slug);
    return { items: await rowsFor(slugs), total: all.length, categories, page };
  });

export const catalogueQuery = (s: CatalogueSearch) =>
  queryOptions({ queryKey: ["catalogue", s], queryFn: () => searchCatalogue({ data: s }), staleTime: 60_000 });

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ slug: z.string().min(1).max(160) }).parse(d))
  .handler(async ({ data }) => {
    const { BY_SLUG, toRow, relatedSlugs, rowsFor } = await import("./catalog-index.server");
    const item = BY_SLUG.get(data.slug);
    if (!item) return null;
    const [product] = await rowsFor([item.slug]);
    const related = await rowsFor(relatedSlugs(item));
    return { product: product ?? toRow(item), related };
  });

export const productQuery = (slug: string) => queryOptions({ queryKey: ["product", slug], queryFn: () => getProduct({ data: { slug } }), staleTime: 300_000 });

/** Most requested listings for the home page and brand pages. */
export const getFeatured = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ make: slug, category: slug, limit: z.number().int().min(1).max(24).optional() }).parse(d ?? {}))
  .handler(async ({ data }) => {
    const { ITEMS, rowsFor } = await import("./catalog-index.server");
    // spread the selection: one listing per part type, and at most two per brand site-wide
    const limit = data.limit ?? 12;
    const picked: string[] = [];
    const types = new Set<string>();
    const makes = new Map<string, number>();
    for (const i of ITEMS) {
      if (data.make && !i.makes.includes(data.make)) continue;
      if (data.category && i.cat !== data.category) continue;
      if (types.has(i.ptype) || (!data.make && (makes.get(i.make) ?? 0) >= 2)) continue;
      types.add(i.ptype);
      makes.set(i.make, (makes.get(i.make) ?? 0) + 1);
      picked.push(i.slug);
      if (picked.length >= limit) break;
    }
    return rowsFor(picked);
  });

export const featuredQuery = (o: { make?: string; category?: string; limit?: number } = {}) =>
  queryOptions({ queryKey: ["featured", o], queryFn: () => getFeatured({ data: o }), staleTime: 300_000 });

/** Listings of a set of part types, with counts by make and type. Feeds the dashboard and interior hubs. */
export const getHub = createServerFn({ method: "GET" })
  .inputValidator((d: unknown) => z.object({ types: z.array(z.string().max(60)).min(1).max(20), make: slug, limit: z.number().int().min(1).max(600).optional() }).parse(d))
  .handler(async ({ data }) => {
    const { ITEMS, rowsFor } = await import("./catalog-index.server");
    const types = new Set(data.types);
    const inTypes = ITEMS.filter((i) => types.has(i.ptype));
    const byMake: Record<string, number> = {};
    for (const i of inTypes) byMake[i.make] = (byMake[i.make] ?? 0) + 1;
    const scoped = data.make ? inTypes.filter((i) => i.make === data.make) : inTypes;
    const byType: Record<string, number> = {};
    for (const i of scoped) byType[i.ptype] = (byType[i.ptype] ?? 0) + 1;
    // vehicle|part type -> slug, for the model table on brand pages (no D1 needed)
    const slots: Record<string, string> = {};
    if (data.make) for (const i of scoped) if (i.veh) slots[`${i.veh}|${i.ptype}`] ??= i.slug;
    const items = await rowsFor(scoped.slice(0, Math.min(data.limit ?? 24, 60)).map((i) => i.slug));
    return { items, byMake, byType, slots, total: scoped.length };
  });

export const hubQuery = (o: { types: string[]; make?: string; limit?: number }) => queryOptions({ queryKey: ["hub", o], queryFn: () => getHub({ data: o }), staleTime: 300_000 });
