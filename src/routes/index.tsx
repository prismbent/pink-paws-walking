import { createFileRoute, Link } from "@tanstack/react-router";
import { Camera, HeartHandshake, MapPin, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CtaBand } from "@/components/site/cta-band";
import { services } from "@/lib/business";
import heroDog from "@/assets/hero-dog.jpg";
import packWalk from "@/assets/pack-walk.jpg";
import frenchie from "@/assets/frenchie.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Petal & Paws — Loving Dog Walks in Your Neighborhood" },
      {
        name: "description",
        content:
          "Insured, pet-first-aid trained dog walkers. Solo walks, pack walks and puppy visits with photo updates every time.",
      },
      { property: "og:title", content: "Petal & Paws — Loving Dog Walks" },
      {
        property: "og:description",
        content: "Happy walks, wagging tails. Book a free meet & greet today.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const perks = [
  { icon: ShieldCheck, title: "Insured & certified", text: "Fully insured walkers trained in pet first aid." },
  { icon: Camera, title: "Photo updates", text: "Pics and a little report card after every walk." },
  { icon: MapPin, title: "GPS-tracked routes", text: "See exactly where your pup explored today." },
  { icon: HeartHandshake, title: "Same friendly face", text: "One dedicated walker who gets to know your dog." },
];

const reviews = [
  { name: "Maya & Biscuit", text: "Biscuit literally runs to the door when she hears the knock. The photo updates make my workday." },
  { name: "Jordan & Pepper", text: "Reliable, warm and so communicative. Pepper is calmer and happier since starting pack walks." },
  { name: "Priya & Mochi", text: "They handled our anxious rescue with so much patience. We trust them completely." },
];

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-blush">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 md:grid-cols-[1.1fr_0.9fr] md:pt-20">
          <div className="animate-rise">
            <p className="eyebrow">Dog walking · Puppy visits · Pack walks</p>
            <h1 className="text-balance-tight mt-5 text-5xl font-semibold md:text-7xl">
              Happy walks, <em className="font-normal text-primary">wagging</em> tails.
            </h1>
            <p className="mt-6 max-w-md text-lg text-muted-foreground">
              Caring, reliable walkers who treat your dog like family — with photo updates after every outing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="xl">
                <Link to="/contact">Book a free meet & greet</Link>
              </Button>
              <Button asChild variant="soft" size="xl">
                <Link to="/services">See prices</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-3 text-sm">
              <div className="flex text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <span className="text-muted-foreground">Loved by 200+ local pups</span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[3rem] rounded-tr-[8rem] shadow-soft">
              <img
                src={heroDog}
                alt="Happy golden retriever on a pink leash walking under cherry blossoms"
                width={1280}
                height={1536}
                className="aspect-[5/6] w-full object-cover"
              />
            </div>
            <div className="animate-float absolute -bottom-6 -left-6 rounded-3xl bg-card px-5 py-4 shadow-soft">
              <p className="font-display text-3xl font-semibold text-primary">5,000+</p>
              <p className="text-sm text-muted-foreground">happy walks</p>
            </div>
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-border bg-card p-6 transition-transform hover:-translate-y-1">
              <span className="grid size-12 place-items-center rounded-2xl bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-5 text-xl font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-secondary/60 py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <img
            src={packWalk}
            alt="Dog walker in a pink jacket walking a corgi, poodle and beagle"
            width={1280}
            height={960}
            loading="lazy"
            className="aspect-[4/3] w-full rounded-[2.5rem] object-cover shadow-soft"
          />
          <div>
            <p className="eyebrow">Walks for every pup</p>
            <h2 className="text-balance-tight mt-4 text-4xl font-semibold md:text-5xl">
              From quick strolls to big park adventures.
            </h2>
            <ul className="mt-8 divide-y divide-border">
              {services.map((s) => (
                <li key={s.name} className="flex items-baseline justify-between gap-4 py-4">
                  <div>
                    <p className="font-display text-xl font-semibold">{s.name}</p>
                    <p className="text-sm text-muted-foreground">{s.duration}</p>
                  </div>
                  <p className="font-display text-2xl font-semibold text-primary">${s.price}</p>
                </li>
              ))}
            </ul>
            <Button asChild variant="plum" size="lg" className="mt-6">
              <Link to="/services">Compare all services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-12 md:grid-cols-[0.8fr_1.2fr]">
          <img
            src={frenchie}
            alt="Smiling french bulldog wearing a pink flowered bandana"
            width={1024}
            height={1024}
            loading="lazy"
            className="aspect-square w-full rounded-full object-cover shadow-soft"
          />
          <div>
            <p className="eyebrow">How it works</p>
            <h2 className="text-balance-tight mt-4 text-4xl font-semibold md:text-5xl">Three easy steps to a tired, happy dog.</h2>
            <ol className="mt-10 space-y-8">
              {[
                ["Meet & greet", "We visit for free, meet your pup and learn their quirks and routines."],
                ["Pick a schedule", "Choose daily, weekly or one-off walks that fit your life."],
                ["Relax", "Get photos and a walk report while your dog has the best part of their day."],
              ].map(([title, text], i) => (
                <li key={title} className="flex gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-gradient-brand font-display text-xl font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold">{title}</h3>
                    <p className="mt-1 text-muted-foreground">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="bg-plum py-20 text-plum-foreground">
        <div className="mx-auto max-w-6xl px-5">
          <p className="eyebrow text-petal">Tail-wagging reviews</p>
          <h2 className="mt-4 text-4xl font-semibold md:text-5xl">Pup parents say it best.</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="rounded-3xl border border-plum-foreground/15 bg-plum-foreground/5 p-7">
                <div className="flex text-petal">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 font-display text-lg leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-5 text-sm font-semibold text-petal">{r.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
