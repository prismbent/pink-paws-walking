import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { OfferBadge } from "@/components/site/offer-badge";
import { SparkTuner } from "@/components/site/spark-tuner";
import { DogMark } from "@/components/site/dog-mark";
import { business, services } from "@/lib/business";
import { dogs } from "@/lib/dogs";
import { images } from "@/lib/images";
import { pageSeo } from "@/lib/site-config";
import { seoHead, pageSchema } from "@/lib/seo";
const scout = images["scout-cutout"];

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => seoHead(pageSeo.home, [pageSchema("/", pageSeo.home.title)]),
  component: Index,
});

function Index() {
  return (
    <>
      {import.meta.env.DEV && <SparkTuner />}
      {/* Above the fold — giant name with Scout stepping in front of it */}
      <section className="home-splash relative isolate flex justify-center bg-primary text-primary-foreground">
        <div className="home-splash-inner relative flex w-full max-w-[1400px] flex-col px-5 md:px-8">
        <h1 className="home-wordmark wordmark animate-rise relative z-0">
          <span className="flex items-center gap-3 md:gap-5">Dog <DogMark draw className="home-dogmark shrink-0" /></span>
          <span className="block">Nerds</span>
        </h1>

          <img
            src={scout.src}
            width={scout.width}
            height={scout.height}
            fetchPriority="high"
            decoding="async"
            alt="Scout, a brown-and-white Dog Nerds client dog"
            className="home-scout animate-rise pointer-events-none absolute z-10 w-auto max-w-none object-contain drop-shadow-2xl"
            style={{ animationDelay: "0.15s" }}
          />

        <div className="home-intro relative z-20 max-w-sm">
          <p className="text-base font-medium md:text-xl">{business.tagline}</p>
          <p className="eyebrow home-values text-primary-foreground/60">{business.values.join("  ·  ")}</p>
          <div className="home-booking flex flex-wrap gap-3">
            <Button asChild variant="ink" size="xl">
              <a href={business.bookHref}>Book now</a>
            </Button>
          </div>
          <OfferBadge className="home-offer" />
        </div>
        </div>
      </section>

      {/* Services, at a glance */}
      <section className="home-services mx-auto max-w-4xl px-6 pb-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl font-semibold md:text-4xl">Services</h2>
          <Link to="/services" aria-label="View all dog walking and pet care services" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
            Details <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-8 border-t border-border">
          {services.map((s) => (
            <li key={s.slug} className="flex items-baseline justify-between gap-6 border-b border-border py-5">
              <div>
                <h3 className="text-lg font-semibold">{s.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {s.options.map((o) => o.label).join(" / ")}
                  {s.note ? ` · ${s.note}` : ""}
                </p>
              </div>
              <div className="shrink-0 text-right">
                <p className="font-display text-2xl tabular-nums">
                  {s.options.map((o) => `$${o.price}`).join(" / ")}
                </p>
                <Link
                  to="/services/$slug"
                  params={{ slug: s.slug }}
                  aria-label={`More details about ${s.name}`}
                  className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-primary-deep hover:underline"
                >
                  More details <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Family */}
      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-semibold md:text-4xl">The Dog Nerds Family</h2>
        </div>
        <div className="mt-8 overflow-hidden pb-4">
          <div className="animate-marquee flex w-max gap-4 px-6">
            {[...dogs, ...dogs].map((d, i) => (
              <figure key={`${d.name}-${i}`} className="w-44 shrink-0 md:w-52" aria-hidden={i >= dogs.length}>
                <img src={d.src} alt={`${d.name}, part of the Dog Nerds pet care family`} width={d.width} height={d.height} srcSet={`${d.small} ${d.smallWidth}w, ${d.src} ${d.width}w`} sizes="(min-width: 768px) 208px, 176px" decoding="async" loading="lazy" className="aspect-[3/4] w-full rounded-xl object-cover" />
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
