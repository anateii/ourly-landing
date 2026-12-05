import { CalendarDays } from "lucide-react";
import { agenda } from "../../helpers/sample";
import { upcomingDays, useLoadedAt } from "../../helpers/time";

export default function CalendarCard() {
  const days = upcomingDays(14, useLoadedAt());

  return (
    <article className="card feature">
      <div className="feature-copy">
        <span className="feature-icon tint-amber" aria-hidden="true">
          <CalendarDays size={20} />
        </span>
        <p className="feature-name amber">Calendar</p>
        <h3>Make time for each other.</h3>
        <p className="feature-text">
          Keep visits, video dates, important days, task due dates and goal deadlines together in
          one shared calendar.
        </p>
      </div>

      <div className="mock fortnight" aria-hidden="true">
        <p className="mock-title">Next two weeks</p>
        <div className="fortnight-grid">
          {days.map((d) => (
            <div key={d.offset} className={d.offset === 0 ? "day today" : "day"}>
              <span className="day-name">{d.weekday}</span>
              <span className="day-num">{d.day}</span>
              <span className="day-dots">
                {(agenda[d.offset] ?? []).map((kind) => (
                  <i key={kind} className={`dot-${kind}`} />
                ))}
              </span>
            </div>
          ))}
        </div>
        <div className="legend">
          <span>
            <i className="dot-event" /> Events
          </span>
          <span>
            <i className="dot-task" /> Tasks
          </span>
          <span>
            <i className="dot-goal" /> Goal dates
          </span>
        </div>
      </div>
    </article>
  );
}
