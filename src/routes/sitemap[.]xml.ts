import { createFileRoute } from "@tanstack/react-router";
import { CATALOGUE_DATE } from "@/lib/taxonomy";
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
        const maps = ["/sitemap-pages.xml", "/sitemap-interior.xml"];
        const body = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${maps
          .map((p) => `<sitemap><loc>${base}${p}</loc><lastmod>${CATALOGUE_DATE}</lastmod></sitemap>`)
          .join("")}</sitemapindex>`;
        return new Response(body, { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
