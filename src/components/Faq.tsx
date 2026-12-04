import { Plus } from "lucide-react";
import { faqs } from "../helpers/faq";

// Native <details>: keyboard and screen-reader friendly with no JS, and the
// answers are in the HTML for search engines. The smooth open/close is CSS
// (::details-content), where the browser supports it.
export default function Faq() {
  return (
    <section id="faq" className="section section-narrow" aria-labelledby="faq-title">
      <h2 className="display reveal faq-title" id="faq-title">
        Good questions, <span className="serif accent">short answers.</span>
      </h2>
      <div className="faq">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>
              <h3>{f.q}</h3>
              <Plus className="faq-icon" aria-hidden="true" size={20} />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
