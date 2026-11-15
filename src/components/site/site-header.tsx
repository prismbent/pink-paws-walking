import { Link } from "@tanstack/react-router";
import { PawPrint } from "lucide-react";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services & Prices" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link to="/" className="flex items-center gap-2">
          <span className="grid size-10 place-items-center rounded-full bg-gradient-brand text-primary-foreground shadow-brand">
            <PawPrint className="size-5" />
          </span>
          <span className="font-display text-xl font-semibold">{business.name}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Button asChild variant="hero" size="lg">
          <Link to="/contact">Book a walk</Link>
        </Button>
      </div>
      <nav className="flex gap-1 overflow-x-auto px-4 pb-3 md:hidden">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            activeOptions={{ exact: true }}
            className="whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground data-[status=active]:bg-secondary data-[status=active]:text-secondary-foreground"
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
