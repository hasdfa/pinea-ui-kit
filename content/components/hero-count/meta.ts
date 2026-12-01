import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "hero-count",
  title: "Hero Count",
  description:
    "A giant thin number with an inline caption and a sub-line, for the top of a screen. Counts up from `from` to `value` on mount with requestAnimationFrame.",
  category: "Glass (iOS)",
  kind: "kit",
  files: ["components/ui/hero-count.tsx"],
  dependencies: ["class-variance-authority"],
  demos: [
    { name: "default", title: "Default", description: "One tree matched, with a tagged sub-line." },
    { name: "range", title: "Large count", description: "82 trees in range, size lg." },
    { name: "decimals", title: "Decimals", description: "Measuring from the drone: 1.3 → 7.2 ft." },
  ],
  guidelines: [
    "One hero number per screen. The caption finishes the sentence (82 trees in range).",
    "The server renders the final value, so there is no hydration mismatch and no-JS readers see the real number.",
    "Reduced motion skips the count; keep duration between 600 and 900 ms otherwise.",
  ],
  props: [
    {
      component: "HeroCount",
      rows: [
        { name: "value", type: "number", description: "Final number." },
        { name: "from", type: "number", default: "0", description: "Where the count starts on mount." },
        { name: "decimals", type: "number", default: "0", description: "Fraction digits (formatted en-US)." },
        { name: "duration", type: "number", default: "900", description: "Count-up length in ms, ease-out cubic." },
        { name: "caption", type: "ReactNode", description: "Inline text on the number's baseline." },
        { name: "description", type: "ReactNode", description: "Sub-line under the number." },
        { name: "size", type: '"sm" | "default" | "lg"', default: '"default"', description: "Number size." },
      ],
    },
  ],
}

export default doc
