// Where the buttons go.
export const APP_URL = "https://web.ourlyapp.com";
export const SIGN_UP_URL = APP_URL; // "Start our space"
export const JOIN_URL = APP_URL; // "Join with an invite code"

// Footer links to the legal pages (routes are in src/main.tsx).
export const footerLinks = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/cookies" },
  { label: "Contact", href: "/contact" },
] as const;

// Spread onto links to the app so they open in a new tab
export const NEW_TAB = { target: "_blank", rel: "noopener noreferrer" } as const;
