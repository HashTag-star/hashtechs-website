import { renderToString } from "react-dom/server";
import { App, PAGE_META, type Page } from "./App";

/** Build-time only: renders the page to plain HTML so the text is readable with JavaScript off. */
export function render(page: Page): { html: string; meta: (typeof PAGE_META)[Page] } {
  return { html: renderToString(<App page={page} />), meta: PAGE_META[page] };
}
