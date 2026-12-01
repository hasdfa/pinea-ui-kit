import { CheckIcon, SnowflakeIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"

export default function BadgeDefault() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Badge variant="success">
        <CheckIcon data-icon="inline-start" />
        Stand 07 · Ready
      </Badge>
      <Badge variant="soft">On track</Badge>
      <Badge variant="warning">
        <SnowflakeIcon data-icon="inline-start" />
        Frost −6°C
      </Badge>
    </div>
  )
}
