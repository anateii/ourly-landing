import { CalendarDays, FileSpreadsheet, MessageCircle, StickyNote } from "lucide-react";

// Where a long-distance couple's plans usually end up. Each is a question
// Ourly answers in one place.
const scattered = [
  { from: "Messages", icon: MessageCircle, text: "When do we see each other next?" },
  { from: "Spreadsheet", icon: FileSpreadsheet, text: "How much is left in the flight fund?" },
  { from: "Notes", icon: StickyNote, text: "Where did we save that flat in Lisbon?" },
  { from: "Calendar", icon: CalendarDays, text: "Did you book the airport transfer, or did I?" },
];

// Makes visitors feel understood before the features: short on purpose.
export default function Problem() {
  return (
    <section className="section problem" aria-labelledby="problem-title">
      <div className="problem-copy reveal">
        <h2 className="display display-md" id="problem-title">
          Being apart is hard enough.{" "}
          <span className="serif accent">Planning your life together shouldn't be.</span>
        </h2>
        <p className="lead">
          The next flight. The countdown until you see each other. The money you're saving to close
          the distance. The plans scattered across messages, spreadsheets and notes.
        </p>
        <p className="lead problem-answer">
          Ourly brings it all together, so you can spend less time organizing your relationship
          and more time living it.
        </p>
      </div>

      <ul className="scatter reveal" aria-label="Where plans usually end up">
        {scattered.map(({ from, icon: Icon, text }) => (
          <li key={from} className="scatter-note">
            <span className="scatter-from">
              <Icon aria-hidden="true" size={15} /> {from}
            </span>
            <span className="scatter-text">“{text}”</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
