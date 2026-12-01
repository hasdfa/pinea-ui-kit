import { PlusIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <div className="flex items-center gap-2">
        <Button size="xs">xs</Button>
        <Button size="sm">sm</Button>
        <Button>default</Button>
        <Button size="lg">lg</Button>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="secondary" size="icon-xs" aria-label="Add xs"><PlusIcon /></Button>
        <Button variant="secondary" size="icon-sm" aria-label="Add sm"><PlusIcon /></Button>
        <Button variant="secondary" size="icon" aria-label="Add"><PlusIcon /></Button>
        <Button variant="secondary" size="icon-lg" aria-label="Add lg"><PlusIcon /></Button>
      </div>
    </div>
  )
}
