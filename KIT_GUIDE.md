# Pinea UI — contributor guide

How components, docs and the registry fit together. Read this before adding anything.

## Stack

- Next.js 16 App Router, **static export** (`output: "export"`, `trailingSlash: true`). No server runtime: no route handlers, cookies or headers. Dynamic routes need `generateStaticParams` and `dynamicParams = false`. `params` is a Promise.
- shadcn/ui with **Base UI** (`@base-ui/react`), style `base-nova`. Compose with the `render` prop, never `asChild`. `<Button render={<a href="…" />} nativeButton={false}>`.
- Tailwind v4, tokens in CSS variables. Icons: `lucide-react`. Bun for scripts.
- No `any`. Comments only where the reason is not obvious.

## Files

| What | Where |
| --- | --- |
| Installable components (kit and restyled base) | `components/ui/<name>.tsx` — one file per item, imports only `@/components/ui/*`, `@/lib/utils`, npm deps |
| Component docs | `content/components/<slug>/meta.ts` (typed `ComponentDoc` from `lib/docs-types.ts`, `export default doc`) |
| Demos | `content/components/<slug>/demos/<name>.tsx` — `export default function`, self-contained, shown as Preview + Code |
| Palettes | `lib/palettes.ts` — the only place colors are defined |
| Generated (do not edit) | `app/palettes.css`, `lib/generated/docs.ts`, `registry.json` |
| Docs chrome | `components/docs/*`, `app/docs/*` |

After adding or renaming a meta or demo, run `bun run generate`. The component page `/docs/components/<slug>` and the registry item `/r/<slug>.json` appear automatically. Reference implementations: `components/ui/panel.tsx`, `components/ui/stat-tile.tsx` and their `content/components/*` folders.

## meta.ts rules

- `slug` equals the folder name and the registry item name (kebab-case).
- `kind: "kit"` for original Pinea components, `"base"` for restyled shadcn components.
- `files` lists every file the item installs. `registryDependencies` lists other items it imports: a slug of this kit (resolved to our URL) or a stock shadcn name.
- `dependencies` lists npm packages the file imports (not react).
- First demo is the hero preview; others render under "Examples". 2–4 demos per component, each showing a distinct use, not prop permutations.
- `props` documents the public API; `guidelines` are 2–4 short do/don't lines.

## Tokens

Use Tailwind classes bound to tokens, never raw hex in components:

- Surfaces: `bg-background` (app), `bg-surface-1` (bottom cards), `bg-surface-2` (raised panels), `bg-surface-3` (tiles, chips, icon buttons), `bg-track` (empty chart tracks), `bg-glass` + `border-glass-border` + `backdrop-blur` (floating over imagery).
- Accent: `primary` (one accent per palette), `primary-deep` (gradient start), `primary-soft` (avatars, highlights), `primary-foreground` (text on accent).
- Text: `foreground`, `muted-foreground`. Charts: `chart-1` (accent) … `chart-5` (track).
- `poster` / `poster-foreground` for marketing frames only.
- Radii: pills `rounded-full`, panels `rounded-3xl`, tiles `rounded-2xl`, icon buttons `rounded-xl`.

Components must look right in all five palettes (`frost`, `fairway`, `canopy`, `ember`, and light `sand`). Check with the palette switcher. `sand` is light: avoid hard-coded white text or `bg-white/…` fills; use tokens.

## Visual language

- Dark graphite surfaces stacked over an aerial photo or map. One accent color; everything else is tints of the surface.
- Big numbers are `font-light` with tabular figures; units are smaller and muted (`12.8 k`, `1,860 trees`).
- Status reads in text and fill, never color alone (`Stand 07 · Ready`, a check icon on done states).
- Pills everywhere: buttons, badges, chips, search, toasts. Square icon buttons for panel actions.
- Charts have no gridlines inside tiles. Bars are capsules on a capsule track; the highlighted value uses the accent gradient plus a pill tooltip.
- Motion: values count up and arcs fill on mount, ~600–900 ms ease-out; wrap in `motion-safe:` or check `prefers-reduced-motion`.

## Verify

`bun run generate && bun run typecheck && bun run lint`. Fix errors in your own files; another contributor may be mid-edit elsewhere. Do not run `next dev`/`next build` or commit.
