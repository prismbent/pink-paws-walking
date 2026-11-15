import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { business, services } from "@/lib/business";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Book a Walk — Petal & Paws Dog Walking" },
      { name: "description", content: "Book a free meet & greet or ask us anything about dog walks and puppy visits." },
      { property: "og:title", content: "Book a Walk — Petal & Paws" },
      { property: "og:description", content: "Get in touch to book your free meet & greet." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", dog: "", service: services[0]?.name ?? "", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = `Walk request for ${form.dog || "my dog"}`;
    const body = `Hi! I'm ${form.name}.\n\nDog: ${form.dog}\nService: ${form.service}\n\n${form.message}`;
    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="bg-gradient-blush">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:py-24">
        <div>
          <p className="eyebrow">Book a walk</p>
          <h1 className="text-balance-tight mt-5 text-5xl font-semibold md:text-6xl">Let's meet your pup.</h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Tell us a little about your dog and we'll set up a free meet & greet — usually within 48 hours.
          </p>
          <ul className="mt-10 space-y-5">
            <li className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-soft"><Phone className="size-5" /></span>
              <a href={business.phoneHref} className="font-semibold hover:text-primary">{business.phone}</a>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-soft"><Mail className="size-5" /></span>
              <a href={`mailto:${business.email}`} className="font-semibold hover:text-primary">{business.email}</a>
            </li>
            <li className="flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-card text-primary shadow-soft"><Clock className="size-5" /></span>
              <span className="font-semibold">{business.hours}</span>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-[2rem] bg-card p-7 shadow-soft md:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Your name</Label>
              <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="h-12 rounded-xl" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dog">Dog's name & breed</Label>
              <Input id="dog" required value={form.dog} onChange={(e) => setForm({ ...form, dog: e.target.value })} className="h-12 rounded-xl" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">Service</Label>
            <select
              id="service"
              value={form.service}
              onChange={(e) => setForm({ ...form, service: e.target.value })}
              className="h-12 w-full rounded-xl border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {services.map((s) => (
                <option key={s.name} value={s.name}>{s.name} — ${s.price} ({s.duration})</option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Anything we should know?</Label>
            <Textarea id="message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="rounded-xl" placeholder="Favourite toys, quirks, preferred days…" />
          </div>
          <Button type="submit" variant="hero" size="xl" className="w-full">Send request</Button>
          <p className="text-center text-xs text-muted-foreground">Opens your email app with your details filled in.</p>
        </form>
      </div>
    </section>
  );
}
