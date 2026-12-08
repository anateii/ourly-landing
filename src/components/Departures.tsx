import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Pause, Play } from "lucide-react";
import { features } from "../helpers/features";
import { INSIDE_ID } from "../helpers/links";
import { people, reunion } from "../helpers/sample";
import { daysUntil, useLoadedAt, useReducedMotion } from "../helpers/time";

const STEP_MS = 4000;

// "What's inside": Ourly's features as a departures board. It's a set of tabs
// (rows on the left, the selected feature's panel on the right), so it works
// with the keyboard and every panel's text is in the HTML. It moves to the next
// row every few seconds while it's on screen, until someone picks a row or
// pauses it, and never with reduced motion.
export default function Departures() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [onScreen, setOnScreen] = useState(false);
  const boardRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const days = daysUntil(reunion.targetDate, useLoadedAt());
  const reduced = useReducedMotion();
  const running = playing && !reduced;

  useEffect(() => {
    const el = boardRef.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), {
      threshold: 0.4,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running || !onScreen) return;
    const timer = setInterval(() => setActive((a) => (a + 1) % features.length), STEP_MS);
    return () => clearInterval(timer);
  }, [running, onScreen]);

  const select = (i: number, focus = false) => {
    setActive(i);
    setPlaying(false);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const last = features.length - 1;
    const next =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i === last ? 0 : i + 1)
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i === 0 ? last : i - 1)
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? last
              : null;
    if (next === null) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <section id={INSIDE_ID} className="section" aria-labelledby="inside-title">
      <div className="section-head reveal">
        <p className="kicker">What's inside</p>
        <h2 className="display" id="inside-title">
          Everything for the journey, <span className="serif accent">in one shared space.</span>
        </h2>
        <p className="lead">
          The next flight, the money you're saving, the plans scattered across messages and notes.
          Pick a departure to see where Ourly takes you.
        </p>
      </div>

      <div className="dep" ref={boardRef}>
        <div className="dep-board">
          <div className="dep-cols" aria-hidden="true">
            <span>Flight</span>
            <span>Departures</span>
            <span>Status</span>
          </div>
          <div
            className="dep-list"
            role="tablist"
            aria-label="Ourly features"
            aria-orientation="vertical"
          >
            {features.map((f, i) => {
              const selected = i === active;
              return (
                <button
                  key={f.id}
                  ref={(el) => {
                    tabRefs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`dep-tab-${f.id}`}
                  aria-selected={selected}
                  aria-controls={`dep-panel-${f.id}`}
                  tabIndex={selected ? 0 : -1}
                  className="dep-row"
                  onClick={() => select(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                >
                  <span className="dep-flight" aria-hidden="true">
                    {f.flight}
                  </span>
                  <span className="dep-name" key={selected ? "on" : "off"}>
                    {f.name}
                  </span>
                  <span className="dep-status" aria-hidden="true">
                    {selected ? "Boarding" : f.status}
                  </span>
                </button>
              );
            })}
          </div>
          {!reduced && (
            <button
              type="button"
              className="dep-pause"
              onClick={() => setPlaying((p) => !p)}
            >
              {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {playing ? "Pause the tour" : "Play the tour"}
            </button>
          )}
        </div>

        <div className="dep-card">
          {features.map((f, i) => (
            <div
              key={f.id}
              id={`dep-panel-${f.id}`}
              className="dep-panel"
              role="tabpanel"
              aria-labelledby={`dep-tab-${f.id}`}
              hidden={i !== active}
              tabIndex={0}
            >
              <p className="dep-label" style={{ color: f.tone }}>
                {f.label}
              </p>
              <h3>{f.benefit}</h3>
              <p>{f.text}</p>
              <div className="dep-mock">
                {f.big && (
                  <p className="dep-big">
                    <span className="serif" style={{ color: f.tone }}>
                      {f.big.value === "countdown" ? days : f.big.value}
                    </span>{" "}
                    {f.big.label}
                  </p>
                )}
                <ul className="dep-items">
                  {f.rows.map((r) => (
                    <li key={r.title} className="dep-item">
                      <b>{r.title}</b>
                      <span>{r.meta}</span>
                      <i>{r.tag}</i>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
          <p className="dep-note">
            Example space with made-up plans: {people.owner.name} lives in {people.owner.city},{" "}
            {people.partner.name} in {people.partner.city}.
          </p>
        </div>
      </div>
    </section>
  );
}
