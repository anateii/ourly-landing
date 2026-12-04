import { useState, type FormEvent } from "react";
import { ArrowRight, Check, Copy, Send, Sparkle } from "lucide-react";
import { PRIVACY_URL, SITE_URL, WAITLIST_ENDPOINT } from "../helpers/links";

// Replaces the pricing grid while Ourly is in beta: nothing is for sale yet,
// so the page shows what's free now, what opens at launch, and a waitlist.

type Status = "idle" | "sending" | "joined";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PARTNER_LINK = `${SITE_URL}/?ref=partner#waitlist`;
const SHARE_TEXT = "I joined the Ourly waitlist for us. Join too, so we get our invite together:";

// What each couple can pick when their free month ends.
const AFTER_MONTH = [
  { name: "Free plan", price: "€0", detail: "Keep the basics and everything you've added" },
  { name: "Founding Couples", price: "€29.99 once", detail: "Lifetime Premium · first 100 couples only" },
  {
    name: "Premium",
    price: "€4.99 a month or €39.99 a year",
    detail: "Once the 100 Founding spots are gone · covers both of you",
  },
];

// Someone who arrived through a partner's share link (?ref=partner).
const cameFromPartner = () =>
  typeof window !== "undefined" && new URLSearchParams(window.location.search).get("ref") === "partner";

export default function Waitlist() {
  const [email, setEmail] = useState("");
  const [founding, setFounding] = useState(false);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function join(e: FormEvent) {
    e.preventDefault();
    if (!EMAIL.test(email.trim())) return setError("Please enter a valid email address.");
    if (!consent) return setError("Please tick the box so we can email you your invite.");
    if (!WAITLIST_ENDPOINT) {
      console.warn("VITE_WAITLIST_ENDPOINT is not set, so the waitlist can't save sign-ups.");
      return setError("Sorry, the waitlist isn't open yet. Please try again soon.");
    }

    setError("");
    setStatus("sending");
    try {
      const res = await fetch(WAITLIST_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          foundingInterest: founding,
          consent: true,
          source: cameFromPartner() ? "partner-invite" : "landing",
        }),
      });
      if (!res.ok) throw new Error(`Waitlist responded ${res.status}`);
      setStatus("joined");
    } catch {
      setStatus("idle");
      setError("Something went wrong. Please try again in a moment.");
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "Ourly", text: SHARE_TEXT, url: PARTNER_LINK });
      } catch {
        // closed the share sheet: nothing to do
      }
      return;
    }
    copy();
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(`${SHARE_TEXT} ${PARTNER_LINK}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="waitlist" className="section">
      <div className="section-head pricing-head reveal">
        <p className="kicker">Early access</p>
        <h2 className="display">
          Your first month is free. <span className="serif grad-light">Founding spots at launch.</span>
        </h2>
        <p className="lead">
          Join the waitlist, bring your partner, and help shape Ourly before it launches.
        </p>
      </div>

      <div className="plans plans-two">
        <article className="plan plan-plain">
          <div className="plan-top">
            <div className="plan-name-row">
              <h3>Free month</h3>
              <span className="plan-badge plan-badge-now">
                <span className="pricing-trial-dot" aria-hidden="true" />
                Every couple
              </span>
            </div>
            <p className="plan-price">
              <span>Free</span> for your first month
            </p>
            <p className="plan-note">Starts when your partner joins · No card needed</p>
          </div>
          <ul className="plan-features">
            {[
              "Both partners included",
              "Shared calendar, tasks and goals",
              "A countdown to your next visit",
              "Weekly check-ins and shared wins",
            ].map((f) => (
              <li key={f}>
                <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
        </article>

        <article className="plan plan-founding">
          <div className="plan-top">
            <div className="plan-name-row">
              <h3>Founding Couples</h3>
              <span className="plan-badge">
                <Sparkle aria-hidden="true" size={14} />
                At launch · Only 100 couples
              </span>
            </div>
            <p className="plan-price">
              <span>€29.99</span> once
            </p>
            <p className="plan-note">One payment for both of you, yours forever</p>
          </div>
          <ul className="plan-features">
            {[
              "Lifetime Premium for both of you",
              "Beta couples get first access",
              "Nothing to pay today",
            ].map((f) => (
              <li key={f}>
                <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                {f}
              </li>
            ))}
          </ul>
        </article>
      </div>

      <div className="after-month reveal">
        <h3>After your free month, you choose</h3>
        <ul>
          {AFTER_MONTH.map((o) => (
            <li key={o.name}>
              <strong>{o.name}</strong>
              <span className="after-price">{o.price}</span>
              <span>{o.detail}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="waitlist theme-dark">
        {status === "joined" ? (
          <div className="waitlist-done" aria-live="polite">
            <div className="waitlist-done-head">
              <span className="waitlist-tick" aria-hidden="true">
                <Check size={22} strokeWidth={2.6} />
              </span>
              <div>
                <h3>You're on the list</h3>
                <p>
                  Ourly is built for two. Send your partner the link so you get your invite
                  together.
                </p>
              </div>
            </div>
            <div className="waitlist-share">
              <button type="button" className="btn-white" onClick={share}>
                <Send aria-hidden="true" size={18} /> Share with your partner
              </button>
              <button type="button" className="btn-outline" onClick={copy}>
                {copied ? (
                  <>
                    <Check aria-hidden="true" size={18} /> Link copied
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" size={18} /> Copy link
                  </>
                )}
              </button>
            </div>
          </div>
        ) : (
          <form className="waitlist-form" onSubmit={join} noValidate>
            <div>
              <h3>Join the waitlist</h3>
              <p>We'll email you when your beta invite is ready. No spam, unsubscribe anytime.</p>
            </div>
            <div className="waitlist-row">
              <label className="waitlist-field">
                <span>Your email</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  aria-invalid={error !== "" && !EMAIL.test(email.trim())}
                  aria-describedby="waitlist-error"
                  required
                />
              </label>
              <button type="submit" className="btn-white" disabled={status === "sending"}>
                {status === "sending" ? "Joining…" : "Join the waitlist"}
                <ArrowRight className="arrow" aria-hidden="true" size={20} />
              </button>
            </div>
            <label className="waitlist-check">
              <input
                type="checkbox"
                checked={founding}
                onChange={(e) => setFounding(e.target.checked)}
              />
              I'd like a Founding Couples spot at €29.99 when it opens (optional)
            </label>
            <label className="waitlist-check">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setError("");
                }}
              />
              <span>
                I agree to receive emails about Ourly's beta and launch, as described in the{" "}
                <a href={PRIVACY_URL}>privacy policy</a>.
              </span>
            </label>
            <p id="waitlist-error" className="waitlist-error" role="alert">
              {error}
            </p>
          </form>
        )}
      </div>

      <p className="pricing-fine">
        No card is needed for the beta and nothing renews automatically. After your free month you
        move to the free plan and keep everything you've added. Founding Couples spots open at
        launch and are subject to terms.
      </p>
    </section>
  );
}
