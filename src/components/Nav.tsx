import { sectionLinks } from "../helpers/links";
import JoinLink from "./JoinLink";

// The floating glass pill that stays with you down the page. Links are "/#id",
// so the same nav works on the legal pages.
export default function Nav() {
  return (
    <header className="nav theme-dark">
      <div className="nav-pill">
        <a className="nav-brand" href="/" aria-label="Ourly home">
          <img src="/ourly-logo-dark.webp" alt="" width={240} height={71} />
        </a>
        <nav className="nav-links" aria-label="Main">
          {sectionLinks.map((l) => (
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
