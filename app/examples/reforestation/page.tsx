import type { Metadata } from "next"

import { ExampleLinks } from "@/components/examples/example-links"
import { OpsDashboard } from "@/components/examples/ops-dashboard"
import { reforestation } from "@/lib/examples/reforestation"

export const metadata: Metadata = {
  title: "Silvae · Reforestation OS",
  description: "Canopy health (NDVI), survival, carbon captured and irrigation for restoration plots.",
}

export default function Page() {
  return (
    <main
      data-palette="canopy"
      className="h-[calc(100dvh-3.5rem)] overflow-y-auto bg-background text-foreground"
    >
      <OpsDashboard config={reforestation} actions={<ExampleLinks />} />
    </main>
  )
}
