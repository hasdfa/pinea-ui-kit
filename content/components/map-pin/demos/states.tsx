import { TreePineIcon } from "lucide-react"

import { MapPin } from "@/components/ui/map-pin"

export default function MapPinStates() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-x-8 gap-y-10 py-6">
      <MapPin name="Stand 04" status="Growing" />
      <MapPin name="Stand 07" status="Ready" state="selected" icon={<TreePineIcon />} />
      <MapPin name="Stand 07" status="Cutting" state="done" />
      <MapPin name="Stand 02" status="Growing" state="muted" />
    </div>
  )
}
