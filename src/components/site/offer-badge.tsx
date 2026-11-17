import { useEffect, useRef } from "react";
import { business } from "@/lib/business";
import { useSpark } from "@/lib/spark-settings";
import { cn } from "@/lib/utils";

const CYCLE = 4200; // matches .offer-sheen in styles.css
const START = 1000;
// t0 below = just before the sheen's bright center reaches the badge (see .offer-sheen easing).

function Spark({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const { size, spinMs, holdMs } = useSpark();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = 1120, t1 = t0 + 80, t2 = t1 + 230, t3 = t2 + holdMs, t4 = t3 + spinMs * 0.4;
    const t5 = Math.min(t3 + spinMs, CYCLE - 1);
    const o = (t: number) => Math.min(t / CYCLE, 0.9999);
    const anim = el.animate(
      [
        { offset: 0, transform: "scale(0) rotate(0deg)", opacity: 0 },
        { offset: o(t0), transform: "scale(0) rotate(0deg)", opacity: 0, easing: "cubic-bezier(0.2,0.8,0.4,1)" },
        { offset: o(t1), transform: "scale(0.4) rotate(45deg)", opacity: 1, easing: "cubic-bezier(0.3,1.6,0.6,1)" },
        { offset: o(t2), transform: `scale(${size}) rotate(90deg)`, opacity: 1 },
        { offset: o(t3), transform: `scale(${size}) rotate(90deg)`, opacity: 1, easing: "cubic-bezier(0.55,0,1,0.45)" },
        { offset: o(t4), transform: `scale(${size * 0.67}) rotate(240deg)`, opacity: 1, easing: "cubic-bezier(0.6,0,1,0.4)" },
        { offset: o(t5), transform: "scale(0) rotate(360deg)", opacity: 0 },
        { offset: 1, transform: "scale(0) rotate(360deg)", opacity: 0 },
      ],
      { duration: CYCLE, iterations: Infinity, delay: START },
    );
    // Lock to the badge's sheen animation so the sparkle always follows it.
    const badge = el.parentElement?.querySelector(".offer-sheen");
    const sheen = badge?.getAnimations({ subtree: true }).find((a) => (a as CSSAnimation).animationName === "offer-sheen");
    if (sheen?.currentTime != null) anim.currentTime = Number(sheen.currentTime);
    return () => anim.cancel();
  }, [size, spinMs, holdMs]);

  return (
    <svg ref={ref} viewBox="0 0 24 24" fill="currentColor" stroke="var(--plum, currentColor)" strokeWidth="1.5" aria-hidden="true" className={className} style={{ transform: "scale(0)" }}>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12 6.2-.6 11.4-5.8 12-12Z" />
    </svg>
  );
}

/** "First Service Free!" call-out: black tag, a light sheen sweeps across, then a sparkle pops and spins. */
export function OfferBadge({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block", className)}>
      <p className="offer-sheen inline-flex items-center whitespace-nowrap rounded-md bg-plum px-4 py-1.5 font-display text-lg font-black italic tracking-tight text-primary shadow-lg md:text-xl">
        {business.offer}
      </p>
      <Spark className="pointer-events-none absolute -right-2.5 -top-2.5 size-6 text-background drop-shadow" />
    </span>
  );
}
