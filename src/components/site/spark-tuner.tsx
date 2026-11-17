import { SPARK_DEFAULTS, setSpark, useSpark } from "@/lib/spark-settings";

/** Floating sliders to tune the badge sparkle. Only shown in the editor preview. */
export function SparkTuner() {
  const s = useSpark();
  const rows = [
    { key: "size", label: "Size", min: 1, max: 3, step: 0.1, fmt: (v: number) => `${v.toFixed(1)}×` },
    { key: "spinMs", label: "Spin time", min: 100, max: 1200, step: 20, fmt: (v: number) => `${v} ms` },
    { key: "holdMs", label: "Hold when big", min: 0, max: 1000, step: 20, fmt: (v: number) => `${v} ms` },
  ] as const;
  return (
    <div className="fixed bottom-4 right-4 z-50 w-64 rounded-lg border border-border bg-background p-4 text-sm text-foreground shadow-xl">
      <div className="mb-3 flex items-center justify-between font-semibold">
        Sparkle controls
        <button className="text-xs text-muted-foreground underline" onClick={() => setSpark(SPARK_DEFAULTS)}>Reset</button>
      </div>
      {rows.map((r) => (
        <label key={r.key} className="mb-2 block">
          <span className="flex justify-between text-xs"><span>{r.label}</span><span className="tabular-nums">{r.fmt(s[r.key])}</span></span>
          <input type="range" className="w-full accent-primary" min={r.min} max={r.max} step={r.step} value={s[r.key]}
            onChange={(e) => setSpark({ [r.key]: Number(e.target.value) })} />
        </label>
      ))}
      <p className="text-xs text-muted-foreground">Preview only — visitors won't see this.</p>
    </div>
  );
}
