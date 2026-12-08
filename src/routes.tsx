import type { ComponentType } from "react";
import App from "./App";
import Contact from "./legal/Contact";
import Cookies from "./legal/Cookies";
import PrivacyPolicy from "./legal/PrivacyPolicy";
import TermsAndConditions from "./legal/TermsAndConditions";

// Every page on the site. scripts/prerender.mjs writes one HTML file per route
// (dist/privacy.html for /privacy, served at /privacy by Vercel's cleanUrls)
// with its own title and description; src/main.tsx picks the page to hydrate.
export interface Route {
  path: string;
  file: string;
  title: string;
  description: string;
  component: ComponentType;
}

export const routes: Route[] = [
  {
    path: "/",
    file: "index.html",
    title: "Ourly – The Planning App for Long-Distance Couples",
    description:
      "Plan reunions, share calendars, track savings and build your future together. Join Ourly's first 100 founding couples and get your first month free.",
    component: App,
  },
  {
    path: "/privacy",
    file: "privacy.html",
    title: "Privacy Policy · Ourly",
    description:
      "How Ourly collects, uses and protects your personal information, including the waitlist.",
    component: PrivacyPolicy,
  },
  {
    path: "/cookies",
    file: "cookies.html",
    title: "Cookie Policy · Ourly",
    description:
      "Which cookies and similar technologies Ourly uses. This website itself uses no cookies.",
    component: Cookies,
  },
  {
    path: "/terms",
    file: "terms.html",
    title: "Terms & Conditions · Ourly",
    description:
      "The terms for using Ourly, including the waitlist, the founding couple offer and pricing.",
    component: TermsAndConditions,
  },
  {
    path: "/contact",
    file: "contact.html",
    title: "Contact · Ourly",
    description: "Get in touch with Ourly about the app, your account or your personal data.",
    component: Contact,
  },
];

// "/privacy", "/privacy/" and "/privacy.html" are the same page.
export const routeFor = (pathname: string) => {
  const path = pathname.replace(/\.html$/, "").replace(/\/index$/, "/").replace(/(.)\/$/, "$1");
  return routes.find((r) => r.path === path) ?? routes[0];
};
