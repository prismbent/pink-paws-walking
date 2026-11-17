import { Sparkles } from "lucide-react";
import { business } from "@/lib/business";
import { cn } from "@/lib/utils";

/** The "First Service Free!" call-out, styled loud so it can't be missed. */
export function OfferBadge({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "inline-flex -rotate-2 items-center gap-2 rounded-full bg-plum px-5 py-2.5 font-display text-xl font-black italic text-primary shadow-lg md:text-2xl",
        className,
      )}
    >
      <Sparkles className="size-5" /> {business.offer}
    </p>
  );
}
