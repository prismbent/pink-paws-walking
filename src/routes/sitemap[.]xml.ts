import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { services } from "@/lib/business";
import { siteConfig } from "@/lib/site-config";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        const routeId = "/services_/$slug";
        if (isSitemapRouteIncluded(router.routesById[routeId])) {
          for (const service of services) {
            const location = router.buildLocation({ to: "/services/$slug", params: { slug: service.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, routeId);
            if (path) entries.push({ path });
          }
        }
        if (!entries.length) return new Response("No public pages in sitemap", { status: 404 });
        return new Response(sitemapXML(siteConfig.url, entries), {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});