import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "breadcrumb",
  title: "Breadcrumb",
  description: "A trail showing where the current page sits in the hierarchy, with an ellipsis for collapsed levels.",
  category: "Navigation",
  kind: "base",
  files: ["components/ui/breadcrumb.tsx"],
  dependencies: ["@base-ui/react", "cn", "lucide-react"],
  demos: [
    { name: "default", title: "Default", description: "Farms / North ridge / Stand 07." },
    { name: "collapsed", title: "Collapsed", description: "Ellipsis opening a dropdown of hidden levels." },
  ],
  props: [
    {
      component: "BreadcrumbLink",
      rows: [{ name: "render", type: "ReactElement", description: "Render as your router link, e.g. <Link href />." }],
    },
    {
      component: "BreadcrumbSeparator",
      rows: [{ name: "children", type: "ReactNode", default: "<ChevronRightIcon />", description: "Custom separator." }],
    },
  ],
  guidelines: [
    "Do make the last item a BreadcrumbPage, not a link.",
    "Do collapse middle levels first when space runs out.",
    "Don't use breadcrumbs for flat navigation; use tabs.",
  ],
}

export default doc
