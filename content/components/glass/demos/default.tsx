import { Glass } from "@/components/ui/glass"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "radial-gradient(ellipse at 15% 0%, color-mix(in oklab, var(--foreground) 45%, transparent), transparent 55%)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%, 100% 100%",
}

const intensities = ["subtle", "regular", "strong"] as const

export default function GlassDefault() {
  return (
    <div className="grid w-full gap-3 rounded-3xl p-6 sm:grid-cols-3" style={aerial}>
      {intensities.map((intensity) => (
        <Glass key={intensity} intensity={intensity} className="flex h-36 flex-col justify-end p-4">
          <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Intensity</p>
          <p className="text-xl font-light tracking-tight">{intensity}</p>
        </Glass>
      ))}
    </div>
  )
}
