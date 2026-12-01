import { Spinner } from "@/components/ui/spinner"

export default function SpinnerInline() {
  return (
    <div className="flex flex-col gap-4">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <Spinner />
        Fetching Stand 07 sensors…
      </p>
      <div className="flex items-center gap-4">
        <Spinner className="size-3" />
        <Spinner className="size-5" />
        <Spinner className="size-8" />
      </div>
    </div>
  )
}
