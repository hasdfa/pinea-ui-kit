import type { PropRow } from "@/lib/docs-types"

export function PropsTable({ component, rows }: { component: string; rows: PropRow[] }) {
  return (
    <div className="space-y-3">
      <h3 className="font-mono text-sm text-primary">{component}</h3>
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-surface-1 text-xs text-muted-foreground">
            <tr>
              <th className="px-4 py-2.5 font-medium">Prop</th>
              <th className="px-4 py-2.5 font-medium">Type</th>
              <th className="px-4 py-2.5 font-medium">Default</th>
              <th className="px-4 py-2.5 font-medium">Description</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-t border-border align-top">
                <td className="px-4 py-3 font-mono text-[13px] whitespace-nowrap text-foreground">{r.name}</td>
                <td className="px-4 py-3 font-mono text-[13px] text-chart-2">{r.type}</td>
                <td className="px-4 py-3 font-mono text-[13px] text-muted-foreground">{r.default ?? "—"}</td>
                <td className="px-4 py-3 text-muted-foreground">{r.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
