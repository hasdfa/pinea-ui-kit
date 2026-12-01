import { Kbd, KbdGroup } from "@/components/ui/kbd"

export default function KbdDefault() {
  return (
    <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
      <span className="flex items-center gap-2">
        Search
        <KbdGroup>
          <Kbd>⌘</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </span>
      <span className="flex items-center gap-2">
        Close
        <Kbd>Esc</Kbd>
      </span>
      <span className="flex items-center gap-2">
        Dispatch crew
        <KbdGroup>
          <Kbd>⇧</Kbd>
          <Kbd>⌘</Kbd>
          <Kbd>D</Kbd>
        </KbdGroup>
      </span>
    </div>
  )
}
