import * as React from "react"

import { cn } from "@/lib/utils"

type AerialMapVariant = "snow" | "turf" | "forest" | "hearth"
type MapPoint = [x: number, y: number]

const W = 1600
const H = 1000
const TAU = Math.PI * 2

// Seeded PRNG: identical output on server and client, so hydration matches.
function createRng(seed: number) {
  let a = (seed * 2654435761) >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
type Rng = ReturnType<typeof createRng>

const r1 = (n: number) => Math.round(n * 10) / 10
const between = (rng: Rng, min: number, max: number) => min + rng() * (max - min)
const mix = (a: string, b: string, pct: number) =>
  `color-mix(in oklch, var(--${a}), var(--${b}) ${pct}%)`
const paint = (fill: string, opacity?: number): React.CSSProperties => ({
  fill,
  fillOpacity: opacity,
})

/** Smooth closed organic shape around (cx, cy). */
function blob(rng: Rng, cx: number, cy: number, rx: number, ry: number, rot = 0, jitter = 0.22) {
  const n = 9
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * TAU + (rng() - 0.5) * 0.35
    const k = 1 - jitter + rng() * jitter * 2
    const x = Math.cos(a) * rx * k
    const y = Math.sin(a) * ry * k
    return [
      cx + x * Math.cos(rot) - y * Math.sin(rot),
      cy + x * Math.sin(rot) + y * Math.cos(rot),
    ] as const
  })
  const mid = (i: number) => {
    const p = pts[i % n]
    const q = pts[(i + 1) % n]
    return `${r1((p[0] + q[0]) / 2)} ${r1((p[1] + q[1]) / 2)}`
  }
  let d = `M${mid(n - 1)}`
  for (let i = 0; i < n; i++) d += `Q${r1(pts[i][0])} ${r1(pts[i][1])} ${mid(i)}`
  return `${d}Z`
}

/** Jittered grid of points covering the canvas with a margin. */
function scatter(rng: Rng, step: number, jitter: number) {
  const out: [number, number][] = []
  for (let y = -step / 2; y < H + step; y += step * 0.86) {
    const shift = Math.round(y / step) % 2 ? step / 2 : 0
    for (let x = -step / 2 + shift; x < W + step; x += step) {
      out.push([x + (rng() - 0.5) * jitter, y + (rng() - 0.5) * jitter])
    }
  }
  return out
}

const inside = (x: number, y: number, c: { x: number; y: number; r: number }) =>
  (x - c.x) ** 2 + (y - c.y) ** 2 < c.r ** 2

const instance = (href: string, x: number, y: number, rot: number, s: number, key: number) => (
  <use
    key={key}
    href={href}
    transform={`translate(${r1(x)} ${r1(y)}) rotate(${Math.round(rot)}) scale(${r1(s)})`}
  />
)

/** Feathery frosted conifer seen from above: radial branches with twigs. */
function frostTree(rng: Rng) {
  const branches = 10 + Math.floor(rng() * 4)
  let d = ""
  for (let i = 0; i < branches; i++) {
    const a = (i / branches) * TAU + (rng() - 0.5) * 0.4
    const len = between(rng, 30, 50)
    const c = Math.cos(a)
    const s = Math.sin(a)
    d += `M0 0L${r1(c * len)} ${r1(s * len)}`
    for (const t of [0.35, 0.55, 0.75]) {
      const tw = len * 0.3 * (1 - t * 0.6)
      for (const side of [-1, 1]) {
        const ta = a + side * 0.75
        d += `M${r1(c * len * t)} ${r1(s * len * t)}l${r1(Math.cos(ta) * tw)} ${r1(Math.sin(ta) * tw)}`
      }
    }
  }
  return d
}

