import { TreePineIcon } from "lucide-react"

import { AerialMap } from "@/components/ui/aerial-map"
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

export default function DetailCardStand() {
  return (
    <DetailCard className="max-w-80">
      <DetailCardMedia
        badge={<><TreePineIcon aria-hidden />Ready to cut</>}
        menu={<DetailCardMenu aria-label="Stand 07 actions" />}
      >
        <AerialMap variant="snow" seed={21} className="scale-150" />
      </DetailCardMedia>
      <DetailCardTitle>Stand 07 · Nordmann fir</DetailCardTitle>
      <DetailCardMeta>6 ha · 1,240 trees · Planted 2018</DetailCardMeta>
      <DetailCardMetric value="7.2 ft average" trend="at cut height" />
      <DetailCardStats>
        <span>Grade A 84%</span>
        <span>Frost −6°C</span>
        <span>1,240 to cut</span>
      </DetailCardStats>
      <DetailCardFooter>
        <Button>
          <TreePineIcon data-icon="inline-start" />
          Start harvest
        </Button>
      </DetailCardFooter>
    </DetailCard>
  )
}
