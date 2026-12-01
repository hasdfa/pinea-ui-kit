import Link from "next/link"
import { ArrowLeftIcon, LayoutGridIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

/** Floating way back to the docs for the full-screen example pages. */
export function ExampleLinks() {
  return (
    <div className="flex items-center gap-2">
      <Button variant="glass" size="sm" render={<Link href="/examples" />} nativeButton={false}>
        <ArrowLeftIcon data-icon="inline-start" />
        <span className="max-sm:sr-only">Examples</span>
      </Button>
      <Button variant="glass" size="sm" render={<Link href="/docs/components" />} nativeButton={false}>
        <LayoutGridIcon data-icon="inline-start" />
        <span className="max-sm:sr-only">View components</span>
      </Button>
    </div>
  )
}
