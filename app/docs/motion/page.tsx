import type { Metadata } from "next"

import { CodeBlock } from "@/components/docs/code-block"
import { MotionDemo } from "@/components/docs/motion-demo"
import { DocSection, PageHeader } from "@/components/docs/page-header"

export const metadata: Metadata = {
  title: "Motion",
  description: "Count-ups, fills and slides: short, ease-out and respectful of reduced motion.",
}

const principles = [
  ["Numbers count up", "A value counts from zero to its target when it first appears."],
  ["Arcs and rings fill", "Gauges sweep from empty to their value along the track."],
  ["Bars rise", "Capsule bars grow from the baseline, staggered by about 60 ms."],
  ["Cards slide in from the right", "Detail panels enter from the edge they live on."],
  ["600–900 ms, ease-out", "Fast start, soft landing. Nothing loops and nothing bounces."],
  ["Reduced motion shows the end state", "With the preference set, values appear final, with no animation."],
]

const reducedCode = `<div className="transition-[height] duration-700 ease-out motion-reduce:transition-none" />

// In script
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches`

export default function MotionPage() {
  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow="Getting started"
        title="Motion"
        description="Motion explains that data has loaded and where it came from. It is brief, plays once on mount, and never gets in the way of reading."
      />

      <DocSection id="demos" title="Live demos">
        <MotionDemo />
      </DocSection>

      <DocSection id="principles" title="Principles">
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {principles.map(([title, body]) => (
            <div key={title}>
              <dt className="text-base font-medium">{title}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</dd>
            </div>
          ))}
        </dl>
      </DocSection>

      <DocSection id="reduced-motion" title="Reduced motion">
        <p className="text-muted-foreground">
          Respect <code className="font-mono text-[13px] text-foreground">prefers-reduced-motion</code>. In
          Tailwind, scope transitions with <code className="font-mono text-[13px] text-foreground">motion-safe:</code>{" "}
          or switch them off with <code className="font-mono text-[13px] text-foreground">motion-reduce:</code>.
          For JavaScript-driven values such as count-ups, read the media query and jump straight to the
          final value.
        </p>
        <CodeBlock code={reducedCode} />
        <p className="text-sm text-muted-foreground">
          Turn on reduce motion in your operating system and press Replay above to see the end state.
        </p>
      </DocSection>
    </article>
  )
}
