"use client"

import { useState } from "react"
import { LayersIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const layers = ["Stand boundaries", "Crew positions", "Irrigation", "Access roads"]

export default function DropdownMenuLayers() {
  const [active, setActive] = useState<string[]>(["Stand boundaries", "Crew positions"])

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="outline" />}>
        <LayersIcon data-icon="inline-start" />
        Layers
        <span className="text-muted-foreground tabular-nums">{active.length}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Map layers</DropdownMenuLabel>
          {layers.map((layer) => (
            <DropdownMenuCheckboxItem
              key={layer}
              checked={active.includes(layer)}
              onCheckedChange={(on) =>
                setActive((cur) => (on ? [...cur, layer] : cur.filter((l) => l !== layer)))
              }
            >
              {layer}
            </DropdownMenuCheckboxItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
