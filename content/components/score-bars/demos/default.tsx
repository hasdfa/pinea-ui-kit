import { ScoreBars } from "@/components/ui/score-bars"

const scores = [
  { label: "Height", value: 94 },
  { label: "Shape", value: 96 },
  { label: "Fullness", value: 88 },
  { label: "Freshness", value: 92 },
]

export default function ScoreBarsDefault() {
  return (
    <ScoreBars
      items={scores}
      label="Why this tree"
      summary="Best: shape"
      className="w-full max-w-md"
    />
  )
}
