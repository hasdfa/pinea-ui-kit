import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "media-card",
  title: "Media Card",
  description:
    "A photo card: any image node fills it, glass badges sit in a label row on top, and a title with a subline reads over a gradient scrim at the bottom.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/media-card.tsx"],
  registryDependencies: ["glass"],
  demos: [
    { name: "default", title: "Pickup", description: "Tree number and status badges over the pickup photo." },
    { name: "nearby", title: "With an action", description: "An accent locate button in the label row." },
  ],
  guidelines: [
    "MediaCardMedia takes any node — <img>, next/image, a map or a gradient — and covers the card.",
    "Status badges pair a dot or icon with text (● Slot locked), never color alone.",
    "Keep the title to one line; the subline holds the details joined with ·.",
  ],
  props: [
    {
      component: "MediaCard",
      rows: [{ name: "children", type: "ReactNode", description: "Media, overlay row and footer." }],
    },
    {
      component: "MediaCardMedia",
      rows: [{ name: "children", type: "ReactNode", description: "Image node; stretched with object-cover, scrim added on top." }],
    },
    {
      component: "MediaCardOverlay / MediaCardBadge",
      rows: [{ name: "children", type: "ReactNode", description: "Top label row and its glass pills." }],
    },
    {
      component: "MediaCardFooter / MediaCardTitle / MediaCardDescription",
      rows: [{ name: "children", type: "ReactNode", description: "Bottom text over the scrim." }],
    },
  ],
}

export default doc
