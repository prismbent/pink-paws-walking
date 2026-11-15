import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site/cta-band";
import packWalk from "@/assets/pack-walk.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us — Petal & Paws Dog Walking" },
      { name: "description", content: "Meet the dog lovers behind Petal & Paws and the promise we make to every pup." },
      { property: "og:title", content: "About Petal & Paws" },
      { property: "og:description", content: "Local dog lovers who treat every pup like family." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  ["Patience first", "Shy, reactive or full of beans — we go at your dog's pace."],
  ["Small groups only", "Pack walks never exceed three dogs, matched by temperament."],
  ["Always in touch", "Photos, notes and GPS routes so you never wonder how it went."],
];

function AboutPage() {
  return (
    <>
      <section className="bg-gradient-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow">About us</p>
            <h1 className="text-balance-tight mt-5 text-5xl font-semibold md:text-6xl">
              Dog people, through and through.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground">
              Petal & Paws started with one walker, one leash and a lot of love for the neighborhood's dogs. Today
              our small team still walks every pup like it's our own.
            </p>
          </div>
          <img
            src={packWalk}
            alt="Our walker out with three happy dogs"
            width={1280}
            height={960}
            className="aspect-[4/3] w-full rounded-[2.5rem] rounded-bl-[7rem] object-cover shadow-soft"
          />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-semibold">Our promise to your pup</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {values.map(([t, d]) => (
            <div key={t} className="rounded-3xl border border-border bg-card p-7">
              <h3 className="text-2xl font-semibold text-primary">{t}</h3>
              <p className="mt-3 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
