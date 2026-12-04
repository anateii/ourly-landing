import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

// Used at build time only (scripts/prerender.mjs): the page's HTML, so the
// content is in the initial response for search engines and first paint.
export function render() {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
