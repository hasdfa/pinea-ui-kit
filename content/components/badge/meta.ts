import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "badge",
  title: "Badge",
  description: "A small pill that labels status, category or count, with soft, success, warning and destructive tones.",
  category: "Data display",
  kind: "base",
  files: ["components/ui/badge.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
  demos: [
    { name: "default", title: "Status in context", description: "Badges with icons next to the data they describe." },
    { name: "variants", title: "Variants", description: "Every variant side by side." },
  ],
  props: [
    {
      component: "Badge",
      rows: [
        { name: "variant", type: '"default" | "secondary" | "soft" | "success" | "warning" | "destructive" | "outline" | "ghost" | "link"', default: '"default"', description: "Tone of the pill." },
        { name: "render", type: "ReactElement", description: "Render as another element, e.g. a link." },
      ],
    },
  ],
  guidelines: [
    "Do pair color with a word or icon; mark inline icons with data-icon=\"inline-start\".",
    "Do keep labels to one or two words.",
    "Don't use more than one badge per row cell.",
  ],
}

export default doc
