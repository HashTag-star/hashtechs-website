import { StrictMode } from "react"
import { createRoot, hydrateRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import "@fontsource/roboto-mono/400.css"
import "@fontsource/roboto-mono/500.css"
import "./index.css"
import { App, pageFromPath } from "./App"

const el = document.getElementById("root")!
const tree = <StrictMode><App page={pageFromPath(window.location.pathname)} /></StrictMode>
// The build pre-renders each page (readable without JavaScript); hydrate it. `npm run dev` has no pre-render, so render.
if (el.hasChildNodes()) hydrateRoot(el, tree)
else createRoot(el).render(tree)
