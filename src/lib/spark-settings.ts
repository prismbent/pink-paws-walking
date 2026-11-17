import { useSyncExternalStore } from "react";

/** Live-tunable sparkle settings for the "First Service Free!" badge. */
export type SparkSettings = { size: number; spinMs: number; holdMs: number };
export const SPARK_DEFAULTS: SparkSettings = { size: 1.8, spinMs: 760, holdMs: 0 };

let state = SPARK_DEFAULTS;
const subs = new Set<() => void>();
export function setSpark(patch: Partial<SparkSettings>) {
  state = { ...state, ...patch };
  subs.forEach((f) => f());
}
export function useSpark() {
  return useSyncExternalStore(
    (f) => (subs.add(f), () => subs.delete(f)),
    () => state,
    () => SPARK_DEFAULTS,
  );
}
