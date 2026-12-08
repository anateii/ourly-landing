import { Check, Circle, Plane } from "lucide-react";
import { people, reunion, tripFund } from "../helpers/sample";
import { DAY, REFERENCE_NOW, useNow } from "../helpers/time";

const euro = (n: number) => `€${n.toLocaleString("en")}`;
const pad = (n: number) => String(n).padStart(2, "0");

// The example couple's next reunion as a boarding pass, with a live countdown
// on the stub. Before hydration it shows whole days from a fixed moment, so the
// prerendered HTML matches (see helpers/time.ts).
export default function BoardingPass() {
  const now = useNow();
  const left = Math.max(0, reunion.targetDate.getTime() - (now ?? REFERENCE_NOW));
  const days = Math.floor(left / DAY);
  const clock =
    now === null
      ? ""
      : `${pad(Math.floor((left % DAY) / 3_600_000))} h ${pad(Math.floor((left % 3_600_000) / 60_000))} m ${pad(Math.floor((left % 60_000) / 1000))} s`;

  return (
    <div className="pass-stage">
      <div className="pass-next" aria-hidden="true">
        Next up · LIS → MXP
      </div>
      <div
        className="pass"
        role="img"
        aria-label={`Example boarding pass: ${people.owner.name} in Milan flies to ${people.partner.name} in Lisbon on ${reunion.targetLabel}, ${days} days from now.`}
      >
        <div className="pass-main">
          <p className="pass-head">
            <span>Boarding pass · Reunion</span>
            <span>
              {people.owner.name} &amp; {people.partner.name}
            </span>
          </p>
          <div className="pass-route">
            <div>
              <p className="pass-code">MXP</p>
              <p className="pass-city">
                Milan · {people.owner.name}
              </p>
            </div>
            <div className="pass-line">
              <Plane className="pass-plane" size={26} fill="currentColor" style={{ rotate: "45deg" }} />
            </div>
            <div>
              <p className="pass-code">LIS</p>
              <p className="pass-city">
                Lisbon · {people.partner.name}
              </p>
            </div>
          </div>
          <dl className="pass-facts">
            <div>
              <dt className="pass-label">Date</dt>
              <dd>{reunion.targetLabel.replace(" 2027", "")}</dd>
            </div>
            <div>
              <dt className="pass-label">Trip fund</dt>
              <dd>{euro(tripFund.saved)} saved</dd>
            </div>
            <div>
              <dt className="pass-label">Seat</dt>
              <dd>Next to {people.partner.name}</dd>
            </div>
          </dl>
          <ul className="pass-steps">
            {reunion.steps.map((s) => (
              <li key={s.title} className={s.done ? "done" : "todo"}>
                {s.done ? <Check size={15} strokeWidth={3} /> : <Circle size={13} strokeWidth={2.5} />}
                {s.title} · {s.who === "owner" ? people.owner.name : people.partner.name}
              </li>
            ))}
          </ul>
        </div>
        <div className="pass-stub">
          <div>
            <p className="pass-label">Boarding in</p>
            <p className="pass-days serif">{days}</p>
            <p className="pass-days-label">days</p>
            <p className="pass-clock">{clock}</p>
          </div>
          <div className="pass-barcode" />
          <span className="pass-stamp">Flights booked</span>
        </div>
      </div>
      <p className="pass-note">Example couple. The countdown is live.</p>
    </div>
  );
}
