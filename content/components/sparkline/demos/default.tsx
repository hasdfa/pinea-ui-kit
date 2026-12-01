import { Sparkline } from "@/components/ui/sparkline"

const shipped = [2.1, 2.4, 3.0, 3.6, 4.5, 5.6, 6.4, 7.1, 8.2, 8.9, 9.8, 10.4, 11.3, 11.9, 12.8]

export default function SparklineDefault() {
  return (
    <div className="w-full max-w-sm rounded-2xl border border-border bg-surface-2 pt-6">
      <Sparkline data={shipped} label="Trees shipped, thousands" className="h-24" />
    </div>
  )
}
