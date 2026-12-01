import { DropletsIcon, SproutIcon, ThermometerIcon } from "lucide-react"

import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/item"

export default function ItemVariants() {
  return (
    <div className="flex w-96 flex-col gap-3">
      <Item variant="outline">
        <ItemMedia variant="icon"><SproutIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Reforestation</ItemTitle>
          <ItemDescription>3,200 seedlings planted this spring.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted">
        <ItemMedia variant="icon"><DropletsIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Irrigation</ItemTitle>
          <ItemDescription>Next run tonight at 02:00.</ItemDescription>
        </ItemContent>
      </Item>
      <Item variant="muted" size="sm">
        <ItemMedia variant="icon"><ThermometerIcon /></ItemMedia>
        <ItemContent>
          <ItemTitle>Living room · 21 °C</ItemTitle>
        </ItemContent>
      </Item>
    </div>
  )
}
