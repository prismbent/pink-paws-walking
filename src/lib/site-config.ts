import { business, owner, services, startingPrice, type Service } from "./business";
import { defaultSiteUrl, normalizeSiteUrl } from "./site-origin";
export { normalizeSiteUrl } from "./site-origin";

/** Public, build-time settings. No credentials belong here. */
export const siteConfig = {
  url: normalizeSiteUrl(import.meta.env["VITE_SITE_URL"] || defaultSiteUrl),
  googleVerification: import.meta.env["VITE_GOOGLE_SITE_VERIFICATION"] || "",
  noindex: import.meta.env["VITE_ROBOTS_NOINDEX"] === "true",
  locale: "en_US",
  language: "en",
};

export const absoluteUrl = (path: string) => new URL(path, `${siteConfig.url}/`).href;

export const pageSeo = {
  home: {
    path: "/",
    title: `${business.name} | Dog Walking & Pet Care in Santa Monica`,
    description: `Reliable, experienced, insured dog walking and pet care in Santa Monica. Private walks, pack walks, hikes and overnight sitting. ${business.offer}`,
    image: "/images/scout-cutout-share.webp",
  },
  about: {
    path: "/about",
    title: `About ${owner.name} | ${business.name} Santa Monica Pet Care`,
    description: `Meet ${owner.name}, owner of ${business.name}: five years of hands-on experience, dog body language expertise and dog CPR training. Meet the pets we care for.`,
    image: "/images/owner-share.webp",
  },
  services: {
    path: "/services",
    title: `Dog Walking & Pet Sitting Prices | ${business.name} Santa Monica`,
    description: `Compare Santa Monica dog walking from $${startingPrice}, pack walks, weekend hikes, pet visits and overnight pet sitting. See prices and book with ${business.name}.`,
  },
  contact: {
    path: "/contact",
    title: `Book Dog Walking in Santa Monica | Contact ${business.name}`,
    description: `Book dog walking or pet care in Santa Monica with ${business.name}. Call or text ${business.phone}, or email ${business.email}. ${business.offer}`,
  },
};

export const servicePhotoNames: Record<string, string> = {
  "individual-walks": "Bo", "pack-walks": "The pack", hiking: "Atticus",
  "pet-visits": "Grace", "overnight-sitting": "Cassie",
};
export const servicePhotoFiles: Record<string, string> = {
  "individual-walks": "bo", "pack-walks": "group", hiking: "atticus",
  "pet-visits": "grace", "overnight-sitting": "cassie",
};

export function serviceSeo(service: Service) {
  const file = servicePhotoFiles[service.slug];
  const price = Math.min(...service.options.map((option) => option.price));
  const intro = `Book ${service.name.toLowerCase()} in Santa Monica with ${business.name}, from $${price}.`;
  const details = `${intro} ${service.highlights.slice(0, 2).join(". ")}.`;
  return {
    path: `/services/${service.slug}`,
    title: `${service.name} in Santa Monica | ${business.name}`,
    description: details.length <= 160 ? details : `${intro} ${service.highlights[0] ?? service.note ?? business.offer}.`,
    ...(file ? { image: `/images/${file}-share.webp` } : {}),
  };
}

export const businessSchema = {
  "@context": "https://schema.org", "@type": "LocalBusiness",
  "@id": absoluteUrl("/#business"), name: business.name, url: siteConfig.url,
  description: business.tagline, telephone: business.phoneHref.replace("tel:", ""),
  email: business.email, areaServed: business.areasServed.map((name) => ({ "@type": "City", name })),
  hasOfferCatalog: {
    "@type": "OfferCatalog", name: "Dog walking and pet care services",
    itemListElement: services.map((service) => ({
      "@type": "OfferCatalog", name: service.name,
      itemListElement: service.options.map((option) => ({
        "@type": "Offer", price: option.price, priceCurrency: "USD", description: option.label,
        url: absoluteUrl(`/services/${service.slug}`),
        itemOffered: { "@type": "Service", name: service.name },
      })),
    })),
  },
};