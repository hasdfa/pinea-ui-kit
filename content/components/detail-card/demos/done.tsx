import { TriangleAlertIcon } from "lucide-react"

import { AerialMap } from "@/components/ui/aerial-map"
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

export default function DetailCardDone() {
  return (
    <DetailCard className="max-w-80">
      <DetailCardMedia
        badge={<><TriangleAlertIcon aria-hidden />Dry spot</>}
        menu={<DetailCardMenu aria-label="Hole 07 actions" />}
      >
        <AerialMap variant="turf" seed={12} className="scale-[2.2]" />
      </DetailCardMedia>
      <DetailCardTitle>Hole 07 · Green</DetailCardTitle>
      <DetailCardMeta>Par 4 · 412 yd · Bentgrass</DetailCardMeta>
      <DetailCardMetric value="14% moisture" trend="6% since 9am" direction="down" />
      <DetailCardStats>
        <span>Stimp 11.2</span>
        <span>Firmness 0.71</span>
        <span>Pin C</span>
      </DetailCardStats>
      <DetailCardFooter done="Crew 2 · syringing now" />
    </DetailCard>
  )
}
