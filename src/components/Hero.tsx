import type { CSSProperties } from "react";
import { ArrowRight, Check, Heart, Wallet } from "lucide-react";
import AppPreview from "./AppPreview";
import Marquee from "./Marquee";

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

export default function Hero() {
  return (
    <section className="hero">
      <div className="orb orb-violet hero-orb-1" aria-hidden="true" />
      <div className="orb orb-coral hero-orb-2" aria-hidden="true" />
      <div className="orb orb-amber hero-orb-3" aria-hidden="true" />

      <div className="hero-copy">
        <p className="eyebrow-pill fade-up">
          <span className="live-dot" aria-hidden="true" />The shared space for long-distance couples
        </p>
        <h1 className="hero-title">
          <span className="word" style={delay(0.05)}>
            Miles
          </span>{" "}
          <span className="word" style={delay(0.14)}>
            apart,
          </span>
          <br />
          <span className="word serif grad-a" style={delay(0.28)}>
            same
          </span>{" "}
          <span className="word serif grad-b" style={delay(0.38)}>
            team.
          </span>
        </h1>
        <p className="hero-sub fade-up" style={delay(0.55)}>
          Ourly gives long-distance couples one shared space: a calendar for visits and video
          dates, a countdown to the next time you're together, and weekly check-ins that keep
          you close between flights.
        </p>
        <div className="hero-actions fade-up" style={delay(0.7)}>
          <a className="btn-white" href="#waitlist">
            Join the waitlist <ArrowRight className="arrow" aria-hidden="true" size={20} />
          </a>
          <a className="btn-outline" href="#features">
            See what's inside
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
          Check-in saved. Talk on Sunday.
        </div>
        <div className="chip chip-3 bob" aria-hidden="true">
          <span className="chip-icon chip-teal">
            <Wallet size={15} />
          </span>
          Flights split. You're all square
        </div>
        <div className="tilt">
          <AppPreview />
        </div>
      </div>

      <Marquee />
    </section>
  );
}
