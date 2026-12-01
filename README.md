# Pinea UI

A dark, data-dense dashboard kit built on [Base UI](https://base-ui.com) and [shadcn/ui](https://ui.shadcn.com), with five palettes and installable components.

**Docs:** https://hasdfa.github.io/pinea-ui-kit

## Install a component

```bash
npx shadcn@latest add https://hasdfa.github.io/pinea-ui-kit/r/stat-tile.json
```

Or register the namespace once in `components.json`:

```json
{
  "registries": {
    "@pinea": "https://hasdfa.github.io/pinea-ui-kit/r/{name}.json"
  }
}
```

```bash
npx shadcn@latest add @pinea/theme-frost @pinea/stat-tile
```

## Palettes

| Name | Inspired by | Accent |
| --- | --- | --- |
| `frost` | Pinea · Tree Farm OS | `#9de0fb` |
| `fairway` | Fairo · Golf course OS | `#c7ed48` |
| `canopy` | Silvae · Reforestation OS | `#c9ef4a` |
| `ember` | Hearth · Home OS (night) | `#f2b25c` |
| `sand` | Hearth · Home OS (day) | `#e9a24a` |

## Develop

```bash
bun install
bun run generate   # palettes.css, docs index, registry.json
bun run dev
```

Components live in `components/ui`, docs content in `content/components/<slug>/` (a `meta.ts` and `demos/*.tsx`). `lib/palettes.ts` is the single source for every color.

## Credits

Visual language inspired by the Pinea, Fairo and Silvae dashboard concepts by [Felvra](https://instagram.com/felvrabr). This is an independent implementation; no Felvra assets are included.

## License

MIT
