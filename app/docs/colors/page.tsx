import type { Metadata } from "next"

import { DocSection, PageHeader } from "@/components/docs/page-header"
import { Swatch } from "@/components/docs/swatch"
import { palettes, type Palette } from "@/lib/palettes"

export const metadata: Metadata = {
  title: "Colors",
  description: "Every palette color by role, with hex values and contrast notes.",
}

const groups: { title: string; tokens: string[] }[] = [
  { title: "Surfaces", tokens: ["background", "surface-1", "surface-2", "surface-3", "track"] },
  { title: "Glass", tokens: ["glass", "glass-border", "border", "input"] },
  { title: "Accent", tokens: ["primary", "primary-deep", "primary-soft", "primary-foreground"] },
  { title: "Text", tokens: ["foreground", "muted-foreground"] },
  { title: "Charts", tokens: ["chart-1", "chart-2", "chart-3", "chart-4", "chart-5"] },
  { title: "Status", tokens: ["warning", "destructive"] },
  { title: "Poster", tokens: ["poster", "poster-foreground"] },
]

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function grade(ratio: number) {
  if (ratio >= 7) return "AAA"
  if (ratio >= 4.5) return "AA"
  if (ratio >= 3) return "Large text only"
  return "Fails"
}

const pairs: { label: string; fg: string; bg: string }[] = [
  { label: "On accent", fg: "primary-foreground", bg: "primary" },
  { label: "Body on app", fg: "foreground", bg: "background" },
  { label: "Muted on raised", fg: "muted-foreground", bg: "surface-2" },
  { label: "Accent on app", fg: "primary", bg: "background" },
]

function PaletteColors({ p }: { p: Palette }) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-xl font-normal tracking-tight">{p.label}</h3>
        <p className="text-sm text-muted-foreground">{p.product}</p>
      </div>
      <div data-palette={p.name} className="space-y-6 rounded-3xl border border-border bg-background p-5 text-foreground">
        {groups.map((g) => (
          <div key={g.title} className="space-y-3">
            <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">{g.title}</p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:grid-cols-5">
              {g.tokens.map((t) => (
                <Swatch key={t} token={t} value={p.vars[t]} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ColorsPage() {
  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow="Getting started"
        title="Colors"
        description="Each palette is about a dozen working colors. Click any swatch to copy its hex value."
      />

      <DocSection id="palettes" title="Swatches">
        <div className="space-y-12">
          {palettes.map((p) => (
            <PaletteColors key={p.name} p={p} />
          ))}
        </div>
      </DocSection>

      <DocSection id="contrast" title="Contrast notes">
        <p className="text-muted-foreground">
          The accent is always light, so text on an accent fill is a dark tint of the surface hue, never
          white. These are WCAG 2 ratios computed from the palette values.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-surface-1 text-xs text-muted-foreground">
              <tr>
                <th className="px-4 py-2.5 font-medium">Palette</th>
                {pairs.map((x) => (
                  <th key={x.label} className="px-4 py-2.5 font-medium">
                    {x.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {palettes.map((p) => (
                <tr key={p.name} className="border-t border-border">
                  <td className="px-4 py-3 text-foreground">{p.label}</td>
                  {pairs.map((x) => {
                    const ratio = contrast(p.vars[x.fg], p.vars[x.bg])
                    return (
                      <td key={x.label} className="px-4 py-3 whitespace-nowrap">
                        <span className="font-mono tabular-nums">{ratio.toFixed(1)}</span>
                        <span className="ml-1.5 text-xs text-muted-foreground">{grade(ratio)}</span>
                      </td>
                    )
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
          <li>
            Use <code className="font-mono text-[13px] text-foreground">text-primary-foreground</code> on{" "}
            <code className="font-mono text-[13px] text-foreground">bg-primary</code>. Both are set per palette.
          </li>
          <li>
            Muted text is for labels and units next to a larger value, not for sentences the reader must
            read.
          </li>
          <li>
            In Sand, <code className="font-mono text-[13px] text-foreground">primary</code> is a mid amber:
            keep it for fills and large numbers, and prefer{" "}
            <code className="font-mono text-[13px] text-foreground">primary-deep</code> for small accent text.
          </li>
          <li>Never rely on color alone: pair every status color with a word or an icon.</li>
        </ul>
      </DocSection>
    </article>
  )
}
