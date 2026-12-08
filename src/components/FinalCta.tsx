import { JOIN_ID } from "../helpers/links";
import { FOUNDING_SPOTS, offer } from "../helpers/offer";
import Footer from "./Footer";
import { FINAL_EMAIL_ID } from "./JoinLink";
import WaitlistForm from "./WaitlistForm";

export default function FinalCta() {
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

      <Footer />
    </section>
  );
}
