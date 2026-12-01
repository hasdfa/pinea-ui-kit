import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "popover",
  title: "Popover",
  description: "A small floating surface anchored to a trigger, for filters, contact cards and quick settings.",
  category: "Overlays",
  kind: "base",
  files: ["components/ui/popover.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "filter", title: "Filter popover", description: "Square icon button opening a filter form." },
    { name: "contact", title: "Contact card", description: "Field lead details with a call action." },
  ],
  props: [
    {
      component: "PopoverContent",
      rows: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"bottom"', description: "Preferred side of the trigger." },
        { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment along the side." },
        { name: "sideOffset", type: "number", default: "4", description: "Gap to the trigger in px." },
        { name: "alignOffset", type: "number", default: "0", description: "Shift along the alignment axis in px." },
      ],
    },
  ],
  guidelines: [
    "Do keep content to one small task; use a dialog or sheet for more.",
    "Do give icon-only triggers an aria-label.",
    "Don't use a popover for hover hints; use a tooltip.",
  ],
}

export default doc
