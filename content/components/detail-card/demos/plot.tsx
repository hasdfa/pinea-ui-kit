import { DropletIcon, TriangleAlertIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DetailCard,
  DetailCardFooter,
  DetailCardMedia,
  DetailCardMenu,
  DetailCardMeta,
  DetailCardMetric,
  DetailCardStats,
  DetailCardTitle,
} from "@/components/ui/detail-card"

// Inline SVG stands in for a field photo so the demo ships no image files.
const seedlings = `data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#1d2a17"/>${Array.from(
    { length: 40 },
    (_, i) => {
      const x = (i % 10) * 34 + 14 + (Math.floor(i / 10) % 2) * 12
      const y = Math.floor(i / 10) * 44 + 30
      return `<circle cx="${x}" cy="${y + 8}" r="11" fill="#2b2016"/><path d="M${x} ${y + 8}l-8-20M${x} ${y + 8}l0-24M${x} ${y + 8}l8-20M${x} ${y + 8}l-13-12M${x} ${y + 8}l13-12" stroke="#b9e05a" stroke-width="2" stroke-linecap="round"/>`
    }
  ).join("")}</svg>`
)}`

export default function DetailCardPlot() {
  return (
    <DetailCard className="max-w-80">
      <DetailCardMedia
        badge={<><TriangleAlertIcon aria-hidden />Low vigor</>}
        menu={<DetailCardMenu aria-label="Plot 07 actions" />}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={seedlings} alt="Nursery rows of pine seedlings in Plot 07" />
      </DetailCardMedia>
      <DetailCardTitle>Plot 07 · Native mix</DetailCardTitle>
      <DetailCardMeta>18 ha · 42 species · Planted 2025</DetailCardMeta>
      <DetailCardMetric value="82% survival" trend="4% this month" direction="down" />
      <DetailCardStats>
        <span>NDVI 0.41</span>
        <span>Soil 9%</span>
        <span>1,240 to replant</span>
      </DetailCardStats>
      <DetailCardFooter>
        <Button>
          <DropletIcon data-icon="inline-start" />
          Start irrigation
        </Button>
      </DetailCardFooter>
    </DetailCard>
  )
}
