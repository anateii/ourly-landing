import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import "./App.css";

// The build pre-renders the page into #root so search engines and link previews
// see the full text (scripts/prerender.mjs). The app then renders over it with
// createRoot rather than hydrating, because the countdown and greeting depend on
// the visitor's clock, not the build's.
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
