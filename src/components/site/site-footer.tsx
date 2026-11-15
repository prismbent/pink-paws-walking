import { Link } from "@tanstack/react-router";
import { business } from "@/lib/business";
import { DogMark } from "./dog-mark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between">
        <Link to="/" className="flex items-center gap-2 text-foreground">
          <DogMark className="size-6" />
          <span className="wordmark text-lg">{business.name}</span>
        </Link>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <a href={business.phoneHref} className="hover:text-foreground">{business.phone}</a>
          <a href={`mailto:${business.email}`} className="hover:text-foreground">{business.email}</a>
        </div>
        <p>© {new Date().getFullYear()} {business.name}</p>
      </div>
    </footer>
  );
}
