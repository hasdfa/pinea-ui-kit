import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SwitchSizes() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-3">
        <Switch id="sw-default" defaultChecked />
        <Label htmlFor="sw-default">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-sm" size="sm" defaultChecked />
        <Label htmlFor="sw-sm">Small</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-off" disabled />
        <Label htmlFor="sw-off">Disabled</Label>
      </div>
    </div>
  )
}
