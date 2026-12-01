import { Gauge } from "@/components/ui/gauge"

const greens = [
  { name: "Front 9", value: 86 },
  { name: "Back 9", value: 72 },
  { name: "Practice", value: 94 },
]

export default function GaugeRow() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-3">
      {greens.map((g) => (
        <div key={g.name} className="rounded-2xl border border-border bg-surface-2 p-4">
          <Gauge value={g.value} caption={g.name} aria-label={`Green speed target, ${g.name}`} className="mx-auto" />
        </div>
      ))}
    </div>
  )
}
