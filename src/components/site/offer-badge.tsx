import type { SVGProps } from "react";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

/** Sharp, flared gothic cross (Chrome Hearts–style). */
function GothicCross(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0 14 4.5 13.2 9 19.5 10 24 12 19.5 14 13.2 15 14 19.5 12 24 10 19.5 10.8 15 4.5 14 0 12 4.5 10 10.8 9 10 4.5Z" />
    </svg>
  );
}

/** The "First Service Free!" call-out: black tag, gothic lettering, sharp crosses. */
export function OfferBadge({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 whitespace-nowrap rounded-sm bg-plum px-5 py-2.5 font-gothic text-2xl tracking-wide text-primary shadow-lg md:text-3xl",
        className,
      )}
    >
      <GothicCross className="size-4" />
      {business.offer}
      <GothicCross className="size-4" />
    </p>
  );
}
