import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { DogMark } from "@/components/site/dog-mark";
import { business, services } from "@/lib/business";
import { dogs } from "@/lib/dogs";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dog Nerds — Professional Pet Care Services" },
      {
        name: "description",
        content:
          "Reliable, experienced, insured pet care: individual and pack walks, weekend hikes, pet visits and overnight sitting. First service free.",
      },
      { property: "og:title", content: "Dog Nerds — Professional Pet Care Services" },
      { property: "og:description", content: "Reliable. Experienced. Insured. Your first service is free." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Above the fold — intentionally minimal */}
      <section className="flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center bg-primary px-6 pb-10 text-center text-primary-foreground">
        <div className="animate-rise flex flex-col items-center">
          <DogMark draw className="animate-wiggle size-40 md:size-56" />
          <h1 className="wordmark mt-5 text-7xl md:text-9xl">{business.name}</h1>
          <p className="mt-4 text-lg text-primary-foreground/70 md:text-xl">{business.tagline}</p>
          <p className="eyebrow mt-2 text-primary-foreground/60">{business.values.join("  ·  ")}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button asChild variant="ink" size="xl">
              <a href={business.bookHref}>Book now</a>
            </Button>
            <Button asChild variant="soft" size="xl">
              <Link to="/services">Services</Link>
            </Button>
          </div>
          <p className="mt-6 text-sm font-medium">{business.offer}</p>
        </div>
      </section>

      {/* Services, at a glance */}
      <section className="mx-auto max-w-4xl px-6 py-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold md:text-4xl">Services</h2>
          <Link to="/services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            Details <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-8 border-t border-border">
          {services.map((s) => (
            <li key={s.slug} className="flex items-baseline justify-between gap-6 border-b border-border py-5">
              <div>
                <p className="text-lg font-semibold">{s.name}</p>
                <p className="text-sm text-muted-foreground">
                  {s.options.map((o) => o.label).join(" / ")}
                  {s.note ? ` · ${s.note}` : ""}
                </p>
              </div>
              <p className="font-display text-2xl tabular-nums">
                {s.options.map((o) => `$${o.price}`).join(" / ")}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Family */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold md:text-4xl">The Dog Nerds family</h2>
        </div>
        <div className="mt-8 overflow-hidden pb-4">
          <div className="animate-marquee flex w-max gap-4 px-6">
            {[...dogs, ...dogs].map((d, i) => (
              <figure key={`${d.name}-${i}`} className="w-44 shrink-0 md:w-52" aria-hidden={i >= dogs.length}>
                <img src={d.src} alt={d.name} loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover" />
                <figcaption className="mt-2 text-sm font-bold uppercase tracking-wide">{d.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
