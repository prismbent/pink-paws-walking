import { describe, expect, it } from "vitest";
import { getRouter } from "@/router";
import { services } from "@/lib/business";
import { normalizeSiteUrl, pageSeo, serviceSeo, siteConfig } from "@/lib/site-config";
import { seoHead, serviceSchema } from "@/lib/seo";
import { sitemapStaticPaths, sitemapPathForLocation, sitemapXML, isSitemapRouteIncluded } from "@/lib/sitemap";
import { publicPrerenderPages } from "../../build/site-build";

describe("Production URL configuration", () => {
  it("normalizes an absolute production HTTPS origin", () => {
    expect(normalizeSiteUrl("https://nerds4dogs.com/")).toBe("https://nerds4dogs.com");
  });
  it("rejects insecure origins, paths, credentials, queries and fragments", () => {
    for (const value of ["http://nerds4dogs.com", "https://nerds4dogs.com/about", "https://user:password@nerds4dogs.com", "https://nerds4dogs.com/?a=b", "https://nerds4dogs.com/#about"]) {
      expect(() => normalizeSiteUrl(value)).toThrow();
    }
  });
  it("self-references every public page without duplicate titles or descriptions", () => {
    const pages = [...Object.values(pageSeo), ...services.map(serviceSeo)];
    expect(new Set(pages.map((page) => page.title)).size).toBe(pages.length);
    expect(new Set(pages.map((page) => page.description)).size).toBe(pages.length);
    for (const page of pages) {
      const head = seoHead(page);
      expect(head.links[0]?.href).toBe(`${siteConfig.url}${page.path}`);
      expect(head.meta.find((meta) => meta.property === "og:url")?.content).toBe(`${siteConfig.url}${page.path}`);
    }
  });
});

describe("Public sitemap and prerender inventory", () => {
  it("includes all public routes and all five services, but not missing pages or the sitemap itself", () => {
    const router = getRouter();
    const paths = sitemapStaticPaths(router);
    expect(paths).toEqual(["/", "/about", "/contact", "/services"]);
    for (const service of services) {
      const location = router.buildLocation({ to: "/services/$slug", params: { slug: service.slug } });
      const path = sitemapPathForLocation(router, location, "/services_/$slug");
      expect(path).toBe(`/services/${service.slug}`);
      if (path) paths.push(path);
    }
    expect(publicPrerenderPages().map((page) => page.path).sort()).toEqual(paths.sort());
    expect(isSitemapRouteIncluded(router.routesById["/sitemap.xml"])).toBe(false);
    expect(sitemapPathForLocation(router, { pathname: "/missing-page", publicHref: "/missing-page" }, "/")).toBeUndefined();
  });
  it("omits fabricated lastmod dates and de-duplicates URLs", () => {
    const xml = sitemapXML("https://nerds4dogs.com", [{ path: "/" }, { path: "/" }, { path: "/about" }]);
    expect(xml.match(/<url>/g)?.length).toBe(2);
    expect(xml).not.toContain("<lastmod>");
    expect(() => sitemapXML("https://nerds4dogs.com", [{ path: "//other.example" }])).toThrow();
  });
});

describe("Service structured data", () => {
  it("uses the real prices from the business catalog", () => {
    const hiking = services.find((service) => service.slug === "hiking");
    if (!hiking) throw new Error("Hiking service missing");
    expect(serviceSchema(hiking)["offers"]).toEqual([
      { "@type": "Offer", price: 65, priceCurrency: "USD", description: "60 minute hike", url: `${siteConfig.url}/services/hiking` },
    ]);
  });
});