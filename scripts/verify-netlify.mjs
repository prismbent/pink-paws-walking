import { readFile, access, readdir } from "node:fs/promises";
import { resolve } from "node:path";

// Runs after Netlify's build, not in the app runtime. Fail rather than deploy an empty shell.
const inventory = await readFile("src/lib/business.ts", "utf8");
const slugs = [...inventory.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
const staticPaths = [];
for (const file of await readdir("src/routes")) {
  if (!/\.tsx?$/.test(file)) continue;
  const source = await readFile(resolve("src/routes", file), "utf8");
  if (!/staticData:\s*\{\s*sitemap:\s*true\s*\}/.test(source)) continue;
  const id = /createFileRoute\(["']([^"']+)["']\)/.exec(source)?.[1];
  if (id && !id.includes("$")) staticPaths.push(id);
}
const paths = [...staticPaths, ...slugs.map((slug) => `/services/${slug}`)];
const robots = await readFile("dist/client/robots.txt", "utf8");
const sitemapUrl = /^Sitemap:\s*(https:\/\/\S+)$/m.exec(robots)?.[1];
if (!sitemapUrl) throw new Error("robots.txt has no absolute HTTPS sitemap URL");
const origin = new URL(sitemapUrl).origin;
if (sitemapUrl !== `${origin}/sitemap.xml`) throw new Error("robots.txt points to the wrong sitemap path");
const configuredOrigin = process.env["VITE_SITE_URL"]?.replace(/\/$/, "");
if (configuredOrigin && configuredOrigin !== origin) throw new Error("robots.txt does not match the deployment domain");
for (const path of paths) {
  const filename = resolve("dist/client", `.${path}`, "index.html");
  const html = await readFile(filename, "utf8");
  for (const pattern of [/<h1[\s>]/, /<title>[^<]+<\/title>/, /name="description"/, /rel="canonical"/, /application\/ld\+json/]) {
    if (!pattern.test(html)) throw new Error(`Missing initial HTML SEO/content in ${path}: ${pattern}`);
  }
  if (html.includes("/__l5e/assets-v1/")) throw new Error(`Hosting-dependent media remains in ${path}`);
  if (!html.includes(`${origin}${path}`)) throw new Error(`Production origin is missing from ${path}`);
}
await access(".netlify/functions-internal/server/server.mjs");
console.log(`Verified ${paths.length} prerendered pages, production robots, portable media and the Netlify SSR function.`);