import { StrictMode, type ComponentType } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import PrivacyPolicy from "./legal/PrivacyPolicy";
import TermsAndConditions from "./legal/TermsAndConditions";
import Cookies from "./legal/Cookies";
import Contact from "./legal/Contact";
import "./index.css";
import "./App.css";

// A tiny path router: each page is a full page load, so no router library is
// needed. vercel.json rewrites every path to index.html so these work on refresh.
const routes: Record<string, ComponentType> = {
  "/privacy": PrivacyPolicy,
  "/terms": TermsAndConditions,
  "/cookies": Cookies,
  "/contact": Contact,
};

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const Page = routes[path] ?? App;

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
);
