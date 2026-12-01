import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "tooltip",
  title: "Tooltip",
  description: "A short accent pill label shown on hover or focus, used to name icon buttons and show shortcuts.",
  category: "Overlays",
  kind: "base",
  files: ["components/ui/tooltip.tsx"],
  dependencies: ["@base-ui/react", "cn"],
  demos: [
    { name: "icon-buttons", title: "Icon buttons", description: "Name each square icon button." },
    { name: "shortcut", title: "With shortcut", description: "A label plus a Kbd hint." },
  ],
  props: [
    {
      component: "TooltipContent",
      rows: [
        { name: "side", type: '"top" | "right" | "bottom" | "left"', default: '"top"', description: "Preferred side of the trigger." },
        { name: "align", type: '"start" | "center" | "end"', default: '"center"', description: "Alignment along the side." },
        { name: "sideOffset", type: "number", default: "4", description: "Gap to the trigger in px." },
      ],
    },
    {
      component: "TooltipProvider",
      rows: [{ name: "delay", type: "number", description: "Hover delay in ms before opening." }],
    },
  ],
  guidelines: [
    "Do keep it to a few words; it is a label, not help text.",
    "Do add a tooltip to every icon-only button.",
    "Don't put interactive content or essential information in a tooltip.",
  ],
}

export default doc
