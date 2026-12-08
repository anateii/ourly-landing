import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { track, type CtaLocation } from "../helpers/analytics";
import { JOIN_ID } from "../helpers/links";

export const FINAL_EMAIL_ID = "final-email";

// A button-styled link to the closing waitlist form. A plain /#join link, so
// it works without JavaScript and from the legal pages; with it, the email field is
// focused too so visitors can type straight away.
export default function JoinLink({
  location,
  className = "btn-white",
  children,
}: Readonly<{ location: CtaLocation; className?: string; children: ReactNode }>) {
  return (
    <a
      className={className}
      href={`/#${JOIN_ID}`}
      onClick={() => {
        if (location === "founding_offer") track("founding_offer_cta_clicked");
        else track("waitlist_cta_clicked", { location });
        // After the browser's own jump to #join, which resets focus.
        setTimeout(() => document.getElementById(FINAL_EMAIL_ID)?.focus({ preventScroll: true }));
      }}
    >
      {children} <ArrowRight className="arrow" aria-hidden="true" size={18} />
    </a>
  );
}
