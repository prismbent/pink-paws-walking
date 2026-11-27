import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { OfferBadge } from "@/components/site/offer-badge";
import { SparkTuner } from "@/components/site/spark-tuner";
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
      <section className="relative isolate flex min-h-[calc(100svh-7rem)] justify-center overflow-hidden bg-primary text-primary-foreground md:min-h-[calc(100svh-5rem)]">
        <div className="relative flex w-full max-w-[1400px] flex-col px-5 md:px-8">
        <h1 className="wordmark animate-rise relative z-0 pt-[calc(1.5rem_+_min(43.2vw,18.7svh)_-_18vw_+_4.2svh)] max-md:[@media(max-height:640px)]:pt-[calc(1.5rem_+_min(43.2vw,18.7svh)_-_18vw_-_1.5svh)] text-[min(52vw,20svh)] tracking-[-0.08em] leading-[0.8] md:pt-[16svh] md:tracking-normal md:text-[min(23vw,30svh)]">
          Dog
          <br />
          Nerds
        </h1>

        <div className="relative mt-[calc(-1*min(43.2vw,18.7svh)_-_16svh)] mr-[-1vw] max-md:[@media(max-height:700px)]:mr-[5vw] self-end md:contents md:mr-0">
          <img
            src={scout.src}
            width={scout.width}
            height={scout.height}
            fetchPriority="high"
            decoding="async"
            alt="Scout, a brown-and-white Dog Nerds client dog"
            className="animate-rise pointer-events-none relative z-10 h-[34svh] w-auto max-w-none object-contain drop-shadow-2xl md:absolute md:bottom-0 md:left-[47%] md:mt-0 md:mr-0 md:h-[94%]"
            style={{ animationDelay: "0.15s" }}
          />
          <p
            className="animate-rise pointer-events-none absolute bottom-[-4svh] left-[4vw] z-20 -rotate-4 text-xs font-bold uppercase tracking-widest md:-rotate-2 md:left-[calc(47%+0.34*(100svh-5rem))] md:right-auto md:top-auto md:bottom-[6.5%] md:text-base"
            style={{ animationDelay: "0.3s" }}
          >
            Scout
          </p>
        </div>

        <div className="relative z-20 mt-auto max-w-sm pb-3 pt-2 md:pb-2 md:pt-0">
          <p className="text-base font-medium md:text-xl">{business.tagline}</p>
          <p className="eyebrow mt-2 text-primary-foreground/60 md:mt-1">{business.values.join("  ·  ")}</p>
          <div className="mt-3 flex flex-wrap gap-3 md:mt-3">
            <Button asChild variant="ink" size="xl">
              <a href={business.bookHref}>Book now</a>
            </Button>
            <Button asChild variant="soft" size="xl">
              <Link to="/services">Services</Link>
            </Button>
          </div>
          <OfferBadge className="mt-1 md:mt-3" />
        </div>
        </div>
      </section>

      {/* Services, at a glance */}
      <section className="mx-auto max-w-4xl px-6 py-20">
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
          <h2 className="text-3xl font-semibold md:text-4xl">The Dog Nerds family</h2>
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
