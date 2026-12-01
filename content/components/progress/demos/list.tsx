import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

const stands = [
  { name: "Stand 03 · Done", value: 100 },
  { name: "Stand 07 · Cutting", value: 75 },
  { name: "Stand 11 · Shearing", value: 40 },
  { name: "Stand 14 · Queued", value: 0 },
]

export default function ProgressList() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-5 rounded-3xl border border-border bg-surface-2 p-5">
      {stands.map((s) => (
        <Progress key={s.name} value={s.value}>
          <ProgressLabel>{s.name}</ProgressLabel>
          <ProgressValue />
        </Progress>
      ))}
    </div>
  )
}
