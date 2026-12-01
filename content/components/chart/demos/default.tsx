"use client"

import { Bar, BarChart, Cell, XAxis } from "recharts"

import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { month: "Oct", trees: 420 },
  { month: "Nov", trees: 1860 },
  { month: "Dec", trees: 2640 },
  { month: "Jan", trees: 310 },
  { month: "Feb", trees: 190 },
  { month: "Mar", trees: 260 },
  { month: "Apr", trees: 480 },
  { month: "May", trees: 520 },
  { month: "Jun", trees: 380 },
  { month: "Jul", trees: 300 },
  { month: "Aug", trees: 540 },
  { month: "Sep", trees: 910 },
]

const config = { trees: { label: "Trees ordered", color: "var(--chart-1)" } } satisfies ChartConfig

export default function ChartDefault() {
  return (
    <div className="w-full max-w-xl rounded-3xl border border-border bg-surface-2 p-5">
      <p className="text-sm text-muted-foreground">Holiday Orders</p>
      <p className="mt-1 text-4xl font-light tabular-nums">
        8,810 <span className="text-base text-muted-foreground">trees</span>
      </p>
      <ChartContainer config={config} className="mt-4 aspect-auto h-56 w-full">
        <BarChart data={data} margin={{ left: 0, right: 0 }}>
          <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel={false} />} />
          <Bar dataKey="trees" radius={999}>
            {data.map((d) => (
              <Cell
                key={d.month}
                fill={d.month === "Dec" ? "var(--chart-1)" : d.trees > 800 ? "var(--chart-3)" : "var(--chart-4)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
