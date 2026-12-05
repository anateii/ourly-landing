import { NotebookPen } from "lucide-react";

export default function NotesCard() {
  return (
    <article className="card feature">
      <div className="feature-copy">
        <span className="feature-icon tint-sky" aria-hidden="true">
          <NotebookPen size={20} />
        </span>
        <p className="feature-name sky">Shared notes</p>
        <h3>Keep your plans in one place.</h3>
        <p className="feature-text">
          Add notes and checklists to any goal: ideas, future plans and the little details you
          don't want to forget.
        </p>
      </div>
      <div className="mock note-mock" aria-hidden="true">
        <p className="mock-title">Day one in Lisbon</p>
        <ul>
          <li>Pastéis at the bakery by the flat</li>
          <li>Tram 28, before the crowds</li>
          <li>Dinner somewhere with a view</li>
        </ul>
      </div>
    </article>
  );
}
