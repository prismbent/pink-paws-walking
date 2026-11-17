import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { OfferBadge } from "@/components/site/offer-badge";
import { bookHrefFor, business, services } from "@/lib/business";
import { dogs } from "@/lib/dogs";

/** Which client pup illustrates each service. */
const photoFor: Record<string, string> = {
  "individual-walks": "Bo",
  "pack-walks": "The pack",
  hiking: "Atticus",
  "pet-visits": "Grace",
  "overnight-sitting": "Cassie",
};

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    const service = services.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { service };
  },
  head: ({ loaderData }) => {
    const s = loaderData?.service;
    if (!s) return { meta: [{ title: "Service not found — Dog Nerds" }, { name: "robots", content: "noindex" }] };
    const price = s.options.map((o) => `$${o.price} ${o.label}`).join(", ");
    const title = `${s.name} — Dog Nerds`;
    return {
      meta: [
        { title },
        { name: "description", content: `${s.description} ${price}.` },
        { property: "og:title", content: title },
        { property: "og:description", content: `${s.name}: ${price}. ${business.offer}` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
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
  const photo = dogs.find((d) => d.name === photoFor[s.slug]);
  const bookHref = bookHrefFor(s);

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16 md:pt-16">
        <div>
          <Link to="/services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" /> All services
          </Link>
          <h1 className="wordmark mt-6 text-6xl md:text-8xl">{s.name}</h1>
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
            <img src={photo.src} alt={photo.name} className="aspect-[4/5] w-full rounded-2xl object-cover" />
            <figcaption className="mt-2 text-sm font-bold uppercase tracking-wide">{photo.name}</figcaption>
          </figure>
        )}
      </section>

      <CtaBand />
    </>
  );
}
