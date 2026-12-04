import { Heart, House, Star } from "lucide-react";
import { closeTheDistance, people } from "../../helpers/sample";
import Avatar from "../Avatar";

export default function GoalsCard() {
  const pct = Math.round((closeTheDistance.stepsDone / closeTheDistance.stepsTotal) * 100);
  return (
    <article className="card feature feature-wide">
      <div className="feature-copy">
        <span className="feature-icon tint-accent" aria-hidden="true">
          <Heart size={20} />
        </span>
        <p className="feature-name accent">Shared goals</p>
        <h3>Turn someday into a plan.</h3>
        <p className="feature-text">
          From your next holiday to finally living in the same city, set shared goals, break them
          into steps, decide who's leading and celebrate your progress together.
        </p>
      </div>

      {/* A goal card, as on the app's Our Goals page */}
      <div className="goal" aria-hidden="true">
        <div className="goal-cover">
          <House className="bob" size={46} strokeWidth={1.6} />
          <span className="goal-status">In progress</span>
          <span className="goal-featured">
            <Star size={13} fill="currentColor" /> On Home
          </span>
        </div>
        <div className="goal-body">
          <p className="goal-title">{closeTheDistance.title}</p>
          <p className="goal-meta">Life · by {closeTheDistance.when}</p>
          <div className="goal-progress">
            <div className="bar">
              <div className="grow" style={{ width: `${pct}%` }} />
            </div>
            <span>{pct}%</span>
          </div>
          <p className="goal-steps">
            {closeTheDistance.stepsDone} of {closeTheDistance.stepsTotal} steps done · Next:{" "}
            <b>{closeTheDistance.next}</b>
          </p>
          <div className="goal-lead">
            <Avatar who="partner" />
            <span>{people.partner.name} is leading</span>
          </div>
        </div>
      </div>
    </article>
  );
}
