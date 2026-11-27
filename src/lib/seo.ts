import { business, type Service } from "./business";
import { absoluteUrl, siteConfig } from "./site-config";

type PageMetadata = { path: string; title: string; description: string; image?: string };
type Schema = Record<string, unknown>;

export function seoHead(page: PageMetadata, schemas: Schema[] = []) {
  const url = absoluteUrl(page.path);
  const image = page.image ? absoluteUrl(page.image) : undefined;
  return {
    meta: [
      { title: page.title },
      { name: "description", content: page.description },
      { property: "og:title", content: page.title },
      { property: "og:description", content: page.description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: siteConfig.locale },
      { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: page.title },
      { name: "twitter:description", content: page.description },
      ...(image ? [
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: page.title },
        { name: "twitter:image", content: image },
        { name: "twitter:image:alt", content: page.title },
      ] : []),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: schemas.map((schema) => ({ type: "application/ld+json", children: JSON.stringify(schema).replace(/</g, "\\u003c") })),
  };
}

export function pageSchema(path: string, name: string, type = "WebPage"): Schema {
  return {
    "@context": "https://schema.org", "@type": type,
    "@id": absoluteUrl(`${path}#page`), url: absoluteUrl(path), name,
    isPartOf: { "@id": absoluteUrl("/#website") }, about: { "@id": absoluteUrl("/#business") },
  };
}

export function breadcrumbs(items: { path: string; name: string }[]): Schema {
  return {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.path),
    })),
  };
}

export function serviceSchema(service: Service): Schema {
  return {
    "@context": "https://schema.org", "@type": "Service",
    "@id": absoluteUrl(`/services/${service.slug}#service`), name: service.name,
    description: service.description, serviceType: service.name,
    url: absoluteUrl(`/services/${service.slug}`), provider: { "@id": absoluteUrl("/#business") },
    areaServed: business.areasServed.map((name) => ({ "@type": "City", name })),
    offers: service.options.map((option) => ({
      "@type": "Offer", price: option.price, priceCurrency: "USD", description: option.label,
      url: absoluteUrl(`/services/${service.slug}`),
    })),
  };
}