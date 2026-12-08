import { emails, legalLinks, operator, sectionLinks } from "../helpers/links";
import { REFERENCE_NOW, useLoadedAt } from "../helpers/time";

// On a dark background: at the bottom of the landing page and of each legal page.
export default function Footer() {
  const year = new Date(useLoadedAt() ?? REFERENCE_NOW).getUTCFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <a href="/" aria-label="Ourly home">
            <img src="/ourly-logo-dark.webp" alt="Ourly" width={240} height={71} loading="lazy" decoding="async" />
          </a>
          <p>The shared planning app for long-distance couples.</p>
        </div>

        <nav className="footer-col" aria-labelledby="footer-ourly">
          <h2 id="footer-ourly">Ourly</h2>
          <ul>
            {sectionLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-labelledby="footer-legal">
          <h2 id="footer-legal">Legal</h2>
          <ul>
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-col">
          <h2 id="footer-contact">Contact</h2>
          <ul aria-labelledby="footer-contact">
            <li>
              <a href="/contact">Contact us</a>
            </li>
            <li>
              <a href={`mailto:${emails.info}`}>{emails.info}</a>
            </li>
            <li>
              <a href={`mailto:${emails.support}`}>{emails.support}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {year} Ourly. Operated by {operator.name}, {operator.country}
          {operator.vatNumber && <> · P.IVA {operator.vatNumber}</>}.
        </p>
        <p>
          No cookies on this site. <a href="/cookies">Cookie Policy</a>
        </p>
      </div>
    </footer>
  );
}
