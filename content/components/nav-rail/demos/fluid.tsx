import { ChartNoAxesColumnIcon, LayoutGridIcon, MapIcon, MessageSquareIcon, TreePineIcon, UsersIcon } from "lucide-react"

import { MapCanvas } from "@/components/ui/aerial-map"
import { NavRail, NavRailItem } from "@/components/ui/nav-rail"

export default function NavRailFluid() {
  return (
    <MapCanvas variant="snow" seed={9} className="h-[440px] w-full">
      <NavRail aria-label="Main" expandOnHover className="absolute top-1/2 left-5 -translate-y-1/2">
        <NavRailItem icon={<LayoutGridIcon />} label="Overview" />
        <NavRailItem icon={<MapIcon />} label="Stands" />
        <NavRailItem icon={<TreePineIcon />} label="Harvest" active indicator="cutting in progress" />
        <NavRailItem icon={<UsersIcon />} label="Crews" />
        <NavRailItem icon={<MessageSquareIcon />} label="Messages" indicator="3 unread" />
        <NavRailItem icon={<ChartNoAxesColumnIcon />} label="Orders" />
      </NavRail>
    </MapCanvas>
  )
}
