import { SearchIcon } from "lucide-react"

import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdInput() {
  return (
    <label className="flex h-11 w-72 items-center gap-2 rounded-full border border-border bg-surface-3 px-4 text-sm text-muted-foreground">
      <SearchIcon className="size-4" />
      <input
        placeholder="Search stands, orders…"
        className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
      />
      <KbdGroup>
        <Kbd>⌘</Kbd>
        <Kbd>K</Kbd>
      </KbdGroup>
    </label>
  )
}
