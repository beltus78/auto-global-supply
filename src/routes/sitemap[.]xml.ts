import { createFileRoute } from "@tanstack/react-router";
import { CATALOGUE_DATE } from "@/lib/taxonomy";
import { GUIDES } from "@/content/guides";
import { BUSINESS } from "@/lib/business";

// Sitemap index (owner, Dec 2026): Google is pointed at the pages that matter most for US rankings.
// /sitemap-pages.xml = static pages, categories, brands, dashboard/interior hubs and guides.
// /sitemap-interior.xml = interior listings (dashboards, seats, trim...).
// Other /part/ pages stay live and linked from the site, but are not listed here.
export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const base = BUSINESS.website.replace(/\/$/, "");
        // Each child's lastmod is the newest lastmod inside it (guides carry their own published/updated dates).
        const pagesDate = GUIDES.reduce((d, g) => {
          const x = g.updated ?? g.published;
          return x > d ? x : d;
        }, CATALOGUE_DATE);
        const maps: [string, string][] = [["/sitemap-pages.xml", pagesDate], ["/sitemap-interior.xml", CATALOGUE_DATE]];
        const body = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${maps
          .map(([p, d]) => `<sitemap><loc>${base}${p}</loc><lastmod>${d}</lastmod></sitemap>`)
          .join("")}</sitemapindex>`;
        return new Response(body, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
