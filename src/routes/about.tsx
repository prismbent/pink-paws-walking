import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import { business } from "@/lib/business";
import { dogs } from "@/lib/dogs";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — The Dog Nerds Family" },
      { name: "description", content: "Meet the Dog Nerds family: the pups we walk, hike and care for." },
      { property: "og:title", content: "The Dog Nerds Family" },
      { property: "og:description", content: "Reliable, experienced, insured pet care — meet the pack." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-16 md:pt-24">
        <p className="eyebrow">About</p>
        <h1 className="wordmark mt-4 text-6xl md:text-8xl">The Dog Nerds family</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          {business.tagline}. {business.values.join(". ")}. Here are a few of the pups we're lucky to know.
        </p>
      </section>
      <section className="mx-auto max-w-6xl px-6">
        <div className="columns-2 gap-4 md:columns-3 [&>figure]:mb-4">
          {dogs.map((d) => (
            <figure key={d.name} className="break-inside-avoid">
              <img src={d.src} alt={d.name} loading="lazy" className="w-full rounded-xl" />
              <figcaption className="mt-2 text-sm text-muted-foreground">{d.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
