import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CtaBand } from "@/components/site/cta-band";
import { business, owner } from "@/lib/business";
import { dogs } from "@/lib/dogs";
import { images } from "@/lib/images";
import { pageSeo } from "@/lib/site-config";
import { seoHead, pageSchema, breadcrumbs } from "@/lib/seo";
const ownerPhoto = images.owner;

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => seoHead(pageSeo.about, [pageSchema("/about", pageSeo.about.title, "AboutPage"), breadcrumbs([{ path: "/", name: business.name }, { path: "/about", name: "About" }])]),
  component: AboutPage,
});

function AboutPage() {
  const ownerPhotoRef = useRef<HTMLImageElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [ownerPhotoVisible, setOwnerPhotoVisible] = useState(false);

  useEffect(() => {
    const photo = ownerPhotoRef.current;
    if (!photo) return;

    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOwnerPhotoVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setOwnerPhotoVisible(true);
        observer.disconnect();
      },
      { threshold: 0.15 },
    );
    observer.observe(photo);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );
    gallery.classList.add("is-reveal-ready");
    gallery.querySelectorAll("figure").forEach((tile) => observer.observe(tile));
    return () => {
      observer.disconnect();
      gallery.classList.remove("is-reveal-ready");
    };
  }, []);

  return (
    <>
      <section className="mx-auto max-w-4xl px-6 pb-12 pt-16 md:pt-24">
        <p className="eyebrow">About</p>
        <h1 className="wordmark mt-4 text-6xl md:text-8xl">The Dog Nerds Family</h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          {business.tagline}. {business.values.join(". ")}. Here are a few of the pets we're lucky to know.
        </p>
      </section>

      {/* The owner */}
      <section className="mx-auto max-w-6xl px-6 pb-16 md:pb-24">
        <div className="grid items-start gap-8 md:grid-cols-[0.9fr_1fr] md:gap-14">
          <img
            ref={ownerPhotoRef}
            src={ownerPhoto.src}
            width={ownerPhoto.width}
            height={ownerPhoto.height}
            decoding="async"
            srcSet={`${ownerPhoto.small} ${ownerPhoto.smallWidth}w, ${ownerPhoto.src} ${ownerPhoto.width}w`}
            sizes="(min-width: 768px) 480px, calc(100vw - 48px)"
            alt={`${owner.name}, the Dog Nerds owner, standing with a Great Dane`}
            loading="lazy"
            className={`owner-photo-reveal aspect-[4/5] w-full rounded-xl object-cover object-top ${ownerPhotoVisible ? "is-visible" : ""}`}
          />
          <div>
            <p className="eyebrow">The owner</p>
            <h2 className="wordmark mt-3 text-5xl md:text-7xl">{owner.name}</h2>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground md:text-xl">{owner.bio}</p>

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div ref={galleryRef} className="about-mosaic columns-2 gap-4 md:columns-3 [&>figure]:mb-4">
          {dogs.map((d) => (
            <figure key={d.name} className="break-inside-avoid">
              <img src={d.src} alt={`${d.name}, part of the Dog Nerds pet care family`} width={d.width} height={d.height} srcSet={`${d.small} ${d.smallWidth}w, ${d.src} ${d.width}w`} sizes="(min-width: 768px) 350px, calc((100vw - 64px) / 2)" decoding="async" loading="lazy" className="w-full rounded-xl" />
              <figcaption className="mt-2 text-sm text-muted-foreground">{d.name}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
