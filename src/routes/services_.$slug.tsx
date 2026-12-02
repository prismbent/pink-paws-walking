import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Dog, Mountain, House, Moon, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { OfferBadge } from "@/components/site/offer-badge";
import { bookHrefFor, business, services } from "@/lib/business";
import { dogs } from "@/lib/dogs";

import { servicePhotoNames, serviceSeo } from "@/lib/site-config";
import { seoHead, serviceSchema, breadcrumbs } from "@/lib/seo";
import { PageError } from "@/components/site/page-error";

const serviceIcons: Record<string, LucideIcon> = {
  "individual-walks": Dog,
  hiking: Mountain,
  "pet-visits": House,
  "overnight-sitting": Moon,
};

function ServiceTitleIcon({ slug }: { slug: string }) {
  if (slug === "pack-walks") {
    return (
      <span aria-hidden="true" className="relative mt-3 block size-10 shrink-0 text-primary-deep md:mt-5 md:size-12">
        <Dog strokeWidth={1.5} className="absolute right-0 top-0 size-6 md:size-7" />
        <Dog strokeWidth={1.5} className="absolute bottom-0 left-0 size-7 md:size-8" />
      </span>
    );
  }
  const ServiceIcon = serviceIcons[slug] ?? Dog;
  return <ServiceIcon aria-hidden="true" strokeWidth={1.5} className="mt-3 size-8 shrink-0 text-primary-deep md:mt-5 md:size-10" />;
}

export const Route = createFileRoute("/services_/$slug")({
  staticData: { sitemap: true },
  errorComponent: PageError,
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: "Service not found — Dog Nerds" }, { name: "robots", content: "noindex" }] };
    return seoHead(serviceSeo(s), [serviceSchema(s), breadcrumbs([
      { path: "/", name: business.name }, { path: "/services", name: "Services" },
      { path: `/services/${s.slug}`, name: s.name },
    ])]);
  },
  notFoundComponent: () => (
    <section className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="wordmark text-5xl">Service not found</h1>
      <Link to="/services" className="mt-6 inline-block font-semibold text-primary-deep hover:underline">
        See all services
      </Link>
    </section>
  ),
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { service: s } = Route.useLoaderData();
  const photo = dogs.find((d) => d.name === servicePhotoNames[s.slug]);
  const bookHref = bookHrefFor(s);

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pt-16">
        <div>
          <Link to="/services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> All services
          </Link>
          <div className="mt-6 flex items-start gap-3 md:gap-4">
            <h1 className="wordmark min-w-0 text-6xl md:text-8xl">{s.name}</h1>
            <ServiceTitleIcon slug={s.slug} />
          </div>
          {s.note && <p className="mt-3 text-sm font-semibold text-primary-deep">{s.note}</p>}
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{s.description}</p>

          <ul className="mt-8 space-y-3">
            {s.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <Check className="mt-0.5 size-5 shrink-0 text-primary-deep" />
                <span>{h}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 border-t border-border">
            {s.options.map((o) => (
              <p key={o.label} className="flex items-baseline justify-between gap-4 border-b border-border py-4">
                <span className="text-muted-foreground">{o.label}</span>
                <span className="font-display text-4xl tabular-nums">${o.price}</span>
              </p>
            ))}
            {s.extraDog !== undefined && (
              <p className="flex items-baseline justify-between gap-4 border-b border-border py-4">
                <span className="text-muted-foreground">Each additional dog</span>
                <span className="font-display text-2xl tabular-nums">+${s.extraDog}</span>
              </p>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button asChild variant="ink" size="xl">
              <a href={bookHref}>Book now</a>
            </Button>
            <OfferBadge />
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            {business.serviceArea}. Questions? Call or text{" "}
            <a href={business.phoneHref} className="whitespace-nowrap font-semibold text-foreground hover:text-primary-deep">
              {business.phone}
            </a>
            .
          </p>
        </div>

        {photo && (
          <figure className="md:pt-12">
            <img src={photo.src} alt={`${photo.name}, a Dog Nerds client pictured for ${s.name.toLowerCase()}`} width={photo.width} height={photo.height} srcSet={`${photo.small} ${photo.smallWidth}w, ${photo.src} ${photo.width}w`} sizes="(min-width: 768px) 480px, calc(100vw - 48px)" decoding="async" className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm font-bold uppercase tracking-wide">{photo.name}</figcaption>
          </figure>
        )}
      </section>

      <CtaBand />
    </>
  );
}
