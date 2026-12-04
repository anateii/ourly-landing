import { DEMO_ID } from "../helpers/links";
import JoinLink from "./JoinLink";

const links = [
  { label: "How it works", href: `#${DEMO_ID}` },
  { label: "Features", href: "#features" },
  { label: "Check-ins", href: "#space" },
  { label: "Founding offer", href: "#founding" },
  { label: "Questions", href: "#faq" },
];

// The floating glass pill that stays with you down the page.
export default function Nav() {
  return (
    <header className="nav">
      <div className="nav-pill">
        <a className="nav-brand" href="#top" aria-label="Ourly, back to the top">
          <img src="/ourly-logo-dark.webp" alt="" width={240} height={71} />
        </a>
        <nav className="nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <JoinLink location="nav" className="btn-white btn-sm">
          Join the waitlist
        </JoinLink>
      </div>
    </header>
  );
}
