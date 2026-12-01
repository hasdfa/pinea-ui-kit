import { SegmentedProgress } from "@/components/ui/segmented-progress"

export default function SegmentedProgressDefault() {
  return <SegmentedProgress value={3} segments={4} label="Rows cut 3/4" className="w-full max-w-md" />
}
