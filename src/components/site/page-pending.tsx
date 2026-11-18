/** Lightweight fallback stays available while a page's split code downloads. */
export function PagePending() {
  return (
    <div role="status" aria-label="Loading page" aria-live="polite" className="mx-auto max-w-4xl px-6 pb-16 pt-16 md:pt-24">
      <span className="sr-only">Loading…</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="mx-auto mb-6 size-32 rounded-full bg-muted md:size-40" />
        <div className="h-3 w-28 rounded bg-muted" />
        <div className="mt-4 h-16 w-64 max-w-full rounded bg-muted md:h-24" />
        <div className="mb-8 mt-6 h-9 w-52 rounded bg-muted" />
        {[0, 1, 2, 3, 4].map((row) => (
          <div key={row} className="grid gap-6 border-t border-border py-10 md:grid-cols-[1fr_auto] md:gap-12">
            <div>
              <div className="h-8 w-56 max-w-full rounded bg-muted" />
              <div className="mt-4 h-4 w-full rounded bg-muted" />
              <div className="mt-2 h-4 w-3/4 rounded bg-muted" />
              <div className="mt-4 h-4 w-24 rounded bg-muted" />
            </div>
            <div className="h-10 w-48 rounded bg-muted" />
          </div>
        ))}
      </div>
    </div>
  );
}