function Snow({ id, rng }: { id: string; rng: Rng }) {
  const kinds = 4
  const clearings = Array.from({ length: 2 }, () => ({
    x: between(rng, 300, 1300),
    y: between(rng, 200, 800),
    r: between(rng, 120, 200),
  }))
  const trees = scatter(rng, 104, 60).filter(([x, y]) => !clearings.some((c) => inside(x, y, c)))
  const layers: React.ReactNode[][] = [[], [], []]
  trees.forEach(([x, y], i) => {
    layers[Math.floor(rng() * 3)].push(
      instance(`#${id}-t${i % kinds}`, x, y, rng() * 360, between(rng, 0.9, 1.5), i)
    )
  })
  return (
    <>
      <defs>
        <filter id={`${id}-blur`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="50" />
        </filter>
        {Array.from({ length: kinds }, (_, k) => (
          <path key={k} id={`${id}-t${k}`} d={frostTree(rng)} />
        ))}
      </defs>
      <rect width={W} height={H} style={paint(mix("background", "primary-deep", 12))} />
      <g filter={`url(#${id}-blur)`} style={paint(mix("primary-deep", "foreground", 10), 0.35)}>
        {clearings.map((c, i) => (
          <ellipse key={i} cx={r1(c.x)} cy={r1(c.y)} rx={r1(c.r * 1.3)} ry={r1(c.r)} />
        ))}
        <ellipse cx={W * 0.8} cy={H * 0.3} rx="260" ry="180" />
      </g>
      <g fill="none" strokeLinecap="round" strokeWidth="1.6">
        <g style={{ stroke: mix("foreground", "primary", 30), strokeOpacity: 0.35 }}>{layers[0]}</g>
        <g style={{ stroke: mix("foreground", "primary", 25), strokeOpacity: 0.6 }}>{layers[1]}</g>
        <g style={{ stroke: mix("foreground", "primary", 15), strokeOpacity: 0.9 }}>{layers[2]}</g>
      </g>
    </>
  )
}

function Turf({ id, rng }: { id: string; rng: Rng }) {
  const fairways = [
    blob(rng, 520, 380, 420, 150, -0.35, 0.12),
    blob(rng, 1180, 640, 380, 140, 0.25, 0.12),
  ]
  const greens = [
    { cx: between(rng, 180, 260), cy: between(rng, 520, 600), rx: 120, ry: 90 },
    { cx: between(rng, 1380, 1460), cy: between(rng, 380, 460), rx: 110, ry: 85 },
  ]
  const bunkers = greens.flatMap((g) => [
    blob(rng, g.cx + g.rx * 0.95, g.cy + g.ry * 0.7, 46, 26, rng() * 3),
    blob(rng, g.cx - g.rx * 0.7, g.cy - g.ry * 0.95, 38, 22, rng() * 3),
  ])
  bunkers.push(blob(rng, 820, 300, 60, 30, 0.4))
  const trees = scatter(rng, 70, 50).filter(
    ([x, y]) => (y < 150 || y > 870 || x < 90 || x > 1510) && rng() > 0.25
  )
  return (
    <>
      <defs>
        <pattern id={`${id}-mow`} width="80" height="80" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="40" height="80" style={paint("var(--foreground)", 0.035)} />
        </pattern>
        <radialGradient id={`${id}-green`}>
          <stop offset="0.6" style={{ stopColor: mix("primary-deep", "primary", 45) }} />
          <stop offset="1" style={{ stopColor: mix("primary-deep", "primary", 25) }} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} style={paint(mix("background", "primary-deep", 40))} />
      <rect width={W} height={H} fill={`url(#${id}-mow)`} />
      <path
        d={blob(rng, 960, 160, 160, 70, 0.2)}
        style={paint(mix("background", "chart-2", 30), 0.9)}
      />
      {fairways.map((d, i) => (
        <g key={i}>
          <path d={d} style={paint(mix("primary-deep", "primary", 18), 0.75)} />
          <path d={d} fill={`url(#${id}-mow)`} />
        </g>
      ))}
      <path
        d={`M-40 ${r1(between(rng, 760, 840))} C 400 ${r1(between(rng, 620, 700))}, 900 ${r1(between(rng, 980, 1040))}, ${W + 40} ${r1(between(rng, 820, 900))}`}
        fill="none"
        strokeWidth="12"
        strokeLinecap="round"
        style={{ stroke: "var(--primary-soft)", strokeOpacity: 0.22 }}
      />
      {greens.map((g, i) => (
        <g key={i}>
          <ellipse cx={r1(g.cx)} cy={r1(g.cy)} rx={g.rx + 18} ry={g.ry + 16} style={paint(mix("primary-deep", "primary", 15), 0.9)} />
          <ellipse cx={r1(g.cx)} cy={r1(g.cy)} rx={g.rx} ry={g.ry} fill={`url(#${id}-green)`} />
        </g>
      ))}
      <g style={paint(mix("primary-soft", "warning", 35), 0.85)}>
        {bunkers.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g>
        {trees.map(([x, y], i) => {
          const r = between(rng, 16, 30)
          return (
            <g key={i}>
              <circle cx={r1(x + 4)} cy={r1(y + 6)} r={r1(r)} style={paint("var(--background)", 0.45)} />
              <circle cx={r1(x)} cy={r1(y)} r={r1(r)} style={paint(mix("background", "primary-deep", 55))} />
              <circle cx={r1(x - r * 0.25)} cy={r1(y - r * 0.25)} r={r1(r * 0.55)} style={paint(mix("primary-deep", "primary", 20), 0.5)} />
            </g>
          )
        })}
      </g>
    </>
  )
}

/** Broadleaf crown: a cluster of overlapping circles. */
function crown(rng: Rng) {
  return Array.from({ length: 5 }, () => ({
    cx: r1(between(rng, -12, 12)),
    cy: r1(between(rng, -12, 12)),
    r: r1(between(rng, 12, 20)),
  }))
}

function Forest({ id, rng }: { id: string; rng: Rng }) {
  const clearings = Array.from({ length: 3 }, () => ({
    x: between(rng, 200, 1400),
    y: between(rng, 150, 850),
    r: between(rng, 90, 170),
  }))
  const plot = { x: between(rng, 980, 1200), y: between(rng, 520, 680), r: 200 }
  const crowns = scatter(rng, 52, 34).filter(
    ([x, y]) => !clearings.some((c) => inside(x, y, c)) && !inside(x, y, plot)
  )
  const tones: React.ReactNode[][] = [[], [], []]
  crowns.forEach(([x, y], i) => {
    tones[Math.floor(rng() * 3)].push(instance(`#${id}-c${i % 3}`, x, y, rng() * 360, between(rng, 0.8, 1.3), i))
  })
  const pathY = between(rng, 300, 420)
  return (
    <>
      <defs>
        {[0, 1, 2].map((k) => (
          <g key={k} id={`${id}-c${k}`}>
            {crown(rng).map((c, i) => (
              <circle key={i} {...c} />
            ))}
          </g>
        ))}
        <pattern id={`${id}-rows`} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <circle cx="13" cy="13" r="7" style={paint(mix("background", "primary-deep", 60))} />
          <circle cx="11" cy="11" r="3" style={paint(mix("primary-deep", "primary", 30), 0.6)} />
        </pattern>
        <filter id={`${id}-soft`} x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <rect width={W} height={H} style={paint(mix("background", "chart-2", 22))} />
      <g style={paint(mix("chart-2", "foreground", 12), 0.35)}>
        {clearings.map((c, i) => (
          <path key={i} d={blob(rng, c.x, c.y, c.r, c.r * 0.8, rng() * 3, 0.3)} />
        ))}
      </g>
      <path d={blob(rng, plot.x, plot.y, plot.r, plot.r * 0.75, 0.3, 0.12)} fill={`url(#${id}-rows)`} />
      <g style={paint("var(--background)", 0.5)}>{tones[0]}</g>
      <g style={paint(mix("background", "chart-2", 45))}>{tones[1]}</g>
      <g style={paint(mix("background", "chart-2", 70))}>{tones[2]}</g>
      <g
        fill="none"
        strokeLinecap="round"
        filter={`url(#${id}-soft)`}
        style={{ stroke: mix("primary-deep", "foreground", 25), strokeOpacity: 0.55 }}
      >
        <path
          strokeWidth="34"
          d={`M-60 ${r1(pathY)} C 420 ${r1(pathY - 160)}, 900 ${r1(pathY + 120)}, ${W + 60} ${r1(pathY - 80)}`}
        />
        <path
          strokeWidth="22"
          d={`M${r1(between(rng, 500, 700))} ${r1(pathY)} C 640 600, 520 760, ${r1(between(rng, 380, 520))} ${H + 60}`}
        />
      </g>
    </>
  )
}

/** Split a rect into rooms, binary-space-partition style. */
function rooms(rng: Rng, x: number, y: number, w: number, h: number, depth: number): number[][] {
  if (depth === 0 || (w < 420 && h < 360)) return [[x, y, w, h]]
  const vertical = w / h > 1.1 || (w / h > 0.8 && rng() > 0.5)
  const t = between(rng, 0.38, 0.62)
  return vertical
    ? [...rooms(rng, x, y, w * t, h, depth - 1), ...rooms(rng, x + w * t, y, w * (1 - t), h, depth - 1)]
    : [...rooms(rng, x, y, w, h * t, depth - 1), ...rooms(rng, x, y + h * t, w, h * (1 - t), depth - 1)]
}

function Hearth({ id, rng }: { id: string; rng: Rng }) {
  const list = rooms(rng, 60, 60, W - 120, H - 120, 3)
  const fills = ["plank", "tile", "plain"] as const
  return (
    <>
      <defs>
        <pattern id={`${id}-plank`} width="140" height="22" patternUnits="userSpaceOnUse">
          <rect width="140" height="22" style={paint(mix("surface-2", "primary-deep", 14))} />
          <path d="M0 21.5H140M70 0V22" strokeWidth="1" style={{ stroke: "var(--background)", strokeOpacity: 0.35 }} />
        </pattern>
        <pattern id={`${id}-tile`} width="48" height="48" patternUnits="userSpaceOnUse">
          <rect width="48" height="48" style={paint(mix("surface-2", "foreground", 4))} />
          <path d="M0 47.5H48M47.5 0V48" strokeWidth="1" style={{ stroke: "var(--background)", strokeOpacity: 0.3 }} />
        </pattern>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" style={{ stopColor: "var(--primary)", stopOpacity: 0.32 }} />
          <stop offset="1" style={{ stopColor: "var(--primary)", stopOpacity: 0 }} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} style={paint(mix("background", "primary-deep", 6))} />
      {list.map(([x, y, w, h], i) => {
        const kind = fills[Math.floor(rng() * 3)]
        const inset = 9
        const rx = x + inset
        const ry = y + inset
        const rw = w - inset * 2
        const rh = h - inset * 2
        const fw = rw * between(rng, 0.3, 0.5)
        const fh = rh * between(rng, 0.25, 0.45)
        return (
          <g key={i}>
            <rect
              x={r1(rx)}
              y={r1(ry)}
              width={r1(rw)}
              height={r1(rh)}
              rx="6"
              fill={kind === "plain" ? undefined : `url(#${id}-${kind})`}
              style={kind === "plain" ? paint(mix("surface-1", "primary-deep", 8)) : undefined}
            />
            <rect
              x={r1(rx + between(rng, 0.15, 0.5) * (rw - fw))}
              y={r1(ry + between(rng, 0.2, 0.6) * (rh - fh))}
              width={r1(fw)}
              height={r1(fh)}
              rx="18"
              style={paint(mix("surface-3", "primary", 12), 0.8)}
            />
            <circle
              cx={r1(rx + rw * between(rng, 0.25, 0.75))}
              cy={r1(ry + rh * between(rng, 0.25, 0.75))}
              r={r1(Math.min(rw, rh) * 0.6)}
              fill={`url(#${id}-glow)`}
            />
          </g>
        )
      })}
      <rect
        x="56"
        y="56"
        width={W - 112}
        height={H - 112}
        rx="10"
        fill="none"
        strokeWidth="10"
        style={{ stroke: mix("foreground", "primary-deep", 30), strokeOpacity: 0.22 }}
      />
    </>
  )
}

