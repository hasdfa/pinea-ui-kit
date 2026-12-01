import type { Metadata } from "next"
import Link from "next/link"

import { CodeBlock } from "@/components/docs/code-block"
import { InstallCommand } from "@/components/docs/install-command"
import { DocSection, PageHeader } from "@/components/docs/page-header"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Installation",
  description: "Add the Pinea theme, tokens and components to a shadcn project on Base UI.",
}

const code = (s: string) => <code className="font-mono text-[13px] text-foreground">{s}</code>

const registryConfig = `{
  "registries": {
    "@pinea": "${siteConfig.url}/r/{name}.json"
  }
}`

const fontsCode = `import { Inter } from "next/font/google"

const fontSans = Inter({ subsets: ["latin"], variable: "--font-sans" })

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontSans.variable}>
      <body className="antialiased">{children}</body>
    </html>
  )
}`

const bodyCss = `@layer base {
  body {
    @apply bg-background text-foreground;
    /* Inter alternates: single-storey a is off, open digits on. */
    font-feature-settings: "cv11", "ss01";
  }
}`

const tokensCss = `@theme inline {
  --color-surface-1: var(--surface-1);
  --color-surface-2: var(--surface-2);
  --color-surface-3: var(--surface-3);
  --color-track: var(--track);
  --color-glass: var(--glass);
  --color-glass-border: var(--glass-border);
  --color-primary-deep: var(--primary-deep);
  --color-primary-soft: var(--primary-soft);
  --color-warning: var(--warning);
  --color-poster: var(--poster);
  --color-poster-foreground: var(--poster-foreground);
}`

const usageCode = `import { Panel, PanelHeader, PanelTitle } from "@/components/ui/panel"
import { StatTile, StatTileHeader, StatTileValue } from "@/components/ui/stat-tile"

export function Harvest() {
  return (
    <Panel variant="raised">
      <PanelHeader>
        <PanelTitle>Stand 07</PanelTitle>
      </PanelHeader>
      <StatTile>
        <StatTileHeader label="Harvested" />
        <StatTileValue value="12.8" unit="k" />
      </StatTile>
    </Panel>
  )
}`

export default function InstallationPage() {
  return (
    <article className="max-w-4xl space-y-10">
      <PageHeader
        eyebrow="Getting started"
        title="Installation"
        description="Pinea UI installs through the shadcn registry. You add a theme once, then pull in components as you need them."
      />

      <DocSection id="prerequisites" title="Prerequisites">
        <p className="text-muted-foreground">
          A project set up with shadcn/ui on <strong className="font-medium text-foreground">Base UI</strong>,
          Tailwind v4 and React 19. For a new Next.js app:
        </p>
        <CodeBlock lang="bash" code="npx shadcn@latest init --base base" />
        <p className="text-sm text-muted-foreground">
          Existing projects on Radix UI need to migrate first: the kit composes with the {code("render")}{" "}
          prop and Base UI primitives, not {code("asChild")}.
        </p>
      </DocSection>

      <DocSection id="theme" title="Install a theme">
        <p className="text-muted-foreground">
          A theme writes the palette variables into your CSS and installs {code("pinea-tokens")} as a
          dependency. Start with Frost; swap it later with another{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/docs/theming">
            palette
          </Link>
          .
        </p>
        <InstallCommand target={`${siteConfig.url}/r/theme-frost.json`} />
        <p className="text-sm text-muted-foreground">
          The theme is also published as {code("@pinea/theme-frost")} once the registry is registered below.
          Themes: {code("frost")}, {code("fairway")}, {code("canopy")}, {code("ember")}, {code("sand")}.
        </p>
      </DocSection>

      <DocSection id="registry" title="Register the namespace">
        <p className="text-muted-foreground">
          Add the registry to {code("components.json")} to install with short names like{" "}
          {code("@pinea/stat-tile")}.
        </p>
        <CodeBlock lang="json" title="components.json" code={registryConfig} />
      </DocSection>

      <DocSection id="components" title="Add components">
        <p className="text-muted-foreground">
          Every component is a single file copied into {code("components/ui")}. Registry dependencies, such
          as {code("pinea-tokens")} and stock shadcn parts, install with it.
        </p>
        <InstallCommand target="@pinea/stat-tile @pinea/panel" />
        <CodeBlock code={usageCode} title="app/page.tsx" />
        <p className="text-sm text-muted-foreground">
          Browse everything on the{" "}
          <Link className="text-primary underline-offset-4 hover:underline" href="/docs/components">
            components
          </Link>{" "}
          page. Each one has its own install command.
        </p>
      </DocSection>

      <DocSection id="fonts" title="Fonts">
        <p className="text-muted-foreground">
          The kit is set in Inter. Numbers rely on tabular figures, which components apply with{" "}
          {code("tabular-nums")}, so columns of values line up without extra setup.
        </p>
        <CodeBlock title="app/layout.tsx" code={fontsCode} />
        <CodeBlock lang="css" title="app/globals.css" code={bodyCss} />
        <p className="text-sm text-muted-foreground">
          Any sans with tabular numerals works. Map it to {code("--font-sans")} and the rest follows.
        </p>
      </DocSection>

      <DocSection id="tokens" title="Extra Tailwind tokens">
        <p className="text-muted-foreground">
          shadcn ships {code("background")}, {code("primary")}, {code("muted")} and friends. The kit adds
          eleven more: stacked surfaces, a chart track, glass, accent shades and a poster color.{" "}
          {code("pinea-tokens")} registers them with Tailwind so classes like {code("bg-surface-2")} and{" "}
          {code("border-glass-border")} work. A theme or component pulls it in automatically; you can also
          add it on its own.
        </p>
        <InstallCommand target={`${siteConfig.url}/r/pinea-tokens.json`} />
        <p className="text-sm text-muted-foreground">It adds this to your stylesheet:</p>
        <CodeBlock lang="css" title="app/globals.css" code={tokensCss} />
      </DocSection>
    </article>
  )
}
