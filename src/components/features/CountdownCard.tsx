import { Plane } from "lucide-react";
import { reunion } from "../../helpers/sample";
import { daysUntil, useLoadedAt } from "../../helpers/time";

export default function CountdownCard() {
  const days = daysUntil(reunion.targetDate, useLoadedAt());
  return (
    <article className="card feature">
      <div className="feature-copy">
        <span className="feature-icon tint-rose" aria-hidden="true">
          <Plane size={20} />
        </span>
        <p className="feature-name rose">Reunion countdowns</p>
        <h3>Always have something to look forward to.</h3>
        <p className="feature-text">
          Count down the days until you're together again and keep your next reunion in sight.
        </p>
      </div>
      <div className="mock countdown-mock" aria-hidden="true">
        <span className="countdown-days serif">{days}</span>
        <span className="countdown-label">
          days until <b>{reunion.title}</b>
        </span>
      </div>
    </article>
  );
}
