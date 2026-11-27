import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import type { Plugin } from "vite";
import { services } from "../src/lib/business";

/** Same public-route decisions as the runtime sitemap, without importing app code into Vite. */
export function publicPrerenderPages() {
  const paths = readdirSync(resolve("src/routes")).flatMap((file) => {
    if (!/\.tsx?$/.test(file)) return [];
    const source = readFileSync(resolve("src/routes", file), "utf8");
    if (!/staticData:\s*\{\s*sitemap:\s*true\s*\}/.test(source)) return [];
    const routeId = /createFileRoute\(["']([^"']+)["']\)/.exec(source)?.[1];
    if (!routeId) throw new Error(`Missing route declaration in ${file}`);
    if (routeId === "/services_/$slug") return services.map((service) => `/services/${service.slug}`);
    if (routeId.includes("$")) throw new Error(`Add public records for dynamic prerender route ${routeId}`);
    return [routeId];
  });
  return [...new Set(paths)].sort().map((path) => ({ path }));
}

export function robotsPlugin(origin: string): Plugin {
  return {
    name: "dog-nerds-robots",
    generateBundle() {
      // Preserve the existing crawler-specific blocks; replace only the domain directive.
      const source = readFileSync(resolve("public/robots.txt"), "utf8").replace(/^Sitemap:.*\n?/gm, "").trim();
      this.emitFile({ type: "asset", fileName: "robots.txt", source: `${source}\n\nSitemap: ${origin}/sitemap.xml\n` });
    },
  };
}