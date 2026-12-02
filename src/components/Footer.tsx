import { footerLinks } from "../helpers/links";

const YEAR = new Date().getFullYear();

// Sits on a dark background: inside the final call to action on the landing
// page, and in the dark band at the bottom of the legal pages.
export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <a href="/">
          <img src="/ourly-logo-dark-sidebar.png" alt="Ourly" width={404} height={120} />
        </a>
        <p>Same team, brighter tomorrows.</p>
      </div>
      <nav className="footer-links" aria-label="Legal">
        {footerLinks.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
        <span>© {YEAR} Ourly</span>
      </nav>
    </footer>
  );
}
