import { MapCanvas } from "@/components/ui/aerial-map"
import { MapPin } from "@/components/ui/map-pin"

export default function MapPinLinks() {
  return (
    <MapCanvas variant="hearth" seed={8} className="h-80 w-full" aria-label="Home floor plan">
      <MapPin x={28} y={36} name="Living room" status="21°C" render={<a href="#living-room" />} />
      <MapPin x={70} y={30} name="Kitchen" status="Lights on" state="done" render={<a href="#kitchen" />} />
      <MapPin x={56} y={76} name="Nursery" status="Asleep" state="muted" render={<a href="#nursery" />} />
    </MapCanvas>
  )
}
