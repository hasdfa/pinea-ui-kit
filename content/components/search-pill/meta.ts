import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "search-pill",
  title: "Search Pill",
  description: "A dark pill search field with a leading icon and an optional keyboard hint, built on Input Group.",
  category: "Navigation",
  kind: "kit",
  files: ["components/ui/search-pill.tsx"],
  dependencies: ["lucide-react"],
  registryDependencies: ["input-group", "kbd"],
  demos: [
    { name: "default", title: "Default", description: "The top-bar search of Pinea." },
    { name: "kbd", title: "Shortcut hint", description: "A ⌘K hint on the right for a command palette." },
  ],
  props: [
    {
      component: "SearchPill",
      rows: [
        { name: "placeholder", type: "string", default: '"Search…"', description: "Also used as the accessible name unless aria-label is set." },
        { name: "kbd", type: "ReactNode", description: "Shortcut hint in a pill on the right." },
        { name: "icon", type: "ReactNode", description: "Replaces the search icon." },
        { name: "wrapperClassName", type: "string", description: "Classes for the pill; className goes to the input." },
        { name: "...props", type: "input props", description: "value, onChange, name and the rest go to the <input type=\"search\">." },
      ],
    },
  ],
  guidelines: [
    "Name what can be found: \"Search stands, species, crews…\".",
    "Only show a shortcut hint if the shortcut actually works.",
  ],
}

export default doc
