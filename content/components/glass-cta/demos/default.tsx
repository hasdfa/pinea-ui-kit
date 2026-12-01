import { GlassCta } from "@/components/ui/glass-cta"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function GlassCtaDefault() {
  return (
    <div className="flex w-full justify-center rounded-3xl px-6 pt-24 pb-8" style={aerial}>
      <GlassCta count={82} progress={68} title="Find my tree" subtitle="In range · Stand 07" />
    </div>
  )
}
