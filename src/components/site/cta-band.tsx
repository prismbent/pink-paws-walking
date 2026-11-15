import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";

export function CtaBand() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 text-center md:py-32">
      <h2 className="wordmark text-5xl md:text-7xl">
        Ready to <span className="text-primary">unleash?</span>
      </h2>
      <p className="mx-auto mt-5 max-w-md text-muted-foreground">
        Lock in your dog's next powerhouse walk in seconds.
      </p>
      <Button asChild variant="hero" size="xl" className="mt-8">
        <a href={business.bookHref}>Book now</a>
      </Button>
    </section>
  );
}
