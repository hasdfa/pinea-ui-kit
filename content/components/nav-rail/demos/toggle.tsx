"use client"

import * as React from "react"
import { FlagIcon, LayoutGridIcon, MapIcon, MessageSquareIcon, UsersIcon } from "lucide-react"

import { NavRail, NavRailItem, NavRailToggle } from "@/components/ui/nav-rail"

const items = [
  { id: "overview", label: "Overview", icon: <LayoutGridIcon /> },
  { id: "course", label: "Course", icon: <MapIcon /> },
  { id: "holes", label: "Holes", icon: <FlagIcon /> },
  { id: "crews", label: "Crews", icon: <UsersIcon /> },
  { id: "messages", label: "Messages", icon: <MessageSquareIcon /> },
]

export default function NavRailToggleDemo() {
  const [expanded, setExpanded] = React.useState(true)
  const [active, setActive] = React.useState("holes")
  return (
    <div className="flex h-[400px] items-center">
      <NavRail aria-label="Main" expanded={expanded} onExpandedChange={setExpanded}>
        {items.map((item) => (
          <NavRailItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={active === item.id}
            onClick={() => setActive(item.id)}
          />
        ))}
        <NavRailToggle className="mt-2" />
      </NavRail>
    </div>
  )
}
