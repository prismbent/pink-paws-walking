import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { business } from "@/lib/business";
import { DogMark } from "./dog-mark";

const links = [
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-5">
        <Link to="/" className="flex items-center gap-2" aria-label={`${business.name} home`}>
          <DogMark className="size-7" />
          <span className="wordmark text-xl">{business.name}</span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-6">
          <nav className="hidden items-center gap-6 sm:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-foreground"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <Button asChild variant="ink" size="sm" className="h-9 px-4">
            <a href={business.bookHref}>Book now</a>
          </Button>
        </div>
      </div>
      <nav className="flex justify-center gap-6 pb-3 text-sm sm:hidden">
        {links.map((l) => (
          <Link key={l.to} to={l.to} className="text-muted-foreground data-[status=active]:text-foreground">
            {l.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
