import type { Metadata } from "next"

import { DocSection, PageHeader } from "@/components/docs/page-header"
import { Panel, PanelDescription, PanelTitle } from "@/components/ui/panel"

export const metadata: Metadata = {
  title: "Surfaces & radius",
  description: "The surface stack, radius scale, borders and shadows.",
}

const radii = [
  { name: "Pill", value: "9999px", cls: "rounded-full", use: "Buttons, badges, chips, search, toasts", w: "w-28 h-10" },
  { name: "Panel", value: "24–32px", cls: "rounded-3xl", use: "Panels and cards", w: "w-28 h-20" },
  { name: "Tile", value: "16–20px", cls: "rounded-2xl", use: "Stat tiles, inner cards", w: "w-28 h-20" },
  { name: "Icon button", value: "12px", cls: "rounded-xl", use: "Square panel actions", w: "size-12" },
]

const levels = [
  { token: "background", cls: "bg-background", note: "App canvas" },
  { token: "surface-1", cls: "bg-surface-1", note: "Bottom cards" },
  { token: "surface-2", cls: "bg-surface-2", note: "Raised panels" },
  { token: "surface-3", cls: "bg-surface-3", note: "Tiles and chips" },
]

export default function SurfacesPage() {
  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow="Getting started"
        title="Surfaces & radius"
        description="Depth comes from stacking slightly lighter graphite, not from heavy shadows. Each level is one step above the one beneath it."
      />

      <DocSection id="stack" title="The stack">
        <div className="rounded-[2rem] border border-border bg-background p-4 sm:p-6">
          <p className="mb-3 font-mono text-xs text-muted-foreground">background</p>
          <div className="rounded-3xl border border-border bg-surface-1 p-4 sm:p-5">
            <p className="mb-3 font-mono text-xs text-muted-foreground">surface-1</p>
            <div className="rounded-3xl border border-border bg-surface-2 p-4 sm:p-5">
              <p className="mb-3 font-mono text-xs text-muted-foreground">surface-2</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/[0.06] bg-surface-3/70 p-4">
                  <p className="font-mono text-xs text-muted-foreground">surface-3</p>
                  <p className="mt-3 text-2xl font-light tabular-nums">12.8</p>
                </div>
                <div className="rounded-2xl border border-white/[0.06] bg-surface-3/70 p-4">
                  <p className="font-mono text-xs text-muted-foreground">surface-3</p>
                  <p className="mt-3 text-2xl font-light tabular-nums">1,860</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {levels.map((l) => (
            <div key={l.token} className="space-y-2">
              <div className={`h-10 rounded-xl border border-border ${l.cls}`} />
              <p className="text-sm">{l.token}</p>
              <p className="text-xs text-muted-foreground">{l.note}</p>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          <code className="font-mono text-[13px] text-foreground">Panel</code> picks the level for you:{" "}
          <code className="font-mono text-[13px] text-foreground">default</code> is surface-1,{" "}
          <code className="font-mono text-[13px] text-foreground">raised</code> is surface-2.
        </p>
      </DocSection>

      <DocSection id="glass" title="Glass over imagery">
        <p className="text-muted-foreground">
          Over a photo or map, panels turn translucent: a glass fill, a lit top edge and a strong blur. Use
          it only when there is imagery behind, never on a flat background.
        </p>
        <div
          className="relative overflow-hidden rounded-[2rem] border border-border p-6 sm:p-10"
          style={{
            background:
              "radial-gradient(60% 80% at 20% 20%, var(--primary-deep), transparent 60%), radial-gradient(50% 70% at 85% 80%, var(--poster), transparent 65%), var(--surface-2)",
          }}
        >
          <Panel variant="glass" className="max-w-sm">
            <PanelTitle>Stand 07</PanelTitle>
            <PanelDescription>Cutting · Crew 2</PanelDescription>
            <p className="flex items-baseline gap-1 text-3xl font-light tracking-tight tabular-nums">
              1,860<span className="text-base font-normal text-muted-foreground">trees</span>
            </p>
          </Panel>
        </div>
      </DocSection>

      <DocSection id="radius" title="Radius scale">
        <div className="grid gap-4 sm:grid-cols-2">
          {radii.map((r) => (
            <div key={r.name} className="flex items-center gap-5 rounded-3xl border border-border bg-surface-1 p-5">
              <div className="flex w-28 shrink-0 justify-center">
                <div className={`${r.cls} ${r.w} border border-border bg-surface-3`} />
              </div>
              <div className="min-w-0">
                <p className="text-sm">
                  {r.name} <span className="ml-1 font-mono text-xs text-muted-foreground">{r.value}</span>
                </p>
                <p className="mt-1 text-sm text-muted-foreground">{r.use}</p>
                <p className="mt-1 font-mono text-xs text-chart-2">{r.cls}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Nested corners step down: a tile inside a panel is one size smaller than the panel, so the gap
          between edges looks even.
        </p>
      </DocSection>

      <DocSection id="borders" title="Borders and shadows">
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
          <li>
            Every surface has a 1px <code className="font-mono text-[13px] text-foreground">border-border</code>,
            a translucent hairline that adapts to the surface beneath it.
          </li>
          <li>
            Tiles use a fainter edge, <code className="font-mono text-[13px] text-foreground">border-white/[0.06]</code>,
            on a 70% surface-3 fill.
          </li>
          <li>
            Opaque surfaces have no shadow. Only floating glass gets one: an inset highlight on the top edge
            and a long, soft drop below.
          </li>
          <li>Focus is a 3px ring in the accent at half opacity.</li>
        </ul>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-border bg-surface-2 p-6 text-sm text-muted-foreground">
            Opaque: border only
          </div>
          <div className="rounded-3xl border border-glass-border bg-glass p-6 text-sm text-muted-foreground shadow-[inset_0_1px_0_var(--glass-border),0_24px_48px_-24px_rgb(0_0_0/0.6)] backdrop-blur-2xl">
            Glass: lit edge and soft shadow
          </div>
        </div>
      </DocSection>
    </article>
  )
}
