import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "score-bars",
  title: "Score Bars",
  description:
    "Labeled horizontal bars with percentages under an eyebrow header; the best score is drawn in the accent.",
  category: "Charts",
  kind: "kit",
  files: ["components/ui/score-bars.tsx"],
  demos: [
    { name: "default", title: "Default", description: "Why this tree, with shape as the best match." },
    { name: "panel", title: "In a glass panel", description: "Floating over imagery, as in the iOS match sheet." },
  ],
  guidelines: [
    "Name the highlighted row in the summary (Best: shape) so it does not rely on color.",
    "Keep labels to one word and scores on the same 0–100 scale.",
  ],
  props: [
    {
      component: "ScoreBars",
      rows: [
        { name: "items", type: "{ label: string; value: number }[]", description: "Scores from 0 to 100." },
        { name: "highlightIndex", type: "number", description: "Accent row. Defaults to the highest score." },
        { name: "label", type: "ReactNode", description: "Uppercase eyebrow." },
        { name: "summary", type: "ReactNode", description: "Right side of the header." },
      ],
    },
  ],
}

export default doc
