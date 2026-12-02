import { ArrowRight, Check, Sparkle } from "lucide-react";
import { NEW_TAB, SIGN_UP_URL } from "../helpers/links";

type Plan = {
  name: string;
  price: string;
  unit: string;
  note: string;
  badge?: string;
  features: string[];
  cta: string;
  variant: "plain" | "featured" | "founding";
};

const plans: Plan[] = [
  {
    name: "Monthly",
    price: "€4.99",
    unit: "/ month",
    note: "Billed monthly",
    features: [
      "Both partners included",
      "Shared calendar",
      "Tasks and goals",
      "Shared memories",
      "Cancel anytime",
    ],
    cta: "Start free trial",
    variant: "plain",
  },
  {
    name: "Yearly",
    price: "€29.99",
    unit: "/ year",
    note: "About €2.50 a month",
    badge: "Best value · Save 50%",
    features: [
      "Both partners included",
      "Shared calendar",
      "Tasks and goals",
      "Shared memories",
      "Cancel renewal anytime",
    ],
    cta: "Start free trial",
    variant: "featured",
  },
  {
    name: "Founding Couples",
    price: "€49.99",
    unit: "once",
    note: "One payment, no subscription",
    badge: "Only 100",
    features: [
      "Lifetime access to core features",
      "Both partners included",
      "Clearly defined storage limits",
    ],
    cta: "Claim a founding spot",
    variant: "founding",
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="section">
      <div className="section-head pricing-head reveal">
        <p className="kicker">Pricing</p>
        <h2 className="display">
          One product. One subscription. <span className="serif grad-light">Two people.</span>
        </h2>
        <p className="lead">Make space for everything that matters to you, together.</p>
        <p className="pricing-trial">
          <span className="pricing-trial-dot" aria-hidden="true" />
          14 days free. No credit card required.
        </p>
      </div>

      <div className="plans">
        {plans.map((p) => (
          <article
            key={p.name}
            className={`plan plan-${p.variant}${p.variant === "featured" ? " theme-dark" : ""}`}
          >
            <div className="plan-top">
              <div className="plan-name-row">
                <h3>{p.name}</h3>
                {p.badge && (
                  <span className="plan-badge">
                    {p.variant === "founding" && <Sparkle aria-hidden="true" size={14} />}
                    {p.badge}
                  </span>
                )}
              </div>
              <p className="plan-price">
                <span>{p.price}</span> {p.unit}
              </p>
              <p className="plan-note">{p.note}</p>
            </div>
            <ul className="plan-features">
              {p.features.map((f) => (
                <li key={f}>
                  <Check aria-hidden="true" size={18} strokeWidth={2.5} />
                  {f}
                </li>
              ))}
            </ul>
            <a className="plan-cta" href={SIGN_UP_URL} {...NEW_TAB}>
              {p.cta}
              {p.variant === "featured" && (
                <ArrowRight className="arrow" aria-hidden="true" size={20} />
              )}
            </a>
          </article>
        ))}
      </div>

      <p className="pricing-fine">
        Founding Couples access covers core features and is subject to storage limits and terms.
      </p>
    </section>
  );
}
