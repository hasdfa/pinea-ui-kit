import type { Metadata } from "next"

import { ExampleLinks } from "@/components/examples/example-links"
import { OpsDashboard } from "@/components/examples/ops-dashboard"
import { treeFarm } from "@/lib/examples/tree-farm"

export const metadata: Metadata = {
  title: "Pinea · Tree Farm OS",
  description: "Stand height map, season KPIs, holiday orders and crew dispatch for a Christmas tree farm.",
}

export default function Page() {
  return (
    <main
      data-palette="frost"
      className="h-[calc(100dvh-3.5rem)] overflow-y-auto bg-background text-foreground"
    >
      <OpsDashboard config={treeFarm} actions={<ExampleLinks />} />
    </main>
  )
}
