import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

/** The "First Service Free!" call-out: clean black tag with a periodic light sheen. */
export function OfferBadge({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "offer-sheen inline-flex items-center whitespace-nowrap rounded-md bg-plum px-6 py-3 font-sans text-base font-bold uppercase tracking-[0.18em] text-primary shadow-lg md:text-lg",
        className,
      )}
    >
      {business.offer}
    </p>
  );
}
