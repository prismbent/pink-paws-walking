import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CtaBand } from "@/components/site/cta-band";
import { DogMark } from "@/components/site/dog-mark";
import { OfferBadge } from "@/components/site/offer-badge";
import { business, services } from "@/lib/business";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Prices — Dog Nerds" },
      {
        name: "description",
        content: "Individual walks from $32, pack walks, weekend hikes, pet visits and overnight sitting. First service free.",
      },
      { property: "og:title", content: "Services & Prices — Dog Nerds" },
      { property: "og:description", content: "Walks, hikes, pet visits and overnight sitting. First service free." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-8 pt-16 md:pt-24">
        <DogMark draw className="mx-auto mb-6 block size-32 text-primary md:size-40" />
        <p className="eyebrow">Services & prices</p>
        <h1 className="wordmark mt-4 text-6xl md:text-8xl">Services</h1>
        <OfferBadge className="mt-6" />
      </section>

      <section className="mx-auto max-w-4xl px-6 py-8">
        {services.map((s) => (
          <article key={s.slug} className="grid gap-6 border-t border-border py-10 md:grid-cols-[1fr_auto] md:gap-12">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">{s.name}</h2>
              {s.note && <p className="mt-1 text-sm font-semibold text-primary-deep">{s.note}</p>}
              <p className="mt-3 max-w-xl text-muted-foreground">{s.description}</p>
              <Link
                to="/services/$slug"
                params={{ slug: s.slug }}
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary-deep hover:underline"
              >
                More details <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="space-y-2 md:min-w-48 md:text-right">
              {s.options.map((o) => (
                <p key={o.label} className="flex items-baseline justify-between gap-4 md:justify-end">
                  <span className="text-sm text-muted-foreground">{o.label}</span>
                  <span className="font-display text-3xl tabular-nums">${o.price}</span>
                </p>
              ))}
              {s.extraDog !== undefined && (
                <p className="text-sm text-muted-foreground">Each additional dog: ${s.extraDog}</p>
              )}
            </div>
          </article>
        ))}
      </section>

      <CtaBand />
    </>
  );
}
