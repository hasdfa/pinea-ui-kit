import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "glass-cta",
  title: "Glass CTA",
  description:
    "A floating glass pill call-to-action with a leading ring counter, a title and a subtitle. Built on Base UI Button, so it can render as a link.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/glass-cta.tsx"],
  dependencies: ["@base-ui/react"],
  registryDependencies: ["glass"],
  demos: [
    { name: "default", title: "Default", description: "Find my tree with 82 trees in range." },
    { name: "link", title: "As a link", description: "render={<a />} with nativeButton={false}." },
  ],
  guidelines: [
    "One per screen, floating above the home indicator. The title is the action; the subtitle is context.",
    "Keep the ring value to three characters (82, 3/5) — it is a count, not a label.",
    "The ring is decorative; the count text stays readable to screen readers.",
  ],
  props: [
    {
      component: "GlassCta",
      rows: [
        { name: "title", type: "ReactNode", description: "Action, bold (Find my tree)." },
        { name: "subtitle", type: "ReactNode", description: "Muted context line." },
        { name: "count", type: "ReactNode", description: "Value inside the ring." },
        { name: "progress", type: "number", default: "0", description: "Ring fill, 0–100." },
        { name: "render", type: "ReactElement", description: "Base UI render prop; pair with nativeButton={false} for non-buttons." },
      ],
    },
  ],
}

export default doc