const scenes = { snow: Snow, turf: Turf, forest: Forest, hearth: Hearth }

type AerialMapProps = Omit<React.ComponentProps<"svg">, "children"> & {
  variant?: AerialMapVariant
  /** Same seed, same picture. */
  seed?: number
}

/** Procedural top-down "photo" drawn from palette tokens. Decorative. */
function AerialMap({ variant = "snow", seed = 1, className, ...props }: AerialMapProps) {
  // Unique per instance: defs resolve CSS variables where they are declared, so two
  // maps in different palette scopes must not share gradient or pattern ids.
  const id = `pm${React.useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  const Scene = scenes[variant]
  return (
    <svg
      data-slot="aerial-map"
      data-variant={variant}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
      focusable="false"
      className={cn("block size-full select-none", className)}
      {...props}
    >
      <Scene id={id} rng={createRng(seed)} />
      <defs>
        <radialGradient id={`${id}-vignette`} r="0.75">
          <stop offset="0.55" style={{ stopColor: "var(--background)", stopOpacity: 0 }} />
          <stop offset="1" style={{ stopColor: "var(--background)", stopOpacity: 0.7 }} />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-vignette)`} />
    </svg>
  )
}

type MapCanvasProps = React.ComponentProps<"div"> & {
  variant?: AerialMapVariant
  seed?: number
}

