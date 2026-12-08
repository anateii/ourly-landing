import { Check, Sparkle } from "lucide-react";
import {
  FOUNDING_PRICE,
  FOUNDING_SPOTS,
  MONTHLY_PRICE,
  YEARLY_PRICE,
  euros,
  offer,
} from "../helpers/offer";
import JoinLink from "./JoinLink";

const founding = [
  "First month completely free",
  `Then lifetime access for a one-time ${euros(FOUNDING_PRICE)}, if you choose to keep it`,
  "Both partners included",
  "Every feature included",
  "No subscription, ever",
  "Help shape Ourly with your feedback",
];

// The founding offer as a ticket, next to standard pricing. No countdown, no
// "spots left": the backend doesn't track them, so the page doesn't claim them.
export default function Pricing() {
  return (
    <section id="founding" className="section section-wide" aria-labelledby="founding-title">
      <div className="reveal">
        <div className="offer theme-dark">
          <div className="orb orb-violet offer-orb-1" aria-hidden="true" />
          <div className="orb orb-amber offer-orb-2" aria-hidden="true" />

          <div className="offer-head">
            <p className="kicker">The founding offer</p>
            <h2 className="display display-md" id="founding-title">
              Every great love story has a beginning.{" "}
              <span className="serif grad-b">Be part of ours.</span>
            </h2>
            <p className="lead">
              We're inviting our first {FOUNDING_SPOTS} couples to help shape the future of Ourly.
              Join us from the beginning and get an offer that won't be available after the
              founding launch.
            </p>
          </div>

          <div className="tickets">
            <article className="ticket" aria-labelledby="plan-founding-name">
              <div className="ticket-main">
                <div className="plan-name-row">
                  <h3 id="plan-founding-name">Founding Couples</h3>
                  <span className="plan-badge">
                    <Sparkle aria-hidden="true" size={14} />
                    Limited to {FOUNDING_SPOTS} couples
                  </span>
                </div>
                <p className="plan-price">
                  <span>{euros(FOUNDING_PRICE)}</span> once, for both of you
                </p>
                <p className="plan-note">After your free first month. Lifetime access.</p>
                <ul className="plan-features">
                  {founding.map((f) => (
                    <li key={f}>
                      <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <JoinLink location="founding_offer" className="plan-cta">
                  Join the founding couple waitlist
                </JoinLink>
              </div>
              <div className="ticket-stub" aria-hidden="true">
                <p>
                  Class<b>Founding</b>
                </p>
                <p>
                  Seats<b>{FOUNDING_SPOTS} couples</b>
                </p>
                <p>
                  Valid<b>Lifetime</b>
                </p>
              </div>
            </article>

            <article className="plan plan-standard" aria-labelledby="plan-standard-name">
              <div className="plan-top">
                <div className="plan-name-row">
                  <h3 id="plan-standard-name">Standard pricing</h3>
                  <span className="plan-badge plan-badge-muted">After the founding offer</span>
                </div>
                <p className="plan-price">
                  <span>{euros(MONTHLY_PRICE)}</span> a month per couple
                </p>
                <p className="plan-note">or {euros(YEARLY_PRICE)} a year per couple</p>
              </div>
              <ul className="plan-features">
                <li>
                  <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                  Both partners included
                </li>
                <li>
                  <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                  Every feature included
                </li>
              </ul>

              <div className="offer-compare">
                <p className="offer-compare-title serif">
                  Less than one year of Ourly. Yours for a lifetime.
                </p>
                <div className="offer-bars" aria-hidden="true">
                  <div>
                    <span>Founding, lifetime</span>
                    <div className="offer-bar">
                      <i style={{ width: `${(FOUNDING_PRICE / YEARLY_PRICE) * 100}%` }} />
                    </div>
                    <b>{euros(FOUNDING_PRICE)}</b>
                  </div>
                  <div>
                    <span>Standard, one year</span>
                    <div className="offer-bar offer-bar-muted">
                      <i style={{ width: "100%" }} />
                    </div>
                    <b>{euros(YEARLY_PRICE)}</b>
                  </div>
                </div>
                <p className="sr-only">
                  The founding lifetime price of {euros(FOUNDING_PRICE)} is less than one year of
                  the standard yearly plan at {euros(YEARLY_PRICE)}.
                </p>
              </div>
            </article>
          </div>

          <p className="offer-fine">
            {offer.selection} See the <a href="/terms#beta">Terms</a> for the details.
          </p>
        </div>
      </div>
    </section>
  );
}
