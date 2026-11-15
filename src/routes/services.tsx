import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { services } from "@/lib/business";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services & Prices — Petal & Paws Dog Walking" },
      { name: "description", content: "Quick strolls, park adventures, pack walks and puppy visits. Simple, honest pricing." },
      { property: "og:title", content: "Services & Prices — Petal & Paws" },
      { property: "og:description", content: "Dog walks from $22. Compare our walks and puppy visits." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-blush">
        <div className="mx-auto max-w-6xl px-5 pb-12 pt-16 text-center md:pt-24">
          <p className="eyebrow">Services & prices</p>
          <h1 className="text-balance-tight mx-auto mt-5 max-w-3xl text-5xl font-semibold md:text-6xl">
            Simple pricing, endless tail wags.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
            Every walk includes a photo update. Weekly plans save 10%.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <article
              key={s.name}
              className={
                s.featured
                  ? "relative flex flex-col rounded-3xl bg-gradient-brand p-7 text-primary-foreground shadow-brand"
                  : "flex flex-col rounded-3xl border border-border bg-card p-7"
              }
            >
              {s.featured && (
                <span className="absolute -top-3 left-7 rounded-full bg-plum px-3 py-1 text-xs font-semibold text-plum-foreground">
                  Most loved
                </span>
              )}
              <p className={s.featured ? "text-sm font-semibold opacity-85" : "text-sm font-semibold text-muted-foreground"}>
                {s.duration}
              </p>
              <h2 className="mt-1 text-2xl font-semibold">{s.name}</h2>
              <p className="mt-4">
                <span className="font-display text-5xl font-semibold">${s.price}</span>
                <span className="ml-1 text-sm opacity-75">{s.unit}</span>
              </p>
              <p className={s.featured ? "mt-4 text-sm opacity-90" : "mt-4 text-sm text-muted-foreground"}>{s.description}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {s.perks.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <Check className={s.featured ? "size-4" : "size-4 text-primary"} /> {p}
                  </li>
                ))}
              </ul>
              <Button asChild variant={s.featured ? "soft" : "hero"} size="lg" className="mt-8 w-full">
                <Link to="/contact">Book {s.name}</Link>
              </Button>
            </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
