import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "app-logo",
  title: "App Logo",
  description:
    "Product lockup: a rounded-square accent mark with any icon and a wordmark ending in an accent period (Pinea.).",
  category: "Navigation",
  kind: "kit",
  files: ["components/ui/app-logo.tsx"],
  dependencies: ["class-variance-authority"],
  demos: [
    { name: "lockups", title: "Product lockups", description: "Pinea, Fairo, Silvae and Hearth share one component; only the icon and name change." },
    { name: "sizes", title: "Sizes", description: "sm, default, lg and mark-only." },
  ],
  props: [
    {
      component: "AppLogo",
      rows: [
        { name: "name", type: "string", description: "Wordmark. The accent period is added and hidden from screen readers." },
        { name: "icon", type: "ReactNode", description: "Icon on the accent mark." },
        { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Mark and wordmark scale together." },
        { name: "markOnly", type: "boolean", default: "false", description: "Hide the wordmark; name becomes the image label." },
      ],
    },
  ],
  guidelines: [
    "Wrap it in a link to home rather than adding click handlers to the logo.",
    "Use markOnly in the collapsed rail; the full lockup in the top bar.",
  ],
}

export default doc
