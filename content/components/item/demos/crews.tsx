import { Fragment } from "react"
import { ChevronRightIcon } from "lucide-react"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemSeparator,
  ItemTitle,
} from "@/components/ui/item"

const crews = [
  { name: "Crew Alder", initials: "CA", detail: "Stand 07 · 8 people", status: "On site", variant: "success" as const },
  { name: "Crew Birch", initials: "CB", detail: "Stand 03 · 6 people", status: "Travelling", variant: "warning" as const },
  { name: "Crew Cedar", initials: "CC", detail: "Stand 11 · 7 people", status: "Off shift", variant: "secondary" as const },
]

export default function ItemCrews() {
  return (
    <ItemGroup className="w-96 rounded-3xl bg-surface-2 p-2">
      {crews.map((c, i) => (
        <Fragment key={c.name}>
          <Item>
            <ItemMedia>
              <Avatar>
                <AvatarFallback>{c.initials}</AvatarFallback>
              </Avatar>
            </ItemMedia>
            <ItemContent>
              <ItemTitle>{c.name}</ItemTitle>
              <ItemDescription>{c.detail}</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Badge variant={c.variant}>{c.status}</Badge>
              <Button variant="ghost" size="icon-sm" aria-label={`Open ${c.name}`}>
                <ChevronRightIcon />
              </Button>
            </ItemActions>
          </Item>
          {i < crews.length - 1 && <ItemSeparator />}
        </Fragment>
      ))}
    </ItemGroup>
  )
}