/** Map container: backdrop plus an overlay where children use % coordinates. */
function MapCanvas({ variant = "snow", seed = 1, className, children, ...props }: MapCanvasProps) {
  return (
    <div
      data-slot="map-canvas"
      className={cn("relative isolate overflow-hidden rounded-3xl bg-background", className)}
      {...props}
    >
      <AerialMap variant={variant} seed={seed} className="absolute inset-0" />
      <div data-slot="map-canvas-overlay" className="absolute inset-0">
        {children}
      </div>
    </div>
  )
}

type MapZoneShape =
  | { points: MapPoint[]; cx?: never; cy?: never; rx?: never; ry?: never }
  | { points?: never; cx: number; cy: number; rx: number; ry: number }

type MapZoneProps = MapZoneShape & {
  active?: boolean
  /** Accessible name; without it the zone is decorative. */
  label?: string
  className?: string
}

const overlaySvg = "pointer-events-none absolute inset-0 size-full overflow-visible"

/** Polygon or ellipse outline in % coordinates, with a glow when active. */
function MapZone({ active = false, label, className, ...shape }: MapZoneProps) {
  const style = {
    fill: "currentColor",
    fillOpacity: active ? 0.24 : 0.06,
    stroke: "currentColor",
    strokeOpacity: active ? 1 : 0.7,
  }
  const common = {
    strokeWidth: active ? 2 : 1.5,
    strokeLinejoin: "round" as const,
    vectorEffect: "non-scaling-stroke",
    style,
  }
  return (
    <svg
      data-slot="map-zone"
      data-active={active || undefined}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn(
        overlaySvg,
        active
          ? "text-primary drop-shadow-[0_0_10px_var(--primary)]"
          : "text-foreground drop-shadow-[0_0_6px_color-mix(in_oklch,var(--foreground)_45%,transparent)]",
        className
      )}
    >
      {shape.points ? (
        <path d={`M${shape.points.map(([x, y]) => `${x} ${y}`).join("L")}Z`} {...common} />
      ) : (
        <ellipse cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} {...common} />
      )}
    </svg>
  )
}

type MapRouteProps = {
  from: MapPoint
  to: MapPoint
  /** Arc height relative to the distance; negative bends the other way. */
  bend?: number
  dashed?: boolean
  active?: boolean
  className?: string
}

/** Curved arc between two % points, e.g. a crew's haul route. */
function MapRoute({ from, to, bend = 0.25, dashed = true, active = false, className }: MapRouteProps) {
  const [x1, y1] = from
  const [x2, y2] = to
  const cx = (x1 + x2) / 2 - (y2 - y1) * bend
  const cy = (y1 + y2) / 2 + (x2 - x1) * bend
  return (
    <svg
      data-slot="map-route"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden
      className={cn(overlaySvg, active ? "text-primary drop-shadow-[0_0_6px_var(--primary)]" : "text-foreground/70", className)}
    >
      <path
        d={`M${x1} ${y1}Q${r1(cx)} ${r1(cy)} ${x2} ${y2}`}
        pathLength={100}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeDasharray={dashed ? "1.4 1.6" : undefined}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}

export {
  AerialMap,
  MapCanvas,
  MapZone,
  MapRoute,
  type AerialMapVariant,
  type MapPoint,
}
