export type DocCategory =
  | "Actions"
  | "Forms"
  | "Overlays"
  | "Layout"
  | "Navigation"
  | "Data display"
  | "Charts"
  | "Map"
  | "Glass (iOS)"
  | "Feedback"

export type PropRow = {
  name: string
  type: string
  default?: string
  description: string
}

export type ComponentDoc = {
  slug: string
  title: string
  description: string
  category: DocCategory
  /** "kit" = original Pinea component, "base" = restyled shadcn/Base UI component */
  kind: "kit" | "base"
  /** Installable source files, relative to the repo root. */
  files: string[]
  /** npm packages the files import. */
  dependencies?: string[]
  /** Other registry items: a slug of this kit or a stock shadcn name. */
  registryDependencies?: string[]
  /** Demo files live in content/components/<slug>/demos/<name>.tsx */
  demos: { name: string; title: string; description?: string }[]
  props?: { component: string; rows: PropRow[] }[]
  /** Short notes rendered under "Guidelines". */
  guidelines?: string[]
}
