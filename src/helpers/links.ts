// Where things live. The page's job is the waitlist, so nothing here links to
// the app's sign-up until the beta opens.
export const SITE_URL = "https://ourlyapp.com/";

// Section anchors. Links use "/#id" so they also work from the legal pages.
export const JOIN_ID = "join"; // the closing waitlist form
export const INSIDE_ID = "inside"; // the departures board
export const DEMO_ID = INSIDE_ID; // "See how Ourly works"

export const sectionLinks = [
  { label: "What's inside", href: `/#${INSIDE_ID}` },
  { label: "Check-ins", href: "/#checkins" },
  { label: "How it works", href: "/#how" },
  { label: "Founding offer", href: "/#founding" },
  { label: "Questions", href: "/#faq" },
];

// Who runs Ourly, as the legal pages state it.
export const operator = {
  name: "Ana Maria Matei",
  country: "Italy",
  // Shown in the footer when set. An Italian business with a Partita IVA must
  // show it on its website.
  vatNumber: null as string | null,
};

export const emails = {
  info: "info@ourlyapp.com", // general, privacy and legal
  support: "support@ourlyapp.com", // account help and deletion requests
};

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Cookie Policy", href: "/cookies" },
  { label: "Terms & Conditions", href: "/terms" },
];
export const PRIVACY_URL = "/privacy";

// Spread onto links that open in a new tab.
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;

// What the "Send it to your partner" button shares.
export const partnerShare = {
  title: "Ourly",
  text: "Found something for us: Ourly, a shared space to plan our life together while we're apart.",
  url: SITE_URL,
};
