import type { ComponentDoc } from "@/lib/docs-types"

const doc: ComponentDoc = {
  slug: "field",
  title: "Field",
  description: "Form layout primitives: labels, descriptions, errors, groups and sets around any control.",
  category: "Forms",
  kind: "base",
  files: ["components/ui/field.tsx"],
  dependencies: ["class-variance-authority", "cn"],
  registryDependencies: ["label", "separator"],
  demos: [
    { name: "default", title: "Schedule pickup", description: "A full form with input, select, textarea and submit." },
    { name: "choice-cards", title: "Choice cards", description: "FieldLabel wrapping a Field turns a radio into a card." },
    { name: "horizontal", title: "Horizontal", description: "Setting rows with a switch and a checkbox." },
  ],
  props: [
    {
      component: "Field",
      rows: [
        { name: "orientation", type: '"vertical" | "horizontal" | "responsive"', default: '"vertical"', description: "Label and control layout; responsive switches at the group container width." },
        { name: "data-invalid", type: "boolean", description: "Turns the label and description destructive." },
      ],
    },
    {
      component: "Others",
      rows: [
        { name: "FieldGroup", type: "div", description: "Stacks fields and is the container for responsive orientation." },
        { name: "FieldSet / FieldLegend", type: "fieldset / legend", description: "Groups related controls such as a radio group." },
        { name: "FieldLabel / FieldTitle", type: "label / div", description: "Label for a control; FieldLabel can wrap a Field to make a card." },
        { name: "FieldContent", type: "div", description: "Column holding a label and description beside a control." },
        { name: "FieldDescription", type: "p", description: "Hint text in muted-foreground." },
        { name: "FieldError", type: "{ message?: string }[]", description: "Error message; pass errors or children." },
        { name: "FieldSeparator", type: "ReactNode", description: "Divider with optional centered label." },
      ],
    },
  ],
  guidelines: [
    "Replace the FieldDescription with FieldError when a field is invalid, and set data-invalid on Field.",
    "Use FieldGroup around two or more fields so spacing and container queries work.",
    "Use FieldSet with FieldLegend for radio and checkbox groups.",
  ],
}

export default doc
