import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "dropdown-menu",
  title: "Dropdown Menu",
  description: "A menu of actions opened from a button, with shortcuts, checkbox and radio items, groups and submenus.",
  category: "Overlays",
  kind: "base",
  files: ["components/ui/dropdown-menu.tsx"],
  dependencies: ["@base-ui/react", "cn", "lucide-react"],
  demos: [
    { name: "actions", title: "Row actions", description: "Overflow menu for a work order with a destructive item." },
    { name: "layers", title: "Map layers", description: "Checkbox items toggling layers." },
  ],
  props: [
    {
      component: "DropdownMenuItem",
      rows: [
        { name: "variant", type: '"default" | "destructive"', default: '"default"', description: "Destructive tints the item with the destructive color." },
        { name: "inset", type: "boolean", default: "false", description: "Indents to align with items that have an indicator." },
      ],
    },
    {
      component: "DropdownMenuContent",
      rows: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Preferred side of the trigger." },
        { name: "align", type: '"start" | "center" | "end"', default: '"start"', description: "Alignment along the side." },
      ],
    },
    {
      component: "DropdownMenuCheckboxItem",
      rows: [
        { name: "checked", type: "boolean", description: "Controlled checked state." },
        { name: "onCheckedChange", type: "(checked: boolean) => void", description: "Called when toggled." },
      ],
    },
  ],
  guidelines: [
    "Do put destructive actions last, after a separator.",
    "Do wrap a DropdownMenuLabel inside a DropdownMenuGroup.",
    "Don't hide the primary action of a row in a menu; promote it to a button.",
  ],
}

export default doc
