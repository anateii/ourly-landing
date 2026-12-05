import { Image } from "lucide-react";

// Photo tiles are gradients, not real photos: the mock stays light and makes
// no claim about anyone's pictures.
const tiles = ["tile-a", "tile-b", "tile-c", "tile-d"];

export default function MemoriesCard() {
  return (
    <article className="card feature">
      <div className="feature-copy">
        <span className="feature-icon tint-amber" aria-hidden="true">
          <Image size={20} />
        </span>
        <p className="feature-name amber">Memories</p>
        <h3>Keep your favourite moments close.</h3>
        <p className="feature-text">
          Add photos and journal entries to your goals, so the trips you planned become memories
          you keep together.
        </p>
      </div>
      <div className="mock memories" aria-hidden="true">
        <div className="memories-grid">
          {tiles.map((t) => (
            <span key={t} className={`memory-tile ${t}`} />
          ))}
        </div>
        <p className="memories-journal">
          <span className="serif">“Sunset at the Miradouro, finally together.”</span>
        </p>
      </div>
    </article>
  );
}
