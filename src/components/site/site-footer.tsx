import { Link } from "@tanstack/react-router";
import { PawPrint } from "lucide-react";
import { business } from "@/lib/business";

export function SiteFooter() {
  return (
    <footer className="bg-plum text-plum-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <PawPrint className="size-5 text-petal" />
            <span className="font-display text-2xl font-semibold">{business.name}</span>
          </div>
          <p className="mt-3 max-w-xs text-sm opacity-75">{business.tagline}</p>
        </div>
        <div className="text-sm">
          <p className="eyebrow text-petal">Explore</p>
          <ul className="mt-3 space-y-2 opacity-85">
            <li><Link to="/services" className="hover:text-petal">Services & Prices</Link></li>
            <li><Link to="/about" className="hover:text-petal">About us</Link></li>
            <li><Link to="/contact" className="hover:text-petal">Book a walk</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <p className="eyebrow text-petal">Say hello</p>
          <ul className="mt-3 space-y-2 opacity-85">
            <li><a href={business.phoneHref} className="hover:text-petal">{business.phone}</a></li>
            <li><a href={`mailto:${business.email}`} className="hover:text-petal">{business.email}</a></li>
            <li>{business.hours}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-plum-foreground/15 py-5 text-center text-xs opacity-60">
        © {new Date().getFullYear()} {business.name}. Made with love for dogs.
      </div>
    </footer>
  );
}
