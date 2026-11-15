import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="px-5 py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-brand px-8 py-16 text-center text-primary-foreground shadow-brand md:px-16">
        <span aria-hidden className="pointer-events-none absolute -left-6 -top-6 text-9xl opacity-15">🐾</span>
        <span aria-hidden className="pointer-events-none absolute -bottom-8 -right-4 text-9xl opacity-15">🐾</span>
        <h2 className="text-balance-tight mx-auto max-w-2xl text-4xl font-semibold md:text-5xl">
          Your first walk is on us.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-lg opacity-90">
          Book a free meet & greet and we'll take your pup on a complimentary 30-minute stroll.
        </p>
        <Button asChild variant="soft" size="xl" className="mt-8">
          <Link to="/contact">Book a meet & greet</Link>
        </Button>
      </div>
    </section>
  );
}
