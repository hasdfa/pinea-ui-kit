import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"

export default function ProgressDefault() {
  return (
    <Progress value={75} className="w-80">
      <ProgressLabel>WO-0712 · Rows cut 3/4</ProgressLabel>
      <ProgressValue />
    </Progress>
  )
}
