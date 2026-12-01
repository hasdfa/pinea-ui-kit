import { TreePineIcon } from "lucide-react"

import {
  MediaCard,
  MediaCardBadge,
  MediaCardDescription,
  MediaCardFooter,
  MediaCardMedia,
  MediaCardOverlay,
  MediaCardTitle,
} from "@/components/ui/media-card"

// Placeholder "photo": rows of snowy trees along a path, built from tokens.
const photo = {
  background: [
    "linear-gradient(100deg, transparent 38%, color-mix(in oklab, var(--foreground) 22%, transparent) 46% 54%, transparent 62%)",
    "radial-gradient(ellipse 9% 16% at 50% 60%, color-mix(in oklab, var(--foreground) 30%, transparent), transparent) 0 0 / 54px 70px",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 40%, transparent) 0 1.5px, transparent 2.5px) 0 0 / 13px 11px",
    "linear-gradient(180deg, var(--surface-3), var(--surface-1))",
  ].join(","),
}

export default function MediaCardDefault() {
  return (
    <MediaCard className="w-full max-w-md min-h-56">
      <MediaCardMedia>
        <div role="img" aria-label="Snow-covered rows of fir trees along a path" style={photo} />
      </MediaCardMedia>
      <MediaCardOverlay>
        <MediaCardBadge>
          <TreePineIcon aria-hidden />
          No. 0712
        </MediaCardBadge>
        <MediaCardBadge>
          <span aria-hidden className="size-2 rounded-full bg-primary" />
          Slot locked
        </MediaCardBadge>
      </MediaCardOverlay>
      <MediaCardFooter>
        <MediaCardTitle>Pickup · Sat 20 Dec</MediaCardTitle>
        <MediaCardDescription>Gate B · 10:00 to 12:00 · netted</MediaCardDescription>
      </MediaCardFooter>
    </MediaCard>
  )
}
