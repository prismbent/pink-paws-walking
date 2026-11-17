import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import scout from "@/assets/dogs/scout-cutout.png.asset.json";

/** Unlinked preview of an editorial first screen: a cut-out dog stepping in front of giant type. */
export const Route = createFileRoute("/concept")({
  head: () => ({
    meta: [
      { title: "Dog Nerds — First screen concept" },
      { name: "description", content: "A preview of a bolder first screen for Dog Nerds pet care." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Dog Nerds — First screen concept" },
      { property: "og:description", content: "A preview of a bolder first screen for Dog Nerds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ConceptPage,
});

function ConceptPage() {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-5rem)] flex-col overflow-hidden bg-primary text-primary-foreground">
      <h1 className="wordmark animate-rise relative z-0 px-5 pt-6 text-[27vw] leading-[0.8] md:px-8 md:text-[23vw]">
        Dog
        <br />
        Nerds
      </h1>

      <img
        src={scout.url}
        alt="Scout, a Dog Nerds client"
        className="animate-rise pointer-events-none relative z-10 -mt-[5vw] ml-auto mr-[2vw] h-[48svh] w-auto max-w-none object-contain drop-shadow-2xl md:absolute md:bottom-0 md:left-[47%] md:mt-0 md:mr-0 md:h-[94%]"
        style={{ animationDelay: "0.15s" }}
      />

      <div className="relative z-20 mt-auto max-w-sm px-5 pb-10 pt-6 md:px-10 md:pt-0">
        <p className="text-lg font-medium md:text-xl">{business.tagline}</p>
        <p className="eyebrow mt-2 text-primary-foreground/60">{business.values.join("  ·  ")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild variant="ink" size="xl">
            <a href={business.bookHref}>Book now</a>
          </Button>
          <Button asChild variant="soft" size="xl">
            <Link to="/services">Services</Link>
          </Button>
        </div>
        <p className="mt-4 text-sm font-medium">{business.offer}</p>
      </div>
    </section>
  );
}
