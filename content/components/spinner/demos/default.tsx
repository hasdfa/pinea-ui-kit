import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDefault() {
  return (
    <Button disabled>
      <Spinner data-icon="inline-start" className="text-current" />
      Syncing…
    </Button>
  )
}
