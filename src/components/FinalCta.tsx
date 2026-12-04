import { ArrowRight, KeyRound, Plus } from "lucide-react";
import { APP_URL, NEW_TAB, footerLinks } from "../helpers/links";

const YEAR = new Date().getFullYear();

// The closing call to action. During the beta it offers the same two choices
// as the app's welcome screen, adapted: join the waitlist, or open Ourly with an invite.
export default function FinalCta() {
  return (
    <section id="start" className="cta">
      <div className="orb orb-violet cta-orb-1" aria-hidden="true" />
      <div className="orb orb-coral cta-orb-2" aria-hidden="true" />

      <div className="cta-inner reveal">
        <h2 className="cta-title">
          Get closer, <span className="serif grad-a">wherever</span>{" "}
          <span className="serif grad-b">you are.</span>
        </h2>
        <p className="lead">
          Your first month is free, for both of you. Join the waitlist and we'll send your invite
          as soon as the next batch opens.
        </p>
        <div className="choices">
          <a className="choice" href="#waitlist">
            <span className="choice-icon choice-white" aria-hidden="true">
              <Plus size={22} strokeWidth={2.2} />
            </span>
            <span className="choice-text">
              <strong>Join the waitlist</strong>
              <span>Get your beta invite</span>
            </span>
            <ArrowRight className="arrow" aria-hidden="true" size={20} />
          </a>
          <a className="choice" href={APP_URL} {...NEW_TAB}>
            <span className="choice-icon tint-sage" aria-hidden="true">
              <KeyRound size={22} />
            </span>
            <span className="choice-text">
              <strong>I have a beta invite</strong>
              <span>Open Ourly</span>
            </span>
            <ArrowRight className="arrow" aria-hidden="true" size={20} />
          </a>
        </div>
      </div>

      <footer className="footer">
        <div>
          <img src="/ourly-logo-dark-sidebar.png" alt="Ourly" width={404} height={120} />
          <p>Miles apart, same team.</p>
        </div>
        <div className="footer-links">
          {footerLinks.map((l) => (
            <a key={l.label} href={l.href}>
              {l.label}
            </a>
          ))}
          <span>© {YEAR} Ourly</span>
        </div>
      </footer>
    </section>
  );
}
