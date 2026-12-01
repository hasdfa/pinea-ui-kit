import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@/components/ui/table"

const rows = [
  { stand: "Stand 03", species: "Nordmann fir", trees: 640 },
  { stand: "Stand 07", species: "Nordmann fir", trees: 1120 },
  { stand: "Stand 11", species: "Blue spruce", trees: 480 },
]

export default function TableCompact() {
  const total = rows.reduce((sum, r) => sum + r.trees, 0)
  return (
    <div className="w-full max-w-md rounded-3xl border border-border bg-surface-1 p-3">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Stand</TableHead>
            <TableHead>Species</TableHead>
            <TableHead className="text-right">Trees</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.stand}>
              <TableCell className="font-medium">{r.stand}</TableCell>
              <TableCell className="text-muted-foreground">{r.species}</TableCell>
              <TableCell className="text-right tabular-nums">{r.trees.toLocaleString("en-US")}</TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total harvested</TableCell>
            <TableCell className="text-right tabular-nums">{total.toLocaleString("en-US")}</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  )
}
