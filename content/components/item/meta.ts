import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "item",
  title: "Item",
  description: "A flexible row with media, title, description and actions for lists of people, stands and settings.",
  category: "Layout",
  kind: "base",
  files: ["components/ui/item.tsx"],
  dependencies: ["@base-ui/react", "class-variance-authority", "cn"],
  registryDependencies: ["separator"],
  demos: [
    { name: "crews", title: "Crew list", description: "Grouped items with avatars, status and actions." },
    { name: "variants", title: "Variants", description: "outline and muted items with icon media." },
  ],
  props: [
    {
      component: "Item",
      rows: [
        { name: "variant", type: '"default" | "outline" | "muted"', default: '"default"', description: "Border and fill treatment." },
        { name: "size", type: '"default" | "sm" | "xs"', default: '"default"', description: "Padding and gap." },
        { name: "render", type: "ReactElement", description: "Render as a link or button, e.g. <a href />." },
      ],
    },
    {
      component: "ItemMedia",
      rows: [{ name: "variant", type: '"default" | "icon" | "image"', default: '"default"', description: "icon is a surface-3 tile, image is a rounded thumbnail." }],
    },
  ],
  guidelines: [
    "Do group related items in ItemGroup and divide them with ItemSeparator.",
    "Do render clickable items as a link or button via render so they get hover and focus.",
    "Don't repeat the title in the description.",
  ],
}

export default doc
