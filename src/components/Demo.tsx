import { CalendarDays, Check, Heart, House, PiggyBank } from "lucide-react";
import { DEMO_ID } from "../helpers/links";
import {
  closeTheDistance,
  people,
  reunion,
  sampleEvents,
  tripFund,
  type Who,
} from "../helpers/sample";
import { daysUntil, useLoadedAt } from "../helpers/time";
import Avatar from "./Avatar";

const euro = new Intl.NumberFormat("en", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
});

function Step({ title, done, who }: Readonly<{ title: string; done: boolean; who?: Who }>) {
  return (
    <li className={done ? "demo-step done" : "demo-step"}>
      <span className="demo-check" aria-hidden="true">
        {done && <Check size={13} strokeWidth={3.2} />}
      </span>
      <span className="demo-step-title">
        <span className="sr-only">{done ? "Done: " : "To do: "}</span>
        {title}
      </span>
      {who && <Avatar who={who} />}
    </li>
  );
}

// Four real Ourly screens, recreated with the example couple's plans, each
// with a line on what it does. Mia is in Milan, Leo is in Lisbon.
export default function Demo() {
  const days = daysUntil(reunion.targetDate, useLoadedAt());
  const fundPct = Math.round((tripFund.saved / tripFund.target) * 100);
  const distancePct = Math.round((closeTheDistance.stepsDone / closeTheDistance.stepsTotal) * 100);

  return (
    <section id={DEMO_ID} className="section" aria-labelledby="demo-title">
      <div className="section-head reveal">
        <p className="kicker">How Ourly works</p>
        <h2 className="display" id="demo-title">
          Different places. <span className="serif accent">One shared life.</span>
        </h2>
        <p className="lead">
          One private space for everything you're building together, from your next reunion to the
          day you finally close the distance.
        </p>
      </div>

      <div className="demo">
        {/* 1. The next reunion */}
        <article className="reveal demo-cell">
          <div className="card demo-card">
            <div className="demo-copy">
              <h3>Your next reunion, always in sight</h3>
              <p>
                Pin a goal to Home and Ourly counts down to it. Break it into steps and see who's
                taking care of what.
              </p>
            </div>
            <div className="mock demo-mock" aria-hidden="true">
              <div className="demo-reunion">
                <span className="demo-pill tint-accent">
                  <Heart size={13} /> On Home
                </span>
                <p className="demo-title">{reunion.title}</p>
                <p className="demo-big">
                  <span className="serif">{days}</span> days to go
                </p>
                <p className="demo-meta">
                  <CalendarDays size={14} /> {reunion.targetLabel}
                </p>
              </div>
              <ul className="demo-steps">
                {reunion.steps.map((s) => (
                  <Step key={s.title} {...s} />
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 2. Saving together */}
        <article className="reveal demo-cell">
          <div className="card demo-card">
            <div className="demo-copy">
              <h3>Saving for your next trip, together</h3>
              <p>
                Set up a savings fund, link it to a goal and see what each of you has put in so
                far.
              </p>
            </div>
            <div className="mock demo-mock" aria-hidden="true">
              <p className="demo-row">
                <span className="demo-fund-icon tint-teal">
                  <PiggyBank size={18} />
                </span>
                <span className="demo-row-main">
                  <b>{tripFund.name}</b>
                  <small>Linked to {reunion.title}</small>
                </span>
              </p>
              <p className="demo-amount">
                <strong>{euro.format(tripFund.saved)}</strong> of {euro.format(tripFund.target)}
              </p>
              <div className="bar">
                <div className="grow" style={{ width: `${fundPct}%`, background: "var(--teal)" }} />
              </div>
              <ul className="demo-contribs">
                {(["owner", "partner"] as Who[]).map((who) => (
                  <li key={who}>
                    <Avatar who={who} />
                    <span className="demo-who">{people[who].name} added</span>
                    <b>+{euro.format(tripFund.monthlyEach)}</b>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* 3. Time together */}
        <article className="reveal demo-cell">
          <div className="card demo-card">
            <div className="demo-copy">
              <h3>Time for each other, on the calendar</h3>
              <p>
                Video dates, visits and flights sit next to task due dates and check-ins, in one
                calendar you both see.
              </p>
            </div>
            <ul className="mock demo-mock demo-agenda" aria-hidden="true">
              {sampleEvents.map((e) => (
                <li key={e.title}>
                  <span className="demo-when">{e.when}</span>
                  <span className="demo-row-main">
                    <b>{e.title}</b>
                    <small>{e.kind}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>

        {/* 4. Closing the distance */}
        <article className="reveal demo-cell">
          <div className="card demo-card">
            <div className="demo-copy">
              <h3>A real plan for closing the distance</h3>
              <p>
                Turn the big move into small steps with a target date, and watch the progress add
                up.
              </p>
            </div>
            <div className="mock demo-mock" aria-hidden="true">
              <p className="demo-row">
                <span className="demo-fund-icon tint-amber">
                  <House size={18} />
                </span>
                <span className="demo-row-main">
                  <b>{closeTheDistance.title}</b>
                  <small>Life · by {closeTheDistance.when}</small>
                </span>
              </p>
              <div className="demo-progress">
                <div className="bar">
                  <div className="grow" style={{ width: `${distancePct}%` }} />
                </div>
                <span>
                  {closeTheDistance.stepsDone} of {closeTheDistance.stepsTotal} steps
                </span>
              </div>
              <ul className="demo-steps">
                {closeTheDistance.steps.map((s) => (
                  <Step key={s.title} {...s} />
                ))}
              </ul>
            </div>
          </div>
        </article>
      </div>

      <p className="demo-note">
        Example space with made-up plans: {people.owner.name} lives in {people.owner.city},{" "}
        {people.partner.name} in {people.partner.city}.
      </p>
    </section>
  );
}
