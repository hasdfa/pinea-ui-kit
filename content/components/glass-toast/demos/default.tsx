import { GlassToast } from "@/components/ui/glass-toast"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function GlassToastDefault() {
  return (
    <div className="flex w-full justify-center rounded-3xl px-6 py-12" style={aerial}>
      <GlassToast>Slot locked · Sat 20 Dec</GlassToast>
    </div>
  )
}
