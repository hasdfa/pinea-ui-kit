import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "aerial-map",
  title: "Aerial Map",
  description:
    "A procedural, seeded top-down \"photo\" drawn from palette tokens, plus a canvas for pins, zones and routes placed in percentage coordinates.",
  category: "Map",
  kind: "kit",
  files: ["components/ui/aerial-map.tsx"],
  demos: [
    { name: "stand-height-map", title: "Stand height map", description: "Pinea: frosted stands, a glowing zone, pins, a layer toggle and the stand card." },
    { name: "fairway", title: "Fairway", description: "Fairo: turf variant with an elliptical green zone and a crew route." },
    { name: "variants", title: "Variants", description: "snow, turf, forest and hearth. Switch palettes to see them shift." },
    { name: "seeds", title: "Seeds", description: "Same variant, different seeds. The same seed always draws the same picture." },
  ],
  props: [
    {
      component: "MapCanvas",
      rows: [
        { name: "variant", type: '"snow" | "turf" | "forest" | "hearth"', default: '"snow"', description: "Backdrop scene." },
        { name: "seed", type: "number", default: "1", description: "Deterministic seed; SSR and client draw the same picture." },
        { name: "children", type: "ReactNode", description: "Overlay layer. MapPin, MapZone and MapRoute use % coordinates; anything else can be absolutely positioned." },
      ],
    },
    {
      component: "MapZone",
      rows: [
        { name: "points", type: "[x, y][]", description: "Polygon vertices in % of the canvas." },
        { name: "cx, cy, rx, ry", type: "number", description: "Ellipse in % of the canvas (instead of points)." },
        { name: "active", type: "boolean", default: "false", description: "Accent fill, outline and glow." },
        { name: "label", type: "string", description: "Accessible name. Without it the zone is decorative." },
      ],
    },
    {
      component: "MapRoute",
      rows: [
        { name: "from / to", type: "[x, y]", description: "End points in % of the canvas." },
        { name: "bend", type: "number", default: "0.25", description: "Arc height relative to the distance; negative bends the other way." },
        { name: "dashed", type: "boolean", default: "true", description: "Dashed or solid stroke." },
        { name: "active", type: "boolean", default: "false", description: "Accent color with glow." },
      ],
    },
    {
      component: "AerialMap",
      rows: [
        { name: "variant / seed", type: "as MapCanvas", description: "The bare SVG backdrop, e.g. as a DetailCard photo." },
      ],
    },
  ],
  guidelines: [
    "The backdrop is decorative (aria-hidden); put the meaning in pins, zones with a label, and the side card.",
    "Highlight one zone at a time. Every other stand stays outlined or muted.",
    "Pick a seed once per screen and keep it, so the map does not reshuffle between visits.",
  ],
}

export default doc
