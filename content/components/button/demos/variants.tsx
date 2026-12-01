import { Button } from "@/components/ui/button"

export default function ButtonVariants() {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button>Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Remove stand</Button>
        <Button variant="link">Link</Button>
        <Button variant="inverse">Inverse</Button>
        <Button render={<a href="#" />} nativeButton={false} variant="outline">
          As link
        </Button>
      </div>
      <div className="relative flex items-center gap-3 overflow-hidden rounded-3xl bg-[radial-gradient(60%_80%_at_80%_20%,var(--primary-deep),transparent),radial-gradient(50%_60%_at_10%_90%,var(--surface-3),transparent)] p-6">
        <Button variant="glass">Glass</Button>
        <Button variant="glass">Stand 07 · Ready</Button>
      </div>
    </div>
  )
}
