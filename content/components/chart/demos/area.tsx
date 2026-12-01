"use client"

import { Area, AreaChart, XAxis } from "recharts"

import {
  type ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const data = [
  { week: "W1", thisYear: 220, lastYear: 180 },
  { week: "W2", thisYear: 380, lastYear: 260 },
  { week: "W3", thisYear: 640, lastYear: 410 },
  { week: "W4", thisYear: 910, lastYear: 700 },
  { week: "W5", thisYear: 1320, lastYear: 980 },
  { week: "W6", thisYear: 1860, lastYear: 1400 },
]

const config = {
  thisYear: { label: "This season", color: "var(--chart-1)" },
  lastYear: { label: "Last season", color: "var(--chart-2)" },
} satisfies ChartConfig

export default function ChartArea() {
  return (
    <ChartContainer config={config} className="aspect-auto h-56 w-full max-w-xl">
      <AreaChart data={data}>
        <defs>
          {(["thisYear", "lastYear"] as const).map((key) => (
            <linearGradient key={key} id={`fill-${key}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={`var(--color-${key})`} stopOpacity={0.5} />
              <stop offset="1" stopColor={`var(--color-${key})`} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <XAxis dataKey="week" tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
        <Area dataKey="lastYear" type="natural" stroke="var(--color-lastYear)" strokeWidth={2} fill="url(#fill-lastYear)" />
        <Area dataKey="thisYear" type="natural" stroke="var(--color-thisYear)" strokeWidth={2} fill="url(#fill-thisYear)" />
        <ChartLegend content={<ChartLegendContent />} />
      </AreaChart>
    </ChartContainer>
  )
}
