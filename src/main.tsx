import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { inject } from "@vercel/analytics";
// Self-hosted fonts: no request to Google, and they load with the page's own CSS.
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import { routeFor } from "./routes";
import "./index.css";
import "./App.css";

const root = document.getElementById("root")!;
const Page = routeFor(location.pathname).component;
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
);

// The production build prerenders the page into #root (scripts/prerender.mjs),
// so the browser hydrates that HTML. In `npm run dev` it's empty: render fresh.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);

// Vercel Web Analytics: cookieless page views, plus the waitlist funnel events
// in helpers/analytics.ts. Only reports from a Vercel deployment.
inject({ mode: import.meta.env.PROD ? "production" : "development", debug: false });
