import type { Metadata } from "next"

import { CodeBlock } from "@/components/docs/code-block"
import { DocSection, PageHeader } from "@/components/docs/page-header"

export const metadata: Metadata = {
  title: "Typography",
  description: "The type scale, the number and unit pattern, and the dot separator.",
}

const scale = [
  {
    role: "Metric",
    spec: "48 / 300",
    classes: "text-5xl font-light tracking-tight tabular-nums",
    sample: (
      <p className="text-5xl font-light tracking-tight tabular-nums">
        12.8<span className="ml-1.5 text-xl font-normal text-muted-foreground">k</span>
      </p>
    ),
  },
  {
    role: "Title",
    spec: "20–28 / 400",
    classes: "text-xl font-normal tracking-tight",
    sample: <p className="text-2xl font-normal tracking-tight">Harvest by stand</p>,
  },
  {
    role: "Body",
    spec: "14–15 / 400",
    classes: "text-sm leading-relaxed",
    sample: (
      <p className="max-w-md text-[15px] leading-relaxed">
        Crew 2 finished the northern block ahead of plan and moves to stand 08 on Monday.
      </p>
    ),
  },
  {
    role: "Label",
    spec: "13 / 400 muted",
    classes: "text-[13px] text-muted-foreground",
    sample: <p className="text-[13px] text-muted-foreground">Trees planted this season</p>,
  },
  {
    role: "Eyebrow",
    spec: "11–12 / 500 caps",
    classes: "text-xs font-medium tracking-[0.18em] uppercase",
    sample: <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">Tree farm OS</p>,
  },
]

const unitCode = `<p className="flex items-baseline gap-1 text-3xl font-light tracking-tight tabular-nums">
  1,860
  <span className="text-base font-normal text-muted-foreground">trees</span>
</p>`

const dotCode = `<p className="text-sm text-muted-foreground">
  Stand 07 · Cutting · Crew 2
</p>`

function Example({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-28 items-center rounded-3xl border border-border bg-surface-1 p-6">{children}</div>
  )
}

export default function TypographyPage() {
  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow="Getting started"
        title="Typography"
        description="One family, Inter, and few sizes. Hierarchy comes from weight, size and muted color rather than from many styles."
      />

      <DocSection id="scale" title="Scale">
        <div className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-surface-1">
          {scale.map((s) => (
            <div key={s.role} className="grid gap-3 p-5 sm:grid-cols-[9rem_1fr] sm:items-center">
              <div>
                <p className="text-sm text-foreground">{s.role}</p>
                <p className="font-mono text-xs text-muted-foreground">{s.spec}</p>
              </div>
              <div className="min-w-0 space-y-2">
                {s.sample}
                <p className="font-mono text-[11px] text-muted-foreground">{s.classes}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Large numbers are light (300) and everything else is regular (400), with 500 reserved for
          eyebrows and buttons. Avoid bold.
        </p>
      </DocSection>

      <DocSection id="numbers" title="Number and unit">
        <p className="text-muted-foreground">
          The value carries the weight. The unit follows it on the same baseline, smaller and muted, so the
          eye reads the number first.
        </p>
        <div className="grid gap-4 sm:grid-cols-3">
          <Example>
            <p className="flex items-baseline gap-1 text-3xl font-light tracking-tight tabular-nums">
              12.8<span className="text-base font-normal text-muted-foreground">k</span>
            </p>
          </Example>
          <Example>
            <p className="flex items-baseline gap-1 text-3xl font-light tracking-tight tabular-nums">
              1,860<span className="text-base font-normal text-muted-foreground">trees</span>
            </p>
          </Example>
          <Example>
            <p className="flex items-baseline gap-1 text-3xl font-light tracking-tight tabular-nums">
              94<span className="text-base font-normal text-muted-foreground">%</span>
            </p>
          </Example>
        </div>
        <CodeBlock code={unitCode} />
        <p className="text-sm text-muted-foreground">
          <code className="font-mono text-[13px] text-foreground">StatTileValue</code> does this for you with{" "}
          <code className="font-mono text-[13px] text-foreground">value</code> and{" "}
          <code className="font-mono text-[13px] text-foreground">unit</code> props.
        </p>
      </DocSection>

      <DocSection id="tabular" title="Tabular figures">
        <p className="text-muted-foreground">
          Add <code className="font-mono text-[13px] text-foreground">tabular-nums</code> to any number that
          changes, animates or sits in a column. Digits get equal width, so values do not jitter while they
          count up and rows align.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2 rounded-3xl border border-border bg-surface-1 p-6">
            <p className="text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">Proportional</p>
            <div className="space-y-1 text-2xl font-light [font-variant-numeric:proportional-nums]">
              <p>1,111.1</p>
              <p>8,888.8</p>
            </div>
          </div>
          <div className="space-y-2 rounded-3xl border border-border bg-surface-1 p-6">
            <p className="text-xs font-medium tracking-[0.18em] text-primary uppercase">Tabular</p>
            <div className="space-y-1 text-2xl font-light tabular-nums">
              <p>1,111.1</p>
              <p>8,888.8</p>
            </div>
          </div>
        </div>
      </DocSection>

      <DocSection id="separator" title="Dot separator">
        <p className="text-muted-foreground">
          Metadata is a single muted line joined by a middle dot with spaces around it. Go from broad to
          specific, and keep it to three or four parts.
        </p>
        <Example>
          <div className="space-y-2">
            <p className="text-xl font-normal tracking-tight">Stand 07</p>
            <p className="text-sm text-muted-foreground">Stand 07 · Cutting · Crew 2</p>
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground">Ready</span> · Updated 12 min ago
            </p>
          </div>
        </Example>
        <CodeBlock code={dotCode} />
        <p className="text-sm text-muted-foreground">
          Put the status word first and in the foreground color. State is text, not just a dot of color.
        </p>
      </DocSection>
    </article>
  )
}
