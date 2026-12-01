import { TreePineIcon } from "lucide-react"

import { Glass } from "@/components/ui/glass"

const aerial = {
  backgroundImage: [
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 55%, transparent) 0 1.5px, transparent 2.5px)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 28%, transparent) 0 6px, transparent 14px)",
    "linear-gradient(170deg, var(--surface-3), var(--background) 70%)",
  ].join(","),
  backgroundSize: "23px 23px, 61px 53px, 100% 100%",
}

export default function GlassRefraction() {
  return (
    <div className="flex w-full flex-col items-center gap-4 rounded-3xl px-6 py-10" style={aerial}>
      <Glass refraction className="inline-flex h-10 items-center gap-2 rounded-full pr-4 pl-1.5 text-sm font-medium">
        <span className="flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <TreePineIcon className="size-3.5" />
        </span>
        Stand 07
      </Glass>
      <Glass intensity="strong" refraction className="w-full max-w-sm rounded-[36px] p-5">
        <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">Height</p>
        <p className="mt-2 text-5xl font-extralight tracking-[-0.04em]">
          7.2 <span className="text-lg font-light tracking-normal text-muted-foreground">ft</span>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">Fits ceilings up to 8 ft</p>
      </Glass>
    </div>
  )
}
