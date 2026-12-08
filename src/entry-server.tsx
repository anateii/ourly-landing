import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { routes } from "./routes";

export { routes };

// Used at build time only (scripts/prerender.mjs): a page's HTML, so the
// content is in the initial response for search engines and first paint.
export function render(path: string) {
  const route = routes.find((r) => r.path === path);
  if (!route) throw new Error(`No route for ${path}`);
  const Page = route.component;
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>,
  );
}
