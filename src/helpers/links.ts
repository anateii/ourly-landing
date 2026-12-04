// Where the buttons go.
export const APP_URL = "https://web.ourlyapp.com"; // "I have a beta invite"

// The landing page's own address: used for the partner share link.
// Keep it in step with the canonical URL in index.html, public/robots.txt and public/sitemap.xml.
export const SITE_URL = "https://ourlyapp.com";

// Where the waitlist form sends its JSON (see Waitlist.tsx and the README).
// Set VITE_WAITLIST_ENDPOINT in Vercel → Settings → Environment Variables.
export const WAITLIST_ENDPOINT: string = import.meta.env.VITE_WAITLIST_ENDPOINT ?? "";

// Footer links: placeholders until the pages exist. The privacy policy is
// required before the waitlist goes live (the form links to it).
export const PRIVACY_URL = "#top";
export const footerLinks = [
  { label: "[Privacy]", href: PRIVACY_URL },
  { label: "[Terms]", href: "#top" },
  { label: "[Contact]", href: "#top" },
] as const;

// Spread onto links to the app so they open in a new tab
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;
