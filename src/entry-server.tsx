// Build-time only: scripts/prerender.mjs renders the page to static HTML with
// this, so the text is in index.html before any JavaScript runs.
import { renderToString } from "react-dom/server";
import App from "./App";
import { faqs } from "./helpers/sample";
import { SITE_URL } from "./helpers/links";

export function render() {
  return renderToString(<App />);
}

// Structured data for search engines, built from the same FAQ the page shows
// so the two never drift apart.
export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Ourly",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/apple-touch-icon.png`,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Ourly",
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
      {
        "@type": "WebApplication",
        name: "Ourly",
        url: `${SITE_URL}/`,
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web",
        description:
          "The shared space for long-distance couples: a calendar for visits and video dates, a countdown to your next visit, shared goals and costs, and weekly check-ins.",
        offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", description: "First month free during the beta" },
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
