import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const orders = [
  { id: "WO-0712", stand: "Stand 07", task: "Cutting", crew: "Crew 2", progress: 75, status: "In progress" },
  { id: "WO-0713", stand: "Stand 03", task: "Baling", crew: "Crew 1", progress: 100, status: "Done" },
  { id: "WO-0714", stand: "Stand 11", task: "Shearing", crew: "Crew 3", progress: 20, status: "Delayed" },
] as const

const variant = { "In progress": "soft", Done: "success", Delayed: "warning" } as const

export default function TableDefault() {
  return (
    <div className="w-full max-w-2xl rounded-3xl border border-border bg-surface-1 p-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Stand</TableHead>
            <TableHead>Task</TableHead>
            <TableHead>Crew</TableHead>
            <TableHead className="text-right">Done</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((o) => (
            <TableRow key={o.id}>
              <TableCell className="font-medium">{o.id}</TableCell>
              <TableCell>{o.stand}</TableCell>
              <TableCell>{o.task}</TableCell>
              <TableCell>{o.crew}</TableCell>
              <TableCell className="text-right tabular-nums">{o.progress}%</TableCell>
              <TableCell>
                <Badge variant={variant[o.status]}>{o.status}</Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
