import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DogMark } from "@/components/site/dog-mark";
import { OfferBadge } from "@/components/site/offer-badge";
import { business } from "@/lib/business";

import { pageSeo } from "@/lib/site-config";
import { seoHead, pageSchema, breadcrumbs } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => seoHead(pageSeo.contact, [pageSchema("/contact", pageSeo.contact.title, "ContactPage"), breadcrumbs([{ path: "/", name: business.name }, { path: "/contact", name: "Contact" }])]),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center px-6 py-16 text-center">
      <DogMark className="size-20 text-primary" />
      <h1 className="wordmark mt-6 text-6xl md:text-8xl">Contact us!</h1>
      <div className="mt-10 space-y-3">
        <a href={business.phoneHref} className="block font-display text-3xl hover:text-primary-deep md:text-4xl">
          {business.phone}
        </a>
        <p className="text-sm text-muted-foreground">Call or text</p>
        <a href={`mailto:${business.email}`} className="block pt-4 font-display text-2xl hover:text-primary-deep md:text-3xl">
          {business.email}
        </a>
      </div>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button asChild variant="hero" size="xl">
          <a href={business.bookHref}>Book by email</a>
        </Button>
        <Button asChild variant="soft" size="xl">
          <a href={business.smsHref}>Send a text</a>
        </Button>
      </div>
      <OfferBadge className="mt-8" />
    </section>
  );
}
