import { codeToHtml, createCssVariablesTheme } from "shiki"

// Token colors come from --shiki-* vars in app/docs.css, so code follows the active palette.
const theme = createCssVariablesTheme({
  name: "pinea",
  variablePrefix: "--shiki-",
  fontStyle: true,
})

export function highlight(code: string, lang = "tsx") {
  return codeToHtml(code.trimEnd(), { lang, theme })
}
