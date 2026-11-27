# Dog Nerds — production SEO and Netlify deployment

## Implementation summary

- TanStack Start + React with Vite, **not a client-only SPA**. The standalone Netlify configuration uses the official TanStack plugin and Nitro's Netlify function adapter, without the Lovable configuration package or managed hosting at runtime.
- All nine public pages have distinct, locally relevant titles/descriptions, self-referencing absolute canonicals, Open Graph and Twitter metadata. Image-bearing pages have 1200×630 social renditions of the same displayed photos.
- JSON-LD includes WebSite, LocalBusiness with the real contact/service catalog, WebPage/AboutPage/ContactPage/CollectionPage, Service and BreadcrumbList. No invented address, hours, ratings or reviews.
- Semantic headings, descriptive image alternatives and service-specific accessible link labels preserve the existing visible wording and appearance. Internal links remain real crawlable anchors.
- Photos are committed, self-hosted WebP assets with small-screen renditions, explicit dimensions, lazy decoding/loading below the fold and high-priority Scout loading. Scout's cut-out drops from about 720 KB to 86 KB. Original framing/transparency and all existing styling and animations are retained.
- Public pages are prerendered at build time. The Netlify SSR function handles remaining requests, including the automatically generated `/sitemap.xml`, unknown paths and missing service slugs. Both missing-page cases return HTTP 404; there is no `/index.html` catch-all that creates soft 404s.
- `/sitemap.xml` discovers static routes through the router and expands the real service collection. No build-time/current-date `lastmod` values are fabricated. Robots preserves all existing crawler blocks and gets its production sitemap URL during the build.
- Netlify deploy previews/branch deployments are `noindex`; production is indexable. Caching headers cover photos and hashed assets. These are performance improvements, not a guarantee of a particular Core Web Vitals score.

## Central settings

| Setting | Location |
| --- | --- |
| Business, owner, contact details, service area and prices | `src/lib/business.ts` |
| Production origin and URL validation | `src/lib/site-origin.ts` (default `https://nerds4dogs.com`) |
| Page metadata, service photo mapping, site URL overrides, locale | `src/lib/site-config.ts` |
| Head/schema generation | `src/lib/seo.ts` |
| Image dimensions and responsive renditions | `src/lib/images.ts` |
| Public-route eligibility | Each route's required `staticData.sitemap` |
| Independent deployment/build/cache settings | `vite.netlify.config.ts`, `netlify.toml` |

## Manual deployment steps

1. Connect this repository to your GitHub account using the project's GitHub integration, then import that repository into Netlify. No repository or Netlify account has been connected by this code change.
2. The confirmed primary domain is **`https://nerds4dogs.com`**, registered through Squarespace. It is configured centrally already. An optional Netlify **`VITE_SITE_URL`** environment variable overrides this for a future domain change; use an HTTPS origin with no path. Keep the custom domain as the canonical origin, not the temporary `*.netlify.app` address.
3. Netlify reads `netlify.toml`: Node 22, command `npm run build:netlify`, publish directory `dist/client`. The repository uses `bun.lock`; enable Netlify's Bun dependency installation if auto-detection does not select it. Outside Netlify, run `bun install --frozen-lockfile` first. Do not replace the standalone build command with the editor's `npm run build`.
4. In Netlify, add **nerds4dogs.com** as a custom domain and select the non-www host as primary. You can keep domain registration and DNS management at Squarespace: open its domain DNS settings and use **the exact external DNS records shown in Netlify's domain setup**. Point `www` to the assigned Netlify site using its indicated CNAME; point the apex (`@`) using the records Netlify provides for external DNS. Do not guess or hardcode an IP address. Remove only conflicting web-hosting A/AAAA/CNAME records; preserve MX, email TXT, verification and other unrelated records. After propagation, confirm Netlify has issued HTTPS and redirects www to the primary host. Changing DNS disconnects the old website, so wait until the Netlify site is ready. No domain transfer is needed, and there is no reason to change the site's public address to the Netlify subdomain.
5. For Google Search Console, either verify the **nerds4dogs.com** Domain property with Google's DNS TXT record in Squarespace (recommended), or set **`VITE_GOOGLE_SITE_VERIFICATION`** to Google's HTML-tag verification token for the `https://nerds4dogs.com/` URL-prefix property, then redeploy and click Verify. This is a public verification token, not a secret. Submit **`https://nerds4dogs.com/sitemap.xml`** after the site is live.
6. Review the first Netlify deploy logs. The post-build check must confirm all public HTML files, production robots settings, local media references and the SSR function before deployment succeeds. Nitro generates its own function routing; no hosting rewrites are required in source.
7. On the deployed domain, check `/`, `/about`, `/contact`, `/services`, all five `/services/...` pages, `/sitemap.xml`, `/robots.txt` and photo URLs. Confirm `/not-a-page` and `/services/not-a-service` return **404**, not 200, and valid routes return 200 when opened directly or refreshed.
8. Inspect View Source, test social previews and Google's Rich Results Test, then run PageSpeed Insights on mobile and desktop. Field Core Web Vitals need real production traffic; check them later in Search Console. The standalone Netlify build and live Netlify response behavior still require confirmation in your Netlify account.

## Maintenance and tests

`bun run test` checks business facts, URL validation, public sitemap/prerender parity and service structured-data prices. Add public static routes with `staticData: { sitemap: true }`; the build discovers them automatically. A new dynamic route requires an explicit content expansion in both the build inventory and sitemap handler; unknown dynamic routes fail the build rather than silently shipping empty pages.

`npm run build:netlify` prerenders the pages and runs `scripts/verify-netlify.mjs`. No authenticated or visitor-specific data may be added to prerendered pages. Existing CDN pointer files remain only for historical deployments; current pages do not request Lovable's asset proxy.

Changing the production domain, metadata or verification token requires a new Netlify deploy; it does not modify an already deployed site. Changes on Lovable's separate published URL likewise require a new Lovable publish.
