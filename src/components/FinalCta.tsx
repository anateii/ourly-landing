import { JOIN_ID, PRIVACY_URL } from "../helpers/links";
import { FOUNDING_SPOTS, offer } from "../helpers/offer";
import { REFERENCE_NOW, useLoadedAt } from "../helpers/time";
import { FINAL_EMAIL_ID } from "./JoinLink";
import WaitlistForm from "./WaitlistForm";

const footerLinks = [
  { label: "How it works", href: "#how-ourly-works" },
  { label: "Founding offer", href: "#founding" },
  { label: "Questions", href: "#faq" },
  { label: "Privacy", href: PRIVACY_URL },
];

export default function FinalCta() {
  const year = new Date(useLoadedAt() ?? REFERENCE_NOW).getUTCFullYear();

  return (
    <section id={JOIN_ID} className="cta" aria-labelledby="join-title">
      <div className="orb orb-violet cta-orb-1" aria-hidden="true" />
      <div className="orb orb-coral cta-orb-2" aria-hidden="true" />

      <div className="cta-inner reveal">
        <h2 className="cta-title" id="join-title">
          Distance is temporary.{" "}
          <span className="serif grad-a">What you're building</span>{" "}
          <span className="serif grad-b">together isn't.</span>
        </h2>
        <p className="lead">
          Join the first {FOUNDING_SPOTS} founding couples and start building your future
          together, one little plan at a time.
        </p>
        <div className="cta-form">
          <WaitlistForm
            form="final"
            cta="Join the Ourly waitlist"
            note={offer.finalNote}
            inputId={FINAL_EMAIL_ID}
          />
        </div>
      </div>

      <footer className="footer">
        <div>
          <img src="/ourly-logo-dark.webp" alt="Ourly" width={240} height={71} loading="lazy" decoding="async" />
          <p>The shared planning app for long-distance couples.</p>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {footerLinks.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
          <span>© {year} Ourly</span>
        </nav>
      </footer>
    </section>
  );
}
