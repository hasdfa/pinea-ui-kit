import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "button",
  title: "Button",
  description: "A pill button with an accent default, quiet outline and ghost forms, glass for imagery and an inverse call to action.",
  category: "Actions",
  kind: "base",
  files: ["components/ui/button.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
  demos: [
    { name: "default", title: "Default", description: "Accent pill with an inline icon, a secondary action and square icon buttons." },
    { name: "variants", title: "Variants", description: "Every variant, with glass shown over imagery." },
    { name: "sizes", title: "Sizes", description: "Text sizes and the square icon sizes." },
  ],
  props: [
    {
      component: "Button",
      rows: [
        { name: "variant", type: '"default" | "outline" | "secondary" | "ghost" | "destructive" | "link" | "glass" | "inverse"', default: '"default"', description: "Visual treatment." },
        { name: "size", type: '"default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg"', default: '"default"', description: "Height and padding; icon sizes are square." },
        { name: "render", type: "ReactElement", description: 'Render as another element, e.g. <a href="#" />. Pair with nativeButton={false}.' },
        { name: "nativeButton", type: "boolean", default: "true", description: "Set to false when render is not a button." },
        { name: "disabled", type: "boolean", description: "Disables interaction and dims the button." },
      ],
    },
  ],
  guidelines: [
    "Use one default (accent) button per view; everything else is secondary, outline or ghost.",
    "Give every icon-only button an aria-label.",
    "Use glass only over photos or maps, and inverse for the single highest-contrast call to action.",
    "Do not use asChild; compose links with the render prop.",
  ],
}

export default doc
