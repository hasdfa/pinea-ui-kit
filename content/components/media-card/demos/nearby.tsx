import { TargetIcon } from "lucide-react"

import { GlassIconButton } from "@/components/ui/glass"
import {
  MediaCard,
  MediaCardDescription,
  MediaCardFooter,
  MediaCardMedia,
  MediaCardOverlay,
  MediaCardTitle,
} from "@/components/ui/media-card"

const photo = {
  background: [
    "radial-gradient(ellipse 30% 24% at 62% 58%, color-mix(in oklab, var(--foreground) 35%, transparent), transparent 70%)",
    "radial-gradient(circle, color-mix(in oklab, var(--foreground) 35%, transparent) 0 1.5px, transparent 2.5px) 0 0 / 17px 17px",
    "linear-gradient(160deg, var(--surface-3), var(--surface-1))",
  ].join(","),
}

const dots = [
  [52, 30], [64, 26], [76, 30], [84, 40], [80, 52], [68, 58], [56, 54], [46, 44],
]

export default function MediaCardNearby() {
  return (
    <MediaCard className="w-full max-w-60 min-h-48">
      <MediaCardMedia>
        <div style={photo} />
        <svg viewBox="0 0 120 80" aria-hidden className="absolute inset-0">
          <ellipse cx="65" cy="42" rx="24" ry="17" fill="none" stroke="var(--foreground)" strokeOpacity="0.5" strokeDasharray="2 3" />
          {dots.map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.2" fill="var(--background)" stroke="var(--foreground)" strokeWidth="1" />
          ))}
          <circle cx="65" cy="42" r="3.6" fill="var(--primary)" stroke="var(--foreground)" strokeWidth="1" />
        </svg>
      </MediaCardMedia>
      <MediaCardOverlay className="justify-end">
        <GlassIconButton variant="accent" aria-label="Locate No. 0712">
          <TargetIcon />
        </GlassIconButton>
      </MediaCardOverlay>
      <MediaCardFooter>
        <MediaCardTitle>Nearby</MediaCardTitle>
        <MediaCardDescription>No. 0712 · best match</MediaCardDescription>
      </MediaCardFooter>
    </MediaCard>
  )
}
