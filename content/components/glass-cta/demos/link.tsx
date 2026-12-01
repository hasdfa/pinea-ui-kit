import { ArrowUpRightIcon } from "lucide-react"

import { GlassCta } from "@/components/ui/glass-cta"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function GlassCtaLink() {
  return (
    <div className="flex w-full justify-center rounded-3xl px-6 py-10" style={aerial}>
      <GlassCta
        render={<a href="#pickup" />}
        nativeButton={false}
        count="3/5"
        progress={60}
        title="Book the pickup"
        subtitle="Sat 20 Dec · Gate B"
        className="pr-5"
      >
        <ArrowUpRightIcon aria-hidden className="ml-2 size-5 text-muted-foreground" />
      </GlassCta>
    </div>
  )
}
