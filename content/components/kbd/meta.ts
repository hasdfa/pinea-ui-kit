import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "kbd",
  title: "Kbd",
  description: "A keycap-style label for keyboard shortcuts, with a group wrapper for chords.",
  category: "Data display",
  kind: "base",
  files: ["components/ui/kbd.tsx"],
  dependencies: ["cn"],
  demos: [
    { name: "default", title: "Shortcuts", description: "Single keys and a KbdGroup chord." },
    { name: "input", title: "Search hint", description: "A Kbd hint inside a pill search field." },
  ],
  props: [
    { component: "Kbd", rows: [{ name: "children", type: "ReactNode", description: "A key or symbol such as ⌘ or Esc." }] },
    { component: "KbdGroup", rows: [{ name: "children", type: "ReactNode", description: "Several Kbd elements laid out inline." }] },
  ],
  guidelines: [
    "Do use platform symbols (⌘, ⇧) and show one key per Kbd.",
    "Don't use Kbd for non-keyboard tags; use Badge.",
  ],
}

export default doc
