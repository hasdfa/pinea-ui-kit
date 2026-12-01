import { Badge } from "@/components/ui/badge"
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const crews = [
  { name: "Crew Alder", stand: "Stand 07", status: "On site", variant: "success" as const },
  { name: "Crew Birch", stand: "Stand 03", status: "Travelling", variant: "warning" as const },
  { name: "Crew Cedar", stand: "Stand 11", status: "Off shift", variant: "secondary" as const },
]

export default function CardCompact() {
  return (
    <div className="grid w-full max-w-2xl gap-3 sm:grid-cols-3">
      {crews.map((c) => (
        <Card key={c.name} size="sm">
          <CardHeader>
            <CardTitle>{c.name}</CardTitle>
            <CardDescription>{c.stand}</CardDescription>
            <CardAction>
              <Badge variant={c.variant}>{c.status}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-light tabular-nums">
              8 <span className="text-sm text-muted-foreground">people</span>
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
