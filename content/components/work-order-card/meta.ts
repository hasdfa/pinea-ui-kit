import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "work-order-card",
  title: "Work Order Card",
  description:
    "A field job at a glance: work order id, what and where, who leads it, a menu, and a progress slot underneath.",
  category: "Data display",
  kind: "kit",
  files: ["components/ui/work-order-card.tsx"],
  registryDependencies: ["avatar"],
  demos: [
    { name: "default", title: "Default", description: "Pinea: cutting Stand 07 with Segmented Progress for rows cut." },
    { name: "menu", title: "With menu", description: "Fairo: a dropdown on the menu button and a different progress widget." },
  ],
  props: [
    {
      component: "WorkOrderCard",
      rows: [
        { name: "eyebrow", type: "ReactNode", description: "Small line above the title: Work order WO-0712." },
        { name: "title", type: "ReactNode", description: "Where · what · who: Stand 07 · Cutting · Crew 2." },
        { name: "assignee", type: "{ name, role?, initials?, src? }", description: "Lead shown with avatar, role above the name." },
        { name: "menu", type: "ReactNode", description: "Right-most slot, usually an icon button opening a menu." },
        { name: "children", type: "ReactNode", description: "Progress area, e.g. SegmentedProgress." },
      ],
    },
  ],
  guidelines: [
    "Give the menu button an aria-label that names the order (\"WO-0712 actions\").",
    "Progress counts real units (rows, greens, lines), not an abstract percent alone.",
  ],
}

export default doc
