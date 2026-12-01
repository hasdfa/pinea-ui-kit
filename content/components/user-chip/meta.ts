import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "user-chip",
  title: "User Chip",
  description: "Avatar, name and role in a pill: the signed-in user in the top bar.",
  category: "Navigation",
  kind: "kit",
  files: ["components/ui/user-chip.tsx"],
  dependencies: ["@base-ui/react"],
  registryDependencies: ["avatar"],
  demos: [
    { name: "top-bar", title: "Top bar", description: "Logo, search, notifications and the user chip, as in Pinea." },
    { name: "menu-trigger", title: "Menu trigger", description: "render={<button />} and a dropdown menu for account actions." },
  ],
  props: [
    {
      component: "UserChip",
      rows: [
        { name: "name", type: "string", description: "Display name." },
        { name: "role", type: "ReactNode", description: "Second line, e.g. Farm manager." },
        { name: "initials", type: "string", description: "Fallback text; defaults to the first letters of name." },
        { name: "src", type: "string", description: "Avatar image; initials show while it loads or if it fails." },
        { name: "render", type: "ReactElement | function", description: "Replace the root, e.g. a button or a menu trigger." },
      ],
    },
  ],
  guidelines: [
    "Keep the role to a short job title. Status and team belong in the menu.",
    "When it opens a menu, render it as a button so it is reachable by keyboard.",
  ],
}

export default doc
