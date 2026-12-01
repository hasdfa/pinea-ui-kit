import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "glass",
  title: "Glass",
  description:
    "The iOS liquid-glass surface: translucent fill, lit top edge, strong backdrop blur and an optional iridescent refraction edge. Every Glass (iOS) component builds on it.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/glass.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority"],
  demos: [
    { name: "default", title: "Intensities", description: "subtle, regular and strong over an aerial photo." },
    { name: "refraction", title: "Refraction edge", description: "The iridescent rim for hero surfaces such as sheets and CTAs." },
    { name: "icon-buttons", title: "Icon buttons", description: "GlassIconButton in glass, accent and ghost." },
  ],
  guidelines: [
    "Use glass only over imagery or a map; on a flat background use Panel or StatTile instead.",
    "Pick strong for large surfaces that hold body text, subtle for small chips inside another glass layer.",
    "Keep refraction to one or two hero surfaces per screen — it is a highlight, not a border style.",
    "GlassIconButton has no visible label: always pass aria-label.",
  ],
  props: [
    {
      component: "Glass",
      rows: [
        { name: "intensity", type: '"subtle" | "regular" | "strong"', default: '"regular"', description: "Fill opacity and blur strength." },
        { name: "refraction", type: "boolean", default: "false", description: "Adds the iridescent conic edge." },
      ],
    },
    {
      component: "GlassIconButton",
      rows: [
        { name: "variant", type: '"glass" | "accent" | "ghost"', default: '"glass"', description: "Glass disc, solid accent, or transparent." },
        { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "32, 40 or 48px." },
        { name: "render", type: "ReactElement", description: "Base UI render prop, e.g. an <a> (set nativeButton={false})." },
      ],
    },
  ],
}

export default doc
