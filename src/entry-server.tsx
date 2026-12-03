import { renderToString } from "react-dom/server"
import { App, PAGE_META, PAGES, type Page } from "./App"

/** Build-time only: renders a page to plain HTML so its text is readable with JavaScript off. */
export function render(page: Page) {
  return { html: renderToString(<App page={page} />), meta: PAGE_META[page] }
}
export { PAGES }
