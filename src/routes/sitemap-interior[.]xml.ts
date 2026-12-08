import { createFileRoute } from "@tanstack/react-router";
import { sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { CATALOGUE_DATE } from "@/lib/taxonomy";
import { BUSINESS } from "@/lib/business";

export const Route = createFileRoute("/sitemap-interior.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const { ITEMS } = await import("@/lib/catalog-index.server");
        const entries: SitemapEntry[] = ITEMS.filter((i) => i.cat === "interior").map((i) => ({ path: `/part/${i.slug}`, lastmod: CATALOGUE_DATE }));
        return new Response(sitemapXML(BUSINESS.website, entries), { headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});
