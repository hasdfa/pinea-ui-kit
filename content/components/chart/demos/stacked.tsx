"use client"

import { Bar, BarChart, XAxis } from "recharts"

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const data = [
  { month: "Oct", nordmann: 220, spruce: 120, pine: 60, fraser: 40, other: 20 },
  { month: "Nov", nordmann: 980, spruce: 420, pine: 220, fraser: 160, other: 80 },
  { month: "Dec", nordmann: 1480, spruce: 560, pine: 320, fraser: 190, other: 90 },
  { month: "Jan", nordmann: 160, spruce: 80, pine: 40, fraser: 20, other: 10 },
]

const config = {
  nordmann: { label: "Nordmann fir", color: "var(--chart-1)" },
  spruce: { label: "Blue spruce", color: "var(--chart-2)" },
  pine: { label: "Scots pine", color: "var(--chart-3)" },
  fraser: { label: "Fraser fir", color: "var(--chart-4)" },
  other: { label: "Other", color: "var(--chart-5)" },
} satisfies ChartConfig

export default function ChartStacked() {
  return (
    <ChartContainer config={config} className="aspect-auto h-64 w-full max-w-xl">
      <BarChart data={data}>
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        {(Object.keys(config) as (keyof typeof config)[]).map((key) => (
          <Bar key={key} dataKey={key} stackId="a" fill={`var(--color-${key})`} radius={4} />
        ))}
      </BarChart>
    </ChartContainer>
  )
}
