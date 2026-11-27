import { Link, useRouter, type ErrorComponentProps } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function PageError({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="mx-auto max-w-xl px-6 py-24 text-center">
      <h1 className="wordmark text-5xl">This page didn't load</h1>
      <div className="mt-6 flex justify-center gap-3">
        <Button onClick={() => { void router.invalidate(); reset(); }}>Try again</Button>
        <Button asChild variant="outline"><Link to="/">Go home</Link></Button>
      </div>
    </section>
  );
}