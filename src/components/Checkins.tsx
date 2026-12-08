import { Heart } from "lucide-react";
import { checkInSteps, people } from "../helpers/sample";

// Relationship check-ins as a postcard: the app's four questions on the back,
// two example answers underneath.
export default function Checkins() {
  const wentWell = checkInSteps[1].answers;
  return (
    <section id="checkins" className="section" aria-labelledby="checkins-title">
      <div className="postcard reveal">
        <div className="postcard-copy">
          <p className="kicker">Relationship check-ins</p>
          <h2 className="display display-md" id="checkins-title">
            Don't just plan together. <span className="serif accent">Grow together.</span>
          </h2>
          <p className="lead">
            Life gets busy, especially when you're living in different places. Make space to talk
            about how you're feeling, celebrate the little wins and stay connected to what matters.
          </p>
          <p className="postcard-detail">
            Four short questions you answer together, every week, every other week or once a month.
            Past check-ins stay in your space, so you can look back on how far you've come.
          </p>
        </div>
        <div className="postcard-back">
          <span className="postcard-stamp" aria-hidden="true">
            <Heart size={32} fill="currentColor" />
          </span>
          <ol className="postcard-questions" aria-label="The four check-in questions">
            {checkInSteps.map((s) => (
              <li key={s.q}>{s.q}</li>
            ))}
          </ol>
          <div className="postcard-answers">
            <p className="sr-only">Example answers to “What went well?”</p>
            <p>
              <strong>{people.owner.name}:</strong> {wentWell.owner}
            </p>
            <p>
              <strong>{people.partner.name}:</strong> {wentWell.partner}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
