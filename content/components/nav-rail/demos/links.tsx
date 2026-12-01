import { HouseIcon, LampIcon, LayoutGridIcon, SofaIcon } from "lucide-react"

import { NavRail, NavRailItem } from "@/components/ui/nav-rail"

export default function NavRailLinks() {
  return (
    <NavRail aria-label="Rooms" defaultExpanded>
      <NavRailItem icon={<LayoutGridIcon />} label="Home" render={<a href="#home" />} />
      <NavRailItem icon={<SofaIcon />} label="Living room" active render={<a href="#living" />} />
      <NavRailItem icon={<LampIcon />} label="Lights" indicator="2 on" render={<a href="#lights" />} />
      <NavRailItem icon={<HouseIcon />} label="Away mode" render={<a href="#away" />} />
    </NavRail>
  )
}
