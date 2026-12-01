import type { Metadata } from "next"

import { ExampleLinks } from "@/components/examples/example-links"
import { OpsDashboard } from "@/components/examples/ops-dashboard"
import { golfCourse } from "@/lib/examples/golf-course"

export const metadata: Metadata = {
  title: "Fairo · Golf course OS",
  description: "Green moisture map, course prep, rounds forecast and syringing crews.",
}

export default function Page() {
  return (
    <main
      data-palette="fairway"
      className="h-[calc(100dvh-3.5rem)] overflow-y-auto bg-background text-foreground"
    >
      <OpsDashboard config={golfCourse} actions={<ExampleLinks />} />
    </main>
  )
}
