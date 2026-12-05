import type { CSSProperties } from "react";
import { ArrowDown, Check, Heart, Plane } from "lucide-react";
import { track } from "../helpers/analytics";
import { DEMO_ID } from "../helpers/links";
import { FOUNDING_SPOTS, offer } from "../helpers/offer";
import AppPreview from "./AppPreview";
import Marquee from "./Marquee";
import WaitlistForm from "./WaitlistForm";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="orb orb-violet hero-orb-1" aria-hidden="true" />
      <div className="orb orb-coral hero-orb-2" aria-hidden="true" />
      <div className="orb orb-amber hero-orb-3" aria-hidden="true" />

      <div className="hero-copy">
        <p className="eyebrow-pill fade-up">
          <span className="live-dot" aria-hidden="true" />
          Exclusive early access · {FOUNDING_SPOTS} founding couples
        </p>
        <h1 className="hero-title" id="hero-title">
          <span className="word" style={delay(0.02)}>
            Miles
          </span>{" "}
          <span className="word" style={delay(0.08)}>
            apart,
          </span>
          <br />
          <span className="word serif grad-a" style={delay(0.16)}>
            same
          </span>{" "}
          <span className="word serif grad-b" style={delay(0.22)}>
            team.
          </span>
        </h1>
        <p className="hero-sub fade-up" style={delay(0.2)}>
          <strong>The shared planning app for long-distance couples.</strong> Plan your next
          reunion, build your future and make the distance feel a little smaller.
        </p>

        <div className="hero-form fade-up" style={delay(0.28)}>
          <WaitlistForm
            form="hero"
            cta="Join the founding couples"
            note={offer.heroNote}
            inputId="hero-email"
          />
          <a
            className="hero-secondary"
            href={`#${DEMO_ID}`}
            onClick={() => track("hero_cta_clicked", { action: "see_how" })}
          >
            See how Ourly works <ArrowDown aria-hidden="true" size={16} />
          </a>
        </div>
      </div>

      {/* The app, tilted back; it flattens as you scroll (see .tilt in App.css). */}
      <div className="stage">
        <div className="chip chip-1 bob" aria-hidden="true">
          <span className="chip-icon chip-rose">
            <Heart size={15} fill="currentColor" />
          </span>
          Leo cheered your win
        </div>
        <div className="chip chip-2 bob" aria-hidden="true">
          <span className="chip-icon chip-sage">
            <Check size={15} strokeWidth={3} />
          </span>
          Check-in saved. See you next time.
        </div>
        <div className="chip chip-3 bob" aria-hidden="true">
          <span className="chip-icon chip-sky">
            <Plane size={15} />
          </span>
          Flights booked
        </div>
        <div className="tilt">
          <AppPreview />
        </div>
      </div>

      <Marquee />
    </section>
  );
}
