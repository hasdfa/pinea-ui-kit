import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "panel",
  title: "Panel",
  description:
    "The base container of every dashboard block: a rounded surface with a title row, optional description and actions.",
  category: "Layout",
  kind: "kit",
  files: ["components/ui/panel.tsx"],
  dependencies: ["class-variance-authority"],
  demos: [
    { name: "default", title: "Default", description: "Title, description and an action cluster." },
    { name: "variants", title: "Variants", description: "default (surface-1), raised (surface-2) and glass over imagery." },
  ],
  guidelines: [
    "Bottom analytics cards use default; right-column panels that contain tiles use raised.",
    "Use glass only over a photo or map — on a flat background it reads as a disabled card.",
    "Actions are square secondary icon buttons or a compact select; never a primary button.",
  ],
  props: [
    {
      component: "Panel",
      rows: [
        { name: "variant", type: '"default" | "raised" | "glass"', default: '"default"', description: "Surface treatment." },
        { name: "size", type: '"default" | "sm"', default: '"default"', description: "Padding and radius." },
      ],
    },
  ],
}

export default doc
