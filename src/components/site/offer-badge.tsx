import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

function Spark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" stroke="var(--plum, currentColor)" strokeWidth="1.5" aria-hidden="true" className={className}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12 6.2-.6 11.4-5.8 12-12Z" />
    </svg>
  );
}

/** "First Service Free!" call-out: black tag, a light sheen sweeps across, then a sparkle pops and spins. */
export function OfferBadge({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block", className)}>
      <p className="offer-sheen inline-flex items-center whitespace-nowrap rounded-md bg-plum px-6 py-2.5 font-display text-2xl font-black italic tracking-tight text-primary shadow-lg md:text-3xl">
        {business.offer}
      </p>
      <Spark className="offer-spark pointer-events-none absolute -right-3 -top-3 size-8 text-background drop-shadow" />
    </span>
  );
}
