"use client"

import * as React from "react"
import { RotateCcwIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const bars = [38, 62, 48, 86, 70, 54, 92]
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)"

const query = "(prefers-reduced-motion: reduce)"

function subscribeReduced(onChange: () => void) {
  const mq = window.matchMedia(query)
  mq.addEventListener("change", onChange)
  return () => mq.removeEventListener("change", onChange)
}

function getReduced() {
  return window.matchMedia(query).matches
}

function useCountUp(target: number, run: number, duration = 900) {
  const [value, setValue] = React.useState(target)

  React.useEffect(() => {
    if (getReduced()) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      setValue(target * (1 - Math.pow(1 - t, 3)))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [target, run, duration])

  return value
}

function Cell({ label, spec, children }: { label: string; spec: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-border bg-surface-1 p-5">
      <div className="flex h-36 items-center justify-center overflow-hidden">{children}</div>
      <div>
        <p className="text-sm">{label}</p>
        <p className="font-mono text-xs text-muted-foreground">{spec}</p>
      </div>
    </div>
  )
}

/** Replayable demos. `run` remounts the animated nodes; CSS transitions are skipped under reduced motion. */
export function MotionDemo() {
  const [run, setRun] = React.useState(0)
  const [ready, setReady] = React.useState(false)
  const count = useCountUp(12.8, run)
  const reduced = React.useSyncExternalStore(subscribeReduced, getReduced, () => false)

  React.useEffect(() => {
    const id = requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)))
    return () => cancelAnimationFrame(id)
  }, [run])

  const r = 52
  const circ = 2 * Math.PI * r
  const anim = (ms: number, delay = 0) =>
    reduced ? {} : { transition: `all ${ms}ms ${EASE} ${delay}ms` }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button
          variant="outline"
          size="sm"
          onClick={() => {
            setReady(false)
            setRun((n) => n + 1)
          }}
        >
          <RotateCcwIcon data-icon="inline-start" />
          Replay
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Cell label="Count-up" spec="900 ms · ease-out cubic">
          <p className="flex items-baseline gap-1.5 text-5xl font-light tracking-tight tabular-nums">
            {count.toFixed(1)}
            <span className="text-xl font-normal text-muted-foreground">k</span>
          </p>
        </Cell>
        <Cell label="Ring fill" spec="800 ms · ease-out expo">
          <svg key={run} viewBox="0 0 128 128" className="size-32 -rotate-90" aria-hidden>
            <circle cx="64" cy="64" r={r} fill="none" strokeWidth="10" className="stroke-track" />
            <circle
              cx="64"
              cy="64"
              r={r}
              fill="none"
              strokeWidth="10"
              strokeLinecap="round"
              className="stroke-primary"
              strokeDasharray={circ}
              strokeDashoffset={ready ? circ * 0.28 : circ}
              style={anim(800)}
            />
          </svg>
        </Cell>
        <Cell label="Bars rise" spec="700 ms · 60 ms stagger">
          <div key={run} className="flex h-32 items-end gap-2">
            {bars.map((h, i) => (
              <div key={i} className="flex h-full w-3 items-end rounded-full bg-track">
                <div
                  className={cn(
                    "w-full rounded-full",
                    i === 3 ? "bg-linear-to-t from-primary-deep to-primary" : "bg-primary/60"
                  )}
                  style={{ height: ready ? `${h}%` : "0%", ...anim(700, i * 60) }}
                />
              </div>
            ))}
          </div>
        </Cell>
        <Cell label="Card slides in" spec="600 ms · from the right">
          <div
            key={run}
            className="w-40 rounded-2xl border border-border bg-surface-3 p-3"
            style={{
              opacity: ready ? 1 : 0,
              transform: ready ? "translateX(0)" : "translateX(48px)",
              ...anim(600),
            }}
          >
            <p className="text-xs text-muted-foreground">Stand 07</p>
            <p className="mt-1 text-xl font-light tabular-nums">
              1,860 <span className="text-sm font-normal text-muted-foreground">trees</span>
            </p>
          </div>
        </Cell>
      </div>
    </div>
  )
}
