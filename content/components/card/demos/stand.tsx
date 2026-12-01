import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function CardStand() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Stand 07 · Nordmann fir</CardTitle>
        <CardDescription>North ridge, planted 2018</CardDescription>
        <CardAction>
          <Badge variant="success">Ready</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-4xl font-light tabular-nums">
          1,240 <span className="text-base text-muted-foreground">trees</span>
        </p>
        <p className="mt-1 text-sm text-muted-foreground">Grade A 84% · 6 ha</p>
      </CardContent>
      <CardFooter className="gap-2 pb-5">
        <Button className="flex-1">Start harvest</Button>
        <Button variant="secondary">Details</Button>
      </CardFooter>
    </Card>
  )
}
